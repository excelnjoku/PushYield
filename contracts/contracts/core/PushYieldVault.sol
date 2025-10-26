// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "../interfaces/IPushYieldVault.sol";
import "../interfaces/INonfungiblePositionManager.sol";
import "../interfaces/IUniswapV3Pool.sol";
import "../interfaces/IUniswapV3Factory.sol";
import "../interfaces/IWPC.sol";
import "../libraries/TickMath.sol";
import "../libraries/FeeCalculator.sol";
import "../libraries/PoolHelper.sol";

/// @title PushYield Vault
/// @notice Main vault contract for managing Uniswap V3 positions with automated yield optimization
/// @dev Implements ERC20 for share tokens
contract PushYieldVault is ERC20, ReentrancyGuard, Ownable, IPushYieldVault {
    using TickMath for int24;
    using FeeCalculator for uint256;

    /* ========== STATE VARIABLES ========== */

    /// @notice Uniswap V3 Position Manager on Push Chain
    INonfungiblePositionManager public immutable positionManager;

    /// @notice Uniswap V3 Factory on Push Chain
    IUniswapV3Factory public immutable factory;

    /// @notice Wrapped PC token address
    IWPC public immutable WPC;

    /// @notice Protocol fee in basis points (e.g., 200 = 2%)
    uint256 public protocolFeeBPS = 200;

    /// @notice Minimum rebalance interval in seconds (24 hours)
    uint256 public constant MIN_REBALANCE_INTERVAL = 1 days;

    /// @notice Minimum auto-compound interval in seconds (1 day)
    uint256 public minAutoCompoundInterval = 1 days;

    /// @notice Minimum fees required to trigger auto-compound (in wei)
    uint256 public minFeesToAutoCompound = 0.001 ether;

    /// @notice Fee treasury address
    address public treasury;

    /// @notice Mapping from user address to their position
    mapping(address => Position) public userPositions;

    /// @notice Mapping to track auto-compound stats per position
    mapping(uint256 => AutoCompoundStats) public autoCompoundStats;

    /// @notice Struct to track auto-compounding statistics
    struct AutoCompoundStats {
        uint256 lastCompoundTime;
        uint256 totalFeesCollected;
        uint256 totalFeesReinvested;
        uint256 compoundCount;
        bool autoCompoundEnabled;
    }

    /// @notice Mapping from token ID to user address
    mapping(uint256 => address) public positionOwner;

    /// @notice Total number of active positions
    uint256 public totalPositions;

    /// @notice Authorized rebalancers (backend keeper addresses)
    mapping(address => bool) public isRebalancer;

    /* ========== CONSTRUCTOR ========== */

    /// @notice Initialize the PushYield Vault
    /// @param _positionManager Address of Uniswap V3 NonfungiblePositionManager
    /// @param _factory Address of Uniswap V3 Factory
    /// @param _wpc Address of WPC token
    /// @param _treasury Address to receive protocol fees
    constructor(
        address _positionManager,
        address _factory,
        address _wpc,
        address _treasury
    ) ERC20("PushYield Shares", "pyLP") {
        require(_positionManager != address(0), "Invalid position manager");
        require(_factory != address(0), "Invalid factory");
        require(_wpc != address(0), "Invalid WPC address");
        require(_treasury != address(0), "Invalid treasury");

        positionManager = INonfungiblePositionManager(_positionManager);
        factory = IUniswapV3Factory(_factory);
        WPC = IWPC(_wpc);
        treasury = _treasury;
    }

    /* ========== MODIFIERS ========== */

    modifier onlyRebalancer() {
        require(
            isRebalancer[msg.sender] || msg.sender == owner(),
            "Not authorized"
        );
        _;
    }

    /* ========== USER FUNCTIONS ========== */

    /// @inheritdoc IPushYieldVault
    function deposit(
        address token0,
        address token1,
        uint256 amount0,
        uint256 amount1,
        Strategy strategy
    ) external override nonReentrant returns (uint256 shares) {
        require(amount0 > 0 && amount1 > 0, "Invalid amounts");
        require(token0 != token1, "Identical tokens");
        require(
            userPositions[msg.sender].tokenId == 0,
            "Position already exists"
        );

        // Sort tokens
        (address tokenA, address tokenB) = token0 < token1
            ? (token0, token1)
            : (token1, token0);
        (uint256 amountA, uint256 amountB) = token0 < token1
            ? (amount0, amount1)
            : (amount1, amount0);

        // Transfer tokens from user
        IERC20(tokenA).transferFrom(msg.sender, address(this), amountA);
        IERC20(tokenB).transferFrom(msg.sender, address(this), amountB);

        // Approve position manager
        IERC20(tokenA).approve(address(positionManager), amountA);
        IERC20(tokenB).approve(address(positionManager), amountB);

        // Get pool and calculate tick range
        uint24 fee = 500; // 0.05% fee tier (most common on Push Chain)
        (int24 tickLower, int24 tickUpper) = _calculateTickRange(
            tokenA,
            tokenB,
            fee,
            strategy
        );

        // Mint Uniswap V3 position
        INonfungiblePositionManager.MintParams
            memory params = INonfungiblePositionManager.MintParams({
                token0: tokenA,
                token1: tokenB,
                fee: fee,
                tickLower: tickLower,
                tickUpper: tickUpper,
                amount0Desired: amountA,
                amount1Desired: amountB,
                amount0Min: (amountA * 95) / 100, // 5% slippage
                amount1Min: (amountB * 95) / 100,
                recipient: address(this),
                deadline: block.timestamp + 300 // 5 minutes
            });

        (
            uint256 tokenId,
            uint128 liquidity,
            uint256 actualAmount0,
            uint256 actualAmount1
        ) = positionManager.mint(params);

        // Calculate shares to mint
        shares = FeeCalculator.calculateShares(
            actualAmount0,
            actualAmount1,
            totalSupply(),
            0, // For first deposit
            0
        );

        // Mint share tokens to user
        _mint(msg.sender, shares);

        // Store position
        userPositions[msg.sender] = Position({
            tokenId: tokenId,
            token0: tokenA,
            token1: tokenB,
            fee: fee,
            strategy: strategy,
            tickLower: tickLower,
            tickUpper: tickUpper,
            liquidity: liquidity,
            amount0: actualAmount0,
            amount1: actualAmount1,
            lastRebalance: block.timestamp
        });

        positionOwner[tokenId] = msg.sender;
        totalPositions++;

        // Refund excess tokens
        if (actualAmount0 < amountA) {
            IERC20(tokenA).transfer(msg.sender, amountA - actualAmount0);
        }
        if (actualAmount1 < amountB) {
            IERC20(tokenB).transfer(msg.sender, amountB - actualAmount1);
        }

        emit Deposit(
            msg.sender,
            tokenA,
            tokenB,
            actualAmount0,
            actualAmount1,
            shares
        );
    }

    /// @inheritdoc IPushYieldVault
    function withdraw(
        uint256 shares
    )
        external
        override
        nonReentrant
        returns (uint256 amount0, uint256 amount1)
    {
        require(shares > 0, "Invalid shares");
        require(balanceOf(msg.sender) >= shares, "Insufficient shares");

        Position storage position = userPositions[msg.sender];
        require(position.tokenId != 0, "No position found");

        // Calculate proportion to withdraw
        uint256 totalShares = balanceOf(msg.sender);
        uint128 liquidityToRemove = uint128(
            (uint256(position.liquidity) * shares) / totalShares
        );

        // Collect any accumulated fees first
        (uint256 collected0, uint256 collected1) = _collectFees(
            position.tokenId
        );

        // Decrease liquidity
        if (liquidityToRemove > 0) {
            INonfungiblePositionManager.DecreaseLiquidityParams
                memory params = INonfungiblePositionManager
                    .DecreaseLiquidityParams({
                        tokenId: position.tokenId,
                        liquidity: liquidityToRemove,
                        amount0Min: 0,
                        amount1Min: 0,
                        deadline: block.timestamp + 300
                    });

            (amount0, amount1) = positionManager.decreaseLiquidity(params);

            // Collect the withdrawn liquidity
            INonfungiblePositionManager.CollectParams
                memory collectParams = INonfungiblePositionManager
                    .CollectParams({
                        tokenId: position.tokenId,
                        recipient: address(this),
                        amount0Max: type(uint128).max,
                        amount1Max: type(uint128).max
                    });

            positionManager.collect(collectParams);
        }

        // Add collected fees to withdrawal
        amount0 += collected0;
        amount1 += collected1;

        // Burn shares
        _burn(msg.sender, shares);

        // Update position
        position.liquidity -= liquidityToRemove;
        position.amount0 = uint256(position.liquidity) > 0
            ? (position.amount0 * (totalShares - shares)) / totalShares
            : 0;
        position.amount1 = uint256(position.liquidity) > 0
            ? (position.amount1 * (totalShares - shares)) / totalShares
            : 0;

        // If full withdrawal, clean up
        if (balanceOf(msg.sender) == 0) {
            positionManager.burn(position.tokenId);
            delete positionOwner[position.tokenId];
            delete userPositions[msg.sender];
            totalPositions--;
        }

        // Transfer tokens to user
        IERC20(position.token0).transfer(msg.sender, amount0);
        IERC20(position.token1).transfer(msg.sender, amount1);

        emit Withdraw(msg.sender, shares, amount0, amount1);
    }

    /* ========== REBALANCING FUNCTIONS ========== */

    /// @notice Rebalance a position to optimal tick range
    /// @param user Address of the position owner
    function rebalance(address user) external onlyRebalancer nonReentrant {
        Position storage position = userPositions[user];
        require(position.tokenId != 0, "No position found");
        require(
            block.timestamp >= position.lastRebalance + MIN_REBALANCE_INTERVAL,
            "Too soon to rebalance"
        );

        // Get current tick
        IUniswapV3Pool pool = _getPool(
            position.token0,
            position.token1,
            position.fee
        );
        (, int24 currentTick, , , , , ) = pool.slot0();

        // Check if rebalancing is needed
        require(
            TickMath.needsRebalancing(
                currentTick,
                position.tickLower,
                position.tickUpper
            ),
            "Rebalancing not needed"
        );

        // Store old ticks for event
        int24 oldTickLower = position.tickLower;
        int24 oldTickUpper = position.tickUpper;

        // Collect fees
        _collectFees(position.tokenId);

        // Remove all liquidity
        INonfungiblePositionManager.DecreaseLiquidityParams
            memory decreaseParams = INonfungiblePositionManager
                .DecreaseLiquidityParams({
                    tokenId: position.tokenId,
                    liquidity: position.liquidity,
                    amount0Min: 0,
                    amount1Min: 0,
                    deadline: block.timestamp + 300
                });

        positionManager.decreaseLiquidity(decreaseParams);

        // Collect tokens
        INonfungiblePositionManager.CollectParams
            memory collectParams = INonfungiblePositionManager.CollectParams({
                tokenId: position.tokenId,
                recipient: address(this),
                amount0Max: type(uint128).max,
                amount1Max: type(uint128).max
            });

        (uint256 collected0, uint256 collected1) = positionManager.collect(
            collectParams
        );

        // Burn old position
        positionManager.burn(position.tokenId);

        // Calculate new tick range
        (int24 newTickLower, int24 newTickUpper) = _calculateTickRange(
            position.token0,
            position.token1,
            position.fee,
            position.strategy
        );

        // Approve tokens
        IERC20(position.token0).approve(address(positionManager), collected0);
        IERC20(position.token1).approve(address(positionManager), collected1);

        // Create new position
        INonfungiblePositionManager.MintParams
            memory mintParams = INonfungiblePositionManager.MintParams({
                token0: position.token0,
                token1: position.token1,
                fee: position.fee,
                tickLower: newTickLower,
                tickUpper: newTickUpper,
                amount0Desired: collected0,
                amount1Desired: collected1,
                amount0Min: (collected0 * 95) / 100,
                amount1Min: (collected1 * 95) / 100,
                recipient: address(this),
                deadline: block.timestamp + 300
            });

        (uint256 newTokenId, uint128 newLiquidity, , ) = positionManager.mint(
            mintParams
        );

        // Update position
        delete positionOwner[position.tokenId];
        position.tokenId = newTokenId;
        position.tickLower = newTickLower;
        position.tickUpper = newTickUpper;
        position.liquidity = newLiquidity;
        position.lastRebalance = block.timestamp;
        positionOwner[newTokenId] = user;

        emit Rebalance(
            newTokenId,
            oldTickLower,
            oldTickUpper,
            newTickLower,
            newTickUpper
        );
    }

    /// @notice Collect fees for a position
    /// @param tokenId Position token ID
    function collectFees(uint256 tokenId) external onlyRebalancer nonReentrant {
        require(positionOwner[tokenId] != address(0), "Invalid token ID");
        _collectFees(tokenId);
    }

    /// @notice Auto-compound fees back into the position
    /// @param tokenId Position token ID
    /// @dev Can be called by rebalancer (keeper bot) or position owner
    function autoCompound(uint256 tokenId) external nonReentrant {
        address owner = positionOwner[tokenId];
        require(owner != address(0), "Invalid token ID");
        require(
            msg.sender == owner ||
                isRebalancer[msg.sender] ||
                msg.sender == this.owner(),
            "Not authorized"
        );

        Position storage position = userPositions[owner];
        AutoCompoundStats storage stats = autoCompoundStats[tokenId];

        // Check if auto-compound is enabled for this position
        require(stats.autoCompoundEnabled, "Auto-compound not enabled");

        // Check if enough time has passed
        require(
            block.timestamp >= stats.lastCompoundTime + minAutoCompoundInterval,
            "Too soon to compound"
        );

        // Get position info to check fees
        (
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            uint128 tokensOwed0,
            uint128 tokensOwed1
        ) = positionManager.positions(tokenId);

        uint256 totalFees = uint256(tokensOwed0) + uint256(tokensOwed1);
        require(
            totalFees >= minFeesToAutoCompound,
            "Fees too small to compound"
        );

        // Collect fees (this takes protocol fee)
        (uint256 collected0, uint256 collected1) = _collectFees(tokenId);

        // Track total fees
        stats.totalFeesCollected += collected0 + collected1;

        // Reinvest fees back into position
        if (collected0 > 0 || collected1 > 0) {
            // Approve tokens for position manager
            if (collected0 > 0) {
                IERC20(position.token0).approve(
                    address(positionManager),
                    collected0
                );
            }
            if (collected1 > 0) {
                IERC20(position.token1).approve(
                    address(positionManager),
                    collected1
                );
            }

            // Increase liquidity in existing position
            INonfungiblePositionManager.IncreaseLiquidityParams
                memory params = INonfungiblePositionManager
                    .IncreaseLiquidityParams({
                        tokenId: tokenId,
                        amount0Desired: collected0,
                        amount1Desired: collected1,
                        amount0Min: 0,
                        amount1Min: 0,
                        deadline: block.timestamp + 300
                    });

            (
                uint128 liquidityAdded,
                uint256 amount0Used,
                uint256 amount1Used
            ) = positionManager.increaseLiquidity(params);

            // Update position liquidity
            position.liquidity += liquidityAdded;
            position.amount0 += amount0Used;
            position.amount1 += amount1Used;

            // Update stats
            stats.totalFeesReinvested += amount0Used + amount1Used;
            stats.compoundCount++;
            stats.lastCompoundTime = block.timestamp;

            // Refund any unused tokens to position owner
            if (amount0Used < collected0) {
                IERC20(position.token0).transfer(
                    owner,
                    collected0 - amount0Used
                );
            }
            if (amount1Used < collected1) {
                IERC20(position.token1).transfer(
                    owner,
                    collected1 - amount1Used
                );
            }

            emit AutoCompounded(
                tokenId,
                owner,
                amount0Used,
                amount1Used,
                liquidityAdded,
                stats.compoundCount
            );
        }
    }

    /// @notice Enable or disable auto-compounding for a position
    /// @param enable True to enable, false to disable
    function setAutoCompound(bool enable) external {
        Position memory position = userPositions[msg.sender];
        require(position.tokenId != 0, "No position found");

        AutoCompoundStats storage stats = autoCompoundStats[position.tokenId];
        stats.autoCompoundEnabled = enable;

        if (enable && stats.lastCompoundTime == 0) {
            // Initialize timestamp on first enable
            stats.lastCompoundTime = block.timestamp;
        }

        emit AutoCompoundStatusChanged(position.tokenId, msg.sender, enable);
    }

    /* ========== VIEW FUNCTIONS ========== */

    /// @inheritdoc IPushYieldVault
    function getUserPosition(
        address user
    ) external view override returns (Position memory position) {
        return userPositions[user];
    }

    /// @inheritdoc IPushYieldVault
    function getTotalValueLocked()
        external
        view
        override
        returns (uint256 tvl)
    {
        // This is a simplified version - would need price oracle in production
        return totalSupply();
    }

    /// @inheritdoc IPushYieldVault
    function getAPY(
        uint256 tokenId
    ) external view override returns (uint256 apy) {
        address owner = positionOwner[tokenId];
        require(owner != address(0), "Invalid token ID");

        Position memory position = userPositions[owner];

        // Get position info from Uniswap
        (
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            ,
            uint128 tokensOwed0,
            uint128 tokensOwed1
        ) = positionManager.positions(tokenId);

        uint256 feesEarned = uint256(tokensOwed0) + uint256(tokensOwed1);
        uint256 principal = position.amount0 + position.amount1;
        uint256 timeElapsed = block.timestamp - position.lastRebalance;

        return FeeCalculator.calculateAPY(feesEarned, principal, timeElapsed);
    }

    /// @notice Get auto-compound statistics for a position
    /// @param tokenId Position token ID
    /// @return lastCompoundTime Last time position was compounded
    /// @return totalFeesCollected Total fees collected (including protocol fee)
    /// @return totalFeesReinvested Total fees reinvested into position
    /// @return compoundCount Number of times position has been compounded
    /// @return autoCompoundEnabled Whether auto-compound is enabled
    /// @return canCompoundNow Whether position can be compounded now
    function getAutoCompoundStats(
        uint256 tokenId
    )
        external
        view
        returns (
            uint256 lastCompoundTime,
            uint256 totalFeesCollected,
            uint256 totalFeesReinvested,
            uint256 compoundCount,
            bool autoCompoundEnabled,
            bool canCompoundNow
        )
    {
        AutoCompoundStats memory stats = autoCompoundStats[tokenId];

        lastCompoundTime = stats.lastCompoundTime;
        totalFeesCollected = stats.totalFeesCollected;
        totalFeesReinvested = stats.totalFeesReinvested;
        compoundCount = stats.compoundCount;
        autoCompoundEnabled = stats.autoCompoundEnabled;

        // Check if can compound now
        canCompoundNow =
            autoCompoundEnabled &&
            block.timestamp >= stats.lastCompoundTime + minAutoCompoundInterval;

        // Also check if there are enough fees
        if (canCompoundNow) {
            (
                ,
                ,
                ,
                ,
                ,
                ,
                ,
                ,
                ,
                ,
                uint128 tokensOwed0,
                uint128 tokensOwed1
            ) = positionManager.positions(tokenId);
            uint256 totalFees = uint256(tokensOwed0) + uint256(tokensOwed1);
            canCompoundNow = totalFees >= minFeesToAutoCompound;
        }
    }

    /// @notice Calculate projected compound growth
    /// @param principal Initial amount
    /// @param dailyRateBPS Daily rate in basis points
    /// @param numDays Number of days
    /// @return finalAmount Projected amount after compounding
    function projectCompoundGrowth(
        uint256 principal,
        uint256 dailyRateBPS,
        uint256 numDays
    ) external pure returns (uint256 finalAmount) {
        finalAmount = principal;
        uint256 rate = 10000 + dailyRateBPS; // 1 + daily rate

        for (uint256 i = 0; i < numDays; i++) {
            finalAmount = (finalAmount * rate) / 10000;
        }
    }

    /* ========== INTERNAL FUNCTIONS ========== */

    function _calculateTickRange(
        address token0,
        address token1,
        uint24 fee,
        Strategy strategy
    ) internal view returns (int24 tickLower, int24 tickUpper) {
        IUniswapV3Pool pool = _getPool(token0, token1, fee);
        (, int24 currentTick, , , , , ) = pool.slot0();
        int24 tickSpacing = pool.tickSpacing();

        if (strategy == Strategy.CONSERVATIVE) {
            return TickMath.getConservativeRange(currentTick, tickSpacing);
        } else if (strategy == Strategy.MODERATE) {
            return TickMath.getModerateRange(currentTick, tickSpacing);
        } else {
            return TickMath.getAggressiveRange(currentTick, tickSpacing);
        }
    }

    function _getPool(
        address token0,
        address token1,
        uint24 fee
    ) internal view returns (IUniswapV3Pool) {
        return PoolHelper.getPool(address(factory), token0, token1, fee);
    }

    function _collectFees(
        uint256 tokenId
    ) internal returns (uint256 collected0, uint256 collected1) {
        INonfungiblePositionManager.CollectParams
            memory params = INonfungiblePositionManager.CollectParams({
                tokenId: tokenId,
                recipient: address(this),
                amount0Max: type(uint128).max,
                amount1Max: type(uint128).max
            });

        (collected0, collected1) = positionManager.collect(params);

        // Take protocol fee
        if (collected0 > 0 || collected1 > 0) {
            address owner = positionOwner[tokenId];
            Position memory position = userPositions[owner];

            (uint256 fee0, uint256 fee1) = FeeCalculator.calculateProtocolFee(
                collected0,
                collected1,
                protocolFeeBPS
            );

            if (fee0 > 0) {
                IERC20(position.token0).transfer(treasury, fee0);
                collected0 -= fee0;
            }
            if (fee1 > 0) {
                IERC20(position.token1).transfer(treasury, fee1);
                collected1 -= fee1;
            }

            emit FeesCollected(tokenId, collected0, collected1);
        }

        return (collected0, collected1);
    }

    /* ========== ADMIN FUNCTIONS ========== */

    function setRebalancer(address rebalancer, bool status) external onlyOwner {
        isRebalancer[rebalancer] = status;
    }

    function setProtocolFee(uint256 newFeeBPS) external onlyOwner {
        require(newFeeBPS <= 1000, "Fee too high"); // Max 10%
        protocolFeeBPS = newFeeBPS;
    }

    function setTreasury(address newTreasury) external onlyOwner {
        require(newTreasury != address(0), "Invalid treasury");
        treasury = newTreasury;
    }

    function setMinAutoCompoundInterval(
        uint256 newInterval
    ) external onlyOwner {
        require(newInterval >= 1 hours, "Interval too short");
        minAutoCompoundInterval = newInterval;
    }

    function setMinFeesToAutoCompound(uint256 newMin) external onlyOwner {
        require(newMin > 0, "Invalid minimum");
        minFeesToAutoCompound = newMin;
    }
}

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "../interfaces/INonfungiblePositionManager.sol";
import "../interfaces/IUniswapV3Pool.sol";

/**
 * @title AutoCompoundingVault
 * @notice Advanced vault that automatically reinvests collected fees
 *
 * This strategy:
 * 1. Collects trading fees from positions
 * 2. Takes protocol fee (2%)
 * 3. Reinvests remaining fees back into the position
 * 4. Creates compound growth effect
 *
 * Example:
 * - Day 1: 1 ETH position earns 0.01 ETH
 * - Reinvest: Now 1.01 ETH earning
 * - Day 2: 1.01 ETH earns 0.0101 ETH
 * - Compound effect increases over time!
 */
contract AutoCompoundingVault is ERC20, ReentrancyGuard, Ownable {
    INonfungiblePositionManager public immutable positionManager;

    struct CompoundingPosition {
        uint256 tokenId;
        uint256 lastCompoundTime;
        uint256 totalFeesCollected;
        uint256 totalFeesReinvested;
        uint256 compoundCount;
    }

    mapping(address => CompoundingPosition) public positions;

    uint256 public protocolFeeBPS = 200; // 2%
    address public treasury;

    // Compounding settings
    uint256 public minCompoundInterval = 1 days; // Min time between compounds
    uint256 public minFeesToCompound = 0.001 ether; // Min fees needed to compound

    event FeesCompounded(
        address indexed user,
        uint256 indexed tokenId,
        uint256 amount0,
        uint256 amount1,
        uint256 newLiquidity
    );

    event ProtocolFeeCollected(address indexed token, uint256 amount);

    constructor(
        address _positionManager,
        address _treasury
    ) ERC20("AutoCompound Shares", "acLP") {
        positionManager = INonfungiblePositionManager(_positionManager);
        treasury = _treasury;
    }

    /**
     * @notice Collect fees and automatically reinvest them
     * @param tokenId Position token ID
     * @dev Can be called by anyone (keeper bot), but only owner benefits
     */
    function autoCompound(uint256 tokenId) external nonReentrant {
        CompoundingPosition storage pos = positions[msg.sender];
        require(pos.tokenId == tokenId, "Not your position");

        // Check if enough time has passed
        require(
            block.timestamp >= pos.lastCompoundTime + minCompoundInterval,
            "Too soon to compound"
        );

        // Collect fees
        (uint256 amount0, uint256 amount1) = _collectFees(tokenId);

        // Check if fees meet minimum threshold
        uint256 totalValue = amount0 + amount1; // Simplified
        require(totalValue >= minFeesToCompound, "Fees too small");

        // Take protocol fee
        uint256 protocolFee0 = (amount0 * protocolFeeBPS) / 10000;
        uint256 protocolFee1 = (amount1 * protocolFeeBPS) / 10000;

        // Send protocol fees to treasury
        if (protocolFee0 > 0) {
            _sendToTreasury(tokenId, 0, protocolFee0);
        }
        if (protocolFee1 > 0) {
            _sendToTreasury(tokenId, 1, protocolFee1);
        }

        // Calculate amounts to reinvest (98% of fees)
        uint256 reinvest0 = amount0 - protocolFee0;
        uint256 reinvest1 = amount1 - protocolFee1;

        // Increase liquidity with collected fees
        uint128 liquidityAdded = _increaseLiquidity(
            tokenId,
            reinvest0,
            reinvest1
        );

        // Update position tracking
        pos.lastCompoundTime = block.timestamp;
        pos.totalFeesCollected += totalValue;
        pos.totalFeesReinvested += reinvest0 + reinvest1;
        pos.compoundCount++;

        emit FeesCompounded(
            msg.sender,
            tokenId,
            reinvest0,
            reinvest1,
            liquidityAdded
        );
    }

    /**
     * @notice Collect fees from a position
     */
    function _collectFees(
        uint256 tokenId
    ) internal returns (uint256 amount0, uint256 amount1) {
        INonfungiblePositionManager.CollectParams
            memory params = INonfungiblePositionManager.CollectParams({
                tokenId: tokenId,
                recipient: address(this),
                amount0Max: type(uint128).max,
                amount1Max: type(uint128).max
            });

        (amount0, amount1) = positionManager.collect(params);
    }

    /**
     * @notice Increase liquidity in existing position
     */
    function _increaseLiquidity(
        uint256 tokenId,
        uint256 amount0,
        uint256 amount1
    ) internal returns (uint128 liquidity) {
        // In real implementation:
        // 1. Approve tokens to position manager
        // 2. Call increaseLiquidity
        // 3. Handle any leftover tokens

        INonfungiblePositionManager.IncreaseLiquidityParams
            memory params = INonfungiblePositionManager
                .IncreaseLiquidityParams({
                    tokenId: tokenId,
                    amount0Desired: amount0,
                    amount1Desired: amount1,
                    amount0Min: 0,
                    amount1Min: 0,
                    deadline: block.timestamp + 300
                });

        (liquidity, , ) = positionManager.increaseLiquidity(params);
    }

    /**
     * @notice Send protocol fees to treasury
     */
    function _sendToTreasury(
        uint256 tokenId,
        uint8 tokenIndex,
        uint256 amount
    ) internal {
        // Get token address from position
        // Transfer to treasury
        // Emit event

        emit ProtocolFeeCollected(address(0), amount); // Simplified
    }

    /**
     * @notice Calculate compound growth projection
     * @param principal Initial amount
     * @param dailyAPR Daily APR (in basis points)
     * @param numDays Number of days
     * @return finalAmount Projected amount after compounding
     */
    function projectCompoundGrowth(
        uint256 principal,
        uint256 dailyAPR,
        uint256 numDays
    ) external pure returns (uint256 finalAmount) {
        // A = P * (1 + r)^n
        // Where r = dailyAPR / 10000

        finalAmount = principal;
        uint256 rate = 10000 + dailyAPR; // 1 + r

        for (uint256 i = 0; i < numDays; i++) {
            finalAmount = (finalAmount * rate) / 10000;
        }
    }

    /**
     * @notice Get compounding stats for a position
     */
    function getCompoundingStats(
        address user
    )
        external
        view
        returns (
            uint256 totalCollected,
            uint256 totalReinvested,
            uint256 compoundCount,
            uint256 lastCompoundTime,
            bool canCompound
        )
    {
        CompoundingPosition memory pos = positions[user];

        totalCollected = pos.totalFeesCollected;
        totalReinvested = pos.totalFeesReinvested;
        compoundCount = pos.compoundCount;
        lastCompoundTime = pos.lastCompoundTime;
        canCompound =
            block.timestamp >= pos.lastCompoundTime + minCompoundInterval;
    }
}

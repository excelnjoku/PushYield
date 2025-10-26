// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title PushYield Vault Interface
/// @notice Interface for the main vault contract managing Uniswap V3 positions
interface IPushYieldVault {
    /// @notice Strategy risk levels
    enum Strategy {
        CONSERVATIVE, // Wide ranges, lower fees, less IL
        MODERATE, // Medium ranges, balanced risk/reward
        AGGRESSIVE // Narrow ranges, maximum fees, active rebalancing
    }

    /// @notice Position information
    struct Position {
        uint256 tokenId; // Uniswap V3 NFT position ID
        address token0; // First token in the pair
        address token1; // Second token in the pair
        uint24 fee; // Pool fee tier
        Strategy strategy; // Strategy type
        int24 tickLower; // Lower tick of the range
        int24 tickUpper; // Upper tick of the range
        uint128 liquidity; // Current liquidity
        uint256 amount0; // Amount of token0
        uint256 amount1; // Amount of token1
        uint256 lastRebalance; // Timestamp of last rebalance
    }

    /// @notice Emitted when a user deposits into the vault
    event Deposit(
        address indexed user,
        address indexed token0,
        address indexed token1,
        uint256 amount0,
        uint256 amount1,
        uint256 shares
    );

    /// @notice Emitted when a user withdraws from the vault
    event Withdraw(
        address indexed user,
        uint256 shares,
        uint256 amount0,
        uint256 amount1
    );

    /// @notice Emitted when a position is rebalanced
    event Rebalance(
        uint256 indexed tokenId,
        int24 oldTickLower,
        int24 oldTickUpper,
        int24 newTickLower,
        int24 newTickUpper
    );

    /// @notice Emitted when fees are collected
    event FeesCollected(
        uint256 indexed tokenId,
        uint256 amount0,
        uint256 amount1
    );

    /// @notice Emitted when fees are auto-compounded
    event AutoCompounded(
        uint256 indexed tokenId,
        address indexed user,
        uint256 amount0,
        uint256 amount1,
        uint128 liquidityAdded,
        uint256 compoundCount
    );

    /// @notice Emitted when auto-compound status is changed
    event AutoCompoundStatusChanged(
        uint256 indexed tokenId,
        address indexed user,
        bool enabled
    );

    /// @notice Deposit tokens into the vault
    /// @param token0 First token address
    /// @param token1 Second token address
    /// @param amount0 Amount of token0 to deposit
    /// @param amount1 Amount of token1 to deposit
    /// @param strategy Strategy to use for this position
    /// @return shares Amount of vault shares minted
    function deposit(
        address token0,
        address token1,
        uint256 amount0,
        uint256 amount1,
        Strategy strategy
    ) external returns (uint256 shares);

    /// @notice Withdraw tokens from the vault by burning shares
    /// @param shares Amount of shares to burn
    /// @return amount0 Amount of token0 received
    /// @return amount1 Amount of token1 received
    function withdraw(
        uint256 shares
    ) external returns (uint256 amount0, uint256 amount1);

    /// @notice Get user's position information
    /// @param user User address
    /// @return position Position details
    function getUserPosition(
        address user
    ) external view returns (Position memory position);

    /// @notice Get total value locked in the vault
    /// @return tvl Total value in WPC equivalent
    function getTotalValueLocked() external view returns (uint256 tvl);

    /// @notice Get current APY for a position
    /// @param tokenId Position token ID
    /// @return apy Annual percentage yield
    function getAPY(uint256 tokenId) external view returns (uint256 apy);
}

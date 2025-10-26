// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title Fee Calculator Library
/// @notice Calculates fees and APY for positions
library FeeCalculator {
    uint256 private constant SECONDS_PER_YEAR = 365 days;
    uint256 private constant BASIS_POINTS = 10000;

    /// @notice Calculate APY based on accumulated fees
    /// @param feesEarned Total fees earned
    /// @param principal Principal amount invested
    /// @param timeElapsed Time elapsed in seconds
    /// @return apy Annual percentage yield in basis points
    function calculateAPY(
        uint256 feesEarned,
        uint256 principal,
        uint256 timeElapsed
    ) internal pure returns (uint256 apy) {
        if (principal == 0 || timeElapsed == 0) return 0;

        // APY = (fees / principal) * (secondsPerYear / timeElapsed) * 10000
        apy =
            (feesEarned * SECONDS_PER_YEAR * BASIS_POINTS) /
            (principal * timeElapsed);
    }

    /// @notice Calculate protocol fee from collected fees
    /// @param amount0 Amount of token0 fees
    /// @param amount1 Amount of token1 fees
    /// @param feeBPS Protocol fee in basis points (e.g., 200 = 2%)
    /// @return fee0 Protocol fee for token0
    /// @return fee1 Protocol fee for token1
    function calculateProtocolFee(
        uint256 amount0,
        uint256 amount1,
        uint256 feeBPS
    ) internal pure returns (uint256 fee0, uint256 fee1) {
        fee0 = (amount0 * feeBPS) / BASIS_POINTS;
        fee1 = (amount1 * feeBPS) / BASIS_POINTS;
    }

    /// @notice Calculate share allocation for a deposit
    /// @param amount0 Amount of token0 deposited
    /// @param amount1 Amount of token1 deposited
    /// @param totalSupply Current total supply of shares
    /// @param reserve0 Current reserve of token0
    /// @param reserve1 Current reserve of token1
    /// @return shares Amount of shares to mint
    function calculateShares(
        uint256 amount0,
        uint256 amount1,
        uint256 totalSupply,
        uint256 reserve0,
        uint256 reserve1
    ) internal pure returns (uint256 shares) {
        if (totalSupply == 0) {
            // Initial deposit: shares = sqrt(amount0 * amount1)
            shares = sqrt(amount0 * amount1);
        } else {
            // Proportional shares based on smallest ratio
            uint256 shares0 = (amount0 * totalSupply) / reserve0;
            uint256 shares1 = (amount1 * totalSupply) / reserve1;
            shares = shares0 < shares1 ? shares0 : shares1;
        }
    }

    /// @notice Babylonian method for square root
    /// @param x Value to find square root of
    /// @return y Square root of x
    function sqrt(uint256 x) internal pure returns (uint256 y) {
        if (x == 0) return 0;
        uint256 z = (x + 1) / 2;
        y = x;
        while (z < y) {
            y = z;
            z = (x / z + z) / 2;
        }
    }
}

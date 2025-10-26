// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title Tick Math Library
/// @notice Provides functions for calculating tick ranges for different strategies
library TickMath {
    /// @notice The minimum tick that may be passed to #getSqrtRatioAtTick computed from log base 1.0001 of 2**-128
    int24 internal constant MIN_TICK = -887272;

    /// @notice The maximum tick that may be passed to #getSqrtRatioAtTick computed from log base 1.0001 of 2**128
    int24 internal constant MAX_TICK = -MIN_TICK;

    /// @notice Calculate tick range for conservative strategy (±20% from current)
    /// @param currentTick Current pool tick
    /// @param tickSpacing Pool tick spacing
    /// @return tickLower Lower bound tick
    /// @return tickUpper Upper bound tick
    function getConservativeRange(
        int24 currentTick,
        int24 tickSpacing
    ) internal pure returns (int24 tickLower, int24 tickUpper) {
        // ±20% range (approximately ±1800 ticks)
        int24 range = 1800;
        tickLower = currentTick - range;
        tickUpper = currentTick + range;

        // Align to tick spacing
        tickLower = (tickLower / tickSpacing) * tickSpacing;
        tickUpper = (tickUpper / tickSpacing) * tickSpacing;

        // Ensure within bounds
        if (tickLower < MIN_TICK) tickLower = MIN_TICK;
        if (tickUpper > MAX_TICK) tickUpper = MAX_TICK;
    }

    /// @notice Calculate tick range for moderate strategy (±10% from current)
    /// @param currentTick Current pool tick
    /// @param tickSpacing Pool tick spacing
    /// @return tickLower Lower bound tick
    /// @return tickUpper Upper bound tick
    function getModerateRange(
        int24 currentTick,
        int24 tickSpacing
    ) internal pure returns (int24 tickLower, int24 tickUpper) {
        // ±10% range (approximately ±900 ticks)
        int24 range = 900;
        tickLower = currentTick - range;
        tickUpper = currentTick + range;

        tickLower = (tickLower / tickSpacing) * tickSpacing;
        tickUpper = (tickUpper / tickSpacing) * tickSpacing;

        if (tickLower < MIN_TICK) tickLower = MIN_TICK;
        if (tickUpper > MAX_TICK) tickUpper = MAX_TICK;
    }

    /// @notice Calculate tick range for aggressive strategy (±5% from current)
    /// @param currentTick Current pool tick
    /// @param tickSpacing Pool tick spacing
    /// @return tickLower Lower bound tick
    /// @return tickUpper Upper bound tick
    function getAggressiveRange(
        int24 currentTick,
        int24 tickSpacing
    ) internal pure returns (int24 tickLower, int24 tickUpper) {
        // ±5% range (approximately ±450 ticks)
        int24 range = 450;
        tickLower = currentTick - range;
        tickUpper = currentTick + range;

        tickLower = (tickLower / tickSpacing) * tickSpacing;
        tickUpper = (tickUpper / tickSpacing) * tickSpacing;

        if (tickLower < MIN_TICK) tickLower = MIN_TICK;
        if (tickUpper > MAX_TICK) tickUpper = MAX_TICK;
    }

    /// @notice Check if current tick is outside of position range
    /// @param currentTick Current pool tick
    /// @param tickLower Position lower tick
    /// @param tickUpper Position upper tick
    /// @return outOfRange True if position is out of range
    function isOutOfRange(
        int24 currentTick,
        int24 tickLower,
        int24 tickUpper
    ) internal pure returns (bool outOfRange) {
        return currentTick < tickLower || currentTick > tickUpper;
    }

    /// @notice Check if position needs rebalancing (outside of 80% of range)
    /// @param currentTick Current pool tick
    /// @param tickLower Position lower tick
    /// @param tickUpper Position upper tick
    /// @return needsRebalance True if rebalancing is recommended
    function needsRebalancing(
        int24 currentTick,
        int24 tickLower,
        int24 tickUpper
    ) internal pure returns (bool needsRebalance) {
        int24 range = tickUpper - tickLower;
        int24 threshold = (range * 80) / 100; // 80% of range
        int24 midPoint = (tickLower + tickUpper) / 2;
        int24 deviation = currentTick > midPoint
            ? currentTick - midPoint
            : midPoint - currentTick;

        return deviation > (threshold / 2);
    }
}

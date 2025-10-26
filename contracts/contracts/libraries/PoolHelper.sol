// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "../interfaces/IUniswapV3Factory.sol";
import "../interfaces/IUniswapV3Pool.sol";

/// @title Pool Helper
/// @notice Helper library for interacting with Uniswap V3 pools
library PoolHelper {
    /// @notice Get the pool address for a token pair
    /// @param factory Uniswap V3 Factory address
    /// @param token0 First token address
    /// @param token1 Second token address
    /// @param fee Pool fee tier
    /// @return pool Pool address
    function getPool(
        address factory,
        address token0,
        address token1,
        uint24 fee
    ) internal view returns (IUniswapV3Pool pool) {
        require(factory != address(0), "Invalid factory");
        address poolAddress = IUniswapV3Factory(factory).getPool(
            token0,
            token1,
            fee
        );
        require(poolAddress != address(0), "Pool does not exist");
        return IUniswapV3Pool(poolAddress);
    }

    /// @notice Get current tick from pool
    /// @param pool Uniswap V3 pool
    /// @return tick Current tick
    function getCurrentTick(
        IUniswapV3Pool pool
    ) internal view returns (int24 tick) {
        (, tick, , , , , ) = pool.slot0();
    }

    /// @notice Get pool tokens
    /// @param pool Uniswap V3 pool
    /// @return token0 First token
    /// @return token1 Second token
    function getTokens(
        IUniswapV3Pool pool
    ) internal view returns (address token0, address token1) {
        token0 = pool.token0();
        token1 = pool.token1();
    }

    /// @notice Sort two tokens
    /// @param tokenA First token
    /// @param tokenB Second token
    /// @return token0 Lower address token
    /// @return token1 Higher address token
    function sortTokens(
        address tokenA,
        address tokenB
    ) internal pure returns (address token0, address token1) {
        require(tokenA != tokenB, "Identical addresses");
        (token0, token1) = tokenA < tokenB
            ? (tokenA, tokenB)
            : (tokenB, tokenA);
        require(token0 != address(0), "Zero address");
    }
}

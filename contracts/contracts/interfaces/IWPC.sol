// SPDX-License-Identifier: MIT
pragma solidity >=0.7.6;

/// @title Wrapped PC (WPC) Interface
/// @notice Interface for interacting with WPC (Wrapped Push Chain native token)
interface IWPC {
    /// @notice Deposit PC to get WPC
    function deposit() external payable;

    /// @notice Withdraw PC by burning WPC
    function withdraw(uint256 wad) external;

    /// @notice Get WPC balance of an account
    function balanceOf(address account) external view returns (uint256);

    /// @notice Transfer WPC
    function transfer(address dst, uint256 wad) external returns (bool);

    /// @notice Approve WPC spending
    function approve(address guy, uint256 wad) external returns (bool);

    /// @notice Check WPC allowance
    function allowance(
        address owner,
        address spender
    ) external view returns (uint256);

    /// @notice Transfer WPC from another account
    function transferFrom(
        address src,
        address dst,
        uint256 wad
    ) external returns (bool);
}

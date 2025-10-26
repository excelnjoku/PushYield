export const ABI = [
    // Minimal ABI subset used by the UI
    {
        "inputs": [
            { "internalType": "address", "name": "user", "type": "address" }
        ],
        "name": "getUserPosition",
        "outputs": [
            {
                "components": [
                    { "internalType": "uint256", "name": "tokenId", "type": "uint256" },
                    { "internalType": "address", "name": "token0", "type": "address" },
                    { "internalType": "address", "name": "token1", "type": "address" },
                    { "internalType": "uint24", "name": "fee", "type": "uint24" },
                    { "internalType": "uint8", "name": "strategy", "type": "uint8" },
                    { "internalType": "int24", "name": "tickLower", "type": "int24" },
                    { "internalType": "int24", "name": "tickUpper", "type": "int24" },
                    { "internalType": "uint128", "name": "liquidity", "type": "uint128" },
                    { "internalType": "uint256", "name": "amount0", "type": "uint256" },
                    { "internalType": "uint256", "name": "amount1", "type": "uint256" },
                    { "internalType": "uint256", "name": "lastRebalance", "type": "uint256" }
                ],
                "internalType": "struct IPushYieldVault.Position",
                "name": "position",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getTotalValueLocked",
        "outputs": [{ "internalType": "uint256", "name": "tvl", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }],
        "name": "getAutoCompoundStats",
        "outputs": [
            { "internalType": "uint256", "name": "lastCompoundTime", "type": "uint256" },
            { "internalType": "uint256", "name": "totalFeesCollected", "type": "uint256" },
            { "internalType": "uint256", "name": "totalFeesReinvested", "type": "uint256" },
            { "internalType": "uint256", "name": "compoundCount", "type": "uint256" },
            { "internalType": "bool", "name": "autoCompoundEnabled", "type": "bool" },
            { "internalType": "bool", "name": "canCompoundNow", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "bool", "name": "enable", "type": "bool" }],
        "name": "setAutoCompound",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }],
        "name": "autoCompound",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "address", "name": "account", "type": "address" }],
        "name": "balanceOf",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }],
        "name": "getAPY",
        "outputs": [{ "internalType": "uint256", "name": "apy", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    }
] as const;

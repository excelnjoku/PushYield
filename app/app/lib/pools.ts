export type PoolInfo = {
    id: string;
    name: string;
    token0: { symbol: string; address: string; decimals?: number };
    token1: { symbol: string; address: string; decimals?: number };
    fee: number; // in bps (e.g., 500 = 0.05%)
    description?: string;
};

// Curated Push Testnet pools
export const POOLS: PoolInfo[] = [
    {
        id: 'wpc-peth-500',
        name: 'WPC / pETH',
        token0: { symbol: 'WPC', address: '0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9', decimals: 18 },
        token1: { symbol: 'pETH', address: '0x2971824Db68229D087931155C2b8bB820B275809', decimals: 18 },
        fee: 500,
        description: 'Primary liquidity pair on Push Testnet (0.05% fee tier).',
    },
    {
        id: 'usdt-usdc-100',
        name: 'USDT / USDC',
        token0: { symbol: 'USDT', address: '0xf5065BA2DBF1Ec636531253449983f0EafebfD87', decimals: 6 },
        token1: { symbol: 'USDC', address: '0x8afc81487682024368AC225B799C3b325D82BEB4', decimals: 6 },
        fee: 100,
        description: 'Stablecoin pair for testing - low volatility, mintable test tokens (0.01% fee tier).',
    },
];

export function getPoolById(id: string) {
    return POOLS.find((p) => p.id === id);
}

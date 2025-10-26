export const PUSH_TESTNET_RPC = process.env.NEXT_PUBLIC_PUSH_RPC ?? 'https://evm.rpc-testnet-donut-node1.push.org/';

// Set via NEXT_PUBLIC_VAULT_ADDRESS in .env.local
export const VAULT_ADDRESS = process.env.NEXT_PUBLIC_VAULT_ADDRESS ?? '';

export const CHAIN = {
    id: 42101,
    name: 'Push Testnet',
    rpcUrls: [PUSH_TESTNET_RPC],
} as const;

export const PUSH_RPC = process.env.NEXT_PUBLIC_PUSH_RPC || 'https://evm.rpc-testnet-donut-node1.push.org';
export const VAULT_ADDRESS = process.env.NEXT_PUBLIC_VAULT_ADDRESS || '0x0000000000000000000000000000000000000000'; // TODO: set real address

export const CHAIN = {
    id: 42101, // Push Chain testnet
    rpcUrls: [PUSH_RPC],
    name: 'Push Chain Testnet',
};

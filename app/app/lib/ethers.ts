"use client";

import { BrowserProvider, Contract, JsonRpcProvider } from 'ethers';
import { CHAIN, VAULT_ADDRESS } from './addresses';
import vault from '../abis/PushYieldVault.json';
import erc20 from '../abis/ERC20.json';

export function getProvider() {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
        return new BrowserProvider((window as any).ethereum);
    }
    return new JsonRpcProvider(CHAIN.rpcUrls[0], CHAIN.id);
}

export async function getSigner() {
    const provider = getProvider();
    // BrowserProvider has getSigner(), JsonRpcProvider does not. Narrow by type.
    if ('getSigner' in provider && typeof (provider as any).getSigner === 'function') {
        return (provider as any).getSigner();
    }
    throw new Error('No wallet available for signing');
}

export function getVaultContract(readonly = true): any {
    const provider = getProvider();
    const runner = readonly ? provider : undefined;
    return new Contract(VAULT_ADDRESS, vault, runner ?? provider);
}

export function getErc20Contract(address: string, readonly = true): any {
    const provider = getProvider();
    const runner = readonly ? provider : undefined;
    return new Contract(address, (erc20 as any).abi, runner ?? provider);
}

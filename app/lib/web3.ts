import { BrowserProvider, Contract, JsonRpcProvider, Provider, Signer } from 'ethers';
import { VAULT_ADDRESS, PUSH_RPC } from './config';
import { ABI as PushYieldVaultABI } from '@/abis/pushYieldVault';

export function getBrowserProvider(): BrowserProvider | null {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
        return new BrowserProvider((window as any).ethereum);
    }
    return null;
}

export function getRpcProvider(): Provider {
    return new JsonRpcProvider(PUSH_RPC);
}

export async function getSigner(): Promise<Signer> {
    const browser = getBrowserProvider();
    if (!browser) throw new Error('No browser wallet provider found');
    const accounts = await browser.send('eth_requestAccounts', []);
    return await browser.getSigner(accounts[0]);
}

export function getVaultContract(providerOrSigner?: Provider | Signer) {
    const p = providerOrSigner ?? getRpcProvider();
    return new Contract(VAULT_ADDRESS, PushYieldVaultABI, p);
}

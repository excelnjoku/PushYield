"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { getProvider, getSigner, getVaultContract, getErc20Contract } from '../lib/ethers';
import { VAULT_ADDRESS } from '../lib/addresses';
import { isAddress, parseUnits } from 'ethers';

export type AutoCompoundStats = {
    lastCompoundTime: bigint;
    totalFeesCollected: bigint;
    totalFeesReinvested: bigint;
    compoundCount: bigint;
    autoCompoundEnabled: boolean;
    canCompoundNow?: boolean;
};

export function useVault() {
    const [address, setAddress] = useState<string | null>(null);
    const [tokenId, setTokenId] = useState<bigint | null>(null);
    const [stats, setStats] = useState<AutoCompoundStats | null>(null);
    const [tvl, setTvl] = useState<bigint | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userShares, setUserShares] = useState<bigint | null>(null);
    const [positionValue, setPositionValue] = useState<{ amount0: bigint; amount1: bigint } | null>(null);

    const ready = useMemo(() => !!VAULT_ADDRESS, []);

    const refresh = useCallback(async () => {
        try {
            setError(null);
            const vault = getVaultContract(true);

            // Fetch user position if connected
            if (address) {
                try {
                    const pos = await vault.getUserPosition(address);
                    if (pos && pos.tokenId && pos.tokenId !== BigInt(0)) {
                        setTokenId(pos.tokenId as bigint);

                        // Store position amounts
                        setPositionValue({
                            amount0: pos.amount0,
                            amount1: pos.amount1
                        });

                        // Get user's share balance
                        try {
                            const balance = await vault.balanceOf(address);
                            setUserShares(balance);
                        } catch {
                            setUserShares(null);
                        }

                        try {
                            const s = await vault.getAutoCompoundStats(pos.tokenId);
                            setStats({
                                lastCompoundTime: s.lastCompoundTime,
                                totalFeesCollected: s.totalFeesCollected,
                                totalFeesReinvested: s.totalFeesReinvested,
                                compoundCount: s.compoundCount,
                                autoCompoundEnabled: s.autoCompoundEnabled,
                                canCompoundNow: s.canCompoundNow,
                            });
                        } catch {
                            // Stats not available, use defaults
                            setStats(null);
                        }
                    } else {
                        setTokenId(null);
                        setStats(null);
                        setUserShares(null);
                        setPositionValue(null);
                    }
                } catch (posError: any) {
                    // No position exists or contract doesn't support getUserPosition
                    console.log('No position found:', posError.message);
                    setTokenId(null);
                    setStats(null);
                    setUserShares(null);
                    setPositionValue(null);
                }
            }

            // Fetch TVL
            try {
                const tvlValue = await vault.getTotalValueLocked();
                setTvl(tvlValue as bigint);
            } catch {
                // TVL not available, use default
                setTvl(BigInt(0));
            }
        } catch (e: any) {
            console.error('Refresh error:', e);
            setError(e.message ?? String(e));
        }
    }, [address]);

    const connect = useCallback(async () => {
        try {
            // Trigger wallet connection
            const provider = getProvider() as any;
            if (provider?.send) {
                const accounts: string[] = await provider.send('eth_requestAccounts', []);
                setAddress(accounts?.[0] ?? null);
            }
        } catch (e: any) {
            setError(e.message ?? String(e));
        }
    }, []);

    const setAutoCompound = useCallback(async (enable: boolean) => {
        const signer = await getSigner();
        const vault = getVaultContract(false).connect(signer);
        if (!tokenId) throw new Error('No position found for this wallet');
        const tx = await vault.setAutoCompound(enable);
        await tx.wait();
        await refresh();
        return tx.hash as string;
    }, [tokenId, refresh]);

    const compoundNow = useCallback(async () => {
        const signer = await getSigner();
        const vault = getVaultContract(false).connect(signer);
        if (!tokenId) throw new Error('No position found for this wallet');
        const tx = await vault.autoCompound(tokenId);
        await tx.wait();
        await refresh();
        return tx.hash as string;
    }, [tokenId, refresh]);

    const ensureAllowance = useCallback(async (token: string, owner: string, spender: string, amount: bigint) => {
        const erc = getErc20Contract(token, true);
        const current: bigint = await erc.allowance(owner, spender);
        if (current >= amount) return;
        const signer = await getSigner();
        const ercWrite = getErc20Contract(token, false).connect(signer);
        const tx = await ercWrite.approve(spender, amount);
        await tx.wait();
    }, []);

    const deposit = useCallback(async (token0: string, token1: string, amount0: string, amount1: string, strategy: number) => {
        if (!address) throw new Error('Connect wallet first');
        if (!isAddress(token0) || !isAddress(token1)) throw new Error('Invalid token address');
        const signer = await getSigner();
        const vault = getVaultContract(false).connect(signer);
        const erc0 = getErc20Contract(token0, true);
        const erc1 = getErc20Contract(token1, true);
        const d0: number = await erc0.decimals();
        const d1: number = await erc1.decimals();
        const a0 = parseUnits(amount0 || '0', d0);
        const a1 = parseUnits(amount1 || '0', d1);
        await ensureAllowance(token0, address, VAULT_ADDRESS, a0);
        await ensureAllowance(token1, address, VAULT_ADDRESS, a1);
        const tx = await vault.deposit(token0, token1, a0, a1, strategy);
        await tx.wait();
        await refresh();
        return tx.hash as string;
    }, [address, ensureAllowance, refresh]);

    const withdraw = useCallback(async (shares: string) => {
        const signer = await getSigner();
        const vault = getVaultContract(false).connect(signer);
        const s = BigInt(shares);
        const tx = await vault.withdraw(s);
        await tx.wait();
        await refresh();
        return tx.hash as string;
    }, [refresh]);

    useEffect(() => {
        // Detect active account on load and listen for changes
        const detectAccount = async () => {
            try {
                const provider = getProvider() as any;
                if (provider?.send) {
                    const accounts: string[] = await provider.send('eth_accounts', []);
                    const newAddress = accounts?.[0] ?? null;
                    if (newAddress !== address) {
                        setAddress(newAddress);
                    }
                }
            } catch { }
        };

        detectAccount();

        // Poll for account changes every 1 second
        const interval = setInterval(detectAccount, 1000);

        // Listen for account changes
        if (typeof window !== 'undefined' && (window as any).ethereum) {
            const ethereum = (window as any).ethereum;

            const handleAccountsChanged = (accounts: string[]) => {
                setAddress(accounts?.[0] ?? null);
            };

            ethereum.on('accountsChanged', handleAccountsChanged);

            // Cleanup
            return () => {
                clearInterval(interval);
                ethereum.removeListener('accountsChanged', handleAccountsChanged);
            };
        }

        return () => clearInterval(interval);
    }, [address]);

    useEffect(() => {
        (async () => {
            setLoading(true);
            await refresh();
            setLoading(false);
        })();
    }, [refresh]);

    return {
        ready,
        address,
        tokenId,
        stats,
        tvl,
        loading,
        error,
        userShares,
        positionValue,
        connect,
        setAutoCompound,
        compoundNow,
        refresh,
        deposit,
        withdraw,
    } as const;
}

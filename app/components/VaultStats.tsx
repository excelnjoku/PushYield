'use client';

import { useEffect, useState } from 'react';
import { getVaultContract, getSigner } from '@/lib/web3';
import { BarChart3, RefreshCw } from 'lucide-react';

export function VaultStats() {
    const [tvl, setTvl] = useState<string>('—');
    const [positions, setPositions] = useState<string>('—');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const run = async () => {
            try {
                const vault = getVaultContract();
                const [rawTvl, totalPositions] = await Promise.all([
                    vault.getTotalValueLocked(),
                    vault.totalPositions(),
                ]);
                setTvl(formatUsd(rawTvl));
                setPositions(totalPositions.toString());
            } catch (e) {
                console.error(e);
            }
        };
        run();
    }, []);

    const refresh = async () => {
        setLoading(true);
        try {
            const vault = getVaultContract();
            const [rawTvl, totalPositions] = await Promise.all([
                vault.getTotalValueLocked(),
                vault.totalPositions(),
            ]);
            setTvl(formatUsd(rawTvl));
            setPositions(totalPositions.toString());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                    <BarChart3 className="w-6 h-6 text-indigo-600" />
                    <button onClick={refresh} className="text-sm text-indigo-600 hover:underline flex items-center gap-1">
                        <RefreshCw className="w-4 h-4" /> {loading ? 'Refreshing…' : 'Refresh'}
                    </button>
                </div>
                <div className="text-2xl font-bold text-black">{tvl}</div>
                <div className="text-gray-600">Total Value Locked</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <div className="text-gray-600 mb-2">Active Positions</div>
                <div className="text-2xl font-bold text-black">{positions}</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <div className="text-gray-600 mb-2">Network</div>
                <div className="text-2xl font-bold text-black">Push Testnet</div>
            </div>
        </div>
    );
}

function formatUsd(n: any) {
    try {
        const v = Number(n.toString()) / 1e18;
        return `$${v.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    } catch {
        return '—';
    }
}

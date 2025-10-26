"use client";

import { PoolInfo } from "../lib/pools";

type Props = {
    pool: PoolInfo;
    onDeposit: (pool: PoolInfo) => void;
};

export function PoolCard({ pool, onDeposit }: Props) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div>
                    <div className="text-black font-semibold">{pool.name}</div>
                    <div className="text-gray-600 text-sm">Fee: {(pool.fee / 10000).toLocaleString(undefined, { style: 'percent', minimumFractionDigits: 2 })}</div>
                </div>
                <div className="text-sm text-gray-500 font-mono">{pool.id}</div>
            </div>
            {pool.description && (
                <div className="text-gray-700 text-sm">{pool.description}</div>
            )}
            <div className="flex items-center gap-2 text-sm">
                <span className="px-2 py-1 rounded-md border bg-gray-50">{pool.token0.symbol}</span>
                <span className="text-gray-400">/</span>
                <span className="px-2 py-1 rounded-md border bg-gray-50">{pool.token1.symbol}</span>
            </div>
            <div className="mt-2">
                <button onClick={() => onDeposit(pool)} className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700">Deposit</button>
            </div>
        </div>
    );
}

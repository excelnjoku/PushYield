"use client";

import { useState } from 'react';
import { WalletProvider } from '@/components/WalletConnect';
import { useVault } from '../hooks/useVault';
import { Header } from '../components/Header';
import { TrendingUp, Zap, RefreshCw, ArrowDownCircle, ArrowUpCircle, Info } from 'lucide-react';
import Link from 'next/link';

export default function VaultPage() {
    const { ready, address, tokenId, stats, tvl, loading, error, userShares, positionValue, connect, setAutoCompound, compoundNow, refresh, deposit, withdraw } = useVault();
    const [token0, setToken0] = useState('');
    const [amount0, setAmount0] = useState('');
    const [token1, setToken1] = useState('');
    const [amount1, setAmount1] = useState('');
    const [strategy, setStrategy] = useState(1);
    const [withdrawShares, setWithdrawShares] = useState('');
    const [pending, setPending] = useState(false);

    const handleDeposit = async () => {
        try {
            setPending(true);
            await deposit(token0, token1, amount0, amount1, strategy);
            setPending(false);
            setAmount0('');
            setAmount1('');
            setToken0('');
            setToken1('');
        } catch (e) {
            console.error(e);
            setPending(false);
        }
    };

    const handleWithdraw = async () => {
        try {
            setPending(true);
            await withdraw(withdrawShares);
            setPending(false);
            setWithdrawShares('');
        } catch (e) {
            console.error(e);
            setPending(false);
        }
    };

    return (
        <WalletProvider>
            <div className="min-h-screen bg-gray-50">
                <Header />

                <main className="max-w-7xl mx-auto px-6 py-8">
                    {/* Page Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-black mb-2">Vault</h1>
                        <p className="text-gray-600">Manage your liquidity positions and auto-compounding strategy. Try the USDT/USDC stablecoin pool for easy testing!</p>
                    </div>

                    {!ready && (
                        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                            <Info className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-yellow-800">
                                <strong>Configuration Required:</strong> Set NEXT_PUBLIC_VAULT_ADDRESS in .env.local to enable vault interactions.
                            </div>
                        </div>
                    )}

                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">Total Share Supply</span>
                                <TrendingUp className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-3xl font-bold text-black">
                                {tvl ? (Number(tvl) / 1e18).toLocaleString(undefined, { maximumFractionDigits: 2 }) : '0.00'}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Total pyLP tokens minted</p>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">Your Shares</span>
                                <Zap className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-3xl font-bold text-black">
                                {userShares ? (Number(userShares) / 1e18).toLocaleString(undefined, { maximumFractionDigits: 4 }) : '0.00'}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                                {tokenId ? `Position #${tokenId.toString()}` : 'No active position'}
                            </p>
                            {!tokenId && address && (
                                <Link href="/pools" className="mt-3 inline-block text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                                    Explore Pools →
                                </Link>
                            )}
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">Total Compounds</span>
                                <RefreshCw className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-3xl font-bold text-black">
                                {stats?.compoundCount ? Number(stats.compoundCount).toLocaleString() : '0'}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Automated reinvestments</p>
                        </div>
                    </div>

                    {/* No Position State */}
                    {address && !tokenId && (
                        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8 text-center">
                            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-8 h-8 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-black mb-2">No Active Position</h3>
                            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                You don't have a position in the vault yet. Browse available pools and deposit to start earning fees with auto-compounding.
                            </p>
                            <Link href="/pools" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                                Browse Pools
                                <ArrowUpCircle className="w-4 h-4" />
                            </Link>
                        </div>
                    )}

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Auto-Compound Panel */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-black mb-4">Auto-Compound</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                    <span className="text-sm text-gray-600">Status</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${stats?.autoCompoundEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                        {stats?.autoCompoundEnabled ? 'Enabled' : 'Disabled'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                    <span className="text-sm text-gray-600">Last Compound</span>
                                    <span className="text-sm font-medium text-black">
                                        {stats?.lastCompoundTime && Number(stats.lastCompoundTime) > 0
                                            ? new Date(Number(stats.lastCompoundTime) * 1000).toLocaleDateString()
                                            : 'Never'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                    <span className="text-sm text-gray-600">Fees Collected</span>
                                    <span className="text-sm font-medium text-black">{stats ? Number(stats.totalFeesCollected).toLocaleString() : '0'}</span>
                                </div>

                                <div className="flex items-center justify-between py-3">
                                    <span className="text-sm text-gray-600">Fees Reinvested</span>
                                    <span className="text-sm font-medium text-black">{stats ? Number(stats.totalFeesReinvested).toLocaleString() : '0'}</span>
                                </div>
                            </div>

                            {!address ? (
                                <button
                                    onClick={connect}
                                    className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                                >
                                    Connect Wallet
                                </button>
                            ) : (
                                <div className="space-y-3">
                                    <button
                                        onClick={() => setAutoCompound(!(stats?.autoCompoundEnabled ?? false))}
                                        disabled={!ready || !tokenId || loading}
                                        className="w-full px-6 py-3 border border-gray-300 text-black rounded-lg font-medium hover:border-indigo-500 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {stats?.autoCompoundEnabled ? 'Disable' : 'Enable'} Auto-Compound
                                    </button>

                                    <button
                                        onClick={compoundNow}
                                        disabled={!ready || !tokenId || loading || !stats?.canCompoundNow}
                                        className="w-full px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                                        {loading ? 'Processing...' : 'Compound Now'}
                                    </button>

                                    <button
                                        onClick={refresh}
                                        className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:border-gray-400 transition-colors"
                                    >
                                        Refresh Data
                                    </button>
                                </div>
                            )}

                            {error && (
                                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                                    {error}
                                </div>
                            )}
                        </div>

                        {/* Position Details Panel */}
                        {tokenId && positionValue && (
                            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                                <h2 className="text-xl font-semibold text-black mb-4">Your Deposited Amounts</h2>

                                <div className="space-y-4">
                                    <div className="p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-600">Token 0</span>
                                            <span className="text-lg font-bold text-black">
                                                {(Number(positionValue.amount0) / 1e18).toLocaleString(undefined, { maximumFractionDigits: 6 })}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500">Initial deposit amount</p>
                                    </div>

                                    <div className="p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-600">Token 1</span>
                                            <span className="text-lg font-bold text-black">
                                                {(Number(positionValue.amount1) / 1e18).toLocaleString(undefined, { maximumFractionDigits: 6 })}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500">Initial deposit amount</p>
                                    </div>

                                    <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-indigo-900">Your Share Tokens</span>
                                            <span className="text-lg font-bold text-indigo-600">
                                                {userShares ? (Number(userShares) / 1e18).toLocaleString(undefined, { maximumFractionDigits: 4 }) : '0'} pyLP
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Deposit Panel */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-semibold text-black">Deposit</h2>
                                <Link href="/pools" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                                    Browse Pools
                                </Link>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Token 0 Address</label>
                                    <input
                                        value={token0}
                                        onChange={(e) => setToken0(e.target.value)}
                                        placeholder="0x..."
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount 0</label>
                                    <input
                                        value={amount0}
                                        onChange={(e) => setAmount0(e.target.value)}
                                        placeholder="0.0"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Token 1 Address</label>
                                    <input
                                        value={token1}
                                        onChange={(e) => setToken1(e.target.value)}
                                        placeholder="0x..."
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount 1</label>
                                    <input
                                        value={amount1}
                                        onChange={(e) => setAmount1(e.target.value)}
                                        placeholder="0.0"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Strategy</label>
                                    <select
                                        value={strategy}
                                        onChange={(e) => setStrategy(Number(e.target.value))}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    >
                                        <option value={0}>Conservative</option>
                                        <option value={1}>Moderate</option>
                                        <option value={2}>Aggressive</option>
                                    </select>
                                </div>

                                <button
                                    disabled={!ready || !address || pending}
                                    onClick={handleDeposit}
                                    className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    <ArrowDownCircle className="w-4 h-4" />
                                    {pending ? 'Processing...' : 'Deposit'}
                                </button>
                            </div>

                            {/* Withdraw Section */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h3 className="text-lg font-semibold text-black mb-4">Withdraw</h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Shares</label>
                                        <input
                                            value={withdrawShares}
                                            onChange={(e) => setWithdrawShares(e.target.value)}
                                            placeholder="0"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        />
                                    </div>

                                    <button
                                        disabled={!ready || !address || pending}
                                        onClick={handleWithdraw}
                                        className="w-full px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        <ArrowUpCircle className="w-4 h-4" />
                                        Withdraw
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </WalletProvider>
    );
}

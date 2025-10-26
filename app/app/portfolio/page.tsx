'use client';

import { useEffect, useState } from 'react';
import { WalletProvider } from '@/components/WalletConnect';
import { getVaultContract, getSigner } from '@/lib/web3';
import { Header } from '../components/Header';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, DollarSign, Target, Zap, RefreshCw, Calendar } from 'lucide-react';
import Link from 'next/link';

// Mock portfolio analytics data
const portfolioValueHistory = [
    { date: 'Jan 1', value: 1000, fees: 50 },
    { date: 'Jan 8', value: 1150, fees: 125 },
    { date: 'Jan 15', value: 1280, fees: 180 },
    { date: 'Jan 22', value: 1420, fees: 245 },
    { date: 'Jan 29', value: 1650, fees: 320 },
    { date: 'Feb 5', value: 1890, fees: 410 },
];

const feesEarnedData = [
    { week: 'Week 1', fees: 45 },
    { week: 'Week 2', fees: 67 },
    { week: 'Week 3', fees: 82 },
    { week: 'Week 4', fees: 95 },
    { week: 'Week 5', fees: 112 },
    { week: 'Week 6', fees: 128 },
];

const compoundHistory = [
    { date: 'Jan 5', amount: 23 },
    { date: 'Jan 12', amount: 31 },
    { date: 'Jan 19', amount: 28 },
    { date: 'Jan 26', amount: 42 },
    { date: 'Feb 2', amount: 38 },
];

export default function PortfolioPage() {
    const [account, setAccount] = useState<string>('');
    const [position, setPosition] = useState<any>(null);
    const [auto, setAuto] = useState<{ enabled: boolean; can: boolean }>({ enabled: false, can: false });
    const [shareBalance, setShareBalance] = useState<string>('0');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const run = async () => {
            try {
                const signer = await getSigner().catch(() => null);
                if (!signer) return;
                const addr = await signer.getAddress();
                setAccount(addr);
                const vault = getVaultContract(signer.provider!);

                try {
                    const pos = await vault.getUserPosition(addr);
                    if (pos && pos.tokenId && pos.tokenId.toString() !== '0') {
                        setPosition(pos);
                        try {
                            const s = await vault.getAutoCompoundStats(pos.tokenId);
                            setAuto({ enabled: s.autoCompoundEnabled, can: s.canCompoundNow });
                        } catch {
                            // Stats not available
                            setAuto({ enabled: false, can: false });
                        }
                    }
                } catch (posError) {
                    console.log('No position found:', posError);
                    setPosition(null);
                }

                try {
                    const bal = await vault.balanceOf(addr);
                    setShareBalance(bal.toString());
                } catch {
                    setShareBalance('0');
                }
            } catch (e) {
                console.error('Portfolio load error:', e);
            }
        };
        run();
    }, []);

    const toggleAuto = async (enable: boolean) => {
        setLoading(true);
        try {
            const signer = await getSigner();
            const vault = getVaultContract(signer);
            const tx = await vault.setAutoCompound(enable);
            await tx.wait();
            const addr = await signer.getAddress();

            try {
                const pos = await vault.getUserPosition(addr);
                if (pos && pos.tokenId && pos.tokenId.toString() !== '0') {
                    setPosition(pos);
                    try {
                        const s = await vault.getAutoCompoundStats(pos.tokenId);
                        setAuto({ enabled: s.autoCompoundEnabled, can: s.canCompoundNow });
                    } catch {
                        setAuto({ enabled: false, can: false });
                    }
                }
            } catch (posError) {
                console.log('Position update failed:', posError);
            }
        } catch (error) {
            console.error('Toggle auto-compound error:', error);
        } finally {
            setLoading(false);
        }
    };

    const doCompound = async () => {
        if (!position?.tokenId) return;
        setLoading(true);
        try {
            const signer = await getSigner();
            const vault = getVaultContract(signer);
            const tx = await vault.autoCompound(position.tokenId);
            await tx.wait();
        } finally { setLoading(false); }
    };

    return (
        <WalletProvider>
            <div className="min-h-screen bg-gray-50">
                <Header />

                <main className="max-w-7xl mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-black mb-2">Portfolio Analytics</h1>
                        <p className="text-gray-600">Track your position performance and earnings over time</p>
                    </div>

                    {!account && (
                        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
                            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target className="w-8 h-8 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-black mb-2">Connect Your Wallet</h3>
                            <p className="text-gray-600 mb-4">View your portfolio analytics and position details</p>
                        </div>
                    )}

                    {account && (
                        <div className="space-y-6">
                            {/* Portfolio Overview Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-600">Portfolio Value</span>
                                        <DollarSign className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div className="text-2xl font-bold text-black">$1,890</div>
                                    <div className="text-xs text-green-600 mt-1">+89% all time</div>
                                </div>

                                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-600">Total Fees Earned</span>
                                        <TrendingUp className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div className="text-2xl font-bold text-black">$410</div>
                                    <div className="text-xs text-gray-600 mt-1">From liquidity provision</div>
                                </div>

                                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-600">Share Balance</span>
                                        <Zap className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div className="text-2xl font-bold text-black">{formatEther(shareBalance)}</div>
                                    <div className="text-xs text-gray-600 mt-1">pyLP tokens</div>
                                </div>

                                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-600">Auto-Compounds</span>
                                        <RefreshCw className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div className="text-2xl font-bold text-black">24</div>
                                    <div className="text-xs text-gray-600 mt-1">Last 30 days</div>
                                </div>
                            </div>

                            {/* Portfolio Value Chart */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-black">Portfolio Value Over Time</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Calendar className="w-4 h-4" />
                                        <span>Last 6 weeks</span>
                                    </div>
                                </div>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={portfolioValueHistory}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                        <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                                        <YAxis stroke="#6b7280" fontSize={12} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                            formatter={(value: any) => [`$${value}`, 'Value']}
                                        />
                                        <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fill="url(#colorValue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Charts Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Fees Earned */}
                                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-black mb-4">Weekly Fees Earned</h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <BarChart data={feesEarnedData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                            <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
                                            <YAxis stroke="#6b7280" fontSize={12} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                                formatter={(value: any) => [`$${value}`, 'Fees']}
                                            />
                                            <Bar dataKey="fees" fill="#10b981" radius={[8, 8, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Compound History */}
                                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-black mb-4">Compound History</h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <LineChart data={compoundHistory}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                            <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                                            <YAxis stroke="#6b7280" fontSize={12} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                                formatter={(value: any) => [`$${value}`, 'Compounded']}
                                            />
                                            <Line type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 5 }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Position Details */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                                    <h3 className="text-xl font-semibold text-black mb-4">Position Details</h3>
                                    {position?.tokenId && position.tokenId.toString() !== '0' ? (
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                <span className="text-sm text-gray-600">Token ID</span>
                                                <span className="font-mono font-medium text-black">{position.tokenId.toString()}</span>
                                            </div>
                                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                <span className="text-sm text-gray-600">Liquidity</span>
                                                <span className="font-medium text-black">{position.liquidity?.toString?.() || '—'}</span>
                                            </div>
                                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                <span className="text-sm text-gray-600">Token 0 Amount</span>
                                                <span className="font-medium text-black">{(Number(position.amount0?.toString?.() || 0) / 1e18).toFixed(4)}</span>
                                            </div>
                                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                <span className="text-sm text-gray-600">Token 1 Amount</span>
                                                <span className="font-medium text-black">{(Number(position.amount1?.toString?.() || 0) / 1e18).toFixed(4)}</span>
                                            </div>
                                            <div className="flex items-center justify-between py-3">
                                                <span className="text-sm text-gray-600">Auto-Compound Status</span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${auto.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                                    {auto.enabled ? 'Enabled' : 'Disabled'}
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <div className="text-gray-600 mb-4">No active position</div>
                                            <Link href="/pools" className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700">
                                                Explore Pools
                                            </Link>
                                        </div>
                                    )}
                                </div>

                                {/* Quick Actions */}
                                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-black mb-4">Quick Actions</h3>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => toggleAuto(true)}
                                            disabled={loading || !position?.tokenId || auto.enabled}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-black font-medium hover:border-indigo-500 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Enable Auto-Compound
                                        </button>
                                        <button
                                            onClick={() => toggleAuto(false)}
                                            disabled={loading || !position?.tokenId || !auto.enabled}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-black font-medium hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Disable Auto-Compound
                                        </button>
                                        <button
                                            onClick={doCompound}
                                            disabled={!auto.can || loading || !position?.tokenId}
                                            className="w-full px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                                        >
                                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                                            Compound Now
                                        </button>
                                        <Link href="/vault" className="block w-full px-4 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-900 text-center transition-colors">
                                            Manage Position
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Wallet Info */}
                            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                                <div className="text-sm text-gray-600 mb-1">Wallet Address</div>
                                <div className="text-black font-mono text-sm break-all">{account}</div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </WalletProvider>
    );
}

function formatEther(n: string) {
    try { return (Number(n) / 1e18).toLocaleString(); } catch { return '0'; }
}

"use client";

import { useState } from 'react';
import { POOLS, PoolInfo } from "../lib/pools";
import { PoolCard } from "../components/PoolCard";
import { Modal } from "../components/Modal";
import { useVault } from "../hooks/useVault";
import { Header } from "../components/Header";
import { WalletProvider } from '@/components/WalletConnect';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { TrendingUp, DollarSign, Activity, Percent } from 'lucide-react';

// Mock pool analytics data
const poolVolumeData = [
    { name: 'Mon', volume: 45000 },
    { name: 'Tue', volume: 52000 },
    { name: 'Wed', volume: 48000 },
    { name: 'Thu', volume: 61000 },
    { name: 'Fri', volume: 55000 },
    { name: 'Sat', volume: 67000 },
    { name: 'Sun', volume: 59000 },
];

const poolDistribution = [
    { name: 'WPC/pETH', value: 45, color: '#6366f1' },
    { name: 'USDT/USDC', value: 35, color: '#10b981' },
    { name: 'Other Pools', value: 20, color: '#e5e7eb' },
];

const poolAPYHistory = [
    { date: 'Week 1', apy: 145 },
    { date: 'Week 2', apy: 152 },
    { date: 'Week 3', apy: 167 },
    { date: 'Week 4', apy: 158 },
];

export default function PoolsPage() {
    const { address, ready, deposit } = useVault();
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<PoolInfo | null>(null);
    const [amount0, setAmount0] = useState('');
    const [amount1, setAmount1] = useState('');
    const [strategy, setStrategy] = useState(1);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onDeposit = (p: PoolInfo) => {
        setSelected(p);
        setAmount0('');
        setAmount1('');
        setStrategy(1);
        setError(null);
        setOpen(true);
    };

    const submit = async () => {
        if (!selected) return;
        try {
            setPending(true);
            setError(null);
            await deposit(selected.token0.address, selected.token1.address, amount0, amount1, strategy);
            setPending(false);
            setOpen(false);
        } catch (e: any) {
            setError(e?.message ?? String(e));
            setPending(false);
        }
    };

    return (
        <WalletProvider>
            <div className="min-h-screen bg-gray-50">
                <Header />

                <main className="max-w-7xl mx-auto px-6 py-8">
                    <h1 className="text-3xl font-semibold text-black mb-2">Liquidity Pools</h1>
                    <p className="text-gray-600 mb-8">Analyze pool performance and deposit into high-yield strategies</p>

                    {/* Analytics Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">Total TVL</span>
                                <DollarSign className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-2xl font-bold text-black">$487,234</div>
                            <div className="text-xs text-green-600 mt-1">+12.3% this week</div>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">24h Volume</span>
                                <Activity className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-2xl font-bold text-black">$59,342</div>
                            <div className="text-xs text-green-600 mt-1">+8.7% vs yesterday</div>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">Avg APY</span>
                                <Percent className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-2xl font-bold text-black">167%</div>
                            <div className="text-xs text-gray-600 mt-1">Auto-compound enabled</div>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-600">Active Pools</span>
                                <TrendingUp className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="text-2xl font-bold text-black">{POOLS.length}</div>
                            <div className="text-xs text-gray-600 mt-1">On Push Testnet</div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        {/* Volume Chart */}
                        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-black mb-4">7-Day Volume</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={poolVolumeData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                                    <YAxis stroke="#6b7280" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                        formatter={(value: any) => [`$${value.toLocaleString()}`, 'Volume']}
                                    />
                                    <Bar dataKey="volume" fill="#6366f1" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Pool Distribution */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-black mb-4">TVL Distribution</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={poolDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {poolDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: any) => `${value}%`} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="mt-4 space-y-2">
                                {poolDistribution.map((item) => (
                                    <div key={item.name} className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span className="text-gray-700">{item.name}</span>
                                        </div>
                                        <span className="font-medium text-black">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* APY Trend */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
                        <h3 className="text-lg font-semibold text-black mb-4">APY Trend</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={poolAPYHistory}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                                <YAxis stroke="#6b7280" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                    formatter={(value: any) => [`${value}%`, 'APY']}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="apy" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} name="APY %" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Available Pools */}
                    <h2 className="text-2xl font-semibold text-black mb-4">Available Pools</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {POOLS.map((p) => (
                            <PoolCard key={p.id} pool={p} onDeposit={onDeposit} />
                        ))}
                    </div>
                </main>

                <Modal open={open} onClose={() => setOpen(false)} title={selected ? `Deposit into ${selected.name}` : 'Deposit'}>
                    {selected && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">Token 0 ({selected.token0.symbol})</div>
                                    <input value={selected.token0.address} readOnly className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">Amount 0</div>
                                    <input value={amount0} onChange={(e) => setAmount0(e.target.value)} placeholder="0.0" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">Token 1 ({selected.token1.symbol})</div>
                                    <input value={selected.token1.address} readOnly className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">Amount 1</div>
                                    <input value={amount1} onChange={(e) => setAmount1(e.target.value)} placeholder="0.0" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                                </div>
                            </div>
                            <div>
                                <div className="text-sm text-gray-600 mb-1">Strategy</div>
                                <select value={strategy} onChange={(e) => setStrategy(Number(e.target.value))} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                    <option value={0}>Conservative</option>
                                    <option value={1}>Moderate</option>
                                    <option value={2}>Aggressive</option>
                                </select>
                            </div>
                            {error && <div className="text-sm text-red-600">{error}</div>}
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-gray-300">Cancel</button>
                                <button onClick={submit} disabled={pending} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50">{pending ? 'Processing...' : 'Deposit'}</button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </WalletProvider>
    );
}

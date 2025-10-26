"use client";

import { useState } from 'react';
import { Header } from '../components/Header';
import { WalletProvider } from '@/components/WalletConnect';
import { ChevronRight, BookOpen, Code, Zap, TrendingUp, Shield, Target, DollarSign, ArrowRight } from 'lucide-react';
import Link from 'next/link';

type Section = {
    id: string;
    title: string;
    subsections?: { id: string; title: string }[];
};

const sections: Section[] = [
    {
        id: 'introduction',
        title: 'Introduction',
        subsections: [
            { id: 'what-is-pushyield', title: 'What is PushYield?' },
            { id: 'key-features', title: 'Key Features' },
            { id: 'how-it-works', title: 'How It Works' },
        ],
    },
    {
        id: 'yield-generation',
        title: 'Yield Generation on Push Swap',
        subsections: [
            { id: 'uniswap-v3', title: 'Push Swap: Concentrated Liquidity' },
            { id: 'auto-compounding', title: 'Auto-Compounding Mechanism' },
            { id: 'fee-optimization', title: 'Fee Optimization' },
        ],
    },
    {
        id: 'future-integrations',
        title: 'Future Protocol Integrations',
        subsections: [
            { id: 'aave', title: 'Aave Lending' },
            { id: 'compound', title: 'Compound Finance' },
            { id: 'masterchef', title: 'MasterChef Staking' },
            { id: 'lido', title: 'Lido Finance' },
            { id: 'yield-aggregation', title: 'Multi-Protocol Yield Aggregation' },
        ],
    },
    {
        id: 'smart-contracts',
        title: 'Smart Contracts',
        subsections: [
            { id: 'architecture', title: 'Architecture Overview' },
            { id: 'security', title: 'Security & Audits' },
            { id: 'contract-addresses', title: 'Contract Addresses' },
        ],
    },
    {
        id: 'user-guide',
        title: 'User Guide',
        subsections: [
            { id: 'getting-started', title: 'Getting Started' },
            { id: 'depositing', title: 'Depositing Liquidity' },
            { id: 'withdrawing', title: 'Withdrawing Funds' },
            { id: 'managing-position', title: 'Managing Your Position' },
        ],
    },
    {
        id: 'faq',
        title: 'FAQ',
    },
];

export default function DocsPage() {
    const [activeSection, setActiveSection] = useState('introduction');

    const scrollToSection = (id: string) => {
        setActiveSection(id);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <WalletProvider>
            <div className="min-h-screen bg-gray-50">
                <Header />

                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex gap-8">
                        {/* Table of Contents */}
                        <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 self-start">
                            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                                    <BookOpen className="w-5 h-5 text-indigo-600" />
                                    <h3 className="font-semibold text-black">Contents</h3>
                                </div>
                                <nav className="space-y-1">
                                    {sections.map((section) => (
                                        <div key={section.id}>
                                            <button
                                                onClick={() => scrollToSection(section.id)}
                                                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeSection === section.id
                                                        ? 'bg-indigo-50 text-indigo-600'
                                                        : 'text-gray-700 hover:bg-gray-100'
                                                    }`}
                                            >
                                                {section.title}
                                            </button>
                                            {section.subsections && (
                                                <div className="ml-3 mt-1 space-y-1">
                                                    {section.subsections.map((sub) => (
                                                        <button
                                                            key={sub.id}
                                                            onClick={() => scrollToSection(sub.id)}
                                                            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${activeSection === sub.id
                                                                    ? 'text-indigo-600'
                                                                    : 'text-gray-600 hover:text-black'
                                                                }`}
                                                        >
                                                            {sub.title}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </nav>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1 min-w-0">
                            <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
                                {/* Introduction */}
                                <section id="introduction" className="mb-12">
                                    <h1 className="text-4xl font-bold text-black mb-4">PushYield Documentation</h1>
                                    <p className="text-lg text-gray-600 mb-8">
                                        Complete guide to automated yield optimization on Push Chain using Push Swap
                                    </p>

                                    <div id="what-is-pushyield" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4 flex items-center gap-2">
                                            <Zap className="w-6 h-6 text-indigo-600" />
                                            What is PushYield?
                                        </h2>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            PushYield is an advanced yield optimization protocol built on Push Chain that maximizes returns for liquidity providers through automated compounding and intelligent position management. Our platform is deeply integrated with <strong>Push Swap</strong>, Push Chain's native concentrated liquidity DEX, to provide automated fee harvesting and reinvestment.
                                        </p>
                                        <p className="text-gray-700 leading-relaxed">
                                            By leveraging sophisticated algorithms and Push Swap's concentrated liquidity technology, PushYield enables users to earn significantly higher yields compared to manual liquidity provision, while minimizing gas costs and maximizing capital efficiency on the Push Chain ecosystem.
                                        </p>
                                    </div>

                                    <div id="key-features" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Key Features</h2>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <TrendingUp className="w-5 h-5 text-indigo-600" />
                                                    <h3 className="font-semibold text-black">Auto-Compounding</h3>
                                                </div>
                                                <p className="text-sm text-gray-600">Automatically harvests and reinvests fees to maximize compound returns</p>
                                            </div>
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Target className="w-5 h-5 text-indigo-600" />
                                                    <h3 className="font-semibold text-black">Push Swap Integration</h3>
                                                </div>
                                                <p className="text-sm text-gray-600">Native integration with Push Chain's concentrated liquidity DEX for maximum efficiency</p>
                                            </div>
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Shield className="w-5 h-5 text-indigo-600" />
                                                    <h3 className="font-semibold text-black">Non-Custodial</h3>
                                                </div>
                                                <p className="text-sm text-gray-600">You maintain full control of your assets through smart contracts</p>
                                            </div>
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <DollarSign className="w-5 h-5 text-indigo-600" />
                                                    <h3 className="font-semibold text-black">Gas Optimized</h3>
                                                </div>
                                                <p className="text-sm text-gray-600">Batched transactions and efficient algorithms minimize gas costs</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="how-it-works" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">How It Works</h2>
                                        <ol className="space-y-4">
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">1</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Deposit Liquidity</h4>
                                                    <p className="text-gray-600">Users deposit token pairs into PushYield vaults, which create optimized positions on Push Swap (Push Chain's concentrated liquidity DEX)</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">2</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Earn Trading Fees</h4>
                                                    <p className="text-gray-600">Liquidity positions earn fees from every trade executed on Push Swap</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">3</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Auto-Compound</h4>
                                                    <p className="text-gray-600">Fees are automatically harvested and reinvested to increase position size</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">4</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Maximize Returns</h4>
                                                    <p className="text-gray-600">Compound interest accelerates yield generation over time</p>
                                                </div>
                                            </li>
                                        </ol>
                                    </div>
                                </section>

                                {/* Yield Generation */}
                                <section id="yield-generation" className="mb-12 border-t border-gray-200 pt-12">
                                    <h1 className="text-3xl font-bold text-black mb-6">Yield Generation Strategies on Push Swap</h1>

                                    <div id="uniswap-v3" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Push Swap: Concentrated Liquidity on Push Chain</h2>
                                        <div className="bg-indigo-50 border-2 border-indigo-300 rounded-lg p-5 mb-4">
                                            <h3 className="text-lg font-bold text-indigo-900 mb-2">💎 What is Push Swap?</h3>
                                            <p className="text-gray-800 leading-relaxed mb-3">
                                                <strong>Push Swap</strong> is Push Chain's native decentralized exchange (DEX) featuring concentrated liquidity technology. It allows liquidity providers to concentrate their capital within specific price ranges, achieving up to <strong>4000x more capital efficiency</strong> than traditional constant-product AMMs.
                                            </p>
                                            <p className="text-gray-800 leading-relaxed">
                                                Built specifically for the Push Chain ecosystem, Push Swap enables traders to swap tokens with minimal slippage while rewarding liquidity providers with trading fees from every transaction.
                                            </p>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            PushYield leverages Push Swap's concentrated liquidity mechanism to maximize capital efficiency. Unlike traditional AMMs where liquidity is spread across the entire price curve, Push Swap allows liquidity providers to concentrate their capital within specific price ranges where most trading activity occurs.
                                        </p>
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                                            <h4 className="font-semibold text-black mb-2">How We Generate Yield from Push Swap:</h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                    <span><strong>Trading Fees:</strong> Earn 0.05% - 1% on every swap that occurs within your liquidity range</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                    <span><strong>Concentrated Positions:</strong> Our algorithms select optimal price ranges to maximize fee capture</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                    <span><strong>Capital Efficiency:</strong> Up to 4000x more efficient than traditional AMMs, meaning higher returns with less capital</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                    <span><strong>Dynamic Rebalancing:</strong> Positions are monitored and rebalanced when out of range to maintain fee generation</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div id="auto-compounding" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Auto-Compounding Mechanism</h2>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            Our auto-compounding engine is the core of PushYield's superior returns. Here's how it works:
                                        </p>
                                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                                            <h4 className="font-semibold text-black mb-3">Compounding Process:</h4>
                                            <div className="space-y-3 text-sm text-gray-700">
                                                <div className="flex items-start gap-3">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold flex-shrink-0 text-xs">1</div>
                                                    <div>
                                                        <strong>Fee Collection:</strong> Smart contracts continuously monitor accumulated trading fees
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold flex-shrink-0 text-xs">2</div>
                                                    <div>
                                                        <strong>Gas Optimization:</strong> Fees are batched and compounded when economically viable (gas costs &lt; fee rewards)
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold flex-shrink-0 text-xs">3</div>
                                                    <div>
                                                        <strong>Automatic Reinvestment:</strong> Collected fees are swapped to maintain the optimal token ratio and added back to the position
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold flex-shrink-0 text-xs">4</div>
                                                    <div>
                                                        <strong>Exponential Growth:</strong> Larger positions generate more fees, creating a compounding effect that can achieve 100%+ APY
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="fee-optimization" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Fee Optimization</h2>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            PushYield employs multiple strategies to maximize fee generation:
                                        </p>
                                        <ul className="space-y-2 text-gray-700">
                                            <li className="flex items-start gap-2">
                                                <ChevronRight className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                <span><strong>Strategic Range Selection:</strong> Conservative, Moderate, and Aggressive strategies for different risk profiles</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <ChevronRight className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                <span><strong>Volume Analysis:</strong> Prioritize pools with high trading volume for consistent fee generation</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <ChevronRight className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                                                <span><strong>Protocol Fees:</strong> Minimal 2% protocol fee on earned yields, ensuring alignment with users</span>
                                            </li>
                                        </ul>
                                    </div>
                                </section>

                                {/* Future Integrations */}
                                <section id="future-integrations" className="mb-12 border-t border-gray-200 pt-12">
                                    <h1 className="text-3xl font-bold text-black mb-6">Future Protocol Integrations</h1>
                                    <p className="text-gray-700 leading-relaxed mb-8">
                                        PushYield is building a multi-protocol yield aggregation platform. Here's our roadmap for integrating additional DeFi protocols to maximize user returns:
                                    </p>

                                    <div id="aave" className="mb-8">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                                                A
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-semibold text-black">Aave Lending Integration</h2>
                                                <p className="text-sm text-gray-600">Decentralized lending and borrowing protocol</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            Aave integration will enable PushYield to generate additional yield through lending markets while maintaining liquidity provision.
                                        </p>
                                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-black mb-2">Planned Aave Strategies:</h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5" />
                                                    <span><strong>Idle Capital Lending:</strong> Deposit unused tokens from LP positions into Aave to earn lending APY</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5" />
                                                    <span><strong>Leveraged Liquidity:</strong> Borrow against deposited collateral to increase LP position size</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5" />
                                                    <span><strong>Flash Loan Optimization:</strong> Use flash loans for gas-free position rebalancing</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5" />
                                                    <span><strong>Safety Module Staking:</strong> Stake AAVE tokens from rewards for additional yield and protocol insurance</span>
                                                </li>
                                            </ul>
                                            <div className="mt-3 flex items-center gap-2 text-sm">
                                                <span className="text-gray-600">Expected Additional APY:</span>
                                                <span className="font-semibold text-purple-600">+3-8%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="compound" className="mb-8">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
                                                C
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-semibold text-black">Compound Finance Integration</h2>
                                                <p className="text-sm text-gray-600">Algorithmic money markets</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            Compound's algorithmic interest rate protocol will provide stable yield opportunities for PushYield users.
                                        </p>
                                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-black mb-2">Planned Compound Strategies:</h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-green-600 mt-0.5" />
                                                    <span><strong>cToken Wrapping:</strong> Convert LP tokens to cTokens for continuous interest accrual</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-green-600 mt-0.5" />
                                                    <span><strong>COMP Rewards:</strong> Automatically claim and compound COMP governance tokens</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-green-600 mt-0.5" />
                                                    <span><strong>Stable Rate Arbitrage:</strong> Switch between lending and LP providing based on rate differentials</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-green-600 mt-0.5" />
                                                    <span><strong>Recursive Lending:</strong> Deposit, borrow, and re-deposit for enhanced yield (with risk management)</span>
                                                </li>
                                            </ul>
                                            <div className="mt-3 flex items-center gap-2 text-sm">
                                                <span className="text-gray-600">Expected Additional APY:</span>
                                                <span className="font-semibold text-green-600">+2-6%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="masterchef" className="mb-8">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">
                                                M
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-semibold text-black">MasterChef Staking Integration</h2>
                                                <p className="text-sm text-gray-600">Yield farming and liquidity mining</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            MasterChef-style staking contracts will enable PushYield to capture farming rewards from multiple protocols.
                                        </p>
                                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-black mb-2">Planned MasterChef Strategies:</h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-yellow-600 mt-0.5" />
                                                    <span><strong>Multi-Pool Farming:</strong> Stake LP tokens across multiple MasterChef contracts simultaneously</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-yellow-600 mt-0.5" />
                                                    <span><strong>Auto-Harvest:</strong> Automatically claim farming rewards and convert to base assets</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-yellow-600 mt-0.5" />
                                                    <span><strong>Boost Optimization:</strong> Maximize reward multipliers through strategic timing</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-yellow-600 mt-0.5" />
                                                    <span><strong>Emission Curve Management:</strong> Shift capital to pools with optimal emission rates</span>
                                                </li>
                                            </ul>
                                            <div className="mt-3 flex items-center gap-2 text-sm">
                                                <span className="text-gray-600">Expected Additional APY:</span>
                                                <span className="font-semibold text-yellow-600">+10-30%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="lido" className="mb-8">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                                                L
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-semibold text-black">Lido Finance Integration</h2>
                                                <p className="text-sm text-gray-600">Liquid staking protocol</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            Lido integration will allow PushYield users to earn staking rewards while maintaining liquidity through stETH derivatives.
                                        </p>
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-black mb-2">Planned Lido Strategies:</h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5" />
                                                    <span><strong>stETH Liquidity Pairs:</strong> Provide liquidity for ETH/stETH pairs to earn trading fees + staking rewards</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5" />
                                                    <span><strong>Rebasing Rewards:</strong> Automatic daily staking reward accrual in stETH balances</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5" />
                                                    <span><strong>LDO Token Rewards:</strong> Capture Lido governance token emissions from incentivized pools</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5" />
                                                    <span><strong>Liquid Staking Derivatives:</strong> Use stETH as collateral while earning validator rewards</span>
                                                </li>
                                            </ul>
                                            <div className="mt-3 flex items-center gap-2 text-sm">
                                                <span className="text-gray-600">Expected Additional APY:</span>
                                                <span className="font-semibold text-blue-600">+4-7%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="yield-aggregation" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4 flex items-center gap-2">
                                            <Target className="w-6 h-6 text-indigo-600" />
                                            Multi-Protocol Yield Aggregation
                                        </h2>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            The ultimate vision for PushYield is to create an intelligent yield aggregator that automatically allocates capital across all integrated protocols to maximize returns while managing risk.
                                        </p>
                                        <div className="border border-indigo-200 rounded-lg p-6 bg-gradient-to-br from-indigo-50 to-purple-50">
                                            <h4 className="font-semibold text-black mb-3">Aggregation Features:</h4>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="bg-white rounded-lg p-4 border border-gray-200">
                                                    <h5 className="font-semibold text-black mb-2 text-sm">Smart Allocation</h5>
                                                    <p className="text-xs text-gray-600">AI-driven capital distribution based on real-time APY, risk scores, and gas costs</p>
                                                </div>
                                                <div className="bg-white rounded-lg p-4 border border-gray-200">
                                                    <h5 className="font-semibold text-black mb-2 text-sm">One-Click Optimization</h5>
                                                    <p className="text-xs text-gray-600">Users deposit once, system manages across all protocols automatically</p>
                                                </div>
                                                <div className="bg-white rounded-lg p-4 border border-gray-200">
                                                    <h5 className="font-semibold text-black mb-2 text-sm">Risk-Adjusted Returns</h5>
                                                    <p className="text-xs text-gray-600">Balance high yield opportunities with protocol safety scores</p>
                                                </div>
                                                <div className="bg-white rounded-lg p-4 border border-gray-200">
                                                    <h5 className="font-semibold text-black mb-2 text-sm">Cross-Protocol Compounding</h5>
                                                    <p className="text-xs text-gray-600">Harvest rewards from all sources and reinvest optimally</p>
                                                </div>
                                            </div>
                                            <div className="mt-4 p-4 bg-white rounded-lg border border-indigo-300">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-semibold text-black">Target Combined APY:</span>
                                                    <span className="text-2xl font-bold text-indigo-600">200-300%</span>
                                                </div>
                                                <p className="text-xs text-gray-600 mt-2">Through optimized multi-protocol yield stacking and compounding</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Smart Contracts */}
                                <section id="smart-contracts" className="mb-12 border-t border-gray-200 pt-12">
                                    <h1 className="text-3xl font-bold text-black mb-6">Smart Contracts</h1>

                                    <div id="architecture" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Architecture Overview</h2>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            PushYield's smart contract architecture is built on security, modularity, and gas efficiency.
                                        </p>
                                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-black mb-3">Core Contracts:</h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li><Code className="w-4 h-4 inline mr-2 text-indigo-600" /><strong>PushYieldVault.sol:</strong> Main vault contract managing deposits, withdrawals, and shares</li>
                                                <li><Code className="w-4 h-4 inline mr-2 text-indigo-600" /><strong>AutoCompoundingVault.sol:</strong> Auto-compounding logic and fee management</li>
                                                <li><Code className="w-4 h-4 inline mr-2 text-indigo-600" /><strong>YieldOptimizer.sol:</strong> Strategy execution and position management</li>
                                                <li><Code className="w-4 h-4 inline mr-2 text-indigo-600" /><strong>FeeCalculator.sol:</strong> Protocol fee calculation and distribution</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div id="security" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4 flex items-center gap-2">
                                            <Shield className="w-6 h-6 text-indigo-600" />
                                            Security & Audits
                                        </h2>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            Security is our top priority. All contracts undergo rigorous testing and auditing.
                                        </p>
                                        <div className="space-y-3">
                                            <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                                    <span className="font-semibold text-black">Comprehensive Test Suite</span>
                                                </div>
                                                <p className="text-sm text-gray-700">100% code coverage with unit, integration, and fork tests</p>
                                            </div>
                                            <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                                    <span className="font-semibold text-black">Formal Verification</span>
                                                </div>
                                                <p className="text-sm text-gray-700">Mathematical proofs of contract correctness</p>
                                            </div>
                                            <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-2 h-2 rounded-full bg-yellow-600"></div>
                                                    <span className="font-semibold text-black">Audit In Progress</span>
                                                </div>
                                                <p className="text-sm text-gray-700">Professional security audit scheduled for Q1 2026</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="contract-addresses" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Contract Addresses</h2>
                                        <div className="bg-gray-900 rounded-lg p-4 text-white font-mono text-sm">
                                            <div className="mb-2">
                                                <span className="text-gray-400">PushYieldVault:</span>
                                                <div className="text-green-400">0xFdeB00cEe90F8705c2240fE213E9324429E07A3C</div>
                                            </div>
                                            <div className="mb-2">
                                                <span className="text-gray-400">Network:</span>
                                                <div className="text-blue-400">Push Chain Testnet (42101)</div>
                                            </div>
                                            <div>
                                                <span className="text-gray-400">Explorer:</span>
                                                <a href="https://donut.push.network/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline ml-2">
                                                    https://donut.push.network/
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* User Guide */}
                                <section id="user-guide" className="mb-12 border-t border-gray-200 pt-12">
                                    <h1 className="text-3xl font-bold text-black mb-6">User Guide</h1>

                                    <div id="getting-started" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Getting Started</h2>
                                        <ol className="space-y-4">
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-semibold">1</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Connect Wallet</h4>
                                                    <p className="text-gray-600">Click "Connect Wallet" and approve the connection to Push Chain Testnet</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-semibold">2</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Get Test Tokens</h4>
                                                    <p className="text-gray-600">Obtain WPC and pETH from the Push Chain faucet for testing</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-semibold">3</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Browse Pools</h4>
                                                    <p className="text-gray-600">Navigate to the Pools page and select a liquidity pool</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-3">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-semibold">4</span>
                                                <div>
                                                    <h4 className="font-semibold text-black mb-1">Start Earning</h4>
                                                    <p className="text-gray-600">Deposit your tokens and enable auto-compounding</p>
                                                </div>
                                            </li>
                                        </ol>
                                    </div>

                                    <div id="depositing" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Depositing Liquidity</h2>
                                        <p className="text-gray-700 mb-4">Follow these steps to deposit into a pool:</p>
                                        <div className="space-y-3 text-sm text-gray-700">
                                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                                <strong>Step 1:</strong> Click "Deposit" on your chosen pool
                                            </div>
                                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                                <strong>Step 2:</strong> Enter amounts for both tokens (maintaining the pool ratio)
                                            </div>
                                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                                <strong>Step 3:</strong> Choose your strategy (Conservative, Moderate, or Aggressive)
                                            </div>
                                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                                <strong>Step 4:</strong> Approve token spending (one-time per token)
                                            </div>
                                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                                <strong>Step 5:</strong> Confirm the deposit transaction
                                            </div>
                                        </div>
                                    </div>

                                    <div id="withdrawing" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Withdrawing Funds</h2>
                                        <p className="text-gray-700 mb-4">You can withdraw your funds anytime:</p>
                                        <ul className="space-y-2 text-gray-700">
                                            <li className="flex items-start gap-2">
                                                <ArrowRight className="w-5 h-5 text-indigo-600 mt-0.5" />
                                                <span>Navigate to the Vault or Portfolio page</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <ArrowRight className="w-5 h-5 text-indigo-600 mt-0.5" />
                                                <span>Enter the number of shares to withdraw</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <ArrowRight className="w-5 h-5 text-indigo-600 mt-0.5" />
                                                <span>Confirm the transaction and receive your tokens plus accumulated rewards</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div id="managing-position" className="mb-8">
                                        <h2 className="text-2xl font-semibold text-black mb-4">Managing Your Position</h2>
                                        <p className="text-gray-700 mb-4">Monitor and manage your position through the Portfolio page:</p>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <h4 className="font-semibold text-black mb-2">View Analytics</h4>
                                                <p className="text-sm text-gray-600">Track portfolio value, fees earned, and APY over time</p>
                                            </div>
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <h4 className="font-semibold text-black mb-2">Auto-Compound Control</h4>
                                                <p className="text-sm text-gray-600">Enable or disable auto-compounding anytime</p>
                                            </div>
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <h4 className="font-semibold text-black mb-2">Manual Compound</h4>
                                                <p className="text-sm text-gray-600">Trigger manual compounding when desired</p>
                                            </div>
                                            <div className="border border-gray-200 rounded-lg p-4">
                                                <h4 className="font-semibold text-black mb-2">Position Details</h4>
                                                <p className="text-sm text-gray-600">View liquidity amounts, token balances, and more</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* FAQ */}
                                <section id="faq" className="border-t border-gray-200 pt-12">
                                    <h1 className="text-3xl font-bold text-black mb-6">Frequently Asked Questions</h1>
                                    <div className="space-y-4">
                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="cursor-pointer p-4 font-semibold text-black group-open:border-b group-open:border-gray-200">
                                                What makes PushYield different from other yield optimizers?
                                            </summary>
                                            <div className="p-4 text-gray-700">
                                                PushYield combines Uniswap V3 concentrated liquidity with automated compounding and plans to integrate multiple DeFi protocols (Aave, Compound, Lido, MasterChef) for diversified yield generation. Our smart contracts are optimized for gas efficiency and designed with security-first principles.
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="cursor-pointer p-4 font-semibold text-black group-open:border-b group-open:border-gray-200">
                                                How often does auto-compounding occur?
                                            </summary>
                                            <div className="p-4 text-gray-700">
                                                Auto-compounding is triggered when it's economically viable (i.e., when accumulated fees exceed gas costs). Typically this occurs every 24-48 hours for active pools, but can vary based on trading volume and gas prices.
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="cursor-pointer p-4 font-semibold text-black group-open:border-b group-open:border-gray-200">
                                                What are the fees?
                                            </summary>
                                            <div className="p-4 text-gray-700">
                                                PushYield charges a 2% protocol fee on earned yields. There are no deposit or withdrawal fees. Gas fees apply for blockchain transactions.
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="cursor-pointer p-4 font-semibold text-black group-open:border-b group-open:border-gray-200">
                                                Is my capital at risk?
                                            </summary>
                                            <div className="p-4 text-gray-700">
                                                All DeFi protocols carry smart contract risk. PushYield mitigates this through extensive testing, formal verification, and upcoming professional audits. Additionally, liquidity provision carries impermanent loss risk when token prices diverge.
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="cursor-pointer p-4 font-semibold text-black group-open:border-b group-open:border-gray-200">
                                                Can I withdraw anytime?
                                            </summary>
                                            <div className="p-4 text-gray-700">
                                                Yes, you can withdraw your funds anytime without lock-up periods or penalties. Simply specify the amount of shares to withdraw and confirm the transaction.
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="cursor-pointer p-4 font-semibold text-black group-open:border-b group-open:border-gray-200">
                                                When will future integrations launch?
                                            </summary>
                                            <div className="p-4 text-gray-700">
                                                We're actively developing integrations with Aave, Compound, MasterChef, and Lido. Expected timeline: Q1-Q2 2026 for initial integrations, with full multi-protocol aggregation by Q3 2026. Follow our announcements for updates.
                                            </div>
                                        </details>
                                    </div>
                                </section>

                                {/* Footer CTA */}
                                <div className="mt-12 border-t border-gray-200 pt-12">
                                    <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-8 text-white text-center">
                                        <h3 className="text-2xl font-bold mb-2">Ready to Start Earning?</h3>
                                        <p className="mb-6 text-indigo-100">Join PushYield and maximize your DeFi returns with automated yield optimization</p>
                                        <div className="flex items-center justify-center gap-4">
                                            <Link href="/pools" className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                                Browse Pools
                                            </Link>
                                            <Link href="/vault" className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
                                                Open Vault
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </WalletProvider>
    );
}

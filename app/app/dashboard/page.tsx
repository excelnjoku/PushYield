'use client';

import { WalletProvider, ConnectButton } from '@/components/WalletConnect';
import { VaultStats } from '@/components/VaultStats';
import Link from 'next/link';

export default function DashboardPage() {
    return (
        <WalletProvider>
            <div className="min-h-screen bg-white">
                <header className="sticky top-0 bg-white/80 backdrop-blur border-b border-gray-200 z-40">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                        <div className="text-xl font-bold">PushYield</div>
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="text-gray-700 hover:text-indigo-600">Dashboard</Link>
                            <Link href="/portfolio" className="text-gray-700 hover:text-indigo-600">Portfolio</Link>
                            <ConnectButton />
                        </div>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <VaultStats />
                </main>
            </div>
        </WalletProvider>
    );
}

"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap } from 'lucide-react';
import { ConnectButton } from '@/components/WalletConnect';

export function Header() {
    const pathname = usePathname();

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/pools', label: 'Pools' },
        { href: '/vault', label: 'Vault' },
        { href: '/portfolio', label: 'Portfolio' },
        { href: '/faucet', label: 'Faucet' },
        { href: '/docs', label: 'Docs' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
                            <Zap className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-xl text-black">PushYield</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${pathname === link.href
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <div className="hidden md:block">
                            <div className="px-3 py-1.5 rounded-md bg-gray-100 text-xs font-mono text-gray-600">
                                Push Testnet
                            </div>
                        </div>
                        <ConnectButton />
                    </div>
                </div>

                {/* Mobile nav */}
                <nav className="md:hidden mt-3 flex items-center gap-2 overflow-x-auto pb-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${pathname === link.href
                                    ? 'bg-indigo-50 text-indigo-600'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}

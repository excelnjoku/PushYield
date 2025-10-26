"use client";

import { useState } from 'react';
import { Header } from '../components/Header';
import { WalletProvider } from '@/components/WalletConnect';
import { Droplets, CheckCircle, AlertCircle, Loader2, ExternalLink, Copy, Check } from 'lucide-react';
import { getSigner, getErc20Contract } from '../lib/ethers';
import { parseUnits } from 'ethers';

const TOKENS = [
    {
        symbol: 'WPC',
        name: 'Wrapped Push Coin',
        address: '0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9',
        amount: '100',
        decimals: 18,
        color: 'indigo',
        method: 'faucet',
    },
    {
        symbol: 'pETH',
        name: 'Push Ethereum',
        address: '0x2971824Db68229D087931155C2b8bB820B275809',
        amount: '0.1',
        decimals: 18,
        color: 'purple',
        method: 'bridge',
        bridgeFrom: 'Ethereum Sepolia',
    },
    {
        symbol: 'USDT',
        name: 'Tether USD',
        address: '0xf5065BA2DBF1Ec636531253449983f0EafebfD87',
        amount: '1000',
        decimals: 6,
        color: 'green',
        method: 'faucet',
    },
    {
        symbol: 'USDC',
        name: 'USD Coin',
        address: '0x8afc81487682024368AC225B799C3b325D82BEB4',
        amount: '1000',
        decimals: 6,
        color: 'blue',
        method: 'faucet',
    },
]; export default function FaucetPage() {
    const [loading, setLoading] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState<string | null>(null);

    const copyAddress = (address: string, symbol: string) => {
        navigator.clipboard.writeText(address);
        setCopied(symbol);
        setTimeout(() => setCopied(null), 2000);
    };

    const requestTokens = async (token: typeof TOKENS[0]) => {
        setLoading(token.symbol);
        setError(null);
        setSuccess(null);

        try {
            const signer = await getSigner();
            const userAddress = await signer.getAddress();

            if (token.method === 'bridge') {
                setError(`To get ${token.symbol}, bridge ETH from ${token.bridgeFrom} to Push Chain using the Push Chain bridge. See instructions below.`);
            } else {
                // Note: This is a placeholder - you'll need to implement actual faucet logic
                setError(`Faucet contract not yet deployed. Please use the Push Chain testnet faucet or contact the team for ${token.symbol} tokens.`);
            }

            // Example of what the actual faucet implementation would look like:
            // const faucetContract = getFaucetContract(false).connect(signer);
            // const tx = await faucetContract.requestTokens(token.address);
            // await tx.wait();
            // setSuccess(`Successfully claimed ${token.amount} ${token.symbol}!`);

        } catch (e: any) {
            console.error('Faucet error:', e);
            setError(e.message || 'Failed to request tokens. Please try again.');
        } finally {
            setLoading(null);
        }
    }; return (
        <WalletProvider>
            <div className="min-h-screen bg-gray-50">
                <Header />

                <div className="max-w-4xl mx-auto px-6 py-12">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                <Droplets className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h1 className="text-4xl font-bold text-black mb-3">Test Token Faucet</h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Get free WPC and pETH tokens for testing on Push Chain Testnet
                        </p>
                    </div>

                    {/* Status Messages */}
                    {success && (
                        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                                <p className="text-green-800 font-medium">{success}</p>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                                <p className="text-yellow-800">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Token Cards */}
                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {TOKENS.map((token) => (
                            <div key={token.symbol} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-black">{token.symbol}</h3>
                                        <p className="text-sm text-gray-600">{token.name}</p>
                                    </div>
                                    <div className={`px-4 py-2 rounded-lg bg-${token.color}-50 text-${token.color}-700 font-semibold`}>
                                        {token.amount} {token.symbol}
                                    </div>
                                </div>

                                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-xs text-gray-500 font-mono break-all">{token.address}</p>
                                        <button
                                            onClick={() => copyAddress(token.address, token.symbol)}
                                            className="p-1 hover:bg-gray-200 rounded transition-colors flex-shrink-0"
                                        >
                                            {copied === token.symbol ? (
                                                <Check className="w-4 h-4 text-green-600" />
                                            ) : (
                                                <Copy className="w-4 h-4 text-gray-600" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={() => requestTokens(token)}
                                    disabled={loading !== null}
                                    className={`w-full px-4 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${loading === token.symbol
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : `bg-${token.color}-600 hover:bg-${token.color}-700 text-white`
                                        }`}
                                >
                                    {loading === token.symbol ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Requesting...
                                        </>
                                    ) : (
                                        <>
                                            <Droplets className="w-5 h-5" />
                                            Request {token.symbol}
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Instructions */}
                    <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm mb-8">
                        <h2 className="text-2xl font-bold text-black mb-6">How to Use the Faucet</h2>

                        <ol className="space-y-4">
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">1</span>
                                <div>
                                    <h4 className="font-semibold text-black mb-1">Connect Your Wallet</h4>
                                    <p className="text-gray-600">Make sure you're connected to Push Chain Testnet (Chain ID: 42101)</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">2</span>
                                <div>
                                    <h4 className="font-semibold text-black mb-1">Select a Token</h4>
                                    <p className="text-gray-600">Choose from WPC, pETH (bridge), USDT, or USDC. Stablecoins (USDT/USDC) are mintable test tokens - perfect for testing the USDT/USDC pool!</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">3</span>
                                <div>
                                    <h4 className="font-semibold text-black mb-1">Request Tokens</h4>
                                    <p className="text-gray-600">Click the "Request" button and confirm the transaction</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">4</span>
                                <div>
                                    <h4 className="font-semibold text-black mb-1">Start Testing</h4>
                                    <p className="text-gray-600">Use your test tokens to provide liquidity on PushYield</p>
                                </div>
                            </li>
                        </ol>
                    </div>

                    {/* Additional Info */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                            <h3 className="font-semibold text-black mb-2 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5 text-blue-600" />
                                Faucet Limits
                            </h3>
                            <ul className="space-y-1 text-sm text-gray-700">
                                <li>• WPC: {TOKENS[0].amount} per request</li>
                                <li>• pETH: Bridge from Sepolia</li>
                                <li>• USDT: {TOKENS[2].amount} per request</li>
                                <li>• USDC: {TOKENS[3].amount} per request</li>
                                <li>• Cooldown: 24 hours between requests</li>
                                <li>• Testnet only - no real value</li>
                            </ul>
                        </div>

                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                            <h3 className="font-semibold text-black mb-2">Need Help?</h3>
                            <p className="text-sm text-gray-700 mb-3">
                                If you need more tokens or have issues with the faucet:
                            </p>
                            <a
                                href="https://donut.push.network/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-purple-700 hover:text-purple-800 font-medium text-sm"
                            >
                                Visit Push Chain Explorer
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Bridging Instructions */}
                    <div className="mt-8 bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <ExternalLink className="h-6 w-6 text-indigo-600" />
                            <h2 className="text-2xl font-bold text-gray-900">How to Bridge pETH from Sepolia</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="prose prose-sm max-w-none">
                                <p className="text-gray-600">
                                    To get pETH on Push Chain, you need to bridge ETH from Ethereum Sepolia testnet.
                                    When ETH is moved to Push Chain, it automatically becomes pETH (Push Chain wrapped ETH).
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900">Step-by-Step Guide</h3>

                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-semibold">
                                            1
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Get Sepolia ETH</p>
                                            <p className="text-sm text-gray-600">
                                                Obtain test ETH on Ethereum Sepolia from faucets like{' '}
                                                <a href="https://sepoliafaucet.com/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-700 underline">
                                                    sepoliafaucet.com
                                                </a>
                                                {' '}or{' '}
                                                <a href="https://www.alchemy.com/faucets/ethereum-sepolia" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-700 underline">
                                                    Alchemy Sepolia Faucet
                                                </a>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-semibold">
                                            2
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Connect to Push Chain</p>
                                            <p className="text-sm text-gray-600">
                                                Add Push Chain testnet to your wallet. Click the Connect Wallet button above if you haven't already.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-semibold">
                                            3
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Use Push Chain Bridge</p>
                                            <p className="text-sm text-gray-600 mb-2">
                                                Visit the Push Chain bridge interface or use the Push Chain SDK to move ETH from Sepolia to Push Chain:
                                            </p>
                                            <div className="bg-gray-50 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                                                <pre className="text-gray-800">{`// Using Push Chain SDK
import PushChain from '@pushchain/core';

// Get moveable tokens from Sepolia
const moveableTokens = await PushChain.utils.tokens.getMoveableTokens({
  chainId: 11155111, // Sepolia
  toChainId: 42101   // Push Chain
});

// Get conversion quote
const quote = await PushChain.utils.tokens.getConversionQuote({
  fromToken: 'ETH',
  toToken: 'pETH',
  amount: '0.1', // Amount in ETH
  fromChainId: 11155111,
  toChainId: 42101
});

// Bridge ETH to Push Chain
// Your ETH will automatically become pETH on Push Chain`}</pre>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-semibold">
                                            4
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Receive pETH</p>
                                            <p className="text-sm text-gray-600">
                                                Once the bridge transaction confirms, you'll receive pETH in your wallet on Push Chain.
                                                You can now use it to provide liquidity on Push Swap!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <p className="text-sm text-blue-800">
                                    <strong>Note:</strong> Bridging typically takes a few minutes. Make sure you have some WPC (above)
                                    for gas fees on Push Chain before bridging.
                                </p>
                            </div>

                            <div className="mt-6">
                                <h4 className="font-semibold text-gray-900 mb-3">Additional Resources</h4>
                                <div className="space-y-2">
                                    <a
                                        href="https://donut.push.network/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Push Chain Testnet Explorer
                                    </a>
                                    <a
                                        href="https://docs.push.org"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Push Chain Documentation
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </WalletProvider>
    );
}

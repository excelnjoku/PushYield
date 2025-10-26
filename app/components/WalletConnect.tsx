'use client';

import { PushUniversalWalletProvider, PushUniversalAccountButton, PushUI } from '@pushchain/ui-kit';

export function WalletProvider({ children }: { children: React.ReactNode }) {
    const walletConfig = {
        network: PushUI.CONSTANTS.PUSH_NETWORK.TESTNET,
        app: {
            title: 'PushYield',
            description: 'Automated Yield Optimization for Uniswap V3',
            logoUrl: '/logo.svg', // Add your logo here
        },
    };

    return (
        <PushUniversalWalletProvider config={walletConfig}>
            {children}
        </PushUniversalWalletProvider>
    );
}

export function ConnectButton() {
    return (
        <PushUniversalAccountButton
            connectButtonText="Connect Wallet"
            themeOverrides={{
                '--pwauth-btn-connect-bg-color': '#6366f1',
            }}
        />
    );
}

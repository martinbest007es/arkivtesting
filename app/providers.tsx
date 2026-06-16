"use client";

import { kaolin } from "@arkiv-network/sdk/chains";
import {
  getDefaultConfig,
  lightTheme,
  RainbowKitProvider,
} from "@rainbow-me/rainbowkit";
import {
  injectedWallet,
  metaMaskWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type React from "react";
import { WagmiProvider } from "wagmi";

export const config = getDefaultConfig({
  appName: "Arkiv Online Forum",
  projectId: "YOUR_PROJECT_ID",
  chains: [kaolin],
  ssr: true,
  wallets: (() => {
    return [
      {
        groupName: "Recommended",
        wallets:
          typeof window === "undefined"
            ? [injectedWallet]
            : // only initialize browser-specific wallets on the client side
              [injectedWallet, metaMaskWallet, walletConnectWallet],
      },
    ];
  })(),
});

const queryClient = new QueryClient();

const rainbowKitTheme = {
  ...lightTheme({
    accentColor: "var(--color-primary)",
  }),
  fonts: {
    body: "var(--default-font-family)",
  },
};

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={rainbowKitTheme}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

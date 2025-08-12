import React from 'react'
import ReactDOM from 'react-dom/client'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {  metaMask } from 'wagmi/connectors'
import App from './App.tsx'
import './index.css'

// Define Morph Testnet chain
const morphTestnet = {
  id: 2810,
  name: 'Morph Holesky Testnet',
  network: 'morph-holesky',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: { http: [import.meta.env.VITE_MORPH_HOLESKY_RPC_URL] },
  },
  blockExplorers: {
    default: { 
      name: 'MorphExplorer', 
      url: 'https://explorer-holesky.morphl2.io' 
    },
  },
  testnet: true,
} as const

const config = createConfig({
  chains: [morphTestnet],
  transports: {
    [morphTestnet.id]: http(import.meta.env.VITE_MORPH_HOLESKY_RPC_URL, {
      timeout: 30_000, // 30 second timeout
      retryCount: 3,   // Retry failed requests
    }),
  },

  connectors: [
    metaMask({
      dappMetadata: {
        name: 'Package Voting DApp',
        url: window.location.href,
      },
      extensionOnly: true, 
    })
  ],
})

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)
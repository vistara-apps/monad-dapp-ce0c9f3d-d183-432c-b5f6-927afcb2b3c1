# Monad Testnet dApp

A production-ready, modern dApp built for Monad Testnet with Next.js 15, React 19, and Wagmi v2.

## Features

- 🔐 Multi-wallet support (MetaMask, WalletConnect, Coinbase Wallet)
- 💰 Real-time balance tracking
- 📤 Send transactions on Monad Testnet
- 🔄 Automatic network switching
- 📊 Live network activity monitoring
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Built with Next.js 15 App Router
- 🔒 TypeScript for type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. (Optional) Create `.env.local` and add your WalletConnect Project ID:
```bash
cp .env.local.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Monad Testnet Configuration

- **Chain ID**: 10143
- **RPC URL**: https://testnet.monad.xyz
- **Block Explorer**: https://testnet.monad.xyz
- **Native Token**: MON (18 decimals)

## Tech Stack

- **Framework**: Next.js 15.3.3
- **React**: 19.0.0
- **Blockchain**: Wagmi 2.x + Viem 2.x
- **Styling**: Tailwind CSS 3.4
- **Icons**: Heroicons 2.x
- **TypeScript**: 5.6.3

## Production Build

```bash
npm run build
npm start
```

## License

MIT

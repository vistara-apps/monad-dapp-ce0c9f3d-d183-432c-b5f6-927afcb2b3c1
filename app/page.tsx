'use client';

import { WalletButton } from './components/WalletButton';
import { NetworkStatus } from './components/NetworkStatus';
import { BalanceCard } from './components/BalanceCard';
import { TransactionForm } from './components/TransactionForm';
import { RecentTransactions } from './components/RecentTransactions';
import { CubeIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900 bg-opacity-50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-600 p-2 rounded-lg">
                <CubeIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Monad Testnet</h1>
                <p className="text-sm text-gray-400">High-Performance Blockchain</p>
              </div>
            </div>
            <WalletButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Network Status */}
          <NetworkStatus />

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Balance Card */}
            <div className="lg:col-span-1">
              <BalanceCard />
            </div>

            {/* Transaction Form */}
            <div className="lg:col-span-2">
              <TransactionForm />
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <RecentTransactions />
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-xl">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Chain ID</h4>
              <p className="text-2xl font-bold text-white">10143</p>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-xl">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Network</h4>
              <p className="text-2xl font-bold text-white">Testnet</p>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-xl">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Currency</h4>
              <p className="text-2xl font-bold text-white">MON</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900 bg-opacity-50 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              Built for Monad Testnet
            </p>
            <div className="flex gap-4">
              <a
                href="https://testnet.monad.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
              >
                Block Explorer
              </a>
              <a
                href="https://docs.monad.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
              >
                Documentation
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

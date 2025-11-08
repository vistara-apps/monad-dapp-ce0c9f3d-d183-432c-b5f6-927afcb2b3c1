'use client';

import { useAccount, useBalance } from 'wagmi';
import { monadTestnet } from '../providers';
import { BanknotesIcon } from '@heroicons/react/24/outline';

export function BalanceCard() {
  const { address, isConnected } = useAccount();
  const { data: balance, isLoading } = useBalance({
    address,
    chainId: monadTestnet.id,
  });

  if (!isConnected) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-purple-900 to-purple-800 border border-purple-700 rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-purple-600 p-3 rounded-lg">
          <BanknotesIcon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-white">Wallet Balance</h3>
      </div>
      
      {isLoading ? (
        <div className="animate-pulse">
          <div className="h-8 bg-purple-700 rounded w-32 mb-2"></div>
          <div className="h-4 bg-purple-700 rounded w-24"></div>
        </div>
      ) : (
        <div>
          <p className="text-3xl font-bold text-white mb-1">
            {balance ? parseFloat(balance.formatted).toFixed(4) : '0.0000'}
          </p>
          <p className="text-sm text-purple-300">{balance?.symbol || 'MON'}</p>
        </div>
      )}
    </div>
  );
}

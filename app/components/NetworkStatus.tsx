'use client';

import { useAccount, useSwitchChain } from 'wagmi';
import { monadTestnet } from '../providers';
import { ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export function NetworkStatus() {
  const { chain, isConnected } = useAccount();
  const { switchChain } = useSwitchChain();

  if (!isConnected) {
    return null;
  }

  const isCorrectNetwork = chain?.id === monadTestnet.id;

  if (isCorrectNetwork) {
    return (
      <div className="flex items-center gap-2 bg-green-500 bg-opacity-10 border border-green-500 px-4 py-3 rounded-lg">
        <CheckCircleIcon className="w-5 h-5 text-green-500" />
        <span className="text-sm text-green-400">Connected to {chain?.name}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 bg-yellow-500 bg-opacity-10 border border-yellow-500 px-4 py-3 rounded-lg">
      <div className="flex items-center gap-2">
        <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />
        <span className="text-sm text-yellow-400">
          Wrong network. Please switch to Monad Testnet.
        </span>
      </div>
      <button
        onClick={() => switchChain({ chainId: monadTestnet.id })}
        className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
      >
        Switch Network
      </button>
    </div>
  );
}

'use client';

import { useAccount, useBlockNumber, useBlock } from 'wagmi';
import { monadTestnet } from '../providers';
import { ClockIcon } from '@heroicons/react/24/outline';

export function RecentTransactions() {
  const { isConnected } = useAccount();
  const { data: blockNumber } = useBlockNumber({
    chainId: monadTestnet.id,
    watch: true,
  });
  const { data: block } = useBlock({
    chainId: monadTestnet.id,
    blockNumber,
  });

  if (!isConnected) {
    return null;
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-600 p-3 rounded-lg">
          <ClockIcon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white">Network Activity</h3>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
          <span className="text-sm text-gray-400">Latest Block</span>
          <span className="text-lg font-semibold text-white">
            {blockNumber?.toString() || '...'}
          </span>
        </div>

        <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
          <span className="text-sm text-gray-400">Transactions in Block</span>
          <span className="text-lg font-semibold text-white">
            {block?.transactions?.length || 0}
          </span>
        </div>

        <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
          <span className="text-sm text-gray-400">Gas Used</span>
          <span className="text-lg font-semibold text-white">
            {block?.gasUsed ? (Number(block.gasUsed) / 1e6).toFixed(2) + 'M' : '...'}
          </span>
        </div>

        {block?.timestamp && (
          <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
            <span className="text-sm text-gray-400">Block Time</span>
            <span className="text-sm text-gray-300">
              {new Date(Number(block.timestamp) * 1000).toLocaleTimeString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

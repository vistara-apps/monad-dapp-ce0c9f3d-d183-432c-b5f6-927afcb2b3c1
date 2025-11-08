'use client';

import { useState } from 'react';
import { useAccount, useSendTransaction, useSwitchChain, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther, isAddress } from 'viem';
import { monadTestnet } from '../providers';
import { PaperAirplaneIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

export function TransactionForm() {
  const { address, isConnected, chain } = useAccount();
  const { sendTransaction, data: hash, isPending, error } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAddress(recipient)) {
      alert('Invalid recipient address');
      return;
    }

    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    try {
      sendTransaction({
        to: recipient as `0x${string}`,
        value: parseEther(amount),
      });
    } catch (err) {
      console.error('Transaction error:', err);
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 text-center">
        <p className="text-gray-400">Connect your wallet to send transactions</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-xl">
      <h3 className="text-xl font-semibold text-white mb-6">Send Transaction</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-gray-300 mb-2">
            Recipient Address
          </label>
          <input
            id="recipient"
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-300 mb-2">
            Amount (MON)
          </label>
          <input
            id="amount"
            type="number"
            step="0.000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.001"
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming || !recipient || !amount}
          className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <PaperAirplaneIcon className="w-5 h-5" />
          {isPending ? 'Confirming...' : isConfirming ? 'Processing...' : 'Send Transaction'}
        </button>
      </form>

      {hash && (
        <div className="mt-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 mb-2">Transaction Hash:</p>
          <a
            href={`${monadTestnet.blockExplorers.default.url}/tx/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 text-sm font-mono break-all underline"
          >
            {hash}
          </a>
        </div>
      )}

      {isSuccess && (
        <div className="mt-4 flex items-center gap-2 bg-green-500 bg-opacity-10 border border-green-500 px-4 py-3 rounded-lg">
          <CheckCircleIcon className="w-5 h-5 text-green-500" />
          <span className="text-sm text-green-400">Transaction confirmed!</span>
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-center gap-2 bg-red-500 bg-opacity-10 border border-red-500 px-4 py-3 rounded-lg">
          <XCircleIcon className="w-5 h-5 text-red-500" />
          <span className="text-sm text-red-400">{error.message}</span>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { Bet } from '../types';

interface CurrentBetsProps {
  bets: Bet[];
}

const CurrentBets: React.FC<CurrentBetsProps> = ({ bets }) => {
  if (bets.length === 0) {
    return (
      // Render a placeholder to prevent layout shift when bets are placed
      <div className="w-full h-[88px] flex items-center justify-center p-4 bg-zinc-800/20 rounded-lg border border-dashed border-zinc-700">
          <p className="text-zinc-500">Place a bet to begin</p>
      </div>
    );
  }

  const totalBetAmount = bets.reduce((acc, bet) => acc + bet.amount, 0);

  const getOptionClasses = (option: Bet['option']) => {
    switch (option) {
      case 'Red':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'Green':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'Big':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'Small':
        return 'bg-zinc-500/20 text-zinc-400 border-zinc-500/50';
      default:
        return 'bg-zinc-700';
    }
  };

  return (
    <div className="w-full p-4 bg-zinc-800/50 rounded-lg border border-zinc-700 animate-[pop-in_0.3s]">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-lg text-zinc-300">Current Bets</h3>
        <p className="text-zinc-400">
          Total: <span className="font-bold text-white">${totalBetAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {bets.map((bet, index) => (
          <div
            key={index}
            className={`flex items-center justify-between px-3 py-1 rounded-md border text-sm animate-[pop-in_0.3s] ${getOptionClasses(bet.option)}`}
            style={{ animationDelay: `${index * 50}ms`}}
          >
            <span className="font-bold">{bet.option}</span>
            <span className="ml-2 font-mono">${bet.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrentBets;
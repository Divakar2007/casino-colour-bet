import React, { useState } from 'react';
import { Bet, BetOption } from '../types';
import { MIN_BET, MAX_BET } from '../constants';

interface BettingControlsProps {
  onBet: (bet: Bet) => void;
  disabled: boolean;
  balance: number;
}

const BettingControls: React.FC<BettingControlsProps> = ({ onBet, disabled, balance }) => {
  const [amount, setAmount] = useState<number>(MIN_BET);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      setAmount(Math.max(MIN_BET, Math.min(MAX_BET, value)));
    } else {
      setAmount(MIN_BET);
    }
  };
  
  const placeBet = (option: BetOption) => {
    if (amount > 0 && amount <= balance) {
        onBet({ option, amount });
    }
  };

  const betOptions: { option: BetOption; className: string; textClass?: string }[] = [
    { option: 'Red', className: 'bg-red-500 hover:bg-red-600' },
    { option: 'Green', className: 'bg-green-500 hover:bg-green-600' },
    { option: 'Small', className: 'bg-zinc-500 hover:bg-zinc-600' },
    { option: 'Big', className: 'bg-yellow-500 hover:bg-yellow-600', textClass: 'text-black' },
  ];

  return (
    <div className="w-full bg-zinc-800 p-4 rounded-lg border border-zinc-700">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {betOptions.map(({ option, className, textClass }) => (
                <button
                key={option}
                onClick={() => placeBet(option)}
                disabled={disabled || amount <= 0 || amount > balance}
                className={`p-4 rounded-md font-bold text-lg ${textClass || 'text-white'} transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className} ${!disabled ? 'transform hover:scale-105' : ''}`}
                >
                {option}
                </button>
            ))}
        </div>
        <div className="flex items-center gap-2">
            <span className="font-bold text-lg">$</span>
            <input
                type="number"
                value={amount}
                onChange={handleAmountChange}
                min={MIN_BET}
                max={MAX_BET}
                disabled={disabled}
                className="bg-zinc-700 text-white font-bold w-full p-3 rounded-md border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                aria-label="Bet amount"
            />
             <button 
              onClick={() => setAmount(prev => Math.min(prev * 2, MAX_BET))}
              disabled={disabled}
              className="px-4 py-3 bg-zinc-600 hover:bg-zinc-700 rounded-md font-bold disabled:opacity-50"
              aria-label="Double bet amount"
            >
              x2
            </button>
            <button 
              onClick={() => setAmount(Math.min(balance, MAX_BET))}
              disabled={disabled}
              className="px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-black rounded-md font-bold disabled:opacity-50"
              aria-label="Bet maximum amount"
            >
              Max
            </button>
        </div>
    </div>
  );
};

export default BettingControls;
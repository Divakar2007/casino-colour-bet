import React from 'react';

interface HeaderProps {
  balance: number;
}

const Header: React.FC<HeaderProps> = ({ balance }) => {
  return (
    <header className="w-full flex justify-between items-center border-b border-zinc-700 pb-4">
      <h1 className="text-3xl font-bold tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
        Color Bet
      </h1>
      <div className="text-right">
        <p className="text-sm text-zinc-400">Balance</p>
        <p className="text-2xl font-bold text-yellow-400">
          ${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
    </header>
  );
};

export default Header;

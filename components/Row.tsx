import React from 'react';
import { GamePhase, Result } from '../types';

interface ResultDisplayProps {
  phase: GamePhase;
  timer: number;
  result: Result | null;
  winnings: number;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ phase, timer, result, winnings }) => {
  const getPhaseContent = () => {
    switch (phase) {
      case GamePhase.Betting:
        return (
          <>
            <div className="text-lg text-zinc-400">Place your bets</div>
            <div className="text-6xl font-bold">{timer}s</div>
          </>
        );
      case GamePhase.Drawing:
        return (
          <>
            <div className="text-lg text-zinc-400">Drawing...</div>
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
          </>
        );
      case GamePhase.Result:
        if (!result) return null;
        const colorClass = {
          Red: 'bg-red-500 text-white animate-[glow-red_1s_ease-in-out_infinite]',
          Green: 'bg-green-500 text-white animate-[glow-green_1s_ease-in-out_infinite]',
          Violet: 'bg-violet-500 text-white animate-[glow-violet_1s_ease-in-out_infinite]',
        }[result.color];
        return (
          <div className="flex flex-col items-center animate-[pop-in_0.5s]">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl font-extrabold mb-4 ${colorClass}`}>
              {result.number}
            </div>
            <div className="flex gap-4 text-xl">
              <span className={`font-bold ${result.color === 'Red' ? 'text-red-400' : result.color === 'Green' ? 'text-green-400' : 'text-violet-400'}`}>
                {result.color}
              </span>
              <span className="font-bold">{result.size}</span>
            </div>
            {winnings !== 0 && (
                 <div className={`mt-4 text-lg animate-[pop-in_0.3s] ${winnings > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                   {winnings > 0 ? '+' : ''}${winnings.toFixed(2)}
                 </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="w-full h-56 bg-zinc-800/50 rounded-lg flex flex-col items-center justify-center border border-zinc-700">
      {getPhaseContent()}
    </div>
  );
};

export default ResultDisplay;
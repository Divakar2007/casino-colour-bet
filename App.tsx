import React, { useState, useEffect, useCallback } from 'react';
import { Bet, GamePhase, Result } from './types';
import { INITIAL_BALANCE, BETTING_TIME, DRAWING_TIME, RESULT_TIME, PAYOUT_MULTIPLIER } from './constants';
import { generateResult } from './services/geminiService';

import Header from './components/Grid'; // Re-purposed Grid as Header
import ResultDisplay from './components/Row'; // Re-purposed Row as ResultDisplay
import BettingControls from './components/Tile'; // Re-purposed Tile as BettingControls
import HistoryLog from './components/Keyboard'; // Re-purposed Keyboard as HistoryLog
import CurrentBets from './components/Modal'; // Re-purposed Modal as CurrentBets

function App() {
  const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
  const [currentBets, setCurrentBets] = useState<Bet[]>([]);
  const [gamePhase, setGamePhase] = useState<GamePhase>(GamePhase.Betting);
  const [timer, setTimer] = useState<number>(BETTING_TIME);
  const [lastResult, setLastResult] = useState<Result | null>(null);
  const [history, setHistory] = useState<Result[]>([]);
  const [winnings, setWinnings] = useState<number>(0);

  const handlePlaceBet = useCallback((bet: Bet) => {
    if (balance >= bet.amount) {
      setBalance(prev => prev - bet.amount);
      setCurrentBets(prev => [...prev, bet]);
    } else {
      alert("Insufficient balance!");
    }
  }, [balance]);

  const runGameCycle = useCallback(() => {
    setGamePhase(GamePhase.Drawing);
    setTimer(DRAWING_TIME);

    setTimeout(() => {
      const result = generateResult();
      setLastResult(result);
      setHistory(prev => [result, ...prev.slice(0, 19)]);
      
      let roundWinnings = 0;
      let totalBetAmount = 0;
      currentBets.forEach(bet => {
        totalBetAmount += bet.amount;
        const isWin = (bet.option === result.color) || (bet.option === result.size);
        if (isWin) {
          roundWinnings += bet.amount * PAYOUT_MULTIPLIER;
        }
      });
      
      setBalance(prev => prev + roundWinnings);
      setWinnings(roundWinnings > 0 ? roundWinnings - totalBetAmount : 0);
      setCurrentBets([]);
      setGamePhase(GamePhase.Result);
      setTimer(RESULT_TIME);

      setTimeout(() => {
        setWinnings(0);
        setGamePhase(GamePhase.Betting);
        setTimer(BETTING_TIME);
      }, RESULT_TIME * 1000);
    }, DRAWING_TIME * 1000);
  }, [currentBets]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    if (timer <= 0) {
      if (gamePhase === GamePhase.Betting) {
        runGameCycle();
      }
    }

    return () => clearInterval(interval);
  }, [timer, gamePhase, runGameCycle]);

  return (
    <div className="flex flex-col items-center min-h-screen p-4 max-w-2xl mx-auto">
      <Header balance={balance} />
      <main className="w-full flex flex-col items-center justify-center flex-grow py-8 gap-4">
        <ResultDisplay phase={gamePhase} timer={timer} result={lastResult} winnings={winnings}/>
        <CurrentBets bets={currentBets} />
        <BettingControls onBet={handlePlaceBet} disabled={gamePhase !== GamePhase.Betting} balance={balance} />
      </main>
      <HistoryLog history={history} />
    </div>
  );
}

export default App;
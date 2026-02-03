'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/header';
import BettingInterface from '@/components/betting-interface';
import CountdownTimer from '@/components/countdown-timer';
import ResultDisplay from '@/components/result-display';
import BetHistory from '@/components/bet-history';
import BottomNavigation from '@/components/bottom-navigation';
import NotificationCenter from '@/components/notification-center';

type GameState = 'betting' | 'countdown' | 'result';

interface Bet {
  id: string;
  periodId: number;
  selectedColor: string;
  amount: number;
  result: string | null;
  isWin: boolean | null;
  timestamp: Date;
}

export default function ColorPredictionGame() {
  const [balance, setBalance] = useState(5000);
  const [gameState, setGameState] = useState<GameState>('betting');
  const [currentPeriod, setCurrentPeriod] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState<number | null>(null);
  const [bets, setBets] = useState<Bet[]>([]);
  const [resultColor, setResultColor] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'history' | 'wallet'>('home');

  // Timer for countdown
  useEffect(() => {
    if (gameState === 'countdown' && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(t => t - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'countdown' && timeRemaining === 0) {
      // Reveal result
      const colors = ['red', 'green', 'violet'];
      const result = colors[Math.floor(Math.random() * colors.length)];
      setResultColor(result);
      setGameState('result');
      
      // Check if current bet wins
      if (selectedColor && betAmount) {
        const isWin = selectedColor === result;
        const newBet: Bet = {
          id: `bet-${Date.now()}`,
          periodId: currentPeriod,
          selectedColor,
          amount: betAmount,
          result,
          isWin,
          timestamp: new Date(),
        };
        
        setBets(prev => [newBet, ...prev]);
        
        if (isWin) {
          const winAmount = betAmount * 2;
          setBalance(prev => prev + winAmount);
          showNotification('success', `You won ₹${winAmount}!`);
        } else {
          setBalance(prev => prev - betAmount);
          showNotification('error', `You lost ₹${betAmount}`);
        }
      }
    }
  }, [gameState, timeRemaining, selectedColor, betAmount, currentPeriod]);

  // Return to betting after result
  useEffect(() => {
    if (gameState === 'result') {
      const timer = setTimeout(() => {
        setGameState('betting');
        setCurrentPeriod(prev => prev + 1);
        setTimeRemaining(30);
        setSelectedColor(null);
        setBetAmount(null);
        setResultColor(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  const showNotification = (type: 'success' | 'error' | 'info', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePlaceBet = (color: string, amount: number) => {
    if (amount > balance) {
      showNotification('error', 'Insufficient balance');
      return;
    }
    
    setSelectedColor(color);
    setBetAmount(amount);
    setGameState('countdown');
    showNotification('info', `Bet placed on ${color} for ₹${amount}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <div className="fixed top-4 left-4 right-4 z-20 flex gap-2 max-w-md mx-auto">
        <Link
          href="/games"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-card hover:bg-muted rounded-lg text-foreground transition-colors border border-border text-sm"
        >
          ← Games
        </Link>
        <Link
          href="/history"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-card hover:bg-muted rounded-lg text-foreground transition-colors border border-border text-sm"
        >
          📋 History
        </Link>
        <Link
          href="/profile"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-card hover:bg-muted rounded-lg text-foreground transition-colors border border-border text-sm"
        >
          👤 Profile
        </Link>
      </div>

      {currentPage === 'home' && (
        <>
          <Header balance={balance} periodId={currentPeriod} />
          
          <main className="pb-20">
            {gameState === 'betting' && (
              <>
                <CountdownTimer timeRemaining={timeRemaining} pulsing={false} />
                <BettingInterface 
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                  onPlaceBet={handlePlaceBet}
                />
              </>
            )}
            
            {gameState === 'countdown' && (
              <>
                <CountdownTimer timeRemaining={timeRemaining} pulsing={timeRemaining < 5} />
                <div className="px-4 py-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Your Bet</p>
                  <div className="inline-block px-6 py-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold capitalize">{selectedColor}</p>
                    <p className="text-sm text-muted-foreground">₹{betAmount}</p>
                  </div>
                </div>
              </>
            )}
            
            {gameState === 'result' && (
              <ResultDisplay 
                result={resultColor}
                selectedColor={selectedColor}
                periodId={currentPeriod}
              />
            )}
          </main>
        </>
      )}

      {currentPage === 'history' && (
        <>
          <div className="px-4 py-6">
            <h1 className="text-2xl font-bold mb-6">Bet History</h1>
          </div>
          <BetHistory bets={bets} />
        </>
      )}

      {currentPage === 'wallet' && (
        <>
          <div className="px-4 py-6">
            <h1 className="text-2xl font-bold mb-6">Wallet</h1>
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-8 text-white mb-6 shadow-lg">
              <p className="text-sm text-white/80 mb-2">Total Balance</p>
              <p className="text-4xl font-bold">₹{balance}</p>
            </div>
            
            <div className="space-y-3">
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors">
                Add Money
              </button>
              <button className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-4 h-20 flex items-center justify-around">
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">🏠</span>
            Home
          </Link>
          <Link
            href="/games"
            className="flex flex-col items-center gap-1 text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">🎮</span>
            Games
          </Link>
          <Link
            href="/wallet"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">💰</span>
            Wallet
          </Link>
          <Link
            href="/history"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">📋</span>
            History
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">👤</span>
            Profile
          </Link>
        </div>
      </nav>
      
      {notification && (
        <NotificationCenter 
          type={notification.type}
          message={notification.message}
        />
      )}
    </div>
  );
}

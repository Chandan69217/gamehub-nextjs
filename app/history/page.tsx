'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme-toggle';

interface HistoryBet {
  id: string;
  game: 'Color Prediction' | 'Andar Bahar';
  date: string;
  amount: number;
  result: 'win' | 'loss';
  winAmount?: number;
  details: string;
}

export default function HistoryPage() {
  const [filter, setFilter] = useState<'all' | 'wins' | 'losses'>('all');
  const [gameFilter, setGameFilter] = useState<'all' | 'color-prediction' | 'andar-bahar'>('all');

  const [bets] = useState<HistoryBet[]>([
    {
      id: '1',
      game: 'Color Prediction',
      date: '2 hours ago',
      amount: 500,
      result: 'win',
      winAmount: 1000,
      details: 'Predicted Red - Result: Red ✓',
    },
    {
      id: '2',
      game: 'Andar Bahar',
      date: '3 hours ago',
      amount: 1000,
      result: 'loss',
      details: 'Selected Andar - Result: Bahar ✗',
    },
    {
      id: '3',
      game: 'Color Prediction',
      date: '5 hours ago',
      amount: 250,
      result: 'win',
      winAmount: 500,
      details: 'Predicted Green - Result: Green ✓',
    },
    {
      id: '4',
      game: 'Color Prediction',
      date: '7 hours ago',
      amount: 750,
      result: 'loss',
      details: 'Predicted Violet - Result: Red ✗',
    },
    {
      id: '5',
      game: 'Andar Bahar',
      date: '1 day ago',
      amount: 2000,
      result: 'win',
      winAmount: 4000,
      details: 'Selected Bahar - Result: Bahar ✓',
    },
    {
      id: '6',
      game: 'Color Prediction',
      date: '1 day ago',
      amount: 100,
      result: 'loss',
      details: 'Predicted Red - Result: Green ✗',
    },
  ]);

  const filteredBets = bets.filter(bet => {
    const passesResultFilter = filter === 'all' || (filter === 'wins' && bet.result === 'win') || (filter === 'losses' && bet.result === 'loss');
    const passesGameFilter =
      gameFilter === 'all' ||
      (gameFilter === 'color-prediction' && bet.game === 'Color Prediction') ||
      (gameFilter === 'andar-bahar' && bet.game === 'Andar Bahar');
    return passesResultFilter && passesGameFilter;
  });

  const stats = {
    totalBets: bets.length,
    wins: bets.filter(b => b.result === 'win').length,
    losses: bets.filter(b => b.result === 'loss').length,
    totalWinAmount: bets.reduce((sum, b) => sum + (b.winAmount || 0), 0),
    totalLossAmount: bets.filter(b => b.result === 'loss').reduce((sum, b) => sum + b.amount, 0),
  };

  const winRate = ((stats.wins / stats.totalBets) * 100).toFixed(1);
  const netProfit = stats.totalWinAmount - stats.totalLossAmount;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border-2 border-primary">
              <Image src="/logo.jpg" alt="GameHub" fill className="object-cover" />
            </div>
            GameHub
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-medium bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg transition-colors"
            >
              Back
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Betting History</h1>
          <p className="text-muted-foreground">Track all your bets and game performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Bets</p>
            <p className="text-2xl font-bold text-primary">{stats.totalBets}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Wins</p>
            <p className="text-2xl font-bold text-green-400">{stats.wins}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Losses</p>
            <p className="text-2xl font-bold text-red-400">{stats.losses}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
            <p className="text-2xl font-bold text-blue-400">{winRate}%</p>
          </div>
          <div className={`bg-card border border-border rounded-xl p-4 text-center ${netProfit >= 0 ? 'border-green-500/30' : 'border-red-500/30'}`}>
            <p className="text-sm text-muted-foreground mb-1">Net Profit</p>
            <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {netProfit >= 0 ? '+' : ''}₹{netProfit}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-foreground mb-4">Filters</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Result Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Result</label>
              <div className="flex gap-2">
                {(['all', 'wins', 'losses'] as const).map(opt => (
                  <button
                    key={opt}
                    onClick={() => setFilter(opt)}
                    className={`flex-1 py-2 rounded-lg font-medium transition-colors capitalize ${
                      filter === opt
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Game Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Game</label>
              <div className="flex gap-2 flex-wrap">
                {(['all', 'color-prediction', 'andar-bahar'] as const).map(opt => (
                  <button
                    key={opt}
                    onClick={() => setGameFilter(opt)}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors text-sm ${
                      gameFilter === opt
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {opt === 'all' ? 'All Games' : opt === 'color-prediction' ? 'Color Pred.' : 'Andar Bahar'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bet History List */}
        <div className="space-y-3">
          {filteredBets.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <p className="text-lg text-muted-foreground">No bets found matching your filters</p>
            </div>
          ) : (
            filteredBets.map(bet => (
              <div
                key={bet.id}
                className={`bg-card border rounded-xl p-4 hover:shadow-lg transition-all ${
                  bet.result === 'win' ? 'border-green-500/30 hover:border-green-500/50' : 'border-red-500/30 hover:border-red-500/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  {/* Left Side - Game & Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-3 h-3 rounded-full ${bet.result === 'win' ? 'bg-green-400' : 'bg-red-400'}`} />
                      <p className="font-semibold text-foreground">{bet.game}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${bet.result === 'win' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {bet.result === 'win' ? 'WIN' : 'LOSS'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{bet.details}</p>
                    <p className="text-xs text-muted-foreground mt-1">{bet.date}</p>
                  </div>

                  {/* Right Side - Amount */}
                  <div className="text-right ml-4">
                    <p className="text-sm text-muted-foreground mb-1">Bet Amount</p>
                    <p className="text-lg font-bold text-foreground">₹{bet.amount}</p>
                    {bet.result === 'win' && bet.winAmount && (
                      <p className="text-sm text-green-400 mt-1">+₹{bet.winAmount}</p>
                    )}
                    {bet.result === 'loss' && <p className="text-sm text-red-400 mt-1">-₹{bet.amount}</p>}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {filteredBets.length > 0 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-colors">← Previous</button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">1</button>
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-colors">2</button>
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-colors">Next →</button>
          </div>
        )}
      </main>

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
            href="/games/color-prediction"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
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
          <div className="flex flex-col items-center gap-1 text-primary font-semibold text-xs">
            <span className="text-2xl">📋</span>
            History
          </div>
          <Link
            href="/profile"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">👤</span>
            Profile
          </Link>
        </div>
      </nav>
    </div>
  );
}

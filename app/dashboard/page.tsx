'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme-toggle';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
  method: string;
}

interface RecentGame {
  id: string;
  name: string;
  result: 'win' | 'loss';
  amount: number;
  timestamp: string;
  icon: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState('');
  const [balance, setBalance] = useState(5000);
  const [loading, setLoading] = useState(true);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('upi');
  const [processingAmount, setProcessingAmount] = useState(false);
  const [totalWins, setTotalWins] = useState(127);
  const [winProgress, setWinProgress] = useState(51.8);
  const [recentGames, setRecentGames] = useState<RecentGame[]>([
    { id: '1', name: 'Color Prediction', result: 'win', amount: 250, timestamp: '2 hours ago', icon: '🎨' },
    { id: '2', name: 'Andar Bahar', result: 'loss', amount: -100, timestamp: '4 hours ago', icon: '🃏' },
    { id: '3', name: 'Color Prediction', result: 'win', amount: 150, timestamp: '6 hours ago', icon: '🎨' },
    { id: '4', name: 'Teen Patti', result: 'win', amount: 300, timestamp: '8 hours ago', icon: '♠️' },
    { id: '5', name: 'Lucky Wheel', result: 'loss', amount: -50, timestamp: '10 hours ago', icon: '🎡' },
  ]);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const email = localStorage.getItem('userEmail');
    const savedBalance = localStorage.getItem('userBalance');

    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    setUserEmail(email || 'User');
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    }
    setLoading(false);
  }, [router]);

  const handleAddMoney = async () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setProcessingAmount(true);
    // Simulate processing
    setTimeout(() => {
      const newBalance = balance + numAmount;
      setBalance(newBalance);
      localStorage.setItem('userBalance', newBalance.toString());
      setShowAddMoney(false);
      setAmount('');
      setProcessingAmount(false);
      alert(`Successfully added ₹${numAmount}!`);
    }, 1500);
  };

  const handleWithdraw = async () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (numAmount > balance) {
      alert('Insufficient balance');
      return;
    }

    setProcessingAmount(true);
    // Simulate processing
    setTimeout(() => {
      const newBalance = balance - numAmount;
      setBalance(newBalance);
      localStorage.setItem('userBalance', newBalance.toString());
      setShowWithdraw(false);
      setAmount('');
      setProcessingAmount(false);
      alert(`Successfully withdrawn ₹${numAmount}!`);
    }, 1500);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-violet-500 rounded-full animate-spin mb-4">
            <div className="w-8 h-8 bg-background rounded-full" />
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-primary">
                <Image
                  src="/logo.jpg"
                  alt="GameHub"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">GameHub</h1>
                <p className="text-xs text-muted-foreground">Multi-Game Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link
                href="/history"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors border border-border"
              >
                History
              </Link>
              <Link
                href="/profile"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors border border-border"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors border border-border"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Wallet Section */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-violet-500/20 to-violet-600/20 border border-violet-500/30 rounded-2xl p-6 backdrop-blur-sm">
            <p className="text-sm text-muted-foreground mb-2">Wallet Balance</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-foreground">₹{balance.toLocaleString()}</span>
              <span className="text-xl text-muted-foreground">.00</span>
            </div>
            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowAddMoney(true)}
                className="flex-1 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
              >
                Add Money
              </button>
              <button 
                onClick={() => setShowWithdraw(true)}
                className="flex-1 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
              >
                Withdraw
              </button>
              <Link href="/wallet" className="flex-1 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors text-center">
                View Wallet
              </Link>
            </div>
          </div>
        </div>

        {/* Winning Statistics Section */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Performance</h2>
            <p className="text-muted-foreground">Track your gaming statistics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Total Wins Card */}
            <div className="bg-card border border-border rounded-xl p-6 hover:border-green-500/50 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Total Wins</p>
                <span className="text-2xl">🏆</span>
              </div>
              <p className="text-3xl font-bold text-green-400">{totalWins}</p>
              <p className="text-xs text-muted-foreground mt-2">Victories</p>
            </div>

            {/* Win Rate Card */}
            <div className="bg-card border border-border rounded-xl p-6 hover:border-blue-500/50 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Win Rate</p>
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-3xl font-bold text-blue-400">{winProgress.toFixed(1)}%</p>
              <div className="w-full bg-muted rounded-full h-2 mt-3">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${winProgress}%` }}
                />
              </div>
            </div>

            {/* Total Profit Card */}
            <div className="bg-card border border-border rounded-xl p-6 hover:border-violet-500/50 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Net Profit</p>
                <span className="text-2xl">💰</span>
              </div>
              <p className="text-3xl font-bold text-violet-400">₹2,450</p>
              <p className="text-xs text-green-400 mt-2">+₹150 this week</p>
            </div>

            {/* Current Streak Card */}
            <div className="bg-card border border-border rounded-xl p-6 hover:border-red-500/50 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Win Streak</p>
                <span className="text-2xl">🔥</span>
              </div>
              <p className="text-3xl font-bold text-red-400">5</p>
              <p className="text-xs text-muted-foreground mt-2">Consecutive wins</p>
            </div>
          </div>
        </div>

        {/* Recent Games Section */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Recently Played</h2>
            <p className="text-muted-foreground">Your recent gaming activity</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {recentGames.map((game) => (
              <div key={game.id} className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{game.icon}</span>
                    <div>
                      <p className="font-semibold text-foreground">{game.name}</p>
                      <p className="text-xs text-muted-foreground">{game.timestamp}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${
                      game.result === 'win' 
                        ? 'text-green-400' 
                        : 'text-red-400'
                    }`}>
                      {game.result === 'win' ? '+' : '-'}₹{Math.abs(game.amount)}
                    </p>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      game.result === 'win'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {game.result === 'win' ? 'Won' : 'Lost'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link 
            href="/history"
            className="text-primary hover:text-primary/80 font-semibold text-sm transition-colors"
          >
            View Full History →
          </Link>
        </div>

        {/* Games Section */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Featured Games</h2>
              <p className="text-muted-foreground">Quick access to popular games</p>
            </div>
            <Link 
              href="/games"
              className="px-6 py-2 bg-primary hover:bg-primary/80 text-primary-foreground font-semibold rounded-lg transition-colors"
            >
              Explore All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {/* Color Prediction Game Card */}
            <Link href="/games/color-prediction">
              <div className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="text-5xl mb-4">🎨</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Color Prediction</h3>
                <p className="text-sm text-muted-foreground mb-4">Predict the winning color in fast-paced 30-second rounds</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">2x Multiplier</span>
                  <button className="text-primary hover:text-primary/80 font-semibold text-sm">Play →</button>
                </div>
              </div>
            </Link>

            {/* Andar Bahar Game Card */}
            <Link href="/games/andar-bahar">
              <div className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="text-5xl mb-4">🃏</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Andar Bahar</h3>
                <p className="text-sm text-muted-foreground mb-4">Classic card game - choose Andar or Bahar and win big</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">High Odds</span>
                  <button className="text-primary hover:text-primary/80 font-semibold text-sm">Play →</button>
                </div>
              </div>
            </Link>

            {/* Teen Patti Game Card */}
            <Link href="/games">
              <div className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg opacity-75">
                <div className="text-5xl mb-4">♠️</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Teen Patti</h3>
                <p className="text-sm text-muted-foreground mb-4">Strategic card game with thrilling gameplay</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">Coming Soon</span>
                  <button className="text-muted-foreground cursor-not-allowed text-sm">Lock</button>
                </div>
              </div>
            </Link>
          </div>

          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">Discover More Games</h3>
            <p className="text-muted-foreground mb-4">We have 10+ exciting games waiting for you. Explore our complete collection now!</p>
            <Link 
              href="/games"
              className="inline-block px-8 py-3 bg-primary hover:bg-primary/80 text-primary-foreground font-semibold rounded-lg transition-all"
            >
              Explore All Games
            </Link>
          </div>
        </div>
      </div>

      {/* Add Money Modal */}
      {showAddMoney && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full mx-4 space-y-4">
            <h3 className="text-2xl font-bold text-foreground">Add Money</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Payment Method</label>
                <select 
                  value={method} 
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                >
                  <option value="upi">UPI</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="bank">Bank Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Quick Add</label>
                <div className="grid grid-cols-4 gap-2">
                  {[100, 500, 1000, 5000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val.toString())}
                      className={`py-2 rounded-lg font-semibold text-sm transition-colors ${
                        amount === val.toString()
                          ? 'bg-green-500 text-white'
                          : 'bg-muted hover:bg-muted/80 text-foreground'
                      }`}
                    >
                      ₹{val}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Custom Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowAddMoney(false);
                  setAmount('');
                }}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMoney}
                disabled={processingAmount}
                className="flex-1 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
              >
                {processingAmount ? 'Processing...' : 'Add Money'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full mx-4 space-y-4">
            <h3 className="text-2xl font-bold text-foreground">Withdraw Money</h3>
            
            <div className="bg-muted rounded-lg p-4 mb-4">
              <p className="text-xs text-muted-foreground">Available Balance</p>
              <p className="text-2xl font-bold text-green-400">₹{balance.toLocaleString()}</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Withdrawal Method</label>
                <select 
                  value={method} 
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                >
                  <option value="bank">Bank Transfer</option>
                  <option value="upi">UPI</option>
                  <option value="wallet">Wallet</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Quick Withdraw</label>
                <div className="grid grid-cols-4 gap-2">
                  {[100, 500, 1000, 2000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val.toString())}
                      disabled={val > balance}
                      className={`py-2 rounded-lg font-semibold text-sm transition-colors disabled:opacity-50 ${
                        amount === val.toString()
                          ? 'bg-blue-500 text-white'
                          : 'bg-muted hover:bg-muted/80 text-foreground'
                      }`}
                    >
                      ₹{val}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Withdraw Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  max={balance}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowWithdraw(false);
                  setAmount('');
                }}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleWithdraw}
                disabled={processingAmount}
                className="flex-1 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
              >
                {processingAmount ? 'Processing...' : 'Withdraw'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-around">
          <div className="flex flex-col items-center gap-1 text-primary font-semibold text-xs">
            <span className="text-2xl">🏠</span>
            Home
          </div>
          <Link
            href="/games"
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
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
  method: string;
}

export default function WalletPage() {
  const [balance, setBalance] = useState<number>(5000);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'deposit',
      amount: 2000,
      status: 'completed',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      method: 'UPI',
    },
    {
      id: '2',
      type: 'withdrawal',
      amount: 500,
      status: 'completed',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      method: 'Bank Transfer',
    },
    {
      id: '3',
      type: 'deposit',
      amount: 1000,
      status: 'completed',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      method: 'Credit Card',
    },
  ]);

  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('upi');
  const [loading, setLoading] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const savedBalance = localStorage.getItem('userBalance');
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    }
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('userBalance', balance.toString());
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [balance, transactions]);

  const handleAddMoney = () => {
    const depositAmount = parseFloat(amount);
    if (!amount || depositAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: 'deposit',
        amount: depositAmount,
        status: 'completed',
        timestamp: new Date(),
        method: method === 'upi' ? 'UPI' : method === 'card' ? 'Credit Card' : 'Bank Transfer',
      };

      setBalance((prev) => prev + depositAmount);
      setTransactions((prev) => [newTransaction, ...prev]);
      setAmount('');
      setShowAddMoney(false);
      setLoading(false);
      alert(`₹${depositAmount} added successfully!`);
    }, 1500);
  };

  const handleWithdraw = () => {
    const withdrawAmount = parseFloat(amount);
    if (!amount || withdrawAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (withdrawAmount > balance) {
      alert('Insufficient balance');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: 'withdrawal',
        amount: withdrawAmount,
        status: 'completed',
        timestamp: new Date(),
        method: method === 'upi' ? 'UPI' : method === 'bank' ? 'Bank Transfer' : 'Wallet',
      };

      setBalance((prev) => prev - withdrawAmount);
      setTransactions((prev) => [newTransaction, ...prev]);
      setAmount('');
      setShowWithdraw(false);
      setLoading(false);
      alert(`₹${withdrawAmount} withdrawal initiated!`);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-500 bg-green-500/10';
      case 'pending':
        return 'text-yellow-500 bg-yellow-500/10';
      case 'failed':
        return 'text-red-500 bg-red-500/10';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Navigation */}
      <div className="fixed top-4 left-4 right-4 z-20 flex gap-2 max-w-md mx-auto">
        <Link
          href="/dashboard"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-card hover:bg-muted rounded-lg text-foreground transition-colors border border-border text-sm"
        >
          🏠 Home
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

      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm pt-16 pb-4">
        <div className="max-w-2xl mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Wallet</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your balance</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-primary via-violet-600 to-purple-700 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <p className="text-sm font-semibold opacity-90 mb-2">Available Balance</p>
          <h2 className="text-4xl font-bold mb-6">₹{balance.toFixed(2)}</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => {
                setShowAddMoney(true);
                setShowWithdraw(false);
              }}
              className="bg-white/20 hover:bg-white/30 text-white font-semibold py-3 rounded-lg transition-colors backdrop-blur-sm border border-white/30"
            >
              + Add Money
            </button>
            <button
              onClick={() => {
                setShowWithdraw(true);
                setShowAddMoney(false);
              }}
              className="bg-white/20 hover:bg-white/30 text-white font-semibold py-3 rounded-lg transition-colors backdrop-blur-sm border border-white/30"
            >
              - Withdraw
            </button>
          </div>
        </div>

        {/* Add Money Modal */}
        {showAddMoney && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end z-50">
            <div className="w-full bg-card border-t border-border rounded-t-2xl p-6 space-y-4 animate-in slide-in-from-bottom">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Add Money</h3>
                <button
                  onClick={() => setShowAddMoney(false)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                {/* Amount Input */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Amount
                  </label>
                  <div className="flex items-center bg-input rounded-lg px-4 py-3 border border-border">
                    <span className="text-lg font-bold">₹</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="flex-1 ml-2 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                    />
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Quick Add
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[100, 500, 1000, 5000].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setAmount(preset.toString())}
                        className="bg-muted hover:bg-muted/80 text-foreground py-2 rounded-lg font-semibold transition-colors text-sm"
                      >
                        ₹{preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Payment Method
                  </label>
                  <div className="space-y-2">
                    {[
                      { id: 'upi', label: 'UPI', icon: '📱' },
                      { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                      { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setMethod(option.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-colors ${
                          method === option.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-muted/50 hover:border-primary/50'
                        }`}
                      >
                        <span className="text-xl">{option.icon}</span>
                        <span className="font-medium">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button
                    onClick={() => setShowAddMoney(false)}
                    className="py-3 bg-muted text-foreground rounded-lg font-semibold hover:bg-muted/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddMoney}
                    disabled={loading || !amount}
                    className="py-3 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
                  >
                    {loading ? 'Processing...' : 'Add Money'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Withdraw Modal */}
        {showWithdraw && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end z-50">
            <div className="w-full bg-card border-t border-border rounded-t-2xl p-6 space-y-4 animate-in slide-in-from-bottom">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Withdraw Money</h3>
                <button
                  onClick={() => setShowWithdraw(false)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                {/* Amount Input */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Amount (Max: ₹{balance.toFixed(2)})
                  </label>
                  <div className="flex items-center bg-input rounded-lg px-4 py-3 border border-border">
                    <span className="text-lg font-bold">₹</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount"
                      max={balance}
                      className="flex-1 ml-2 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                    />
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Quick Withdraw
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[100, 500, 1000, 2000]
                      .filter((preset) => preset <= balance)
                      .map((preset) => (
                        <button
                          key={preset}
                          onClick={() => setAmount(preset.toString())}
                          className="bg-muted hover:bg-muted/80 text-foreground py-2 rounded-lg font-semibold transition-colors text-sm"
                        >
                          ₹{preset}
                        </button>
                      ))}
                  </div>
                </div>

                {/* Withdrawal Method */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Withdrawal Method
                  </label>
                  <div className="space-y-2">
                    {[
                      { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
                      { id: 'upi', label: 'UPI', icon: '📱' },
                      { id: 'wallet', label: 'Wallet', icon: '💼' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setMethod(option.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-colors ${
                          method === option.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-muted/50 hover:border-primary/50'
                        }`}
                      >
                        <span className="text-xl">{option.icon}</span>
                        <span className="font-medium">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button
                    onClick={() => setShowWithdraw(false)}
                    className="py-3 bg-muted text-foreground rounded-lg font-semibold hover:bg-muted/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleWithdraw}
                    disabled={loading || !amount}
                    className="py-3 bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
                  >
                    {loading ? 'Processing...' : 'Withdraw'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transaction History */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-bold text-foreground">Transaction History</h3>
          </div>
          <div className="divide-y divide-border max-h-96 overflow-y-auto">
            {transactions.length === 0 ? (
              <div className="px-6 py-8 text-center text-muted-foreground">
                No transactions yet
              </div>
            ) : (
              transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'deposit'
                          ? 'bg-green-500/20'
                          : 'bg-red-500/20'
                      }`}
                    >
                      <span className="text-lg">
                        {transaction.type === 'deposit' ? '↓' : '↑'}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {transaction.type === 'deposit' ? 'Added Money' : 'Withdrawal'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.method} •{' '}
                        {new Date(transaction.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-bold text-lg ${
                        transaction.type === 'deposit'
                          ? 'text-green-500'
                          : 'text-red-500'
                      }`}
                    >
                      {transaction.type === 'deposit' ? '+' : '-'}₹
                      {transaction.amount.toFixed(2)}
                    </p>
                    <p className={`text-xs font-medium ${getStatusColor(transaction.status)}`}>
                      {transaction.status.charAt(0).toUpperCase() +
                        transaction.status.slice(1)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Security Note */}
        <div className="bg-muted/50 border border-border rounded-lg p-4 mt-6 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground mb-2">Your transactions are secure</p>
          <p>All transactions are encrypted and processed through secure payment gateways.</p>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-around h-20">
          <Link
            href="/dashboard"
            className="flex flex-col items-center justify-center flex-1 h-full gap-1 hover:text-primary transition-colors text-muted-foreground"
          >
            <span className="text-2xl">🏠</span>
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link
            href="/games/color-prediction"
            className="flex flex-col items-center justify-center flex-1 h-full gap-1 hover:text-primary transition-colors text-muted-foreground"
          >
            <span className="text-2xl">🎮</span>
            <span className="text-xs font-medium">Games</span>
          </Link>
          <div className="flex flex-col items-center justify-center flex-1 h-full gap-1 text-primary">
            <span className="text-2xl">💰</span>
            <span className="text-xs font-medium">Wallet</span>
          </div>
          <Link
            href="/history"
            className="flex flex-col items-center justify-center flex-1 h-full gap-1 hover:text-primary transition-colors text-muted-foreground"
          >
            <span className="text-2xl">📋</span>
            <span className="text-xs font-medium">History</span>
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center justify-center flex-1 h-full gap-1 hover:text-primary transition-colors text-muted-foreground"
          >
            <span className="text-2xl">👤</span>
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

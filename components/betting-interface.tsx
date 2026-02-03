'use client';

import React, { useState } from 'react';

interface BettingInterfaceProps {
  selectedColor: string | null;
  onSelectColor: (color: string) => void;
  onPlaceBet?: (color: string, amount: number) => void;
}

const COLORS = [
  { name: 'red', label: 'Red', bgClass: 'bg-red-500', borderClass: 'border-red-500', glowClass: 'shadow-red-500' },
  { name: 'green', label: 'Green', bgClass: 'bg-green-500', borderClass: 'border-green-500', glowClass: 'shadow-green-500' },
  { name: 'violet', label: 'Violet', bgClass: 'bg-violet-500', borderClass: 'border-violet-500', glowClass: 'shadow-violet-500' },
];

const BET_CHIPS = [10, 50, 100, 500];

export default function BettingInterface({ selectedColor, onSelectColor, onPlaceBet }: BettingInterfaceProps) {
  const [betAmount, setBetAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [tempColor, setTempColor] = useState<string | null>(null);

  const handleColorSelect = (color: string) => {
    onSelectColor(color);
  };

  const handleBetClick = (amount: number) => {
    if (!selectedColor) {
      return;
    }
    setBetAmount(amount);
    setCustomAmount('');
    setTempColor(selectedColor);
    setShowConfirmation(true);
  };

  const handleCustomBet = () => {
    if (!selectedColor) {
      return;
    }
    const amount = parseInt(customAmount) || 0;
    if (amount > 0) {
      setBetAmount(amount);
      setTempColor(selectedColor);
      setShowConfirmation(true);
    }
  };

  return (
    <div className="px-4 pb-6 space-y-8">
      {/* Color Selection */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Select Color</h2>
        <div className="grid grid-cols-3 gap-3">
          {COLORS.map(color => (
            <button
              key={color.name}
              onClick={() => handleColorSelect(color.name)}
              className={`relative py-6 rounded-xl transition-all duration-200 transform ${
                selectedColor === color.name
                  ? `${color.bgClass} ${color.borderClass} border-2 scale-105 shadow-lg ${color.glowClass}/50`
                  : `bg-muted border-2 border-border hover:border-muted-foreground`
              }`}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">
                  {color.name === 'red' && '🔴'}
                  {color.name === 'green' && '🟢'}
                  {color.name === 'violet' && '🟣'}
                </div>
                <p className="text-xs font-semibold text-foreground capitalize">{color.label}</p>
                <p className="text-xs text-muted-foreground mt-1">2.00x</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bet Amount Selection */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Bet Amount</h2>
        
        <div className="grid grid-cols-4 gap-2 mb-3">
          {BET_CHIPS.map(chip => (
            <button
              key={chip}
              onClick={() => handleBetClick(chip)}
              className={`py-3 rounded-lg font-semibold transition-all ${
                betAmount === chip && !customAmount
                  ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/50 scale-105'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              ₹{chip}
            </button>
          ))}
        </div>

        {/* Custom Amount Input */}
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Custom amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setBetAmount(null);
            }}
            className="flex-1 bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
          />
          <button
            onClick={handleCustomBet}
            className="px-4 py-3 bg-violet-500 hover:bg-violet-600 text-white font-semibold rounded-lg transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && tempColor && betAmount && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end z-50">
          <div className="w-full bg-card border-t border-border rounded-t-2xl p-6 space-y-4 animate-in slide-in-from-bottom">
            <div className="space-y-2 mb-6">
              <p className="text-sm text-muted-foreground">Your Bet</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold capitalize">{tempColor}</p>
                  <p className="text-sm text-muted-foreground">Amount</p>
                </div>
                <p className="text-3xl font-bold text-violet-400">₹{betAmount}</p>
              </div>
            </div>

            <div className="bg-muted rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Bet Amount</span>
                <span>₹{betAmount}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold">
                <span>Potential Win</span>
                <span className="text-green-400">₹{betAmount * 2}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setShowConfirmation(false);
                  setBetAmount(null);
                  setCustomAmount('');
                  setTempColor(null);
                }}
                className="py-3 bg-muted text-foreground rounded-lg font-semibold hover:bg-muted/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (onPlaceBet && tempColor && betAmount) {
                    onPlaceBet(tempColor, betAmount);
                  }
                  setShowConfirmation(false);
                  setBetAmount(null);
                  setCustomAmount('');
                  setTempColor(null);
                }}
                className="py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
              >
                Confirm Bet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

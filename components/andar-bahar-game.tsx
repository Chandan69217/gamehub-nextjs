'use client';

import { useState, useEffect } from 'react';

interface AndarBaharGameProps {
  onClose: () => void;
}

interface Card {
  suit: string;
  rank: string;
}

type GameState = 'betting' | 'dealing' | 'result';

const SUITS = ['♠', '♥', '♦', '♣'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function getRandomCard(): Card {
  return {
    suit: SUITS[Math.floor(Math.random() * SUITS.length)],
    rank: RANKS[Math.floor(Math.random() * RANKS.length)],
  };
}

export default function AndarBaharGame({ onClose }: AndarBaharGameProps) {
  const [gameState, setGameState] = useState<GameState>('betting');
  const [selectedSide, setSelectedSide] = useState<'andar' | 'bahar' | null>(null);
  const [betAmount, setBetAmount] = useState<number | null>(null);
  const [jokerCard, setJokerCard] = useState<Card | null>(null);
  const [andarCards, setAndarCards] = useState<Card[]>([]);
  const [baharCards, setBaharCards] = useState<Card[]>([]);
  const [winnerSide, setWinnerSide] = useState<'andar' | 'bahar' | null>(null);
  const [balance, setBalance] = useState(5000);
  const [message, setMessage] = useState('');
  const [winAmount, setWinAmount] = useState(0);

  const handlePlaceBet = (side: 'andar' | 'bahar', amount: number) => {
    if (amount > balance) {
      setMessage('Insufficient balance');
      return;
    }

    setSelectedSide(side);
    setBetAmount(amount);
    setGameState('dealing');
    setMessage('Dealing cards...');

      // Simulate card dealing
    setTimeout(() => {
      const joker = getRandomCard();
      setJokerCard(joker);

      const andar: Card[] = [];
      const bahar: Card[] = [];

      // Deal cards alternately between Andar and Bahar
      let currentSide: 'andar' | 'bahar' = 'bahar';
      let cardCount = 0;
      let winner: 'andar' | 'bahar' = 'andar';

      while (true) {
        const card = getRandomCard();

        if (currentSide === 'andar') {
          andar.push(card);
        } else {
          bahar.push(card);
        }

        cardCount++;

        // Check if this is the matching card to the joker
        if (
          card.rank === joker.rank &&
          (cardCount > 5 || Math.random() > 0.7)
        ) {
          winner = currentSide;
          setWinnerSide(winner);
          setAndarCards(andar);
          setBaharCards(bahar);
          break;
        }

        // Alternate sides
        currentSide = currentSide === 'andar' ? 'bahar' : 'andar';

        if (cardCount > 20) break; // Safety limit
      }

      setTimeout(() => {
        setGameState('result');

        const isWin = winner === side;
        if (isWin) {
          const win = amount * 2;
          setWinAmount(win);
          setBalance((prev) => prev + amount);
          setMessage(`You won! ₹${win}`);
        } else {
          setBalance((prev) => prev - amount);
          setMessage('You lost this round');
        }
      }, 1500);
    }, 2000);
  };

  const handlePlayAgain = () => {
    setGameState('betting');
    setSelectedSide(null);
    setBetAmount(null);
    setJokerCard(null);
    setAndarCards([]);
    setBaharCards([]);
    setWinnerSide(null);
    setMessage('');
    setWinAmount(0);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-green-900/30 to-background z-50 overflow-y-auto">
      <div className="max-w-2xl mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 mt-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Andar Bahar</h1>
            <p className="text-muted-foreground">Classic Card Game</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-muted hover:bg-muted/80 rounded-lg text-foreground transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Balance */}
        <div className="mb-6 p-4 bg-card border border-border rounded-lg">
          <p className="text-sm text-muted-foreground">Balance</p>
          <p className="text-2xl font-bold text-foreground">₹{balance}</p>
        </div>

        {/* Game Board */}
        {gameState === 'betting' && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-8">
              <p className="text-center text-muted-foreground mb-6">
                Predict which side the matching card will appear
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {/* Andar Side */}
                <button
                  onClick={() =>
                    selectedSide === 'andar'
                      ? setSelectedSide(null)
                      : setSelectedSide('andar')
                  }
                  className={`p-6 rounded-xl transition-all ${
                    selectedSide === 'andar'
                      ? 'bg-green-500/20 border-2 border-green-500'
                      : 'bg-muted hover:bg-muted/80 border-2 border-border'
                  }`}
                >
                  <p className="text-3xl mb-2">🎯</p>
                  <p className="text-xl font-bold text-foreground">ANDAR</p>
                  <p className="text-sm text-muted-foreground mt-1">Left Side</p>
                </button>

                {/* Bahar Side */}
                <button
                  onClick={() =>
                    selectedSide === 'bahar'
                      ? setSelectedSide(null)
                      : setSelectedSide('bahar')
                  }
                  className={`p-6 rounded-xl transition-all ${
                    selectedSide === 'bahar'
                      ? 'bg-green-500/20 border-2 border-green-500'
                      : 'bg-muted hover:bg-muted/80 border-2 border-border'
                  }`}
                >
                  <p className="text-3xl mb-2">🎲</p>
                  <p className="text-xl font-bold text-foreground">BAHAR</p>
                  <p className="text-sm text-muted-foreground mt-1">Right Side</p>
                </button>
              </div>

              {/* Bet Amount Selection */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-3">Bet Amount</p>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {[100, 500, 1000, 5000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setBetAmount(amount)}
                      className={`py-2 rounded-lg font-semibold transition-all ${
                        betAmount === amount
                          ? 'bg-green-500 text-white'
                          : 'bg-muted hover:bg-muted/80 text-foreground'
                      }`}
                    >
                      ₹{amount / 1000}K
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <input
                  type="number"
                  placeholder="Custom amount"
                  onChange={(e) => setBetAmount(parseInt(e.target.value) || null)}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Place Bet Button */}
              <button
                onClick={() =>
                  selectedSide && betAmount && handlePlaceBet(selectedSide, betAmount)
                }
                disabled={!selectedSide || !betAmount}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Place Bet ₹{betAmount || 0}
              </button>
            </div>
          </div>
        )}

        {/* Game Playing */}
        {gameState === 'dealing' && (
          <div className="bg-card border border-border rounded-2xl p-8 space-y-8">
            <div className="flex items-center justify-center gap-8">
              {/* Joker Card */}
              <div className="relative">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">JOKER</p>
                  {jokerCard && (
                    <div className="w-24 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-3xl animate-bounce shadow-lg">
                      {jokerCard.suit}
                    </div>
                  )}
                </div>
              </div>

              <div className="text-2xl text-muted-foreground">🔄</div>

              {/* Dealing Animation */}
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">Dealing cards...</p>
                <div className="flex gap-4">
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground text-center">ANDAR</p>
                    <div className="w-20 h-28 bg-muted rounded-lg flex items-center justify-center animate-pulse">
                      <span className="text-3xl">🎴</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground text-center">BAHAR</p>
                    <div className="w-20 h-28 bg-muted rounded-lg flex items-center justify-center animate-pulse">
                      <span className="text-3xl">🎴</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-muted-foreground">{message}</p>
          </div>
        )}

        {/* Result Screen */}
        {gameState === 'result' && (
          <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
            {/* Winner Announcement */}
            <div
              className={`text-center p-8 rounded-xl ${
                winnerSide === selectedSide
                  ? 'bg-green-500/20 border border-green-500'
                  : 'bg-red-500/20 border border-red-500'
              }`}
            >
              {winnerSide === selectedSide ? (
                <>
                  <p className="text-5xl mb-2">🎉</p>
                  <p className="text-xl font-bold text-green-400">You Won!</p>
                  <p className="text-3xl font-bold text-green-400 mt-2">
                    +₹{winAmount}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-5xl mb-2">😔</p>
                  <p className="text-xl font-bold text-red-400">You Lost</p>
                  <p className="text-3xl font-bold text-red-400 mt-2">
                    -₹{betAmount}
                  </p>
                </>
              )}
            </div>

            {/* Result Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">Joker Card</p>
                <p className="text-3xl font-bold">{jokerCard?.suit}</p>
              </div>
              <div className="bg-muted rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">Winning Side</p>
                <p className="text-3xl font-bold">{winnerSide?.toUpperCase()}</p>
              </div>
            </div>

            {/* New Balance */}
            <div className="p-4 bg-muted border border-border rounded-lg">
              <p className="text-sm text-muted-foreground">New Balance</p>
              <p className="text-2xl font-bold text-foreground">₹{balance}</p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onClose}
                className="py-3 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Back to Dashboard
              </button>
              <button
                onClick={handlePlayAgain}
                className="py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-lg font-semibold transition-all"
              >
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme-toggle';

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const games = [
    {
      id: 'color-prediction',
      name: 'Color Prediction',
      description: 'Predict the color and win big',
      longDescription: 'A fast-paced game where you predict which color will be selected. Easy to learn, thrilling to play!',
      icon: '/color-prediction-icon.jpg',
      features: ['30-second rounds', 'Odds up to 2x', 'Real-time results'],
      bgGradient: 'from-red-500/30 via-green-500/20 to-violet-500/30',
      color: 'violet',
      minBet: '₹10',
      maxBet: '₹10,000',
    },
    {
      id: 'andar-bahar',
      name: 'Andar Bahar',
      description: 'Classic Indian card game',
      longDescription: 'Choose Andar or Bahar and try to match the middle joker card. A traditional game of chance and strategy.',
      icon: '/andar-bahar-icon.jpg',
      features: ['Live card dealing', '1:1 Odds', 'Quick rounds'],
      bgGradient: 'from-green-500/30 to-green-600/30',
      color: 'green',
      minBet: '₹10',
      maxBet: '₹10,000',
    },
    {
      id: 'teen-patti',
      name: 'Teen Patti',
      description: 'Indian poker variant',
      longDescription: 'Play the popular Indian card game. Mix luck and strategy to beat the dealer.',
      icon: '/andar-bahar-icon.jpg',
      features: ['3-card hand', 'Variable odds', 'Multiplayer ready'],
      bgGradient: 'from-blue-500/30 to-cyan-500/30',
      color: 'blue',
      minBet: '₹20',
      maxBet: '₹5,000',
    },
    {
      id: 'lucky-wheel',
      name: 'Lucky Wheel',
      description: 'Spin and win prizes',
      longDescription: 'Spin the wheel and see where it lands. Simple, fun, and full of surprises!',
      icon: '/color-prediction-icon.jpg',
      features: ['Multiple prizes', 'Instant results', 'No skill required'],
      bgGradient: 'from-yellow-500/30 to-orange-500/30',
      color: 'yellow',
      minBet: '₹5',
      maxBet: '₹1,000',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="text-2xl font-bold text-primary">
                ← Games
              </Link>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3">Select Your Game</h1>
          <p className="text-lg text-muted-foreground">Choose from our collection of exciting games and start playing</p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {games.map((game) => (
            <div
              key={game.id}
              onClick={() => setSelectedGame(game.id)}
              className={`group bg-card border-2 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
                selectedGame === game.id
                  ? 'border-primary shadow-lg shadow-primary/20'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {/* Game Image */}
              <div className={`relative h-40 bg-gradient-to-br ${game.bgGradient} flex items-center justify-center overflow-hidden`}>
                <Image
                  src={game.icon || "/placeholder.svg"}
                  alt={game.name}
                  width={120}
                  height={120}
                  className="object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Game Info */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{game.name}</h3>
                  <p className="text-sm text-muted-foreground">{game.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Min Bet:</span>
                    <span className="text-green-400 font-semibold">{game.minBet}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Max Bet:</span>
                    <span className="text-green-400 font-semibold">{game.maxBet}</span>
                  </div>
                </div>

                <div className="flex gap-1">
                  {game.features.map((feature, idx) => (
                    <span key={idx} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>

                {selectedGame === game.id && (
                  <div className="pt-3 border-t border-border">
                    <Link
                      href={`/games/${game.id}`}
                      className="block w-full py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-center hover:bg-primary/80 transition-colors"
                    >
                      Play Now
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Game Details Panel */}
        {selectedGame && (
          <div className="bg-card border border-border rounded-2xl p-8 mb-8">
            {(() => {
              const game = games.find(g => g.id === selectedGame);
              return (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-2">{game?.name}</h2>
                    <p className="text-lg text-muted-foreground">{game?.longDescription}</p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Minimum Bet</p>
                      <p className="text-2xl font-bold text-green-400">{game?.minBet}</p>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Maximum Bet</p>
                      <p className="text-2xl font-bold text-green-400">{game?.maxBet}</p>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Game Type</p>
                      <p className="text-2xl font-bold text-primary">{game?.features.length} Features</p>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Difficulty</p>
                      <p className="text-2xl font-bold text-violet-400">Easy</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-4">Game Features</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {game?.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <span className="text-2xl">✓</span>
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    <Link
                      href={`/games/${game?.id}`}
                      className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg font-bold text-center hover:bg-primary/80 transition-colors"
                    >
                      Play Now
                    </Link>
                    <button
                      onClick={() => setSelectedGame(null)}
                      className="flex-1 py-3 bg-muted text-foreground rounded-lg font-bold hover:bg-muted/80 transition-colors"
                    >
                      Choose Another
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-around">
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">Home</span>
            Home
          </Link>
          <div className="flex flex-col items-center gap-1 text-primary font-semibold text-xs">
            <span className="text-2xl">Games</span>
            Games
          </div>
          <Link
            href="/wallet"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">Wallet</span>
            Wallet
          </Link>
          <Link
            href="/history"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">History</span>
            History
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">Profile</span>
            Profile
          </Link>
        </div>
      </nav>
    </div>
  );
}

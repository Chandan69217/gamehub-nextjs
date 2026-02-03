import React from 'react';

interface ResultDisplayProps {
  result: string | null;
  selectedColor: string | null;
  periodId: number;
}

export default function ResultDisplay({ result, selectedColor, periodId }: ResultDisplayProps) {
  const isWin = result === selectedColor;

  const getColorDisplay = (color: string | null) => {
    switch (color) {
      case 'red':
        return { emoji: '🔴', label: 'Red', class: 'text-red-400' };
      case 'green':
        return { emoji: '🟢', label: 'Green', class: 'text-green-400' };
      case 'violet':
        return { emoji: '🟣', label: 'Violet', class: 'text-violet-400' };
      default:
        return { emoji: '❓', label: 'Unknown', class: 'text-gray-400' };
    }
  };

  const resultDisplay = getColorDisplay(result);
  const selectedDisplay = getColorDisplay(selectedColor);

  return (
    <div className="px-4 py-8 space-y-6">
      {/* Result Reveal */}
      <div className="text-center space-y-4">
        <p className="text-sm text-muted-foreground">Period #{periodId} Result</p>
        <div className={`text-8xl animate-bounce ${isWin ? 'animate-pulse' : ''}`}>
          {resultDisplay.emoji}
        </div>
        <p className={`text-3xl font-bold ${resultDisplay.class}`}>{resultDisplay.label}</p>
      </div>

      {/* Win/Loss Banner */}
      <div className={`rounded-xl p-6 text-center space-y-2 ${
        isWin 
          ? 'bg-green-500/20 border border-green-500/30' 
          : 'bg-red-500/20 border border-red-500/30'
      }`}>
        <p className={`text-2xl font-bold ${isWin ? 'text-green-400' : 'text-red-400'}`}>
          {isWin ? 'You Won!' : 'You Lost'}
        </p>
        <p className="text-sm text-muted-foreground">
          You selected {selectedDisplay.label}
        </p>
      </div>

      {/* Comparison */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-muted rounded-lg p-4 text-center space-y-2">
          <p className="text-xs text-muted-foreground">Your Selection</p>
          <p className="text-3xl">{selectedDisplay.emoji}</p>
          <p className="text-sm font-semibold">{selectedDisplay.label}</p>
        </div>
        <div className="bg-muted rounded-lg p-4 text-center space-y-2">
          <p className="text-xs text-muted-foreground">Result</p>
          <p className="text-3xl">{resultDisplay.emoji}</p>
          <p className="text-sm font-semibold">{resultDisplay.label}</p>
        </div>
      </div>

      {/* Next Round Info */}
      <div className="text-center text-xs text-muted-foreground animate-pulse">
        <p>Next round starting...</p>
      </div>
    </div>
  );
}

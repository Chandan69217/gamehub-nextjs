import React from 'react';

interface BetHistoryBet {
  id: string;
  periodId: number;
  selectedColor: string;
  amount: number;
  result: string | null;
  isWin: boolean | null;
  timestamp: Date;
}

interface BetHistoryProps {
  bets: BetHistoryBet[];
}

export default function BetHistory({ bets }: BetHistoryProps) {
  const getColorEmoji = (color: string) => {
    switch (color) {
      case 'red':
        return '🔴';
      case 'green':
        return '🟢';
      case 'violet':
        return '🟣';
      default:
        return '❓';
    }
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  };

  if (bets.length === 0) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-lg text-muted-foreground">No bets yet</p>
        <p className="text-sm text-muted-foreground mt-2">Your betting history will appear here</p>
      </div>
    );
  }

  return (
    <div className="px-4 space-y-3 pb-24">
      {bets.map(bet => (
        <div
          key={bet.id}
          className={`rounded-lg p-4 border transition-colors ${
            bet.isWin
              ? 'bg-green-500/10 border-green-500/20 hover:bg-green-500/15'
              : 'bg-red-500/10 border-red-500/20 hover:bg-red-500/15'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getColorEmoji(bet.selectedColor)}</span>
              <div>
                <p className="text-sm font-semibold capitalize">{bet.selectedColor}</p>
                <p className="text-xs text-muted-foreground">Period #{bet.periodId}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${bet.isWin ? 'text-green-400' : 'text-red-400'}`}>
                {bet.isWin ? '+' : '-'}₹{bet.amount}
              </p>
              <p className="text-xs text-muted-foreground">{formatTime(bet.timestamp)}</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex gap-2">
              <span className="text-muted-foreground">Selected:</span>
              <span>{getColorEmoji(bet.selectedColor)} {bet.selectedColor}</span>
            </div>
            <div className="flex gap-2">
              <span className="text-muted-foreground">Result:</span>
              <span>{getColorEmoji(bet.result || '')} {bet.result}</span>
            </div>
          </div>

          {bet.isWin && (
            <div className="mt-2 pt-2 border-t border-green-500/20">
              <p className="text-xs text-green-400 font-semibold">
                ✓ Won ₹{bet.amount * 2}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

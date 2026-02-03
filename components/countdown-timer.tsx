import React from 'react';

interface CountdownTimerProps {
  timeRemaining: number;
  pulsing: boolean;
}

export default function CountdownTimer({ timeRemaining, pulsing }: CountdownTimerProps) {
  return (
    <div className="px-4 py-8">
      <div className={`relative w-full max-w-xs mx-auto ${pulsing ? 'animate-pulse' : ''}`}>
        <div className={`w-full aspect-square rounded-full flex items-center justify-center transition-all ${
          pulsing 
            ? 'bg-red-500/20 border-2 border-red-500 shadow-lg shadow-red-500/50' 
            : 'bg-violet-500/10 border-2 border-violet-500 shadow-lg shadow-violet-500/30'
        }`}>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Time Remaining</p>
            <p className={`text-6xl font-bold tabular-nums ${pulsing ? 'text-red-400' : 'text-violet-400'}`}>
              {timeRemaining}
            </p>
            <p className="text-xs text-muted-foreground mt-2">seconds</p>
          </div>
        </div>
      </div>
    </div>
  );
}

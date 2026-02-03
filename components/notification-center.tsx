import React from 'react';

interface NotificationCenterProps {
  type: 'success' | 'error' | 'info';
  message: string;
}

export default function NotificationCenter({ type, message }: NotificationCenterProps) {
  const getStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500/20 border-green-500/30 text-green-400';
      case 'error':
        return 'bg-red-500/20 border-red-500/30 text-red-400';
      case 'info':
        return 'bg-violet-500/20 border-violet-500/30 text-violet-400';
      default:
        return 'bg-muted border-border text-foreground';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'info':
        return 'ℹ';
      default:
        return '●';
    }
  };

  return (
    <div className="fixed top-20 left-4 right-4 z-40 animate-in fade-in slide-in-from-top">
      <div className={`rounded-lg border px-4 py-3 flex items-center gap-3 ${getStyles()}`}>
        <span className="text-lg font-bold">{getIcon()}</span>
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
}

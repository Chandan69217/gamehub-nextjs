'use client';

import React from 'react';

interface BottomNavigationProps {
  currentPage: 'home' | 'history' | 'wallet';
  onPageChange: (page: 'home' | 'history' | 'wallet') => void;
}

export default function BottomNavigation({ currentPage, onPageChange }: BottomNavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🎯' },
    { id: 'history', label: 'History', icon: '📋' },
    { id: 'wallet', label: 'Wallet', icon: '💰' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm">
      <div className="flex items-center justify-around h-20">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id as 'home' | 'history' | 'wallet')}
            className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
              currentPage === item.id
                ? 'text-violet-500'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

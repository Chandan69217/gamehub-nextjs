'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

interface HeaderProps {
  balance: number;
  periodId: number;
}

export default function Header({ balance, periodId }: HeaderProps) {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-opacity-95">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-primary">
            <Image
              src="/logo.jpg"
              alt="GameHub Logo"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-semibold">GameHub</p>
            <p className="text-lg font-bold text-primary">₹{balance}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-muted-foreground">Period</p>
            <p className="text-lg font-bold text-primary">#{periodId}</p>
          </div>
          
          <ThemeToggle />
          
          <Link href="/profile" className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-muted/80 transition-colors border border-border">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

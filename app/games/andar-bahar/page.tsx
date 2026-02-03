'use client';

import Link from 'next/link';
import { useState } from 'react';
import AndarBaharGame from '@/components/andar-bahar-game';

export default function AndarBaharPage() {
  const [showGame, setShowGame] = useState(true);

  if (!showGame) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Link
          href="/games"
          className="px-6 py-3 bg-violet-500 hover:bg-violet-600 text-white font-semibold rounded-lg transition-colors"
        >
          Back to Games
        </Link>
      </div>
    );
  }

  return <AndarBaharGame onClose={() => setShowGame(false)} />;
}

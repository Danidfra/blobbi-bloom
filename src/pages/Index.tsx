import { useSeoMeta } from '@unhead/react';
import { GameProvider } from '@/contexts/GameContext';
import { GameScreen } from '@/components/game';

const Index = () => {
  useSeoMeta({
    title: 'Blobbi Bloom - A Relaxing Match-3 Puzzle Game',
    description: 'Match colorful Blobbis in this calming puzzle game. Complete levels, earn stars, and compete on leaderboards with Nostr integration.',
  });

  return (
    <GameProvider>
      <GameScreen />
    </GameProvider>
  );
};

export default Index;

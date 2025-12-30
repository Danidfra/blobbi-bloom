import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { GoalDisplay } from './GoalDisplay';
import { cn } from '@/lib/utils';
import { Sparkles, Target } from 'lucide-react';

interface GameHUDProps {
  className?: string;
}

export function GameHUD({ className }: GameHUDProps) {
  const { gameState, theme, currentLevel } = useGame();

  if (!gameState || !currentLevel) {
    return null;
  }

  const { score, movesRemaining, goals } = gameState;

  return (
    <div className={cn('w-full max-w-md mx-auto', className)}>
      {/* Top stats bar */}
      <div 
        className="flex items-center justify-between px-4 py-3 rounded-2xl mb-3"
        style={{
          background: theme.cardBackground,
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        }}
      >
        {/* Score */}
        <motion.div 
          className="flex items-center gap-2"
          key={score}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.2 }}
        >
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ 
              background: `linear-gradient(135deg, ${theme.accentColor}40, ${theme.accentColor}20)`,
            }}
          >
            <Sparkles className="w-5 h-5" style={{ color: theme.accentColor }} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium">Score</span>
            <span className="text-lg font-bold text-gray-800">{score.toLocaleString()}</span>
          </div>
        </motion.div>

        {/* Level indicator */}
        <div className="flex flex-col items-center">
          <span className="text-xs text-gray-500 font-medium">Level</span>
          <span 
            className="text-xl font-bold"
            style={{ color: theme.accentColor }}
          >
            {currentLevel.id}
          </span>
        </div>

        {/* Moves remaining */}
        <motion.div 
          className="flex items-center gap-2"
          key={movesRemaining}
          initial={{ scale: 1 }}
          animate={movesRemaining <= 5 ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col items-end">
            <span className="text-xs text-gray-500 font-medium">Moves</span>
            <span 
              className={cn(
                'text-lg font-bold',
                movesRemaining <= 3 ? 'text-red-500' : 
                movesRemaining <= 5 ? 'text-orange-500' : 'text-gray-800'
              )}
            >
              {movesRemaining}
            </span>
          </div>
          <div 
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center',
              movesRemaining <= 3 ? 'bg-red-100' : 
              movesRemaining <= 5 ? 'bg-orange-100' : 'bg-blue-100'
            )}
          >
            <Target 
              className={cn(
                'w-5 h-5',
                movesRemaining <= 3 ? 'text-red-500' : 
                movesRemaining <= 5 ? 'text-orange-500' : 'text-blue-500'
              )} 
            />
          </div>
        </motion.div>
      </div>

      {/* Goals */}
      <GoalDisplay goals={goals} theme={theme} />
    </div>
  );
}

export default GameHUD;

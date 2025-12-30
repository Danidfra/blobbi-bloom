import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { getTotalLevels } from '@/game/levels';
import { Button } from '@/components/ui/button';
import { Star, Lock, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LevelSelectProps {
  onSelectLevel: (levelId: number) => void;
  onDailyChallenge: () => void;
}

export function LevelSelect({ onSelectLevel, onDailyChallenge }: LevelSelectProps) {
  const { progress, theme } = useGame();
  const totalLevels = getTotalLevels();

  const getLevelStars = (levelId: number): number => {
    return progress.levelResults[levelId]?.stars || 0;
  };

  const isLevelUnlocked = (levelId: number): boolean => {
    return levelId <= progress.currentLevel;
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      {/* Daily Challenge Card */}
      <motion.div
        className="relative overflow-hidden rounded-3xl p-6"
        style={{
          background: `linear-gradient(135deg, ${theme.accentColor}20, ${theme.accentColor}40)`,
          boxShadow: `0 8px 32px ${theme.accentColor}20`,
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Daily Challenge</h3>
              <p className="text-sm text-gray-600">New puzzle every day!</p>
            </div>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: theme.accentColor }}
            >
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
          <Button
            onClick={onDailyChallenge}
            className="w-full h-11 rounded-xl font-semibold"
            style={{
              background: `linear-gradient(135deg, ${theme.accentColor}, ${theme.accentColor}dd)`,
            }}
          >
            Play Today's Challenge
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Decorative blobbis */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 opacity-20">
          <svg viewBox="0 0 100 100">
            <ellipse cx="50" cy="50" rx="45" ry="42" fill={theme.accentColor} />
          </svg>
        </div>
      </motion.div>

      {/* Campaign Levels */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-2">Campaign</h3>
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: totalLevels }, (_, i) => i + 1).map((levelId, index) => {
            const stars = getLevelStars(levelId);
            const unlocked = isLevelUnlocked(levelId);

            return (
              <motion.button
                key={levelId}
                onClick={() => unlocked && onSelectLevel(levelId)}
                disabled={!unlocked}
                className={cn(
                  'relative aspect-square rounded-2xl flex flex-col items-center justify-center',
                  'transition-all duration-200',
                  unlocked
                    ? 'hover:scale-105 active:scale-95 cursor-pointer'
                    : 'cursor-not-allowed opacity-60'
                )}
                style={{
                  background: unlocked ? theme.cardBackground : 'rgba(0,0,0,0.05)',
                  boxShadow: unlocked ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
              >
                {unlocked ? (
                  <>
                    <span
                      className="text-xl font-bold"
                      style={{ color: stars > 0 ? theme.accentColor : '#6B7280' }}
                    >
                      {levelId}
                    </span>
                    <div className="flex gap-0.5 mt-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={cn(
                            'w-3 h-3',
                            s <= stars
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <Lock className="w-5 h-5 text-gray-400" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Stats Summary */}
      <motion.div
        className="p-4 rounded-2xl"
        style={{ background: theme.cardBackground }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold" style={{ color: theme.accentColor }}>
              {progress.currentLevel - 1}
            </p>
            <p className="text-xs text-gray-500">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-500">
              {Object.values(progress.levelResults).reduce((sum, r) => sum + (r.stars || 0), 0)}
            </p>
            <p className="text-xs text-gray-500">Stars</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-amber-500">
              {progress.coins}
            </p>
            <p className="text-xs text-gray-500">Coins</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default LevelSelect;

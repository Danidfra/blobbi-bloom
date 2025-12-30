import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { calculateStars } from '@/game/engine';
import { getTotalLevels } from '@/game/levels';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Star, ChevronRight, RotateCcw, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LevelCompleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNextLevel: () => void;
  onRetry: () => void;
  onHome: () => void;
}

export function LevelCompleteModal({
  isOpen,
  onNextLevel,
  onRetry,
  onHome
}: LevelCompleteModalProps) {
  const { gameState, currentLevel, theme } = useGame();

  if (!gameState || !currentLevel) return null;

  const stars = calculateStars(gameState.score, currentLevel.starThresholds);
  const isLastLevel = currentLevel.id >= getTotalLevels();

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-sm p-0 overflow-hidden rounded-3xl border-0"
        style={{ background: theme.backgroundGradient || theme.backgroundColor }}
      >
        <div className="p-6 text-center">
          {/* Celebration header */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
          >
            <h2
              className="text-3xl font-bold mb-2"
              style={{ color: theme.accentColor }}
            >
              Level Complete!
            </h2>
          </motion.div>

          {/* Stars */}
          <div className="flex justify-center gap-2 my-6">
            {[1, 2, 3].map((starNum) => (
              <motion.div
                key={starNum}
                initial={{ scale: 0, rotate: -180 }}
                animate={{
                  scale: starNum <= stars ? 1 : 0.6,
                  rotate: 0,
                  opacity: starNum <= stars ? 1 : 0.3
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  delay: 0.2 + starNum * 0.15
                }}
              >
                <Star
                  className={cn(
                    'w-12 h-12',
                    starNum <= stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  )}
                />
              </motion.div>
            ))}
          </div>

          {/* Score */}
          <motion.div
            className="mb-6 p-4 rounded-2xl"
            style={{ background: theme.cardBackground }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm text-gray-500 mb-1">Final Score</p>
            <p
              className="text-4xl font-bold"
              style={{ color: theme.accentColor }}
            >
              {gameState.score.toLocaleString()}
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {!isLastLevel && (
              <Button
                onClick={onNextLevel}
                className="w-full h-12 rounded-2xl text-lg font-semibold"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentColor}, ${theme.accentColor}dd)`,
                }}
              >
                Next Level
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onRetry}
                className="flex-1 h-11 rounded-xl"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retry
              </Button>
              <Button
                variant="outline"
                onClick={onHome}
                className="flex-1 h-11 rounded-xl"
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function LevelFailedModal({
  isOpen,
  onRetry,
  onHome
}: Omit<LevelCompleteModalProps, 'onNextLevel' | 'onClose'>) {
  const { gameState, currentLevel, theme } = useGame();

  if (!gameState || !currentLevel) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-sm p-0 overflow-hidden rounded-3xl border-0"
        style={{ background: theme.backgroundGradient || theme.backgroundColor }}
      >
        <div className="p-6 text-center">
          {/* Header */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
          >
            {/* Sad blobbi */}
            <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ backgroundColor: theme.tileColors.blue }}
            >
              <svg viewBox="0 0 100 100" className="w-16 h-16">
                <ellipse cx="35" cy="45" rx="8" ry="10" fill="#2D3748" />
                <ellipse cx="65" cy="45" rx="8" ry="10" fill="#2D3748" />
                <circle cx="32" cy="42" r="3" fill="white" />
                <circle cx="62" cy="42" r="3" fill="white" />
                {/* Sad mouth */}
                <path
                  d="M 35 72 Q 50 60 65 72"
                  stroke="#2D3748"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              Out of Moves!
            </h2>
            <p className="text-gray-500">
              Don't give up! Try again!
            </p>
          </motion.div>

          {/* Score */}
          <motion.div
            className="my-6 p-4 rounded-2xl"
            style={{ background: theme.cardBackground }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm text-gray-500 mb-1">Score</p>
            <p className="text-3xl font-bold text-gray-700">
              {gameState.score.toLocaleString()}
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button
              onClick={onRetry}
              className="w-full h-12 rounded-2xl text-lg font-semibold"
              style={{
                background: `linear-gradient(135deg, ${theme.accentColor}, ${theme.accentColor}dd)`,
              }}
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Try Again
            </Button>

            <Button
              variant="outline"
              onClick={onHome}
              className="w-full h-11 rounded-xl"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default LevelCompleteModal;

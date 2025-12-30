import { motion } from 'framer-motion';
import { Goal, Theme } from '@/game/types';
import { getTileColor } from '@/game/themes';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface GoalDisplayProps {
  goals: Goal[];
  theme: Theme;
  className?: string;
}

export function GoalDisplay({ goals, theme, className }: GoalDisplayProps) {
  return (
    <div className={cn('flex flex-wrap justify-center gap-3', className)}>
      {goals.map((goal, index) => {
        const color = getTileColor(theme, goal.color);
        const progress = Math.min(goal.current / goal.target, 1);
        const isComplete = goal.current >= goal.target;

        return (
          <motion.div
            key={`${goal.color}-${index}`}
            className={cn(
              'relative flex items-center gap-2 px-3 py-2 rounded-xl',
              'backdrop-blur-sm transition-all duration-300',
              isComplete ? 'bg-green-100/80' : 'bg-white/60'
            )}
            style={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Tile icon */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center relative"
              style={{
                backgroundColor: color,
                boxShadow: `0 2px 6px ${color}50`,
              }}
            >
              {/* Mini blobbi face */}
              <svg viewBox="0 0 100 100" className="w-6 h-6">
                <ellipse cx="35" cy="45" rx="8" ry="10" fill="#2D3748" />
                <ellipse cx="65" cy="45" rx="8" ry="10" fill="#2D3748" />
                <circle cx="32" cy="42" r="3" fill="white" />
                <circle cx="62" cy="42" r="3" fill="white" />
                <path
                  d="M 35 65 Q 50 78 65 65"
                  stroke="#2D3748"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              {/* Completion checkmark */}
              {isComplete && (
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  <Check className="w-3 h-3 text-white" />
                </motion.div>
              )}
            </div>

            {/* Progress */}
            <div className="flex flex-col items-start min-w-[50px]">
              <span className="text-xs text-gray-500 font-medium">
                {goal.current}/{goal.target}
              </span>
              
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mt-0.5">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: isComplete ? '#22c55e' : color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default GoalDisplay;

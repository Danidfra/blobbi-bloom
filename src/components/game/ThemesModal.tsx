import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useGame } from '@/hooks/useGame';
import { getAllThemes, getTileColor } from '@/game/themes';
import { TileColor } from '@/game/types';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThemesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const previewColors: TileColor[] = ['pink', 'blue', 'green', 'yellow', 'purple'];

export function ThemesModal({ isOpen, onClose }: ThemesModalProps) {
  const { theme: currentTheme, setTheme } = useGame();
  const themes = getAllThemes();

  const handleSelectTheme = (themeId: string) => {
    setTheme(themeId);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-md rounded-3xl border-0 p-0 overflow-hidden max-h-[80vh]"
        style={{ background: currentTheme.backgroundGradient || currentTheme.backgroundColor }}
      >
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-center">Themes</DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4 space-y-4 overflow-y-auto max-h-[60vh]">
          {themes.map((theme, index) => {
            const isSelected = theme.id === currentTheme.id;

            return (
              <motion.button
                key={theme.id}
                onClick={() => handleSelectTheme(theme.id)}
                className={cn(
                  'w-full p-4 rounded-2xl text-left transition-all',
                  'hover:scale-[1.02] active:scale-[0.98]',
                  isSelected && 'ring-2 ring-offset-2'
                )}
                style={{
                  background: theme.cardBackground,
                  // @ts-expect-error ringColor is a valid CSS custom property
                  '--tw-ring-color': theme.accentColor,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">{theme.name}</h3>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      <Check className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </div>

                {/* Color preview */}
                <div className="flex gap-2">
                  {previewColors.map((color) => (
                    <div
                      key={color}
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: getTileColor(theme, color),
                        boxShadow: `0 2px 6px ${getTileColor(theme, color)}40`,
                      }}
                    >
                      {/* Mini blobbi face */}
                      <svg viewBox="0 0 100 100" className="w-7 h-7">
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
                    </div>
                  ))}
                </div>

                {/* Background preview */}
                <div
                  className="mt-3 h-8 rounded-lg"
                  style={{
                    background: theme.backgroundGradient || theme.backgroundColor,
                    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)',
                  }}
                />
              </motion.button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ThemesModal;

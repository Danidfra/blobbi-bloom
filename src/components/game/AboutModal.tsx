import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useGame } from '@/hooks/useGame';
import { Heart, Zap, Globe, Calendar, Sparkles } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  const { theme } = useGame();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-md rounded-3xl border-0 p-0 overflow-hidden max-h-[85vh]"
        style={{ background: theme.backgroundGradient || theme.backgroundColor }}
      >
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-center">
            About Blobbi Bloom
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4 space-y-6 overflow-y-auto">
          {/* Logo / Mascot */}
          <motion.div 
            className="flex justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div 
              className="w-24 h-24 rounded-3xl flex items-center justify-center"
              style={{ 
                backgroundColor: theme.accentColor,
                boxShadow: `0 8px 24px ${theme.accentColor}40`,
              }}
            >
              <svg viewBox="0 0 100 100" className="w-20 h-20">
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
                <ellipse cx="22" cy="55" rx="5" ry="3" fill="rgba(255,150,150,0.6)" />
                <ellipse cx="78" cy="55" rx="5" ry="3" fill="rgba(255,150,150,0.6)" />
              </svg>
            </div>
          </motion.div>

          {/* Description */}
          <div 
            className="p-4 rounded-2xl text-center"
            style={{ background: theme.cardBackground }}
          >
            <p className="text-gray-700 leading-relaxed">
              <strong>Blobbi Bloom</strong> is a relaxing match-3 puzzle game 
              designed for short, calming play sessions. Match colorful Blobbis 
              to complete goals and bloom your way through beautiful levels!
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-700 text-center">Features</h3>
            
            <div 
              className="flex items-start gap-3 p-3 rounded-xl"
              style={{ background: theme.cardBackground }}
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${theme.accentColor}20` }}
              >
                <Sparkles className="w-5 h-5" style={{ color: theme.accentColor }} />
              </div>
              <div>
                <p className="font-medium text-gray-800">Campaign Mode</p>
                <p className="text-sm text-gray-500">
                  Progress through levels with unique goals and board layouts
                </p>
              </div>
            </div>

            <div 
              className="flex items-start gap-3 p-3 rounded-xl"
              style={{ background: theme.cardBackground }}
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${theme.accentColor}20` }}
              >
                <Calendar className="w-5 h-5" style={{ color: theme.accentColor }} />
              </div>
              <div>
                <p className="font-medium text-gray-800">Daily Challenge</p>
                <p className="text-sm text-gray-500">
                  A new puzzle every day with global leaderboards
                </p>
              </div>
            </div>

            <div 
              className="flex items-start gap-3 p-3 rounded-xl"
              style={{ background: theme.cardBackground }}
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${theme.accentColor}20` }}
              >
                <Globe className="w-5 h-5" style={{ color: theme.accentColor }} />
              </div>
              <div>
                <p className="font-medium text-gray-800">Nostr Integration</p>
                <p className="text-sm text-gray-500">
                  Coming soon: Save progress and compete on decentralized leaderboards
                </p>
              </div>
            </div>
          </div>

          {/* Credits */}
          <div 
            className="p-4 rounded-2xl text-center"
            style={{ background: theme.cardBackground }}
          >
            <p className="text-sm text-gray-500 mb-2">Made with</p>
            <div className="flex items-center justify-center gap-2">
              <Heart className="w-5 h-5 text-red-400 fill-red-400" />
              <span className="text-gray-700">and</span>
              <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Part of the Blobbi Universe
            </p>
          </div>

          {/* Version */}
          <p className="text-center text-xs text-gray-400">
            Version 1.0.0 • Phase 1 (Offline)
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default AboutModal;

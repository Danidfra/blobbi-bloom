import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useGame } from '@/hooks/useGame';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useLoginActions } from '@/hooks/useLoginActions';
import { Gamepad2, Shield, Zap, User } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayAsGuest: () => void;
}

export function LoginModal({ isOpen, onClose, onPlayAsGuest }: LoginModalProps) {
  const { theme } = useGame();
  const { user } = useCurrentUser();
  const login = useLoginActions();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtensionLogin = async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (!('nostr' in window)) {
        throw new Error('Nostr extension not found. Please install a NIP-07 extension like nos2x or Alby.');
      }
      await login.extension();
      onClose();
    } catch (e) {
      const error = e as Error;
      setError(error.message || 'Failed to connect with extension');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayAsGuest = () => {
    onPlayAsGuest();
    onClose();
  };

  // If already logged in, don't show modal
  if (user) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-sm rounded-3xl border-0 p-0 overflow-hidden"
        style={{ background: theme.backgroundGradient || theme.backgroundColor }}
      >
        <DialogHeader className="p-6 pb-2 text-center">
          {/* Game Logo */}
          <motion.div 
            className="flex justify-center mb-4"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div 
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{ 
                backgroundColor: theme.accentColor,
                boxShadow: `0 8px 24px ${theme.accentColor}40`,
              }}
            >
              <Gamepad2 className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          <DialogTitle className="text-2xl font-bold">
            Welcome to Blobbi Bloom!
          </DialogTitle>
          <DialogDescription className="text-gray-500">
            A relaxing match-3 puzzle game
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 pt-2 space-y-4">
          {/* Benefits of connecting */}
          <div 
            className="p-4 rounded-2xl space-y-3"
            style={{ background: theme.cardBackground }}
          >
            <p className="text-sm font-medium text-gray-700 text-center mb-3">
              Connect with Nostr to:
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                <Zap className="w-4 h-4 text-purple-500" />
              </div>
              <span className="text-sm text-gray-600">Save progress across devices</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <Shield className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-sm text-gray-600">Compete on global leaderboards</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                <User className="w-4 h-4 text-green-500" />
              </div>
              <span className="text-sm text-gray-600">Own your gaming identity</span>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <motion.div
              className="p-3 rounded-xl bg-red-50 text-red-600 text-sm text-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.div>
          )}

          {/* Connect button */}
          <Button
            onClick={handleExtensionLogin}
            disabled={isLoading}
            className="w-full h-12 rounded-2xl text-base font-semibold"
            style={{ 
              background: `linear-gradient(135deg, ${theme.accentColor}, ${theme.accentColor}dd)`,
            }}
          >
            <Shield className="w-5 h-5 mr-2" />
            {isLoading ? 'Connecting...' : 'Connect with Nostr'}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 text-gray-400" style={{ backgroundColor: theme.backgroundColor }}>
                or
              </span>
            </div>
          </div>

          {/* Guest button */}
          <Button
            variant="outline"
            onClick={handlePlayAsGuest}
            className="w-full h-11 rounded-xl border-2"
          >
            <Gamepad2 className="w-4 h-4 mr-2" />
            Play as Guest
          </Button>

          <p className="text-xs text-center text-gray-400">
            Guest progress is saved locally on this device only
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default LoginModal;

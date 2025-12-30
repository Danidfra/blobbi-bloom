import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { GameBoard } from './GameBoard';
import { GameHUD } from './GameHUD';
import { LevelSelect } from './LevelSelect';
import { LevelCompleteModal, LevelFailedModal } from './LevelCompleteModal';
import { SettingsModal } from './SettingsModal';
import { ThemesModal } from './ThemesModal';
import { LeaderboardModal } from './LeaderboardModal';
import { AboutModal } from './AboutModal';
import { LoginModal } from './LoginModal';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Settings,
  Palette,
  Trophy,
  HelpCircle,
  ArrowLeft,
  User,
  LogOut
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLoginActions } from '@/hooks/useLoginActions';

type GameView = 'menu' | 'playing' | 'level-select';

export function GameScreen() {
  const { gameState, theme, startLevel, resetLevel } = useGame();
  const { user, metadata } = useCurrentUser();
  const loginActions = useLoginActions();

  const [view, setView] = useState<GameView>('menu');
  const [showSettings, setShowSettings] = useState(false);
  const [showThemes, setShowThemes] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [hasSeenLogin, setHasSeenLogin] = useState(false);

  // Show login modal on first visit (if not logged in)
  useEffect(() => {
    if (!user && !hasSeenLogin) {
      const timer = setTimeout(() => {
        setShowLogin(true);
        setHasSeenLogin(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [user, hasSeenLogin]);

  const handleSelectLevel = useCallback((levelId: number) => {
    startLevel(levelId);
    setView('playing');
  }, [startLevel]);

  const handleDailyChallenge = useCallback(() => {
    // For daily challenge, we'd need to inject the level
    // For now, just start level 1 as placeholder
    startLevel(1);
    setView('playing');
  }, [startLevel]);

  const handleBackToMenu = useCallback(() => {
    setView('menu');
  }, []);

  const handleNextLevel = useCallback(() => {
    if (gameState) {
      startLevel(gameState.currentLevel + 1);
    }
  }, [gameState, startLevel]);

  const handleRetry = useCallback(() => {
    resetLevel();
  }, [resetLevel]);

  const handlePlayAsGuest = useCallback(() => {
    setHasSeenLogin(true);
  }, []);

  const handleLogout = useCallback(() => {
    loginActions.logout();
  }, [loginActions]);

  return (
    <div
      className="min-h-screen min-h-[100dvh] flex flex-col"
      style={{
        background: theme.backgroundGradient || theme.backgroundColor,
      }}
    >
      {/* Header */}
      <header className="flex items-center justify-between p-4 safe-area-top">
        <div className="flex items-center gap-2">
          {view === 'playing' && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBackToMenu}
              className="rounded-xl"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          )}

          {view === 'menu' && (
            <motion.h1
              className="text-2xl font-bold"
              style={{ color: theme.accentColor }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Blobbi Bloom
            </motion.h1>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Menu buttons */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(true)}
            className="rounded-xl w-10 h-10"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowThemes(true)}
            className="rounded-xl w-10 h-10"
          >
            <Palette className="w-5 h-5 text-gray-600" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowLeaderboard(true)}
            className="rounded-xl w-10 h-10"
          >
            <Trophy className="w-5 h-5 text-gray-600" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowAbout(true)}
            className="rounded-xl w-10 h-10"
          >
            <HelpCircle className="w-5 h-5 text-gray-600" />
          </Button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl w-10 h-10"
              >
                {user ? (
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={metadata?.picture} />
                    <AvatarFallback
                      className="text-white text-xs"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      {(metadata?.name || 'U').slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <User className="w-5 h-5 text-gray-600" />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl">
              {user ? (
                <>
                  <div className="px-3 py-2">
                    <p className="font-medium text-sm truncate">
                      {metadata?.name || 'Nostr User'}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {user.pubkey.slice(0, 8)}...{user.pubkey.slice(-4)}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                    <LogOut className="w-4 h-4 mr-2" />
                    Disconnect
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem onClick={() => setShowLogin(true)}>
                  <User className="w-4 h-4 mr-2" />
                  Connect with Nostr
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 pb-8 safe-area-bottom">
        <AnimatePresence mode="wait">
          {view === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full"
            >
              <LevelSelect
                onSelectLevel={handleSelectLevel}
                onDailyChallenge={handleDailyChallenge}
              />
            </motion.div>
          )}

          {view === 'playing' && gameState && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-4"
            >
              <GameHUD />
              <GameBoard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />

      <ThemesModal
        isOpen={showThemes}
        onClose={() => setShowThemes(false)}
      />

      <LeaderboardModal
        isOpen={showLeaderboard}
        onClose={() => setShowLeaderboard(false)}
      />

      <AboutModal
        isOpen={showAbout}
        onClose={() => setShowAbout(false)}
      />

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onPlayAsGuest={handlePlayAsGuest}
      />

      {/* Level complete/failed modals */}
      {gameState?.levelComplete && (
        <LevelCompleteModal
          isOpen={true}
          onClose={() => {}}
          onNextLevel={handleNextLevel}
          onRetry={handleRetry}
          onHome={handleBackToMenu}
        />
      )}

      {gameState?.levelFailed && (
        <LevelFailedModal
          isOpen={true}
          onRetry={handleRetry}
          onHome={handleBackToMenu}
        />
      )}
    </div>
  );
}

export default GameScreen;

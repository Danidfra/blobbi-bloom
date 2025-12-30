import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { useGame } from '@/hooks/useGame';
import { resetProgress } from '@/game/storage';
import { Volume2, VolumeX, Music, Vibrate, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { theme, progress } = useGame();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [volume, setVolume] = useState([70]);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleResetProgress = () => {
    resetProgress();
    setShowResetConfirm(false);
    onClose();
    // Reload page to reset state
    window.location.reload();
  };

  const totalStars = Object.values(progress.levelResults).reduce(
    (sum, r) => sum + (r.stars || 0),
    0
  );

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent
          className="max-w-sm rounded-3xl border-0 p-0 overflow-hidden"
          style={{ background: theme.backgroundGradient || theme.backgroundColor }}
        >
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-2xl font-bold text-center">Settings</DialogTitle>
          </DialogHeader>

          <div className="p-6 space-y-6">
            {/* Sound Settings */}
            <div
              className="p-4 rounded-2xl space-y-4"
              style={{ background: theme.cardBackground }}
            >
              <h3 className="font-semibold text-gray-700 mb-3">Audio</h3>

              {/* Sound Effects */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {soundEnabled ? (
                    <Volume2 className="w-5 h-5 text-gray-600" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-gray-400" />
                  )}
                  <span className="text-gray-700">Sound Effects</span>
                </div>
                <Switch
                  checked={soundEnabled}
                  onCheckedChange={setSoundEnabled}
                />
              </div>

              {/* Music */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Music className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Music</span>
                </div>
                <Switch
                  checked={musicEnabled}
                  onCheckedChange={setMusicEnabled}
                />
              </div>

              {/* Volume Slider */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Volume</span>
                  <span className="text-sm text-gray-500">{volume[0]}%</span>
                </div>
                <Slider
                  value={volume}
                  onValueChange={setVolume}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            {/* Haptics */}
            <div
              className="p-4 rounded-2xl"
              style={{ background: theme.cardBackground }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Vibrate className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Vibration</span>
                </div>
                <Switch
                  checked={vibrationEnabled}
                  onCheckedChange={setVibrationEnabled}
                />
              </div>
            </div>

            {/* Stats */}
            <div
              className="p-4 rounded-2xl"
              style={{ background: theme.cardBackground }}
            >
              <h3 className="font-semibold text-gray-700 mb-3">Progress</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold" style={{ color: theme.accentColor }}>
                    {progress.currentLevel - 1}
                  </p>
                  <p className="text-xs text-gray-500">Levels</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-500">
                    {totalStars}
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
            </div>

            {/* Reset Progress */}
            <Button
              variant="outline"
              onClick={() => setShowResetConfirm(true)}
              className="w-full h-11 rounded-xl border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Reset Progress
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reset Confirmation */}
      <AlertDialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Reset Progress?</AlertDialogTitle>
            <AlertDialogDescription>
              This will delete all your progress, including completed levels, stars, and coins. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleResetProgress}
              className="rounded-xl bg-red-500 hover:bg-red-600"
            >
              Reset
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default SettingsModal;

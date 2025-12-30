import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGame } from '@/hooks/useGame';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Dummy leaderboard data
const dummyDailyLeaderboard = [
  { rank: 1, name: 'CryptoKitty', pubkey: 'npub1abc...', score: 12450, avatar: '' },
  { rank: 2, name: 'BlobiMaster', pubkey: 'npub1def...', score: 11200, avatar: '' },
  { rank: 3, name: 'NostrNinja', pubkey: 'npub1ghi...', score: 10800, avatar: '' },
  { rank: 4, name: 'SatoshiFan', pubkey: 'npub1jkl...', score: 9500, avatar: '' },
  { rank: 5, name: 'LightningLad', pubkey: 'npub1mno...', score: 8900, avatar: '' },
  { rank: 6, name: 'BitcoinBabe', pubkey: 'npub1pqr...', score: 8200, avatar: '' },
  { rank: 7, name: 'ZapZealot', pubkey: 'npub1stu...', score: 7800, avatar: '' },
  { rank: 8, name: 'RelayRider', pubkey: 'npub1vwx...', score: 7100, avatar: '' },
];

const dummyCampaignLeaderboard = [
  { rank: 1, name: 'ProGamer', pubkey: 'npub1xyz...', stars: 30, score: 45000, avatar: '' },
  { rank: 2, name: 'BlobiKing', pubkey: 'npub1abc...', stars: 28, score: 42000, avatar: '' },
  { rank: 3, name: 'MatchMaven', pubkey: 'npub1def...', stars: 27, score: 40500, avatar: '' },
  { rank: 4, name: 'PuzzlePro', pubkey: 'npub1ghi...', stars: 25, score: 38000, avatar: '' },
  { rank: 5, name: 'TileTitan', pubkey: 'npub1jkl...', stars: 24, score: 36000, avatar: '' },
  { rank: 6, name: 'ComboChamp', pubkey: 'npub1mno...', stars: 22, score: 33000, avatar: '' },
  { rank: 7, name: 'CascadeKid', pubkey: 'npub1pqr...', stars: 20, score: 30000, avatar: '' },
  { rank: 8, name: 'SwapStar', pubkey: 'npub1stu...', stars: 18, score: 27000, avatar: '' },
];

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Trophy className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return <span className="w-5 h-5 text-center text-gray-500 font-semibold">{rank}</span>;
  }
}

function getRankBackground(rank: number) {
  switch (rank) {
    case 1:
      return 'bg-gradient-to-r from-yellow-50 to-yellow-100/50';
    case 2:
      return 'bg-gradient-to-r from-gray-50 to-gray-100/50';
    case 3:
      return 'bg-gradient-to-r from-amber-50 to-amber-100/50';
    default:
      return 'bg-white/60';
  }
}

export function LeaderboardModal({ isOpen, onClose }: LeaderboardModalProps) {
  const { theme } = useGame();
  const [activeTab, setActiveTab] = useState('daily');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-md rounded-3xl border-0 p-0 overflow-hidden max-h-[85vh]"
        style={{ background: theme.backgroundGradient || theme.backgroundColor }}
      >
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-center flex items-center justify-center gap-2">
            <Trophy className="w-6 h-6" style={{ color: theme.accentColor }} />
            Leaderboard
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 mb-4 rounded-xl bg-white/50">
              <TabsTrigger value="daily" className="rounded-lg">Daily Challenge</TabsTrigger>
              <TabsTrigger value="campaign" className="rounded-lg">Campaign</TabsTrigger>
            </TabsList>

            <TabsContent value="daily" className="space-y-2 max-h-[50vh] overflow-y-auto">
              <p className="text-center text-sm text-gray-500 mb-4">
                Today's top players
              </p>
              {dummyDailyLeaderboard.map((entry, index) => (
                <motion.div
                  key={entry.pubkey}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-xl',
                    getRankBackground(entry.rank)
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="w-8 flex justify-center">
                    {getRankIcon(entry.rank)}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={entry.avatar} />
                    <AvatarFallback 
                      className="text-white font-semibold"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      {entry.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">{entry.name}</p>
                    <p className="text-xs text-gray-500 truncate">{entry.pubkey}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold" style={{ color: theme.accentColor }}>
                      {entry.score.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">points</p>
                  </div>
                </motion.div>
              ))}
              
              <p className="text-center text-xs text-gray-400 pt-4">
                Leaderboard updates with Nostr integration coming soon!
              </p>
            </TabsContent>

            <TabsContent value="campaign" className="space-y-2 max-h-[50vh] overflow-y-auto">
              <p className="text-center text-sm text-gray-500 mb-4">
                All-time campaign progress
              </p>
              {dummyCampaignLeaderboard.map((entry, index) => (
                <motion.div
                  key={entry.pubkey}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-xl',
                    getRankBackground(entry.rank)
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="w-8 flex justify-center">
                    {getRankIcon(entry.rank)}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={entry.avatar} />
                    <AvatarFallback 
                      className="text-white font-semibold"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      {entry.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">{entry.name}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-500">{entry.stars} stars</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold" style={{ color: theme.accentColor }}>
                      {entry.score.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">total</p>
                  </div>
                </motion.div>
              ))}
              
              <p className="text-center text-xs text-gray-400 pt-4">
                Leaderboard updates with Nostr integration coming soon!
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default LeaderboardModal;

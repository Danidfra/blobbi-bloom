import { memo } from 'react';
import { motion } from 'framer-motion';
import { Tile as TileType, Theme } from '@/game/types';
import { getTileColor } from '@/game/themes';
import { cn } from '@/lib/utils';

interface TileProps {
  tile: TileType;
  theme: Theme;
  isSelected: boolean;
  onClick: () => void;
  size: number;
  isInvalidSwap?: boolean;
}

// Blobbi face SVG patterns
const BlossomFace = memo(function BlossomFace({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Main blob body */}
      <ellipse
        cx="50"
        cy="52"
        rx="42"
        ry="40"
        fill={color}
        filter="url(#softShadow)"
      />
      {/* Highlight */}
      <ellipse
        cx="35"
        cy="35"
        rx="12"
        ry="8"
        fill="rgba(255,255,255,0.4)"
        transform="rotate(-20 35 35)"
      />
      {/* Eyes */}
      <ellipse cx="35" cy="48" rx="6" ry="7" fill="#2D3748" />
      <ellipse cx="65" cy="48" rx="6" ry="7" fill="#2D3748" />
      {/* Eye highlights */}
      <circle cx="33" cy="45" r="2.5" fill="white" />
      <circle cx="63" cy="45" r="2.5" fill="white" />
      {/* Cute smile */}
      <path
        d="M 38 62 Q 50 72 62 62"
        stroke="#2D3748"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Rosy cheeks */}
      <ellipse cx="25" cy="58" rx="6" ry="4" fill="rgba(255,150,150,0.5)" />
      <ellipse cx="75" cy="58" rx="6" ry="4" fill="rgba(255,150,150,0.5)" />
      {/* SVG filter for soft shadow */}
      <defs>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
        </filter>
      </defs>
    </svg>
  );
});

export const Tile = memo(function Tile({ tile, theme, isSelected, onClick, size, isInvalidSwap }: TileProps) {
  const color = getTileColor(theme, tile.color);

  return (
    <motion.button
      className={cn(
        'relative rounded-2xl cursor-pointer transition-all duration-150',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'active:scale-95',
        isSelected && 'ring-4 ring-white ring-opacity-80 scale-105 z-10',
        isInvalidSwap && 'animate-pulse'
      )}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        boxShadow: isSelected
          ? `0 0 20px ${color}, 0 4px 12px rgba(0,0,0,0.2)`
          : isInvalidSwap
          ? `0 0 15px rgba(239, 68, 68, 0.5), 0 4px 12px rgba(0,0,0,0.2)`
          : `0 4px 8px rgba(0,0,0,0.1), inset 0 -4px 0 rgba(0,0,0,0.1)`,
      }}
      onClick={onClick}
      initial={tile.isNew ? { scale: 0, opacity: 0 } : false}
      animate={{
        scale: isSelected ? 1.05 : (isInvalidSwap ? 0.95 : 1),
        opacity: 1,
        y: tile.isFalling ? 0 : 0,
        ...(isInvalidSwap && {
          rotate: [0, -5, 5, -5, 5, 0],
        })
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
        ...(isInvalidSwap && {
          rotate: { duration: 0.4, ease: 'easeInOut' }
        })
      }}
      whileHover={{ scale: isInvalidSwap ? 1 : 1.08 }}
      whileTap={{ scale: isInvalidSwap ? 0.9 : 0.95 }}
    >
      <BlossomFace color={color} />
    </motion.button>
  );
});

export default Tile;

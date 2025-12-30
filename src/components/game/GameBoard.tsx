import { useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { Tile } from './Tile';
import { BOARD_SIZE } from '@/game/constants';
import { cn } from '@/lib/utils';

interface GameBoardProps {
  className?: string;
}

export function GameBoard({ className }: GameBoardProps) {
  const { gameState, currentLevel, theme, selectTile, canSelectTile, invalidSwapAnimation } = useGame();

  // Calculate tile size based on viewport
  const tileSize = useMemo(() => {
    // Responsive tile sizing
    const viewportMin = Math.min(window.innerWidth, window.innerHeight);
    const maxBoardSize = Math.min(viewportMin - 32, 450); // Max 450px, with padding
    const gap = 4;
    const totalGaps = (BOARD_SIZE - 1) * gap;
    return Math.floor((maxBoardSize - totalGaps) / BOARD_SIZE);
  }, []);

  const handleTileClick = useCallback((row: number, col: number) => {
    if (canSelectTile({ row, col })) {
      selectTile({ row, col });
    }
  }, [canSelectTile, selectTile]);

  if (!gameState || !currentLevel) {
    return null;
  }

  const { board, selectedTile, isAnimating } = gameState;
  const boardWidth = tileSize * BOARD_SIZE + 4 * (BOARD_SIZE - 1);

  return (
    <div
      className={cn(
        'relative p-3 rounded-3xl',
        className
      )}
      style={{
        background: theme.cardBackground,
        backdropFilter: 'blur(12px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)',
      }}
    >
      <div
        className="grid gap-1 relative"
        style={{
          gridTemplateColumns: `repeat(${BOARD_SIZE}, ${tileSize}px)`,
          gridTemplateRows: `repeat(${BOARD_SIZE}, ${tileSize}px)`,
          width: boardWidth,
        }}
      >
        <AnimatePresence mode="popLayout">
          {board.map((row, rowIndex) =>
            row.map((tile, colIndex) => {
              // Check if this cell is active (not a hole)
              const isActiveCell = currentLevel.boardMask[rowIndex][colIndex];

              if (!isActiveCell) {
                // Render empty space for holes
                return (
                  <div
                    key={`hole-${rowIndex}-${colIndex}`}
                    className="rounded-2xl"
                    style={{
                      width: tileSize,
                      height: tileSize,
                      background: 'rgba(0,0,0,0.05)',
                    }}
                  />
                );
              }

              if (!tile) {
                // Empty cell (shouldn't happen with proper game logic)
                return (
                  <div
                    key={`empty-${rowIndex}-${colIndex}`}
                    style={{
                      width: tileSize,
                      height: tileSize,
                    }}
                  />
                );
              }

              const isSelected = selectedTile?.row === rowIndex && selectedTile?.col === colIndex;

              // Check if this tile is part of an invalid swap animation
              const isInvalidSwapFrom = invalidSwapAnimation?.from.row === rowIndex && invalidSwapAnimation?.from.col === colIndex;
              const isInvalidSwapTo = invalidSwapAnimation?.to.row === rowIndex && invalidSwapAnimation?.to.col === colIndex;
              const isInvalidSwap = !!(invalidSwapAnimation && (isInvalidSwapFrom || isInvalidSwapTo));

              return (
                <motion.div
                  key={tile.id}
                  layout
                  layoutId={tile.id}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                    // Use different transition for invalid swap animation
                    ...(isInvalidSwap && {
                      type: 'tween',
                      duration: 0.4,
                      ease: 'easeInOut'
                    })
                  }}
                >
                  <Tile
                    tile={tile}
                    theme={theme}
                    isSelected={isSelected}
                    onClick={() => handleTileClick(rowIndex, colIndex)}
                    size={tileSize}
                    isInvalidSwap={isInvalidSwap}
                  />
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Animating overlay */}
      {isAnimating && (
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{ background: 'rgba(255,255,255,0.1)' }}
        />
      )}
    </div>
  );
}

export default GameBoard;

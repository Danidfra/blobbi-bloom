import { describe, it, expect } from 'vitest';
import {
  isValidSwap,
  swapTiles,
  createTile,
  initializeBoard
} from './engine';
import { getLevel } from './levels';
import { SeededRandom } from './random';

describe('match-3 engine', () => {
  describe('isValidSwap', () => {
    it('should not mutate the original board when checking validity', () => {
      // Create a simple test board
      const board = [
        [createTile('pink', 0, 0), createTile('blue', 0, 1), createTile('green', 0, 2)],
        [createTile('blue', 1, 0), createTile('pink', 1, 1), createTile('blue', 1, 2)],
        [createTile('green', 2, 0), createTile('green', 2, 1), createTile('pink', 2, 2)],
      ];

      // Store original tile positions
      const originalPositions = board.map(row =>
        row.map(tile => tile ? { row: tile.row, col: tile.col } : null)
      );

      // Test an invalid swap (should return false and not mutate)
      const isValid = isValidSwap(board, { row: 0, col: 0 }, { row: 0, col: 1 });
      expect(isValid).toBe(false);

      // Check that no tiles were mutated
      board.forEach((row, rowIndex) => {
        row.forEach((tile, colIndex) => {
          if (tile) {
            const original = originalPositions[rowIndex][colIndex];
            expect(tile.row).toBe(original!.row);
            expect(tile.col).toBe(original!.col);
          }
        });
      });

      // Test a valid swap (should return true but still not mutate)
      const validBoard = [
        [createTile('pink', 0, 0), createTile('pink', 0, 1), createTile('pink', 0, 2)],
        [createTile('blue', 1, 0), createTile('blue', 1, 1), createTile('blue', 1, 2)],
        [createTile('green', 2, 0), createTile('green', 2, 1), createTile('green', 2, 2)],
      ];

      const originalValidPositions = validBoard.map(row =>
        row.map(tile => tile ? { row: tile.row, col: tile.col } : null)
      );

      const isValidValid = isValidSwap(validBoard, { row: 0, col: 1 }, { row: 0, col: 2 });
      expect(isValidValid).toBe(true);

      // Check that no tiles were mutated even for valid swap test
      validBoard.forEach((row, rowIndex) => {
        row.forEach((tile, colIndex) => {
          if (tile) {
            const original = originalValidPositions[rowIndex][colIndex];
            expect(tile.row).toBe(original!.row);
            expect(tile.col).toBe(original!.col);
          }
        });
      });
    });

    it('should correctly handle edge cases', () => {
      // Create a simple board
      const board = [
        [createTile('pink', 0, 0), createTile('blue', 0, 1)],
        [createTile('blue', 1, 0), createTile('green', 1, 1)],
      ];

      // Swapping non-adjacent tiles should be invalid
      expect(isValidSwap(board, { row: 0, col: 0 }, { row: 1, col: 1 })).toBe(false);

      // Swapping with out of bounds should be invalid
      expect(isValidSwap(board, { row: 0, col: 0 }, { row: 10, col: 10 })).toBe(false);

      // Swapping with null positions should be invalid
      expect(isValidSwap(board, { row: -1, col: 0 }, { row: 0, col: 0 })).toBe(false);
    });

  });

  describe('swapTiles', () => {
    it('should correctly swap tiles and update their positions', () => {
      const tile1 = createTile('pink', 0, 0);
      const tile2 = createTile('blue', 1, 1);

      const board = [
        [tile1, null],
        [null, tile2]
      ];

      const newBoard = swapTiles(board, { row: 0, col: 0 }, { row: 1, col: 1 });

      // Check that positions were updated (this is expected for actual swaps)
      expect(tile1.row).toBe(1);
      expect(tile1.col).toBe(1);
      expect(tile2.row).toBe(0);
      expect(tile2.col).toBe(0);

      // Check board structure
      expect(newBoard[0][0]).toBe(tile2);
      expect(newBoard[1][1]).toBe(tile1);
    });

  });

  describe('integration with real level', () => {
    it('should work correctly with real level initialization', () => {
      const level = getLevel(1);
      if (!level) throw new Error('Level 1 not found');

      const rng = new SeededRandom(level.seed);
      const board = initializeBoard(level, rng);

      // Store original positions
      const originalPositions = board.map(row =>
        row.map(tile => tile ? { row: tile.row, col: tile.col } : null)
      );

      // Test multiple isValidSwap calls - should not mutate anything
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if (board[row][col]) {
            // Test right swap
            if (col < 7 && board[row][col + 1]) {
              isValidSwap(board, { row, col }, { row, col: col + 1 });
            }
            // Test bottom swap
            if (row < 7 && board[row + 1] && board[row + 1][col]) {
              isValidSwap(board, { row, col }, { row: row + 1, col });
            }
          }
        }
      }

      // Verify no mutations occurred
      board.forEach((row, rowIndex) => {
        row.forEach((tile, colIndex) => {
          if (tile) {
            const original = originalPositions[rowIndex][colIndex];
            expect(tile.row).toBe(original!.row);
            expect(tile.col).toBe(original!.col);
          }
        });
      });
    });
  });
});
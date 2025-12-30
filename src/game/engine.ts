// Core game engine for Blobbi Bloom match-3 logic

import {
  Tile,
  TileColor,
  Position,
  Match,
  GameState,
  LevelDefinition,
  Goal
} from './types';
import {
  BOARD_SIZE,
  MIN_MATCH_LENGTH,
  SCORE_PER_TILE,
  COMBO_BONUS_MULTIPLIER,
  MATCH_4_BONUS,
  MATCH_5_BONUS
} from './constants';
import { SeededRandom } from './random';

let tileIdCounter = 0;

function generateTileId(): string {
  return `tile-${++tileIdCounter}`;
}

// Create a new tile
export function createTile(color: TileColor, row: number, col: number, isNew = false): Tile {
  return {
    id: generateTileId(),
    color,
    row,
    col,
    isMatched: false,
    isNew,
    isFalling: false,
  };
}

// Initialize board with no matches
export function initializeBoard(
  level: LevelDefinition,
  rng: SeededRandom
): (Tile | null)[][] {
  const board: (Tile | null)[][] = [];

  // Create empty board based on mask
  for (let row = 0; row < BOARD_SIZE; row++) {
    board[row] = [];
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (level.boardMask[row][col]) {
        board[row][col] = null; // Will be filled
      } else {
        board[row][col] = null; // Hole - stays null
      }
    }
  }

  // Fill board ensuring no initial matches
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (level.boardMask[row][col]) {
        const validColors = getValidColorsForPosition(board, row, col, level.spawnColors);
        const color = rng.nextElement(validColors);
        board[row][col] = createTile(color, row, col);
      }
    }
  }

  return board;
}

// Get colors that won't create a match at position
function getValidColorsForPosition(
  board: (Tile | null)[][],
  row: number,
  col: number,
  availableColors: TileColor[]
): TileColor[] {
  const invalidColors = new Set<TileColor>();

  // Check horizontal (left)
  if (col >= 2) {
    const left1 = board[row][col - 1];
    const left2 = board[row][col - 2];
    if (left1 && left2 && left1.color === left2.color) {
      invalidColors.add(left1.color);
    }
  }

  // Check vertical (up)
  if (row >= 2) {
    const up1 = board[row - 1]?.[col];
    const up2 = board[row - 2]?.[col];
    if (up1 && up2 && up1.color === up2.color) {
      invalidColors.add(up1.color);
    }
  }

  const validColors = availableColors.filter(c => !invalidColors.has(c));

  // If all colors would create a match, just return all (shouldn't happen with 5+ colors)
  return validColors.length > 0 ? validColors : availableColors;
}

// Check if two positions are adjacent
export function areAdjacent(pos1: Position, pos2: Position): boolean {
  const rowDiff = Math.abs(pos1.row - pos2.row);
  const colDiff = Math.abs(pos1.col - pos2.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

// Create a copy of a tile with updated position (pure function)
function copyTileWithNewPosition(tile: Tile, row: number, col: number): Tile {
  return {
    ...tile,
    row,
    col,
  };
}

// Swap two tiles on the board (mutates tile objects for real game state changes)
export function swapTiles(
  board: (Tile | null)[][],
  pos1: Position,
  pos2: Position
): (Tile | null)[][] {
  const newBoard = board.map(row => [...row]);

  const tile1 = newBoard[pos1.row][pos1.col];
  const tile2 = newBoard[pos2.row][pos2.col];

  if (tile1) {
    tile1.row = pos2.row;
    tile1.col = pos2.col;
  }
  if (tile2) {
    tile2.row = pos1.row;
    tile2.col = pos1.col;
  }

  newBoard[pos1.row][pos1.col] = tile2;
  newBoard[pos2.row][pos2.col] = tile1;

  return newBoard;
}

// Pure swap function for testing validity (does not mutate any tile objects)
function swapTilesForTest(
  board: (Tile | null)[][],
  pos1: Position,
  pos2: Position
): (Tile | null)[][] {
  const newBoard = board.map(row => [...row]);

  const tile1 = newBoard[pos1.row][pos1.col];
  const tile2 = newBoard[pos2.row][pos2.col];

  // Create new tile objects with updated positions (no mutation)
  if (tile1) {
    newBoard[pos1.row][pos1.col] = copyTileWithNewPosition(tile1, pos2.row, pos2.col);
  } else {
    newBoard[pos1.row][pos1.col] = null;
  }

  if (tile2) {
    newBoard[pos2.row][pos2.col] = copyTileWithNewPosition(tile2, pos1.row, pos1.col);
  } else {
    newBoard[pos2.row][pos2.col] = null;
  }

  return newBoard;
}

// Find all matches on the board
export function findMatches(board: (Tile | null)[][]): Match[] {
  const matches: Match[] = [];
  const matchedPositions = new Set<string>();

  const posKey = (row: number, col: number) => `${row},${col}`;

  // Find horizontal matches
  for (let row = 0; row < BOARD_SIZE; row++) {
    let matchStart = 0;
    let currentColor: TileColor | null = null;
    let matchLength = 0;

    for (let col = 0; col <= BOARD_SIZE; col++) {
      const tile = board[row]?.[col];

      if (tile && tile.color === currentColor) {
        matchLength++;
      } else {
        if (matchLength >= MIN_MATCH_LENGTH && currentColor) {
          const matchTiles: Position[] = [];
          for (let i = matchStart; i < matchStart + matchLength; i++) {
            matchTiles.push({ row, col: i });
            matchedPositions.add(posKey(row, i));
          }
          matches.push({ tiles: matchTiles, color: currentColor });
        }

        matchStart = col;
        currentColor = tile?.color || null;
        matchLength = tile ? 1 : 0;
      }
    }
  }

  // Find vertical matches
  for (let col = 0; col < BOARD_SIZE; col++) {
    let matchStart = 0;
    let currentColor: TileColor | null = null;
    let matchLength = 0;

    for (let row = 0; row <= BOARD_SIZE; row++) {
      const tile = board[row]?.[col];

      if (tile && tile.color === currentColor) {
        matchLength++;
      } else {
        if (matchLength >= MIN_MATCH_LENGTH && currentColor) {
          const matchTiles: Position[] = [];
          for (let i = matchStart; i < matchStart + matchLength; i++) {
            // Only add if not already in a horizontal match (avoid duplicates)
            matchTiles.push({ row: i, col });
            matchedPositions.add(posKey(i, col));
          }
          matches.push({ tiles: matchTiles, color: currentColor });
        }

        matchStart = row;
        currentColor = tile?.color || null;
        matchLength = tile ? 1 : 0;
      }
    }
  }

  return matches;
}

// Check if a swap would result in a match (pure function - no side effects)
export function isValidSwap(
  board: (Tile | null)[][],
  pos1: Position,
  pos2: Position
): boolean {
  // Check bounds first
  if (pos1.row < 0 || pos1.row >= BOARD_SIZE || pos1.col < 0 || pos1.col >= BOARD_SIZE) return false;
  if (pos2.row < 0 || pos2.row >= BOARD_SIZE || pos2.col < 0 || pos2.col >= BOARD_SIZE) return false;

  const tile1 = board[pos1.row][pos1.col];
  const tile2 = board[pos2.row][pos2.col];

  if (!tile1 || !tile2) return false;
  if (!areAdjacent(pos1, pos2)) return false;

  // Use pure swap function for testing - does not mutate any tile objects
  const testBoard = swapTilesForTest(board, pos1, pos2);
  const matches = findMatches(testBoard);

  return matches.length > 0;
}

// Remove matched tiles from the board
export function removeMatches(
  board: (Tile | null)[][],
  matches: Match[]
): { board: (Tile | null)[][]; removedTiles: Map<TileColor, number> } {
  const newBoard = board.map(row => [...row]);
  const removedTiles = new Map<TileColor, number>();

  for (const match of matches) {
    for (const pos of match.tiles) {
      const tile = newBoard[pos.row][pos.col];
      if (tile) {
        const current = removedTiles.get(tile.color) || 0;
        removedTiles.set(tile.color, current + 1);
        newBoard[pos.row][pos.col] = null;
      }
    }
  }

  return { board: newBoard, removedTiles };
}

// Apply gravity - tiles fall down to fill empty spaces
export function applyGravity(
  board: (Tile | null)[][],
  boardMask: boolean[][]
): { board: (Tile | null)[][]; movements: Array<{ from: Position; to: Position }> } {
  const newBoard = board.map(row => [...row]);
  const movements: Array<{ from: Position; to: Position }> = [];

  for (let col = 0; col < BOARD_SIZE; col++) {
    // Start from bottom, move tiles down
    let writeRow = BOARD_SIZE - 1;

    // Find the lowest active row in this column
    while (writeRow >= 0 && !boardMask[writeRow][col]) {
      writeRow--;
    }

    for (let readRow = writeRow; readRow >= 0; readRow--) {
      if (!boardMask[readRow][col]) continue;

      const tile = newBoard[readRow][col];
      if (tile) {
        if (readRow !== writeRow) {
          // Move tile down
          movements.push({
            from: { row: readRow, col },
            to: { row: writeRow, col }
          });
          tile.row = writeRow;
          tile.isFalling = true;
          newBoard[writeRow][col] = tile;
          newBoard[readRow][col] = null;
        }

        // Find next write position
        writeRow--;
        while (writeRow >= 0 && !boardMask[writeRow][col]) {
          writeRow--;
        }
      }
    }
  }

  return { board: newBoard, movements };
}

// Spawn new tiles at the top to fill empty spaces
export function spawnNewTiles(
  board: (Tile | null)[][],
  boardMask: boolean[][],
  spawnColors: TileColor[],
  rng: SeededRandom
): { board: (Tile | null)[][]; newTiles: Position[] } {
  const newBoard = board.map(row => [...row]);
  const newTiles: Position[] = [];

  for (let col = 0; col < BOARD_SIZE; col++) {
    for (let row = 0; row < BOARD_SIZE; row++) {
      if (boardMask[row][col] && !newBoard[row][col]) {
        const color = rng.nextElement(spawnColors);
        newBoard[row][col] = createTile(color, row, col, true);
        newTiles.push({ row, col });
      }
    }
  }

  return { board: newBoard, newTiles };
}

// Calculate score for matches
export function calculateMatchScore(matches: Match[], comboLevel: number): number {
  let score = 0;

  for (const match of matches) {
    const baseScore = match.tiles.length * SCORE_PER_TILE;

    // Bonus for longer matches
    let bonus = 0;
    if (match.tiles.length === 4) {
      bonus = MATCH_4_BONUS;
    } else if (match.tiles.length >= 5) {
      bonus = MATCH_5_BONUS;
    }

    score += baseScore + bonus;
  }

  // Apply combo multiplier
  const comboMultiplier = 1 + (comboLevel - 1) * (COMBO_BONUS_MULTIPLIER - 1);
  return Math.floor(score * comboMultiplier);
}

// Update goals based on removed tiles
export function updateGoals(goals: Goal[], removedTiles: Map<TileColor, number>): Goal[] {
  return goals.map(goal => {
    if (goal.type === 'collect') {
      const collected = removedTiles.get(goal.color) || 0;
      return {
        ...goal,
        current: Math.min(goal.current + collected, goal.target)
      };
    }
    return goal;
  });
}

// Check if all goals are complete
export function areGoalsComplete(goals: Goal[]): boolean {
  return goals.every(goal => goal.current >= goal.target);
}

// Check if any valid moves exist
export function hasValidMoves(board: (Tile | null)[][]): boolean {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const tile = board[row][col];
      if (!tile) continue;

      // Check right neighbor
      if (col < BOARD_SIZE - 1 && board[row][col + 1]) {
        if (isValidSwap(board, { row, col }, { row, col: col + 1 })) {
          return true;
        }
      }

      // Check bottom neighbor
      if (row < BOARD_SIZE - 1 && board[row + 1]?.[col]) {
        if (isValidSwap(board, { row, col }, { row: row + 1, col })) {
          return true;
        }
      }
    }
  }

  return false;
}

// Calculate stars earned based on score
export function calculateStars(score: number, thresholds: [number, number, number]): number {
  if (score >= thresholds[2]) return 3;
  if (score >= thresholds[1]) return 2;
  if (score >= thresholds[0]) return 1;
  return 0;
}

// Initialize game state from level definition
export function initializeGameState(level: LevelDefinition, rng: SeededRandom): GameState {
  const board = initializeBoard(level, rng);

  return {
    board,
    score: 0,
    movesRemaining: level.moveLimit,
    goals: level.goals.map(g => ({ ...g, current: 0 })),
    isAnimating: false,
    selectedTile: null,
    comboMultiplier: 1,
    levelComplete: false,
    levelFailed: false,
    currentLevel: level.id,
  };
}

// Process a complete cascade (matches -> gravity -> spawn -> repeat)
export function processCascade(
  board: (Tile | null)[][],
  boardMask: boolean[][],
  spawnColors: TileColor[],
  rng: SeededRandom,
  goals: Goal[],
  score: number,
  comboLevel: number = 1
): {
  board: (Tile | null)[][];
  goals: Goal[];
  score: number;
  totalMatches: number;
  cascadeSteps: Array<{
    matches: Match[];
    removedTiles: Map<TileColor, number>;
    movements: Array<{ from: Position; to: Position }>;
    newTiles: Position[];
  }>;
} {
  let currentBoard = board;
  let currentGoals = goals;
  let currentScore = score;
  let currentCombo = comboLevel;
  let totalMatches = 0;
  const cascadeSteps: Array<{
    matches: Match[];
    removedTiles: Map<TileColor, number>;
    movements: Array<{ from: Position; to: Position }>;
    newTiles: Position[];
  }> = [];

  for (;;) {
    const matches = findMatches(currentBoard);
    if (matches.length === 0) break;

    totalMatches += matches.length;

    // Remove matches
    const { board: boardAfterRemove, removedTiles } = removeMatches(currentBoard, matches);

    // Update score
    currentScore += calculateMatchScore(matches, currentCombo);
    currentCombo++;

    // Update goals
    currentGoals = updateGoals(currentGoals, removedTiles);

    // Apply gravity
    const { board: boardAfterGravity, movements } = applyGravity(boardAfterRemove, boardMask);

    // Spawn new tiles
    const { board: boardAfterSpawn, newTiles } = spawnNewTiles(
      boardAfterGravity,
      boardMask,
      spawnColors,
      rng
    );

    cascadeSteps.push({
      matches,
      removedTiles,
      movements,
      newTiles
    });

    currentBoard = boardAfterSpawn;
  }

  return {
    board: currentBoard,
    goals: currentGoals,
    score: currentScore,
    totalMatches,
    cascadeSteps
  };
}

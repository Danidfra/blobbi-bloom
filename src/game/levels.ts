// Level definitions for Blobbi Bloom

import { LevelDefinition, TileColor } from './types';
import { BOARD_SIZE } from './constants';

// Helper to create a full board mask (no holes)
function fullBoardMask(): boolean[][] {
  return Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(true));
}

// Helper to create a board mask with a pattern
function createBoardMask(pattern: string[]): boolean[][] {
  const mask: boolean[][] = [];
  for (let row = 0; row < BOARD_SIZE; row++) {
    mask[row] = [];
    for (let col = 0; col < BOARD_SIZE; col++) {
      const char = pattern[row]?.[col] ?? '.';
      mask[row][col] = char === '#';
    }
  }
  return mask;
}

const ALL_COLORS: TileColor[] = ['pink', 'blue', 'green', 'yellow', 'purple', 'orange'];
const BASIC_COLORS: TileColor[] = ['pink', 'blue', 'green', 'yellow', 'purple'];

// Level definitions
export const levels: LevelDefinition[] = [
  // Level 1: Introduction - Simple board, easy goal
  {
    id: 1,
    seed: 12345,
    moveLimit: 20,
    boardMask: fullBoardMask(),
    spawnColors: ['pink', 'blue', 'green', 'yellow'],
    goals: [{ type: 'collect', color: 'pink', target: 20 }],
    starThresholds: [500, 1000, 1500],
  },
  
  // Level 2: Two goals
  {
    id: 2,
    seed: 23456,
    moveLimit: 25,
    boardMask: fullBoardMask(),
    spawnColors: ['pink', 'blue', 'green', 'yellow'],
    goals: [
      { type: 'collect', color: 'blue', target: 15 },
      { type: 'collect', color: 'green', target: 15 },
    ],
    starThresholds: [600, 1200, 1800],
  },
  
  // Level 3: More colors
  {
    id: 3,
    seed: 34567,
    moveLimit: 22,
    boardMask: fullBoardMask(),
    spawnColors: BASIC_COLORS,
    goals: [{ type: 'collect', color: 'yellow', target: 25 }],
    starThresholds: [700, 1400, 2100],
  },
  
  // Level 4: First board with holes
  {
    id: 4,
    seed: 45678,
    moveLimit: 25,
    boardMask: createBoardMask([
      '#########',
      '#########',
      '##.....##',
      '##.....##',
      '##.....##',
      '##.....##',
      '##.....##',
      '#########',
      '#########',
    ]),
    spawnColors: BASIC_COLORS,
    goals: [
      { type: 'collect', color: 'pink', target: 20 },
      { type: 'collect', color: 'purple', target: 20 },
    ],
    starThresholds: [800, 1600, 2400],
  },
  
  // Level 5: Cross pattern
  {
    id: 5,
    seed: 56789,
    moveLimit: 28,
    boardMask: createBoardMask([
      '...###...',
      '...###...',
      '...###...',
      '#########',
      '#########',
      '#########',
      '...###...',
      '...###...',
      '...###...',
    ]),
    spawnColors: BASIC_COLORS,
    goals: [
      { type: 'collect', color: 'blue', target: 30 },
    ],
    starThresholds: [900, 1800, 2700],
  },
  
  // Level 6: All colors
  {
    id: 6,
    seed: 67890,
    moveLimit: 30,
    boardMask: fullBoardMask(),
    spawnColors: ALL_COLORS,
    goals: [
      { type: 'collect', color: 'pink', target: 15 },
      { type: 'collect', color: 'orange', target: 15 },
    ],
    starThresholds: [1000, 2000, 3000],
  },
  
  // Level 7: Diamond shape
  {
    id: 7,
    seed: 78901,
    moveLimit: 25,
    boardMask: createBoardMask([
      '....#....',
      '...###...',
      '..#####..',
      '.#######.',
      '#########',
      '.#######.',
      '..#####..',
      '...###...',
      '....#....',
    ]),
    spawnColors: ALL_COLORS,
    goals: [
      { type: 'collect', color: 'green', target: 25 },
      { type: 'collect', color: 'yellow', target: 25 },
    ],
    starThresholds: [1100, 2200, 3300],
  },
  
  // Level 8: Challenging
  {
    id: 8,
    seed: 89012,
    moveLimit: 22,
    boardMask: fullBoardMask(),
    spawnColors: ALL_COLORS,
    goals: [
      { type: 'collect', color: 'purple', target: 30 },
      { type: 'collect', color: 'blue', target: 30 },
      { type: 'collect', color: 'pink', target: 30 },
    ],
    starThresholds: [1200, 2400, 3600],
  },
  
  // Level 9: Heart shape
  {
    id: 9,
    seed: 90123,
    moveLimit: 28,
    boardMask: createBoardMask([
      '.##...##.',
      '####.####',
      '#########',
      '#########',
      '#########',
      '.#######.',
      '..#####..',
      '...###...',
      '....#....',
    ]),
    spawnColors: ['pink', 'blue', 'green', 'yellow'],
    goals: [
      { type: 'collect', color: 'pink', target: 40 },
    ],
    starThresholds: [1300, 2600, 3900],
  },
  
  // Level 10: Final challenge
  {
    id: 10,
    seed: 10234,
    moveLimit: 35,
    boardMask: fullBoardMask(),
    spawnColors: ALL_COLORS,
    goals: [
      { type: 'collect', color: 'pink', target: 25 },
      { type: 'collect', color: 'blue', target: 25 },
      { type: 'collect', color: 'green', target: 25 },
      { type: 'collect', color: 'yellow', target: 25 },
    ],
    starThresholds: [1500, 3000, 4500],
  },
];

export function getLevel(id: number): LevelDefinition | undefined {
  return levels.find(l => l.id === id);
}

export function getTotalLevels(): number {
  return levels.length;
}

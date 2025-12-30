// Core game types for Blobbi Bloom

export type TileColor = 'pink' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange';

export interface Tile {
  id: string;
  color: TileColor;
  row: number;
  col: number;
  isMatched: boolean;
  isNew: boolean;
  isFalling: boolean;
}

export interface Position {
  row: number;
  col: number;
}

export interface Match {
  tiles: Position[];
  color: TileColor;
}

export interface Goal {
  type: 'collect';
  color: TileColor;
  target: number;
  current: number;
}

export interface LevelDefinition {
  id: number;
  seed: number;
  moveLimit: number;
  boardMask: boolean[][]; // true = active cell, false = hole
  spawnColors: TileColor[];
  goals: Omit<Goal, 'current'>[];
  starThresholds: [number, number, number]; // scores for 1, 2, 3 stars
}

export interface GameState {
  board: (Tile | null)[][];
  score: number;
  movesRemaining: number;
  goals: Goal[];
  isAnimating: boolean;
  selectedTile: Position | null;
  comboMultiplier: number;
  levelComplete: boolean;
  levelFailed: boolean;
  currentLevel: number;
}

export interface LevelResult {
  levelId: number;
  score: number;
  stars: number;
  completed: boolean;
  timestamp: number;
}

export interface PlayerProgress {
  currentLevel: number;
  levelResults: Record<number, LevelResult>;
  coins: number;
  selectedTheme: string;
  boosters: Record<string, number>;
}

export interface Theme {
  id: string;
  name: string;
  tileColors: Record<TileColor, string>;
  tileIcons?: Record<TileColor, string>;
  backgroundColor: string;
  backgroundGradient?: string;
  accentColor: string;
  cardBackground: string;
}

export interface SwapAnimation {
  type: 'swap';
  from: Position;
  to: Position;
}

export interface MatchAnimation {
  type: 'match';
  tiles: Position[];
}

export interface FallAnimation {
  type: 'fall';
  tile: Position;
  fromRow: number;
  toRow: number;
}

export type GameAnimation = SwapAnimation | MatchAnimation | FallAnimation;

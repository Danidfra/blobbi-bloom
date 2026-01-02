import { createContext, useReducer, useCallback, useEffect, ReactNode } from 'react';
import {
  GameState,
  LevelDefinition,
  Position,
  PlayerProgress,
  Theme,
} from '@/game/types';
import {
  initializeGameState,
  swapTiles,
  findMatches,
  processCascade,
  areGoalsComplete,
  hasValidMoves,
  calculateStars,
  isValidSwap,
  areAdjacent,
} from '@/game/engine';
import { getLevel } from '@/game/levels';
import { getTheme } from '@/game/themes';
import { SeededRandom } from '@/game/random';
import { loadProgress, submitScore, loadTheme, saveTheme } from '@/game/storage';

// Action types
type GameAction =
  | { type: 'START_LEVEL'; levelId: number }
  | { type: 'SELECT_TILE'; position: Position }
  | { type: 'DESELECT_TILE' }
  | { type: 'EXECUTE_SWAP'; from: Position; to: Position }
  | { type: 'EXECUTE_INVALID_SWAP'; from: Position; to: Position }
  | { type: 'SWAP_BACK_INVALID'; from: Position; to: Position }
  | { type: 'PROCESS_CASCADE_COMPLETE'; board: GameState['board']; goals: GameState['goals']; score: number }
  | { type: 'SET_ANIMATING'; isAnimating: boolean }
  | { type: 'LEVEL_COMPLETE' }
  | { type: 'LEVEL_FAILED' }
  | { type: 'RESET_LEVEL' }
  | { type: 'SET_THEME'; themeId: string }
  | { type: 'LOAD_PROGRESS'; progress: PlayerProgress };

interface GameContextState {
  gameState: GameState | null;
  currentLevel: LevelDefinition | null;
  progress: PlayerProgress;
  theme: Theme;
  rng: SeededRandom | null;
  invalidSwapAnimation: { from: Position; to: Position } | null;
}

export interface GameContextValue extends GameContextState {
  startLevel: (levelId: number) => void;
  selectTile: (position: Position) => void;
  resetLevel: () => void;
  setTheme: (themeId: string) => void;
  canSelectTile: (position: Position) => boolean;
}

export const GameContext = createContext<GameContextValue | null>(null);

function gameReducer(state: GameContextState, action: GameAction): GameContextState {
  switch (action.type) {
    case 'START_LEVEL': {
      const level = getLevel(action.levelId);
      if (!level) return state;

      const rng = new SeededRandom(level.seed);
      const gameState = initializeGameState(level, rng);

      return {
        ...state,
        gameState,
        currentLevel: level,
        rng,
      };
    }

    case 'SELECT_TILE': {
      if (!state.gameState || state.gameState.isAnimating) return state;

      const { selectedTile, board } = state.gameState;

      // If no tile selected, select this one
      if (!selectedTile) {
        return {
          ...state,
          gameState: {
            ...state.gameState,
            selectedTile: action.position,
          },
        };
      }

      // If clicking same tile, deselect
      if (selectedTile.row === action.position.row && selectedTile.col === action.position.col) {
        return {
          ...state,
          gameState: {
            ...state.gameState,
            selectedTile: null,
          },
        };
      }

      // If not adjacent, select the new tile instead
      if (!areAdjacent(selectedTile, action.position)) {
        return {
          ...state,
          gameState: {
            ...state.gameState,
            selectedTile: action.position,
          },
        };
      }

      // Check if swap is valid
      if (!isValidSwap(board, selectedTile, action.position)) {
        // Invalid swap - deselect
        return {
          ...state,
          gameState: {
            ...state.gameState,
            selectedTile: null,
          },
        };
      }

      // Valid swap - will be handled by EXECUTE_SWAP
      return state;
    }

    case 'DESELECT_TILE': {
      if (!state.gameState) return state;
      return {
        ...state,
        gameState: {
          ...state.gameState,
          selectedTile: null,
        },
      };
    }

    case 'EXECUTE_SWAP': {
      if (!state.gameState || !state.currentLevel) return state;

      const newBoard = swapTiles(state.gameState.board, action.from, action.to);

      return {
        ...state,
        gameState: {
          ...state.gameState,
          board: newBoard,
          selectedTile: null,
          movesRemaining: state.gameState.movesRemaining - 1,
          isAnimating: true,
        },
      };
    }

    case 'EXECUTE_INVALID_SWAP': {
      if (!state.gameState || !state.currentLevel) return state;

      // Temporarily swap tiles for animation - DO NOT decrement moves
      const newBoard = swapTiles(state.gameState.board, action.from, action.to);

      return {
        ...state,
        gameState: {
          ...state.gameState,
          board: newBoard,
          selectedTile: null,
          isAnimating: true,
          // Note: movesRemaining is NOT decremented for invalid swaps
        },
        invalidSwapAnimation: { from: action.from, to: action.to },
      };
    }

    case 'SWAP_BACK_INVALID': {
      if (!state.gameState || !state.currentLevel) return state;

      // Swap back to original positions
      const originalBoard = swapTiles(state.gameState.board, action.from, action.to);

      return {
        ...state,
        gameState: {
          ...state.gameState,
          board: originalBoard,
          isAnimating: false,
          // Note: movesRemaining, score, goals remain unchanged for invalid swaps
        },
        invalidSwapAnimation: null,
      };
    }

    case 'PROCESS_CASCADE_COMPLETE': {
      if (!state.gameState) return state;

      return {
        ...state,
        gameState: {
          ...state.gameState,
          board: action.board,
          goals: action.goals,
          score: action.score,
          isAnimating: false,
          comboMultiplier: 1,
        },
      };
    }

    case 'SET_ANIMATING': {
      if (!state.gameState) return state;
      return {
        ...state,
        gameState: {
          ...state.gameState,
          isAnimating: action.isAnimating,
        },
        // Only clear invalidSwapAnimation when ending animation and it exists
        invalidSwapAnimation: !action.isAnimating && state.invalidSwapAnimation ? null : state.invalidSwapAnimation,
      };
    }

    case 'LEVEL_COMPLETE': {
      if (!state.gameState) return state;
      return {
        ...state,
        gameState: {
          ...state.gameState,
          levelComplete: true,
        },
      };
    }

    case 'LEVEL_FAILED': {
      if (!state.gameState) return state;
      return {
        ...state,
        gameState: {
          ...state.gameState,
          levelFailed: true,
        },
      };
    }

    case 'RESET_LEVEL': {
      if (!state.currentLevel) return state;

      const rng = new SeededRandom(state.currentLevel.seed);
      const gameState = initializeGameState(state.currentLevel, rng);

      return {
        ...state,
        gameState,
        rng,
      };
    }

    case 'SET_THEME': {
      const theme = getTheme(action.themeId);
      const newProgress = { ...state.progress, selectedTheme: action.themeId };
      saveTheme(action.themeId);

      return {
        ...state,
        theme,
        progress: newProgress,
      };
    }

    case 'LOAD_PROGRESS': {
      return {
        ...state,
        progress: action.progress,
        theme: getTheme(action.progress.selectedTheme),
      };
    }

    default:
      return state;
  }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const initialProgress = loadProgress();
  const initialTheme = getTheme(loadTheme());

  const [state, dispatch] = useReducer(gameReducer, {
    gameState: null,
    currentLevel: null,
    progress: initialProgress,
    theme: initialTheme,
    rng: null,
    invalidSwapAnimation: null,
  });

  // Load progress on mount
  useEffect(() => {
    const progress = loadProgress();
    dispatch({ type: 'LOAD_PROGRESS', progress });
  }, []);

  // Process cascade after swap
  useEffect(() => {
    const { gameState, currentLevel, rng, invalidSwapAnimation } = state;

    if (!gameState?.isAnimating || !currentLevel || !rng) return;

    // Guard: Skip cascade processing during invalid swap animations
    if (invalidSwapAnimation) return;

    const { board, goals, score, movesRemaining } = gameState;
    const matches = findMatches(board);

    if (matches.length === 0) {
      // No matches after swap - check game state
      dispatch({ type: 'SET_ANIMATING', isAnimating: false });

      // Check win/lose conditions only for valid swaps
      if (areGoalsComplete(goals)) {
        const stars = calculateStars(score, currentLevel.starThresholds);
        submitScore({
          levelId: currentLevel.id,
          score: score,
          stars,
          completed: true,
          timestamp: Date.now(),
        });

        // Reload progress
        const newProgress = loadProgress();
        dispatch({ type: 'LOAD_PROGRESS', progress: newProgress });
        dispatch({ type: 'LEVEL_COMPLETE' });
      } else if (movesRemaining <= 0) {
        // Only fail if no moves remaining AND goals are not complete
        dispatch({ type: 'LEVEL_FAILED' });
      } else if (!hasValidMoves(board)) {
        // No valid moves - shuffle board (simplified: just fail for now)
        dispatch({ type: 'LEVEL_FAILED' });
      }

      return;
    }

    // Process cascade with delay for animation
    const timer = setTimeout(() => {
      const result = processCascade(
        board,
        currentLevel.boardMask,
        currentLevel.spawnColors,
        rng,
        goals,
        score
      );

      dispatch({
        type: 'PROCESS_CASCADE_COMPLETE',
        board: result.board,
        goals: result.goals,
        score: result.score,
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [state]);

  const startLevel = useCallback((levelId: number) => {
    dispatch({ type: 'START_LEVEL', levelId });
  }, []);

  const selectTile = useCallback((position: Position) => {
    if (!state.gameState || state.gameState.isAnimating) return;

    const { selectedTile, board } = state.gameState;

    // If we have a selected tile and clicking an adjacent one
    if (selectedTile && areAdjacent(selectedTile, position)) {
      // Check if valid swap
      if (isValidSwap(board, selectedTile, position)) {
        dispatch({ type: 'EXECUTE_SWAP', from: selectedTile, to: position });
        return;
      } else {
        // Invalid swap - animate the swap then bounce back
        dispatch({ type: 'EXECUTE_INVALID_SWAP', from: selectedTile, to: position });

        // After a delay, swap back to original positions
        setTimeout(() => {
          dispatch({ type: 'SWAP_BACK_INVALID', from: position, to: selectedTile });
        }, 400);

        return;
      }
    }

    dispatch({ type: 'SELECT_TILE', position });
  }, [state.gameState]);

  const resetLevel = useCallback(() => {
    dispatch({ type: 'RESET_LEVEL' });
  }, []);

  const setTheme = useCallback((themeId: string) => {
    dispatch({ type: 'SET_THEME', themeId });
  }, []);

  const canSelectTile = useCallback((position: Position): boolean => {
    if (!state.gameState || !state.currentLevel) return false;

    const tile = state.gameState.board[position.row]?.[position.col];
    return tile !== null && !state.gameState.isAnimating;
  }, [state.gameState, state.currentLevel]);

  const value: GameContextValue = {
    ...state,
    startLevel,
    selectTile,
    resetLevel,
    setTheme,
    canSelectTile,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

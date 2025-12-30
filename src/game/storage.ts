// Local storage persistence for Blobbi Bloom

import { PlayerProgress, LevelResult } from './types';
import { STORAGE_KEY_PROGRESS, STORAGE_KEY_THEME } from './constants';

const DEFAULT_PROGRESS: PlayerProgress = {
  currentLevel: 1,
  levelResults: {},
  coins: 0,
  selectedTheme: 'garden',
  boosters: {
    shuffle: 3,
    hammer: 2,
    colorBomb: 1,
  },
};

// Save progress to localStorage
export function saveProgress(progress: PlayerProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
}

// Load progress from localStorage
export function loadProgress(): PlayerProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge with defaults to handle new fields
      return { ...DEFAULT_PROGRESS, ...parsed };
    }
  } catch (error) {
    console.error('Failed to load progress:', error);
  }
  return { ...DEFAULT_PROGRESS };
}

// Submit a level result
export function submitScore(result: LevelResult): PlayerProgress {
  const progress = loadProgress();
  
  // Only update if better score or first completion
  const existing = progress.levelResults[result.levelId];
  if (!existing || result.score > existing.score) {
    progress.levelResults[result.levelId] = result;
  }
  
  // Unlock next level if completed
  if (result.completed && result.levelId >= progress.currentLevel) {
    progress.currentLevel = result.levelId + 1;
  }
  
  // Award coins based on stars
  if (result.completed) {
    const previousStars = existing?.stars || 0;
    const newStars = Math.max(0, result.stars - previousStars);
    progress.coins += newStars * 10;
  }
  
  saveProgress(progress);
  return progress;
}

// Get best result for a level
export function getLevelResult(levelId: number): LevelResult | undefined {
  const progress = loadProgress();
  return progress.levelResults[levelId];
}

// Get total stars earned
export function getTotalStars(): number {
  const progress = loadProgress();
  return Object.values(progress.levelResults).reduce((sum, r) => sum + (r.stars || 0), 0);
}

// Save selected theme
export function saveTheme(themeId: string): void {
  try {
    const progress = loadProgress();
    progress.selectedTheme = themeId;
    saveProgress(progress);
    localStorage.setItem(STORAGE_KEY_THEME, themeId);
  } catch (error) {
    console.error('Failed to save theme:', error);
  }
}

// Load selected theme
export function loadTheme(): string {
  try {
    const progress = loadProgress();
    return progress.selectedTheme || 'garden';
  } catch {
    return 'garden';
  }
}

// Reset all progress
export function resetProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_PROGRESS);
    localStorage.removeItem(STORAGE_KEY_THEME);
  } catch (error) {
    console.error('Failed to reset progress:', error);
  }
}

// Use a booster
export function useBooster(boosterType: string): boolean {
  const progress = loadProgress();
  const count = progress.boosters[boosterType] || 0;
  
  if (count > 0) {
    progress.boosters[boosterType] = count - 1;
    saveProgress(progress);
    return true;
  }
  
  return false;
}

// Add coins
export function addCoins(amount: number): void {
  const progress = loadProgress();
  progress.coins += amount;
  saveProgress(progress);
}

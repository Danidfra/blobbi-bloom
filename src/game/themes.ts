// Theme definitions for Blobbi Bloom

import { Theme, TileColor } from './types';

export const themes: Theme[] = [
  {
    id: 'garden',
    name: 'Blobbi Garden',
    tileColors: {
      pink: '#FF8FAB',
      blue: '#7EC8E3',
      green: '#98D8AA',
      yellow: '#FFE17B',
      purple: '#C4A7E7',
      orange: '#FFB07F',
    },
    backgroundColor: '#FFF8F0',
    backgroundGradient: 'linear-gradient(135deg, #FFF8F0 0%, #FFE4E1 50%, #E8F4F8 100%)',
    accentColor: '#FF8FAB',
    cardBackground: 'rgba(255, 255, 255, 0.85)',
  },
  {
    id: 'ocean',
    name: 'Ocean Dreams',
    tileColors: {
      pink: '#FF9ECD',
      blue: '#5BC0EB',
      green: '#45B7A0',
      yellow: '#F9DC5C',
      purple: '#9B7EDE',
      orange: '#FFA552',
    },
    backgroundColor: '#E8F4F8',
    backgroundGradient: 'linear-gradient(135deg, #E8F4F8 0%, #B8E0E8 50%, #87CEEB 100%)',
    accentColor: '#5BC0EB',
    cardBackground: 'rgba(255, 255, 255, 0.9)',
  },
  {
    id: 'sunset',
    name: 'Sunset Glow',
    tileColors: {
      pink: '#FF6B8A',
      blue: '#6BB3D9',
      green: '#7FBC8C',
      yellow: '#FFD93D',
      purple: '#B088F9',
      orange: '#FF8C42',
    },
    backgroundColor: '#FFF0E5',
    backgroundGradient: 'linear-gradient(135deg, #FFF0E5 0%, #FFD4B8 50%, #FFAAA5 100%)',
    accentColor: '#FF8C42',
    cardBackground: 'rgba(255, 255, 255, 0.88)',
  },
  {
    id: 'forest',
    name: 'Enchanted Forest',
    tileColors: {
      pink: '#F0A6CA',
      blue: '#89CFF0',
      green: '#77DD77',
      yellow: '#F4E285',
      purple: '#B19CD9',
      orange: '#FFB366',
    },
    backgroundColor: '#F0F7E8',
    backgroundGradient: 'linear-gradient(135deg, #F0F7E8 0%, #D4E8C2 50%, #B8D4A0 100%)',
    accentColor: '#77DD77',
    cardBackground: 'rgba(255, 255, 255, 0.85)',
  },
  {
    id: 'lavender',
    name: 'Lavender Fields',
    tileColors: {
      pink: '#FFB5C5',
      blue: '#A0D2DB',
      green: '#B5EAD7',
      yellow: '#FFE5B4',
      purple: '#DDA0DD',
      orange: '#FFB88C',
    },
    backgroundColor: '#F5F0FA',
    backgroundGradient: 'linear-gradient(135deg, #F5F0FA 0%, #E8DFF5 50%, #D4C4E8 100%)',
    accentColor: '#DDA0DD',
    cardBackground: 'rgba(255, 255, 255, 0.9)',
  },
];

export function getTheme(id: string): Theme {
  return themes.find(t => t.id === id) || themes[0];
}

export function getAllThemes(): Theme[] {
  return themes;
}

// Get CSS color for a tile
export function getTileColor(theme: Theme, color: TileColor): string {
  return theme.tileColors[color];
}

// Get a darker shade for tile borders/shadows
export function getTileShadowColor(theme: Theme, color: TileColor): string {
  const baseColor = theme.tileColors[color];
  // Simple darkening by reducing brightness
  return baseColor + '80'; // Add alpha for softer shadow
}

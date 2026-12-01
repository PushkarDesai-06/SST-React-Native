import '@/global.css';

import { Platform } from 'react-native';

export const CampusColors = {
  navy: '#1E2A47',
  navySoft: '#2E3D63',
  mustard: '#F2B33D',
  mustardSoft: '#FCEFD3',
  paper: '#F6F4EF',
  card: '#FFFFFF',
  border: '#E7E2D8',
  ink: '#1F2430',
  inkMuted: '#6B7080',
  onNavy: '#FFFFFF',
  onNavyMuted: '#C9D1E6',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80, web: 72 }) ?? 0;
export const MaxContentWidth = 800;

import { Colors } from './colors';
import { Spacing } from './spacing';
import { Shadows } from './shadows';
import { Typography } from './typography';

export const BorderRadius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 9999, // Fully rounded pill shape
} as const;

export const Theme = {
  colors: Colors,
  spacing: Spacing,
  shadows: Shadows,
  borderRadius: BorderRadius,
  typography: Typography,
} as const;

export type ThemeType = typeof Theme;

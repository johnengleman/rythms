export const Colors = {
  // Sky gradients (time-based)
  sky: {
    dawn: ['#FFB6C1', '#FFE4B5'],
    morning: ['#87CEEB', '#E0F6FF'],
    afternoon: ['#4A90E2', '#87CEEB'],
    evening: ['#FF6B35', '#FFB347'],
    night: ['#2C3E50', '#34495E'],
  },

  // UI Elements
  ui: {
    cardBackground: '#FFFFFF',
    textPrimary: '#1f2937',
    textSecondary: '#9ca3af',
    textTertiary: '#d1d5db',
    completed: '#10b981',
    missed: '#f87171',
    buffer: '#3b82f6',
    progressGreen: ['#10b981', '#34d399'],
  },

  // Mountains & Ground
  mountains: {
    primary: 'rgba(100, 116, 139, 0.6)', // Muted blue-gray
    secondary: 'rgba(71, 85, 105, 0.4)',
  },

  ground: {
    gradient: ['#86efac', '#bbf7d0'], // Soft green
  },
} as const;

export type ColorScheme = typeof Colors;

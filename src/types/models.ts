/**
 * Data Models for Rhythm Habit Tracker
 *
 * These types define the core data structures used throughout the app.
 * All data is stored locally using AsyncStorage.
 */

/**
 * Category - Groups related habits together
 *
 * Examples: "Health", "Creativity", "Relationships"
 */
export interface Category {
  id: string; // UUID
  name: string; // e.g., "Health"
  emoji: string; // e.g., "💚"
  createdAt: Date;
  order?: number; // For custom ordering in UI
}

/**
 * Frequency preset options for habit creation
 */
export type FrequencyPreset =
  | 'daily' // 7x per week
  | 'most_days' // 5-6x per week
  | 'several_times' // 3-4x per week
  | 'weekly'; // 1-2x per week

/**
 * Habit - A single habit that user wants to track
 *
 * Each habit belongs to a category and has a target number
 * of completions per week based on its frequency.
 */
export interface Habit {
  id: string; // UUID
  categoryId: string; // Foreign key to Category
  name: string; // e.g., "Morning meditation"
  emoji?: string; // Optional habit-specific emoji

  // Frequency configuration
  frequency: FrequencyPreset | 'custom';
  targetPerWeek: number; // How many times per week user aims to complete
  customDays?: number[]; // If frequency is 'custom': [0,1,2,3,4] = Mon-Fri

  // Reminder settings
  reminderEnabled: boolean;
  reminderTime?: string; // ISO time string, e.g., "09:00"

  // Metadata
  createdAt: Date;
  archivedAt?: Date; // If user archives/deletes habit
}

/**
 * Completion - Records when a habit was completed or skipped
 *
 * Each record represents a single day's action for a habit.
 */
export interface Completion {
  id: string; // UUID
  habitId: string; // Foreign key to Habit
  date: string; // ISO date string: "2025-01-15"
  completed: boolean; // true = completed, false = skipped
  timestamp: Date; // When the action was taken
  note?: string; // Optional user note
}

/**
 * BufferDayHistory - Tracks buffer days earned/used per week
 *
 * Records how many buffer days were earned based on weekly performance
 * and how many were used when user skipped days.
 */
export interface BufferDayHistory {
  id: string; // UUID
  habitId: string; // Foreign key to Habit
  weekStart: string; // ISO date string for Monday of the week: "2025-01-13"

  // Buffer day tracking
  daysEarned: number; // Buffer days earned this week (0, 1, or 2)
  daysUsed: number; // Buffer days consumed by skipping (0-N)

  // Weekly performance
  completions: number; // Actual completions this week
  target: number; // Target completions for this week

  // Metadata
  weekNumber: number; // Which week of the habit (1, 2, 3...)
  rhythmBroken: boolean; // True if rhythm was broken this week
}

/**
 * WeeklyStats - Calculated statistics for a habit's week
 *
 * This is a computed type, not stored in database.
 * Generated on-the-fly for display purposes.
 */
export interface WeeklyStats {
  habitId: string;
  weekStart: string; // ISO date string
  weekNumber: number;

  // Performance
  completions: number;
  target: number;
  completionRate: number; // Percentage (0-100)

  // Buffer days
  bufferDaysEarned: number;
  bufferDaysUsed: number;
  currentBufferDays: number; // Running total

  // Status
  status: 'strong' | 'good' | 'protected' | 'broken';
  // strong: 100% completion (7/7 or met target)
  // good: Met target with buffer
  // protected: Used buffer days to maintain rhythm
  // broken: Failed to meet target, rhythm broken
}

/**
 * DayOfWeek - Enum for days of the week
 *
 * Used for custom frequency schedules.
 * 0 = Monday, 6 = Sunday
 */
export enum DayOfWeek {
  Monday = 0,
  Tuesday = 1,
  Wednesday = 2,
  Thursday = 3,
  Friday = 4,
  Saturday = 5,
  Sunday = 6,
}

/**
 * Helper type for frequency preset targets
 */
export const FREQUENCY_TARGETS: Record<FrequencyPreset, number> = {
  daily: 7,
  most_days: 5, // 5-6, we use 5 as target
  several_times: 3, // 3-4, we use 3 as target
  weekly: 1, // 1-2, we use 1 as target
};

/**
 * Buffer day earning rules
 * Based on weekly performance relative to target
 */
export interface BufferDayRules {
  perfect: number; // Earn 2 buffer days (7/7 or ≥target)
  great: number; // Earn 1 buffer day (6/7 or target-1)
  good: number; // Earn 0 buffer days (5/7 or target-2)
  below: number; // Lose 1 buffer day (<5 or <target-2)
}

export const BUFFER_DAY_RULES: BufferDayRules = {
  perfect: 2, // 7/7 or met/exceeded target → +2 buffer days
  great: 1, // 6/7 or target-1 → +1 buffer day
  good: 0, // 5/7 or target-2 → 0 buffer days
  below: -1, // <5 or <target-2 → -1 buffer day (if any remaining)
};

/**
 * Maximum buffer days a user can accumulate
 */
export const MAX_BUFFER_DAYS = 5;

/**
 * App Settings - User preferences
 */
export interface AppSettings {
  weekStartsOn: DayOfWeek; // Default: Monday (0)
  dayEndTime: string; // When the day ends, e.g., "03:00" (3 AM next day)
  notificationsEnabled: boolean;
  darkMode?: boolean; // Future feature
}

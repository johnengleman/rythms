/**
 * Progress Calculation Utilities
 *
 * These functions calculate weekly progress, completion status,
 * and aggregate statistics for habits.
 */

import { Completion, BufferDayHistory, WeeklyStats, Habit } from '../types/models';
import { getDatesInWeek } from './weekCalculations';
import {
  calculateWeekStatus,
  calculateCompletionRate,
} from './bufferDayCalculations';

/**
 * Calculate progress for a specific week
 *
 * @param habitId - ID of the habit
 * @param weekStart - Monday of the week (ISO string)
 * @param completions - All completion records for the habit
 * @returns Object with completions count and completion details
 *
 * @example
 * const progress = calculateWeekProgress('habit-123', '2025-01-13', completions);
 * // Returns: { completions: 5, completionDates: ['2025-01-13', '2025-01-14', ...] }
 */
export function calculateWeekProgress(
  habitId: string,
  weekStart: string,
  completions: Completion[]
): {
  completions: number;
  completionDates: string[];
  skippedDates: string[];
} {
  const weekDates = getDatesInWeek(weekStart);
  const completionDates: string[] = [];
  const skippedDates: string[] = [];

  // Filter completions for this week
  const weekCompletions = completions.filter(
    (c) => c.habitId === habitId && weekDates.includes(c.date)
  );

  weekCompletions.forEach((completion) => {
    if (completion.completed) {
      completionDates.push(completion.date);
    } else {
      skippedDates.push(completion.date);
    }
  });

  return {
    completions: completionDates.length,
    completionDates,
    skippedDates,
  };
}

/**
 * Get completion status for each day of the week
 *
 * @param weekStart - Monday of the week (ISO string)
 * @param completions - Completion records for the habit
 * @returns Array of 7 statuses: 'completed' | 'missed' | 'skipped' | 'future' | 'none'
 *
 * @example
 * const statuses = getWeekDayStatuses('2025-01-13', completions);
 * // Returns: ['completed', 'completed', 'missed', 'none', 'none', 'none', 'none']
 * // [Mon ✓, Tue ✓, Wed ○, Thu ·, Fri ·, Sat ·, Sun ·]
 */
export function getWeekDayStatuses(
  weekStart: string,
  completions: Completion[]
): Array<'completed' | 'missed' | 'skipped' | 'future' | 'none'> {
  const weekDates = getDatesInWeek(weekStart);
  const today = new Date().toISOString().split('T')[0];

  return weekDates.map((date) => {
    const completion = completions.find((c) => c.date === date);

    if (!completion) {
      // No record for this day
      if (date > today) {
        return 'future'; // Future day
      } else if (date === today) {
        return 'none'; // Today, not yet completed
      } else {
        return 'missed'; // Past day, not completed
      }
    }

    // Has completion record
    if (completion.completed) {
      return 'completed';
    } else {
      return 'skipped'; // Explicitly skipped
    }
  });
}

/**
 * Generate WeeklyStats for a specific week
 *
 * @param habit - The habit
 * @param weekStart - Monday of the week (ISO string)
 * @param weekNumber - Which week of the habit (1, 2, 3...)
 * @param completions - All completion records
 * @param bufferHistory - All buffer day history records
 * @returns WeeklyStats object
 */
export function generateWeeklyStats(
  habit: Habit,
  weekStart: string,
  weekNumber: number,
  completions: Completion[],
  bufferHistory: BufferDayHistory[]
): WeeklyStats {
  // Get completions for this specific week
  const weekProgress = calculateWeekProgress(habit.id, weekStart, completions);

  // Get buffer history for this week
  const weekBufferHistory = bufferHistory.find(
    (h) => h.habitId === habit.id && h.weekStart === weekStart
  );

  const bufferDaysEarned = weekBufferHistory?.daysEarned ?? 0;
  const bufferDaysUsed = weekBufferHistory?.daysUsed ?? 0;

  // Calculate running total of buffer days up to this week
  const historyUpToThisWeek = bufferHistory
    .filter((h) => h.habitId === habit.id && h.weekStart <= weekStart)
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart));

  let currentBufferDays = 0;
  for (const h of historyUpToThisWeek) {
    currentBufferDays += h.daysEarned;
    currentBufferDays -= h.daysUsed;
  }
  currentBufferDays = Math.max(0, Math.min(currentBufferDays, 5)); // Cap at 0-5

  // Determine status
  const rhythmBroken = weekBufferHistory?.rhythmBroken ?? false;
  const status = calculateWeekStatus(
    weekProgress.completions,
    habit.targetPerWeek,
    bufferDaysUsed,
    rhythmBroken
  );

  return {
    habitId: habit.id,
    weekStart,
    weekNumber,
    completions: weekProgress.completions,
    target: habit.targetPerWeek,
    completionRate: calculateCompletionRate(
      weekProgress.completions,
      habit.targetPerWeek
    ),
    bufferDaysEarned,
    bufferDaysUsed,
    currentBufferDays,
    status,
  };
}

/**
 * Check if a habit was completed on a specific date
 *
 * @param habitId - ID of the habit
 * @param date - Date to check (ISO string)
 * @param completions - All completion records
 * @returns true if habit was completed on that date
 */
export function wasCompletedOnDate(
  habitId: string,
  date: string,
  completions: Completion[]
): boolean {
  return completions.some(
    (c) => c.habitId === habitId && c.date === date && c.completed
  );
}

/**
 * Check if a habit was skipped on a specific date
 *
 * @param habitId - ID of the habit
 * @param date - Date to check (ISO string)
 * @param completions - All completion records
 * @returns true if habit was explicitly skipped on that date
 */
export function wasSkippedOnDate(
  habitId: string,
  date: string,
  completions: Completion[]
): boolean {
  return completions.some(
    (c) => c.habitId === habitId && c.date === date && !c.completed
  );
}

/**
 * Get the current streak (consecutive weeks without breaking rhythm)
 *
 * @param bufferHistory - Buffer day history sorted by week (oldest first)
 * @returns Number of consecutive weeks without rhythm break
 *
 * @example
 * const streak = getCurrentStreak(history);
 * // Returns: 5 (5 consecutive weeks without breaking)
 */
export function getCurrentStreak(bufferHistory: BufferDayHistory[]): number {
  if (bufferHistory.length === 0) return 0;

  let streak = 0;

  // Iterate from most recent week backwards
  for (let i = bufferHistory.length - 1; i >= 0; i--) {
    if (bufferHistory[i].rhythmBroken) {
      break; // Streak broken
    }
    streak++;
  }

  return streak;
}

/**
 * Get the longest streak ever achieved
 *
 * @param bufferHistory - All buffer day history
 * @returns Longest number of consecutive weeks
 */
export function getLongestStreak(bufferHistory: BufferDayHistory[]): number {
  if (bufferHistory.length === 0) return 0;

  let maxStreak = 0;
  let currentStreak = 0;

  for (const week of bufferHistory) {
    if (week.rhythmBroken) {
      maxStreak = Math.max(maxStreak, currentStreak);
      currentStreak = 0;
    } else {
      currentStreak++;
    }
  }

  return Math.max(maxStreak, currentStreak);
}

/**
 * Calculate overall statistics across all weeks
 *
 * @param bufferHistory - All buffer day history for the habit
 * @returns Aggregated statistics
 */
export function calculateOverallStats(bufferHistory: BufferDayHistory[]): {
  totalWeeks: number;
  completedWeeks: number;
  brokenWeeks: number;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  averageCompletionsPerWeek: number;
} {
  const totalWeeks = bufferHistory.length;
  const brokenWeeks = bufferHistory.filter((h) => h.rhythmBroken).length;
  const completedWeeks = totalWeeks - brokenWeeks;

  const totalCompletions = bufferHistory.reduce(
    (sum, h) => sum + h.completions,
    0
  );
  const averageCompletionsPerWeek =
    totalWeeks > 0 ? totalCompletions / totalWeeks : 0;

  return {
    totalWeeks,
    completedWeeks,
    brokenWeeks,
    currentStreak: getCurrentStreak(bufferHistory),
    longestStreak: getLongestStreak(bufferHistory),
    totalCompletions,
    averageCompletionsPerWeek: Math.round(averageCompletionsPerWeek * 10) / 10,
  };
}

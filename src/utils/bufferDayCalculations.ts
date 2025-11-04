/**
 * Buffer Day Calculation Utilities
 *
 * These functions implement the core buffer day mechanic:
 * - Earning buffer days based on weekly performance
 * - Using buffer days when skipping
 * - Calculating current buffer day balance
 */

import {
  BUFFER_DAY_RULES,
  MAX_BUFFER_DAYS,
  BufferDayHistory,
} from '../types/models';

/**
 * Determine how many buffer days should be earned based on weekly performance
 *
 * Rules:
 * - 7/7 completions OR met/exceeded target → +2 buffer days
 * - 6/7 completions OR target-1 → +1 buffer day
 * - 5/7 completions OR target-2 → 0 buffer days
 * - <5 completions OR <target-2 → -1 buffer day (if any remaining)
 *
 * @param completions - Number of times habit was completed this week
 * @param target - Target number of completions per week
 * @returns Number of buffer days to earn (-1, 0, 1, or 2)
 *
 * @example
 * shouldEarnBufferDays(7, 7); // 2 (perfect week)
 * shouldEarnBufferDays(6, 7); // 1 (great week)
 * shouldEarnBufferDays(5, 7); // 0 (good week)
 * shouldEarnBufferDays(4, 7); // -1 (below target)
 *
 * shouldEarnBufferDays(5, 5); // 2 (met target for "most days")
 * shouldEarnBufferDays(4, 5); // 1 (target-1)
 */
export function shouldEarnBufferDays(
  completions: number,
  target: number
): number {
  // Perfect: 7/7 OR met/exceeded target
  if (completions === 7 || completions >= target) {
    return BUFFER_DAY_RULES.perfect; // +2
  }

  // Great: 6/7 OR target-1
  if (completions === 6 || completions === target - 1) {
    return BUFFER_DAY_RULES.great; // +1
  }

  // Good: 5/7 OR target-2
  if (completions === 5 || completions === target - 2) {
    return BUFFER_DAY_RULES.good; // 0
  }

  // Below target
  return BUFFER_DAY_RULES.below; // -1
}

/**
 * Calculate current buffer days for a habit based on history
 *
 * Sums up all earned and used buffer days, capped at MAX_BUFFER_DAYS (5).
 *
 * @param history - Array of BufferDayHistory records for the habit
 * @returns Current number of buffer days (0-5)
 *
 * @example
 * const history = [
 *   { daysEarned: 2, daysUsed: 0 }, // Week 1: +2
 *   { daysEarned: 1, daysUsed: 0 }, // Week 2: +1
 *   { daysEarned: 2, daysUsed: 1 }, // Week 3: +2, -1
 * ];
 * getCurrentBufferDays(history); // 4 buffer days
 */
export function getCurrentBufferDays(history: BufferDayHistory[]): number {
  let total = 0;

  for (const week of history) {
    total += week.daysEarned;
    total -= week.daysUsed;
  }

  // Cap at maximum
  return Math.max(0, Math.min(total, MAX_BUFFER_DAYS));
}

/**
 * Check if user can use a buffer day (i.e., has at least 1 available)
 *
 * @param currentBufferDays - Current buffer day balance
 * @returns true if user has at least 1 buffer day to use
 */
export function canUseBufferDay(currentBufferDays: number): boolean {
  return currentBufferDays > 0;
}

/**
 * Calculate how many buffer days should be used when skipping
 *
 * @param skipCount - Number of days being skipped
 * @param currentBufferDays - Current buffer day balance
 * @returns Number of buffer days to deduct (0 to skipCount)
 *
 * @example
 * calculateBufferDaysToUse(1, 3); // 1 (skip 1 day, have 3 buffer days)
 * calculateBufferDaysToUse(2, 1); // 1 (skip 2 days, only have 1 buffer day)
 * calculateBufferDaysToUse(1, 0); // 0 (no buffer days available)
 */
export function calculateBufferDaysToUse(
  skipCount: number,
  currentBufferDays: number
): number {
  return Math.min(skipCount, currentBufferDays);
}

/**
 * Determine if rhythm should be broken based on buffer day availability
 *
 * Rhythm breaks when:
 * - User skips days AND doesn't have enough buffer days to cover them
 *
 * @param skipsThisWeek - Number of days skipped this week
 * @param availableBufferDays - Current buffer day balance
 * @returns true if rhythm should be broken
 *
 * @example
 * shouldBreakRhythm(1, 2); // false (have buffer days)
 * shouldBreakRhythm(3, 1); // true (not enough buffer days)
 * shouldBreakRhythm(0, 0); // false (no skips)
 */
export function shouldBreakRhythm(
  skipsThisWeek: number,
  availableBufferDays: number
): boolean {
  if (skipsThisWeek === 0) return false;
  return skipsThisWeek > availableBufferDays;
}

/**
 * Calculate the week status based on performance
 *
 * @param completions - Completions this week
 * @param target - Target completions
 * @param bufferDaysUsed - Buffer days used this week
 * @param rhythmBroken - Whether rhythm was broken
 * @returns Status: 'strong' | 'good' | 'protected' | 'broken'
 */
export function calculateWeekStatus(
  completions: number,
  target: number,
  bufferDaysUsed: number,
  rhythmBroken: boolean
): 'strong' | 'good' | 'protected' | 'broken' {
  if (rhythmBroken) {
    return 'broken';
  }

  if (bufferDaysUsed > 0) {
    return 'protected'; // Used buffer days but maintained rhythm
  }

  if (completions === 7 || completions >= target) {
    return 'strong'; // Perfect week
  }

  return 'good'; // Met target without using buffer
}

/**
 * Calculate completion rate percentage
 *
 * @param completions - Actual completions
 * @param target - Target completions
 * @returns Percentage (0-100)
 */
export function calculateCompletionRate(
  completions: number,
  target: number
): number {
  if (target === 0) return 0;
  return Math.round((completions / target) * 100);
}

/**
 * Generate a user-friendly message based on buffer day action
 *
 * @param action - Type of action ('earned' | 'used' | 'broken')
 * @param amount - Number of buffer days
 * @param weekNumber - Optional week number
 * @returns Encouraging message
 */
export function getBufferDayMessage(
  action: 'earned' | 'used' | 'broken',
  amount: number,
  weekNumber?: number
): string {
  switch (action) {
    case 'earned':
      if (amount === 2) {
        return `Perfect week! You earned 2 grace days 🌊`;
      }
      if (amount === 1) {
        return `Great week! You earned 1 grace day 🌊`;
      }
      return `Good week! Keep building your rhythm 💚`;

    case 'used':
      return `You skipped today, but you're protected 💚 (${amount} grace day${amount > 1 ? 's' : ''} used)`;

    case 'broken':
      const weekText = weekNumber ? ` ${weekNumber} weeks is amazing progress!` : '';
      return `Rhythm broken -${weekText} Start fresh tomorrow 🌅`;

    default:
      return '';
  }
}

/**
 * Validate that buffer day calculations are within expected bounds
 *
 * @param bufferDays - Current buffer day count
 * @throws Error if buffer days are invalid
 */
export function validateBufferDays(bufferDays: number): void {
  if (bufferDays < 0) {
    throw new Error('Buffer days cannot be negative');
  }
  if (bufferDays > MAX_BUFFER_DAYS) {
    throw new Error(`Buffer days cannot exceed ${MAX_BUFFER_DAYS}`);
  }
}

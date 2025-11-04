/**
 * Week Calculation Utilities
 *
 * These functions handle all date math related to weekly tracking.
 * Weeks start on Monday by default (can be configured in settings).
 */

import { DayOfWeek } from '../types/models';

/**
 * Interface for week range with start and end dates
 */
export interface WeekRange {
  start: Date; // Monday 00:00:00
  end: Date; // Sunday 23:59:59
  weekNumber?: number; // Optional week number relative to habit start
}

/**
 * Get the start and end dates for a given week
 *
 * @param date - Any date within the week
 * @param weekStartsOn - Day the week starts on (default: Monday = 0)
 * @returns WeekRange object with start (Monday) and end (Sunday) dates
 *
 * @example
 * const week = getWeekRange(new Date('2025-01-15')); // Wednesday
 * // Returns: { start: Mon Jan 13, end: Sun Jan 19 }
 */
export function getWeekRange(
  date: Date,
  weekStartsOn: DayOfWeek = DayOfWeek.Monday
): WeekRange {
  const inputDate = new Date(date);

  // Get day of week (0 = Sunday in JS, need to convert to our system)
  const jsDay = inputDate.getDay();
  // Convert JS day (0=Sun) to our day (0=Mon)
  const ourDay = jsDay === 0 ? 6 : jsDay - 1;

  // Calculate how many days to go back to reach week start
  const daysToWeekStart = (ourDay - weekStartsOn + 7) % 7;

  // Get week start (Monday at 00:00:00)
  const start = new Date(inputDate);
  start.setDate(inputDate.getDate() - daysToWeekStart);
  start.setHours(0, 0, 0, 0);

  // Get week end (Sunday at 23:59:59)
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

/**
 * Get the Monday of the week for a given date (as ISO string)
 *
 * @param date - Any date within the week
 * @returns ISO date string for Monday of that week (e.g., "2025-01-13")
 *
 * @example
 * getWeekStart(new Date('2025-01-15')); // "2025-01-13"
 */
export function getWeekStart(date: Date): string {
  const { start } = getWeekRange(date);
  return start.toISOString().split('T')[0];
}

/**
 * Calculate which week number a user is on for a specific habit
 *
 * Week 1 = the week the habit was created
 * Week 2 = the next week, etc.
 *
 * @param habitCreatedDate - When the habit was created
 * @param currentDate - The current date (or any date to check)
 * @returns Week number (1, 2, 3, ...)
 *
 * @example
 * const created = new Date('2025-01-06'); // Monday week 1
 * getWeekNumber(created, new Date('2025-01-06')); // 1
 * getWeekNumber(created, new Date('2025-01-15')); // 2
 * getWeekNumber(created, new Date('2025-01-22')); // 3
 */
export function getWeekNumber(
  habitCreatedDate: Date,
  currentDate: Date = new Date()
): number {
  const createdWeek = getWeekRange(habitCreatedDate);
  const currentWeek = getWeekRange(currentDate);

  // Calculate number of weeks between the two Mondays
  const diffMs = currentWeek.start.getTime() - createdWeek.start.getTime();
  const diffWeeks = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000));

  return diffWeeks + 1; // Week numbers start at 1, not 0
}

/**
 * Check if two dates are in the same week
 *
 * @param date1 - First date
 * @param date2 - Second date
 * @returns true if both dates are in the same week
 *
 * @example
 * isSameWeek(new Date('2025-01-13'), new Date('2025-01-19')); // true (same week)
 * isSameWeek(new Date('2025-01-12'), new Date('2025-01-13')); // false (different weeks)
 */
export function isSameWeek(date1: Date, date2: Date): boolean {
  const week1 = getWeekStart(date1);
  const week2 = getWeekStart(date2);
  return week1 === week2;
}

/**
 * Get all dates in a week range
 *
 * @param weekStart - Monday of the week (ISO string)
 * @returns Array of 7 ISO date strings [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
 *
 * @example
 * getDatesInWeek('2025-01-13');
 * // Returns: ['2025-01-13', '2025-01-14', ..., '2025-01-19']
 */
export function getDatesInWeek(weekStart: string): string[] {
  const monday = new Date(weekStart);
  const dates: string[] = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    dates.push(date.toISOString().split('T')[0]);
  }

  return dates;
}

/**
 * Get the current day of week index (0-6, Mon-Sun)
 *
 * @param date - Date to check
 * @returns Day index (0=Monday, 6=Sunday)
 */
export function getDayOfWeekIndex(date: Date): number {
  const jsDay = date.getDay();
  // Convert JS day (0=Sun, 1=Mon) to our day (0=Mon, 6=Sun)
  return jsDay === 0 ? 6 : jsDay - 1;
}

/**
 * Check if a date is in the past
 *
 * @param date - Date to check
 * @param compareDate - Date to compare against (default: today)
 * @returns true if date is before compareDate
 */
export function isPastDate(date: Date, compareDate: Date = new Date()): boolean {
  const dateStr = date.toISOString().split('T')[0];
  const compareStr = compareDate.toISOString().split('T')[0];
  return dateStr < compareStr;
}

/**
 * Check if a date is today
 *
 * @param date - Date to check
 * @returns true if date is today
 */
export function isToday(date: Date): boolean {
  const dateStr = date.toISOString().split('T')[0];
  const todayStr = new Date().toISOString().split('T')[0];
  return dateStr === todayStr;
}

/**
 * Format week range for display
 *
 * @param weekStart - Monday of the week (ISO string)
 * @returns Formatted string like "Jan 13 - Jan 19"
 */
export function formatWeekRange(weekStart: string): string {
  const start = new Date(weekStart);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const startStr = start.toLocaleDateString('en-US', options);
  const endStr = end.toLocaleDateString('en-US', options);

  return `${startStr} - ${endStr}`;
}

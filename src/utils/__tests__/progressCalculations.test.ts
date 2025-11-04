/**
 * Tests for Progress Calculation Utilities
 */

import {
  calculateWeekProgress,
  getWeekDayStatuses,
  generateWeeklyStats,
  wasCompletedOnDate,
  wasSkippedOnDate,
  getCurrentStreak,
  getLongestStreak,
  calculateOverallStats,
} from '../progressCalculations';
import { Completion, BufferDayHistory, Habit } from '../../types/models';

// Mock data
const mockHabit: Habit = {
  id: 'habit-1',
  categoryId: 'cat-1',
  name: 'Morning Meditation',
  frequency: 'daily',
  targetPerWeek: 7,
  reminderEnabled: true,
  createdAt: new Date('2025-01-06'),
};

const createCompletion = (
  habitId: string,
  date: string,
  completed: boolean
): Completion => ({
  id: `comp-${date}`,
  habitId,
  date,
  completed,
  timestamp: new Date(`${date}T08:00:00`),
});

describe('progressCalculations', () => {
  describe('calculateWeekProgress', () => {
    it('should count completions for the week', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true), // Mon
        createCompletion('habit-1', '2025-01-14', true), // Tue
        createCompletion('habit-1', '2025-01-15', true), // Wed
        createCompletion('habit-1', '2025-01-16', false), // Thu (skipped)
        createCompletion('habit-1', '2025-01-17', true), // Fri
      ];

      const progress = calculateWeekProgress('habit-1', '2025-01-13', completions);

      expect(progress.completions).toBe(4);
      expect(progress.completionDates).toHaveLength(4);
      expect(progress.skippedDates).toHaveLength(1);
    });

    it('should only include dates in the specified week', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-12', true), // Previous Sunday
        createCompletion('habit-1', '2025-01-13', true), // Monday
        createCompletion('habit-1', '2025-01-19', true), // Sunday
        createCompletion('habit-1', '2025-01-20', true), // Next Monday
      ];

      const progress = calculateWeekProgress('habit-1', '2025-01-13', completions);

      expect(progress.completions).toBe(2); // Only Mon and Sun of this week
      expect(progress.completionDates).toContain('2025-01-13');
      expect(progress.completionDates).toContain('2025-01-19');
    });

    it('should filter by habit ID', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true),
        createCompletion('habit-2', '2025-01-13', true),
        createCompletion('habit-1', '2025-01-14', true),
      ];

      const progress = calculateWeekProgress('habit-1', '2025-01-13', completions);

      expect(progress.completions).toBe(2);
    });

    it('should return empty arrays for no completions', () => {
      const progress = calculateWeekProgress('habit-1', '2025-01-13', []);

      expect(progress.completions).toBe(0);
      expect(progress.completionDates).toEqual([]);
      expect(progress.skippedDates).toEqual([]);
    });
  });

  describe('getWeekDayStatuses', () => {
    beforeEach(() => {
      // Mock current date to 2025-01-15 (Wednesday)
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-01-15T12:00:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should mark completed days correctly', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true), // Mon
        createCompletion('habit-1', '2025-01-14', true), // Tue
      ];

      const statuses = getWeekDayStatuses('2025-01-13', completions);

      expect(statuses[0]).toBe('completed'); // Mon
      expect(statuses[1]).toBe('completed'); // Tue
    });

    it('should mark skipped days correctly', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', false), // Mon (skipped)
      ];

      const statuses = getWeekDayStatuses('2025-01-13', completions);

      expect(statuses[0]).toBe('skipped'); // Mon
    });

    it('should mark missed days (past, no record) correctly', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true), // Mon
        // Tue missing
      ];

      const statuses = getWeekDayStatuses('2025-01-13', completions);

      expect(statuses[0]).toBe('completed'); // Mon
      expect(statuses[1]).toBe('missed'); // Tue (past, no record)
    });

    it('should mark today as none if not completed', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true), // Mon
      ];

      const statuses = getWeekDayStatuses('2025-01-13', completions);

      expect(statuses[2]).toBe('none'); // Wed (today, not completed)
    });

    it('should mark future days correctly', () => {
      const completions: Completion[] = [];

      const statuses = getWeekDayStatuses('2025-01-13', completions);

      expect(statuses[3]).toBe('future'); // Thu
      expect(statuses[6]).toBe('future'); // Sun
    });
  });

  describe('wasCompletedOnDate', () => {
    it('should return true when habit was completed on date', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true),
      ];

      expect(wasCompletedOnDate('habit-1', '2025-01-13', completions)).toBe(true);
    });

    it('should return false when habit was skipped on date', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', false),
      ];

      expect(wasCompletedOnDate('habit-1', '2025-01-13', completions)).toBe(false);
    });

    it('should return false when no record exists', () => {
      expect(wasCompletedOnDate('habit-1', '2025-01-13', [])).toBe(false);
    });
  });

  describe('wasSkippedOnDate', () => {
    it('should return true when habit was skipped on date', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', false),
      ];

      expect(wasSkippedOnDate('habit-1', '2025-01-13', completions)).toBe(true);
    });

    it('should return false when habit was completed on date', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true),
      ];

      expect(wasSkippedOnDate('habit-1', '2025-01-13', completions)).toBe(false);
    });

    it('should return false when no record exists', () => {
      expect(wasSkippedOnDate('habit-1', '2025-01-13', [])).toBe(false);
    });
  });

  describe('getCurrentStreak', () => {
    it('should return 0 for empty history', () => {
      expect(getCurrentStreak([])).toBe(0);
    });

    it('should count consecutive weeks without breaks', () => {
      const history: BufferDayHistory[] = [
        {
          id: '1',
          habitId: 'h1',
          weekStart: '2025-01-06',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: 1,
          rhythmBroken: false,
        },
        {
          id: '2',
          habitId: 'h1',
          weekStart: '2025-01-13',
          daysEarned: 1,
          daysUsed: 0,
          completions: 6,
          target: 7,
          weekNumber: 2,
          rhythmBroken: false,
        },
        {
          id: '3',
          habitId: 'h1',
          weekStart: '2025-01-20',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: 3,
          rhythmBroken: false,
        },
      ];

      expect(getCurrentStreak(history)).toBe(3);
    });

    it('should stop counting at broken rhythm', () => {
      const history: BufferDayHistory[] = [
        {
          id: '1',
          habitId: 'h1',
          weekStart: '2025-01-06',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: 1,
          rhythmBroken: false,
        },
        {
          id: '2',
          habitId: 'h1',
          weekStart: '2025-01-13',
          daysEarned: -1,
          daysUsed: 0,
          completions: 3,
          target: 7,
          weekNumber: 2,
          rhythmBroken: true, // Broken here
        },
        {
          id: '3',
          habitId: 'h1',
          weekStart: '2025-01-20',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: 3,
          rhythmBroken: false,
        },
      ];

      expect(getCurrentStreak(history)).toBe(1); // Only week 3
    });
  });

  describe('getLongestStreak', () => {
    it('should return 0 for empty history', () => {
      expect(getLongestStreak([])).toBe(0);
    });

    it('should find the longest consecutive streak', () => {
      const history: BufferDayHistory[] = [
        { id: '1', habitId: 'h1', weekStart: '2025-01-06', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 1, rhythmBroken: false },
        { id: '2', habitId: 'h1', weekStart: '2025-01-13', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 2, rhythmBroken: false },
        { id: '3', habitId: 'h1', weekStart: '2025-01-20', daysEarned: -1, daysUsed: 0, completions: 3, target: 7, weekNumber: 3, rhythmBroken: true }, // Break
        { id: '4', habitId: 'h1', weekStart: '2025-01-27', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 4, rhythmBroken: false },
      ];

      expect(getLongestStreak(history)).toBe(2); // Weeks 1-2
    });

    it('should return current streak if no breaks', () => {
      const history: BufferDayHistory[] = [
        { id: '1', habitId: 'h1', weekStart: '2025-01-06', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 1, rhythmBroken: false },
        { id: '2', habitId: 'h1', weekStart: '2025-01-13', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 2, rhythmBroken: false },
        { id: '3', habitId: 'h1', weekStart: '2025-01-20', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 3, rhythmBroken: false },
      ];

      expect(getLongestStreak(history)).toBe(3);
    });
  });

  describe('calculateOverallStats', () => {
    it('should calculate all statistics correctly', () => {
      const history: BufferDayHistory[] = [
        { id: '1', habitId: 'h1', weekStart: '2025-01-06', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 1, rhythmBroken: false },
        { id: '2', habitId: 'h1', weekStart: '2025-01-13', daysEarned: 1, daysUsed: 0, completions: 6, target: 7, weekNumber: 2, rhythmBroken: false },
        { id: '3', habitId: 'h1', weekStart: '2025-01-20', daysEarned: -1, daysUsed: 0, completions: 3, target: 7, weekNumber: 3, rhythmBroken: true },
        { id: '4', habitId: 'h1', weekStart: '2025-01-27', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 4, rhythmBroken: false },
      ];

      const stats = calculateOverallStats(history);

      expect(stats.totalWeeks).toBe(4);
      expect(stats.completedWeeks).toBe(3);
      expect(stats.brokenWeeks).toBe(1);
      expect(stats.currentStreak).toBe(1); // Week 4
      expect(stats.longestStreak).toBe(2); // Weeks 1-2
      expect(stats.totalCompletions).toBe(23); // 7+6+3+7
      expect(stats.averageCompletionsPerWeek).toBe(5.8); // 23/4 = 5.75, rounded
    });

    it('should handle empty history', () => {
      const stats = calculateOverallStats([]);

      expect(stats.totalWeeks).toBe(0);
      expect(stats.completedWeeks).toBe(0);
      expect(stats.brokenWeeks).toBe(0);
      expect(stats.currentStreak).toBe(0);
      expect(stats.longestStreak).toBe(0);
      expect(stats.totalCompletions).toBe(0);
      expect(stats.averageCompletionsPerWeek).toBe(0);
    });
  });

  describe('generateWeeklyStats', () => {
    it('should generate complete weekly stats', () => {
      const completions: Completion[] = [
        createCompletion('habit-1', '2025-01-13', true),
        createCompletion('habit-1', '2025-01-14', true),
        createCompletion('habit-1', '2025-01-15', true),
        createCompletion('habit-1', '2025-01-16', true),
        createCompletion('habit-1', '2025-01-17', true),
      ];

      const bufferHistory: BufferDayHistory[] = [
        {
          id: '1',
          habitId: 'habit-1',
          weekStart: '2025-01-13',
          daysEarned: 0,
          daysUsed: 0,
          completions: 5,
          target: 7,
          weekNumber: 2,
          rhythmBroken: false,
        },
      ];

      const stats = generateWeeklyStats(
        mockHabit,
        '2025-01-13',
        2,
        completions,
        bufferHistory
      );

      expect(stats.habitId).toBe('habit-1');
      expect(stats.weekStart).toBe('2025-01-13');
      expect(stats.weekNumber).toBe(2);
      expect(stats.completions).toBe(5);
      expect(stats.target).toBe(7);
      expect(stats.completionRate).toBe(71);
      expect(stats.status).toBe('good');
    });
  });
});

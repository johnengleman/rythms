/**
 * Real-World Buffer Day Scenarios
 *
 * These tests demonstrate how buffer days work in practice
 * with realistic multi-week scenarios.
 */

import {
  shouldEarnBufferDays,
  getCurrentBufferDays,
  shouldBreakRhythm,
} from '../bufferDayCalculations';
import { BufferDayHistory } from '../../types/models';

describe('Buffer Day Real-World Scenarios', () => {
  describe('Scenario 1: Perfect Start - Building Buffer Days', () => {
    it('should accumulate buffer days with consistent performance', () => {
      const history: BufferDayHistory[] = [];

      // Week 1: Perfect 7/7 → Earn 2 buffer days
      const week1: BufferDayHistory = {
        id: '1',
        habitId: 'meditation',
        weekStart: '2025-01-06',
        daysEarned: shouldEarnBufferDays(7, 7),
        daysUsed: 0,
        completions: 7,
        target: 7,
        weekNumber: 1,
        rhythmBroken: false,
      };
      history.push(week1);
      expect(week1.daysEarned).toBe(2);
      expect(getCurrentBufferDays(history)).toBe(2);

      // Week 2: Perfect 7/7 → Earn 2 more buffer days (total: 4)
      const week2: BufferDayHistory = {
        id: '2',
        habitId: 'meditation',
        weekStart: '2025-01-13',
        daysEarned: shouldEarnBufferDays(7, 7),
        daysUsed: 0,
        completions: 7,
        target: 7,
        weekNumber: 2,
        rhythmBroken: false,
      };
      history.push(week2);
      expect(week2.daysEarned).toBe(2);
      expect(getCurrentBufferDays(history)).toBe(4);

      // Week 3: Great 6/7 → Earn 1 more buffer day (total: 5, capped at max)
      const week3: BufferDayHistory = {
        id: '3',
        habitId: 'meditation',
        weekStart: '2025-01-20',
        daysEarned: shouldEarnBufferDays(6, 7),
        daysUsed: 0,
        completions: 6,
        target: 7,
        weekNumber: 3,
        rhythmBroken: false,
      };
      history.push(week3);
      expect(week3.daysEarned).toBe(1);
      expect(getCurrentBufferDays(history)).toBe(5); // Capped at max
    });
  });

  describe('Scenario 2: Using Buffer Days - Protected Skip', () => {
    it('should use buffer days when skipping and maintain rhythm', () => {
      const history: BufferDayHistory[] = [
        // Week 1-3: Built up 5 buffer days
        {
          id: '1',
          habitId: 'exercise',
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
          habitId: 'exercise',
          weekStart: '2025-01-13',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: 2,
          rhythmBroken: false,
        },
        {
          id: '3',
          habitId: 'exercise',
          weekStart: '2025-01-20',
          daysEarned: 1,
          daysUsed: 0,
          completions: 6,
          target: 7,
          weekNumber: 3,
          rhythmBroken: false,
        },
      ];

      expect(getCurrentBufferDays(history)).toBe(5);

      // Week 4: Sick week - only completed 3 days, skip 4 days
      // Have 5 buffer days, so can cover the skip
      const skips = 4;
      const currentBuffer = getCurrentBufferDays(history);

      const week4: BufferDayHistory = {
        id: '4',
        habitId: 'exercise',
        weekStart: '2025-01-27',
        daysEarned: shouldEarnBufferDays(3, 7), // -1 for below target
        daysUsed: skips, // Use 4 buffer days
        completions: 3,
        target: 7,
        weekNumber: 4,
        rhythmBroken: shouldBreakRhythm(skips, currentBuffer), // false (have enough)
      };

      history.push(week4);

      expect(week4.rhythmBroken).toBe(false); // Rhythm maintained
      expect(week4.daysEarned).toBe(-1); // Lost 1 for poor performance
      expect(week4.daysUsed).toBe(4); // Used 4 buffer days
      expect(getCurrentBufferDays(history)).toBe(0); // 5 - 4 - 1 = 0
    });
  });

  describe('Scenario 3: Rhythm Break - Insufficient Buffer Days', () => {
    it('should break rhythm when not enough buffer days', () => {
      const history: BufferDayHistory[] = [
        // Week 1: Build 2 buffer days
        {
          id: '1',
          habitId: 'reading',
          weekStart: '2025-01-06',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: 1,
          rhythmBroken: false,
        },
      ];

      expect(getCurrentBufferDays(history)).toBe(2);

      // Week 2: Bad week - only 2 completions, skip 5 days
      // Only have 2 buffer days → Not enough → Rhythm breaks
      const skips = 5;
      const currentBuffer = getCurrentBufferDays(history);

      const week2: BufferDayHistory = {
        id: '2',
        habitId: 'reading',
        weekStart: '2025-01-13',
        daysEarned: shouldEarnBufferDays(2, 7), // -1
        daysUsed: Math.min(skips, currentBuffer), // Can only use 2
        completions: 2,
        target: 7,
        weekNumber: 2,
        rhythmBroken: shouldBreakRhythm(skips, currentBuffer), // true
      };

      history.push(week2);

      expect(week2.rhythmBroken).toBe(true); // Rhythm broken!
      expect(week2.daysUsed).toBe(2); // Used all available
      expect(getCurrentBufferDays(history)).toBe(0); // All used, plus lost 1
    });
  });

  describe('Scenario 4: Recovery After Breaking Rhythm', () => {
    it('should reset week number but allow rebuilding', () => {
      const history: BufferDayHistory[] = [
        // Weeks 1-5: Good streak
        {
          id: '1',
          habitId: 'writing',
          weekStart: '2025-01-06',
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
          target: 5,
          weekNumber: 1,
          rhythmBroken: false,
        },
        {
          id: '2',
          habitId: 'writing',
          weekStart: '2025-01-13',
          daysEarned: 2,
          daysUsed: 0,
          completions: 5,
          target: 5,
          weekNumber: 2,
          rhythmBroken: false,
        },
        {
          id: '3',
          habitId: 'writing',
          weekStart: '2025-01-20',
          daysEarned: 1,
          daysUsed: 0,
          completions: 4,
          target: 5,
          weekNumber: 3,
          rhythmBroken: false,
        },
        {
          id: '4',
          habitId: 'writing',
          weekStart: '2025-01-27',
          daysEarned: 2,
          daysUsed: 1,
          completions: 5,
          target: 5,
          weekNumber: 4,
          rhythmBroken: false,
        },
        {
          id: '5',
          habitId: 'writing',
          weekStart: '2025-02-03',
          daysEarned: 0,
          daysUsed: 0,
          completions: 3,
          target: 5,
          weekNumber: 5,
          rhythmBroken: false,
        },
        // Week 6: Break (only 1 completion, no buffer days)
        {
          id: '6',
          habitId: 'writing',
          weekStart: '2025-02-10',
          daysEarned: -1,
          daysUsed: 0,
          completions: 1,
          target: 5,
          weekNumber: 6,
          rhythmBroken: true, // BROKEN
        },
      ];

      // After break, user can start fresh
      // Week "1" again (restarted)
      const week7: BufferDayHistory = {
        id: '7',
        habitId: 'writing',
        weekStart: '2025-02-17',
        daysEarned: shouldEarnBufferDays(5, 5),
        daysUsed: 0,
        completions: 5,
        target: 5,
        weekNumber: 1, // Restarted at week 1
        rhythmBroken: false,
      };

      history.push(week7);

      expect(week7.daysEarned).toBe(2); // Fresh start, earning buffer again
      expect(getCurrentBufferDays(history)).toBe(2); // Building back up
    });
  });

  describe('Scenario 5: Custom Frequency - "Most Days" (5x/week)', () => {
    it('should apply buffer day rules based on custom target', () => {
      const target = 5; // "Most days" frequency

      const history: BufferDayHistory[] = [];

      // Week 1: 5/7 completions = met target exactly → +2 buffer days
      const week1: BufferDayHistory = {
        id: '1',
        habitId: 'yoga',
        weekStart: '2025-01-06',
        daysEarned: shouldEarnBufferDays(5, target),
        daysUsed: 0,
        completions: 5,
        target,
        weekNumber: 1,
        rhythmBroken: false,
      };
      history.push(week1);
      expect(week1.daysEarned).toBe(2); // Met target

      // Week 2: 4/7 completions = target-1 → +1 buffer day
      const week2: BufferDayHistory = {
        id: '2',
        habitId: 'yoga',
        weekStart: '2025-01-13',
        daysEarned: shouldEarnBufferDays(4, target),
        daysUsed: 0,
        completions: 4,
        target,
        weekNumber: 2,
        rhythmBroken: false,
      };
      history.push(week2);
      expect(week2.daysEarned).toBe(1); // Target-1

      // Week 3: 3/7 completions = target-2 → 0 buffer days
      const week3: BufferDayHistory = {
        id: '3',
        habitId: 'yoga',
        weekStart: '2025-01-20',
        daysEarned: shouldEarnBufferDays(3, target),
        daysUsed: 0,
        completions: 3,
        target,
        weekNumber: 3,
        rhythmBroken: false,
      };
      history.push(week3);
      expect(week3.daysEarned).toBe(0); // Target-2

      // Week 4: 2/7 completions = <target-2 → -1 buffer day
      const week4: BufferDayHistory = {
        id: '4',
        habitId: 'yoga',
        weekStart: '2025-01-27',
        daysEarned: shouldEarnBufferDays(2, target),
        daysUsed: 0,
        completions: 2,
        target,
        weekNumber: 4,
        rhythmBroken: false,
      };
      history.push(week4);
      expect(week4.daysEarned).toBe(-1); // Below target-2

      expect(getCurrentBufferDays(history)).toBe(2); // 2 + 1 + 0 - 1 = 2
    });
  });

  describe('Scenario 6: Maximum Buffer Days Cap', () => {
    it('should not accumulate more than 5 buffer days', () => {
      const history: BufferDayHistory[] = [];

      // Build up to max (5 buffer days) over 3 weeks
      for (let i = 1; i <= 3; i++) {
        const week: BufferDayHistory = {
          id: `${i}`,
          habitId: 'journaling',
          weekStart: `2025-01-${6 + (i - 1) * 7}`.padStart(11, '0'),
          daysEarned: 2, // Perfect weeks
          daysUsed: 0,
          completions: 7,
          target: 7,
          weekNumber: i,
          rhythmBroken: false,
        };
        history.push(week);
      }

      expect(getCurrentBufferDays(history)).toBe(5); // Capped at 5, not 6

      // Week 4: Another perfect week, but can't earn more
      const week4: BufferDayHistory = {
        id: '4',
        habitId: 'journaling',
        weekStart: '2025-01-27',
        daysEarned: 2,
        daysUsed: 0,
        completions: 7,
        target: 7,
        weekNumber: 4,
        rhythmBroken: false,
      };
      history.push(week4);

      // Still capped at 5
      expect(getCurrentBufferDays(history)).toBe(5);

      // Now use 2 buffer days
      const week5: BufferDayHistory = {
        id: '5',
        habitId: 'journaling',
        weekStart: '2025-02-03',
        daysEarned: 0,
        daysUsed: 2,
        completions: 5,
        target: 7,
        weekNumber: 5,
        rhythmBroken: false,
      };
      history.push(week5);

      expect(getCurrentBufferDays(history)).toBe(3); // 5 - 2 = 3
    });
  });

  describe('Scenario 7: The Comeback Story', () => {
    it('should show a realistic user journey over 12 weeks', () => {
      const history: BufferDayHistory[] = [
        // Weeks 1-3: Strong start
        { id: '1', habitId: 'exercise', weekStart: '2025-01-06', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 1, rhythmBroken: false },
        { id: '2', habitId: 'exercise', weekStart: '2025-01-13', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 2, rhythmBroken: false },
        { id: '3', habitId: 'exercise', weekStart: '2025-01-20', daysEarned: 1, daysUsed: 0, completions: 6, target: 7, weekNumber: 3, rhythmBroken: false },
        // Buffer: 5 days

        // Week 4: Busy week, use some buffer
        { id: '4', habitId: 'exercise', weekStart: '2025-01-27', daysEarned: 0, daysUsed: 2, completions: 5, target: 7, weekNumber: 4, rhythmBroken: false },
        // Buffer: 3 days (5 - 2)

        // Weeks 5-6: Recovery
        { id: '5', habitId: 'exercise', weekStart: '2025-02-03', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 5, rhythmBroken: false },
        { id: '6', habitId: 'exercise', weekStart: '2025-02-10', daysEarned: 1, daysUsed: 0, completions: 6, target: 7, weekNumber: 6, rhythmBroken: false },
        // Buffer: 5 days (capped)

        // Week 7: Vacation - big skip
        { id: '7', habitId: 'exercise', weekStart: '2025-02-17', daysEarned: -1, daysUsed: 5, completions: 2, target: 7, weekNumber: 7, rhythmBroken: true },
        // Rhythm BROKEN (tried to skip too many days)
        // Buffer: 0 days

        // Week 8: Fresh start (week 1 again)
        { id: '8', habitId: 'exercise', weekStart: '2025-02-24', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 1, rhythmBroken: false },
        { id: '9', habitId: 'exercise', weekStart: '2025-03-03', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 2, rhythmBroken: false },
        { id: '10', habitId: 'exercise', weekStart: '2025-03-10', daysEarned: 2, daysUsed: 0, completions: 7, target: 7, weekNumber: 3, rhythmBroken: false },
        // Buffer: 5 days (back to max!)
      ];

      // Verify the journey
      expect(history[0].rhythmBroken).toBe(false);
      expect(history[6].rhythmBroken).toBe(true); // Week 7 broken
      expect(history[7].weekNumber).toBe(1); // Restarted
      expect(getCurrentBufferDays(history)).toBe(5); // Fully recovered
    });
  });
});

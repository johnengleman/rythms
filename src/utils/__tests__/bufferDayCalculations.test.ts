/**
 * Tests for Buffer Day Calculation Utilities
 */

import {
  shouldEarnBufferDays,
  getCurrentBufferDays,
  canUseBufferDay,
  calculateBufferDaysToUse,
  shouldBreakRhythm,
  calculateWeekStatus,
  calculateCompletionRate,
  getBufferDayMessage,
  validateBufferDays,
} from '../bufferDayCalculations';
import { BufferDayHistory } from '../../types/models';

describe('bufferDayCalculations', () => {
  describe('shouldEarnBufferDays', () => {
    describe('perfect performance (7/7 daily target)', () => {
      it('should earn 2 buffer days for 7/7 completions', () => {
        expect(shouldEarnBufferDays(7, 7)).toBe(2);
      });

      it('should earn 2 buffer days for meeting target exactly', () => {
        expect(shouldEarnBufferDays(5, 5)).toBe(2); // "Most days" target met
        expect(shouldEarnBufferDays(3, 3)).toBe(2); // "Several times" target met
        expect(shouldEarnBufferDays(1, 1)).toBe(2); // "Weekly" target met
      });

      it('should earn 2 buffer days for exceeding target', () => {
        expect(shouldEarnBufferDays(6, 5)).toBe(2); // Exceeded "most days"
        expect(shouldEarnBufferDays(4, 3)).toBe(2); // Exceeded "several times"
      });
    });

    describe('great performance (6/7 or target-1)', () => {
      it('should earn 1 buffer day for 6/7 completions', () => {
        expect(shouldEarnBufferDays(6, 7)).toBe(1);
      });

      it('should earn 1 buffer day for target-1', () => {
        expect(shouldEarnBufferDays(4, 5)).toBe(1); // "Most days" - 1
        expect(shouldEarnBufferDays(2, 3)).toBe(1); // "Several times" - 1
        expect(shouldEarnBufferDays(0, 1)).toBe(1); // "Weekly" - 1
      });
    });

    describe('good performance (5/7 or target-2)', () => {
      it('should earn 0 buffer days for 5/7 completions', () => {
        expect(shouldEarnBufferDays(5, 7)).toBe(0);
      });

      it('should earn 0 buffer days for target-2', () => {
        expect(shouldEarnBufferDays(3, 5)).toBe(0); // "Most days" - 2
        expect(shouldEarnBufferDays(1, 3)).toBe(0); // "Several times" - 2
      });
    });

    describe('below target performance', () => {
      it('should lose 1 buffer day for <5 completions', () => {
        expect(shouldEarnBufferDays(4, 7)).toBe(-1);
        expect(shouldEarnBufferDays(3, 7)).toBe(-1);
        expect(shouldEarnBufferDays(0, 7)).toBe(-1);
      });

      it('should lose 1 buffer day for <target-2', () => {
        expect(shouldEarnBufferDays(2, 5)).toBe(-1); // "Most days" < target-2
        expect(shouldEarnBufferDays(0, 3)).toBe(-1); // "Several times" < target-2
      });
    });

    describe('edge cases', () => {
      it('should handle 0 completions', () => {
        expect(shouldEarnBufferDays(0, 7)).toBe(-1);
      });

      it('should handle custom target of 1', () => {
        expect(shouldEarnBufferDays(1, 1)).toBe(2); // Met target
        expect(shouldEarnBufferDays(0, 1)).toBe(1); // Target-1
      });
    });
  });

  describe('getCurrentBufferDays', () => {
    it('should return 0 for empty history', () => {
      expect(getCurrentBufferDays([])).toBe(0);
    });

    it('should sum earned buffer days', () => {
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
      ];

      expect(getCurrentBufferDays(history)).toBe(3); // 2 + 1
    });

    it('should subtract used buffer days', () => {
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
          daysEarned: 2,
          daysUsed: 1,
          completions: 6,
          target: 7,
          weekNumber: 2,
          rhythmBroken: false,
        },
      ];

      expect(getCurrentBufferDays(history)).toBe(3); // 2 + 2 - 1
    });

    it('should cap at MAX_BUFFER_DAYS (5)', () => {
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
          daysEarned: 2,
          daysUsed: 0,
          completions: 7,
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

      expect(getCurrentBufferDays(history)).toBe(5); // Capped at 5, not 6
    });

    it('should not go below 0', () => {
      const history: BufferDayHistory[] = [
        {
          id: '1',
          habitId: 'h1',
          weekStart: '2025-01-06',
          daysEarned: 1,
          daysUsed: 3,
          completions: 4,
          target: 7,
          weekNumber: 1,
          rhythmBroken: true,
        },
      ];

      expect(getCurrentBufferDays(history)).toBe(0); // Not -2
    });
  });

  describe('canUseBufferDay', () => {
    it('should return true when buffer days available', () => {
      expect(canUseBufferDay(1)).toBe(true);
      expect(canUseBufferDay(5)).toBe(true);
    });

    it('should return false when no buffer days', () => {
      expect(canUseBufferDay(0)).toBe(false);
    });
  });

  describe('calculateBufferDaysToUse', () => {
    it('should use buffer days when available', () => {
      expect(calculateBufferDaysToUse(1, 3)).toBe(1); // Skip 1, have 3
      expect(calculateBufferDaysToUse(2, 5)).toBe(2); // Skip 2, have 5
    });

    it('should use all available buffer days if not enough', () => {
      expect(calculateBufferDaysToUse(3, 1)).toBe(1); // Skip 3, only have 1
      expect(calculateBufferDaysToUse(5, 2)).toBe(2); // Skip 5, only have 2
    });

    it('should return 0 when no buffer days', () => {
      expect(calculateBufferDaysToUse(1, 0)).toBe(0);
      expect(calculateBufferDaysToUse(3, 0)).toBe(0);
    });
  });

  describe('shouldBreakRhythm', () => {
    it('should break rhythm when skips exceed buffer days', () => {
      expect(shouldBreakRhythm(2, 1)).toBe(true); // Skip 2, have 1
      expect(shouldBreakRhythm(5, 2)).toBe(true); // Skip 5, have 2
    });

    it('should not break rhythm when buffer days cover skips', () => {
      expect(shouldBreakRhythm(1, 2)).toBe(false); // Skip 1, have 2
      expect(shouldBreakRhythm(2, 3)).toBe(false); // Skip 2, have 3
    });

    it('should not break rhythm when exact match', () => {
      expect(shouldBreakRhythm(2, 2)).toBe(false);
    });

    it('should not break rhythm when no skips', () => {
      expect(shouldBreakRhythm(0, 0)).toBe(false);
      expect(shouldBreakRhythm(0, 5)).toBe(false);
    });
  });

  describe('calculateWeekStatus', () => {
    it('should return "broken" when rhythm broken', () => {
      expect(calculateWeekStatus(3, 7, 0, true)).toBe('broken');
    });

    it('should return "protected" when buffer days used', () => {
      expect(calculateWeekStatus(6, 7, 1, false)).toBe('protected');
    });

    it('should return "strong" for perfect completion', () => {
      expect(calculateWeekStatus(7, 7, 0, false)).toBe('strong');
      expect(calculateWeekStatus(5, 5, 0, false)).toBe('strong'); // Met target
    });

    it('should return "good" for meeting target without buffer', () => {
      expect(calculateWeekStatus(6, 7, 0, false)).toBe('good');
      expect(calculateWeekStatus(4, 5, 0, false)).toBe('good');
    });
  });

  describe('calculateCompletionRate', () => {
    it('should calculate percentage correctly', () => {
      expect(calculateCompletionRate(7, 7)).toBe(100);
      expect(calculateCompletionRate(5, 7)).toBe(71);
      expect(calculateCompletionRate(3, 5)).toBe(60);
    });

    it('should handle 0 target', () => {
      expect(calculateCompletionRate(5, 0)).toBe(0);
    });

    it('should round to nearest integer', () => {
      expect(calculateCompletionRate(2, 3)).toBe(67); // 66.666...
    });
  });

  describe('getBufferDayMessage', () => {
    it('should return encouraging message for earning 2 buffer days', () => {
      const msg = getBufferDayMessage('earned', 2);
      expect(msg).toContain('Perfect week');
      expect(msg).toContain('2 grace days');
    });

    it('should return encouraging message for earning 1 buffer day', () => {
      const msg = getBufferDayMessage('earned', 1);
      expect(msg).toContain('Great week');
      expect(msg).toContain('1 grace day');
    });

    it('should return encouraging message for 0 buffer days', () => {
      const msg = getBufferDayMessage('earned', 0);
      expect(msg).toContain('Good week');
    });

    it('should return message for using buffer days', () => {
      const msg = getBufferDayMessage('used', 1);
      expect(msg).toContain('protected');
      expect(msg).toContain('1 grace day');
    });

    it('should return message for broken rhythm', () => {
      const msg = getBufferDayMessage('broken', 0, 5);
      expect(msg).toContain('Rhythm broken');
      expect(msg).toContain('5 weeks');
    });
  });

  describe('validateBufferDays', () => {
    it('should not throw for valid buffer days', () => {
      expect(() => validateBufferDays(0)).not.toThrow();
      expect(() => validateBufferDays(3)).not.toThrow();
      expect(() => validateBufferDays(5)).not.toThrow();
    });

    it('should throw for negative buffer days', () => {
      expect(() => validateBufferDays(-1)).toThrow('cannot be negative');
    });

    it('should throw for buffer days exceeding max', () => {
      expect(() => validateBufferDays(6)).toThrow('cannot exceed 5');
      expect(() => validateBufferDays(10)).toThrow('cannot exceed 5');
    });
  });
});

/**
 * Tests for Week Calculation Utilities
 */

import {
  getWeekRange,
  getWeekStart,
  getWeekNumber,
  isSameWeek,
  getDatesInWeek,
  getDayOfWeekIndex,
  isPastDate,
  isToday,
  formatWeekRange,
} from '../weekCalculations';
import { DayOfWeek } from '../../types/models';

describe('weekCalculations', () => {
  describe('getWeekRange', () => {
    it('should return correct week range for a Monday', () => {
      const monday = new Date('2025-01-13'); // Monday
      const range = getWeekRange(monday);

      expect(range.start.toISOString().split('T')[0]).toBe('2025-01-13');
      expect(range.end.toISOString().split('T')[0]).toBe('2025-01-19');
    });

    it('should return correct week range for a Wednesday', () => {
      const wednesday = new Date('2025-01-15'); // Wednesday
      const range = getWeekRange(wednesday);

      expect(range.start.toISOString().split('T')[0]).toBe('2025-01-13');
      expect(range.end.toISOString().split('T')[0]).toBe('2025-01-19');
    });

    it('should return correct week range for a Sunday', () => {
      const sunday = new Date('2025-01-19'); // Sunday
      const range = getWeekRange(sunday);

      expect(range.start.toISOString().split('T')[0]).toBe('2025-01-13');
      expect(range.end.toISOString().split('T')[0]).toBe('2025-01-19');
    });

    it('should set start time to 00:00:00', () => {
      const date = new Date('2025-01-15T15:30:00');
      const range = getWeekRange(date);

      expect(range.start.getHours()).toBe(0);
      expect(range.start.getMinutes()).toBe(0);
      expect(range.start.getSeconds()).toBe(0);
    });

    it('should set end time to 23:59:59', () => {
      const date = new Date('2025-01-15T15:30:00');
      const range = getWeekRange(date);

      expect(range.end.getHours()).toBe(23);
      expect(range.end.getMinutes()).toBe(59);
      expect(range.end.getSeconds()).toBe(59);
    });

    it('should handle week crossing month boundary', () => {
      const date = new Date('2025-01-30'); // Thursday
      const range = getWeekRange(date);

      expect(range.start.toISOString().split('T')[0]).toBe('2025-01-27');
      expect(range.end.toISOString().split('T')[0]).toBe('2025-02-02');
    });

    it('should handle week crossing year boundary', () => {
      const date = new Date('2025-01-01'); // Wednesday
      const range = getWeekRange(date);

      expect(range.start.toISOString().split('T')[0]).toBe('2024-12-30');
      expect(range.end.toISOString().split('T')[0]).toBe('2025-01-05');
    });
  });

  describe('getWeekStart', () => {
    it('should return ISO string for Monday of the week', () => {
      const wednesday = new Date('2025-01-15');
      const weekStart = getWeekStart(wednesday);

      expect(weekStart).toBe('2025-01-13');
    });

    it('should return same date if input is Monday', () => {
      const monday = new Date('2025-01-13');
      const weekStart = getWeekStart(monday);

      expect(weekStart).toBe('2025-01-13');
    });
  });

  describe('getWeekNumber', () => {
    it('should return 1 for the creation week', () => {
      const created = new Date('2025-01-13'); // Monday
      const current = new Date('2025-01-15'); // Wednesday same week

      expect(getWeekNumber(created, current)).toBe(1);
    });

    it('should return 2 for the second week', () => {
      const created = new Date('2025-01-13'); // Monday week 1
      const current = new Date('2025-01-20'); // Monday week 2

      expect(getWeekNumber(created, current)).toBe(2);
    });

    it('should return 3 for the third week', () => {
      const created = new Date('2025-01-13'); // Monday week 1
      const current = new Date('2025-01-29'); // Wednesday week 3

      expect(getWeekNumber(created, current)).toBe(3);
    });

    it('should handle habit created mid-week', () => {
      const created = new Date('2025-01-15'); // Wednesday week 1
      const current = new Date('2025-01-22'); // Wednesday week 2

      expect(getWeekNumber(created, current)).toBe(2);
    });

    it('should handle habit created on Sunday', () => {
      const created = new Date('2025-01-19'); // Sunday
      const current = new Date('2025-01-20'); // Monday (next week)

      expect(getWeekNumber(created, current)).toBe(2);
    });

    it('should return correct week number after many weeks', () => {
      const created = new Date('2025-01-13');
      const current = new Date('2025-03-10'); // ~8 weeks later

      const weekNum = getWeekNumber(created, current);
      expect(weekNum).toBeGreaterThan(7);
      expect(weekNum).toBeLessThan(10);
    });
  });

  describe('isSameWeek', () => {
    it('should return true for dates in the same week', () => {
      const monday = new Date('2025-01-13');
      const friday = new Date('2025-01-17');

      expect(isSameWeek(monday, friday)).toBe(true);
    });

    it('should return false for dates in different weeks', () => {
      const sunday = new Date('2025-01-12'); // Previous Sunday
      const monday = new Date('2025-01-13'); // Next Monday

      expect(isSameWeek(sunday, monday)).toBe(false);
    });

    it('should return true for the same date', () => {
      const date = new Date('2025-01-15');

      expect(isSameWeek(date, date)).toBe(true);
    });
  });

  describe('getDatesInWeek', () => {
    it('should return 7 dates starting from Monday', () => {
      const dates = getDatesInWeek('2025-01-13');

      expect(dates).toHaveLength(7);
      expect(dates[0]).toBe('2025-01-13'); // Monday
      expect(dates[6]).toBe('2025-01-19'); // Sunday
    });

    it('should return consecutive dates', () => {
      const dates = getDatesInWeek('2025-01-13');

      for (let i = 1; i < dates.length; i++) {
        const prev = new Date(dates[i - 1]);
        const curr = new Date(dates[i]);
        const diffDays = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

        expect(diffDays).toBe(1);
      }
    });

    it('should handle week crossing month boundary', () => {
      const dates = getDatesInWeek('2025-01-27'); // Monday

      expect(dates[0]).toBe('2025-01-27'); // Jan 27
      expect(dates[6]).toBe('2025-02-02'); // Feb 2
    });
  });

  describe('getDayOfWeekIndex', () => {
    it('should return 0 for Monday', () => {
      const monday = new Date('2025-01-13');
      expect(getDayOfWeekIndex(monday)).toBe(0);
    });

    it('should return 6 for Sunday', () => {
      const sunday = new Date('2025-01-19');
      expect(getDayOfWeekIndex(sunday)).toBe(6);
    });

    it('should return 2 for Wednesday', () => {
      const wednesday = new Date('2025-01-15');
      expect(getDayOfWeekIndex(wednesday)).toBe(2);
    });
  });

  describe('isPastDate', () => {
    it('should return true for dates in the past', () => {
      const past = new Date('2025-01-01');
      const now = new Date('2025-01-15');

      expect(isPastDate(past, now)).toBe(true);
    });

    it('should return false for dates in the future', () => {
      const future = new Date('2025-01-20');
      const now = new Date('2025-01-15');

      expect(isPastDate(future, now)).toBe(false);
    });

    it('should return false for the same date', () => {
      const date = new Date('2025-01-15');

      expect(isPastDate(date, date)).toBe(false);
    });
  });

  describe('isToday', () => {
    it('should return true for today', () => {
      const today = new Date();

      expect(isToday(today)).toBe(true);
    });

    it('should return false for past dates', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      expect(isToday(yesterday)).toBe(false);
    });

    it('should return false for future dates', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      expect(isToday(tomorrow)).toBe(false);
    });
  });

  describe('formatWeekRange', () => {
    it('should format week range correctly', () => {
      const formatted = formatWeekRange('2025-01-13');

      expect(formatted).toContain('Jan 13');
      expect(formatted).toContain('Jan 19');
      expect(formatted).toContain(' - ');
    });

    it('should handle week crossing months', () => {
      const formatted = formatWeekRange('2025-01-27');

      expect(formatted).toContain('Jan 27');
      expect(formatted).toContain('Feb 2');
    });
  });
});

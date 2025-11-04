# Utility Functions

This directory contains all business logic utilities for the Rhythm habit tracker.

## Modules

### `weekCalculations.ts`

Date math and week range calculations.

**Key Functions:**
- `getWeekRange(date)` - Get Monday-Sunday range for any date
- `getWeekNumber(habitCreatedDate, currentDate)` - Calculate which week user is on
- `getDatesInWeek(weekStart)` - Get all 7 dates in a week
- `isSameWeek(date1, date2)` - Check if two dates are in same week
- `isToday(date)` - Check if date is today

### `bufferDayCalculations.ts`

Core buffer day mechanic implementation.

**Key Functions:**
- `shouldEarnBufferDays(completions, target)` - Determine buffer days earned
- `getCurrentBufferDays(history)` - Calculate current buffer balance
- `canUseBufferDay(currentBuffer)` - Check if buffer available
- `shouldBreakRhythm(skips, bufferDays)` - Determine if rhythm breaks
- `calculateWeekStatus(...)` - Get status badge for week

**Buffer Day Rules:**
- 7/7 or ≥target → +2 buffer days
- 6/7 or target-1 → +1 buffer day
- 5/7 or target-2 → 0 buffer days
- <5 or <target-2 → -1 buffer day
- Max: 5 buffer days

### `progressCalculations.ts`

Tracking completions and generating statistics.

**Key Functions:**
- `calculateWeekProgress(habitId, weekStart, completions)` - Count completions
- `getWeekDayStatuses(weekStart, completions)` - Get status for each day
- `generateWeeklyStats(...)` - Create WeeklyStats object
- `getCurrentStreak(history)` - Count consecutive weeks
- `calculateOverallStats(history)` - Aggregate all statistics

### `timeBasedSky.ts` (Sprint 1)

Time-based sky gradient helpers.

## Usage Examples

### Check if user should earn buffer days

```typescript
import { shouldEarnBufferDays } from '@utils';

const completions = 6;
const target = 7;

const earned = shouldEarnBufferDays(completions, target);
// Returns: 1 (earned 1 buffer day)
```

### Get current week number

```typescript
import { getWeekNumber } from '@utils';

const habitCreated = new Date('2025-01-06');
const today = new Date('2025-01-22');

const weekNum = getWeekNumber(habitCreated, today);
// Returns: 3 (week 3 of the habit)
```

### Calculate week progress

```typescript
import { calculateWeekProgress } from '@utils';

const progress = calculateWeekProgress(
  'habit-123',
  '2025-01-13',
  allCompletions
);

console.log(progress);
// {
//   completions: 5,
//   completionDates: ['2025-01-13', '2025-01-14', ...],
//   skippedDates: ['2025-01-15']
// }
```

## Testing

All utilities have comprehensive test coverage (120+ tests).

```bash
# Run all tests
npm test

# Run specific test file
npm test weekCalculations.test.ts

# Run with coverage
npm test -- --coverage
```

**Test Files:**
- `__tests__/weekCalculations.test.ts` - 40+ unit tests
- `__tests__/bufferDayCalculations.test.ts` - 50+ unit tests
- `__tests__/progressCalculations.test.ts` - 30+ unit tests
- `__tests__/bufferDayScenarios.test.ts` - 7 real-world scenarios

## Documentation

For detailed documentation, see:
- [docs/business-logic.md](../../docs/business-logic.md) - Full business logic guide

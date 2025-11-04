# Business Logic Documentation

## Overview

This document explains the core business logic that powers the Rhythm habit tracker. The logic is implemented in the `/src/utils` directory and handles:

1. **Week Calculations** - Date math for weekly tracking
2. **Buffer Day Calculations** - Earning, using, and managing grace days
3. **Progress Calculations** - Tracking completions and statistics

---

## Data Models

### Core Types

#### `Category`
Groups related habits together.

```typescript
interface Category {
  id: string;
  name: string;        // e.g., "Health"
  emoji: string;       // e.g., "💚"
  createdAt: Date;
  order?: number;
}
```

#### `Habit`
Represents a single habit to track.

```typescript
interface Habit {
  id: string;
  categoryId: string;
  name: string;
  emoji?: string;

  frequency: FrequencyPreset | 'custom';
  targetPerWeek: number;          // How many times per week
  customDays?: number[];          // For custom schedules

  reminderEnabled: boolean;
  reminderTime?: string;

  createdAt: Date;
  archivedAt?: Date;
}
```

**Frequency Presets:**
- `daily` → 7x per week
- `most_days` → 5x per week
- `several_times` → 3x per week
- `weekly` → 1x per week

#### `Completion`
Records a single day's action.

```typescript
interface Completion {
  id: string;
  habitId: string;
  date: string;           // ISO format: "2025-01-15"
  completed: boolean;     // true = done, false = skipped
  timestamp: Date;
  note?: string;
}
```

#### `BufferDayHistory`
Tracks buffer days per week.

```typescript
interface BufferDayHistory {
  id: string;
  habitId: string;
  weekStart: string;      // Monday ISO date: "2025-01-13"

  daysEarned: number;     // Buffer days earned this week
  daysUsed: number;       // Buffer days consumed

  completions: number;    // Actual completions
  target: number;         // Target completions

  weekNumber: number;     // Week # since habit created
  rhythmBroken: boolean;
}
```

---

## Week Calculations

### `getWeekRange(date: Date): WeekRange`

Returns the Monday-Sunday range for any given date.

```typescript
const range = getWeekRange(new Date('2025-01-15')); // Wednesday
// Returns:
// {
//   start: Mon Jan 13, 00:00:00,
//   end: Sun Jan 19, 23:59:59
// }
```

**Key Points:**
- Weeks always start on Monday (configurable in future)
- Start time is 00:00:00, end time is 23:59:59
- Handles month and year boundaries correctly

### `getWeekNumber(habitCreatedDate: Date, currentDate: Date): number`

Calculates which week the user is on for a habit.

```typescript
const created = new Date('2025-01-06'); // Monday
getWeekNumber(created, new Date('2025-01-06')); // 1 (week 1)
getWeekNumber(created, new Date('2025-01-15')); // 2 (week 2)
getWeekNumber(created, new Date('2025-02-10')); // 6 (week 6)
```

**Use Cases:**
- Displaying "Week 5 Challenge"
- Resetting week number after rhythm break
- Tracking progress milestones

### `getDatesInWeek(weekStart: string): string[]`

Returns all 7 dates in a week.

```typescript
getDatesInWeek('2025-01-13');
// Returns: [
//   '2025-01-13', // Monday
//   '2025-01-14', // Tuesday
//   ...
//   '2025-01-19'  // Sunday
// ]
```

---

## Buffer Day System

### The Rules

Buffer days are **earned** based on weekly performance:

| Performance | Buffer Days Earned |
|------------|-------------------|
| 7/7 completions OR met target | **+2** buffer days |
| 6/7 completions OR target-1 | **+1** buffer day |
| 5/7 completions OR target-2 | **0** buffer days |
| <5 completions OR <target-2 | **-1** buffer day |

**Maximum:** 5 buffer days
**Minimum:** 0 buffer days

### `shouldEarnBufferDays(completions: number, target: number): number`

Determines buffer days earned/lost for a week.

```typescript
// Daily habit (7x/week)
shouldEarnBufferDays(7, 7);  // +2 (perfect)
shouldEarnBufferDays(6, 7);  // +1 (great)
shouldEarnBufferDays(5, 7);  // 0 (good)
shouldEarnBufferDays(4, 7);  // -1 (below)

// "Most days" habit (5x/week)
shouldEarnBufferDays(5, 5);  // +2 (met target)
shouldEarnBufferDays(4, 5);  // +1 (target-1)
shouldEarnBufferDays(3, 5);  // 0 (target-2)
shouldEarnBufferDays(2, 5);  // -1 (below)
```

### `getCurrentBufferDays(history: BufferDayHistory[]): number`

Calculates current buffer day balance.

```typescript
const history = [
  { daysEarned: 2, daysUsed: 0 },  // Week 1: +2
  { daysEarned: 1, daysUsed: 0 },  // Week 2: +1
  { daysEarned: 2, daysUsed: 1 },  // Week 3: +2, -1
];

getCurrentBufferDays(history); // 4 buffer days
```

**Automatically capped at 5.**

### `shouldBreakRhythm(skips: number, bufferDays: number): boolean`

Determines if rhythm should break.

```typescript
shouldBreakRhythm(1, 3);  // false (have enough buffer)
shouldBreakRhythm(2, 2);  // false (exact match)
shouldBreakRhythm(3, 1);  // true (not enough buffer)
```

**Rhythm breaks when:**
- User skips days AND
- Doesn't have enough buffer days to cover them

### Example Flow

```typescript
// User has 3 buffer days
const currentBuffer = 3;

// User wants to skip today
const skips = 1;

if (canUseBufferDay(currentBuffer)) {
  // Use 1 buffer day
  const used = calculateBufferDaysToUse(skips, currentBuffer);
  // used = 1

  // Update: currentBuffer becomes 2
  // Rhythm maintained! ✅
}
```

---

## Progress Calculations

### `calculateWeekProgress(habitId, weekStart, completions)`

Counts completions for a specific week.

```typescript
const completions = [
  { habitId: 'h1', date: '2025-01-13', completed: true },
  { habitId: 'h1', date: '2025-01-14', completed: true },
  { habitId: 'h1', date: '2025-01-15', completed: false }, // skipped
];

const progress = calculateWeekProgress('h1', '2025-01-13', completions);
// Returns:
// {
//   completions: 2,
//   completionDates: ['2025-01-13', '2025-01-14'],
//   skippedDates: ['2025-01-15']
// }
```

### `getWeekDayStatuses(weekStart, completions)`

Returns status for each day of the week.

```typescript
const statuses = getWeekDayStatuses('2025-01-13', completions);
// Returns: [
//   'completed',  // Monday ✓
//   'completed',  // Tuesday ✓
//   'missed',     // Wednesday ○ (past, no record)
//   'none',       // Thursday · (today, not done)
//   'future',     // Friday · (future)
//   'future',     // Saturday ·
//   'future'      // Sunday ·
// ]
```

**Status Types:**
- `completed` - User completed the habit
- `skipped` - User explicitly skipped (used buffer day)
- `missed` - Past day with no record (failed to complete)
- `none` - Today, not yet completed
- `future` - Future day

### `getCurrentStreak(history: BufferDayHistory[]): number`

Counts consecutive weeks without rhythm break.

```typescript
const history = [
  { weekNumber: 1, rhythmBroken: false },
  { weekNumber: 2, rhythmBroken: false },
  { weekNumber: 3, rhythmBroken: true },  // BREAK
  { weekNumber: 1, rhythmBroken: false },  // Restart
  { weekNumber: 2, rhythmBroken: false },
];

getCurrentStreak(history); // 2 (weeks 1-2 after break)
```

### `calculateOverallStats(history)`

Aggregates all statistics.

```typescript
const stats = calculateOverallStats(history);
// Returns:
// {
//   totalWeeks: 10,
//   completedWeeks: 8,
//   brokenWeeks: 2,
//   currentStreak: 5,
//   longestStreak: 7,
//   totalCompletions: 63,
//   averageCompletionsPerWeek: 6.3
// }
```

---

## Real-World Scenarios

### Scenario 1: Building Buffer Days

```
Week 1: 7/7 → Earn +2 buffer days (total: 2)
Week 2: 7/7 → Earn +2 buffer days (total: 4)
Week 3: 6/7 → Earn +1 buffer day (total: 5, capped)
Week 4: 7/7 → Earn +2, but capped at 5 (total: 5)
```

### Scenario 2: Using Buffer Days

```
Starting buffer: 5 days
Week 5: Complete 3/7, skip 4 days
  → Use 4 buffer days
  → Earn -1 for poor performance
  → New balance: 5 - 4 - 1 = 0 buffer days
  → Rhythm maintained ✅
```

### Scenario 3: Rhythm Break

```
Starting buffer: 2 days
Week 6: Complete 2/7, skip 5 days
  → Need 5 buffer days, only have 2
  → Rhythm BROKEN ❌
  → Reset to Week 1
  → Buffer days reset to 0
```

### Scenario 4: Recovery

```
After break, Week 1 (fresh start):
  7/7 → Earn +2 buffer days (total: 2)

Week 2: 7/7 → Earn +2 (total: 4)
Week 3: 5/5 (custom target) → Earn +2 (total: 5)

Back on track! 🌊
```

---

## Week Status Types

Each week gets a status badge:

| Status | Meaning |
|--------|---------|
| **strong** 💪 | Perfect week (7/7 or met target) |
| **good** ✅ | Met target without using buffer |
| **protected** 🛡️ | Used buffer days but maintained rhythm |
| **broken** 💔 | Failed to meet target, rhythm broken |

---

## User Messages

### Earning Buffer Days

```typescript
getBufferDayMessage('earned', 2);
// "Perfect week! You earned 2 grace days 🌊"

getBufferDayMessage('earned', 1);
// "Great week! You earned 1 grace day 🌊"

getBufferDayMessage('earned', 0);
// "Good week! Keep building your rhythm 💚"
```

### Using Buffer Days

```typescript
getBufferDayMessage('used', 1);
// "You skipped today, but you're protected 💚 (1 grace day used)"
```

### Rhythm Broken

```typescript
getBufferDayMessage('broken', 0, 12);
// "Rhythm broken - 12 weeks is amazing progress! Start fresh tomorrow 🌅"
```

---

## Testing

Comprehensive test suites are available:

- `weekCalculations.test.ts` - 40+ tests for date math
- `bufferDayCalculations.test.ts` - 50+ tests for buffer logic
- `progressCalculations.test.ts` - 30+ tests for tracking
- `bufferDayScenarios.test.ts` - 7 real-world scenarios

Run tests:
```bash
npm test
```

---

## Common Patterns

### Creating a New Habit

```typescript
const habit: Habit = {
  id: uuid(),
  categoryId: 'health-category-id',
  name: 'Morning Meditation',
  frequency: 'daily',
  targetPerWeek: 7,
  reminderEnabled: true,
  reminderTime: '08:00',
  createdAt: new Date(),
};
```

### Completing a Habit

```typescript
const completion: Completion = {
  id: uuid(),
  habitId: habit.id,
  date: '2025-01-15',
  completed: true,
  timestamp: new Date(),
};

// Save to storage
await saveCompletion(completion);
```

### End of Week Processing

```typescript
// Calculate buffer days earned
const weekProgress = calculateWeekProgress(habit.id, weekStart, completions);
const earned = shouldEarnBufferDays(weekProgress.completions, habit.targetPerWeek);

// Check if rhythm broken
const skips = weekProgress.skippedDates.length;
const currentBuffer = getCurrentBufferDays(bufferHistory);
const broken = shouldBreakRhythm(skips, currentBuffer);

// Create history record
const history: BufferDayHistory = {
  id: uuid(),
  habitId: habit.id,
  weekStart,
  daysEarned: earned,
  daysUsed: Math.min(skips, currentBuffer),
  completions: weekProgress.completions,
  target: habit.targetPerWeek,
  weekNumber: broken ? 1 : currentWeekNumber + 1,
  rhythmBroken: broken,
};

// Save to storage
await saveBufferHistory(history);
```

---

## Edge Cases Handled

1. **Week crossing month boundaries** ✅
2. **Week crossing year boundaries** ✅
3. **Habit created mid-week** ✅
4. **Negative buffer days** ✅ (capped at 0)
5. **Buffer days exceeding max** ✅ (capped at 5)
6. **Custom frequencies** ✅
7. **Multiple habits per category** ✅
8. **Timezone handling** (uses local timezone)

---

## Future Enhancements

- [ ] Support for different week start days (Sunday)
- [ ] Day end time configuration (e.g., day ends at 3 AM)
- [ ] Buffer day multipliers for long streaks
- [ ] Habit dependencies (chains)
- [ ] Batch completion imports
- [ ] Export to CSV

---

## Questions?

For implementation details, see the source code in `/src/utils` with full JSDoc documentation.

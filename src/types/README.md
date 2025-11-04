# Type Definitions

This directory contains all TypeScript type definitions for the Rhythm app.

## Files

### `models.ts`

Core data models for the entire application.

**Interfaces:**
- `Category` - Groups related habits
- `Habit` - A single habit to track
- `Completion` - Records daily actions
- `BufferDayHistory` - Tracks buffer days per week
- `WeeklyStats` - Calculated statistics (not stored)
- `AppSettings` - User preferences

**Enums:**
- `DayOfWeek` - Monday=0, Sunday=6
- `FrequencyPreset` - daily, most_days, several_times, weekly

**Constants:**
- `FREQUENCY_TARGETS` - Maps presets to numbers
- `BUFFER_DAY_RULES` - Buffer earning rules
- `MAX_BUFFER_DAYS` - Maximum (5)

### `navigation.ts`

React Navigation type definitions (from Sprint 1).

## Usage

```typescript
import {
  Category,
  Habit,
  Completion,
  BufferDayHistory,
  FREQUENCY_TARGETS,
  MAX_BUFFER_DAYS
} from './models';
```

## Data Model Overview

```
Category
└── Habit
    ├── Completion (many)
    └── BufferDayHistory (many)
```

## Frequency Presets

| Preset | Target per Week | Use Case |
|--------|----------------|----------|
| `daily` | 7 | Every single day |
| `most_days` | 5 | 5-6 times per week |
| `several_times` | 3 | 3-4 times per week |
| `weekly` | 1 | Once or twice per week |
| `custom` | Variable | Custom schedule |

## Related Documentation

- [docs/business-logic.md](../../docs/business-logic.md) - How these types are used
- [src/utils/README.md](../utils/README.md) - Utility functions

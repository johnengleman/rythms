# Rhythm - Habit Tracker

Track rhythms, not streaks. Build lasting habits with grace days.

## 🎯 Design Language

- **Curved, organic design** - No straight lines anywhere
- **Time-based sky gradients** - Background changes throughout the day
- **Calm confidence** - Encouraging, not anxious

## 🚀 Setup

### Prerequisites

- Node.js 18+ or compatible version
- pnpm (package manager)
- iOS Simulator (Mac) or Android Emulator
- Expo Go app (for testing on physical devices)

### Installation

```bash
# Clone repository
git clone <repo-url>
cd rythms

# Install dependencies
pnpm install

# Start development server
pnpm start
```

### Running the App

```bash
# Start Expo development server
pnpm start

# Run on iOS simulator (Mac only)
pnpm ios

# Run on Android emulator
pnpm android

# Run on web
pnpm web
```

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── cards/        # CurvedCard components
│   ├── buttons/      # PillButton components
│   ├── inputs/       # RoundedInput components
│   └── backgrounds/  # CurvedBackground components
├── screens/          # Screen components
│   ├── home/         # Home screen
│   ├── stats/        # Statistics screen
│   ├── settings/     # Settings screen
│   └── onboarding/   # Onboarding flow
├── navigation/       # React Navigation setup
├── styles/           # Theme, colors, typography
├── types/            # TypeScript definitions
├── utils/            # Helper functions
├── hooks/            # Custom React hooks
└── assets/           # Images, fonts, icons
```

## 🛠 Development

### Type Checking

```bash
# Run TypeScript type checker
pnpm type-check
```

### Linting

```bash
# Check for linting errors
pnpm lint

# Fix auto-fixable errors
pnpm lint:fix
```

### Formatting

```bash
# Format code with Prettier
pnpm format
```

### Path Aliases

The project uses path aliases for cleaner imports:

```typescript
import { CurvedCard } from '@components/cards';
import { Theme } from '@styles/theme';
import { Habit } from '@types/models';
```

Available aliases:
- `@components/*` → `src/components/*`
- `@screens/*` → `src/screens/*`
- `@navigation/*` → `src/navigation/*`
- `@styles/*` → `src/styles/*`
- `@types/*` → `src/types/*`
- `@utils/*` → `src/utils/*`
- `@hooks/*` → `src/hooks/*`
- `@assets/*` → `src/assets/*`

## 🎨 Design System

See [docs/design-language.md](docs/design-language.md) for complete design system documentation.

### Core Principles

- **Curves everywhere**: Minimum 16px border radius
- **Soft shadows**: Never harsh
- **Flowing shapes**: Organic, not geometric
- **Calm colors**: No harsh contrasts
- **Generous spacing**: Let elements breathe

## 📚 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation (upcoming)
- **Storage**: AsyncStorage (upcoming)
- **Testing**: Jest + Testing Library (upcoming)
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier

## 🏗 Current Sprint: Sprint 1

**Status**: In Progress
**Focus**: Foundation & Design System

### Completed
- ✅ Project setup with TypeScript
- ✅ Folder structure created
- ✅ ESLint and Prettier configured
- ✅ Git repository initialized

### In Progress
- 🔄 Theme configuration system
- 🔄 Core reusable components
- 🔄 Navigation structure
- 🔄 Testing infrastructure

### Upcoming
- ⏳ Data models and local storage
- ⏳ Habit tracking features
- ⏳ Statistics and analytics

## 📄 License

[License TBD]

## 🤝 Contributing

[Contributing guidelines TBD]

---

**Note**: This project is in active development. Check the [docs/sprint_1.md](docs/sprint_1.md) file for detailed implementation tickets and progress tracking.

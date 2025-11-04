# Card Components

This directory contains card-based UI components that follow the curved, organic design language of Rhythm.

## CurvedCard

The base card component for all card-based UI. Follows the design language of curved, organic shapes with soft shadows.

### Features

- ✅ Rounded corners (minimum 16px, default 24px)
- ✅ Soft shadows for depth
- ✅ White background
- ✅ Customizable padding and border radius
- ✅ Three shadow styles (soft, medium, none)
- ✅ Fully typed with TypeScript
- ✅ Enforces minimum border radius

### Usage

#### Basic Usage

```tsx
import { CurvedCard } from '@components/cards';
import { Text } from 'react-native';

<CurvedCard>
  <Text>Card content goes here</Text>
</CurvedCard>
```

#### With Custom Padding

```tsx
<CurvedCard padding={16}>
  <Text>Card with 16px padding</Text>
</CurvedCard>
```

#### With Custom Border Radius

```tsx
<CurvedCard borderRadius={20}>
  <Text>Card with 20px border radius</Text>
</CurvedCard>
```

#### With Different Shadow Styles

```tsx
// Soft shadow (default)
<CurvedCard shadow="soft">
  <Text>Soft shadow</Text>
</CurvedCard>

// Medium shadow
<CurvedCard shadow="medium">
  <Text>Medium shadow</Text>
</CurvedCard>

// No shadow
<CurvedCard shadow="none">
  <Text>No shadow</Text>
</CurvedCard>
```

#### With Custom Styles

```tsx
<CurvedCard style={{ marginBottom: 16, marginHorizontal: 20 }}>
  <Text>Card with custom margins</Text>
</CurvedCard>
```

#### Complete Example

```tsx
<CurvedCard
  padding={20}
  borderRadius={24}
  shadow="medium"
  style={{ marginBottom: 16 }}
  testID="habit-card"
>
  <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Morning Meditation</Text>
  <Text style={{ color: '#666', marginTop: 8 }}>Week 5 Challenge</Text>
</CurvedCard>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | *required* | Content to render inside the card |
| `style` | `StyleProp<ViewStyle>` | `undefined` | Additional styles to apply |
| `padding` | `number` | `20` | Inner padding in pixels |
| `borderRadius` | `number` | `24` | Border radius (minimum 16px enforced) |
| `shadow` | `'soft' \| 'medium' \| 'none'` | `'soft'` | Shadow style |
| `testID` | `string` | `undefined` | Test identifier for testing |

### Design Principles

#### No Sharp Corners

The `CurvedCard` **enforces a minimum border radius of 16px** to maintain the organic, curved design language. Even if you pass a smaller value, it will be automatically increased to 16px.

```tsx
// This will use 16px, not 8px
<CurvedCard borderRadius={8}>
  <Text>Still curved!</Text>
</CurvedCard>
```

#### Default Values

The default values are chosen to match the design system:

- **Padding:** 20px (from `Theme.spacing.cardPadding`)
- **Border Radius:** 24px (from `Theme.borderRadius.xl`)
- **Shadow:** Soft (from `Theme.shadows.soft`)
- **Background:** White (from `Theme.colors.ui.cardBackground`)

### Testing

The component has comprehensive test coverage. Run tests with:

```bash
npm test CurvedCard.test.tsx
```

**Test Coverage:**
- ✅ Renders children correctly
- ✅ Default props from theme
- ✅ Custom padding, border radius, shadow
- ✅ Custom styles
- ✅ Minimum border radius enforcement (16px)
- ✅ Multiple children and nested components
- ✅ All prop combinations

### Examples in the App

The `CurvedCard` is used throughout the app for:

- **Habit Cards** - Displaying individual habits on the home screen
- **Category Cards** - Showing category information
- **Stats Cards** - Displaying statistics and progress
- **Settings Cards** - Grouping settings options

### Related Components

- Future: `HabitCard` (extends `CurvedCard`)
- Future: `CategoryCard` (extends `CurvedCard`)
- Future: `StatsCard` (extends `CurvedCard`)

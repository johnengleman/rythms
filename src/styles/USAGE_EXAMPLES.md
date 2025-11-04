# Theme Usage Examples

This document shows how to use the theme system in your components.

## Basic Import

```typescript
import { Theme } from '@styles/theme';
import { getSkyGradient } from '@utils/timeBasedSky';
```

## Using Colors

```typescript
import { StyleSheet } from 'react-native';
import { Theme } from '@styles/theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.ui.cardBackground,
  },
  text: {
    color: Theme.colors.ui.textPrimary,
  },
  completedText: {
    color: Theme.colors.ui.completed,
  },
});
```

## Using Spacing

```typescript
const styles = StyleSheet.create({
  container: {
    padding: Theme.spacing.lg,           // 16px
    marginBottom: Theme.spacing.xl,       // 20px
  },
  card: {
    padding: Theme.spacing.cardPadding,   // 20px
    margin: Theme.spacing.cardSpacing,    // 16px
  },
});
```

## Using Border Radius

```typescript
const styles = StyleSheet.create({
  card: {
    borderRadius: Theme.borderRadius.xl,  // 24px (recommended for cards)
  },
  button: {
    borderRadius: Theme.borderRadius.pill, // 9999 (fully rounded)
  },
  input: {
    borderRadius: Theme.borderRadius.md,  // 16px
  },
});
```

## Using Shadows

```typescript
const styles = StyleSheet.create({
  card: {
    ...Theme.shadows.soft,  // Soft shadow for cards
  },
  modal: {
    ...Theme.shadows.medium, // Medium shadow for elevated elements
  },
  flat: {
    ...Theme.shadows.none,   // No shadow
  },
});
```

## Using Typography

```typescript
import { Text, StyleSheet } from 'react-native';
import { Theme } from '@styles/theme';

const MyComponent = () => (
  <>
    <Text style={styles.heading}>Heading</Text>
    <Text style={styles.body}>Body text</Text>
    <Text style={styles.small}>Small text</Text>
  </>
);

const styles = StyleSheet.create({
  heading: {
    ...Theme.typography.h1,
    color: Theme.colors.ui.textPrimary,
  },
  body: {
    ...Theme.typography.body,
    color: Theme.colors.ui.textSecondary,
  },
  small: {
    ...Theme.typography.small,
    color: Theme.colors.ui.textTertiary,
  },
});
```

## Using Time-based Sky Gradients

```typescript
import { getSkyGradient, getTimeOfDay } from '@utils/timeBasedSky';
import LinearGradient from 'react-native-linear-gradient'; // or expo-linear-gradient

const BackgroundComponent = () => {
  const skyColors = getSkyGradient();

  return (
    <LinearGradient
      colors={skyColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      {/* Your content */}
    </LinearGradient>
  );
};
```

## Complete Example

```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from '@styles/theme';

const HabitCard = ({ title, isCompleted }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[
        styles.status,
        isCompleted && styles.completed
      ]}>
        {isCompleted ? 'Completed' : 'Pending'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.ui.cardBackground,
    padding: Theme.spacing.cardPadding,
    borderRadius: Theme.borderRadius.xl,
    marginBottom: Theme.spacing.cardSpacing,
    ...Theme.shadows.soft,
  },
  title: {
    ...Theme.typography.h3,
    color: Theme.colors.ui.textPrimary,
    marginBottom: Theme.spacing.sm,
  },
  status: {
    ...Theme.typography.body,
    color: Theme.colors.ui.textSecondary,
  },
  completed: {
    color: Theme.colors.ui.completed,
  },
});

export default HabitCard;
```

## Design Principles

When using the theme:

1. **Always use theme values** - Never hardcode colors, spacing, or typography
2. **Minimum border radius** - All UI elements should have at least 16px radius
3. **Use soft shadows** - Prefer `Theme.shadows.soft` for most cases
4. **Consistent spacing** - Use the spacing scale for all margins and padding
5. **Time-based backgrounds** - Use `getSkyGradient()` for dynamic backgrounds

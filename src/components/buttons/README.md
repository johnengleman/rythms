# Button Components

This directory contains button components that follow the pill-shaped, curved design language of Rhythm.

## PillButton

A fully rounded (pill-shaped) button component with multiple variants, sizes, and states. Includes haptic feedback for iOS to create a satisfying tactile response.

### Features

- ✅ Three variants: primary (filled), secondary (outline), text (no background)
- ✅ Three sizes: small, medium, large
- ✅ Haptic feedback on iOS (gentle vibration)
- ✅ Loading state with spinner
- ✅ Disabled state
- ✅ Full width option
- ✅ Smooth press animation (activeOpacity: 0.7)
- ✅ Fully typed with TypeScript
- ✅ Accessibility support

### Usage

#### Basic Usage

```tsx
import { PillButton } from '@components/buttons';

<PillButton title="Save" onPress={handleSave} />
```

#### Variants

**Primary (default)** - Filled button with shadow
```tsx
<PillButton title="Complete Habit" onPress={handleComplete} />
```

**Secondary** - Outline button
```tsx
<PillButton
  title="Cancel"
  variant="secondary"
  onPress={handleCancel}
/>
```

**Text** - Text-only button (no background)
```tsx
<PillButton
  title="Skip"
  variant="text"
  onPress={handleSkip}
/>
```

#### Sizes

**Small**
```tsx
<PillButton title="Done" size="small" onPress={handleDone} />
```

**Medium (default)**
```tsx
<PillButton title="Save Changes" size="medium" onPress={handleSave} />
```

**Large**
```tsx
<PillButton title="Get Started" size="large" onPress={handleStart} />
```

#### Loading State

```tsx
<PillButton
  title="Saving..."
  loading
  onPress={handleSave}
/>
```

#### Disabled State

```tsx
<PillButton
  title="Submit"
  disabled
  onPress={handleSubmit}
/>
```

#### Full Width

```tsx
<PillButton
  title="Continue"
  fullWidth
  onPress={handleContinue}
/>
```

#### Complete Example

```tsx
<PillButton
  title="Complete Today"
  variant="primary"
  size="large"
  fullWidth
  onPress={handleCompleteHabit}
  testID="complete-button"
  style={{ marginBottom: 16 }}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | *required* | Button text label |
| `onPress` | `() => void` | *required* | Function called when pressed |
| `variant` | `'primary' \| 'secondary' \| 'text'` | `'primary'` | Visual style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `disabled` | `boolean` | `false` | Whether button is disabled |
| `loading` | `boolean` | `false` | Show loading spinner |
| `style` | `ViewStyle` | `undefined` | Additional button container styles |
| `textStyle` | `TextStyle` | `undefined` | Additional text styles |
| `fullWidth` | `boolean` | `false` | Expand to full container width |
| `haptic` | `boolean` | `true` | Enable haptic feedback (iOS only) |
| `testID` | `string` | `undefined` | Test identifier |

### Variants

#### Primary (Filled)
- Blue background (`Theme.colors.ui.buffer`)
- White text
- Soft shadow
- Best for primary actions

#### Secondary (Outline)
- Transparent background
- Blue border (2px)
- Blue text
- Best for secondary actions

#### Text
- Transparent background
- No border
- Dark gray text
- Best for tertiary/cancel actions

### Sizes

| Size | Vertical Padding | Horizontal Padding | Font Size |
|------|-----------------|-------------------|-----------|
| **Small** | 8px | 16px | 14px |
| **Medium** | 12px | 24px | 16px |
| **Large** | 16px | 32px | 18px |

### Haptic Feedback

On iOS devices, the button provides gentle haptic feedback (light impact) when pressed. This creates a satisfying tactile confirmation of the action.

**Why Haptic Feedback?**

Haptic feedback enhances the user experience by:
- Providing tactile confirmation of button press
- Creating a more engaging, responsive feel
- Making habit completion feel rewarding
- Following iOS design patterns

### Examples in the App

The `PillButton` is used throughout the app for:

- **Complete Today** - Primary large button on habit cards
- **Skip** - Text variant for skipping habits
- **Create Habit** - Primary button in add habit modal
- **Cancel** - Secondary button in modals

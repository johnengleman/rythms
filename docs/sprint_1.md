# Sprint 1: Detailed Implementation Tickets

## Ticket 1.1: Initialize React Native Project with TypeScript

**Priority:** P0 (Blocking)  
**Estimated Time:** 2-3 hours

### Description
Set up a new React Native project with TypeScript, configure the development environment, and establish the folder structure for the entire application.

### Tasks
1. Initialize React Native project (recommend Expo for faster iteration unless native modules are required)
2. Configure TypeScript with strict mode
3. Create folder structure
4. Set up ESLint and Prettier
5. Initialize Git repository

### Technical Details

**Command to initialize:**
```bash
# Expo approach (recommended for MVP speed):
npx create-expo-app rhythm-habit-tracker --template expo-template-blank-typescript

# OR bare React Native if you need more control:
npx react-native init RhythmHabitTracker --template react-native-template-typescript
```

**Folder structure to create:**
```
src/
├── components/           # Reusable UI components
│   ├── cards/
│   ├── buttons/
│   ├── inputs/
│   └── backgrounds/
├── screens/             # Screen components
│   ├── home/
│   ├── stats/
│   ├── settings/
│   └── onboarding/
├── navigation/          # Navigation configuration
├── styles/              # Theme, colors, spacing
│   ├── theme.ts
│   ├── colors.ts
│   └── typography.ts
├── types/               # TypeScript types
│   ├── models.ts
│   └── navigation.ts
├── utils/               # Helper functions
├── hooks/               # Custom React hooks
└── assets/              # Images, fonts
```

**ESLint configuration (.eslintrc.js):**
```javascript
module.exports = {
  root: true,
  extends: [
    '@react-native',
    'plugin:@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
};
```

**Prettier configuration (.prettierrc):**
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```

**tsconfig.json additions:**
```json
{
  "compilerOptions": {
    "strict": true,
    "baseUrl": "./src",
    "paths": {
      "@components/*": ["components/*"],
      "@screens/*": ["screens/*"],
      "@styles/*": ["styles/*"],
      "@types/*": ["types/*"],
      "@utils/*": ["utils/*"]
    }
  }
}
```

### Acceptance Criteria
- [ ] Project runs successfully on iOS simulator/Android emulator
- [ ] TypeScript compilation works without errors
- [ ] ESLint and Prettier are configured and working
- [ ] Folder structure is created with README.md in each folder
- [ ] Git repository initialized with proper .gitignore
- [ ] `npm run lint` or `yarn lint` command works
- [ ] Can import from path aliases (e.g., `import { Button } from '@components/buttons'`)

### Files to Create
- `src/` folder structure (all folders above)
- `.eslintrc.js`
- `.prettierrc`
- `.gitignore` (ensure it includes `node_modules/`, `ios/Pods/`, `android/.gradle/`)
- `README.md` with setup instructions

### Dependencies
None (first ticket)

---

## Ticket 1.2: Create Theme Configuration System

**Priority:** P0 (Blocking)  
**Estimated Time:** 2-3 hours  
**Depends on:** Ticket 1.1

### Description
Implement the complete theme system including colors, spacing, shadows, and border radius values based on the design language document. This will be the single source of truth for all styling.

### Reference Documents
- `design-language.md` - Color palette, spacing, shadows
- All components must use curves (no straight lines)

### Tasks
1. Create color palette with time-based sky gradients
2. Define spacing scale
3. Define shadow styles
4. Define border radius values
5. Create theme type definitions

### Technical Details

**File: `src/styles/colors.ts`**
```typescript
export const Colors = {
  // Sky gradients (time-based)
  sky: {
    dawn: ['#FFB6C1', '#FFE4B5'],
    morning: ['#87CEEB', '#E0F6FF'],
    afternoon: ['#4A90E2', '#87CEEB'],
    evening: ['#FF6B35', '#FFB347'],
    night: ['#2C3E50', '#34495E'],
  },
  
  // UI Elements
  ui: {
    cardBackground: '#FFFFFF',
    textPrimary: '#1f2937',
    textSecondary: '#9ca3af',
    textTertiary: '#d1d5db',
    completed: '#10b981',
    missed: '#f87171',
    buffer: '#3b82f6',
    progressGreen: ['#10b981', '#34d399'],
  },
  
  // Mountains & Ground
  mountains: {
    primary: 'rgba(100, 116, 139, 0.6)', // Muted blue-gray
    secondary: 'rgba(71, 85, 105, 0.4)',
  },
  
  ground: {
    gradient: ['#86efac', '#bbf7d0'], // Soft green
  },
} as const;

export type ColorScheme = typeof Colors;
```

**File: `src/styles/spacing.ts`**
```typescript
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  
  // Specific use cases
  cardPadding: 20,
  cardSpacing: 16,
  screenPadding: 20,
} as const;
```

**File: `src/styles/shadows.ts`**
```typescript
import { ViewStyle } from 'react-native';

export const Shadows = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4, // Android
  } as ViewStyle,
  
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  } as ViewStyle,
  
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  } as ViewStyle,
} as const;
```

**File: `src/styles/theme.ts`**
```typescript
import { Colors } from './colors';
import { Spacing } from './spacing';
import { Shadows } from './shadows';
import { Typography } from './typography'; // Created in later ticket

export const BorderRadius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 9999, // Fully rounded pill shape
} as const;

export const Theme = {
  colors: Colors,
  spacing: Spacing,
  shadows: Shadows,
  borderRadius: BorderRadius,
  typography: Typography, // Will be defined in Ticket 1.5
} as const;

export type ThemeType = typeof Theme;
```

**File: `src/utils/timeBasedSky.ts`**
```typescript
import { Colors } from '@styles/colors';

export type TimeOfDay = 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night';

export const getTimeOfDay = (): TimeOfDay => {
  const hour = new Date().getHours();
  
  if (hour >= 5 && hour < 7) return 'dawn';
  if (hour >= 7 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
};

export const getSkyGradient = (): string[] => {
  const timeOfDay = getTimeOfDay();
  return Colors.sky[timeOfDay];
};
```

### Acceptance Criteria
- [ ] All color values are defined and match design specs
- [ ] Spacing scale is consistent across the app
- [ ] Shadow styles match design language (soft, not harsh)
- [ ] Border radius values enforce curved design (minimum 16px)
- [ ] Time-based sky color function returns correct gradients
- [ ] Theme can be imported and used: `import { Theme } from '@styles/theme'`
- [ ] TypeScript types are properly exported

### Files to Create
- `src/styles/colors.ts`
- `src/styles/spacing.ts`
- `src/styles/shadows.ts`
- `src/styles/theme.ts`
- `src/utils/timeBasedSky.ts`

---

## Ticket 1.3: Implement CurvedCard Component

**Priority:** P0 (Blocking)  
**Estimated Time:** 2-3 hours  
**Depends on:** Ticket 1.2

### Description
Create a reusable `CurvedCard` component that serves as the foundation for all card-based UI elements. This component must follow the design language of having rounded corners (24px+) and soft shadows.

### Reference
- `design-language.md` - "All cards: Rounded corners (16px+ radius minimum)"
- Shadow: `0 4px 12px rgba(0,0,0,0.08)`

### Technical Details

**File: `src/components/cards/CurvedCard.tsx`**
```typescript
import React from 'react';
import {
  View,
  ViewStyle,
  StyleSheet,
  StyleProp,
} from 'react-native';
import { Theme } from '@styles/theme';

interface CurvedCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number; // Default to theme.spacing.cardPadding
  borderRadius?: number; // Default to theme.borderRadius.xl (24)
  shadow?: 'soft' | 'medium' | 'none'; // Default to 'soft'
}

export const CurvedCard: React.FC<CurvedCardProps> = ({
  children,
  style,
  padding = Theme.spacing.cardPadding,
  borderRadius = Theme.borderRadius.xl,
  shadow = 'soft',
}) => {
  const shadowStyle = Theme.shadows[shadow];

  return (
    <View
      style={[
        styles.card,
        {
          padding,
          borderRadius,
        },
        shadowStyle,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.ui.cardBackground,
  },
});
```

**File: `src/components/cards/index.ts`**
```typescript
export { CurvedCard } from './CurvedCard';
```

**File: `src/components/cards/README.md`**
```markdown
# Card Components

## CurvedCard

The base card component for all card-based UI. Follows the design language of curved, organic shapes.

### Usage

```tsx
import { CurvedCard } from '@components/cards';

<CurvedCard>
  <Text>Card content</Text>
</CurvedCard>

// With custom styling
<CurvedCard 
  padding={16}
  borderRadius={20}
  shadow="medium"
  style={{ marginBottom: 16 }}
>
  <Text>Custom card</Text>
</CurvedCard>
```

### Props
- `children`: React.ReactNode (required)
- `style`: StyleProp<ViewStyle> (optional)
- `padding`: number (default: 20)
- `borderRadius`: number (default: 24)
- `shadow`: 'soft' | 'medium' | 'none' (default: 'soft')
```

### Test File

**File: `src/components/cards/__tests__/CurvedCard.test.tsx`**
```typescript
import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { CurvedCard } from '../CurvedCard';

describe('CurvedCard', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <CurvedCard>
        <Text>Test Content</Text>
      </CurvedCard>
    );
    
    expect(getByText('Test Content')).toBeTruthy();
  });

  it('applies custom padding', () => {
    const { getByTestId } = render(
      <CurvedCard padding={16}>
        <Text testID="content">Test</Text>
      </CurvedCard>
    );
    
    // Add assertions for padding if needed
    expect(getByTestId('content')).toBeTruthy();
  });
});
```

### Acceptance Criteria
- [ ] Component renders with default 24px border radius
- [ ] Component renders with soft shadow by default
- [ ] Can customize padding, borderRadius, and shadow
- [ ] Accepts custom styles via `style` prop
- [ ] Background color is white (`#FFFFFF`)
- [ ] No sharp corners (minimum 16px radius enforced)
- [ ] Component is fully typed with TypeScript
- [ ] Unit tests pass
- [ ] README documentation is complete

### Files to Create
- `src/components/cards/CurvedCard.tsx`
- `src/components/cards/index.ts`
- `src/components/cards/__tests__/CurvedCard.test.tsx`
- `src/components/cards/README.md`

---

## Ticket 1.4: Implement PillButton Component

**Priority:** P0 (Blocking)  
**Estimated Time:** 2-3 hours  
**Depends on:** Ticket 1.2

### Description
Create a reusable `PillButton` component with three variants (primary, secondary, text) that follows the curved design language. All buttons must be pill-shaped with smooth animations and haptic feedback.

### Reference
- `design-language.md` - "Buttons: Pill-shaped or rounded rectangles"
- "Haptic feedback - Gentle vibration on completion"

### Technical Details

**File: `src/components/buttons/PillButton.tsx`**
```typescript
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics'; // or react-native-haptic-feedback
import { Theme } from '@styles/theme';

type ButtonVariant = 'primary' | 'secondary' | 'text';
type ButtonSize = 'small' | 'medium' | 'large';

interface PillButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
  haptic?: boolean; // Enable haptic feedback on press
}

export const PillButton: React.FC<PillButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = false,
  haptic = true,
}) => {
  const handlePress = () => {
    if (haptic && !disabled && !loading) {
      if (Platform.OS === 'ios') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      // Android haptic can be added via react-native-haptic-feedback
    }
    onPress();
  };

  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text` as keyof typeof styles],
    styles[`${size}Text` as keyof typeof styles],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#FFFFFF' : Theme.colors.ui.textPrimary}
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: Theme.borderRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  
  // Variants
  primary: {
    backgroundColor: Theme.colors.ui.buffer,
    ...Theme.shadows.soft,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Theme.colors.ui.buffer,
  },
  text: {
    backgroundColor: 'transparent',
  },
  
  // Sizes
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  medium: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  
  // Text styles
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  secondaryText: {
    color: Theme.colors.ui.buffer,
    fontWeight: '600',
  },
  textText: {
    color: Theme.colors.ui.textPrimary,
    fontWeight: '500',
  },
  
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
  
  // States
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.5,
  },
  
  fullWidth: {
    width: '100%',
  },
});
```

**File: `src/components/buttons/index.ts`**
```typescript
export { PillButton } from './PillButton';
```

### Acceptance Criteria
- [ ] Three variants render correctly (primary, secondary, text)
- [ ] Three sizes work (small, medium, large)
- [ ] Haptic feedback triggers on iOS when pressed
- [ ] Loading state shows spinner and disables button
- [ ] Disabled state reduces opacity and prevents interaction
- [ ] `fullWidth` prop makes button expand to container width
- [ ] All buttons are pill-shaped (fully rounded)
- [ ] Smooth press animation (activeOpacity: 0.7)
- [ ] Component is fully typed with TypeScript
- [ ] Unit tests cover all variants and states

### Files to Create
- `src/components/buttons/PillButton.tsx`
- `src/components/buttons/index.ts`
- `src/components/buttons/__tests__/PillButton.test.tsx`
- `src/components/buttons/README.md`

---

## Ticket 1.5: Implement Typography System & RoundedInput Component

**Priority:** P0 (Blocking)  
**Estimated Time:** 3-4 hours  
**Depends on:** Ticket 1.2

### Description
Create the typography system with SF Pro font configuration and implement a reusable `RoundedInput` component for text inputs and pickers that follows the curved design language.

### Reference
- `design-language.md` - "Typography: SF Pro Display (headers, 600), SF Pro Text (body, 400-500), SF Pro Rounded (numbers)"
- "Input Fields: Rounded 16px corners, soft border"

### Technical Details

**Part 1: Typography System**

**File: `src/styles/typography.ts`**
```typescript
import { TextStyle, Platform } from 'react-native';

export const FontFamily = {
  displayBold: Platform.select({
    ios: 'SF Pro Display',
    android: 'sans-serif',
  }),
  textRegular: Platform.select({
    ios: 'SF Pro Text',
    android: 'sans-serif',
  }),
  textMedium: Platform.select({
    ios: 'SF Pro Text',
    android: 'sans-serif-medium',
  }),
  rounded: Platform.select({
    ios: 'SF Pro Rounded',
    android: 'sans-serif',
  }),
} as const;

export const Typography = {
  h1: {
    fontFamily: FontFamily.displayBold,
    fontSize: 32,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 40,
  },
  h2: {
    fontFamily: FontFamily.displayBold,
    fontSize: 24,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 32,
  },
  h3: {
    fontFamily: FontFamily.displayBold,
    fontSize: 20,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 28,
  },
  body: {
    fontFamily: FontFamily.textRegular,
    fontSize: 16,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: FontFamily.textMedium,
    fontSize: 16,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 24,
  },
  small: {
    fontFamily: FontFamily.textRegular,
    fontSize: 14,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 20,
  },
  caption: {
    fontFamily: FontFamily.textRegular,
    fontSize: 12,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 16,
  },
  number: {
    fontFamily: FontFamily.rounded,
    fontSize: 16,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 24,
  },
} as const;
```

**Part 2: RoundedInput Component**

**File: `src/components/inputs/RoundedInput.tsx`**
```typescript
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextInputProps,
} from 'react-native';
import { Theme } from '@styles/theme';

interface RoundedInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputHeight?: number;
}

export const RoundedInput: React.FC<RoundedInputProps> = ({
  label,
  error,
  containerStyle,
  inputHeight = 48,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <TextInput
        style={[
          styles.input,
          { height: inputHeight },
          isFocused && styles.inputFocused,
          error && styles.inputError,
        ]}
        placeholderTextColor={Theme.colors.ui.textTertiary}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...textInputProps}
      />
      
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Theme.spacing.md,
  },
  label: {
    ...Theme.typography.bodyMedium,
    color: Theme.colors.ui.textPrimary,
    marginBottom: Theme.spacing.sm,
  },
  input: {
    ...Theme.typography.body,
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    paddingHorizontal: Theme.spacing.lg,
    color: Theme.colors.ui.textPrimary,
  },
  inputFocused: {
    borderColor: Theme.colors.ui.buffer,
    ...Theme.shadows.soft,
  },
  inputError: {
    borderColor: Theme.colors.ui.missed,
  },
  errorText: {
    ...Theme.typography.small,
    color: Theme.colors.ui.missed,
    marginTop: Theme.spacing.xs,
  },
});
```

**File: `src/components/inputs/index.ts`**
```typescript
export { RoundedInput } from './RoundedInput';
```

### Acceptance Criteria
- [ ] Typography constants are defined and exported
- [ ] SF Pro fonts are properly configured (iOS) with fallbacks (Android)
- [ ] RoundedInput renders with 16px border radius
- [ ] Input shows soft border (#e5e7eb) by default
- [ ] Focused state shows blue border + subtle shadow
- [ ] Error state shows red border + error message
- [ ] Label displays above input when provided
- [ ] Placeholder text uses tertiary color
- [ ] Component is fully typed with TypeScript
- [ ] All TextInput props are forwarded correctly
- [ ] Unit tests cover focus, error, and label states

### Files to Create
- `src/styles/typography.ts`
- `src/components/inputs/RoundedInput.tsx`
- `src/components/inputs/index.ts`
- `src/components/inputs/__tests__/RoundedInput.test.tsx`
- `src/components/inputs/README.md`

---

## Ticket 1.6: Implement Curved Background Component (Sky + Hills)

**Priority:** P1  
**Estimated Time:** 4-5 hours  
**Depends on:** Ticket 1.2

### Description
Create a visually appealing background component featuring time-based sky gradients and rolling hills silhouette at the bottom. This component must use only curves (no straight lines) and change colors based on time of day.

### Reference
- `design-language.md` - "Ground line: Gentle rolling curves, never flat"
- "Mountains: Organic flowing shapes, not geometric triangles"
- Sky colors change based on time of day

### Technical Details

**Approach:** Use `react-native-svg` for drawing curved paths and `react-native-linear-gradient` for sky gradients.

**Install dependencies:**
```bash
npm install react-native-svg react-native-linear-gradient
# or
yarn add react-native-svg react-native-linear-gradient
```

**File: `src/components/backgrounds/CurvedBackground.tsx`**
```typescript
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { getSkyGradient } from '@utils/timeBasedSky';
import { Theme } from '@styles/theme';

const { width, height } = Dimensions.get('window');

interface CurvedBackgroundProps {
  children?: React.ReactNode;
}

export const CurvedBackground: React.FC<CurvedBackgroundProps> = ({
  children,
}) => {
  const skyColors = getSkyGradient();

  return (
    <View style={styles.container}>
      {/* Sky Gradient */}
      <LinearGradient
        colors={skyColors}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Rolling Hills at bottom */}
      <View style={styles.hillsContainer}>
        <Svg height="200" width={width} viewBox={`0 0 ${width} 200`}>
          {/* Back mountain layer */}
          <Path
            d={`M0,200 L0,120 Q${width * 0.25},80 ${width * 0.5},100 T${width},120 L${width},200 Z`}
            fill={Theme.colors.mountains.secondary}
          />
          
          {/* Front mountain layer */}
          <Path
            d={`M0,200 L0,140 Q${width * 0.3},100 ${width * 0.6},130 T${width},140 L${width},200 Z`}
            fill={Theme.colors.mountains.primary}
          />
          
          {/* Ground layer (gentle rolling curve) */}
          <Path
            d={`M0,200 L0,170 Q${width * 0.25},160 ${width * 0.5},165 T${width},170 L${width},200 Z`}
            fill={Theme.colors.ground.gradient[0]}
          />
        </Svg>
      </View>

      {/* Content */}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hillsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
```

**Alternative simpler version if SVG is too complex:**

**File: `src/components/backgrounds/CurvedBackgroundSimple.tsx`**
```typescript
import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { getSkyGradient } from '@utils/timeBasedSky';

interface CurvedBackgroundProps {
  children?: React.ReactNode;
}

export const CurvedBackground: React.FC<CurvedBackgroundProps> = ({
  children,
}) => {
  const skyColors = getSkyGradient();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={skyColors}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      
      {/* Simplified curved ground - can add SVG hills later */}
      <View style={styles.groundPlaceholder} />
      
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  groundPlaceholder: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    // Can add gradient or color here as placeholder
  },
});
```

**File: `src/components/backgrounds/index.ts`**
```typescript
export { CurvedBackground } from './CurvedBackground';
```

### Acceptance Criteria
- [ ] Sky gradient displays correctly and changes based on time of day
- [ ] Hills/mountains at bottom use curved paths (no straight lines)
- [ ] Mountains have transparency (60% opacity for back layer)
- [ ] Ground uses soft green gradient
- [ ] Background fills entire screen
- [ ] Children render on top of background
- [ ] No performance issues (smooth 60fps)
- [ ] Component works on different screen sizes
- [ ] Can manually test time changes by modifying `getTimeOfDay()` function

### Files to Create
- `src/components/backgrounds/CurvedBackground.tsx`
- `src/components/backgrounds/index.ts`
- `src/components/backgrounds/README.md`

### Notes
- Start with simpler gradient version if SVG curves are complex
- Can iterate on hill curves in future sprints
- Priority is getting time-based sky working correctly

---

## Ticket 1.7: Set Up React Navigation Structure

**Priority:** P0 (Blocking)  
**Estimated Time:** 3-4 hours  
**Depends on:** Ticket 1.1, 1.2

### Description
Install and configure React Navigation with bottom tab navigator and stack navigators. Implement custom rounded tab bar styling that matches the curved design language.

### Technical Details

**Install dependencies:**
```bash
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
# or yarn
```

**File: `src/types/navigation.ts`**
```typescript
import { StackScreenProps } from '@react-navigation/stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

// Bottom Tab Navigator
export type BottomTabParamList = {
  Home: undefined;
  Stats: undefined;
  Settings: undefined;
};

// Root Stack Navigator (for modals)
export type RootStackParamList = {
  Main: undefined;
  AddHabit: undefined;
  HabitDetail: { habitId: string };
  Onboarding: undefined;
};

export type HomeScreenProps = BottomTabScreenProps<BottomTabParamList, 'Home'>;
export type StatsScreenProps = BottomTabScreenProps<BottomTabParamList, 'Stats'>;

// Add more screen props as needed
```

**File: `src/navigation/BottomTabNavigator.tsx`**
```typescript
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import { Theme } from '@styles/theme';

// Placeholder screens (will be built in later sprints)
import { HomeScreen } from '@screens/home/HomeScreen';
import { StatsScreen } from '@screens/stats/StatsScreen';
import { SettingsScreen } from '@screens/settings/SettingsScreen';

// Icons - use react-native-vector-icons or expo-icons
import Icon from 'react-native-vector-icons/Ionicons';

import { BottomTabParamList } from '@types/navigation';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Theme.colors.ui.buffer,
        tabBarInactiveTintColor: Theme.colors.ui.textSecondary,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="stats-chart-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    ...Theme.shadows.soft,
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
    borderTopLeftRadius: Theme.borderRadius.lg,
    borderTopRightRadius: Theme.borderRadius.lg,
  },
  tabBarLabel: {
    ...Theme.typography.caption,
    marginTop: 4,
  },
});
```

**File: `src/navigation/RootNavigator.tsx`**
```typescript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '@types/navigation';

import { BottomTabNavigator } from './BottomTabNavigator';
// Future modal screens will be added here

const Stack = createStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        presentation: 'modal',
      }}
    >
      <Stack.Screen name="Main" component={BottomTabNavigator} />
      
      {/* Modal screens will be added in future sprints:
      <Stack.Screen name="AddHabit" component={AddHabitScreen} />
      <Stack.Screen name="HabitDetail" component={HabitDetailScreen} />
      */}
    </Stack.Navigator>
  );
};
```

**File: `App.tsx` (update)**
```typescript
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
```

**Create placeholder screens:**

**File: `src/screens/home/HomeScreen.tsx`**
```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CurvedBackground } from '@components/backgrounds';
import { Theme } from '@styles/theme';

export const HomeScreen = () => {
  return (
    <CurvedBackground>
      <View style={styles.container}>
        <Text style={styles.text}>Home Screen</Text>
      </View>
    </CurvedBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    ...Theme.typography.h1,
    color: Theme.colors.ui.textPrimary,
  },
});
```

**File: `src/screens/stats/StatsScreen.tsx`**
```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from '@styles/theme';

export const StatsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Stats Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  text: {
    ...Theme.typography.h1,
  },
});
```

**File: `src/screens/settings/SettingsScreen.tsx`**
```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from '@styles/theme';

export const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Settings Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  text: {
    ...Theme.typography.h1,
  },
});
```

### Acceptance Criteria
- [ ] App navigates between Home, Stats, and Settings tabs
- [ ] Tab bar has rounded top corners (20px)
- [ ] Tab bar has soft shadow
- [ ] Active tab shows blue color, inactive shows gray
- [ ] Tab bar icons render correctly
- [ ] Safe area is handled properly (notch, home indicator)
- [ ] Modal presentation is configured for future screens
- [ ] All navigation types are properly defined in TypeScript
- [ ] Home screen shows CurvedBackground component
- [ ] No TypeScript errors in navigation files

### Files to Create
- `src/types/navigation.ts`
- `src/navigation/BottomTabNavigator.tsx`
- `src/navigation/RootNavigator.tsx`
- `src/screens/home/HomeScreen.tsx`
- `src/screens/stats/StatsScreen.tsx`
- `src/screens/settings/SettingsScreen.tsx`
- Update `App.tsx`

---

## Ticket 1.8: Set Up Testing Infrastructure

**Priority:** P1  
**Estimated Time:** 2-3 hours  
**Depends on:** Ticket 1.1

### Description
Configure Jest and React Native Testing Library for unit and integration testing. Create test utilities and write initial smoke tests to ensure the testing infrastructure works.

### Technical Details

**Install dependencies:**
```bash
npm install --save-dev @testing-library/react-native @testing-library/jest-native jest-expo
# or yarn
```

**File: `jest.config.js`**
```javascript
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest-setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.test.{ts,tsx}',
    '!src/**/__tests__/**',
    '!src/types/**',
  ],
  coverageThreshold: {
    global: {
      statements: 70,
      branches: 70,
      functions: 70,
      lines: 70,
    },
  },
};
```

**File: `jest-setup.js`**
```javascript
import '@testing-library/jest-native/extend-expect';

// Mock React Native modules
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Mock Haptics
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  ImpactFeedbackStyle: {
    Light: 'light',
    Medium: 'medium',
    Heavy: 'heavy',
  },
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
```

**File: `src/utils/test-utils.tsx`**
```typescript
import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Create a custom render that includes providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {children}
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from '@testing-library/react-native';

// Override render method
export { customRender as render };
```

**File: `src/__tests__/App.test.tsx`** (Smoke test)
```typescript
import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../../App';

describe('App', () => {
  it('renders without crashing', () => {
    const { getByText } = render(<App />);
    // Just ensure it renders - actual content will be tested in screen tests
    expect(getByText(/home screen/i)).toBeTruthy();
  });
});
```

**File: `src/styles/__tests__/theme.test.ts`**
```typescript
import { Theme } from '../theme';
import { Colors } from '../colors';
import { Spacing } from '../spacing';

describe('Theme', () => {
  it('exports colors correctly', () => {
    expect(Theme.colors).toBeDefined();
    expect(Theme.colors.ui.cardBackground).toBe('#FFFFFF');
    expect(Theme.colors.ui.textPrimary).toBe('#1f2937');
  });

  it('exports spacing correctly', () => {
    expect(Theme.spacing.cardPadding).toBe(20);
    expect(Theme.spacing.xl).toBe(20);
  });

  it('enforces minimum border radius', () => {
    expect(Theme.borderRadius.sm).toBeGreaterThanOrEqual(12);
    expect(Theme.borderRadius.md).toBeGreaterThanOrEqual(16);
  });

  it('sky gradients have correct structure', () => {
    expect(Colors.sky.morning).toHaveLength(2);
    expect(Colors.sky.evening).toHaveLength(2);
  });
});
```

**Update `package.json` scripts:**
```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage --maxWorkers=2"
  }
}
```

### Acceptance Criteria
- [ ] `npm test` or `yarn test` runs successfully
- [ ] Jest configuration is working
- [ ] Testing Library is configured
- [ ] All mocks (AsyncStorage, Haptics, etc.) work correctly
- [ ] Smoke test passes for App component
- [ ] Theme tests pass
- [ ] Test utils file provides custom render with providers
- [ ] Coverage thresholds are set (70%)
- [ ] Test scripts are added to package.json
- [ ] Documentation explains how to run tests

### Files to Create
- `jest.config.js`
- `jest-setup.js`
- `src/utils/test-utils.tsx`
- `src/__tests__/App.test.tsx`
- `src/styles/__tests__/theme.test.ts`
- Update `package.json`

---

## Ticket 1.9: Component Integration Test & Storybook (Optional)

**Priority:** P2 (Nice to have)  
**Estimated Time:** 3-4 hours  
**Depends on:** Tickets 1.3, 1.4, 1.5, 1.6

### Description
Create a test screen that displays all design system components together to verify they render correctly and follow the curved design language. Optionally set up Storybook for component development.

### Technical Details

**File: `src/screens/dev/ComponentShowcase.tsx`**
```typescript
import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CurvedCard } from '@components/cards';
import { PillButton } from '@components/buttons';
import { RoundedInput } from '@components/inputs';
import { CurvedBackground } from '@components/backgrounds';
import { Theme } from '@styles/theme';

export const ComponentShowcase = () => {
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  return (
    <CurvedBackground>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Component Showcase</Text>

          {/* Cards Section */}
          <Text style={styles.sectionTitle}>Cards</Text>
          <CurvedCard style={styles.component}>
            <Text style={styles.cardText}>Default Card (24px radius)</Text>
          </CurvedCard>
          
          <CurvedCard padding={16} borderRadius={20} shadow="medium">
            <Text style={styles.cardText}>Custom Card (20px radius, medium shadow)</Text>
          </CurvedCard>

          {/* Buttons Section */}
          <Text style={styles.sectionTitle}>Buttons</Text>
          <View style={styles.buttonGroup}>
            <PillButton title="Primary" onPress={() => {}} />
            <PillButton title="Secondary" variant="secondary" onPress={() => {}} />
            <PillButton title="Text" variant="text" onPress={() => {}} />
          </View>

          <View style={styles.buttonGroup}>
            <PillButton title="Small" size="small" onPress={() => {}} />
            <PillButton title="Medium" size="medium" onPress={() => {}} />
            <PillButton title="Large" size="large" onPress={() => {}} />
          </View>

          <PillButton 
            title="Full Width" 
            fullWidth 
            onPress={() => {}} 
            style={styles.component}
          />

          <PillButton 
            title="Disabled" 
            disabled 
            onPress={() => {}} 
            style={styles.component}
          />

          {/* Inputs Section */}
          <Text style={styles.sectionTitle}>Inputs</Text>
          <RoundedInput
            label="Habit Name"
            placeholder="Enter habit name"
            value={inputValue}
            onChangeText={setInputValue}
            containerStyle={styles.component}
          />

          <RoundedInput
            label="With Error"
            placeholder="Enter something"
            value=""
            error="This field is required"
            containerStyle={styles.component}
          />

          {/* Typography Section */}
          <Text style={styles.sectionTitle}>Typography</Text>
          <CurvedCard style={styles.component}>
            <Text style={Theme.typography.h1}>Heading 1</Text>
            <Text style={Theme.typography.h2}>Heading 2</Text>
            <Text style={Theme.typography.h3}>Heading 3</Text>
            <Text style={Theme.typography.body}>Body text regular</Text>
            <Text style={Theme.typography.bodyMedium}>Body text medium</Text>
            <Text style={Theme.typography.small}>Small text</Text>
            <Text style={Theme.typography.caption}>Caption text</Text>
            <Text style={Theme.typography.number}>Number: 123</Text>
          </CurvedCard>

          {/* Colors Section */}
          <Text style={styles.sectionTitle}>Colors</Text>
          <CurvedCard style={styles.component}>
            <View style={[styles.colorSwatch, { backgroundColor: Theme.colors.ui.buffer }]}>
              <Text style={styles.colorLabel}>Buffer Blue</Text>
            </View>
            <View style={[styles.colorSwatch, { backgroundColor: Theme.colors.ui.completed }]}>
              <Text style={styles.colorLabel}>Completed Green</Text>
            </View>
            <View style={[styles.colorSwatch, { backgroundColor: Theme.colors.ui.missed }]}>
              <Text style={styles.colorLabel}>Missed Red</Text>
            </View>
          </CurvedCard>
        </ScrollView>
      </SafeAreaView>
    </CurvedBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Theme.spacing.screenPadding,
  },
  title: {
    ...Theme.typography.h1,
    color: Theme.colors.ui.textPrimary,
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    ...Theme.typography.h3,
    color: Theme.colors.ui.textPrimary,
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.md,
  },
  component: {
    marginBottom: Theme.spacing.lg,
  },
  cardText: {
    ...Theme.typography.body,
    color: Theme.colors.ui.textPrimary,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.md,
  },
  colorSwatch: {
    height: 60,
    borderRadius: Theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  colorLabel: {
    ...Theme.typography.bodyMedium,
    color: '#FFFFFF',
  },
});
```

**Add to navigation for development:**

**Update `src/navigation/BottomTabNavigator.tsx`** (add Settings import):
```typescript
// Add import
import { ComponentShowcase } from '@screens/dev/ComponentShowcase';

// Add tab (only in development)
{__DEV__ && (
  <Tab.Screen
    name="Showcase"
    component={ComponentShowcase}
    options={{
      tabBarIcon: ({ color, size }) => (
        <Icon name="color-palette-outline" size={size} color={color} />
      ),
    }}
  />
)}
```

### Optional: Storybook Setup

If time permits, set up Storybook for isolated component development:

```bash
npx sb init --type react_native
```

Follow Storybook React Native documentation to configure stories for each component.

### Acceptance Criteria
- [ ] ComponentShowcase screen displays all design system components
- [ ] All components render with correct curved styling
- [ ] Can navigate to showcase screen in dev mode
- [ ] All button variants display correctly
- [ ] Input states (normal, focused, error) work
- [ ] Typography styles display correctly
- [ ] Color swatches show theme colors
- [ ] Background component works in showcase
- [ ] Screen is scrollable and all content is visible
- [ ] (Optional) Storybook is configured and working

### Files to Create
- `src/screens/dev/ComponentShowcase.tsx`
- Update `src/navigation/BottomTabNavigator.tsx` (add showcase tab)
- (Optional) `.storybook/` configuration files

---

## Ticket 1.10: Documentation & Sprint 1 Wrap-Up

**Priority:** P1  
**Estimated Time:** 2-3 hours  
**Depends on:** All previous tickets

### Description
Create comprehensive documentation for the design system, update the main README, document the development setup, and ensure Sprint 1 is fully complete and ready for Sprint 2.

### Tasks
1. Document design system usage
2. Update main README with setup instructions
3. Create component usage guide
4. Document folder structure
5. Create Sprint 1 completion checklist
6. Tag Git commit for Sprint 1 completion

### Technical Details

**File: `docs/DESIGN_SYSTEM.md`**
```markdown
# Design System Documentation

## Overview
Rhythm uses a curved, organic design language. NO straight lines anywhere.

## Core Principles
- **Curves everywhere**: Minimum 16px border radius
- **Soft shadows**: Never harsh
- **Flowing shapes**: Organic, not geometric
- **Calm colors**: No harsh contrasts
- **Generous spacing**: Let elements breathe

## Theme Usage

### Import
```tsx
import { Theme } from '@styles/theme';
```

### Colors
```tsx
// UI colors
Theme.colors.ui.cardBackground  // #FFFFFF
Theme.colors.ui.textPrimary     // #1f2937
Theme.colors.ui.buffer          // #3b82f6
Theme.colors.ui.completed       // #10b981

// Sky gradients (time-based)
import { getSkyGradient } from '@utils/timeBasedSky';
const colors = getSkyGradient(); // Returns ['#87CEEB', '#E0F6FF'] etc.
```

### Spacing
```tsx
Theme.spacing.sm       // 8px
Theme.spacing.md       // 12px
Theme.spacing.lg       // 16px
Theme.spacing.xl       // 20px
Theme.spacing.xxl      // 24px
```

### Border Radius
```tsx
Theme.borderRadius.sm   // 12px
Theme.borderRadius.md   // 16px
Theme.borderRadius.lg   // 20px
Theme.borderRadius.xl   // 24px
Theme.borderRadius.pill // 9999 (fully rounded)
```

### Shadows
```tsx
...Theme.shadows.soft    // Default shadow
...Theme.shadows.medium  // Elevated shadow
...Theme.shadows.none    // No shadow
```

### Typography
```tsx
Theme.typography.h1          // 32px, Display, 600
Theme.typography.h2          // 24px, Display, 600
Theme.typography.body        // 16px, Text, 400
Theme.typography.bodyMedium  // 16px, Text, 500
```

## Components

### CurvedCard
```tsx
import { CurvedCard } from '@components/cards';

<CurvedCard>
  <Text>Content</Text>
</CurvedCard>

// Custom props
<CurvedCard 
  padding={16}
  borderRadius={20}
  shadow="medium"
>
  <Text>Custom</Text>
</CurvedCard>
```

### PillButton
```tsx
import { PillButton } from '@components/buttons';

<PillButton title="Save" onPress={handleSave} />

// Variants
<PillButton title="Secondary" variant="secondary" onPress={() => {}} />
<PillButton title="Text" variant="text" onPress={() => {}} />

// Sizes
<PillButton title="Small" size="small" onPress={() => {}} />
<PillButton title="Large" size="large" onPress={() => {}} />

// States
<PillButton title="Loading" loading onPress={() => {}} />
<PillButton title="Disabled" disabled onPress={() => {}} />
```

### RoundedInput
```tsx
import { RoundedInput } from '@components/inputs';

<RoundedInput
  label="Habit Name"
  placeholder="Enter name"
  value={value}
  onChangeText={setValue}
/>

// With error
<RoundedInput
  label="Email"
  value={email}
  onChangeText={setEmail}
  error="Invalid email"
/>
```

### CurvedBackground
```tsx
import { CurvedBackground } from '@components/backgrounds';

<CurvedBackground>
  <View>
    {/* Your content */}
  </View>
</CurvedBackground>
```

## Design Checklist

Before shipping any new component:
- [ ] No straight lines (minimum 16px border radius)
- [ ] Soft shadows (never harsh)
- [ ] Uses theme colors (no hardcoded values)
- [ ] Generous spacing (follows theme.spacing)
- [ ] Typography from theme (no custom font sizes)
- [ ] Smooth animations (200-400ms, cubic-bezier easing)
- [ ] Accessible (44px min tap target, 4.5:1 contrast)
```

**File: `README.md` (update)**
```markdown
# Rhythm - Habit Tracker

Track rhythms, not streaks. Build lasting habits with grace days.

## Design Language
- **Curved, organic design** - No straight lines anywhere
- **Time-based sky gradients** - Background changes throughout the day
- **Calm confidence** - Encouraging, not anxious

## Setup

### Prerequisites
- Node.js 16+
- React Native development environment
- iOS Simulator or Android Emulator

### Installation
```bash
# Clone repository
git clone <repo-url>
cd rhythm-habit-tracker

# Install dependencies
npm install
# or
yarn install

# Install iOS pods (Mac only)
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Development
```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Check coverage
npm run test:coverage

# Lint code
npm run lint

# View component showcase (dev only)
# Navigate to the "Showcase" tab in the app
```

## Project Structure
```
src/
├── components/        # Reusable UI components
│   ├── cards/        # CurvedCard
│   ├── buttons/      # PillButton
│   ├── inputs/       # RoundedInput
│   └── backgrounds/  # CurvedBackground
├── screens/          # Screen components
├── navigation/       # React Navigation setup
├── styles/           # Theme, colors, typography
├── types/            # TypeScript definitions
└── utils/            # Helper functions

docs/                 # Documentation
└── DESIGN_SYSTEM.md  # Design system guide
```

## Tech Stack
- React Native with TypeScript
- React Navigation
- AsyncStorage (local data)
- React Native SVG (curved shapes)
- Jest + Testing Library (testing)

## Current Sprint: Sprint 1 ✅
Foundation & Design System complete

### Completed
- [x] Project setup with TypeScript
- [x] Design system (theme, colors, spacing)
- [x] Core components (CurvedCard, PillButton, RoundedInput)
- [x] CurvedBackground with time-based sky
- [x] Navigation structure
- [x] Testing infrastructure

## Next Sprint: Sprint 2
Data Architecture & Local Storage

---

For detailed design system documentation, see [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
```

**File: `SPRINT_1_CHECKLIST.md`**
```markdown
# Sprint 1 Completion Checklist

## Infrastructure
- [x] React Native project initialized
- [x] TypeScript configured
- [x] Folder structure created
- [x] ESLint and Prettier configured
- [x] Git repository initialized

## Design System
- [x] Theme configuration (colors, spacing, shadows)
- [x] Typography system with SF Pro fonts
- [x] Time-based sky gradient system
- [x] Border radius constants (all ≥16px)

## Components
- [x] CurvedCard component with tests
- [x] PillButton component (3 variants) with tests
- [x] RoundedInput component with tests
- [x] CurvedBackground component (sky + hills)

## Navigation
- [x] React Navigation installed and configured
- [x] Bottom tab navigator with rounded styling
- [x] Placeholder screens (Home, Stats, Settings)
- [x] Navigation types defined

## Testing
- [x] Jest configured
- [x] Testing Library set up
- [x] Test utils created
- [x] Smoke tests passing
- [x] Component tests passing

## Documentation
- [x] Design system documentation
- [x] README with setup instructions
- [x] Component usage examples
- [x] Each component has README

## Verification
- [x] App launches without errors
- [x] Can navigate between tabs
- [x] Components display correctly
- [x] Background changes with time of day
- [x] All tests pass (`npm test`)
- [x] No TypeScript errors
- [x] No ESLint errors

## Ready for Sprint 2
- [x] All components are reusable
- [x] Theme system is scalable
- [x] Navigation structure supports future modals
- [x] Testing infrastructure ready for new tests
- [x] Documentation is up to date

---

**Status: COMPLETE** ✅

**Sprint 1 Duration:** 5 days  
**Completed:** [Date]  
**Tagged commit:** `sprint-1-complete`
```

### Tasks to Complete

1. **Create documentation files:**
   - `docs/DESIGN_SYSTEM.md`
   - Update `README.md`
   - Create `SPRINT_1_CHECKLIST.md`

2. **Verify all previous tickets:**
   - Run through checklist
   - Fix any remaining issues
   - Ensure all tests pass

3. **Git housekeeping:**
   ```bash
   git add .
   git commit -m "Complete Sprint 1: Foundation & Design System"
   git tag sprint-1-complete
   git push origin main --tags
   ```

4. **Prepare for Sprint 2:**
   - Review Sprint 2 requirements (Data Architecture)
   - Ensure all Sprint 1 blockers are resolved

### Acceptance Criteria
- [ ] All documentation files created and complete
- [ ] README has clear setup instructions
- [ ] Design system is fully documented with examples
- [ ] Sprint 1 checklist shows all items complete
- [ ] All tests pass (`npm test`)
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] App launches and navigates correctly
- [ ] Git commit tagged as `sprint-1-complete`
- [ ] Ready to begin Sprint 2

### Files to Create/Update
- `docs/DESIGN_SYSTEM.md`
- `README.md` (update)
- `SPRINT_1_CHECKLIST.md`

---

## Sprint 1 Summary

**Total Tickets:** 10  
**Estimated Duration:** 5 days  
**Key Deliverables:**
1. Complete project foundation
2. Fully implemented design system
3. Core reusable components
4. Navigation structure
5. Testing infrastructure
6. Comprehensive documentation

**Ready for Sprint 2:** Data Architecture & Local Storage
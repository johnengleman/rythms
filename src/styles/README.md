# Styles

Theme configuration and design system.

## Files

- `theme.ts` - Main theme export combining all style modules
- `colors.ts` - Color palette (sky gradients, UI colors)
- `spacing.ts` - Spacing scale
- `shadows.ts` - Shadow styles
- `typography.ts` - Typography system (SF Pro fonts)

## Usage

```typescript
import { Theme } from '@styles/theme';

// Use theme values in StyleSheet
const styles = StyleSheet.create({
  container: {
    padding: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.xl,
    ...Theme.shadows.soft,
  },
});
```

/**
 * PillButton Component
 *
 * A fully rounded (pill-shaped) button component with multiple variants and sizes.
 * Includes haptic feedback for iOS to create a satisfying tactile response.
 *
 * Features:
 * - Three variants: primary (filled), secondary (outline), text (no background)
 * - Three sizes: small, medium, large
 * - Loading state with spinner
 * - Disabled state
 * - Full width option
 * - Haptic feedback on iOS
 * - Smooth press animation
 *
 * @example
 * // Primary button
 * <PillButton title="Save" onPress={handleSave} />
 *
 * @example
 * // Secondary button (outline)
 * <PillButton title="Cancel" variant="secondary" onPress={handleCancel} />
 *
 * @example
 * // Loading state
 * <PillButton title="Saving..." loading onPress={handleSave} />
 */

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
import * as Haptics from 'expo-haptics';
import { Theme } from '../../styles/theme';

/** Button visual variants */
export type ButtonVariant = 'primary' | 'secondary' | 'text';

/** Button size options */
export type ButtonSize = 'small' | 'medium' | 'large';

export interface PillButtonProps {
  /** Button text label */
  title: string;

  /** Function called when button is pressed */
  onPress: () => void;

  /** Visual style variant (default: 'primary') */
  variant?: ButtonVariant;

  /** Button size (default: 'medium') */
  size?: ButtonSize;

  /** Whether button is disabled (default: false) */
  disabled?: boolean;

  /** Show loading spinner (default: false) */
  loading?: boolean;

  /** Additional button container styles */
  style?: ViewStyle;

  /** Additional text styles */
  textStyle?: TextStyle;

  /** Expand button to full container width (default: false) */
  fullWidth?: boolean;

  /** Enable haptic feedback on press (default: true, iOS only) */
  haptic?: boolean;

  /** Test ID for testing */
  testID?: string;
}

/**
 * PillButton - A pill-shaped button with multiple variants and states
 *
 * All buttons are fully rounded (pill-shaped) following the app's curved design language.
 */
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
  testID,
}) => {
  /**
   * Handle button press with optional haptic feedback
   */
  const handlePress = () => {
    // Trigger haptic feedback on iOS
    if (haptic && !disabled && !loading && Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    // Call the onPress handler
    onPress();
  };

  // Compose button container styles
  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    (disabled || loading) && styles.disabled,
    style,
  ];

  // Compose text styles
  const textStyles = [
    styles.text,
    styles[`${variant}Text` as keyof typeof styles],
    styles[`${size}Text` as keyof typeof styles],
    (disabled || loading) && styles.disabledText,
    textStyle,
  ];

  // Determine spinner color based on variant
  const spinnerColor = variant === 'primary' ? '#FFFFFF' : Theme.colors.ui.buffer;

  return (
    <TouchableOpacity
      testID={testID}
      style={buttonStyle}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{
        disabled: disabled || loading,
        busy: loading,
      }}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} size="small" />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Base button styles
  base: {
    borderRadius: Theme.borderRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  // Variant styles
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

  // Size styles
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

  // Text styles by variant
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600' as TextStyle['fontWeight'],
  },
  secondaryText: {
    color: Theme.colors.ui.buffer,
    fontWeight: '600' as TextStyle['fontWeight'],
  },
  textText: {
    color: Theme.colors.ui.textPrimary,
    fontWeight: '500' as TextStyle['fontWeight'],
  },

  // Text styles by size
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },

  // State styles
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 1, // Text opacity controlled by container
  },

  // Layout styles
  fullWidth: {
    width: '100%',
  },
});

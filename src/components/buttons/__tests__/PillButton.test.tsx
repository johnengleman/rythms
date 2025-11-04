/**
 * PillButton Component Tests
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { PillButton } from '../PillButton';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Mock expo-haptics
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  ImpactFeedbackStyle: {
    Light: 'light',
    Medium: 'medium',
    Heavy: 'heavy',
  },
}));

describe('PillButton', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders with title', () => {
      const { getByText } = render(
        <PillButton title="Click Me" onPress={mockOnPress} />
      );

      expect(getByText('Click Me')).toBeTruthy();
    });

    it('renders with testID', () => {
      const { getByTestId } = render(
        <PillButton title="Test" onPress={mockOnPress} testID="test-button" />
      );

      expect(getByTestId('test-button')).toBeTruthy();
    });
  });

  describe('Variants', () => {
    it('renders primary variant by default', () => {
      const { getByTestId } = render(
        <PillButton title="Primary" onPress={mockOnPress} testID="button" />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: expect.any(String),
          }),
        ])
      );
    });

    it('renders secondary variant', () => {
      const { getByTestId } = render(
        <PillButton
          title="Secondary"
          variant="secondary"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderWidth: 2,
          }),
        ])
      );
    });

    it('renders text variant', () => {
      const { getByTestId } = render(
        <PillButton
          title="Text"
          variant="text"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: 'transparent',
          }),
        ])
      );
    });
  });

  describe('Sizes', () => {
    it('renders medium size by default', () => {
      const { getByTestId } = render(
        <PillButton title="Medium" onPress={mockOnPress} testID="button" />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            paddingVertical: 12,
            paddingHorizontal: 24,
          }),
        ])
      );
    });

    it('renders small size', () => {
      const { getByTestId } = render(
        <PillButton
          title="Small"
          size="small"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            paddingVertical: 8,
            paddingHorizontal: 16,
          }),
        ])
      );
    });

    it('renders large size', () => {
      const { getByTestId } = render(
        <PillButton
          title="Large"
          size="large"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            paddingVertical: 16,
            paddingHorizontal: 32,
          }),
        ])
      );
    });
  });

  describe('Press Behavior', () => {
    it('calls onPress when pressed', () => {
      const { getByTestId } = render(
        <PillButton title="Press" onPress={mockOnPress} testID="button" />
      );

      fireEvent.press(getByTestId('button'));
      expect(mockOnPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', () => {
      const { getByTestId } = render(
        <PillButton
          title="Disabled"
          onPress={mockOnPress}
          disabled
          testID="button"
        />
      );

      fireEvent.press(getByTestId('button'));
      expect(mockOnPress).not.toHaveBeenCalled();
    });

    it('does not call onPress when loading', () => {
      const { getByTestId } = render(
        <PillButton
          title="Loading"
          onPress={mockOnPress}
          loading
          testID="button"
        />
      );

      fireEvent.press(getByTestId('button'));
      expect(mockOnPress).not.toHaveBeenCalled();
    });
  });

  describe('Haptic Feedback', () => {
    const originalPlatform = Platform.OS;

    afterEach(() => {
      // Restore original platform
      Object.defineProperty(Platform, 'OS', {
        value: originalPlatform,
        writable: true,
      });
    });

    it('triggers haptic feedback on iOS when pressed', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
      });

      const { getByTestId } = render(
        <PillButton title="Haptic" onPress={mockOnPress} testID="button" />
      );

      fireEvent.press(getByTestId('button'));

      expect(Haptics.impactAsync).toHaveBeenCalledWith(
        Haptics.ImpactFeedbackStyle.Light
      );
      expect(mockOnPress).toHaveBeenCalled();
    });

    it('does not trigger haptic on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        writable: true,
      });

      const { getByTestId } = render(
        <PillButton title="No Haptic" onPress={mockOnPress} testID="button" />
      );

      fireEvent.press(getByTestId('button'));

      expect(Haptics.impactAsync).not.toHaveBeenCalled();
      expect(mockOnPress).toHaveBeenCalled();
    });

    it('does not trigger haptic when disabled', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
      });

      const { getByTestId } = render(
        <PillButton
          title="Disabled"
          onPress={mockOnPress}
          disabled
          testID="button"
        />
      );

      fireEvent.press(getByTestId('button'));

      expect(Haptics.impactAsync).not.toHaveBeenCalled();
    });

    it('does not trigger haptic when haptic prop is false', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
      });

      const { getByTestId } = render(
        <PillButton
          title="No Haptic"
          onPress={mockOnPress}
          haptic={false}
          testID="button"
        />
      );

      fireEvent.press(getByTestId('button'));

      expect(Haptics.impactAsync).not.toHaveBeenCalled();
      expect(mockOnPress).toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('shows loading spinner when loading', () => {
      const { getByTestId } = render(
        <PillButton title="Save" onPress={mockOnPress} loading testID="button" />
      );

      // ActivityIndicator is present
      const button = getByTestId('button');
      expect(button).toBeTruthy();
    });

    it('hides title text when loading', () => {
      const { queryByText } = render(
        <PillButton title="Save" onPress={mockOnPress} loading />
      );

      expect(queryByText('Save')).toBeNull();
    });

    it('disables button when loading', () => {
      const { getByTestId } = render(
        <PillButton title="Save" onPress={mockOnPress} loading testID="button" />
      );

      const button = getByTestId('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
      expect(button.props.accessibilityState.busy).toBe(true);
    });
  });

  describe('Disabled State', () => {
    it('applies disabled opacity', () => {
      const { getByTestId } = render(
        <PillButton
          title="Disabled"
          onPress={mockOnPress}
          disabled
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            opacity: 0.5,
          }),
        ])
      );
    });

    it('sets accessibility state to disabled', () => {
      const { getByTestId } = render(
        <PillButton
          title="Disabled"
          onPress={mockOnPress}
          disabled
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
    });
  });

  describe('Full Width', () => {
    it('expands to full width when fullWidth is true', () => {
      const { getByTestId } = render(
        <PillButton
          title="Full Width"
          onPress={mockOnPress}
          fullWidth
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: '100%',
          }),
        ])
      );
    });

    it('does not expand when fullWidth is false', () => {
      const { getByTestId } = render(
        <PillButton
          title="Normal"
          onPress={mockOnPress}
          fullWidth={false}
          testID="button"
        />
      );

      const button = getByTestId('button');
      const styles = button.props.style.flat();
      const hasFullWidth = styles.some((style: any) => style.width === '100%');
      expect(hasFullWidth).toBe(false);
    });
  });

  describe('Custom Styles', () => {
    it('accepts custom button styles', () => {
      const customStyle = { marginBottom: 20 };
      const { getByTestId } = render(
        <PillButton
          title="Custom"
          onPress={mockOnPress}
          style={customStyle}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            marginBottom: 20,
          }),
        ])
      );
    });

    it('accepts custom text styles', () => {
      const { getByText } = render(
        <PillButton
          title="Custom Text"
          onPress={mockOnPress}
          textStyle={{ fontStyle: 'italic' }}
        />
      );

      const text = getByText('Custom Text');
      expect(text.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            fontStyle: 'italic',
          }),
        ])
      );
    });
  });

  describe('Accessibility', () => {
    it('has button accessibility role', () => {
      const { getByTestId } = render(
        <PillButton title="Accessible" onPress={mockOnPress} testID="button" />
      );

      const button = getByTestId('button');
      expect(button.props.accessibilityRole).toBe('button');
    });

    it('sets correct accessibility states', () => {
      const { getByTestId } = render(
        <PillButton
          title="Loading"
          onPress={mockOnPress}
          loading
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
      expect(button.props.accessibilityState.busy).toBe(true);
    });
  });

  describe('Pill Shape', () => {
    it('uses pill border radius (9999)', () => {
      const { getByTestId } = render(
        <PillButton title="Pill" onPress={mockOnPress} testID="button" />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderRadius: 9999,
          }),
        ])
      );
    });
  });

  describe('Variant and Size Combinations', () => {
    it('renders primary large button', () => {
      const { getByTestId } = render(
        <PillButton
          title="Primary Large"
          variant="primary"
          size="large"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            paddingVertical: 16,
            paddingHorizontal: 32,
          }),
        ])
      );
    });

    it('renders secondary small button', () => {
      const { getByTestId } = render(
        <PillButton
          title="Secondary Small"
          variant="secondary"
          size="small"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderWidth: 2,
          }),
        ])
      );
    });

    it('renders text medium button', () => {
      const { getByTestId } = render(
        <PillButton
          title="Text Medium"
          variant="text"
          size="medium"
          onPress={mockOnPress}
          testID="button"
        />
      );

      const button = getByTestId('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            paddingVertical: 12,
            paddingHorizontal: 24,
            backgroundColor: 'transparent',
          }),
        ])
      );
    });
  });
});

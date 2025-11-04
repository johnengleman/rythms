/**
 * CurvedCard Component
 *
 * The base card component for all card-based UI elements.
 * Follows the design language of curved, organic shapes with soft shadows.
 *
 * Features:
 * - Rounded corners (minimum 16px, default 24px)
 * - Soft shadows
 * - Customizable padding and border radius
 * - White background
 *
 * @example
 * <CurvedCard>
 *   <Text>Card content</Text>
 * </CurvedCard>
 *
 * @example
 * <CurvedCard
 *   padding={16}
 *   borderRadius={20}
 *   shadow="medium"
 *   style={{ marginBottom: 16 }}
 * >
 *   <Text>Custom card</Text>
 * </CurvedCard>
 */

import React from 'react';
import {
  View,
  ViewStyle,
  StyleSheet,
  StyleProp,
} from 'react-native';
import { Theme } from '../../styles/theme';

interface CurvedCardProps {
  /** Content to render inside the card */
  children: React.ReactNode;

  /** Additional styles to apply to the card */
  style?: StyleProp<ViewStyle>;

  /** Inner padding (default: 20) */
  padding?: number;

  /** Border radius (default: 24, minimum enforced: 16) */
  borderRadius?: number;

  /** Shadow style (default: 'soft') */
  shadow?: 'soft' | 'medium' | 'none';

  /** Test ID for testing */
  testID?: string;
}

/**
 * CurvedCard component
 *
 * A reusable card component with rounded corners and soft shadows.
 * All card-based UI in the app should use this component.
 */
export const CurvedCard: React.FC<CurvedCardProps> = ({
  children,
  style,
  padding = Theme.spacing.cardPadding,
  borderRadius = Theme.borderRadius.xl,
  shadow = 'soft',
  testID,
}) => {
  // Enforce minimum border radius of 16px
  const safeBorderRadius = Math.max(borderRadius, Theme.borderRadius.md);

  // Get shadow style from theme
  const shadowStyle = Theme.shadows[shadow];

  return (
    <View
      testID={testID}
      style={[
        styles.card,
        {
          padding,
          borderRadius: safeBorderRadius,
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

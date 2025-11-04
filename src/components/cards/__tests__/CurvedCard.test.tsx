/**
 * CurvedCard Component Tests
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { Text, View } from 'react-native';
import { CurvedCard } from '../CurvedCard';
import { Theme } from '../../../styles/theme';

describe('CurvedCard', () => {
  describe('Rendering', () => {
    it('renders children correctly', () => {
      const { getByText } = render(
        <CurvedCard>
          <Text>Test Content</Text>
        </CurvedCard>
      );

      expect(getByText('Test Content')).toBeTruthy();
    });

    it('renders multiple children', () => {
      const { getByText } = render(
        <CurvedCard>
          <Text>First Child</Text>
          <Text>Second Child</Text>
        </CurvedCard>
      );

      expect(getByText('First Child')).toBeTruthy();
      expect(getByText('Second Child')).toBeTruthy();
    });

    it('renders with testID', () => {
      const { getByTestId } = render(
        <CurvedCard testID="test-card">
          <Text>Content</Text>
        </CurvedCard>
      );

      expect(getByTestId('test-card')).toBeTruthy();
    });
  });

  describe('Default Props', () => {
    it('uses default padding from theme', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card">
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            padding: Theme.spacing.cardPadding,
          }),
        ])
      );
    });

    it('uses default border radius (24px) from theme', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card">
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderRadius: Theme.borderRadius.xl,
          }),
        ])
      );
    });

    it('uses soft shadow by default', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card">
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            shadowColor: Theme.shadows.soft.shadowColor,
          }),
        ])
      );
    });

    it('uses white background color', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card">
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: Theme.colors.ui.cardBackground,
          }),
        ])
      );
    });
  });

  describe('Custom Props', () => {
    it('accepts custom padding', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" padding={16}>
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            padding: 16,
          }),
        ])
      );
    });

    it('accepts custom border radius', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" borderRadius={20}>
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderRadius: 20,
          }),
        ])
      );
    });

    it('accepts medium shadow', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" shadow="medium">
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            shadowColor: Theme.shadows.medium.shadowColor,
          }),
        ])
      );
    });

    it('accepts no shadow', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" shadow="none">
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            shadowOpacity: 0,
          }),
        ])
      );
    });

    it('accepts custom styles', () => {
      const customStyle = { marginBottom: 16, marginTop: 8 };
      const { getByTestId } = render(
        <CurvedCard testID="card" style={customStyle}>
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            marginBottom: 16,
            marginTop: 8,
          }),
        ])
      );
    });
  });

  describe('Border Radius Enforcement', () => {
    it('enforces minimum border radius of 16px', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" borderRadius={8}>
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      // Should enforce minimum of 16px, not use 8px
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderRadius: 16,
          }),
        ])
      );
    });

    it('enforces minimum border radius when 0 is provided', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" borderRadius={0}>
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderRadius: 16,
          }),
        ])
      );
    });

    it('allows border radius greater than minimum', () => {
      const { getByTestId } = render(
        <CurvedCard testID="card" borderRadius={32}>
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderRadius: 32,
          }),
        ])
      );
    });
  });

  describe('Complex Children', () => {
    it('renders nested components', () => {
      const { getByText } = render(
        <CurvedCard>
          <View>
            <Text>Nested Text</Text>
          </View>
        </CurvedCard>
      );

      expect(getByText('Nested Text')).toBeTruthy();
    });

    it('renders multiple nested levels', () => {
      const { getByText } = render(
        <CurvedCard>
          <View>
            <View>
              <Text>Deeply Nested</Text>
            </View>
          </View>
        </CurvedCard>
      );

      expect(getByText('Deeply Nested')).toBeTruthy();
    });
  });

  describe('Prop Combinations', () => {
    it('handles all custom props together', () => {
      const { getByTestId } = render(
        <CurvedCard
          testID="card"
          padding={12}
          borderRadius={18}
          shadow="medium"
          style={{ marginBottom: 10 }}
        >
          <Text>Content</Text>
        </CurvedCard>
      );

      const card = getByTestId('card');
      expect(card.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            padding: 12,
            borderRadius: 18,
            marginBottom: 10,
          }),
        ])
      );
    });
  });
});

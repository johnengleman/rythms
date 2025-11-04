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

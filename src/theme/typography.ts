// TripFlow — Aurora Design System: Typography
import { Platform } from 'react-native';

export const FontFamily = {
  heading: 'Outfit_700Bold',
  headingMedium: 'Outfit_600SemiBold',
  headingLight: 'Outfit_500Medium',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const;

export const FontSize = {
  // Display
  display: 36,
  displaySm: 30,

  // Headings
  h1: 28,
  h2: 24,
  h3: 20,
  h4: 18,

  // Body
  lg: 17,
  md: 15,
  sm: 13,
  xs: 11,

  // Special
  price: 32,
  priceSm: 24,
  label: 12,
  badge: 10,
} as const;

export const LineHeight = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.7,
} as const;

export const LetterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1.0,
  widest: 2.0,
} as const;

// Pre-built text styles
export const TextStyles = {
  displayLarge: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.display,
    letterSpacing: LetterSpacing.tight,
    lineHeight: FontSize.display * LineHeight.tight,
  },
  displaySmall: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.displaySm,
    letterSpacing: LetterSpacing.tight,
    lineHeight: FontSize.displaySm * LineHeight.tight,
  },
  h1: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.h1,
    letterSpacing: LetterSpacing.tight,
    lineHeight: FontSize.h1 * LineHeight.tight,
  },
  h2: {
    fontFamily: FontFamily.headingMedium,
    fontSize: FontSize.h2,
    letterSpacing: LetterSpacing.normal,
    lineHeight: FontSize.h2 * LineHeight.tight,
  },
  h3: {
    fontFamily: FontFamily.headingMedium,
    fontSize: FontSize.h3,
    letterSpacing: LetterSpacing.normal,
    lineHeight: FontSize.h3 * LineHeight.normal,
  },
  h4: {
    fontFamily: FontFamily.headingLight,
    fontSize: FontSize.h4,
    letterSpacing: LetterSpacing.normal,
    lineHeight: FontSize.h4 * LineHeight.normal,
  },
  bodyLarge: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.lg,
    letterSpacing: LetterSpacing.normal,
    lineHeight: FontSize.lg * LineHeight.relaxed,
  },
  body: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.md,
    letterSpacing: LetterSpacing.normal,
    lineHeight: FontSize.md * LineHeight.relaxed,
  },
  bodySmall: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.sm,
    letterSpacing: LetterSpacing.normal,
    lineHeight: FontSize.sm * LineHeight.relaxed,
  },
  caption: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.xs,
    letterSpacing: LetterSpacing.wide,
    lineHeight: FontSize.xs * LineHeight.normal,
  },
  label: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: FontSize.label,
    letterSpacing: LetterSpacing.wider,
    lineHeight: FontSize.label * LineHeight.normal,
    textTransform: 'uppercase' as const,
  },
  price: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.price,
    letterSpacing: LetterSpacing.tight,
    lineHeight: FontSize.price * LineHeight.tight,
  },
  priceSmall: {
    fontFamily: FontFamily.headingMedium,
    fontSize: FontSize.priceSm,
    letterSpacing: LetterSpacing.tight,
    lineHeight: FontSize.priceSm * LineHeight.tight,
  },
  button: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: FontSize.md,
    letterSpacing: LetterSpacing.wide,
    lineHeight: FontSize.md * LineHeight.normal,
  },
  buttonSmall: {
    fontFamily: FontFamily.bodyMedium,
    fontSize: FontSize.sm,
    letterSpacing: LetterSpacing.wide,
    lineHeight: FontSize.sm * LineHeight.normal,
  },
} as const;

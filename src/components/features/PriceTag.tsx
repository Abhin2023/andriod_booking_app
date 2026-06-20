import React, { useEffect } from 'react';
import { Text, View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { Colors, FontFamily, FontSize, Spacing } from '../../theme';

interface PriceTagProps {
  amount: number;
  currency?: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  style?: StyleProp<ViewStyle>;
}

const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
};

export function PriceTag({
  amount,
  currency = 'USD',
  size = 'md',
  animated = false,
  style,
}: PriceTagProps) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (animated) {
      scale.value = withSequence(
        withSpring(1.1, { damping: 10 }),
        withSpring(1, { damping: 15 })
      );
    }
  }, [amount, animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const symbol = currencySymbols[currency] || '$';
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const fontSizeMap = {
    sm: FontSize.priceSm,
    md: FontSize.price,
    lg: FontSize.display,
  };

  const fontFamilyMap = {
    sm: FontFamily.headingMedium,
    md: FontFamily.heading,
    lg: FontFamily.heading,
  };

  const Wrapper = animated ? Animated.View : View;
  const wrapperStyle = animated ? animatedStyle : undefined;

  return (
    <Wrapper style={[styles.container, wrapperStyle, style]}>
      <Text
        style={[
          styles.symbol,
          { fontSize: fontSizeMap[size] * 0.5, fontFamily: fontFamilyMap[size] },
        ]}
      >
        {symbol}
      </Text>
      <Text
        style={[
          styles.amount,
          { fontSize: fontSizeMap[size], fontFamily: fontFamilyMap[size] },
        ]}
      >
        {formatted}
      </Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  symbol: {
    color: Colors.textPrimary,
    marginRight: 2,
  },
  amount: {
    color: Colors.textPrimary,
  },
});

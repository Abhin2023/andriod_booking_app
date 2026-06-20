import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily } from '../../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BAR_HEIGHT = 6;

interface PricePoint {
  amount: number;
  label: string;
  isSelected?: boolean;
}

interface PriceComparisonBarProps {
  prices: PricePoint[];
  selectedPrice?: number;
  currency?: string;
}

export function PriceComparisonBar({
  prices,
  selectedPrice,
  currency = '$',
}: PriceComparisonBarProps) {
  const sorted = [...prices].sort((a, b) => a.amount - b.amount);
  const min = sorted[0]?.amount || 0;
  const max = sorted[sorted.length - 1]?.amount || 0;
  const range = max - min || 1;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Price Comparison</Text>

      {/* Bar */}
      <View style={styles.barContainer}>
        <View style={styles.barTrack}>
          {sorted.map((p, i) => {
            const position = ((p.amount - min) / range) * 100;
            const isSelected = p.amount === selectedPrice;

            return (
              <View
                key={i}
                style={[
                  styles.barDot,
                  {
                    left: `${position}%`,
                    backgroundColor: isSelected ? Colors.accent : Colors.textMuted,
                    width: isSelected ? 14 : 10,
                    height: isSelected ? 14 : 10,
                    borderRadius: isSelected ? 7 : 5,
                    marginLeft: isSelected ? -7 : -5,
                  },
                ]}
              >
                {isSelected && (
                  <View style={styles.selectedRing} />
                )}
              </View>
            );
          })}
        </View>
      </View>

      {/* Min/Max labels */}
      <View style={styles.rangeRow}>
        <Text style={styles.rangeText}>
          {currency}{min}
        </Text>
        <Text style={styles.rangeText}>
          {currency}{max}
        </Text>
      </View>

      {/* Price labels */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.labelsScroll}>
        <View style={styles.labelsRow}>
          {sorted.map((p, i) => (
            <View
              key={i}
              style={[
                styles.labelChip,
                p.amount === selectedPrice && styles.labelChipSelected,
              ]}
            >
              <Text
                style={[
                  styles.labelText,
                  p.amount === selectedPrice && styles.labelTextSelected,
                ]}
              >
                {p.label}: {currency}{p.amount}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  title: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
  },
  barContainer: {
    paddingVertical: Spacing.md,
  },
  barTrack: {
    height: BAR_HEIGHT,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BAR_HEIGHT / 2,
    position: 'relative',
    justifyContent: 'center',
  },
  barDot: {
    position: 'absolute',
    top: -2,
    backgroundColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRing: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.accent,
    opacity: 0.3,
  },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  rangeText: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
  labelsScroll: {
    marginLeft: -Spacing.xs,
  },
  labelsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  labelChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  labelChipSelected: {
    backgroundColor: 'rgba(79,195,247,0.15)',
    borderColor: Colors.accent,
  },
  labelText: {
    ...TextStyles.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  labelTextSelected: {
    color: Colors.accent,
    fontFamily: FontFamily.bodySemiBold,
  },
});

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily, Shadows } from '../../src/theme';
import { GlassCard, GradientButton } from '../../src/components/ui';

const { width, height } = Dimensions.get('window');

export default function BookingConfirmScreen() {
  const checkmarkScale = useSharedValue(0);
  const checkmarkOpacity = useSharedValue(0);

  useEffect(() => {
    checkmarkScale.value = withSequence(
      withSpring(0, { damping: 8 }),
      withSpring(1.2, { damping: 10 }),
      withSpring(1, { damping: 15 })
    );
    checkmarkOpacity.value = withSequence(
      withSpring(0),
      withSpring(1)
    );
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const checkmarkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkmarkScale.value }],
    opacity: checkmarkOpacity.value,
  }));

  const handleShare = async () => {
    try {
      await Share.share({
        message: `TripFlow Booking Confirmed! Reference: TRP-7F2K9\nJFK → LAX • Jul 15, 2026\nTotal: $349.00`,
      });
    } catch {}
  };

  const handleAddToCalendar = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <LinearGradient
      colors={[...Colors.gradientBackground]}
      style={styles.container}
    >
      <StatusBar style="light" />

      <View style={styles.content}>
        {/* Animated Checkmark */}
        <Animated.View style={[styles.checkmarkContainer, checkmarkStyle]}>
          <LinearGradient
            colors={[...Colors.gradientSuccess]}
            style={styles.checkmarkCircle}
          >
            <Ionicons name="checkmark" size={48} color={Colors.textPrimary} />
          </LinearGradient>
        </Animated.View>

        {/* Success Text */}
        <Animated.View entering={FadeInUp.duration(600).delay(400)} style={styles.successSection}>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successSubtitle}>
            Your trip has been booked successfully
          </Text>
        </Animated.View>

        {/* Booking Reference */}
        <Animated.View entering={FadeInDown.duration(600).delay(500)}>
          <GlassCard variant="elevated" padding={Spacing['2xl']} style={styles.refCard}>
            <Text style={styles.refLabel}>Booking Reference</Text>
            <Text style={styles.refCode}>TRP-7F2K9</Text>
            <View style={styles.refDivider} />
            <View style={styles.refStatusRow}>
              <Ionicons name="shield-checkmark" size={18} color={Colors.success} />
              <Text style={styles.refStatus}>Confirmed</Text>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Trip Summary */}
        <Animated.View entering={FadeInDown.duration(600).delay(600)}>
          <GlassCard variant="default" padding={Spacing.xl} style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Trip Summary</Text>

            <View style={styles.summaryRow}>
              <View style={styles.summaryIcon}>
                <Ionicons name="airplane" size={18} color={Colors.accent} />
              </View>
              <View style={styles.summaryContent}>
                <Text style={styles.summaryLabel}>Flight</Text>
                <Text style={styles.summaryValue}>JFK → LAX • Delta Air Lines</Text>
                <Text style={styles.summaryDetail}>Jul 15, 2026 • 08:30 - 11:45</Text>
              </View>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryTotalRow}>
              <Text style={styles.summaryTotalLabel}>Total Paid</Text>
              <Text style={styles.summaryTotalValue}>$349.00</Text>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Actions */}
        <Animated.View
          entering={FadeInDown.duration(600).delay(700)}
          style={styles.actionsSection}
        >
          <GradientButton
            title="Add to Calendar"
            onPress={handleAddToCalendar}
            variant="outline"
            icon={<Ionicons name="calendar-outline" size={20} color={Colors.accent} />}
            iconPosition="left"
            style={styles.actionButton}
          />
          <GradientButton
            title="Share Itinerary"
            onPress={handleShare}
            variant="outline"
            icon={<Ionicons name="share-outline" size={20} color={Colors.accent} />}
            iconPosition="left"
            style={styles.actionButton}
          />
        </Animated.View>

        {/* Back to Home */}
        <Animated.View
          entering={FadeInDown.duration(600).delay(800)}
          style={styles.homeSection}
        >
          <TouchableOpacity
            onPress={() => router.replace('/(tabs)')}
            style={styles.homeButton}
          >
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: 60,
  },
  checkmarkContainer: {
    marginBottom: Spacing['2xl'],
  },
  checkmarkCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.glow,
  },
  successSection: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  successTitle: {
    ...TextStyles.h1,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  successSubtitle: {
    ...TextStyles.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  refCard: {
    width: '100%',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  refLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  refCode: {
    fontFamily: FontFamily.heading,
    fontSize: 32,
    color: Colors.accent,
    letterSpacing: 3,
    marginBottom: Spacing.md,
  },
  refDivider: {
    width: 60,
    height: 1,
    backgroundColor: Colors.surfaceBorder,
    marginBottom: Spacing.md,
  },
  refStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  refStatus: {
    ...TextStyles.bodySmall,
    color: Colors.success,
    fontFamily: FontFamily.bodySemiBold,
  },
  summaryCard: {
    width: '100%',
    marginBottom: Spacing.xl,
  },
  summaryTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(79,195,247,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryContent: {
    flex: 1,
  },
  summaryLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  summaryValue: {
    ...TextStyles.body,
    color: Colors.textPrimary,
    fontFamily: FontFamily.bodySemiBold,
    marginBottom: 2,
  },
  summaryDetail: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: Colors.surfaceBorder,
    marginVertical: Spacing.md,
  },
  summaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryTotalLabel: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  summaryTotalValue: {
    ...TextStyles.h3,
    color: Colors.accent,
  },
  actionsSection: {
    width: '100%',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  actionButton: {
    marginBottom: 0,
  },
  homeSection: {
    marginBottom: 40,
  },
  homeButton: {
    paddingVertical: Spacing.md,
  },
  homeButtonText: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
});

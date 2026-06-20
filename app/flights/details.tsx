import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily, Shadows } from '../../src/theme';
import { GlassCard, GradientButton } from '../../src/components/ui';
import { TimelineStep, PriceTag } from '../../src/components/features';

export default function FlightDetailsScreen() {
  const params = useLocalSearchParams<{ id: string; origin: string; destination: string }>();

  return (
    <LinearGradient
      colors={[...Colors.gradientBackground]}
      style={styles.container}
    >
      <StatusBar style="light" />

      {/* Header */}
      <BlurView intensity={40} tint="dark" style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Flight Details</Text>
        <View style={styles.backBtn} />
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Itinerary Timeline */}
        <Animated.View entering={FadeInDown.duration(600)}>
          <GlassCard variant="elevated" padding={Spacing.xl} style={styles.timelineCard}>
            <Text style={styles.sectionTitle}>Itinerary</Text>
            <View style={styles.timeline}>
              <TimelineStep
                time="08:30"
                location="New York"
                airportCode="JFK"
                date="Jul 15, 2026"
                isFirst
                type="departure"
              />
              <TimelineStep
                time="11:45"
                location="Los Angeles"
                airportCode="LAX"
                type="arrival"
                isLast
              />
            </View>
            <View style={styles.durationBadge}>
              <Ionicons name="time-outline" size={14} color={Colors.textSecondary} />
              <Text style={styles.durationText}>5h 15m • Direct</Text>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Fare Breakdown */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)}>
          <GlassCard variant="elevated" padding={Spacing.xl} style={styles.fareCard}>
            <Text style={styles.sectionTitle}>Fare Breakdown</Text>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Base Fare</Text>
              <Text style={styles.fareValue}>$320.00</Text>
            </View>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Taxes & Fees</Text>
              <Text style={styles.fareValue}>$29.00</Text>
            </View>
            <View style={styles.fareDivider} />
            <View style={styles.fareRow}>
              <Text style={styles.fareTotalLabel}>Total</Text>
              <PriceTag amount={349} currency="USD" size="lg" />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Baggage Info */}
        <Animated.View entering={FadeInDown.duration(600).delay(150)}>
          <GlassCard variant="default" padding={Spacing.xl} style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="bag-outline" size={22} color={Colors.accent} />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Baggage Allowance</Text>
                <Text style={styles.infoText}>1 × Carry-on (8kg) • 1 × Checked (23kg)</Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Seat Map Preview */}
        <Animated.View entering={FadeInDown.duration(600).delay(200)}>
          <GlassCard variant="default" padding={Spacing.xl} style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { marginBottom: Spacing.lg }]}>Seat Selection</Text>
            <View style={styles.seatLegend}>
              <View style={styles.seatLegendRow}>
                <View style={[styles.seatLegendDot, { backgroundColor: Colors.accent }]} />
                <Text style={styles.seatLegendText}>Available</Text>
                <View style={[styles.seatLegendDot, { backgroundColor: Colors.textMuted }]} />
                <Text style={styles.seatLegendText}>Taken</Text>
                <View style={[styles.seatLegendDot, { backgroundColor: Colors.success }]} />
                <Text style={styles.seatLegendText}>Selected</Text>
              </View>
            </View>
            <View style={styles.seatMapGrid}>
              {['A', 'B', 'C', '', 'D', 'E', 'F'].map((seatLabel, rowIdx) => (
                <View key={rowIdx} style={styles.seatRow}>
                  {seatLabel === '' ? (
                    <View style={styles.seatAisle} />
                  ) : (
                    [1, 2, 3, 4, 5].map((rowNum) => {
                      const isAvailable = (rowNum + rowIdx) % 3 !== 0;
                      const isSelected = rowNum === 3 && rowIdx === 2;
                      return (
                        <TouchableOpacity
                          key={`${seatLabel}${rowNum}`}
                          style={[
                            styles.seat,
                            isAvailable && styles.seatAvailable,
                            !isAvailable && styles.seatTaken,
                            isSelected && styles.seatSelected,
                          ]}
                          disabled={!isAvailable}
                        >
                          <Text
                            style={[
                              styles.seatText,
                              !isAvailable && styles.seatTextTaken,
                              isSelected && styles.seatTextSelected,
                            ]}
                          >
                            {seatLabel}{rowNum}
                          </Text>
                        </TouchableOpacity>
                      );
                    })
                  )}
                </View>
              ))}
              <View style={styles.seatCockpit} />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Airline Info */}
        <Animated.View entering={FadeInDown.duration(600).delay(250)}>
          <GlassCard variant="default" padding={Spacing.xl} style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="information-circle-outline" size={22} color={Colors.accent} />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Delta Air Lines • DL 472</Text>
                <Text style={styles.infoText}>Aircraft: Boeing 737-800</Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom CTA */}
      <BlurView intensity={40} tint="dark" style={styles.bottomBar}>
        <View style={styles.bottomBarContent}>
          <View>
            <Text style={styles.bottomPriceLabel}>Total Price</Text>
            <PriceTag amount={349} currency="USD" size="lg" />
          </View>
          <GradientButton
            title="Book This Flight"
            onPress={() => router.push('/booking/confirm')}
            size="md"
            style={styles.bookButton}
            icon={<Ionicons name="arrow-forward" size={18} color={Colors.textPrimary} />}
            iconPosition="right"
          />
        </View>
      </BlurView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.xl,
    backgroundColor: 'rgba(10,17,40,0.8)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceBorder,
    overflow: 'hidden',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  sectionTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  timelineCard: {
    marginBottom: Spacing.lg,
  },
  timeline: {
    marginLeft: -Spacing.xs,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceBorder,
  },
  durationText: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  fareCard: {
    marginBottom: Spacing.lg,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  fareLabel: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  fareValue: {
    ...TextStyles.body,
    color: Colors.textPrimary,
    fontFamily: FontFamily.bodySemiBold,
  },
  fareDivider: {
    height: 1,
    backgroundColor: Colors.surfaceBorder,
    marginVertical: Spacing.sm,
  },
  fareTotalLabel: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  infoCard: {
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    ...TextStyles.body,
    color: Colors.textPrimary,
    fontFamily: FontFamily.bodySemiBold,
  },
  infoText: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  seatLegend: {
    marginBottom: Spacing.lg,
  },
  seatLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  seatLegendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  seatLegendText: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginRight: Spacing.lg,
  },
  seatMapGrid: {
    position: 'relative',
    gap: 4,
  },
  seatCockpit: {
    position: 'absolute',
    top: -Spacing.lg - 4,
    alignSelf: 'center',
    width: 120,
    height: 4,
    backgroundColor: Colors.textMuted,
    borderRadius: 2,
    opacity: 0.3,
  },
  seatRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  seatAisle: {
    width: 40,
  },
  seat: {
    width: 36,
    height: 32,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatAvailable: {
    backgroundColor: 'rgba(79,195,247,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(79,195,247,0.3)',
  },
  seatTaken: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  seatSelected: {
    backgroundColor: 'rgba(74,222,128,0.3)',
    borderWidth: 1,
    borderColor: Colors.success,
  },
  seatText: {
    fontSize: 8,
    fontFamily: FontFamily.bodyBold,
    color: Colors.accent,
  },
  seatTextTaken: {
    color: Colors.textMuted,
  },
  seatTextSelected: {
    color: Colors.success,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(10,17,40,0.9)',
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceBorder,
    overflow: 'hidden',
  },
  bottomBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    paddingBottom: Spacing['3xl'],
  },
  bottomPriceLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  bookButton: {
    width: undefined,
    minWidth: 160,
  },
});

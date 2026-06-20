import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors, TextStyles, Spacing, BorderRadius, Shadows } from '../../theme';
import { PriceTag } from './PriceTag';
import type { FlightOffer } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - Spacing.xl * 2;

interface FlightCardProps {
  flight: FlightOffer;
  onPress: () => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  style?: any;
}

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

function formatTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function FlightCard({ flight, onPress }: FlightCardProps) {
  const originSlice = flight.slices[0];
  const destinationSlice = flight.slices[1] || flight.slices[0];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.95}>
      <View style={styles.card}>
        {/* Airline Header */}
        <View style={styles.header}>
          <View style={styles.airlineRow}>
            <View style={styles.airlineDot}>
              <Ionicons name="airplane" size={14} color={Colors.textPrimary} />
            </View>
            <Text style={styles.airlineName}>
              {flight.airlines.map((a) => a.name).join(', ')}
            </Text>
          </View>
          <View style={styles.stopsBadge}>
            <Text style={styles.stopsText}>
              {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
            </Text>
          </View>
        </View>

        {/* Route Timeline */}
        <View style={styles.route}>
          <View style={styles.originSection}>
            <Text style={styles.time}>
              {formatTime(originSlice.departureDateTime)}
            </Text>
            <Text style={styles.code}>
              {originSlice.origin.iataCode}
            </Text>
          </View>

          <View style={styles.routeLine}>
            <View style={styles.routeDot} />
            <View style={styles.routeDash} />
            <View style={styles.routeDuration}>
              <Ionicons name="airplane" size={12} color={Colors.accent} />
            </View>
            <View style={styles.routeDash} />
            <View style={styles.routeDot} />
          </View>

          <View style={styles.destinationSection}>
            <Text style={styles.time}>
              {formatTime(destinationSlice.arrivalDateTime)}
            </Text>
            <Text style={styles.code}>
              {destinationSlice.destination.iataCode}
            </Text>
          </View>
        </View>

        {/* Duration */}
        <Text style={styles.duration}>
          {formatDuration(flight.duration)}
        </Text>

        {/* Price & CTA */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.priceLabel}>From</Text>
            <PriceTag amount={flight.amount} currency={flight.currency} size="lg" />
          </View>
          <LinearGradient
            colors={[...Colors.gradientAccent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookButton}
          >
            <Text style={styles.bookButtonText}>View Deal</Text>
            <Ionicons name="arrow-forward" size={16} color={Colors.textPrimary} />
          </LinearGradient>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    ...Shadows.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  airlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  airlineDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  airlineName: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  stopsBadge: {
    backgroundColor: 'rgba(79,195,247,0.15)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  stopsText: {
    ...TextStyles.caption,
    color: Colors.accent,
  },
  route: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  originSection: {
    alignItems: 'center',
  },
  destinationSection: {
    alignItems: 'center',
  },
  time: {
    ...TextStyles.h2,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  code: {
    ...TextStyles.bodySmall,
    color: Colors.textMuted,
  },
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: Spacing.md,
    marginTop: -Spacing.lg,
  },
  routeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textMuted,
  },
  routeDash: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  routeDuration: {
    marginHorizontal: Spacing.xs,
  },
  duration: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.xs,
  },
  bookButtonText: {
    ...TextStyles.buttonSmall,
    color: Colors.textPrimary,
  },
});

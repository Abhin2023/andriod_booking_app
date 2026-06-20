import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily } from '../../src/theme';
import { FlightCard, SkeletonList, EmptyState, PriceComparisonBar } from '../../src/components/features';
import { SwipeableCard } from '../../src/components/features/SwipeableCard';

const { width } = Dimensions.get('window');

type SortOption = 'cheapest' | 'fastest' | 'best';
type FilterKey = 'all' | 'direct' | '1stop' | '2stops';

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: 'cheapest', label: 'Cheapest' },
  { key: 'fastest', label: 'Fastest' },
  { key: 'best', label: 'Best' },
];

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'direct', label: 'Direct' },
  { key: '1stop', label: '1 Stop' },
  { key: '2stops', label: '2+ Stops' },
];

const MOCK_FLIGHTS = [
  {
    id: '1',
    amount: 349,
    currency: 'USD',
    slices: [
      {
        id: 's1',
        origin: { id: '1', iataCode: 'JFK', name: 'JFK', city: 'New York', country: 'USA', timeZone: 'America/New_York', latitude: 40.6413, longitude: -73.7781 },
        destination: { id: '2', iataCode: 'LAX', name: 'LAX', city: 'Los Angeles', country: 'USA', timeZone: 'America/Los_Angeles', latitude: 33.9416, longitude: -118.4085 },
        departureDateTime: '2026-07-15T08:30:00',
        arrivalDateTime: '2026-07-15T11:45:00',
        duration: 315,
        segments: [],
      },
    ],
    airlines: [{ id: '1', iataCode: 'DL', name: 'Delta Air Lines', logoUrl: '' }],
    duration: 315,
    stops: 0,
    departureDate: '2026-07-15',
    arrivalDate: '2026-07-15',
  },
  {
    id: '2',
    amount: 279,
    currency: 'USD',
    slices: [
      {
        id: 's2',
        origin: { id: '1', iataCode: 'JFK', name: 'JFK', city: 'New York', country: 'USA', timeZone: 'America/New_York', latitude: 40.6413, longitude: -73.7781 },
        destination: { id: '2', iataCode: 'LAX', name: 'LAX', city: 'Los Angeles', country: 'USA', timeZone: 'America/Los_Angeles', latitude: 33.9416, longitude: -118.4085 },
        departureDateTime: '2026-07-15T06:00:00',
        arrivalDateTime: '2026-07-15T12:30:00',
        duration: 390,
        segments: [],
      },
    ],
    airlines: [{ id: '2', iataCode: 'UA', name: 'United Airlines', logoUrl: '' }],
    duration: 390,
    stops: 1,
    departureDate: '2026-07-15',
    arrivalDate: '2026-07-15',
  },
  {
    id: '3',
    amount: 419,
    currency: 'USD',
    slices: [
      {
        id: 's3',
        origin: { id: '1', iataCode: 'JFK', name: 'JFK', city: 'New York', country: 'USA', timeZone: 'America/New_York', latitude: 40.6413, longitude: -73.7781 },
        destination: { id: '2', iataCode: 'LAX', name: 'LAX', city: 'Los Angeles', country: 'USA', timeZone: 'America/Los_Angeles', latitude: 33.9416, longitude: -118.4085 },
        departureDateTime: '2026-07-15T10:00:00',
        arrivalDateTime: '2026-07-15T13:15:00',
        duration: 195,
        segments: [],
      },
    ],
    airlines: [{ id: '3', iataCode: 'AA', name: 'American Airlines', logoUrl: '' }],
    duration: 195,
    stops: 0,
    departureDate: '2026-07-15',
    arrivalDate: '2026-07-15',
  },
];

export default function FlightResultsScreen() {
  const params = useLocalSearchParams<{ origin: string; destination: string; passengers: string; cabin: string }>();
  const [sortBy, setSortBy] = useState<SortOption>('cheapest');
  const [filterBy, setFilterBy] = useState<FilterKey>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [shortlisted, setShortlisted] = useState<string[]>([]);

  const origin = params.origin || 'JFK';
  const destination = params.destination || 'LAX';

  const filteredFlights = useMemo(() => {
    let flights = [...MOCK_FLIGHTS];
    if (filterBy === 'direct') flights = flights.filter(f => f.stops === 0);
    else if (filterBy === '1stop') flights = flights.filter(f => f.stops === 1);
    else if (filterBy === '2stops') flights = flights.filter(f => f.stops >= 2);
    return flights.sort((a, b) => {
      if (sortBy === 'cheapest') return a.amount - b.amount;
      if (sortBy === 'fastest') return a.duration - b.duration;
      return a.amount * 0.6 + a.duration * 0.4 - (b.amount * 0.6 + b.duration * 0.4);
    });
  }, [sortBy, filterBy]);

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
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>
            {origin} → {destination}
          </Text>
          <Text style={styles.headerSubtitle}>
            {filteredFlights.length} flights found
          </Text>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Sort Pills */}
        <Animated.View entering={FadeInDown.duration(400)} style={styles.sortRow}>
          {SORT_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={[styles.sortPill, sortBy === opt.key && styles.sortPillActive]}
              onPress={() => setSortBy(opt.key)}
            >
              <Text style={[styles.sortPillText, sortBy === opt.key && styles.sortPillTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Filter Pills */}
        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.filterRow}>
          {FILTER_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={[styles.filterPill, filterBy === opt.key && styles.filterPillActive]}
              onPress={() => setFilterBy(opt.key)}
            >
              <Text style={[styles.filterPillText, filterBy === opt.key && styles.filterPillTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Results */}
        {isLoading ? (
          <SkeletonList count={3} />
        ) : filteredFlights.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No flights found"
            subtitle="Try adjusting your filters or search for different dates"
          />
        ) : (
          <Animated.View entering={FadeInDown.duration(400).delay(200)}>
            {/* Price Comparison Bar */}
            <PriceComparisonBar
              prices={filteredFlights.map((f) => ({
                amount: f.amount,
                label: f.airlines[0]?.iataCode || 'FLT',
                isSelected: f.id === filteredFlights[0]?.id,
              }))}
              selectedPrice={filteredFlights[0]?.amount}
            />

            {filteredFlights.map((flight, i) => (
              <View key={flight.id} style={styles.flightCardWrapper}>
                <SwipeableCard
                  onSwipeLeft={() => {
                    setShortlisted((prev) => prev.filter((id) => id !== flight.id));
                  }}
                  onSwipeRight={() => {
                    setShortlisted((prev) =>
                      prev.includes(flight.id) ? prev : [...prev, flight.id]
                    );
                  }}
                  onTap={() =>
                    router.push(`/flights/details?id=${flight.id}&origin=${origin}&destination=${destination}`)
                  }
                  swipeLeftLabel="Skip"
                  swipeRightLabel={shortlisted.includes(flight.id) ? 'Saved' : 'Shortlist'}
                >
                  <FlightCard
                    flight={flight}
                    onPress={() => {}}
                  />
                </SwipeableCard>
              </View>
            ))}
            {/* Shortlist count */}
            {shortlisted.length > 0 && (
              <View style={styles.shortlistBanner}>
                <Ionicons name="heart" size={16} color={Colors.coral} />
                <Text style={styles.shortlistText}>
                  {shortlisted.length} flight{shortlisted.length > 1 ? 's' : ''} shortlisted
                </Text>
              </View>
            )}
          </Animated.View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginRight: Spacing.md,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  sortRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sortPill: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  sortPillActive: {
    backgroundColor: 'rgba(79,195,247,0.15)',
    borderColor: Colors.accent,
  },
  sortPillText: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  sortPillTextActive: {
    color: Colors.accent,
    fontFamily: FontFamily.bodySemiBold,
  },
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  filterPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  filterPillActive: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: Colors.surfaceBorder,
  },
  filterPillText: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
  filterPillTextActive: {
    color: Colors.textPrimary,
  },
  flightCardWrapper: {
    marginBottom: Spacing.lg,
  },
  shortlistBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    backgroundColor: 'rgba(255,107,107,0.1)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,107,107,0.2)',
    marginBottom: Spacing.lg,
  },
  shortlistText: {
    ...TextStyles.bodySmall,
    color: Colors.coral,
    fontFamily: FontFamily.bodySemiBold,
  },
});

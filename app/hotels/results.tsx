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
import { HotelCard, SkeletonList, EmptyState } from '../../src/components/features';
import { SwipeableCard } from '../../src/components/features/SwipeableCard';

const { width } = Dimensions.get('window');

const MOCK_HOTELS = [
  {
    id: 'h1',
    name: 'The Beverly Hills Hotel',
    starRating: 5,
    address: '9641 Sunset Blvd, Beverly Hills',
    city: 'Los Angeles',
    country: 'USA',
    latitude: 34.081,
    longitude: -118.414,
    images: [],
    amenities: ['Pool', 'Spa', 'Restaurant', 'Gym', 'Parking'],
    pricePerNight: 450,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 1283,
    rooms: [],
  },
  {
    id: 'h2',
    name: 'The Ritz-Carlton LA',
    starRating: 5,
    address: '900 W Olympic Blvd, Los Angeles',
    city: 'Los Angeles',
    country: 'USA',
    latitude: 34.044,
    longitude: -118.277,
    images: [],
    amenities: ['Pool', 'Spa', 'Restaurant', 'Bar', 'Gym'],
    pricePerNight: 395,
    currency: 'USD',
    rating: 4.5,
    reviewCount: 2156,
    rooms: [],
  },
  {
    id: 'h3',
    name: 'Hotel Figueroa',
    starRating: 4,
    address: '939 S Figueroa St, Los Angeles',
    city: 'Los Angeles',
    country: 'USA',
    latitude: 34.045,
    longitude: -118.265,
    images: [],
    amenities: ['Pool', 'Restaurant', 'Bar', 'Gym'],
    pricePerNight: 189,
    currency: 'USD',
    rating: 4.3,
    reviewCount: 892,
    rooms: [],
  },
  {
    id: 'h4',
    name: 'Freehand Los Angeles',
    starRating: 4,
    address: '416 W 8th St, Los Angeles',
    city: 'Los Angeles',
    country: 'USA',
    latitude: 34.044,
    longitude: -118.255,
    images: [],
    amenities: ['Pool', 'Restaurant', 'Bar'],
    pricePerNight: 145,
    currency: 'USD',
    rating: 4.1,
    reviewCount: 1567,
    rooms: [],
  },
];

export default function HotelResultsScreen() {
  const params = useLocalSearchParams<{ destination: string; checkIn: string; checkOut: string; guests: string; rooms: string }>();
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minStars, setMinStars] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const filteredHotels = useMemo(() => {
    return MOCK_HOTELS.filter(
      (h) =>
        h.pricePerNight >= priceRange[0] &&
        h.pricePerNight <= priceRange[1] &&
        h.starRating >= minStars
    );
  }, [priceRange, minStars]);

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
          <Text style={styles.headerTitle}>{params.destination || 'Hotels'}</Text>
          <Text style={styles.headerSubtitle}>
            {filteredHotels.length} hotels found
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.mapToggle, showMap && styles.mapToggleActive]}
          onPress={() => setShowMap(!showMap)}
        >
          <Ionicons
            name={showMap ? 'map' : 'map-outline'}
            size={22}
            color={showMap ? Colors.accent : Colors.textSecondary}
          />
        </TouchableOpacity>
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Filters */}
        <Animated.View entering={FadeInDown.duration(400)} style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.starFilter, minStars === 5 && styles.starFilterActive]}
            onPress={() => setMinStars(minStars === 5 ? 0 : 5)}
          >
            <Ionicons
              name="star"
              size={14}
              color={minStars === 5 ? Colors.warning : Colors.textMuted}
            />
            <Text style={[styles.starFilterText, minStars === 5 && styles.starFilterTextActive]}>
              5 Star
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.starFilter, minStars === 4 && styles.starFilterActive]}
            onPress={() => setMinStars(minStars === 4 ? 0 : 4)}
          >
            <Ionicons
              name="star"
              size={14}
              color={minStars >= 4 ? Colors.warning : Colors.textMuted}
            />
            <Text style={[styles.starFilterText, minStars === 4 && styles.starFilterTextActive]}>
              4+ Star
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.starFilter, minStars === 3 && styles.starFilterActive]}
            onPress={() => setMinStars(minStars === 3 ? 0 : 3)}
          >
            <Ionicons
              name="star"
              size={14}
              color={minStars >= 3 ? Colors.warning : Colors.textMuted}
            />
            <Text style={[styles.starFilterText, minStars === 3 && styles.starFilterTextActive]}>
              3+ Star
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Price Range Indicator */}
        <Animated.View entering={FadeInDown.duration(400).delay(50)} style={styles.priceRow}>
          <Ionicons name="pricetag-outline" size={16} color={Colors.textMuted} />
          <Text style={styles.priceText}>
            ${priceRange[0]} — ${priceRange[1]} per night
          </Text>
        </Animated.View>

        {/* Results */}
        {isLoading ? (
          <SkeletonList count={3} />
        ) : filteredHotels.length === 0 ? (
          <EmptyState
            icon="bed-outline"
            title="No hotels found"
            subtitle="Try adjusting your filters or search for a different destination"
          />
        ) : (
          <Animated.View entering={FadeInDown.duration(400).delay(100)}>
            {showMap && (
              <View style={styles.mapContainer}>
                <View style={styles.mapPlaceholder}>
                  <Ionicons name="map" size={32} color={Colors.accent} />
                  <Text style={styles.mapPlaceholderText}>
                    Map view — {filteredHotels.length} hotels
                  </Text>
                  <Text style={styles.mapPlaceholderSub}>
                    Interactive map requires react-native-maps
                  </Text>
                </View>
              </View>
            )}
            {filteredHotels.map((hotel, i) => (
              <View key={hotel.id} style={styles.hotelCardWrapper}>
                <SwipeableCard
                  onSwipeLeft={() => {}}
                  onSwipeRight={() => {}}
                  onTap={() => router.push(`/hotels/details?id=${hotel.id}`)}
                  swipeLeftLabel="Skip"
                  swipeRightLabel="Save"
                >
                  <HotelCard
                    hotel={hotel}
                    onPress={() => {}}
                  />
                </SwipeableCard>
              </View>
            ))}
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
  headerInfo: { flex: 1 },
  headerTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
  mapToggle: {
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
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  starFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  starFilterActive: {
    backgroundColor: 'rgba(251,191,36,0.15)',
    borderColor: 'rgba(251,191,36,0.4)',
  },
  starFilterText: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
  starFilterTextActive: {
    color: Colors.warning,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  priceText: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  hotelCardWrapper: {
    marginBottom: Spacing.lg,
  },
  mapToggleActive: {
    backgroundColor: 'rgba(79,195,247,0.15)',
  },
  mapContainer: {
    height: 200,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    backgroundColor: Colors.secondary,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  mapPlaceholderText: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  mapPlaceholderSub: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily } from '../../src/theme';
import { GlassCard, GradientButton } from '../../src/components/ui';
import { StarRating, PriceTag } from '../../src/components/features';

const IMAGE_HEIGHT = 280;

const HOTEL_IMAGES = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
];

const ROOMS = [
  {
    id: 'r1',
    name: 'Deluxe King Room',
    description: 'Spacious room with king-sized bed and city view',
    pricePerNight: 395,
    currency: 'USD',
    capacity: 2,
    amenities: ['WiFi', 'TV', 'Mini Bar', 'Air Conditioning'],
    available: true,
  },
  {
    id: 'r2',
    name: 'Executive Suite',
    description: 'Premium suite with separate living area and panoramic views',
    pricePerNight: 595,
    currency: 'USD',
    capacity: 3,
    amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'Butler Service'],
    available: true,
  },
  {
    id: 'r3',
    name: 'Penthouse Suite',
    description: 'Top-floor luxury with private terrace and VIP amenities',
    pricePerNight: 899,
    currency: 'USD',
    capacity: 4,
    amenities: ['WiFi', 'TV', 'Private Terrace', 'Jacuzzi', 'Butler Service', 'VIP Access'],
    available: false,
  },
];

const AMENITIES = [
  { icon: 'water' as const, label: 'Swimming Pool' },
  { icon: 'sparkles' as const, label: 'Spa & Wellness' },
  { icon: 'restaurant' as const, label: 'Restaurant' },
  { icon: 'fitness' as const, label: 'Gym' },
  { icon: 'car' as const, label: 'Parking' },
  { icon: 'wifi' as const, label: 'Free WiFi' },
];

export default function HotelDetailsScreen() {
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  return (
    <LinearGradient
      colors={[...Colors.gradientBackground]}
      style={styles.container}
    >
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: HOTEL_IMAGES[currentImage] }}
            style={styles.image}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(10,17,40,0.8)']}
            style={styles.imageGradient}
          />
          <BlurView intensity={20} tint="dark" style={styles.imageHeader}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareBtn}>
              <Ionicons name="share-outline" size={22} color={Colors.textPrimary} />
            </TouchableOpacity>
          </BlurView>
          <View style={styles.imageDots}>
            {HOTEL_IMAGES.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === currentImage && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Hotel Info */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.infoSection}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.hotelName}>The Ritz-Carlton</Text>
              <View style={styles.ratingRow}>
                <StarRating rating={5} size={14} />
                <Text style={styles.ratingText}>4.7 (2,156 reviews)</Text>
              </View>
            </View>
          </View>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.locationText}>
              900 W Olympic Blvd, Los Angeles, CA
            </Text>
          </View>
        </Animated.View>

        {/* Amenities */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)} style={styles.amenitiesSection}>
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesGrid}>
            {AMENITIES.map((amenity, i) => (
              <View key={i} style={styles.amenityItem}>
                <View style={styles.amenityIcon}>
                  <Ionicons name={amenity.icon} size={20} color={Colors.accent} />
                </View>
                <Text style={styles.amenityLabel}>{amenity.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Location Map */}
        <Animated.View entering={FadeInDown.duration(600).delay(150)}>
          <TouchableOpacity style={styles.mapCard}>
            <View style={styles.mapPlaceholder}>
              <Ionicons name="map" size={32} color={Colors.textMuted} />
              <Text style={styles.mapText}>View on Map</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Room Options */}
        <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.roomsSection}>
          <Text style={styles.sectionTitle}>Available Rooms</Text>
          {ROOMS.map((room) => (
            <TouchableOpacity
              key={room.id}
              style={[
                styles.roomCard,
                selectedRoom === room.id && styles.roomCardSelected,
                !room.available && styles.roomCardDisabled,
              ]}
              onPress={() => room.available && setSelectedRoom(room.id)}
            >
              <View style={styles.roomHeader}>
                <Text style={styles.roomName}>{room.name}</Text>
                {!room.available && (
                  <View style={styles.unavailableBadge}>
                    <Text style={styles.unavailableText}>Sold Out</Text>
                  </View>
                )}
              </View>
              <Text style={styles.roomDescription}>{room.description}</Text>
              <View style={styles.roomDetailsRow}>
                <View style={styles.roomDetail}>
                  <Ionicons name="people-outline" size={14} color={Colors.textMuted} />
                  <Text style={styles.roomDetailText}>
                    Up to {room.capacity} guests
                  </Text>
                </View>
              </View>
              {room.amenities.length > 0 && (
                <View style={styles.roomAmenities}>
                  {room.amenities.map((a, i) => (
                    <View key={i} style={styles.roomAmenity}>
                      <Ionicons name="checkmark-circle" size={12} color={Colors.success} />
                      <Text style={styles.roomAmenityText}>{a}</Text>
                    </View>
                  ))}
                </View>
              )}
              <View style={styles.roomFooter}>
                <View>
                  <Text style={styles.roomPriceLabel}>Per night</Text>
                  <PriceTag amount={room.pricePerNight} currency={room.currency} size="md" />
                </View>
                {room.available && (
                  <GradientButton
                    title={selectedRoom === room.id ? 'Selected' : 'Select'}
                    onPress={() => setSelectedRoom(room.id)}
                    size="sm"
                    variant={selectedRoom === room.id ? 'success' : 'primary'}
                    style={{ width: 100 }}
                  />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom CTA */}
      {selectedRoom && (
        <BlurView intensity={40} tint="dark" style={styles.bottomBar}>
          <View style={styles.bottomBarContent}>
            <View>
              <Text style={styles.bottomPriceLabel}>Total for 5 nights</Text>
              <PriceTag amount={1975} currency="USD" size="lg" />
            </View>
            <GradientButton
              title="Book Now"
              onPress={() => router.push('/booking/confirm')}
              size="md"
              style={styles.bookButton}
            />
          </View>
        </BlurView>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingBottom: 100,
  },
  imageContainer: {
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: IMAGE_HEIGHT,
    position: 'absolute',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  imageHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: Spacing.xl,
    overflow: 'hidden',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageDots: {
    position: 'absolute',
    bottom: Spacing.lg,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: Spacing.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.accent,
  },
  infoSection: {
    padding: Spacing.xl,
  },
  titleRow: {
    marginBottom: Spacing.sm,
  },
  hotelName: {
    ...TextStyles.h1,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  ratingText: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  locationText: {
    ...TextStyles.body,
    color: Colors.textSecondary,
    flex: 1,
  },
  sectionTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  amenitiesSection: {
    padding: Spacing.xl,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  amenityItem: {
    alignItems: 'center',
    width: (Dimensions.get('window').width - Spacing.xl * 4) / 3,
  },
  amenityIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(79,195,247,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  amenityLabel: {
    ...TextStyles.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  mapCard: {
    margin: Spacing.xl,
    marginTop: 0,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  mapPlaceholder: {
    height: 120,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  mapText: {
    ...TextStyles.body,
    color: Colors.textMuted,
  },
  roomsSection: {
    padding: Spacing.xl,
  },
  roomCard: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  roomCardSelected: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(79,195,247,0.08)',
  },
  roomCardDisabled: {
    opacity: 0.5,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  roomName: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  unavailableBadge: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  unavailableText: {
    ...TextStyles.caption,
    color: Colors.error,
  },
  roomDescription: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  roomDetailsRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  roomDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  roomDetailText: {
    ...TextStyles.bodySmall,
    color: Colors.textMuted,
  },
  roomAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  roomAmenity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  roomAmenityText: {
    ...TextStyles.caption,
    color: Colors.textSecondary,
  },
  roomFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceBorder,
  },
  roomPriceLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: 2,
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
    minWidth: 130,
  },
});

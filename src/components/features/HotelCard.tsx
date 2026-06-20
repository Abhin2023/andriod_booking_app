import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors, TextStyles, Spacing, BorderRadius, Shadows } from '../../theme';
import { StarRating } from './StarRating';
import { PriceTag } from './PriceTag';
import type { Hotel } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - Spacing.xl * 2;
const CARD_IMAGE_HEIGHT = 180;

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
];

interface HotelCardProps {
  hotel: Hotel;
  onPress: () => void;
  style?: any;
}

export function HotelCard({ hotel, onPress, style }: HotelCardProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const imageUrl = hotel.images[0] || PLACEHOLDER_IMAGES[Math.floor(Math.random() * PLACEHOLDER_IMAGES.length)];

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.95} style={style}>
      <View style={styles.card}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.6)']}
          style={styles.imageOverlay}
        >
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color={Colors.warning} />
            <Text style={styles.ratingText}>
              {hotel.rating.toFixed(1)}
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.name} numberOfLines={1}>
              {hotel.name}
            </Text>
            <StarRating rating={hotel.starRating} size={10} />
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={Colors.textMuted} />
            <Text style={styles.location} numberOfLines={1}>
              {hotel.city}, {hotel.country}
            </Text>
          </View>

          {hotel.amenities.length > 0 && (
            <View style={styles.amenitiesRow}>
              {hotel.amenities.slice(0, 3).map((amenity, i) => (
                <View key={i} style={styles.amenityChip}>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
              {hotel.amenities.length > 3 && (
                <Text style={styles.moreAmenities}>
                  +{hotel.amenities.length - 3}
                </Text>
              )}
            </View>
          )}

          <View style={styles.footer}>
            <View>
              <Text style={styles.priceLabel}>Per night</Text>
              <PriceTag
                amount={hotel.pricePerNight}
                currency={hotel.currency}
                size="md"
              />
            </View>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}>View Rooms</Text>
            </TouchableOpacity>
          </View>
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
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    ...Shadows.md,
  },
  image: {
    width: '100%',
    height: CARD_IMAGE_HEIGHT,
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: CARD_IMAGE_HEIGHT,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: Spacing.md,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    gap: 3,
  },
  ratingText: {
    ...TextStyles.caption,
    color: Colors.textPrimary,
    fontFamily: TextStyles.label.fontFamily,
  },
  content: {
    padding: Spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  name: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
    flex: 1,
    marginRight: Spacing.sm,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.md,
  },
  location: {
    ...TextStyles.bodySmall,
    color: Colors.textMuted,
    flex: 1,
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  amenityChip: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  amenityText: {
    ...TextStyles.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  moreAmenities: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    fontSize: 10,
    alignSelf: 'center',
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
  viewButton: {
    backgroundColor: 'rgba(79,195,247,0.15)',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(79,195,247,0.3)',
  },
  viewButtonText: {
    ...TextStyles.buttonSmall,
    color: Colors.accent,
  },
});

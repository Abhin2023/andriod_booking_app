import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Colors, TextStyles, Spacing, BorderRadius, Shadows } from '../../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.7;
const CARD_HEIGHT = 200;

interface DestinationCardProps {
  image: string;
  name: string;
  country: string;
  price?: number;
  currency?: string;
  onPress: () => void;
}

const PLACEHOLDER_IMAGES: Record<string, string> = {
  'New York': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400',
  'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
  'Tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
  'Dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400',
  'London': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400',
  'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400',
};

export function DestinationCard({
  image,
  name,
  country,
  price,
  currency = '$',
  onPress,
}: DestinationCardProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const imgSource = PLACEHOLDER_IMAGES[name] || image;

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
      <View style={styles.card}>
        <Image
          source={{ uri: imgSource }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.overlay}
        >
          <View style={styles.content}>
            <Text style={styles.name}>{name}</Text>
            <View style={styles.row}>
              <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
              <Text style={styles.country}>{country}</Text>
            </View>
            {price && (
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>From </Text>
                <Text style={styles.price}>
                  {currency}{price}
                </Text>
              </View>
            )}
          </View>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginRight: Spacing.md,
    ...Shadows.lg,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingTop: Spacing['4xl'],
  },
  content: {
    gap: 2,
  },
  name: {
    ...TextStyles.h3,
    color: Colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  country: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: Spacing.xs,
  },
  priceLabel: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  price: {
    ...TextStyles.h4,
    color: Colors.accent,
  },
});

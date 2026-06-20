import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '../../theme';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: number;
  color?: string;
  showEmpty?: boolean;
}

export function StarRating({
  rating,
  maxStars = 5,
  size = 14,
  color = Colors.warning,
  showEmpty = true,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.3;
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <View style={styles.container}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Ionicons
          key={`full-${i}`}
          name="star"
          size={size}
          color={color}
          style={styles.star}
        />
      ))}
      {hasHalfStar && (
        <Ionicons
          name="star-half"
          size={size}
          color={color}
          style={styles.star}
        />
      )}
      {showEmpty &&
        Array.from({ length: Math.max(0, emptyStars) }).map((_, i) => (
          <Ionicons
            key={`empty-${i}`}
            name="star-outline"
            size={size}
            color="rgba(255,255,255,0.2)"
            style={styles.star}
          />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginRight: 1,
  },
});

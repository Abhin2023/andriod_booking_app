// TripFlow — GlassCard Component
import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { BlurView } from 'expo-blur';
import { GlassStyles, BlurIntensity, Spacing } from '../../theme';

interface GlassCardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'subtle' | 'modal';
  blur?: boolean;
  blurIntensity?: number;
  padding?: number;
  style?: StyleProp<ViewStyle>;
}

export function GlassCard({
  children,
  variant = 'default',
  blur = false,
  blurIntensity = BlurIntensity.light,
  padding = Spacing.lg,
  style,
}: GlassCardProps) {
  const variantStyle = {
    default: GlassStyles.card,
    elevated: GlassStyles.cardElevated,
    subtle: GlassStyles.subtle,
    modal: GlassStyles.modal,
  }[variant];

  if (blur) {
    return (
      <BlurView
        intensity={blurIntensity}
        tint="dark"
        style={[variantStyle, { padding }, style]}
      >
        {children}
      </BlurView>
    );
  }

  return (
    <View style={[variantStyle, { padding }, style]}>
      {children}
    </View>
  );
}

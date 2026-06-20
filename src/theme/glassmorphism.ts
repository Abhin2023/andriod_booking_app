// TripFlow — Aurora Design System: Glassmorphism Styles
import { Platform, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from './colors';
import { BorderRadius } from './spacing';

interface GlassStyle {
  container: ViewStyle;
  border: ViewStyle;
}

export const GlassStyles = StyleSheet.create({
  // Standard glass card
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    overflow: 'hidden',
  },

  // Elevated glass card (for important elements)
  cardElevated: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },

  // Subtle glass (for inputs, chips)
  subtle: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },

  // Bottom bar glass
  bottomBar: {
    backgroundColor: 'rgba(10,17,40,0.85)',
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceBorder,
    borderRadius: BorderRadius['2xl'],
  },

  // Modal glass
  modal: {
    backgroundColor: 'rgba(15,26,62,0.95)',
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },

  // Input field glass
  input: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  // Input focused
  inputFocused: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(79,195,247,0.5)',
  },

  // Pill / Chip
  pill: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  // Pill active
  pillActive: {
    backgroundColor: 'rgba(79,195,247,0.15)',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(79,195,247,0.4)',
  },
});

// Blur intensity values for expo-blur
export const BlurIntensity = {
  light: 20,
  medium: 40,
  heavy: 60,
  ultra: 80,
} as const;

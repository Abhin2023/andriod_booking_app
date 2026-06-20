// TripFlow — Aurora Design System: Color Palette
export const Colors = {
  // Core palette
  primary: '#0A1128',        // Deep Navy — backgrounds
  primaryLight: '#0F1A3E',   // Slightly lighter navy
  secondary: '#1B3A6B',      // Steel Blue — cards
  secondaryLight: '#254E8A', // Lighter steel blue

  // Accent colors
  accent: '#4FC3F7',         // Electric Blue — CTAs, highlights
  accentDark: '#0288D1',     // Darker accent for pressed states
  coral: '#FF6B6B',          // Coral — prices, urgency
  coralDark: '#E55555',      // Darker coral
  success: '#4ADE80',        // Mint — confirmations
  successDark: '#22C55E',    // Darker mint
  warning: '#FBBF24',        // Amber — warnings
  warningDark: '#F59E0B',    // Darker amber

  // Surfaces
  surface: 'rgba(255,255,255,0.08)',       // Glass cards
  surfaceLight: 'rgba(255,255,255,0.12)',  // Hover state
  surfaceActive: 'rgba(255,255,255,0.16)', // Active state
  surfaceBorder: 'rgba(255,255,255,0.15)', // Glass borders

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textAccent: '#4FC3F7',

  // Gradients
  gradientPrimary: ['#0A1128', '#1B3A6B'] as const,
  gradientAccent: ['#4FC3F7', '#0288D1'] as const,
  gradientCoral: ['#FF6B6B', '#E55555'] as const,
  gradientSuccess: ['#4ADE80', '#22C55E'] as const,
  gradientSurface: ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.04)'] as const,
  gradientBackground: ['#0A1128', '#0F1A3E', '#1B3A6B'] as const,

  // Overlay
  overlay: 'rgba(0,0,0,0.5)',
  overlayLight: 'rgba(0,0,0,0.3)',

  // Status
  error: '#EF4444',
  info: '#3B82F6',
} as const;

export type ColorKey = keyof typeof Colors;

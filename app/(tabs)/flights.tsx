import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, Shadows, FontFamily } from '../../src/theme';
import { GlassCard, GradientButton } from '../../src/components/ui';
import { DatePicker } from '../../src/components/features/DatePicker';

const { width } = Dimensions.get('window');

type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';

const CABIN_CLASSES: { key: CabinClass; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'economy', label: 'Economy', icon: 'pricetag-outline' },
  { key: 'premium_economy', label: 'Premium', icon: 'pricetags-outline' },
  { key: 'business', label: 'Business', icon: 'briefcase-outline' },
  { key: 'first', label: 'First Class', icon: 'diamond-outline' },
];

const POPULAR_ROUTES = [
  { origin: 'JFK', destination: 'LAX', label: 'New York → Los Angeles' },
  { origin: 'LHR', destination: 'DXB', label: 'London → Dubai' },
  { origin: 'SFO', destination: 'NRT', label: 'San Francisco → Tokyo' },
  { origin: 'CDG', destination: 'JFK', label: 'Paris → New York' },
];

export default function FlightsScreen() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');
  const [showRoutePicker, setShowRoutePicker] = useState(false);
  const [showDeparturePicker, setShowDeparturePicker] = useState(false);
  const [showReturnPicker, setShowReturnPicker] = useState(false);

  const handleSearch = () => {
    if (!origin || !destination) {
      Alert.alert('Select Route', 'Please select origin and destination cities.');
      return;
    }
    router.push(`/flights/results?origin=${origin}&destination=${destination}&passengers=${passengers}&cabin=${cabinClass}`);
  };

  const selectPopularRoute = (route: typeof POPULAR_ROUTES[0]) => {
    setOrigin(route.origin);
    setDestination(route.destination);
    setShowRoutePicker(false);
  };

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
        {/* Header */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.header}>
          <Text style={styles.title}>Book a Flight</Text>
          <Text style={styles.subtitle}>Find the best deals for your journey</Text>
        </Animated.View>

        {/* Search Form */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)}>
          <GlassCard variant="elevated" padding={Spacing['2xl']} style={styles.formCard}>
            {/* Route */}
            <Text style={styles.fieldLabel}>Route</Text>
            <TouchableOpacity
              style={styles.routePicker}
              onPress={() => setShowRoutePicker(!showRoutePicker)}
            >
              <View style={styles.routeDisplay}>
                <View style={styles.routeField}>
                  <Ionicons name="airplane" size={16} color={Colors.accent} />
                  <Text style={[styles.routeText, !origin && styles.placeholder]}>
                    {origin || 'From'}
                  </Text>
                </View>
                <Ionicons name="swap-horizontal" size={20} color={Colors.textMuted} />
                <View style={styles.routeField}>
                  <Ionicons name="location" size={16} color={Colors.coral} />
                  <Text style={[styles.routeText, !destination && styles.placeholder]}>
                    {destination || 'To'}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-down" size={18} color={Colors.textMuted} />
            </TouchableOpacity>

            {showRoutePicker && (
              <View style={styles.popularRoutes}>
                <Text style={styles.popularTitle}>Popular Routes</Text>
                {POPULAR_ROUTES.map((route, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.popularRoute}
                    onPress={() => selectPopularRoute(route)}
                  >
                    <Ionicons name="trending-up" size={16} color={Colors.accent} />
                    <Text style={styles.popularRouteText}>{route.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.divider} />

            {/* Dates */}
            <Text style={styles.fieldLabel}>Dates</Text>
            <View style={styles.dateRow}>
              <TouchableOpacity
                style={styles.dateField}
                onPress={() => setShowDeparturePicker(true)}
              >
                <Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />
                <View style={styles.dateContent}>
                  <Text style={styles.dateLabel}>Departure</Text>
                  <Text style={[styles.dateValue, !departureDate && styles.placeholder]}>
                    {departureDate || 'Select date'}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dateField}
                onPress={() => setShowReturnPicker(true)}
              >
                <Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />
                <View style={styles.dateContent}>
                  <Text style={styles.dateLabel}>Return</Text>
                  <Text style={[styles.dateValue, !returnDate && styles.placeholder]}>
                    {returnDate || 'Optional'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            {/* Passengers & Class */}
            <View style={styles.row}>
              <View style={styles.halfField}>
                <Text style={styles.fieldLabel}>Passengers</Text>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setPassengers(Math.max(1, passengers - 1))}
                  >
                    <Ionicons name="remove" size={18} color={Colors.textSecondary} />
                  </TouchableOpacity>
                  <Text style={styles.stepperValue}>{passengers}</Text>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setPassengers(Math.min(9, passengers + 1))}
                  >
                    <Ionicons name="add" size={18} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Cabin Class */}
            <Text style={[styles.fieldLabel, { marginTop: Spacing.lg }]}>Cabin Class</Text>
            <View style={styles.cabinRow}>
              {CABIN_CLASSES.map((cc) => (
                <TouchableOpacity
                  key={cc.key}
                  style={[
                    styles.cabinOption,
                    cabinClass === cc.key && styles.cabinOptionActive,
                  ]}
                  onPress={() => setCabinClass(cc.key)}
                >
                  <Ionicons
                    name={cc.icon}
                    size={16}
                    color={cabinClass === cc.key ? Colors.accent : Colors.textMuted}
                  />
                  <Text
                    style={[
                      styles.cabinLabel,
                      cabinClass === cc.key && styles.cabinLabelActive,
                    ]}
                  >
                    {cc.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <GradientButton
              title="Search Flights"
              onPress={handleSearch}
              style={styles.searchButton}
              icon={<Ionicons name="search" size={20} color={Colors.textPrimary} />}
              iconPosition="right"
            />
          </GlassCard>
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <DatePicker
        visible={showDeparturePicker}
        onClose={() => setShowDeparturePicker(false)}
        onSelect={setDepartureDate}
        title="Select Departure Date"
        selectedDate={departureDate}
      />
      <DatePicker
        visible={showReturnPicker}
        onClose={() => setShowReturnPicker(false)}
        onSelect={setReturnDate}
        title="Select Return Date"
        selectedDate={returnDate}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    marginBottom: Spacing['2xl'],
  },
  title: {
    ...TextStyles.h1,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  formCard: {
    marginBottom: Spacing.xl,
  },
  fieldLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
  },
  routePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  routeDisplay: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  routeField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    flex: 1,
  },
  routeText: {
    ...TextStyles.body,
    color: Colors.textPrimary,
  },
  placeholder: {
    color: Colors.textMuted,
  },
  popularRoutes: {
    marginTop: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  popularTitle: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  popularRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  popularRouteText: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surfaceBorder,
    marginVertical: Spacing.lg,
  },
  dateRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  dateField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: Spacing.sm,
  },
  dateContent: {
    flex: 1,
  },
  dateLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    fontSize: 9,
  },
  dateValue: {
    ...TextStyles.bodySmall,
    color: Colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
  },
  halfField: {
    flex: 1,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    overflow: 'hidden',
  },
  stepperBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    ...TextStyles.h3,
    color: Colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  cabinRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  cabinOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cabinOptionActive: {
    backgroundColor: 'rgba(79,195,247,0.15)',
    borderColor: 'rgba(79,195,247,0.4)',
  },
  cabinLabel: {
    ...TextStyles.bodySmall,
    color: Colors.textMuted,
  },
  cabinLabelActive: {
    color: Colors.accent,
  },
  searchButton: {
    marginTop: Spacing.sm,
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily } from '../../src/theme';
import { GlassCard, GradientButton } from '../../src/components/ui';
import { DatePicker } from '../../src/components/features/DatePicker';

const POPULAR_CITIES = [
  { name: 'London', country: 'UK', icon: 'business' as const },
  { name: 'Paris', country: 'France', icon: 'bag-handle' as const },
  { name: 'Dubai', country: 'UAE', icon: 'sunny' as const },
  { name: 'Bali', country: 'Indonesia', icon: 'leaf' as const },
  { name: 'Tokyo', country: 'Japan', icon: 'planet' as const },
  { name: 'New York', country: 'USA', icon: 'flag' as const },
];

export default function HotelsScreen() {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [showDestinations, setShowDestinations] = useState(false);
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

  const handleSearch = () => {
    if (!destination) {
      Alert.alert('Select Destination', 'Please enter a city or destination.');
      return;
    }
    router.push(`/hotels/results?destination=${destination}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&rooms=${rooms}`);
  };

  const selectCity = (city: string) => {
    setDestination(city);
    setShowDestinations(false);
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
          <Text style={styles.title}>Find a Hotel</Text>
          <Text style={styles.subtitle}>Discover amazing stays worldwide</Text>
        </Animated.View>

        {/* Search Form */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)}>
          <GlassCard variant="elevated" padding={Spacing['2xl']} style={styles.formCard}>
            {/* Destination */}
            <Text style={styles.fieldLabel}>Destination</Text>
            <TouchableOpacity
              style={styles.destinationPicker}
              onPress={() => setShowDestinations(!showDestinations)}
            >
              <Ionicons name="search" size={18} color={Colors.textSecondary} />
              <Text style={[styles.destinationText, !destination && styles.placeholder]}>
                {destination || 'Search cities or hotels...'}
              </Text>
              <Ionicons name="chevron-down" size={18} color={Colors.textMuted} />
            </TouchableOpacity>

            {showDestinations && (
              <View style={styles.popularList}>
                <Text style={styles.popularTitle}>Popular Destinations</Text>
                <View style={styles.cityGrid}>
                  {POPULAR_CITIES.map((city, i) => (
                    <TouchableOpacity
                      key={i}
                      style={styles.cityChip}
                      onPress={() => selectCity(city.name)}
                    >
                      <Ionicons name={city.icon} size={18} color={Colors.accent} />
                      <View>
                        <Text style={styles.cityName}>{city.name}</Text>
                        <Text style={styles.cityCountry}>{city.country}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.divider} />

            {/* Check-in / Check-out */}
            <Text style={styles.fieldLabel}>Stay Dates</Text>
            <View style={styles.dateRow}>
              <TouchableOpacity
                style={styles.dateField}
                onPress={() => setShowCheckInPicker(true)}
              >
                <Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />
                <View style={styles.dateContent}>
                  <Text style={styles.dateLabel}>Check-in</Text>
                  <Text style={[styles.dateValue, !checkIn && styles.placeholder]}>{checkIn || 'Select date'}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dateField}
                onPress={() => setShowCheckOutPicker(true)}
              >
                <Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />
                <View style={styles.dateContent}>
                  <Text style={styles.dateLabel}>Check-out</Text>
                  <Text style={[styles.dateValue, !checkOut && styles.placeholder]}>{checkOut || 'Select date'}</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            {/* Guests & Rooms */}
            <View style={styles.stepperRow}>
              <View style={styles.stepperField}>
                <Text style={styles.fieldLabel}>Guests</Text>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setGuests(Math.max(1, guests - 1))}
                  >
                    <Ionicons name="remove" size={18} color={Colors.textSecondary} />
                  </TouchableOpacity>
                  <Text style={styles.stepperValue}>{guests}</Text>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setGuests(Math.min(20, guests + 1))}
                  >
                    <Ionicons name="add" size={18} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.stepperField}>
                <Text style={styles.fieldLabel}>Rooms</Text>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setRooms(Math.max(1, rooms - 1))}
                  >
                    <Ionicons name="remove" size={18} color={Colors.textSecondary} />
                  </TouchableOpacity>
                  <Text style={styles.stepperValue}>{rooms}</Text>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setRooms(Math.min(5, rooms + 1))}
                  >
                    <Ionicons name="add" size={18} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <GradientButton
              title="Search Hotels"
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
        visible={showCheckInPicker}
        onClose={() => setShowCheckInPicker(false)}
        onSelect={setCheckIn}
        title="Select Check-in Date"
        selectedDate={checkIn}
      />
      <DatePicker
        visible={showCheckOutPicker}
        onClose={() => setShowCheckOutPicker(false)}
        onSelect={setCheckOut}
        title="Select Check-out Date"
        selectedDate={checkOut}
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
  destinationPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: Spacing.sm,
  },
  destinationText: {
    ...TextStyles.body,
    color: Colors.textPrimary,
    flex: 1,
  },
  placeholder: {
    color: Colors.textMuted,
  },
  popularList: {
    marginTop: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  popularTitle: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  cityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  cityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.06)',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    flex: 1,
    minWidth: '45%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  cityName: {
    ...TextStyles.bodySmall,
    color: Colors.textPrimary,
  },
  cityCountry: {
    ...TextStyles.caption,
    color: Colors.textMuted,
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
  dateContent: { flex: 1 },
  dateLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    fontSize: 9,
  },
  dateValue: {
    ...TextStyles.bodySmall,
    color: Colors.textPrimary,
  },
  stepperRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  stepperField: {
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
  searchButton: {
    marginTop: Spacing.sm,
  },
});

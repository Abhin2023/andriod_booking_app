import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Colors, TextStyles, Spacing, BorderRadius, Shadows, FontFamily } from '../../src/theme';
import { SearchChip, DestinationCard } from '../../src/components/features';
import { useAuthStore } from '../../src/stores/authStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const QUICK_SEARCHES = [
  { label: 'New York', icon: 'flag' as const },
  { label: 'Paris', icon: 'bag-handle' as const },
  { label: 'Beach', icon: 'water' as const },
  { label: 'Mountains', icon: 'trail-sign' as const },
];

const TRENDING_DESTINATIONS = [
  { name: 'New York', country: 'USA', price: 299 },
  { name: 'Paris', country: 'France', price: 349 },
  { name: 'Tokyo', country: 'Japan', price: 599 },
  { name: 'Dubai', country: 'UAE', price: 449 },
];

const SPECIAL_DEALS = [
  { name: 'Bali', country: 'Indonesia', price: 199, tag: '40% OFF' },
  { name: 'London', country: 'UK', price: 249, tag: 'Flash Sale' },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function HomeScreen() {
  const { user, isGuest } = useAuthStore();
  const displayName = user?.displayName || (isGuest ? 'Explorer' : 'Traveler');

  const greeting = useMemo(() => getGreeting(), []);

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
          <View>
            <Text style={styles.greeting}>{greeting},</Text>
            <Text style={styles.name}>{displayName}</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/profile')}
            style={styles.avatarButton}
          >
            <LinearGradient
              colors={[...Colors.gradientAccent]}
              style={styles.avatar}
            >
              <Ionicons name="person" size={20} color={Colors.textPrimary} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Smart Search Bar */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)}>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/flights')}
            activeOpacity={0.9}
          >
            <BlurView intensity={30} tint="dark" style={styles.searchBar}>
              <Ionicons name="search" size={20} color={Colors.textSecondary} />
              <Text style={styles.searchPlaceholder}>
                Where do you want to go?
              </Text>
              <View style={styles.searchBadge}>
                <Ionicons name="options-outline" size={18} color={Colors.accent} />
              </View>
            </BlurView>
          </TouchableOpacity>
        </Animated.View>

        {/* Quick Search Chips */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(200)}
          style={styles.chipsSection}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Search</Text>
          </View>
          <View style={styles.chipsRow}>
            {QUICK_SEARCHES.map((chip, i) => (
              <SearchChip
                key={i}
                label={chip.label}
                icon={chip.icon}
                onPress={() => router.push('/(tabs)/flights')}
              />
            ))}
          </View>
        </Animated.View>

        {/* Trending Destinations */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(300)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Destinations</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carousel}
          >
            {TRENDING_DESTINATIONS.map((dest, i) => (
              <DestinationCard
                key={i}
                image=""
                name={dest.name}
                country={dest.country}
                price={dest.price}
                onPress={() => router.push('/(tabs)/flights')}
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Special Deals */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Special Deals</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {SPECIAL_DEALS.map((deal, i) => (
            <TouchableOpacity key={i} activeOpacity={0.9} style={styles.dealCard}>
              <View style={styles.dealContent}>
                <View style={styles.dealBadge}>
                  <Text style={styles.dealBadgeText}>{deal.tag}</Text>
                </View>
                <Text style={styles.dealName}>{deal.name}</Text>
                <Text style={styles.dealCountry}>{deal.country}</Text>
                <View style={styles.dealPriceRow}>
                  <Text style={styles.dealPriceLabel}>From </Text>
                  <Text style={styles.dealPrice}>${deal.price}</Text>
                </View>
              </View>
              <LinearGradient
                colors={[...Colors.gradientAccent]}
                style={styles.dealIcon}
              >
                <Ionicons name="rocket" size={24} color={Colors.textPrimary} />
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  greeting: {
    ...TextStyles.bodyLarge,
    color: Colors.textSecondary,
  },
  name: {
    ...TextStyles.h2,
    color: Colors.textPrimary,
  },
  avatarButton: {
    ...Shadows.glow,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    height: 56,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    marginBottom: Spacing['2xl'],
    overflow: 'hidden',
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: FontFamily.body,
    fontSize: 15,
    color: Colors.textMuted,
    marginLeft: Spacing.md,
  },
  searchBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(79,195,247,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsSection: {
    marginBottom: Spacing['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  seeAll: {
    ...TextStyles.bodySmall,
    color: Colors.accent,
    fontFamily: FontFamily.bodySemiBold,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  section: {
    marginBottom: Spacing['2xl'],
  },
  carousel: {
    paddingRight: Spacing.xl,
  },
  dealCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  dealContent: {
    flex: 1,
  },
  dealBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.coral,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.sm,
  },
  dealBadgeText: {
    ...TextStyles.caption,
    color: Colors.textPrimary,
    fontFamily: FontFamily.bodyBold,
    fontSize: 10,
  },
  dealName: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  dealCountry: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  dealPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  dealPriceLabel: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  dealPrice: {
    ...TextStyles.h3,
    color: Colors.accent,
  },
  dealIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});

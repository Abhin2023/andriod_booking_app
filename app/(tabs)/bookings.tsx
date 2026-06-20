import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily, FontSize, Shadows } from '../../src/theme';
import { GlassCard } from '../../src/components/ui';
import { EmptyState } from '../../src/components/features';

const { width } = Dimensions.get('window');

type BookingTab = 'upcoming' | 'past';

const SAMPLE_BOOKINGS = [
  {
    id: '1',
    type: 'flight' as const,
    status: 'confirmed' as const,
    title: 'JFK → LAX',
    date: 'Jul 15, 2026',
    reference: 'TRP-7F2K9',
    amount: 349,
    currency: 'USD',
    airline: 'Delta Airlines',
    passengers: 2,
  },
  {
    id: '2',
    type: 'hotel' as const,
    status: 'confirmed' as const,
    title: 'The Ritz London',
    date: 'Aug 3-7, 2026',
    reference: 'TRP-3A8M1',
    amount: 1299,
    currency: 'USD',
    airline: '',
    passengers: 1,
  },
];

const PAST_BOOKINGS = [
  {
    id: '3',
    type: 'flight' as const,
    status: 'cancelled' as const,
    title: 'SFO → NRT',
    date: 'Apr 10, 2026',
    reference: 'TRP-9D4P5',
    amount: 599,
    currency: 'USD',
    airline: 'Japan Airlines',
    passengers: 1,
  },
];

const statusColors: Record<string, string> = {
  confirmed: Colors.success,
  pending: Colors.warning,
  cancelled: Colors.error,
};

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState<BookingTab>('upcoming');

  const allBookings = activeTab === 'upcoming' ? SAMPLE_BOOKINGS : PAST_BOOKINGS;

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
          <Text style={styles.title}>My Trips</Text>
          <Text style={styles.subtitle}>Manage your bookings</Text>
        </Animated.View>

        {/* Tabs */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)} style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text
              style={[styles.tabText, activeTab === 'upcoming' && styles.tabTextActive]}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'past' && styles.tabActive]}
            onPress={() => setActiveTab('past')}
          >
            <Text
              style={[styles.tabText, activeTab === 'past' && styles.tabTextActive]}
            >
              Past
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Bookings List */}
        {allBookings.length === 0 ? (
          <EmptyState
            icon="calendar-outline"
            title={activeTab === 'upcoming' ? 'No upcoming trips' : 'No past trips'}
            subtitle={
              activeTab === 'upcoming'
                ? 'Start planning your next adventure!'
                : 'Your completed trips will appear here'
            }
            actionLabel="Book a Flight"
          />
        ) : (
          <Animated.View entering={FadeInDown.duration(600).delay(200)}>
            {allBookings.map((booking, i) => (
              <TouchableOpacity key={booking.id} activeOpacity={0.9}>
                <GlassCard
                  variant="elevated"
                  padding={Spacing.lg}
                  style={styles.bookingCard}
                >
                  <View style={styles.bookingHeader}>
                    <View
                      style={[
                        styles.typeIcon,
                        { backgroundColor: booking.type === 'flight' ? 'rgba(79,195,247,0.15)' : 'rgba(255,107,107,0.15)' },
                      ]}
                    >
                      <Ionicons
                        name={booking.type === 'flight' ? 'airplane' : 'bed'}
                        size={20}
                        color={booking.type === 'flight' ? Colors.accent : Colors.coral}
                      />
                    </View>
                    <View style={styles.bookingInfo}>
                      <Text style={styles.bookingTitle}>{booking.title}</Text>
                      <Text style={styles.bookingDate}>{booking.date}</Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: `${statusColors[booking.status]}20` },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: statusColors[booking.status] },
                        ]}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.bookingDetails}>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Reference</Text>
                      <Text style={styles.detailValue}>{booking.reference}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Amount</Text>
                      <Text style={styles.detailValue}>
                        ${booking.amount.toLocaleString()}
                      </Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Passengers</Text>
                      <Text style={styles.detailValue}>{booking.passengers}</Text>
                    </View>
                  </View>

                  <View style={styles.bookingActions}>
                    <TouchableOpacity style={styles.actionButton}>
                      <Ionicons name="document-text-outline" size={16} color={Colors.accent} />
                      <Text style={styles.actionText}>Details</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                      <Ionicons name="share-outline" size={16} color={Colors.textSecondary} />
                      <Text style={[styles.actionText, { color: Colors.textSecondary }]}>Share</Text>
                    </TouchableOpacity>
                    {activeTab === 'upcoming' && (
                      <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="close-circle-outline" size={16} color={Colors.error} />
                        <Text style={[styles.actionText, { color: Colors.error }]}>Cancel</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </Animated.View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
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
    marginBottom: Spacing.xl,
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
  tabRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: 3,
    marginBottom: Spacing.xl,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.md,
  },
  tabActive: {
    backgroundColor: 'rgba(79,195,247,0.15)',
  },
  tabText: {
    fontFamily: FontFamily.bodyMedium,
    fontSize: FontSize.sm,
    lineHeight: FontSize.sm * 1.5,
    letterSpacing: 0,
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.accent,
  },
  bookingCard: {
    marginBottom: Spacing.lg,
  },
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  bookingDate: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    ...TextStyles.caption,
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 10,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surfaceBorder,
    marginVertical: Spacing.md,
  },
  bookingDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  detailValue: {
    ...TextStyles.bodySmall,
    color: Colors.textPrimary,
    fontFamily: FontFamily.bodySemiBold,
  },
  bookingActions: {
    flexDirection: 'row',
    gap: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceBorder,
    paddingTop: Spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  actionText: {
    ...TextStyles.bodySmall,
    color: Colors.accent,
  },
});

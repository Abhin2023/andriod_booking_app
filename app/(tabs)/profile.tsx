import React from 'react';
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
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily, Shadows } from '../../src/theme';
import { GlassCard, GradientButton } from '../../src/components/ui';
import { useAuthStore } from '../../src/stores/authStore';

interface ProfileMenuItem {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  color?: string;
  onPress: () => void;
}

export default function ProfileScreen() {
  const { user, isGuest, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const menuSections: { title: string; items: ProfileMenuItem[] }[] = [
    {
      title: 'Settings',
      items: [
        {
          icon: 'notifications-outline',
          label: 'Notifications',
          value: 'On',
          onPress: () => {},
        },
        {
          icon: 'color-palette-outline',
          label: 'Theme',
          value: 'Dark',
          onPress: () => {},
        },
        {
          icon: 'language-outline',
          label: 'Language',
          value: 'English',
          onPress: () => {},
        },
        {
          icon: 'cash-outline',
          label: 'Currency',
          value: 'USD ($)',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Travel',
      items: [
        {
          icon: 'people-outline',
          label: 'Travel Preferences',
          onPress: () => {},
        },
        {
          icon: 'card-outline',
          label: 'Saved Payment Methods',
          onPress: () => {},
        },
        {
          icon: 'location-outline',
          label: 'Saved Places',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle-outline',
          label: 'Help & Support',
          onPress: () => {},
        },
        {
          icon: 'document-text-outline',
          label: 'Terms of Service',
          onPress: () => {},
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Privacy Policy',
          onPress: () => {},
        },
        {
          icon: 'information-circle-outline',
          label: 'About TripFlow',
          value: 'v1.0.0',
          onPress: () => {},
        },
      ],
    },
  ];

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
        {/* Profile Header */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.profileHeader}>
          <LinearGradient
            colors={[...Colors.gradientAccent]}
            style={styles.avatar}
          >
            <Ionicons name="person" size={36} color={Colors.textPrimary} />
          </LinearGradient>
          {!isGuest && user ? (
            <>
              <Text style={styles.name}>{user.displayName || 'Traveler'}</Text>
              <Text style={styles.email}>{user.email}</Text>
            </>
          ) : (
            <>
              <Text style={styles.name}>Guest Explorer</Text>
              <TouchableOpacity
                onPress={() => router.push('/(auth)/login')}
              >
                <Text style={styles.signInLink}>Sign in to sync your data</Text>
              </TouchableOpacity>
            </>
          )}
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)}>
          <GlassCard variant="elevated" padding={Spacing.lg} style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Trips</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Countries</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>2</Text>
                <Text style={styles.statLabel}>Reviews</Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIdx) => (
          <Animated.View
            key={section.title}
            entering={FadeInDown.duration(600).delay(200 + sectionIdx * 100)}
            style={styles.menuSection}
          >
            <Text style={styles.menuSectionTitle}>{section.title}</Text>
            <GlassCard variant="default" padding={Spacing.xs} style={styles.menuCard}>
              {section.items.map((item, itemIdx) => (
                <TouchableOpacity
                  key={item.label}
                  style={[
                    styles.menuItem,
                    itemIdx < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={item.onPress}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.menuIcon}>
                      <Ionicons
                        name={item.icon}
                        size={20}
                        color={item.color || Colors.textSecondary}
                      />
                    </View>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                  </View>
                  <View style={styles.menuItemRight}>
                    {item.value && (
                      <Text style={styles.menuValue}>{item.value}</Text>
                    )}
                    <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
                  </View>
                </TouchableOpacity>
              ))}
            </GlassCard>
          </Animated.View>
        ))}

        {/* Logout */}
        <Animated.View
          entering={FadeInDown.duration(600).delay(500)}
          style={styles.logoutSection}
        >
          <GradientButton
            title="Sign Out"
            onPress={handleLogout}
            variant="outline"
            icon={<Ionicons name="log-out-outline" size={20} color={Colors.coral} />}
          />
        </Animated.View>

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
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing['2xl'],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.glow,
  },
  name: {
    ...TextStyles.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  email: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  signInLink: {
    ...TextStyles.body,
    color: Colors.accent,
    fontFamily: FontFamily.bodyMedium,
  },
  statsCard: {
    marginBottom: Spacing['2xl'],
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    ...TextStyles.h2,
    color: Colors.accent,
    marginBottom: 2,
  },
  statLabel: {
    ...TextStyles.caption,
    color: Colors.textMuted,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.surfaceBorder,
  },
  menuSection: {
    marginBottom: Spacing.xl,
  },
  menuSectionTitle: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
    paddingLeft: Spacing.xs,
    textTransform: 'uppercase',
  },
  menuCard: {
    borderRadius: BorderRadius.xl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceBorder,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  menuLabel: {
    ...TextStyles.body,
    color: Colors.textPrimary,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  menuValue: {
    ...TextStyles.bodySmall,
    color: Colors.textMuted,
  },
  logoutSection: {
    paddingVertical: Spacing.xl,
  },
});

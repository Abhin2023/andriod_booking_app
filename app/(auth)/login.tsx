// TripFlow — Login Screen
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { GlassCard, GradientButton, AnimatedInput } from '../../src/components/ui';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily, FontSize } from '../../src/theme';
import { useAuthStore } from '../../src/stores/authStore';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { login, continueAsGuest, error, clearError } = useAuthStore();

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setIsLoading(true);
    clearError();

    try {
      await login(email.trim(), password);
      router.replace('/(tabs)');
    } catch (err: any) {
      Alert.alert('Login Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestMode = () => {
    continueAsGuest();
    router.replace('/(tabs)');
  };

  return (
    <LinearGradient
      colors={[...Colors.gradientBackground]}
      style={styles.container}
    >
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Section */}
          <Animated.View
            entering={FadeInUp.duration(800).delay(200)}
            style={styles.heroSection}
          >
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={[...Colors.gradientAccent]}
                style={styles.logoGradient}
              >
                <Ionicons name="airplane" size={32} color={Colors.textPrimary} />
              </LinearGradient>
            </View>
            <Text style={styles.appName}>TripFlow</Text>
            <Text style={styles.tagline}>
              Your journey starts here
            </Text>
          </Animated.View>

          {/* Login Form */}
          <Animated.View
            entering={FadeInDown.duration(800).delay(400)}
          >
            <GlassCard variant="elevated" padding={Spacing['2xl']} style={styles.formCard}>
              <Text style={styles.formTitle}>Welcome Back</Text>
              <Text style={styles.formSubtitle}>
                Sign in to continue your adventure
              </Text>

              <View style={styles.inputGroup}>
                <AnimatedInput
                  label="Email Address"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  icon={
                    <Ionicons name="mail-outline" size={20} color={Colors.textSecondary} />
                  }
                  containerStyle={styles.inputSpacing}
                />

                <AnimatedInput
                  label="Password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) setErrors(prev => ({ ...prev, password: undefined }));
                  }}
                  error={errors.password}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  icon={
                    <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} />
                  }
                  rightIcon={
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={Colors.textSecondary}
                    />
                  }
                  onRightIconPress={() => setShowPassword(!showPassword)}
                  containerStyle={styles.inputSpacing}
                />
              </View>

              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              <GradientButton
                title="Sign In"
                onPress={handleLogin}
                loading={isLoading}
                style={styles.loginButton}
                icon={<Ionicons name="arrow-forward" size={20} color={Colors.textPrimary} />}
                iconPosition="right"
              />

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Login */}
              <GradientButton
                title="Continue with Google"
                onPress={() => Alert.alert('Coming Soon', 'Google Sign-In will be configured with your Firebase project.')}
                variant="outline"
                icon={<Ionicons name="logo-google" size={20} color={Colors.accent} />}
                style={styles.socialButton}
              />
            </GlassCard>
          </Animated.View>

          {/* Bottom Links */}
          <Animated.View
            entering={FadeInDown.duration(800).delay(600)}
            style={styles.bottomSection}
          >
            <TouchableOpacity
              onPress={handleGuestMode}
              style={styles.guestButton}
            >
              <Ionicons name="compass-outline" size={20} color={Colors.accent} />
              <Text style={styles.guestText}>Explore as Guest</Text>
            </TouchableOpacity>

            <View style={styles.signupRow}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: height * 0.08,
    paddingBottom: Spacing['4xl'],
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: Spacing['4xl'],
  },
  logoContainer: {
    marginBottom: Spacing.lg,
  },
  logoGradient: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  appName: {
    ...TextStyles.displayLarge,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  tagline: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  formCard: {
    marginBottom: Spacing['2xl'],
  },
  formTitle: {
    ...TextStyles.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  formSubtitle: {
    ...TextStyles.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing['2xl'],
  },
  inputGroup: {
    gap: Spacing.lg,
  },
  inputSpacing: {
    marginBottom: Spacing.xs,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: Spacing.sm,
    marginBottom: Spacing['2xl'],
  },
  forgotPasswordText: {
    ...TextStyles.bodySmall,
    color: Colors.accent,
  },
  loginButton: {
    marginBottom: Spacing.xl,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  dividerText: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginHorizontal: Spacing.lg,
  },
  socialButton: {
    marginBottom: Spacing.sm,
  },
  bottomSection: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    marginBottom: Spacing.lg,
  },
  guestText: {
    ...TextStyles.body,
    color: Colors.accent,
    marginLeft: Spacing.sm,
  },
  signupRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signupText: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  signupLink: {
    ...TextStyles.body,
    color: Colors.accent,
    fontFamily: FontFamily.bodySemiBold,
  },
});

import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily } from '../../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = 80;

interface SwipeableCardProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onTap?: () => void;
  swipeLeftLabel?: string;
  swipeRightLabel?: string;
  enabled?: boolean;
}

export function SwipeableCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  onTap,
  swipeLeftLabel = 'Skip',
  swipeRightLabel = 'Shortlist',
  enabled = true,
}: SwipeableCardProps) {
  const translateX = useSharedValue(0);
  const isSwiping = useSharedValue(false);

  const triggerSwipeLeft = useCallback(() => {
    onSwipeLeft?.();
  }, [onSwipeLeft]);

  const triggerSwipeRight = useCallback(() => {
    onSwipeRight?.();
  }, [onSwipeRight]);

  const gesture = Gesture.Pan()
    .enabled(enabled)
    .onStart(() => {
      isSwiping.value = true;
    })
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        runOnJS(triggerSwipeRight)();
        translateX.value = withSpring(SCREEN_WIDTH, { damping: 12 });
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        runOnJS(triggerSwipeLeft)();
        translateX.value = withSpring(-SCREEN_WIDTH, { damping: 12 });
      } else {
        translateX.value = withSpring(0, { damping: 15 });
      }
      isSwiping.value = false;
    })
    .onFinalize(() => {
      if (!isSwiping.value) return;
      translateX.value = withSpring(0, { damping: 15 });
    });

  const tapGesture = Gesture.Tap()
    .enabled(!!onTap)
    .onEnd(() => {
      runOnJS(() => onTap?.())();
    });

  const composed = Gesture.Simultaneous(gesture, tapGesture);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const leftOpacity = useAnimatedStyle(() => ({
    opacity: Math.min(Math.max(translateX.value / SWIPE_THRESHOLD, 0), 1),
  }));

  const rightOpacity = useAnimatedStyle(() => ({
    opacity: Math.min(Math.max(-translateX.value / SWIPE_THRESHOLD, 0), 1),
  }));

  return (
    <View style={styles.wrapper}>
      {/* Swipe right indicator (shortlist) */}
      <Animated.View style={[styles.indicator, styles.indicatorRight, leftOpacity]}>
        <View style={[styles.indicatorInner, styles.indicatorInnerRight]}>
          <Text style={styles.indicatorIcon}>👍</Text>
          <Text style={styles.indicatorText}>{swipeRightLabel}</Text>
        </View>
      </Animated.View>

      {/* Swipe left indicator (skip) */}
      <Animated.View style={[styles.indicator, styles.indicatorLeft, rightOpacity]}>
        <View style={[styles.indicatorInner, styles.indicatorInnerLeft]}>
          <Text style={styles.indicatorIcon}>👎</Text>
          <Text style={styles.indicatorText}>{swipeLeftLabel}</Text>
        </View>
      </Animated.View>

      <GestureDetector gesture={composed}>
        <Animated.View style={[styles.card, cardStyle]}>
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    width: '100%',
  },
  card: {
    zIndex: 2,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 1,
  },
  indicatorRight: {
    right: Spacing.lg,
  },
  indicatorLeft: {
    left: Spacing.lg,
  },
  indicatorInner: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  indicatorInnerRight: {
    backgroundColor: 'rgba(74,222,128,0.2)',
  },
  indicatorInnerLeft: {
    backgroundColor: 'rgba(239,68,68,0.2)',
  },
  indicatorIcon: {
    fontSize: 24,
    textAlign: 'center',
  },
  indicatorText: {
    ...TextStyles.caption,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginTop: 2,
  },
});

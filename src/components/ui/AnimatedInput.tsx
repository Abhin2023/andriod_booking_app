// TripFlow — AnimatedInput Component
import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  StyleProp,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Colors, FontFamily, FontSize, Spacing, BorderRadius } from '../../theme';

interface AnimatedInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

export function AnimatedInput({
  label,
  value,
  onChangeText,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  ...rest
}: AnimatedInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const labelPosition = useSharedValue(value ? 1 : 0);

  const handleFocus = () => {
    setIsFocused(true);
    labelPosition.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      labelPosition.value = withTiming(0, { duration: 200 });
    }
  };

  const labelStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      labelPosition.value,
      [0, 1],
      [0, -24],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      labelPosition.value,
      [0, 1],
      [1, 0.8],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      labelPosition.value,
      [0, 1],
      [0.5, 0.8],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ translateY }, { scale }],
      opacity,
    };
  });

  const borderColor = error
    ? Colors.error
    : isFocused
      ? 'rgba(79,195,247,0.5)'
      : 'rgba(255,255,255,0.1)';

  const backgroundColor = isFocused
    ? 'rgba(255,255,255,0.08)'
    : 'rgba(255,255,255,0.06)';

  return (
    <View style={containerStyle}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => inputRef.current?.focus()}
        style={[
          styles.container,
          {
            borderColor,
            backgroundColor,
          },
        ]}
      >
        {icon && <View style={styles.icon}>{icon}</View>}
        <View style={styles.inputContainer}>
          <Animated.Text style={[styles.label, labelStyle]}>
            {label}
          </Animated.Text>
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={onChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={styles.input}
            placeholderTextColor={Colors.textMuted}
            selectionColor={Colors.accent}
            cursorColor={Colors.accent}
            {...rest}
          />
        </View>
        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            style={styles.rightIcon}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </TouchableOpacity>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    paddingHorizontal: Spacing.lg,
    height: 60,
  },
  icon: {
    marginRight: Spacing.md,
  },
  inputContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: Spacing.sm,
  },
  label: {
    position: 'absolute',
    left: 0,
    top: 18,
    fontFamily: FontFamily.body,
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  input: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.md,
    color: Colors.textPrimary,
    padding: 0,
    height: 24,
  },
  rightIcon: {
    marginLeft: Spacing.sm,
  },
  error: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.xs,
    color: Colors.error,
    marginTop: Spacing.xs,
    marginLeft: Spacing.lg,
  },
});

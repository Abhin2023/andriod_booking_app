import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, TextStyles, Spacing, FontSize } from '../../theme';

interface TimelineStepProps {
  time: string;
  location: string;
  airportCode: string;
  date?: string;
  isLast?: boolean;
  isFirst?: boolean;
  type?: 'departure' | 'arrival' | 'layover';
}

export function TimelineStep({
  time,
  location,
  airportCode,
  date,
  isLast = false,
  isFirst = false,
  type = 'departure',
}: TimelineStepProps) {
  const iconName =
    type === 'departure'
      ? 'airplane'
      : type === 'arrival'
        ? 'airplane'
        : 'time-outline';

  const label =
    type === 'departure'
      ? 'Departure'
      : type === 'arrival'
        ? 'Arrival'
        : 'Layover';

  return (
    <View style={styles.container}>
      <View style={styles.lineContainer}>
        <View
          style={[
            styles.dot,
            type === 'layover' && styles.dotLayover,
          ]}
        >
          <Ionicons
            name={iconName}
            size={type === 'layover' ? 12 : 14}
            color={Colors.textPrimary}
          />
        </View>
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.location}>
          {location}
          <Text style={styles.code}> ({airportCode})</Text>
        </Text>
        {date && <Text style={styles.date}>{date}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    minHeight: 80,
  },
  lineContainer: {
    alignItems: 'center',
    width: 36,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  dotLayover: {
    backgroundColor: Colors.textMuted,
    width: 28,
    height: 28,
    borderRadius: 14,
    marginTop: 4,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: -1,
  },
  content: {
    flex: 1,
    marginLeft: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  label: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  time: {
    ...TextStyles.h3,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  location: {
    ...TextStyles.body,
    color: Colors.textSecondary,
  },
  code: {
    fontFamily: TextStyles.body.fontFamily,
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  date: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
});

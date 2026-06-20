import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Colors, TextStyles, Spacing, BorderRadius, FontFamily, FontSize } from '../../theme';
import { GlassCard } from '../ui/GlassCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DAY_SIZE = (SCREEN_WIDTH - Spacing.xl * 6) / 7;

interface PriceDay {
  date: string;
  price?: number;
}

interface DatePickerProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (date: string) => void;
  title?: string;
  minDate?: Date;
  priceData?: PriceDay[];
  selectedDate?: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getMinDate(): Date {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d;
}

export function DatePicker({
  visible,
  onClose,
  onSelect,
  title = 'Select Date',
  minDate = getMinDate(),
  priceData = [],
  selectedDate,
}: DatePickerProps) {
  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const priceMap = useMemo(() => {
    const map: Record<string, number> = {};
    priceData.forEach((d) => {
      map[d.date] = d.price || 0;
    });
    return map;
  }, [priceData]);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const calendarDays = useMemo(() => {
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);
    return days;
  }, [currentMonth, currentYear, firstDayOfWeek, daysInMonth]);

  const isPastDate = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    return date <= minDate;
  };

  const isSelectedDate = (day: number) => {
    if (!selectedDate) return false;
    const sel = new Date(selectedDate);
    return day === sel.getDate() && currentMonth === sel.getMonth() && currentYear === sel.getFullYear();
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    if (isPastDate(day)) return;
    const month = String(currentMonth + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateStr = `${currentYear}-${month}-${dayStr}`;
    onSelect(dateStr);
    onClose();
  };

  const getMinPriceInMonth = () => {
    let min = Infinity;
    priceData.forEach((d) => {
      if (d.date.startsWith(`${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`)) {
        if (d.price && d.price < min) min = d.price;
      }
    });
    return min === Infinity ? null : min;
  };

  const minPrice = getMinPriceInMonth();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <BlurView intensity={40} tint="dark" style={styles.overlay}>
        <Animated.View entering={FadeInDown.duration(300)} style={styles.container}>
          <GlassCard variant="elevated" padding={Spacing.xl} style={styles.card}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Month Navigator */}
            <View style={styles.monthNav}>
              <TouchableOpacity onPress={handlePrevMonth} style={styles.navBtn}>
                <Ionicons name="chevron-back" size={22} color={Colors.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {MONTHS[currentMonth]} {currentYear}
              </Text>
              <TouchableOpacity onPress={handleNextMonth} style={styles.navBtn}>
                <Ionicons name="chevron-forward" size={22} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            {/* Min price indicator */}
            {minPrice && (
              <View style={styles.priceHint}>
                <Ionicons name="pricetag-outline" size={12} color={Colors.success} />
                <Text style={styles.priceHintText}>
                  From ${minPrice} — cheapest this month
                </Text>
              </View>
            )}

            {/* Day headers */}
            <View style={styles.dayHeaders}>
              {DAYS.map((d) => (
                <View key={d} style={styles.dayHeaderCell}>
                  <Text style={styles.dayHeaderText}>{d}</Text>
                </View>
              ))}
            </View>

            {/* Calendar grid */}
            <View style={styles.calendarGrid}>
              {calendarDays.map((day, i) => {
                if (day === null) {
                  return <View key={`empty-${i}`} style={styles.dayCell} />;
                }
                const past = isPastDate(day);
                const selected = isSelectedDate(day);
                const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const dayPrice = priceMap[dateStr];

                return (
                  <TouchableOpacity
                    key={day}
                    style={styles.dayCell}
                    onPress={() => handleSelectDay(day)}
                    disabled={past}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.dayInner,
                        selected && styles.daySelected,
                        past && styles.dayPast,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          selected && styles.dayTextSelected,
                          past && styles.dayTextPast,
                        ]}
                      >
                        {day}
                      </Text>
                      {dayPrice ? (
                        <Text style={styles.dayPrice}>${dayPrice}</Text>
                      ) : (
                        !past && <View style={styles.dayDot} />
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </GlassCard>
        </Animated.View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.overlay,
  },
  container: {
    width: SCREEN_WIDTH - Spacing.xl * 3,
    maxWidth: 380,
  },
  card: {
    borderRadius: BorderRadius['2xl'],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  navBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthTitle: {
    ...TextStyles.h4,
    color: Colors.textPrimary,
  },
  priceHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  priceHintText: {
    ...TextStyles.caption,
    color: Colors.success,
  },
  dayHeaders: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  dayHeaderCell: {
    width: DAY_SIZE,
    alignItems: 'center',
    paddingVertical: 4,
  },
  dayHeaderText: {
    ...TextStyles.caption,
    color: Colors.textMuted,
    fontSize: 11,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: DAY_SIZE,
    height: DAY_SIZE + 8,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  dayInner: {
    width: DAY_SIZE - 4,
    height: DAY_SIZE + 6,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daySelected: {
    backgroundColor: 'rgba(79,195,247,0.2)',
  },
  dayPast: {
    opacity: 0.3,
  },
  dayText: {
    ...TextStyles.bodySmall,
    color: Colors.textPrimary,
    fontFamily: FontFamily.bodyMedium,
  },
  dayTextSelected: {
    color: Colors.accent,
    fontFamily: FontFamily.bodyBold,
  },
  dayTextPast: {
    color: Colors.textMuted,
  },
  dayPrice: {
    fontSize: 8,
    color: Colors.success,
    fontFamily: FontFamily.bodyBold,
    marginTop: 1,
  },
  dayDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textMuted,
    marginTop: 1,
  },
});

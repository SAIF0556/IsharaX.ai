import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { useTranslation } from '@/i18n';
import { DAYS, SLOTS, type DayAvailability, type Slot } from '@/features/tutors/tutorTypes';

export interface AvailabilityGridProps {
  value: readonly DayAvailability[];
  /** Omit for a read-only grid (what a parent sees). */
  onToggle?: (day: number, slot: Slot) => void;
}

/**
 * The week as days by Morning / Afternoon / Evening. A free time shows a tick, so it never relies on colour; the tick
 * and border use the dark green text colour so they stand out at least 3:1 on white.
 */
export function AvailabilityGrid({ value, onToggle }: AvailabilityGridProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const free = (day: number, slot: Slot) => value.some(d => d.day === day && d.slots.includes(slot));
  return (
    <View testID="availability-grid" style={styles.grid}>
      <View style={styles.row}>
        <View style={styles.day} />
        {SLOTS.map(slot => (
          <View key={slot} style={styles.cell}>
            <AppText variant="label" muted center numberOfLines={1}>
              {t(`tutors.slot.${slot}`)}
            </AppText>
          </View>
        ))}
      </View>
      {DAYS.map(day => (
        <View key={day} style={styles.row}>
          <View style={styles.day}>
            <AppText variant="label">{t(`tutors.day.${day}`)}</AppText>
          </View>
          {SLOTS.map(slot => {
            const on = free(day, slot);
            const label = `${t(`tutors.day.${day}`)} ${t(`tutors.slot.${slot}`)}`;
            const box = [styles.box, { backgroundColor: on ? colors.surfaceAlt : colors.surface, borderColor: on ? colors.primaryText : colors.border, borderWidth: on ? 3 : 1 }];
            return (
              <View key={slot} style={styles.cell}>
                {onToggle ? (
                  <Pressable
                    testID={`slot-${day}-${slot}`}
                    accessibilityRole="button"
                    accessibilityLabel={label}
                    accessibilityState={{ selected: on }}
                    onPress={() => onToggle(day, slot)}
                    style={box}>
                    {on ? <Icon name="check" color={colors.primaryText} size={24} /> : null}
                  </Pressable>
                ) : (
                  <View testID={`slot-${day}-${slot}`} accessible={on} accessibilityLabel={on ? label : undefined} style={box}>
                    {on ? <Icon name="check" color={colors.primaryText} size={24} /> : null}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: space(0.5) },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(0.5) },
  day: { width: 48 },
  cell: { flex: 1 },
  box: { minHeight: 48, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
});

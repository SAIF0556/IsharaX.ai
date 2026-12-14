import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { chunky } from '@/design/elevation';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';

export interface RowProps {
  testID?: string;
  icon?: IconName;
  /** A big number or short word in the badge instead of an icon. */
  badge?: string;
  title: string;
  /** A second line (the other language's title, a count). */
  subtitle?: string;
  accessibilityLabel: string;
  disabled?: boolean;
  onPress: () => void;
  children?: React.ReactNode;
}

/** A tappable list row used by the chapter games screens. */
export function Row({ testID, icon, badge, title, subtitle, accessibilityLabel, disabled, onPress, children }: RowProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border, opacity: disabled ? 0.6 : 1 },
        chunky(colors.border, pressed && !disabled),
      ]}>
      <View style={[styles.badge, { backgroundColor: colors.primaryTint }]}>
        {badge ? (
          <AppText variant="title" color={colors.primaryText}>
            {badge}
          </AppText>
        ) : (
          <Icon name={icon ?? 'games'} color={colors.primaryText} size={30} />
        )}
      </View>
      <View style={styles.text}>
        <AppText variant="body" numberOfLines={3}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="label" muted numberOfLines={2}>
            {subtitle}
          </AppText>
        ) : null}
        {children}
      </View>
      {disabled ? null : <Icon name="stepForward" color={colors.textMuted} size={22} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1.5),
    minHeight: 72,
    padding: space(1.5),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  badge: { width: 52, height: 52, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: space(0.5) },
});

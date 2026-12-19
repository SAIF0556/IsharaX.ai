import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon, type IconName } from '@/design/icons/Icon';
import { chunky } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space, touch } from '@/design/tokens';
import { haptic } from '@/lib/haptics';

export interface ChoiceCardProps {
  icon: IconName;
  label: string;
  subtitle?: string;
  onPress: () => void;
  testID?: string;
}

/** A large picture-plus-words choice for question screens (age band, role, play modes). */
export function ChoiceCard({ icon, label, subtitle, onPress, testID }: ChoiceCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${label}. ${subtitle}` : label}
      testID={testID}
      onPress={() => {
        haptic('tapConfirm');
        onPress();
      }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 2 },
        chunky(colors.border, pressed),
      ]}>
      <View style={[styles.iconTile, { backgroundColor: colors.primaryTint }]}>
        <Icon name={icon} color={colors.primaryText} size={36} />
      </View>
      <View style={styles.textCol}>
        <AppText variant="title">{label}</AppText>
        {subtitle ? (
          <AppText variant="label" muted>
            {subtitle}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2),
    minHeight: touch.large + space(2),
    padding: space(2),
    borderRadius: radius.md,
    borderWidth: 2,
  },
  iconTile: { width: 64, height: 64, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  textCol: { flex: 1, gap: space(0.25) },
});

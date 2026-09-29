import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space, touch } from '@/design/tokens';
import { haptic } from '@/lib/haptics';

export interface ChoiceCardProps {
  icon: IconName;
  label: string;
  onPress: () => void;
  testID?: string;
}

/** A large picture-plus-words choice for question screens (age band, confirmations). */
export function ChoiceCard({ icon, label, onPress, testID }: ChoiceCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}
      onPress={() => {
        haptic('tapConfirm');
        onPress();
      }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.75 : 1 },
      ]}>
      <Icon name={icon} color={colors.primary} size={44} />
      <AppText variant="title" style={styles.label}>
        {label}
      </AppText>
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
    borderRadius: radius.lg,
    borderWidth: 2,
  },
  label: { flex: 1 },
});

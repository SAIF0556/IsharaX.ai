import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';

export interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID?: string;
}

/** A choice. Selected is a tick and a thick border as well as a fill, never colour alone. */
export function Chip({ label, selected, onPress, testID }: ChipProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.chip,
        selected ? styles.thick : styles.thin,
        { backgroundColor: selected ? colors.surfaceAlt : colors.surface, borderColor: selected ? colors.primary : colors.border },
      ]}>
      {selected ? <Icon name="check" color={colors.primary} size={20} /> : null}
      <AppText variant="label">{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', gap: space(0.5), minHeight: 48, paddingHorizontal: space(1.5), borderRadius: radius.pill },
  thick: { borderWidth: 3 },
  thin: { borderWidth: 1 },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';

/** Three stars, filled up to `stars`, with the count in words too (never the icons alone). */
export function StarRow({ stars, label, size = 22, testID }: { stars: number; label: string; size?: number; testID?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row} accessible accessibilityLabel={label} testID={testID}>
      {[1, 2, 3].map(n => (
        <Icon key={n} name={n <= stars ? 'starFilled' : 'star'} color={n <= stars ? colors.accent : colors.textMuted} size={size} />
      ))}
      <AppText variant="label" muted>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space(0.5) },
});

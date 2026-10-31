import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';

/** The same three points, in pictures and plain words: what is saved, where, how to delete. */
export function ConsentPoints({ points }: { points: readonly [string, string, string] }) {
  const { colors } = useTheme();
  const icons: readonly IconName[] = ['words', 'phone', 'trash'];
  return (
    <View style={styles.list}>
      {points.map((text, i) => (
        <View key={text} style={[styles.point, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.icon, { backgroundColor: colors.surfaceAlt }]}>
            <Icon name={icons[i] ?? 'check'} color={colors.primary} size={36} />
          </View>
          <AppText style={styles.text}>{text}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space(1.5) },
  point: { flexDirection: 'row', alignItems: 'center', gap: space(2), padding: space(1.5), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
  icon: { width: 56, height: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1 },
});

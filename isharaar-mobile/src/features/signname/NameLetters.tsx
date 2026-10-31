import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { NameTile } from '@/features/signname/signName';

export interface NameLettersProps {
  tiles: readonly NameTile[];
  /** Index into `tiles` of the letter being signed now. */
  current: number;
  /** Letter chosen to practise on its own, if any. */
  chosen: number | null;
  onChoose: (tileIndex: number) => void;
}

/** The name as letter tiles. The letter being signed has a bright fill AND a thick border, never colour alone. */
export function NameLetters({ tiles, current, chosen, onChoose }: NameLettersProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      {tiles.map((tile, i) =>
        tile.letter === null ? (
          <View key={i} style={styles.gap} />
        ) : (
          <Pressable
            key={i}
            testID={`name-letter-${i}`}
            accessibilityRole="button"
            accessibilityLabel={tile.letter}
            accessibilityState={{ selected: i === current || i === chosen }}
            onPress={() => onChoose(i)}
            style={[
              styles.tile,
              i === current || i === chosen ? styles.thick : styles.thin,
              {
                backgroundColor: i === current ? colors.letterHighlight : colors.surface,
                borderColor: i === chosen ? colors.accent : i === current ? colors.primary : colors.border,
              },
            ]}>
            <AppText variant="title" center color={i === current ? colors.onLetterHighlight : colors.text}>
              {tile.letter}
            </AppText>
          </Pressable>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(0.75) },
  gap: { width: space(2) },
  thick: { borderWidth: 4 },
  thin: { borderWidth: 2 },
  tile: { minWidth: 48, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, paddingHorizontal: space(0.5) },
});

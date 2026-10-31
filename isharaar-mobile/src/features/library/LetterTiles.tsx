/** A word broken into its letters, one tile each, in reading order. */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { isMark, splitLetters } from '@/features/library/letterBreak';

export function LetterTiles({ word }: { word: string }) {
  const { colors } = useTheme();
  const letters = splitLetters(word);
  return (
    <View style={styles.row} accessible accessibilityLabel={letters.join(' ')} accessibilityLanguage="hi-IN">
      {letters.map((letter, i) => (
        <View key={i} testID={`letter-${i}`} style={[styles.tile, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {/* A vowel sign is a thin stroke on its own, so it is drawn bold to stay readable. */}
          <AppText variant="display" center style={isMark(letter) ? styles.mark : undefined}>
            {letter}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { fontWeight: '900' },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(1) },
  tile: { minWidth: 56, paddingHorizontal: space(1.25), paddingVertical: space(1), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
});

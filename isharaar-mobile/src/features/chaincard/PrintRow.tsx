/**
 * The printed word under the sign: English (fingerspelled, with the current letter
 * highlighted) and Hindi. The highlight changes background AND adds an underline bar, so it
 * never relies on colour alone.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { fontSize, radius, space } from '@/design/tokens';
import { useTranslation } from '@/i18n';

export interface PrintRowProps {
  printEn: string;
  printHi: string | null;
  highlightIndex: number | null;
  hindiFirst: boolean;
  onToggleLanguage: () => void;
}

export function PrintRow({ printEn, printHi, highlightIndex, hindiFirst, onToggleLanguage }: PrintRowProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const english = (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={1.6}
      accessibilityLabel={printEn}
      style={[styles.english, { color: colors.text, fontSize: hindiFirst ? fontSize.display : fontSize.word }]}>
      {[...printEn].map((ch, i) =>
        i === highlightIndex ? (
          <Text
            key={i}
            style={[
              styles.highlight,
              { backgroundColor: colors.letterHighlight, color: colors.onLetterHighlight, textDecorationColor: colors.text },
            ]}>
            {ch}
          </Text>
        ) : (
          <Text key={i}>{ch}</Text>
        ),
      )}
    </Text>
  );

  const hindi = printHi ? (
    <AppText variant={hindiFirst ? 'word' : 'display'} accessibilityLanguage="hi-IN">
      {printHi}
    </AppText>
  ) : null;

  return (
    <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.words}>
        {hindiFirst ? hindi : english}
        {hindiFirst ? english : hindi}
      </View>
      {printHi ? (
        <IconButton
          icon="language"
          variant="ghost"
          label={hindiFirst ? t('chain.showEnglish') : t('chain.showHindi')}
          accessibilityLabel={hindiFirst ? t('chain.showEnglish') : t('chain.showHindi')}
          onPress={onToggleLanguage}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: space(2),
    paddingVertical: space(1),
  },
  words: { flex: 1, gap: space(0.5) },
  english: { fontWeight: '700', letterSpacing: 2 },
  highlight: { textDecorationLine: 'underline', textDecorationStyle: 'solid', borderRadius: radius.sm },
});

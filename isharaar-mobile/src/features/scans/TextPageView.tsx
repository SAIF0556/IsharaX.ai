/**
 * A saved camera scan as a text page. The camera picture was never kept, so its recognised words
 * are drawn as text, line by line in reading order, and each one taps like a word on a book page:
 * words with a sign are marked (box tint + underline, never colour alone), Sentence Mode picks the
 * whole sentence, and press and hold keeps a word in My Words.
 */
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import type { PageWord } from '@/data/repositories/booksRepo';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { useWordTaps, type WordTapHandlers } from '@/features/books/useWordTaps';
import { readingLines } from '@/features/scanner/readingOrder';

/** As on a book page: how long a press is held before the word is kept. */
const HOLD_MS = 450;

export interface TextPageViewProps extends WordTapHandlers {
  /** In reading order, with the boxes they were seen in (used to break the lines). */
  words: readonly PageWord[];
  testID: string;
}

export function TextPageView({ words, testID, ...handlers }: TextPageViewProps) {
  const { colors } = useTheme();
  const { spans, picked, tapWord, holdWord } = useWordTaps(words, handlers);
  // Each word keeps its index in `words`, which is what taps, sentences and sign marks count in.
  const lines = useMemo(() => readingLines(words.map((word, at) => ({ ...word, at }))), [words]);

  return (
    <ScrollView testID={testID} contentContainerStyle={styles.page}>
      {lines.map(line => (
        <View key={`line-${line[0]?.at ?? 0}`} style={styles.line}>
          {line.map(({ at, text }) => {
            const signed = spans.some(s => at >= s.start && at <= s.end);
            const chosen = picked.includes(words[at] as PageWord);
            return (
              <Pressable
                key={`word-${at}`}
                testID={`${testID}-word-${at}`}
                accessibilityRole="button"
                accessibilityLabel={text}
                accessibilityState={{ selected: chosen }}
                onPress={() => tapWord(at)}
                onLongPress={() => holdWord(at)}
                delayLongPress={HOLD_MS}
                style={[
                  styles.word,
                  signed && [styles.signed, { borderBottomColor: colors.primary }],
                  chosen && [styles.chosen, { borderColor: colors.primary }],
                ]}>
                <AppText style={styles.text}>{text}</AppText>
              </Pressable>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: space(2), gap: space(1) },
  line: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space(0.5) },
  // At least 48 dp tall, the touch target used around printed words.
  word: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: space(0.75),
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  // The same soft marker and underline as a sign mark on a book page.
  signed: { backgroundColor: 'rgba(255, 214, 0, 0.32)', borderBottomWidth: 3 },
  chosen: { borderWidth: 2, borderBottomWidth: 5 },
  text: { fontSize: 22, lineHeight: 30 },
});

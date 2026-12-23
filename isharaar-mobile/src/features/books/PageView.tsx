/**
 * A page image with its recognised words, ready to tap: a book page once it is rendered, a photo
 * the scanner picked from the gallery, or (with no image of its own) the scanner's held camera
 * picture, which is drawn underneath and never saved to a file.
 * A tap finds the nearest recognised word, outlines it (box + underline, never colour alone)
 * and hands its text up. Words that have a sign in the library are marked. Nothing on the page
 * moves while the learner reads.
 */
import { Image } from 'expo-image';
import React, { useRef } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import type { Book, PageWord } from '@/data/repositories/booksRepo';
import { useTheme } from '@/design/theme';
import { radius } from '@/design/tokens';
import { hitTestWord } from '@/features/books/hitTest';
import { useWordTaps, type WordTapHandlers } from '@/features/books/useWordTaps';
import { isDoubleTap, type TapPoint } from '@/lib/zoom';

/** Space between a tapped word and its outline, so the ring never cuts through the letters. */
const HALO = 6;

/** The words, in reading order and in the pixel space of the page's own image. */
export interface PageOfWords {
  /** The page image file. Without one the page is transparent, over a picture drawn behind it. */
  imagePath?: string;
  width: number;
  height: number;
  words: readonly PageWord[];
}

export interface PageViewProps extends WordTapHandlers {
  page: PageOfWords;
  lang: Book['lang'];
  /** Displayed width in dp; the height follows the image's shape. */
  width: number;
  /** Spoken label of the page. */
  label: string;
  testID: string;
  /** Called when the learner taps a page whose language does not support word taps yet. */
  onUnsupportedTap(): void;
  /** Two quick taps on the blank part of the page: zoom in, or back out. Taps on words stay instant. */
  onBlankDoubleTap?(): void;
  /** Box every recognised word, as the live scanner does, so a photo shows what can be tapped. */
  outlineWords?: boolean;
}

export function PageView({
  page,
  lang,
  width,
  label,
  testID,
  onWord,
  sentenceMode = false,
  onSentence,
  onSign,
  onUnsupportedTap,
  onSaveWord,
  onBlankDoubleTap,
  outlineWords = false,
}: PageViewProps) {
  const { colors } = useTheme();
  const { spans, picked, tapWord, holdWord, clearPicked } = useWordTaps(page.words, {
    onWord,
    sentenceMode,
    onSentence,
    onSign,
    onSaveWord,
  });
  const lastBlankTap = useRef<TapPoint | null>(null);

  const scale = width / page.width;
  const height = page.height * scale;

  // page.width / width = image pixels per dp.
  const wordAt = (event: GestureResponderEvent) =>
    hitTestWord(page.words, event.nativeEvent.locationX / scale, event.nativeEvent.locationY / scale, page.width / width);

  const onPress = (event: GestureResponderEvent) => {
    if (lang === 'other') {
      onUnsupportedTap();
      return;
    }
    const hit = wordAt(event);
    if (!hit) {
      clearPicked();
      const tap: TapPoint = { at: Date.now(), x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
      if (isDoubleTap(lastBlankTap.current, tap)) {
        lastBlankTap.current = null;
        onBlankDoubleTap?.();
      } else {
        lastBlankTap.current = tap;
      }
      return;
    }
    lastBlankTap.current = null;
    tapWord(page.words.indexOf(hit));
  };

  const onLongPress = (event: GestureResponderEvent) => {
    if (lang === 'other' || !onSaveWord) {
      return;
    }
    const hit = wordAt(event);
    if (hit) {
      holdWord(page.words.indexOf(hit));
    }
  };

  return (
    <View style={{ width, height }}>
      {page.imagePath ? (
        <Image
          source={{ uri: `file://${page.imagePath}` }}
          style={StyleSheet.absoluteFill}
          contentFit="fill"
          cachePolicy="memory"
          transition={0}
          accessible={false}
        />
      ) : null}
      {outlineWords
        ? page.words.map((word, i) => (
            <View
              key={`box-${i}`}
              pointerEvents="none"
              style={[
                styles.wordBox,
                {
                  left: word.x * scale - 3,
                  top: word.y * scale - 3,
                  width: word.width * scale + 6,
                  height: word.height * scale + 6,
                  backgroundColor: colors.scanBox,
                  borderColor: colors.scanBoxBorder,
                },
              ]}
            />
          ))
        : null}
      {spans.flatMap((span, s) =>
        page.words.slice(span.start, span.end + 1).map((word, i) => (
          <View
            key={`sign-${s}-${i}`}
            pointerEvents="none"
            style={[
              styles.signMark,
              {
                left: word.x * scale - 2,
                top: word.y * scale - 2,
                width: word.width * scale + 4,
                height: word.height * scale + 4,
                borderBottomColor: colors.primary,
              },
            ]}
          />
        )),
      )}
      {picked.map((word, i) => (
        <View
          key={`${i}-${word.x}-${word.y}`}
          pointerEvents="none"
          style={[
            styles.highlight,
            {
              left: word.x * scale - HALO,
              top: word.y * scale - HALO,
              width: word.width * scale + HALO * 2,
              height: word.height * scale + HALO * 2,
              borderColor: colors.primary,
            },
          ]}
        />
      ))}
      <Pressable
        testID={testID}
        accessibilityRole="image"
        accessibilityLabel={label}
        onPress={onPress}
        onLongPress={onLongPress}
        delayLongPress={450}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // No fill: the printed word must stay fully readable. A box plus a thick underline marks it,
  // so the state never relies on colour alone.
  // A soft marker plus an underline, so "this word has a sign" never relies on colour alone.
  signMark: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 214, 0, 0.32)',
    borderBottomWidth: 3,
    borderRadius: 3,
  },
  wordBox: { position: 'absolute', borderRadius: radius.sm, borderWidth: 2 },
  highlight: {
    position: 'absolute',
    borderWidth: 2,
    borderBottomWidth: 5,
    borderRadius: radius.sm,
  },
});

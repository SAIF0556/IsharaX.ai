/**
 * One page of a book: the rendered image, with a tap target over it.
 * A tap finds the nearest recognised word, outlines it (box + underline, never colour alone)
 * and hands its text up. Nothing on this page moves while the learner reads.
 */
import { Image } from 'expo-image';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { repos } from '@/data/repositories';
import type { Book, PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { booksNative } from '@/features/books/booksNative';
import { signSpans, type SignSpan } from '@/features/books/signSpans';
import { sentenceAround } from '@/features/sentence/sentenceFromWords';
import { hitTestWord } from '@/features/books/hitTest';
import { warmVideos } from '@/features/library/libraryCache';
import { loadPage, type LoadedPage } from '@/features/books/pageWords';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { readOnline } from '@/lib/useOnline';
import { isDoubleTap, type TapPoint } from '@/lib/zoom';

/** Space between a tapped word and its outline, so the ring never cuts through the letters. */
const HALO = 6;

/** How many highlighted signs on a page are downloaded ahead of a tap (a few MB each). */
const PREFETCH_SIGNS = 3;

export interface BookPageViewProps {
  bookId: string;
  filePath: string;
  lang: Book['lang'];
  pageCount: number;
  /** Page height / width: the placeholder has the page's real shape, so the list never re-measures. */
  pageRatio: number;
  index: number;
  /** Displayed width in dp. */
  width: number;
  onWord(text: string): void;
  /** Sentence Mode: a tap selects the whole sentence and reports its text. */
  sentenceMode?: boolean;
  onSentence?(text: string): void;
  /** Reports the page's recognised words once they are known, for the chapter quest. */
  onPageWords?(index: number, words: readonly PageWord[]): void;
  /** The learner tapped a word (or phrase) that has signs in the library. */
  onSign?(videos: readonly LibraryVideo[], text: string, viaEnglish?: string): void;
  /** Called when the learner taps a page whose book does not support word taps yet. */
  onUnsupportedTap(): void;
  /** Press and hold on a word: keep it in My Words. `videos` are its library signs, when it has any. */
  onSaveWord?(text: string, videos?: readonly LibraryVideo[]): void;
  /** Two quick taps on the blank part of the page: zoom in, or back out. Taps on words stay instant. */
  onBlankDoubleTap?(): void;
}

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; page: LoadedPage };

export function BookPageView({
  bookId,
  filePath,
  lang,
  pageCount,
  pageRatio,
  index,
  width,
  onWord,
  sentenceMode = false,
  onSentence,
  onPageWords,
  onSign,
  onUnsupportedTap,
  onSaveWord,
  onBlankDoubleTap,
}: BookPageViewProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [state, setState] = useState<State>({ status: 'loading' });
  const [picked, setPicked] = useState<readonly PageWord[]>([]);
  const [spans, setSpans] = useState<readonly SignSpan[]>([]);
  const lastBlankTap = useRef<TapPoint | null>(null);

  useEffect(() => {
    let current = true;
    setState({ status: 'loading' });
    setPicked([]);
    setSpans([]);
    loadPage({ id: bookId, filePath, lang }, index, {
      native: booksNative,
      repo: repos().books,
    }).then(
      page => {
        if (current) {
          setState({ status: 'ready', page });
          onPageWords?.(index, page.words);
          // Highlight the words that have a sign, once the page is on screen.
          signSpans(page.words).then(
            found => {
              if (current) {
                setSpans(found);
                // Fetch the first few signs ahead when online, stopping if the page scrolls away.
                if (readOnline()) {
                  const ahead = [...new Set(found.slice(0, PREFETCH_SIGNS).map(s => s.videos[0]?.driveId))];
                  warmVideos(
                    ahead.filter((id): id is string => !!id),
                    () => !current,
                  ).catch(() => undefined);
                }
              }
            },
            error => log.warn('books.highlight_failed', { error: errorField(error) }),
          );
        }
      },
      error => {
        log.warn('books.page_failed', { error: errorField(error) });
        if (current) {
          setState({ status: 'error' });
        }
      },
    );
    return () => {
      current = false;
    };
    // onPageWords is a stable callback from the reader; re-running on it would reload the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, filePath, lang, index]);

  const label = t('books.pageOf', { page: index + 1, total: pageCount });

  if (state.status !== 'ready') {
    return (
      <View
        accessible
        accessibilityLabel={label}
        style={[
          styles.placeholder,
          {
            width,
            height: width * pageRatio,
            backgroundColor: colors.surfaceAlt,
          },
        ]}
      >
        {state.status === 'loading' ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <AppText muted center>
            {t('books.pageFailed')}
          </AppText>
        )}
      </View>
    );
  }

  const { page } = state;
  const scale = width / page.width;
  const height = page.height * scale;

  const onPress = (event: GestureResponderEvent) => {
    if (lang === 'other') {
      onUnsupportedTap();
      return;
    }
    const x = event.nativeEvent.locationX / scale;
    const y = event.nativeEvent.locationY / scale;
    // page.width / width = render pixels per dp.
    const hit = hitTestWord(page.words, x, y, page.width / width);
    if (!hit) {
      setPicked([]);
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
    const signSpan = spans.find(s => {
      const at = page.words.indexOf(hit);
      return at >= s.start && at <= s.end;
    });
    if (signSpan && onSign && !sentenceMode) {
      setPicked(page.words.slice(signSpan.start, signSpan.end + 1));
      onSign(
        signSpan.videos,
        page.words
          .slice(signSpan.start, signSpan.end + 1)
          .map(w => w.text)
          .join(' ')
          // The pop-up shows the word, not the full stop or comma printed after it.
          .replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, ''),
        signSpan.viaEnglish,
      );
      return;
    }
    if (sentenceMode && onSentence) {
      const span = sentenceAround(page.words, page.words.indexOf(hit));
      if (span) {
        setPicked(page.words.slice(span.start, span.end + 1));
        onSentence(span.text);
      }
      return;
    }
    setPicked([hit]);
    onWord(hit.text);
  };

  const onLongPress = (event: GestureResponderEvent) => {
    if (lang === 'other' || !onSaveWord) {
      return;
    }
    const hit = hitTestWord(page.words, event.nativeEvent.locationX / scale, event.nativeEvent.locationY / scale, page.width / width);
    if (!hit) {
      return;
    }
    const at = page.words.indexOf(hit);
    const signSpan = spans.find(s => at >= s.start && at <= s.end);
    setPicked(signSpan ? page.words.slice(signSpan.start, signSpan.end + 1) : [hit]);
    onSaveWord(
      signSpan ? page.words.slice(signSpan.start, signSpan.end + 1).map(w => w.text).join(' ') : hit.text,
      signSpan?.videos,
    );
  };

  return (
    <View style={{ width, height }}>
      <Image
        source={{ uri: `file://${page.imagePath}` }}
        style={StyleSheet.absoluteFill}
        contentFit="fill"
        cachePolicy="memory"
        transition={0}
        accessible={false}
      />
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
        testID={`book-page-${index}`}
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
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: space(2),
  },
  // No fill: the printed word must stay fully readable. A box plus a thick underline marks it,
  // so the state never relies on colour alone.
  // A soft marker plus an underline, so "this word has a sign" never relies on colour alone.
  signMark: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 214, 0, 0.32)',
    borderBottomWidth: 3,
    borderRadius: 3,
  },
  highlight: {
    position: 'absolute',
    borderWidth: 2,
    borderBottomWidth: 5,
    borderRadius: radius.sm,
  },
});

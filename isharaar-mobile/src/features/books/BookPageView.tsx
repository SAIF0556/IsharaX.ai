/**
 * One page of a book: the rendered image, with a tap target over it.
 * A tap finds the nearest recognised word, outlines it (box + underline, never colour alone)
 * and hands its text up. Nothing on this page moves while the learner reads.
 */
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { repos } from '@/data/repositories';
import type { Book, PageWord } from '@/data/repositories/booksRepo';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { booksNative } from '@/features/books/booksNative';
import { hitTestWord } from '@/features/books/hitTest';
import { loadPage, type LoadedPage } from '@/features/books/pageWords';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

/** Space between a tapped word and its outline, so the ring never cuts through the letters. */
const HALO = 6;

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
  /** Called when the learner taps a page whose book does not support word taps yet. */
  onUnsupportedTap(): void;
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
  onUnsupportedTap,
}: BookPageViewProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [state, setState] = useState<State>({ status: 'loading' });
  const [picked, setPicked] = useState<PageWord | null>(null);

  useEffect(() => {
    let current = true;
    setState({ status: 'loading' });
    setPicked(null);
    loadPage({ id: bookId, filePath, lang }, index, {
      native: booksNative,
      repo: repos().books,
    }).then(
      page => current && setState({ status: 'ready', page }),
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
    if (lang !== 'en') {
      onUnsupportedTap();
      return;
    }
    const x = event.nativeEvent.locationX / scale;
    const y = event.nativeEvent.locationY / scale;
    // page.width / width = render pixels per dp.
    const hit = hitTestWord(page.words, x, y, page.width / width);
    setPicked(hit);
    if (hit) {
      onWord(hit.text);
    }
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
      {picked ? (
        <View
          pointerEvents="none"
          style={[
            styles.highlight,
            {
              left: picked.x * scale - HALO,
              top: picked.y * scale - HALO,
              width: picked.width * scale + HALO * 2,
              height: picked.height * scale + HALO * 2,
              borderColor: colors.primary,
            },
          ]}
        />
      ) : null}
      <Pressable
        testID={`book-page-${index}`}
        accessibilityRole="image"
        accessibilityLabel={label}
        onPress={onPress}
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
  highlight: {
    position: 'absolute',
    borderWidth: 2,
    borderBottomWidth: 5,
    borderRadius: radius.sm,
  },
});

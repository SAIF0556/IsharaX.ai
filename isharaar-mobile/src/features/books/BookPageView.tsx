/**
 * One page of a book: renders it (with its recognised words) and shows it as a tappable
 * `PageView` (tap a word, sign marks, sentence mode, press and hold to keep a word).
 */
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { repos } from '@/data/repositories';
import type { Book, PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { booksNative } from '@/features/books/booksNative';
import { PageView } from '@/features/books/PageView';
import { loadPage, type LoadedPage } from '@/features/books/pageWords';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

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

  useEffect(() => {
    let current = true;
    setState({ status: 'loading' });
    loadPage({ id: bookId, filePath, lang }, index, {
      native: booksNative,
      repo: repos().books,
    }).then(
      page => {
        if (current) {
          setState({ status: 'ready', page });
          onPageWords?.(index, page.words);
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

  return (
    <PageView
      page={state.page}
      lang={lang}
      width={width}
      label={label}
      testID={`book-page-${index}`}
      onWord={onWord}
      sentenceMode={sentenceMode}
      onSentence={onSentence}
      onSign={onSign}
      onUnsupportedTap={onUnsupportedTap}
      onSaveWord={onSaveWord}
      onBlankDoubleTap={onBlankDoubleTap}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: space(2),
  },
});

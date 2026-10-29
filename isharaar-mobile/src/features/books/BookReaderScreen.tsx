/**
 * Book reader: pages top to bottom, fit to width. Tap a word → its Chain Card.
 * The last page read is remembered per book.
 */
import {
  FlashList,
  type FlashListRef,
  type ViewToken,
} from '@shopify/flash-list';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  PanResponder,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useCurrentProfile } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import type { PageWord } from '@/data/repositories/booksRepo';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { pageWordIds, QUEST_MIN_WORDS } from '@/features/books/pageGame';
import { resolveScannedWord } from '@/features/scanner/resolveWord';
import { BookPageView } from '@/features/books/BookPageView';
import { SignPopup } from '@/features/books/SignPopup';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { clampZoom, doubleTapZoom, pinchZoom, touchDistance, zoomedPageWidth } from '@/features/books/zoom';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

/** Defined outside the screen so the list does not remount separators on every render. */
function PageGap() {
  return <View style={styles.gap} />;
}

export function BookReaderScreen({
  navigation,
  route,
}: ScreenProps<'BookReader'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const { width } = useWindowDimensions();
  const { data: book } = useLocalQuery(
    () => repos().books.get(profile.id, route.params.bookId),
    [profile.id, route.params.bookId],
  );
  const [page, setPage] = useState<number | null>(null);
  // Start where the learner left off; later reloads of `book` must not move the list.
  const startIndex = useRef<number | null>(null);
  if (book && startIndex.current === null) {
    startIndex.current = Math.min(book.lastPage, book.pageCount - 1);
  }

  const pages = useMemo(
    () => Array.from({ length: book?.pageCount ?? 0 }, (_, i) => i),
    [book?.pageCount],
  );
  const [zoom, setZoom] = useState<number>(1);
  // While two fingers are down the page is only scaled visually (cheap); the real width, which
  // relays out every page, is committed once when they lift.
  const [pinchScale, setPinchScale] = useState(1);
  const zoomRef = useRef(1);
  zoomRef.current = zoom;
  const pinch = useRef({ startDistance: 0, startZoom: 1, zoom: 1 });
  const pinchResponder = useMemo(() => {
    const twoFingers = (e: { nativeEvent: { touches: ArrayLike<{ pageX: number; pageY: number }> } }) =>
      e.nativeEvent.touches.length === 2;
    return PanResponder.create({
      // Capture only a two-finger touch: one finger keeps scrolling, panning and tapping words.
      onStartShouldSetPanResponderCapture: twoFingers,
      onMoveShouldSetPanResponderCapture: twoFingers,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: e => {
        const [a, b] = Array.from(e.nativeEvent.touches);
        pinch.current = {
          startDistance: a && b ? touchDistance(a, b) : 0,
          startZoom: zoomRef.current,
          zoom: zoomRef.current,
        };
      },
      onPanResponderMove: e => {
        const [a, b] = Array.from(e.nativeEvent.touches);
        if (e.nativeEvent.touches.length !== 2 || !a || !b) {
          return;
        }
        const next = pinchZoom(pinch.current.startZoom, pinch.current.startDistance, touchDistance(a, b));
        pinch.current.zoom = next;
        setPinchScale(next / pinch.current.startZoom);
      },
      onPanResponderRelease: () => {
        setPinchScale(1);
        setZoom(clampZoom(pinch.current.zoom));
      },
      onPanResponderTerminate: () => {
        setPinchScale(1);
        setZoom(clampZoom(pinch.current.zoom));
      },
    });
  }, []);
  const [sentenceMode, setSentenceMode] = useState(false);
  const pageWordsRef = useRef(new Map<number, readonly PageWord[]>());
  const [popup, setPopup] = useState<{ videos: readonly LibraryVideo[]; text: string; viaEnglish?: string; card: ChainTarget | null } | null>(null);
  const pageWidth = zoomedPageWidth(width, zoom);
  const listRef = useRef<FlashListRef<number>>(null);
  const pageRef = useRef(0);
  pageRef.current = page ?? startIndex.current ?? 0;

  // Page heights scale with the zoom, so the old scroll offset points at a different page.
  // Put the learner back on the page they were reading.
  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToIndex({
        index: pageRef.current,
        animated: false,
      });
    }, 0);
    return () => clearTimeout(timer);
  }, [zoom]);

  const openWord = useCallback(
    (text: string) => {
      resolveScannedWord(text)
        .then(target => {
          prefetchChainCard(target);
          // A word tapped in a textbook is a printed word, recorded like a scanned one.
          navigation.navigate('ChainCard', { target, source: 'scan' });
        })
        .catch(error =>
          log.error('books.resolve_failed', { error: errorField(error) }),
        );
    },
    [navigation],
  );

  const rememberPageWords = useCallback((index: number, words: readonly PageWord[]) => {
    pageWordsRef.current.set(index, words);
  }, []);

  const playPage = useCallback(async () => {
    if (!book || book.lang === 'other') {
      return;
    }
    const words = pageWordsRef.current.get(pageRef.current) ?? [];
    const ids = await pageWordIds(words, resolveScannedWord);
    if (ids.length < QUEST_MIN_WORDS) {
      useToast.getState().show('question', t('books.questTooFew'), 'tapConfirm');
      return;
    }
    navigation.navigate('SignBack', { wordIds: ids });
  }, [book, navigation, t]);

  // A highlighted word: play its sign in a pop-up on this page, and check for a full word card.
  const openSign = useCallback((videos: readonly LibraryVideo[], text: string, viaEnglish?: string) => {
    setPopup({ videos, text, viaEnglish, card: null });
    resolveScannedWord(text.split(' ')[0] ?? text)
      .then(target => target.kind === 'word' && setPopup(p => (p && p.text === text ? { ...p, card: target } : p)))
      .catch(() => undefined);
  }, []);

  // Press and hold on a word keeps it in My Words, with or without a sign of its own.
  const saveWord = useCallback(
    async (text: string, videos?: readonly LibraryVideo[]) => {
      try {
        const video = videos?.[0];
        if (video) {
          await repos().libraryWords.recordView(
            profile.id,
            { driveId: video.driveId, title: video.title, gloss: video.gloss },
            Date.now(),
          );
          useToast.getState().show('check', t('books.wordSaved'));
          return;
        }
        const target = await resolveScannedWord(text);
        if (target.kind === 'word') {
          await repos().journal.recordView(profile.id, target.wordId, 'scan', Date.now());
          useToast.getState().show('check', t('books.wordSaved'));
        } else {
          useToast.getState().show('question', t('books.wordNotSaved'), 'tapConfirm');
        }
      } catch (error) {
        log.error('books.save_word_failed', { error: errorField(error) });
      }
    },
    [profile.id, t],
  );

  const toggleZoom = useCallback(() => {
    setPopup(null);
    setZoom(z => doubleTapZoom(z));
  }, []);

  const openSentence = useCallback(
    (text: string) => {
      if (book && book.lang !== 'other') {
        navigation.navigate('Sentence', { text, lang: book.lang });
      }
    },
    [navigation, book],
  );

  const onUnsupportedTap = useCallback(
    () =>
      useToast
        .getState()
        .show('question', t('books.englishOnly'), 'tapConfirm'),
    [t],
  );

  const onViewable = useRef(
    ({ viewableItems }: { viewableItems: ViewToken<number>[] }) => {
      const first = viewableItems.find(
        v => v.isViewable && typeof v.item === 'number',
      )?.item;
      if (typeof first === 'number') {
        setPage(first);
      }
    },
  );

  // Save progress when the visible page settles, not on every scroll frame.
  const saved = useRef(-1);
  const savePage = useCallback(
    (index: number) => {
      if (book && saved.current !== index) {
        saved.current = index;
        repos()
          .books.setLastPage(profile.id, book.id, index)
          .catch(error =>
            log.warn('books.save_page_failed', { error: errorField(error) }),
          );
      }
    },
    [book, profile.id],
  );

  return (
    <Screen
      title={book?.fileName}
      back
      padded={false}
      headerRight={
        book ? (
          <View style={styles.headerButtons}>
            <IconButton
              testID="books-quest"
              icon="games"
              layout="row"
              variant="ghost"
              disabled={book.lang === 'other'}
              label={t('books.quest')}
              accessibilityLabel={t('books.questHint')}
              onPress={playPage}
            />
            <IconButton
              testID="books-sentence"
              icon="words"
              layout="row"
              variant="ghost"
              selected={sentenceMode && book.lang !== 'other'}
              disabled={book.lang === 'other'}
              label={t('sentence.mode')}
              accessibilityLabel={t('sentence.modeHint')}
              onPress={() => setSentenceMode(on => !on)}
            />
          </View>
        ) : undefined
      }
    >
      {popup ? (
        <SignPopup
          videos={popup.videos}
          text={popup.text}
          viaEnglish={popup.viaEnglish}
          onClose={() => setPopup(null)}
          onOpenCard={
            popup.card
              ? () => navigation.navigate('ChainCard', { target: popup.card as ChainTarget, source: 'scan' })
              : undefined
          }
        />
      ) : null}
      {book ? (
        <View
          style={styles.root}
          {...pinchResponder.panHandlers}
        >
          {/* One always-mounted horizontal scroller: panning only when zoomed, and the page
              list keeps its place when the zoom level changes. */}
          <ScrollView
            horizontal
            scrollEnabled={zoom > 1}
            showsHorizontalScrollIndicator={zoom > 1}
            style={[styles.scroller, pinchScale !== 1 && [styles.pinching, { transform: [{ scale: pinchScale }] }]]}
            contentContainerStyle={{ width: pageWidth }}
          >
            <FlashList
              ref={listRef}
              // Pages have a fixed shape, so automatic scroll-position correction is not needed.
              maintainVisibleContentPosition={{ disabled: true }}
              data={pages}
              keyExtractor={i => String(i)}
              initialScrollIndex={startIndex.current ?? 0}
              onViewableItemsChanged={onViewable.current}
              viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
              onMomentumScrollEnd={() => page !== null && savePage(page)}
              onScrollEndDrag={() => page !== null && savePage(page)}
              ItemSeparatorComponent={PageGap}
              renderItem={({ item }) => (
                <BookPageView
                  bookId={book.id}
                  filePath={book.filePath}
                  lang={book.lang}
                  pageCount={book.pageCount}
                  pageRatio={book.pageRatio}
                  index={item}
                  width={pageWidth}
                  onWord={openWord}
                  sentenceMode={sentenceMode}
                  onSentence={openSentence}
                  onPageWords={rememberPageWords}
                  onSign={openSign}
                  onUnsupportedTap={onUnsupportedTap}
                  onSaveWord={saveWord}
                  onBlankDoubleTap={toggleZoom}
                />
              )}
            />
          </ScrollView>
          <View
            style={[
              styles.footer,
              {
                borderTopColor: colors.border,
                backgroundColor: colors.background,
              },
            ]}
          >
            <AppText variant="label" accessibilityLiveRegion="polite">
              {t('books.pageOf', {
                page: (page ?? startIndex.current ?? 0) + 1,
                total: book.pageCount,
              })}
            </AppText>
            <AppText
              variant="label"
              muted
              numberOfLines={2}
              style={styles.hint}
            >
              {book.lang !== 'other'
                ? sentenceMode
                  ? t('sentence.readerHint')
                  : t('books.signHint')
                : t('books.englishOnly')}
            </AppText>
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerButtons: { flexDirection: 'row', alignItems: 'center' },
  root: { flex: 1 },
  scroller: { flex: 1 },
  // The page scales from its top edge while two fingers are down.
  pinching: { transformOrigin: 'top' },
  gap: { height: space(1) },
  // Long Hindi hints wrap inside the footer instead of running off the screen edge.
  hint: { flex: 1, textAlign: 'right' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space(2),
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    borderTopWidth: 1,
  },
});

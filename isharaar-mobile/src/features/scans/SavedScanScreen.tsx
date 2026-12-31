/**
 * A saved scan, reopened from My scans: a one-page reader with the features of a book page.
 * Tap a word for its sign pop-up or Chain Card, Sentence Mode for word help, "play" for a game of
 * the page's words, press and hold to keep a word, and words with a sign marked.
 * A photo scan shows the learner's kept photo (pinch or double tap to zoom); a camera scan kept no
 * picture, so its words are shown as a text page.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { booksNative } from '@/features/books/booksNative';
import {
  ReaderSignPopup,
  useOpenPrintedWord,
  useReaderRoutes,
  useSaveWord,
  useSignPopup,
} from '@/features/books/readerActions';
import { usePagePlay } from '@/features/books/usePagePlay';
import type { Size } from '@/features/scanner/geometry';
import { PhotoScan } from '@/features/scanner/PhotoScan';
import { loadSavedScan, type OpenedScan } from '@/features/scans/loadSavedScan';
import { scanImageAbsolutePath } from '@/features/scans/scanFiles';
import { TextPageView } from '@/features/scans/TextPageView';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

type State = { status: 'loading' } | OpenedScan;

export function SavedScanScreen({ navigation, route }: ScreenProps<'SavedScan'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const { scanId } = route.params;
  const routes = useReaderRoutes(navigation);
  const { popup, openSign, closeSign } = useSignPopup();
  const saveWord = useSaveWord();
  const playWords = usePagePlay(routes.playWords);
  const openWord = useOpenPrintedWord(routes.openCard);
  const [state, setState] = useState<State>({ status: 'loading' });
  const [sentenceMode, setSentenceMode] = useState(false);
  const [size, setSize] = useState<Size | null>(null);

  // Loaded once: coming back from a word card must not re-read the page.
  useEffect(() => {
    let current = true;
    loadSavedScan(profile.id, scanId, {
      repo: repos().savedScans,
      recognize: booksNative.recognizeWords,
      imageFile: scanImageAbsolutePath,
    }).then(
      opened => current && setState(opened),
      error => {
        log.warn('scans.open_failed', { error: errorField(error) });
        if (current) {
          setState({ status: 'missing' });
        }
      },
    );
    repos()
      .savedScans.markOpened(profile.id, scanId, Date.now())
      .catch(error => log.warn('scans.mark_opened_failed', { error: errorField(error) }));
    return () => {
      current = false;
    };
  }, [profile.id, scanId]);

  const ready = state.status === 'ready' ? state : null;
  const lang: 'en' | 'hi' = ready?.scan.script === 'devanagari' ? 'hi' : 'en';

  const openSentence = useCallback((text: string) => routes.openSentence(text, lang), [routes, lang]);
  const handlers = {
    onWord: openWord,
    onSign: openSign,
    sentenceMode,
    onSentence: openSentence,
    onSaveWord: saveWord,
  };

  return (
    <Screen
      title={ready?.scan.title}
      back
      padded={false}
      headerRight={
        ready ? (
          <View style={styles.headerButtons}>
            <IconButton
              testID="saved-scan-play"
              icon="games"
              variant="ghost"
              disabled={ready.words.length === 0}
              accessibilityLabel={t('books.questHint')}
              onPress={() => {
                playWords(ready.words).catch(() => undefined);
              }}
            />
            <IconButton
              testID="saved-scan-sentence"
              icon="words"
              variant="ghost"
              selected={sentenceMode}
              accessibilityLabel={t('sentence.modeHint')}
              onPress={() => setSentenceMode(on => !on)}
            />
          </View>
        ) : undefined
      }>
      {popup ? <ReaderSignPopup popup={popup} onClose={closeSign} onOpenCard={routes.openCard} /> : null}
      {state.status === 'loading' ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null}
      {state.status === 'missing' ? (
        <View style={styles.centered}>
          <AppText testID="saved-scan-missing" center muted accessibilityLiveRegion="polite">
            {t('scans.openFailed')}
          </AppText>
        </View>
      ) : null}
      {ready ? (
        <View style={styles.root}>
          {ready.imagePath ? (
            <View
              testID="saved-scan-page"
              style={styles.page}
              onLayout={e => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
              {size ? (
                <PhotoScan
                  photo={{ path: ready.imagePath, width: ready.scan.width, height: ready.scan.height }}
                  ocr={{ status: 'ready', words: ready.words }}
                  lang={lang}
                  size={size}
                  testID="saved-scan-photo"
                  {...handlers}
                />
              ) : null}
            </View>
          ) : (
            <View style={styles.page}>
              <AppText variant="label" muted style={styles.note}>
                {t('scans.cameraNote')}
              </AppText>
              <TextPageView words={ready.words} testID="saved-scan-text" {...handlers} />
            </View>
          )}
          <View style={[styles.footer, { borderTopColor: colors.border, backgroundColor: colors.background }]}>
            <AppText variant="label" muted numberOfLines={2} style={styles.hint}>
              {sentenceMode ? t('sentence.readerHint') : t('books.signHint')}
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
  page: { flex: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space(2) },
  note: { paddingHorizontal: space(2), paddingTop: space(1) },
  hint: { flex: 1, textAlign: 'center' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    borderTopWidth: 1,
  },
});

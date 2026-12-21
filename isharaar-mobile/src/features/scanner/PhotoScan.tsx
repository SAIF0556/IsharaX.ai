/**
 * A photo with its words boxed: a gallery photo in the scanner's preview (W-5), or a saved photo
 * scan reopened from My scans.
 *
 * It reuses the book page view (`PageView`): the same tap targets, tapped-word outline, sign
 * marks, Sentence Mode and press and hold to keep a word. The words come from the caller
 * (recognised on the phone, or saved with the scan). Two fingers pinch between 1× and 3×, and two
 * quick taps on a blank part zoom to 2× and back; a zoomed photo pans with one finger.
 * The owner of the photo's file deletes it; nothing here leaves the phone.
 */
import React, { useMemo } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import type { PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { PageView } from '@/features/books/PageView';
import { usePinchZoom } from '@/features/books/usePinchZoom';
import type { Size } from '@/features/scanner/geometry';
import type { PhotoWords } from '@/features/scanner/usePhotoWords';
import { useTranslation } from '@/i18n';
import { doubleTapZoom } from '@/lib/zoom';

const NO_WORDS: readonly PageWord[] = [];

export interface PhotoScanProps {
  /** The photo file (absolute path) and its size in pixels; word boxes are in the same pixels. */
  photo: { path: string; width: number; height: number };
  ocr: PhotoWords;
  lang: 'en' | 'hi';
  /** The space the photo is fitted inside at 1×. */
  size: Size;
  testID?: string;
  onWord(text: string): void;
  onSign?(videos: readonly LibraryVideo[], text: string, viaEnglish?: string): void;
  sentenceMode?: boolean;
  onSentence?(text: string): void;
  onSaveWord?(text: string, videos?: readonly LibraryVideo[]): void;
}

export function PhotoScan({
  photo,
  ocr,
  lang,
  size,
  testID = 'scanner-photo',
  onWord,
  onSign,
  sentenceMode,
  onSentence,
  onSaveWord,
}: PhotoScanProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { zoom, setZoom, pinchScale, panHandlers } = usePinchZoom();

  const words = ocr.status === 'ready' ? ocr.words : NO_WORDS;
  // Stable while the words are unchanged: PageView looks up sign marks whenever they change.
  const page = useMemo(
    () => ({ imagePath: photo.path, width: photo.width, height: photo.height, words }),
    [photo.path, photo.width, photo.height, words],
  );
  const fit = Math.min(size.width / photo.width, size.height / photo.height);
  const width = Math.max(1, Math.round(photo.width * fit * zoom));
  const zoomed = zoom > 1;

  const message =
    ocr.status === 'reading'
      ? t('scanner.photoReading')
      : ocr.status === 'failed'
        ? t('scanner.photoFailed')
        : words.length === 0
          ? t('scanner.photoNoWords')
          : null;

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.videoBackdrop }]} {...panHandlers}>
      <ScrollView
        style={[StyleSheet.absoluteFill, pinchScale !== 1 && { transform: [{ scale: pinchScale }] }]}
        contentContainerStyle={styles.column}
        scrollEnabled={zoomed}
        showsVerticalScrollIndicator={zoomed}>
        <ScrollView
          horizontal
          contentContainerStyle={styles.row}
          scrollEnabled={zoomed}
          showsHorizontalScrollIndicator={zoomed}>
          <PageView
            page={page}
            lang={lang}
            width={width}
            label={t('scanner.photoHint')}
            testID={testID}
            onWord={onWord}
            onSign={onSign}
            sentenceMode={sentenceMode}
            onSentence={onSentence}
            onSaveWord={onSaveWord}
            onUnsupportedTap={() => undefined}
            onBlankDoubleTap={() => setZoom(z => doubleTapZoom(z))}
            outlineWords
          />
        </ScrollView>
      </ScrollView>
      {message ? (
        <View
          pointerEvents="none"
          accessibilityLiveRegion="polite"
          style={[styles.status, { backgroundColor: colors.scrim }]}>
          {ocr.status === 'reading' ? <ActivityIndicator color="#FFFFFF" /> : null}
          <AppText color="#FFFFFF" center>
            {message}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  column: { flexGrow: 1, justifyContent: 'center' },
  row: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  status: {
    position: 'absolute',
    alignSelf: 'center',
    top: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    borderRadius: radius.pill,
  },
});

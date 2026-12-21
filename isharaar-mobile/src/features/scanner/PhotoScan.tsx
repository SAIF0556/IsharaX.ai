/**
 * A photo picked from the gallery, shown in the scanner's preview with its words boxed (W-5).
 *
 * It reuses the book page view (`PageView`): the same tap targets, tapped-word outline and sign
 * marks. The photo is OCR'd on the phone by the Books module, again when the scan language
 * changes. Two quick taps on a blank part zoom to 2× (then pan), for small print.
 * The scanner owns the photo's file and deletes it; nothing here leaves the phone.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import type { PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { booksNative, type PickedImage } from '@/features/books/booksNative';
import { PageView } from '@/features/books/PageView';
import type { Size } from '@/features/scanner/geometry';
import { useTranslation } from '@/i18n';
import type { ScanScript } from '@/lib/lemmatiser/script';
import { errorField, log } from '@/lib/logger';
import { doubleTapZoom } from '@/lib/zoom';

const NO_WORDS: readonly PageWord[] = [];

type Ocr = { status: 'reading' } | { status: 'failed' } | { status: 'ready'; words: PageWord[] };

export function PhotoScan({
  photo,
  script,
  size,
  onWord,
  onSign,
}: {
  photo: PickedImage;
  script: ScanScript;
  /** The preview's size: the photo is fitted inside it. */
  size: Size;
  onWord(text: string): void;
  onSign?(videos: readonly LibraryVideo[], text: string, viaEnglish?: string): void;
}) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [ocr, setOcr] = useState<Ocr>({ status: 'reading' });
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let current = true;
    setOcr({ status: 'reading' });
    booksNative.recognizeWords(photo.path, script).then(
      found => {
        if (current) {
          setOcr({
            status: 'ready',
            words: found.map(w => ({ text: w.text, x: w.x, y: w.y, width: w.width, height: w.height })),
          });
        }
      },
      error => {
        log.warn('scanner.photo_ocr_failed', { error: errorField(error) });
        if (current) {
          setOcr({ status: 'failed' });
        }
      },
    );
    return () => {
      current = false;
    };
  }, [photo.path, script]);

  const words = ocr.status === 'ready' ? ocr.words : NO_WORDS;
  // Stable while the words are unchanged: PageView looks up sign marks whenever they change.
  const page = useMemo(
    () => ({ imagePath: photo.path, width: photo.width, height: photo.height, words: [...words] }),
    [photo, words],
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
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.videoBackdrop }]}>
      <ScrollView
        style={StyleSheet.absoluteFill}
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
            lang={script === 'devanagari' ? 'hi' : 'en'}
            width={width}
            label={t('scanner.photoHint')}
            testID="scanner-photo"
            onWord={onWord}
            onSign={onSign}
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

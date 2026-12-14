/**
 * A book as a card: a preview of its first page over the title and page count. The preview is rendered
 * once by the books module (small, cached on disk) and shown as soon as it is ready; until then, and if
 * the page cannot be drawn, the card shows a book icon.
 */
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import type { Book } from '@/data/repositories/booksRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { booksNative } from '@/features/books/booksNative';
import { bookCardLabel } from '@/features/books/bookLabel';
import { useTranslation } from '@/i18n';

/** Pixels wide for a preview: sharp enough for a card, small enough to render and decode quickly. */
export const COVER_WIDTH = 360;

const covers = new Map<string, string>();

/** Drops the cached cover URI for a removed or re-downloaded book so the next render refreshes it. */
export function forgetCover(filePath: string): void {
  covers.delete(filePath);
}

/** The first page of a book as an image file, or null while it loads or if it cannot be drawn. */
export function useCover(filePath: string): string | null {
  const [uri, setUri] = useState<string | null>(covers.get(filePath) ?? null);
  useEffect(() => {
    const known = covers.get(filePath);
    if (known) {
      setUri(known);
      return undefined;
    }
    let alive = true;
    setUri(null);
    booksNative.renderPage(filePath, 0, COVER_WIDTH).then(
      page => {
        const next = `file://${page.imagePath}`;
        covers.set(filePath, next);
        if (alive) {
          setUri(next);
        }
      },
      () => {
        // The icon stays: a book whose first page cannot be drawn is still readable or removable.
      },
    );
    return () => {
      alive = false;
    };
  }, [filePath]);
  return uri;
}

export interface BookCardProps {
  book: Book;
  confirming: boolean;
  onOpen: () => void;
  onAskRemove: () => void;
  onConfirmRemove: () => void;
  onCancelRemove: () => void;
}

export function BookCard({ book, confirming, onOpen, onAskRemove, onConfirmRemove, onCancelRemove }: BookCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const cover = useCover(book.filePath);
  const language = useSession(st => st.language);
  const label = bookCardLabel(book, language);
  // Page height over width, kept within a sane range so one odd book cannot stretch the grid.
  const ratio = Math.min(Math.max(book.pageRatio, 1), 1.6);

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Pressable
        testID={`book-${book.id}`}
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${t('books.pages', { count: book.pageCount })}`}
        onPress={onOpen}
        style={styles.main}>
        <View testID={`book-cover-${book.id}`} style={[styles.cover, { aspectRatio: 1 / ratio, backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          {cover ? (
            <Image testID={`book-cover-image-${book.id}`} source={{ uri: cover }} style={styles.image} contentFit="cover" accessibilityIgnoresInvertColors />
          ) : (
            <Icon name="books" size={40} color={colors.primary} />
          )}
        </View>
        <AppText variant="label" numberOfLines={2} style={styles.title}>
          {label}
        </AppText>
        <AppText variant="label" muted>
          {t('books.pages', { count: book.pageCount })}
        </AppText>
      </Pressable>
      {confirming ? (
        <View style={styles.confirm}>
          <AppText variant="label">{t('books.removeAsk')}</AppText>
          <View style={styles.confirmButtons}>
            <IconButton icon="check" accessibilityLabel={t('common.yes')} onPress={onConfirmRemove} />
            <IconButton icon="close" accessibilityLabel={t('common.no')} onPress={onCancelRemove} />
          </View>
        </View>
      ) : (
        <IconButton testID={`book-remove-${book.id}`} icon="trash" variant="ghost" accessibilityLabel={t('common.delete')} onPress={onAskRemove} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md, overflow: 'hidden', alignItems: 'center' },
  main: { alignSelf: 'stretch', gap: space(0.5), padding: space(1) },
  cover: { width: '100%', borderRadius: radius.sm, borderWidth: 1, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  title: { minHeight: 40 },
  confirm: { alignItems: 'center', gap: space(0.5), paddingBottom: space(1) },
  confirmButtons: { flexDirection: 'row', gap: space(1) },
});

/**
 * "Books" tab: add a PDF from the phone, see your books, open or remove one.
 * Books never leave the phone; there is no account and no network.
 */
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import type { Book } from '@/data/repositories/booksRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import {
  booksNative,
  BooksError,
  type BooksErrorCode,
} from '@/features/books/booksNative';
import { importBook } from '@/features/books/importBook';
import { importPercent } from '@/features/books/importProgress';
import { useTranslation } from '@/i18n';
import { newId } from '@/lib/id';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

type ErrorKey =
  | 'books.errorNotPdf'
  | 'books.errorPassword'
  | 'books.errorSpace'
  | 'books.errorImport';

function errorKeyFor(code: BooksErrorCode): ErrorKey {
  switch (code) {
    case 'notPdf':
      return 'books.errorNotPdf';
    case 'password':
      return 'books.errorPassword';
    case 'noSpace':
      return 'books.errorSpace';
    default:
      return 'books.errorImport';
  }
}

export function BooksPane({
  onOpenBook,
}: {
  onOpenBook: (book: Book) => void;
}) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const [importing, setImporting] = useState(false);
  const [percent, setPercent] = useState<number | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);

  // While a book is being copied, ask the native side how far it has got. Cheap and local.
  useEffect(() => {
    if (!importing) {
      setPercent(null);
      return;
    }
    const timer = setInterval(() => {
      const { copiedBytes, totalBytes } = booksNative.getImportProgress();
      setPercent(importPercent(copiedBytes, totalBytes));
    }, 300);
    return () => clearInterval(timer);
  }, [importing]);

  const { data: books = [], reload } = useLocalQuery(
    () => repos().books.list(profile.id),
    [profile.id],
  );

  const add = async () => {
    setError(null);
    setImporting(true);
    try {
      const book = await importBook(profile.id, {
        native: booksNative,
        repo: repos().books,
        newId,
        now: Date.now,
        onWarning: event => log.warn(event),
      });
      reload();
      onOpenBook(book);
    } catch (e) {
      if (e instanceof BooksError && e.code === 'cancelled') {
        return; // Dismissing the picker is not an error.
      }
      log.warn('books.import_failed', { error: errorField(e) });
      setError(errorKeyFor(e instanceof BooksError ? e.code : 'import'));
    } finally {
      setImporting(false);
    }
  };

  const remove = async (book: Book) => {
    setConfirming(null);
    try {
      const path = await repos().books.remove(profile.id, book.id);
      if (path) {
        await booksNative.deleteBook(path);
      }
      useToast.getState().show('check', t('books.removed'));
    } catch (e) {
      log.warn('books.remove_failed', { error: errorField(e) });
    }
    reload();
  };

  return (
    <View style={styles.root}>
      <IconButton
        testID="books-add"
        icon="plus"
        layout="row"
        variant="primary"
        size="lg"
        label={t('books.add')}
        accessibilityLabel={t('books.add')}
        disabled={importing}
        onPress={add}
      />

      {importing ? (
        <View style={styles.status} accessibilityLiveRegion="polite">
          <ActivityIndicator color={colors.primary} />
          <AppText style={styles.statusText}>
            {percent === null
              ? t('books.importing')
              : `${t('books.importing')} ${percent}%`}
          </AppText>
          {percent !== null ? (
            <IconButton
              testID="books-cancel"
              icon="close"
              variant="ghost"
              accessibilityLabel={t('common.cancel')}
              onPress={() => booksNative.cancelImport()}
            />
          ) : null}
        </View>
      ) : null}
      {error ? (
        <AppText
          testID="books-error"
          accessibilityLiveRegion="polite"
          style={{ color: colors.text }}
        >
          {t(error)}
        </AppText>
      ) : null}

      {books.length === 0 && !importing ? (
        <View style={styles.empty}>
          <Icon name="books" size={72} color={colors.textMuted} />
          <AppText muted center>
            {t('books.empty')}
          </AppText>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {books.map(book => (
            <View
              key={book.id}
              style={[
                styles.row,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Pressable
                testID={`book-${book.id}`}
                accessibilityRole="button"
                accessibilityLabel={book.fileName}
                onPress={() => onOpenBook(book)}
                style={styles.rowMain}
              >
                <Icon name="books" size={32} color={colors.primary} />
                <AppText
                  variant="body"
                  style={styles.rowTitle}
                  numberOfLines={2}
                >
                  {book.fileName}
                </AppText>
              </Pressable>
              {confirming === book.id ? (
                <View style={styles.confirm}>
                  <AppText variant="label">{t('books.removeAsk')}</AppText>
                  <IconButton
                    icon="check"
                    accessibilityLabel={t('common.yes')}
                    onPress={() => remove(book)}
                  />
                  <IconButton
                    icon="close"
                    accessibilityLabel={t('common.no')}
                    onPress={() => setConfirming(null)}
                  />
                </View>
              ) : (
                <IconButton
                  icon="trash"
                  variant="ghost"
                  accessibilityLabel={t('common.delete')}
                  onPress={() => setConfirming(book.id)}
                />
              )}
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: space(2), paddingTop: space(1) },
  statusText: { flex: 1 },
  status: { flexDirection: 'row', alignItems: 'center', gap: space(1.5) },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(2),
  },
  list: { gap: space(1.5), paddingBottom: space(2) },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingRight: space(1),
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1.5),
    padding: space(2),
    minHeight: 72,
  },
  rowTitle: { flex: 1 },
  confirm: { alignItems: 'center', gap: space(0.5) },
});

/**
 * "Books" tab: add a PDF from the phone or download NCERT books, see your books, open or remove one.
 * Pages saved from the scanner are listed above the books ("My scans").
 * Learner-imported PDFs never leave the phone; only catalogued NCERT downloads touch Drive.
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import type { Book } from '@/data/repositories/booksRepo';
import type { SavedScanSummary } from '@/data/repositories/savedScansRepo';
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
import { installBundledBooks } from '@/features/books/bundledBooks';
import { importBook } from '@/features/books/importBook';
import { importPercent } from '@/features/books/importProgress';
import { StudyChoiceForm } from '@/features/library/StudyChoiceForm';
import { useStudyActive } from '@/features/studyTime/useStudyActive';
import { BookCard, forgetCover } from '@/features/books/BookCard';
import { groupByFolder, OPEN_ALL_UP_TO } from '@/features/books/folders';
import { NcertDownloadCard, useAskNcertDownload } from '@/features/books/NcertDownloadCard';
import { useNcertDownload } from '@/features/books/ncertStore';
import { BookChooser } from '@/features/books/BookChooser';
import { chapterProgress } from '@/features/concepts/progress';
import { MyScans } from '@/features/scans/MyScans';
import { useTranslation } from '@/i18n';
import { chapterForBook, type Chapter } from '@/lineart/lessons';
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
  onLearnBook,
  onOpenScan,
}: {
  /** Opens the PDF reader (also straight after a book is added). */
  onOpenBook: (book: Book) => void;
  /** Opens the picture lessons of a book's chapter. */
  onLearnBook?: (chapter: Chapter) => void;
  /** Opens a page saved from the scanner. My scans is shown only with it. */
  onOpenScan?: (scan: SavedScanSummary) => void;
}) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  // The system file picker leaves the app, so study time has no "Add book".
  const studying = useStudyActive();
  const [importing, setImporting] = useState(false);
  const [percent, setPercent] = useState<number | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  // Which class and medium the learner reads in: asked here first, then the NCERT books can be downloaded.
  const [klass, setKlass] = useState<number | null>(() => settings.getStudyClass());
  const [medium, setMedium] = useState<'hi' | 'en' | null>(() => settings.getStudyMedium());
  const [changing, setChanging] = useState(false);
  // The class and medium card can be folded away to leave room for the books.
  const [studyOpen, setStudyOpen] = useState(true);
  const askNcert = useAskNcertDownload();
  // Folders the learner opened or closed; until then they are all open for a few books and closed for many.
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});
  // Tapping a book asks what to do with it: show the PDF, or learn with pictures.
  const [choosing, setChoosing] = useState<Book | null>(null);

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

  // Refresh My Books automatically as NCERT downloads finish books or complete a run.
  const ncertDone = useNcertDownload(s => s.progress?.done);
  const ncertLast = useNcertDownload(s => s.last);
  const skipFirstNcertSync = useRef(true);
  useEffect(() => {
    if (skipFirstNcertSync.current) {
      skipFirstNcertSync.current = false;
      return;
    }
    reload();
  }, [ncertDone, ncertLast, reload]);

  // The books that ship with the app are added once per learner, the first time Books opens.
  const [preparing, setPreparing] = useState(false);
  useEffect(() => {
    let alive = true;
    setPreparing(true);
    installBundledBooks(profile.id, {
      native: booksNative,
      repo: repos().books,
      done: { get: settings.getBundledBooks, set: settings.setBundledBooks },
      newId,
      now: Date.now,
    })
      .then(added => {
        if (alive && added > 0) {
          reload();
        }
      })
      .catch(e => log.warn('books.bundled_failed', { error: errorField(e) }))
      .finally(() => alive && setPreparing(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.id]);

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
      // A bundled or downloaded textbook file is shared by every profile: keep it while another uses it.
      if (path && (await repos().books.countByPath(path)) === 0) {
        await booksNative.deleteBook(path);
        forgetCover(path);
      }
      useToast.getState().show('check', t('books.removed'));
    } catch (e) {
      log.warn('books.remove_failed', { error: errorField(e) });
    }
    reload();
  };

  const saveStudy = (nextClass: number, nextMedium: 'hi' | 'en') => {
    settings.setStudyClass(nextClass);
    settings.setStudyMedium(nextMedium);
    setKlass(nextClass);
    setMedium(nextMedium);
    setChanging(false);
    // "Do you want to download your class NCERT books?" once for each class and medium.
    if (!settings.getNcertAsked(nextClass, nextMedium) && askNcert(nextClass, nextMedium)) {
      settings.setNcertAsked(nextClass, nextMedium);
    }
  };

  const folders = groupByFolder(books);
  const isOpen = (folder: string) => openFolders[folder] ?? books.length <= OPEN_ALL_UP_TO;

  return (
    <View style={styles.root}>
      {klass === null || medium === null || changing ? (
        <StudyChoiceForm klass={klass} medium={medium} onSave={saveStudy} />
      ) : (
        <View style={styles.study}>
          <View style={styles.studyRow}>
            <Pressable
              testID="books-study-toggle"
              accessibilityRole="button"
              accessibilityLabel={t('library.myBooks', { n: klass, medium: t(`library.medium.${medium}`) })}
              accessibilityState={{ expanded: studyOpen }}
              onPress={() => setStudyOpen(!studyOpen)}
              style={styles.studyToggle}>
              <AppText testID="books-study" variant="title" style={styles.statusText} accessibilityRole="header">
                {t('library.myBooks', { n: klass, medium: t(`library.medium.${medium}`) })}
              </AppText>
              <Icon name={studyOpen ? 'minus' : 'plus'} size={28} color={colors.text} />
            </Pressable>
            {studyOpen ? (
              <IconButton
                testID="books-study-change"
                icon="settings"
                variant="ghost"
                accessibilityLabel={t('library.changeClass')}
                onPress={() => setChanging(true)}
              />
            ) : null}
          </View>
          {studyOpen ? <NcertDownloadCard klass={klass} medium={medium} /> : null}
        </View>
      )}
      {studying ? null : (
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
      )}

      {preparing && !importing ? (
        <View style={styles.status} accessibilityLiveRegion="polite">
          <ActivityIndicator color={colors.primary} />
          <AppText style={styles.statusText}>{t('books.addingBundled')}</AppText>
        </View>
      ) : null}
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

      <ScrollView contentContainerStyle={[styles.folders, styles.grow]}>
        {onOpenScan ? <MyScans onOpenScan={onOpenScan} /> : null}
        {books.length === 0 && !importing && !preparing ? (
          <View style={styles.empty}>
            <Icon name="books" size={72} color={colors.textMuted} />
            {studying ? null : (
              <AppText muted center>
                {t('books.empty')}
              </AppText>
            )}
          </View>
        ) : (
          folders.map(({ folder, books: inFolder }) => {
            const open = isOpen(folder);
            const label = folder === '' ? t('books.loose') : folder;
            return (
              <View key={folder || 'loose'} style={styles.folder}>
                <Pressable
                  testID={`folder-${folder || 'loose'}`}
                  accessibilityRole="button"
                  accessibilityLabel={`${label}, ${t('books.bookCount', { count: inFolder.length })}`}
                  accessibilityState={{ expanded: open }}
                  onPress={() => setOpenFolders({ ...openFolders, [folder]: !open })}
                  style={[styles.folderHeader, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
                  <Icon name="books" size={28} color={colors.primary} />
                  <AppText variant="body" style={styles.statusText} numberOfLines={1}>
                    {label} · {inFolder.length}
                  </AppText>
                  <Icon name={open ? 'minus' : 'plus'} size={28} color={colors.text} />
                </Pressable>
                {open ? (
                  <View style={styles.grid}>
                    {inFolder.map(book => (
                      <BookCard
                        key={book.id}
                        book={book}
                        confirming={confirming === book.id}
                        onOpen={() => setChoosing(book)}
                        onAskRemove={() => setConfirming(book.id)}
                        onConfirmRemove={() => remove(book)}
                        onCancelRemove={() => setConfirming(null)}
                      />
                    ))}
                  </View>
                ) : null}
              </View>
            );
          })
        )}
      </ScrollView>
      {choosing ? (
        <BookChooser
          book={choosing}
          chapter={onLearnBook ? chapterForBook(choosing) : undefined}
          done={(() => {
            const chapter = chapterForBook(choosing);
            return chapter ? chapterProgress(chapter, settings.getLessonsDone(profile.id)).done : 0;
          })()}
          onClose={() => setChoosing(null)}
          onPdf={() => {
            setChoosing(null);
            onOpenBook(choosing);
          }}
          onLearn={() => {
            const chapter = chapterForBook(choosing);
            setChoosing(null);
            if (chapter && onLearnBook) {
              onLearnBook(chapter);
            }
          }}
        />
      ) : null}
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
  study: { gap: space(1) },
  studyRow: { flexDirection: 'row', alignItems: 'center' },
  studyToggle: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space(1), minHeight: 48 },
  folders: { gap: space(2), paddingBottom: space(2) },
  grow: { flexGrow: 1 },
  folder: { gap: space(1) },
  folderHeader: { flexDirection: 'row', alignItems: 'center', gap: space(1), minHeight: 56, paddingHorizontal: space(1.5), borderRadius: radius.md, borderWidth: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: space(1.5) },
});

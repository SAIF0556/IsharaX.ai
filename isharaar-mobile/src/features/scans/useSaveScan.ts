/** The scanner's "save this page" for the current learner, with a toast either way. */
import { useCallback } from 'react';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { useToast } from '@/design/components/Toast';
import { booksNative, BooksError } from '@/features/books/booksNative';
import { saveScan, type ScanToSave } from '@/features/scans/saveScan';
import { useTranslation } from '@/i18n';
import { newId } from '@/lib/id';
import { errorField, log } from '@/lib/logger';

export function useSaveScan(): (scan: ScanToSave) => Promise<string | null> {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  return useCallback(
    async (scan: ScanToSave) => {
      try {
        const id = await saveScan(profile.id, scan, {
          repo: repos().savedScans,
          keepImage: booksNative.keepScanImage,
          deleteImage: booksNative.deleteScanImage,
          newId,
          now: Date.now,
        });
        useToast.getState().show('check', t('scans.savedToast'));
        return id;
      } catch (error) {
        log.error('scans.save_failed', { error: errorField(error) });
        const full = error instanceof BooksError && error.code === 'noSpace';
        useToast.getState().show('close', full ? t('books.errorSpace') : t('scans.saveFailed'), 'tryAgain');
        return null;
      }
    },
    [profile.id, t],
  );
}

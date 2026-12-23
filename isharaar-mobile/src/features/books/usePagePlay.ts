/**
 * "Play the words on this page": the printed words that have a sign in the starter pack, played
 * as a short Sign Back game. Shared by the book reader and the scanner (a held picture or a
 * photo). When too few words have signs the learner is told so and nothing opens.
 */
import { useCallback, useRef } from 'react';
import type { PageWord } from '@/data/repositories/booksRepo';
import { useToast } from '@/design/components/Toast';
import { pageWordIds, QUEST_MIN_WORDS } from '@/features/books/pageGame';
import { resolveScannedWord } from '@/features/scanner/resolveWord';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

export function usePagePlay(onPlay: ((wordIds: string[]) => void) | undefined) {
  const { t } = useTranslation();
  // One game at a time: a second tap while the words are being looked up does nothing.
  const busy = useRef(false);
  return useCallback(
    async (words: readonly PageWord[]) => {
      if (!onPlay || busy.current) {
        return;
      }
      busy.current = true;
      try {
        const ids = await pageWordIds(words, resolveScannedWord);
        if (ids.length < QUEST_MIN_WORDS) {
          useToast.getState().show('question', t('books.questTooFew'), 'tapConfirm');
          return;
        }
        onPlay(ids);
      } catch (error) {
        log.error('books.quest_failed', { error: errorField(error) });
      } finally {
        busy.current = false;
      }
    },
    [onPlay, t],
  );
}

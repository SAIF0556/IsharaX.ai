/**
 * Find a word by typing, at the top of Browse (UX audit W-8).
 *
 * Runs the same lookup as the scanner's "type the word" (W-4): `resolveScannedWord` for the
 * starter pack and `resolveLibrarySign` for the Signs Library, so "plants" or "पौधे" find the
 * same thing a scanned word would. Partial matches are added after them, so results appear
 * while the word is still being typed. Local databases only: nothing is sent anywhere.
 */
import { repos } from '@/data/repositories';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { resolveLibrarySign } from '@/features/library/librarySigns';
import { resolveScannedWord } from '@/features/scanner/resolveWord';
import { errorField, log } from '@/lib/logger';

/** Enough Signs Library rows to scan by eye; the library screen has the full, paged search. */
export const SIGN_RESULT_LIMIT = 30;

export interface BrowseSearchResult {
  /** The text these results are for, so an older list is never shown as "no match". */
  query: string;
  /** Starter-pack words: the resolved word first, then partial matches. */
  words: Word[];
  /** Signs Library matches: the resolved sign first, then title or meaning matches. */
  signs: LibraryVideo[];
}

function fold(text: string): string {
  return text.normalize('NFC').toLowerCase().trim();
}

function uniqueBy<T>(items: readonly T[], key: (item: T) => string | number): T[] {
  const seen = new Set<string | number>();
  return items.filter(item => {
    const k = key(item);
    if (seen.has(k)) {
      return false;
    }
    seen.add(k);
    return true;
  });
}

/** Words whose English or Hindi lemma starts with `text`, then those that contain it. */
export function partialWordMatches(text: string, words: readonly Word[]): Word[] {
  const query = fold(text);
  if (query.length === 0) {
    return [];
  }
  const ranked = words.flatMap(word => {
    const forms = [word.lemmaEn, word.lemmaHi].flatMap(form => (form ? [fold(form)] : []));
    const rank = forms.some(f => f.startsWith(query)) ? 0 : forms.some(f => f.includes(query)) ? 1 : -1;
    return rank < 0 ? [] : [{ word, rank }];
  });
  return ranked
    .sort((a, b) => a.rank - b.rank || a.word.lemmaEn.localeCompare(b.word.lemmaEn))
    .map(r => r.word);
}

function warnAndReturn<T>(event: string, fallback: T): (error: unknown) => T {
  return error => {
    log.warn(event, { error: errorField(error) });
    return fallback;
  };
}

export async function searchBrowse(text: string): Promise<BrowseSearchResult> {
  const query = text.trim();
  if (query.length === 0) {
    return { query, words: [], signs: [] };
  }
  const library = repos().library;
  // Each part fails on its own, so a broken library.db still leaves the starter words.
  const [all, target, direct, partialSigns] = await Promise.all([
    repos().words.listAll().catch(warnAndReturn<Word[]>('browse.search_words_failed', [])),
    resolveScannedWord(query).catch(warnAndReturn('browse.search_resolve_failed', null)),
    resolveLibrarySign(query).catch(warnAndReturn('browse.search_sign_failed', null)),
    library
      ? library.search(query, 0, SIGN_RESULT_LIMIT).catch(warnAndReturn<LibraryVideo[]>('browse.search_library_failed', []))
      : Promise.resolve<LibraryVideo[]>([]),
  ]);
  const resolved =
    target?.kind === 'word'
      ? (all.find(w => w.id === target.wordId) ??
        (await repos().words.get(target.wordId).catch(warnAndReturn('browse.search_word_failed', null))))
      : null;
  return {
    query,
    words: uniqueBy([...(resolved ? [resolved] : []), ...partialWordMatches(query, all)], w => w.id),
    signs: uniqueBy([...(direct?.videos ?? []), ...partialSigns], v => v.id).slice(0, SIGN_RESULT_LIMIT),
  };
}

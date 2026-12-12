/**
 * Finds the library signs for a printed word, for the camera scanner and the "watch the sign"
 * option next to fingerspelling: a word the pack has no sign for may still have one in the
 * Signs Library (directly, via lemmatisation, or for Hindi via its English meaning).
 */
import { repos } from '@/data/repositories';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { englishFor } from '@/features/books/hindiEnglish';
import { hindiForms, normaliseKey } from '@/features/books/signHighlights';
import { IRREGULAR_EN } from '@/lib/lemmatiser/englishIrregular';
import { hasDevanagari } from '@/lib/lemmatiser/script';
import { tokenForms } from '@/lib/lemmatiser/tokenForms';

export interface LibrarySignMatch {
  videos: LibraryVideo[];
  /** Set when a Hindi word matched an English library sign via its English meaning. */
  viaEnglish?: string;
}

/** Title keys a printed word could be known by: the word, and its lemma/inflected forms. */
export function signKeysFor(text: string): string[] {
  const key = normaliseKey(text);
  if (key.length === 0) {
    return [];
  }
  if (hasDevanagari(key)) {
    return hindiForms(key);
  }
  const irregular = IRREGULAR_EN[key];
  const forms = tokenForms(key);
  return irregular ? [forms[0] as string, irregular, ...forms.slice(1)] : forms;
}

/**
 * Resolves `text` against `library.db`: direct/inflected title first, then for Devanagari
 * words the English meaning (`hindiEnglish` overrides or `lib_hi_en`) -> English library title.
 */
export async function resolveLibrarySign(text: string): Promise<LibrarySignMatch | null> {
  const library = repos().library;
  const keys = signKeysFor(text);
  if (!library || keys.length === 0) {
    return null;
  }
  const found = await library.byLowerTitles(keys);
  for (const key of keys) {
    const videos = found.get(key);
    if (videos && videos.length > 0) {
      return { videos };
    }
  }
  if (!hasDevanagari(keys[0] as string)) {
    return null;
  }
  const imported = await library.hindiMeanings(keys);
  const english = englishFor(keys) ?? keys.map(k => imported.get(k)).find(e => e !== undefined);
  if (!english) {
    return null;
  }
  const translated = await library.byLowerTitles([english]);
  const videos = translated.get(english);
  return videos && videos.length > 0 ? { videos, viaEnglish: english } : null;
}

/** Signs for `text` (all alternates of the first title that matches), or [] when there is none. */
export async function findLibrarySigns(text: string): Promise<LibraryVideo[]> {
  return (await resolveLibrarySign(text))?.videos ?? [];
}

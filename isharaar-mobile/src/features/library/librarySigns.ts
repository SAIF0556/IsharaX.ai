/**
 * Finds the library signs for a printed word, for the "watch the sign" option next to
 * fingerspelling: a word the pack has no sign for may still have one in the Signs Library.
 */
import { repos } from '@/data/repositories';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { normaliseKey } from '@/features/books/signHighlights';
import { tokenForms } from '@/lib/lemmatiser/tokenForms';

const HAS_DEVANAGARI = /[ऀ-ॿ]/;

/** Title keys a printed word could be known by: the word, and its singular/plural forms. */
export function signKeysFor(text: string): string[] {
  const key = normaliseKey(text);
  if (key.length === 0) {
    return [];
  }
  return HAS_DEVANAGARI.test(key) ? [key] : tokenForms(key);
}

/** Signs for `text` (all alternates of the first title that matches), or [] when there is none. */
export async function findLibrarySigns(text: string): Promise<LibraryVideo[]> {
  const library = repos().library;
  const keys = signKeysFor(text);
  if (!library || keys.length === 0) {
    return [];
  }
  const found = await library.byLowerTitles(keys);
  for (const key of keys) {
    const videos = found.get(key);
    if (videos) {
      return videos;
    }
  }
  return [];
}

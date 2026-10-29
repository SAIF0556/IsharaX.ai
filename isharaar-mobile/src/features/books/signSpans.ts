/** Glue between a page's OCR words and the library index: which runs of words have signs. */
import { repos } from '@/data/repositories';
import type { PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { englishFor } from '@/features/books/hindiEnglish';
import { candidateKeys, findHighlights, hindiForms, normaliseKey, worthHighlighting } from '@/features/books/signHighlights';
import { hasDevanagari } from '@/lib/lemmatiser/script';
import { DEFAULT_ENGLISH_STOPWORDS, DEFAULT_HINDI_STOPWORDS } from '@/lib/lemmatiser/hindiRules';

export interface SignSpan {
  start: number;
  end: number;
  videos: LibraryVideo[];
  /** Set when the sign is the English word's: a Hindi word with no sign of its own. */
  viaEnglish?: string;
}

const STOP = new Set<string>([...DEFAULT_ENGLISH_STOPWORDS, ...DEFAULT_HINDI_STOPWORDS.map(w => w.normalize('NFC'))]);

const MAX_PHRASE = 3;

/**
 * Hindi runs with no sign of their own, longest first: a 2–3 word phrase is looked up as printed,
 * a single word by its own spelling and then its dictionary forms. Words inside `spans` are taken.
 */
function pendingRuns(tokens: readonly string[], spans: readonly SignSpan[]): Array<{ start: number; end: number; keys: string[] }> {
  const covered = (i: number) => spans.some(s => i >= s.start && i <= s.end);
  const usable = (i: number) => (tokens[i] ?? '').length > 0 && hasDevanagari(tokens[i] as string) && !covered(i);
  const out: Array<{ start: number; end: number; keys: string[] }> = [];
  for (let i = 0; i < tokens.length; i += 1) {
    for (let n = MAX_PHRASE; n >= 1; n -= 1) {
      const run = tokens.slice(i, i + n);
      if (run.length < n || !run.every((_, k) => usable(i + k))) {
        continue;
      }
      if (n === 1) {
        const token = run[0] as string;
        if (token.length >= 2 && !STOP.has(token)) {
          out.push({ start: i, end: i, keys: hindiForms(token) });
        }
      } else {
        out.push({ start: i, end: i + n - 1, keys: [run.join(' ')] });
      }
    }
  }
  return out;
}

/**
 * The words (and short phrases) on a page that have a sign in the library, with those signs.
 * Hindi words try, in order: their own title, their dictionary form, then their English meaning.
 */
export async function signSpans(words: readonly PageWord[], _hindi: boolean): Promise<SignSpan[]> {
  const library = repos().library;
  if (!library || words.length === 0) {
    return [];
  }
  const tokens = words.map(w => normaliseKey(w.text));
  const titles = await library.byLowerTitles(candidateKeys(tokens, STOP));
  // Everyday words are left unmarked unless a textbook uses their sign.
  const known = new Set([...titles].filter(([key, videos]) => worthHighlighting(key, videos.some(v => v.inBooks))).map(([key]) => key));
  const direct: SignSpan[] = findHighlights(tokens, known, STOP).flatMap(h => {
    const videos = titles.get(h.key);
    return videos ? [{ start: h.start, end: h.end, videos }] : [];
  });

  const runs = pendingRuns(tokens, direct);
  if (runs.length === 0) {
    return direct;
  }
  // A curated meaning wins; otherwise the library's imported one, for the run's own spelling
  // first and then its dictionary forms.
  const imported = await library.hindiMeanings([...new Set(runs.flatMap(r => r.keys))]);
  const meanings = runs.flatMap(r => {
    const english = (r.start === r.end ? englishFor(r.keys) : null) ?? r.keys.map(k => imported.get(k)).find(e => e !== undefined);
    return english ? [{ start: r.start, end: r.end, english }] : [];
  });
  if (meanings.length === 0) {
    return direct;
  }
  const signs = await library.byLowerTitles([...new Set(meanings.map(m => m.english))]);
  // Longest run first, left to right, never overlapping.
  const candidates = meanings
    .filter(m => {
      const videos = signs.get(m.english);
      return videos !== undefined && worthHighlighting(m.english, videos.some(v => v.inBooks));
    })
    .sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const translated: SignSpan[] = [];
  let next = 0;
  for (const m of candidates) {
    if (m.start >= next) {
      translated.push({ start: m.start, end: m.end, videos: signs.get(m.english) as LibraryVideo[], viaEnglish: m.english });
      next = m.end + 1;
    }
  }
  return [...direct, ...translated].sort((a, b) => a.start - b.start);
}

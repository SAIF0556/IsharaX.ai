/**
 * Step 1 of `topics:enrich-hi-en`: the Hindi words in Hindi-medium NCERT chapters that no sign reaches yet.
 *
 * A word is "reached" when it, or a plain inflection of it (`hindiForms`), is a whole Hindi sign title, a
 * Hindi side of `lib_hi_en`, or a Hindi side of a generated TSV line (data/hi-en-generated). Tokens are
 * cleaned the way the topics build cleans them (`src/topics/hindi.ts`: NFC, detached signs rejoined, sign
 * order fixed, one verified repair). The build then DROPS words it cannot verify against the known words;
 * here those are exactly the words we are looking for, so an unverified token is kept as printed (with its
 * signs put in order). The model is told to answer "no meaning" for extraction garbage.
 *
 * Only single words, counts and chapter ids leave this module: textbook text is copyrighted and no
 * sentence is ever copied into an output.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { englishTitles, parseGenerated } from '../../lemma/hi-en.ts';
import { loadManifest, textPath } from '../../topics/books.ts';
import { numberChapters, type ChapterFile, type ChapterRef } from '../../topics/chapters.ts';
import {
  canonicalMarks,
  cleanHindi,
  hindiForms,
  rejoinDetached,
  repairWord,
  type Lexicon,
} from '../../topics/hindi.ts';
import { subjectForFolder } from '../../topics/taxonomy.ts';
import { HINDI_STOP, hindiLexicon, readHiEn, type HiEnRow } from '../../topics/textbooks.ts';

/** "1-10", "6,7", "6-8,10" → the class numbers. */
export function parseClasses(spec: string): Set<number> {
  const out = new Set<number>();
  for (const part of spec.split(',').map((p) => p.trim())) {
    const m = /^(\d{1,2})(?:-(\d{1,2}))?$/.exec(part);
    const from = Number(m?.[1]);
    const to = m?.[2] === undefined ? from : Number(m[2]);
    if (!m || from < 1 || to < from)
      throw new Error(`--classes must look like 1-10 or 6,7,9 (got "${spec}")`);
    for (let k = from; k <= to; k++) out.add(k);
  }
  return out;
}

/** Hindi sign titles (headwords) of a library.db, opened read-only. */
export function hindiSignTitles(libraryDb: string): string[] {
  const db = new Database(libraryDb, { readonly: true });
  try {
    return db
      .prepare<[], { title: string }>("select title from lib_videos where lang = 'hi'")
      .all()
      .map((r) => r.title);
  } finally {
    db.close();
  }
}

export interface Known {
  /** English sign titles, lower case: the only English a candidate may use. */
  titles: Set<string>;
  /** Whole Hindi spellings a sign already reaches. */
  hindi: Set<string>;
  /** The topics build's lexicon (words of every known title or meaning), used only to repair damaged spellings. */
  lexicon: Lexicon;
  sources: { hindiTitles: number; hiEn: number; generated: number };
}

/** Everything a Hindi word can already be reached through. Reads library.db and the TSVs; writes nothing. */
export async function loadKnown(libraryDb: string, generatedDir?: string): Promise<Known> {
  const titles = englishTitles(libraryDb);
  const hindiTitles = hindiSignTitles(libraryDb);
  const hiEn = readHiEn(libraryDb);
  const generated: HiEnRow[] = [];
  if (generatedDir) {
    let names: string[];
    try {
      names = (await readdir(generatedDir)).filter((f) => f.endsWith('.tsv')).sort();
    } catch {
      throw new Error(`--generated folder not found: ${generatedDir}`);
    }
    for (const name of names) {
      // Same reading as lemma:hi-en: a line whose English is not a sign title reaches no sign.
      for (const p of parseGenerated(await readFile(path.join(generatedDir, name), 'utf8'), titles))
        generated.push({ hindi: p.hindi, english: p.english, rank: 3 });
    }
  }
  const hindi = new Set<string>();
  for (const h of [...hindiTitles, ...hiEn.map((r) => r.hindi), ...generated.map((r) => r.hindi)])
    hindi.add(h.normalize('NFC').trim());
  const { lexicon } = hindiLexicon(hindiTitles, [...hiEn, ...generated]);
  return {
    titles,
    hindi,
    lexicon,
    sources: { hindiTitles: hindiTitles.length, hiEn: hiEn.length, generated: generated.length },
  };
}

export const isKnown = (word: string, known: ReadonlySet<string>): boolean =>
  hindiForms(word).some((f) => known.has(f));

/**
 * Devanagari letters and signs (U+0900-0963, U+0971-097F). Danda (U+0964-0965), digits (U+0966-096F) and the
 * abbreviation sign (U+0970) split words: pdftotext glues the danda on ("है।").
 */
const WORD = /[\u0900-\u0963\u0971-\u097f]+/gu;
/** A word starts with a letter (independent vowel or consonant), never a stray sign. */
const STARTS_WITH_LETTER = /^[\u0904-\u0939\u0958-\u0961\u0972-\u097f]/u;

/**
 * Two doublings some NCERT fonts leave in the extracted text, which never occur in correct Hindi: a doubled
 * virama with the next consonant doubled ("क््यया" for "क्या", "कश््ममीर" for "कश्मीर"), and a repeated
 * anusvara, chandrabindu, visarga or nukta ("मेंं", "जुड़़ी"). Undone before anything else, so damaged copies of
 * stop words and known words are not proposed as new words. (The topics build does not undo them yet; it drops
 * such words as unverifiable.) A single virama before a doubled consonant is real Hindi ("अध्ययन") and is kept.
 */
export function undoDoubling(token: string): string {
  return token
    .replace(/\u094d\u094d([\u0915-\u0939\u0958-\u095f])\1?/gu, '\u094d$1')
    .replace(/([\u0900-\u0903\u093c])\1+/gu, '$1');
}

/** A chapter's words, cleaned and repaired as the topics build does; unverifiable words kept as printed. */
export function hindiTokens(raw: string, lexicon: Lexicon, memo = new Map<string, string>()): string[] {
  const out: string[] = [];
  for (const m of rejoinDetached(cleanHindi(raw)).matchAll(WORD)) {
    const token = m[0];
    if (token.length < 2) continue;
    let word = memo.get(token);
    if (word === undefined) {
      const undone = undoDoubling(token);
      word = repairWord(undone, lexicon) ?? canonicalMarks(undone);
      memo.set(token, word);
    }
    if (word.length >= 2 && STARTS_WITH_LETTER.test(word)) out.push(word);
  }
  return out;
}

export interface WordStat {
  word: string;
  count: number;
  /** Occurrences per chapter topic id (`class6.science.3`). */
  chapters: Map<string, number>;
  classes: Set<number>;
}

export interface Gathered {
  /** Hindi-medium chapters read. */
  chapters: number;
  /** Devanagari words of 2+ letters seen, after cleaning. */
  tokens: number;
  /** Of those, stop words and words a sign already reaches. */
  stopTokens: number;
  knownTokens: number;
  /** Every unreached word, most frequent first. */
  words: WordStat[];
}

export const byFrequency = (a: WordStat, b: WordStat): number =>
  b.count - a.count || (a.word < b.word ? -1 : a.word > b.word ? 1 : 0);

/** Walks `<root>/manifest.json` like `loadTextbooks`: finished Hindi chapters of the chosen classes only. */
export async function gatherWords(
  root: string,
  opts: { classes: ReadonlySet<number>; known: Pick<Known, 'hindi' | 'lexicon'> },
): Promise<Gathered> {
  const manifest = await loadManifest(path.join(root, 'manifest.json'));
  const entries = Object.values(manifest.entries);
  if (entries.length === 0)
    throw new Error(`no textbook manifest (or an empty one) at ${root}/manifest.json`);
  // Numbered over every file, both media, so topic ids match the topics build.
  const refs = numberChapters(
    entries.map((e): ChapterFile => ({
      klass: e.klass,
      medium: e.medium,
      subject: e.subject,
      book: e.book,
      file: e.file,
    })),
  );
  const refByFile = new Map<string, ChapterRef>();
  for (const r of refs) if (r.files.hi) refByFile.set(`${r.klass}/${r.subject.id}/${r.files.hi}`, r);

  const stats = new Map<string, WordStat>();
  const memo = new Map<string, string>();
  const result: Gathered = { chapters: 0, tokens: 0, stopTokens: 0, knownTokens: 0, words: [] };
  for (const e of entries) {
    if (e.status !== 'done' || e.medium !== 'hi' || !opts.classes.has(e.klass)) continue;
    const ref = refByFile.get(`${e.klass}/${subjectForFolder(e.subject).id}/${e.file}`);
    if (!ref) continue; // preface, glossary, appendix: not a chapter
    const raw = await readFile(textPath(root, e), 'utf8');
    result.chapters++;
    for (const word of hindiTokens(raw, opts.known.lexicon, memo)) {
      result.tokens++;
      if (HINDI_STOP.has(word)) {
        result.stopTokens++;
        continue;
      }
      if (isKnown(word, opts.known.hindi)) {
        result.knownTokens++;
        continue;
      }
      const s = stats.get(word) ?? {
        word,
        count: 0,
        chapters: new Map<string, number>(),
        classes: new Set(),
      };
      stats.set(word, s);
      s.count++;
      s.chapters.set(ref.topicId, (s.chapters.get(ref.topicId) ?? 0) + 1);
      s.classes.add(ref.klass);
    }
  }
  result.words = [...stats.values()].sort(byFrequency);
  return result;
}

/** Words seen at least `minCount` times, most frequent first, at most `limit` of them. */
export function selectWords(words: readonly WordStat[], minCount: number, limit?: number): WordStat[] {
  return words.filter((w) => w.count >= minCount).slice(0, limit ?? Infinity);
}

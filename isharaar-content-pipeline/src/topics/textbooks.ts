// NCERT textbook vocabulary (Classes 1-10, English and Hindi medium), so a video can be filed
// under the chapter that uses its word. Text is extracted from the PDFs into
// `.local/textbooks/class<N>/<en|hi>/<Subject>/<Book>/<file>.txt` by `books:extract`. It stays on
// this machine and is only read, never copied out: topic names, ids and video links are all that
// leave it.
//
// How a chapter finds its signs:
//  - English text: an English video whose headword (one word or a phrase) occurs in the chapter.
//  - Hindi text: the text is normalised (see hindi.ts) and only words verified against the
//    dictionary are used. A verified word finds (a) a Hindi video with that title, and (b) the
//    English video named by the Hindi->English meaning table (`lib_hi_en`).
// A chapter topic holds the matches from both media; the medium does not split topics.

import { readFile } from 'node:fs/promises';
import Database from 'better-sqlite3';
import path from 'node:path';
import { numberChapters, type ChapterFile, type ChapterRef } from './chapters.ts';
import { type Lexicon, hindiForms, normaliseHindi } from './hindi.ts';
import { subjectForFolder } from './taxonomy.ts';
import { tokenForms, type ParsedName } from './parse.ts';
import { loadManifest, textPath } from './books.ts';

/** How a video was tied to a chapter. Stored in the app database as `basis` (0 = curated list). */
export const BASIS = {
  curated: 0,
  englishText: 1,
  hindiTitle: 2,
  /** Hindi word -> English title from Wiktionary: first sense, or the English page's translation (rank 0-1). */
  hindiMeaningWiktionary: 3,
  /** Looser meanings: Wiktionary any-sense (rank 2) or a model-generated one (rank 3). Unreviewed; needs more evidence. */
  hindiMeaningGenerated: 4,
} as const;
export type Basis = (typeof BASIS)[keyof typeof BASIS];

export interface TextLink {
  topicId: string;
  klass: number;
  count: number;
  basis: Basis;
}

export interface HiEnRow {
  hindi: string;
  english: string;
  rank: number;
}

export interface Doc {
  ref: ChapterRef;
  medium: 'en' | 'hi';
  counts: Map<string, number>;
  /** Space-padded words in reading order, for phrase search. */
  text: string;
}

const STOP = new Set(
  'the and for with that this from have has had are was were been being not but you your they them their there then than when what which who whom how why all any can will would could should may might must shall about into over under out off per via also very just only more most some such other each every both either neither one two'.split(
    ' ',
  ),
);

/** Hindi function words: always common, never a topic word. */
export const HINDI_STOP = new Set(
  'का की के को में से पर और या कि है हैं था थे थी थीं हो हूँ हूं होता होती होते यह वह ये वे इस उस इन उन जो जब तब तो भी ही नहीं न कुछ सब कोई एक दो तीन लिए साथ बाद पहले अपने अपना अपनी हम तुम आप मैं मेरा मेरी तुम्हारा उसके उनके इसके हमारे ऊपर नीचे द्वारा वाले वाली वाला करना करते करती किया किए गया गए गई जाता जाती जाते कर सकते सकता सकती रहा रही रहे क्या क्यों कैसे कहाँ कब'.split(
    ' ',
  ),
);

export function englishWords(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/[^a-z0-9']+/g, ' ')
    .replace(/ ' | '/g, ' ')} `;
}

/** Key for matching an English title against `lib_hi_en.english`: lower case, words only. */
export const englishKey = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9']+/g, ' ')
    .trim();

function countWords(words: Iterable<string>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1);
  return counts;
}

/** Builds the Hindi word list the normaliser and the matcher trust. */
export function hindiLexicon(
  hindiTitles: Iterable<string>,
  hiEn: readonly HiEnRow[],
): { lexicon: Lexicon; known: Set<string> } {
  const known = new Set<string>();
  const add = (phrase: string) => {
    for (const w of phrase.normalize('NFC').split(/[\s\-/,]+/)) if (/^[ऀ-ॿ]{2,}$/.test(w)) known.add(w);
  };
  for (const t of hindiTitles) add(t);
  for (const r of hiEn) add(r.hindi);
  return { known, lexicon: { has: (w) => hindiForms(w).some((f) => known.has(f)) } };
}

export interface TextbookIndex {
  chapters: readonly ChapterRef[];
  docs: readonly Doc[];
  /** Matches for one video, at most `perClass` chapters per class. */
  find(parsed: ParsedName): TextLink[];
  quality: { hindiDocs: number; hindiSeen: number; hindiVerified: number };
}

export interface LoadOptions {
  /** Hindi sign titles (headwords). */
  hindiTitles: readonly string[];
  hiEn: readonly HiEnRow[];
  /** Whether a chapter takes part (its topic exists). */
  include?: (ref: ChapterRef) => boolean;
  /** English text of this class and subject is skipped (a curated list covers it). */
  skipEnglish?: (klass: number, subjectId: string) => boolean;
  /** Subjects whose chapters are chosen among their own chapters (best `perClass` each), not only in competition with the whole class. */
  ownRanking?: (klass: number, subjectId: string) => boolean;
  perClass?: number;
}

export async function loadTextbooks(root: string, options: LoadOptions): Promise<TextbookIndex> {
  const manifest = await loadManifest(path.join(root, 'manifest.json'));
  const entries = Object.values(manifest.entries);
  const chapterFiles: ChapterFile[] = entries.map((e) => ({
    klass: e.klass,
    medium: e.medium,
    subject: e.subject,
    book: e.book,
    file: e.file,
  }));
  const refs = numberChapters(chapterFiles);
  const refByFile = new Map<string, ChapterRef>();
  for (const r of refs)
    for (const m of ['en', 'hi'] as const)
      if (r.files[m]) refByFile.set(`${r.klass}/${m}/${r.subject.id}/${r.files[m]}`, r);

  const { lexicon } = hindiLexicon(options.hindiTitles, options.hiEn);
  const docs: Doc[] = [];
  let hindiSeen = 0;
  let hindiVerified = 0;
  let hindiDocs = 0;
  for (const e of entries) {
    if (e.status !== 'done') continue;
    const ref = refByFile.get(`${e.klass}/${e.medium}/${subjectForFolder(e.subject).id}/${e.file}`);
    if (!ref || (options.include && !options.include(ref))) continue;
    if (e.medium === 'en' && options.skipEnglish?.(ref.klass, ref.subject.id)) continue;
    const raw = await readFile(textPath(root, e), 'utf8');
    if (e.medium === 'en') {
      const text = englishWords(raw);
      docs.push({ ref, medium: 'en', counts: countWords(text.split(' ').filter(Boolean)), text });
    } else {
      const n = normaliseHindi(raw, lexicon);
      hindiDocs++;
      hindiSeen += n.seen;
      hindiVerified += n.verified;
      docs.push({ ref, medium: 'hi', counts: countWords(n.words), text: ` ${n.words.join(' ')} ` });
    }
  }

  // Document frequency per class and medium: a word in more than half the chapters says nothing.
  const df = new Map<string, number>();
  const total = new Map<string, number>();
  for (const d of docs) {
    const k = `${d.ref.klass}/${d.medium}`;
    total.set(k, (total.get(k) ?? 0) + 1);
    for (const w of d.counts.keys()) df.set(`${k}/${w}`, (df.get(`${k}/${w}`) ?? 0) + 1);
  }
  const common = (klass: number, medium: 'en' | 'hi', w: string) =>
    (df.get(`${klass}/${medium}/${w}`) ?? 0) > (total.get(`${klass}/${medium}`) ?? 0) / 2;

  // Postings: word -> docs, to avoid scanning every chapter for every video.
  const postings = new Map<string, Doc[]>();
  for (const d of docs)
    for (const w of d.counts.keys())
      (
        postings.get(`${d.medium}/${w}`) ?? postings.set(`${d.medium}/${w}`, []).get(`${d.medium}/${w}`)!
      ).push(d);

  const perClass = options.perClass ?? 3;
  const pick = (hits: TextLink[]): TextLink[] => {
    // One entry per chapter (sum of counts, best basis), then the best chapters per class.
    const byTopic = new Map<string, TextLink>();
    for (const h of hits) {
      const prev = byTopic.get(h.topicId);
      byTopic.set(
        h.topicId,
        prev ? { ...prev, count: prev.count + h.count, basis: Math.min(prev.basis, h.basis) as Basis } : h,
      );
    }
    const rank = (l: TextLink[]) =>
      l.sort((a, b) => b.count - a.count || a.topicId.localeCompare(b.topicId)).slice(0, perClass);
    const subjectOf = (h: TextLink) => h.topicId.split('.')[1] as string;
    const own = new Map<string, TextLink[]>();
    const perKlass = new Map<number, TextLink[]>();
    for (const h of byTopic.values()) {
      (perKlass.get(h.klass) ?? perKlass.set(h.klass, []).get(h.klass)!).push(h);
      if (options.ownRanking?.(h.klass, subjectOf(h))) {
        const k = `${h.klass}.${subjectOf(h)}`;
        (own.get(k) ?? own.set(k, []).get(k)!).push(h);
      }
    }
    const chosen = new Map<string, TextLink>();
    for (const l of [...perKlass.values(), ...own.values()])
      for (const h of rank(l)) chosen.set(h.topicId, h);
    return [...chosen.values()];
  };

  // Hindi text -> English videos, through the meaning table (computed once per chapter).
  const meanings = new Map<string, { english: string; rank: number }[]>();
  for (const r of options.hiEn) {
    const list = meanings.get(r.hindi) ?? meanings.set(r.hindi, []).get(r.hindi)!;
    list.push({ english: englishKey(r.english), rank: r.rank });
  }
  const viaHindi = new Map<string, TextLink[]>();
  const phraseMeanings = [...meanings.keys()].filter((k) => k.includes(' '));
  const phrasesByFirst = new Map<string, string[]>();
  for (const p of phraseMeanings) {
    const first = p.split(' ')[0] as string;
    (phrasesByFirst.get(first) ?? phrasesByFirst.set(first, []).get(first)!).push(p);
  }
  const addVia = (d: Doc, hindi: string, count: number) => {
    const list = meanings.get(hindi);
    if (!list) return;
    const best = Math.min(...list.map((m) => m.rank));
    const basis = best <= 1 ? BASIS.hindiMeaningWiktionary : BASIS.hindiMeaningGenerated;
    if (count < (basis === BASIS.hindiMeaningGenerated ? 3 : 2)) return;
    for (const m of list) {
      if (m.rank !== best) continue;
      (viaHindi.get(m.english) ?? viaHindi.set(m.english, []).get(m.english)!).push({
        topicId: d.ref.topicId,
        klass: d.ref.klass,
        count,
        basis,
      });
    }
  };
  for (const d of docs) {
    // A curated subject (Class 6) keeps its curated signs; Hindi words only add Hindi-titled signs there.
    if (d.medium !== 'hi' || options.skipEnglish?.(d.ref.klass, d.ref.subject.id)) continue;
    for (const [w, count] of d.counts) {
      if (HINDI_STOP.has(w) || common(d.ref.klass, 'hi', w)) continue;
      const form = hindiForms(w).find((f) => meanings.has(f));
      if (form) addVia(d, form, count);
      for (const phrase of phrasesByFirst.get(w) ?? []) {
        let n = 0;
        const needle = ` ${phrase} `;
        for (let at = d.text.indexOf(needle); at !== -1; at = d.text.indexOf(needle, at + needle.length - 1))
          n++;
        if (n > 0) addVia(d, phrase, n);
      }
    }
  }

  const findEnglish = (parsed: ParsedName): TextLink[] => {
    const content = parsed.tokens.filter((t) => t.length >= 3 && !STOP.has(t) && !/^\d+$/.test(t));
    if (content.length === 0) return [];
    const hits: TextLink[] = [];
    if (parsed.tokens.length === 1) {
      const forms = tokenForms(parsed.tokens[0] as string);
      const klasses = new Set<number>();
      for (const f of forms) for (const d of postings.get(`en/${f}`) ?? []) klasses.add(d.ref.klass);
      const skip = new Set(
        [...klasses].filter(
          (k) => forms.every((f) => common(k, 'en', f)) && forms.some((f) => common(k, 'en', f)),
        ),
      );
      const seen = new Set<Doc>();
      for (const f of forms) {
        for (const d of postings.get(`en/${f}`) ?? []) {
          if (skip.has(d.ref.klass) || seen.has(d)) continue;
          seen.add(d);
          const count = forms.reduce((n, g) => n + (d.counts.get(g) ?? 0), 0);
          if (count >= 2)
            hits.push({ topicId: d.ref.topicId, klass: d.ref.klass, count, basis: BASIS.englishText });
        }
      }
    } else {
      const last = parsed.tokens[parsed.tokens.length - 1] as string;
      const head = parsed.tokens.slice(0, -1).join(' ');
      const needles = tokenForms(last).map((f) => ` ${head} ${f} `);
      const first = parsed.tokens[0] as string;
      const candidates = new Set<Doc>();
      for (const d of postings.get(`en/${first}`) ?? []) candidates.add(d);
      for (const d of candidates) {
        let count = 0;
        for (const needle of needles) {
          for (
            let at = d.text.indexOf(needle);
            at !== -1;
            at = d.text.indexOf(needle, at + needle.length - 1)
          )
            count++;
        }
        if (count >= 1)
          hits.push({ topicId: d.ref.topicId, klass: d.ref.klass, count, basis: BASIS.englishText });
      }
    }
    return hits;
  };

  const findHindi = (parsed: ParsedName): TextLink[] => {
    const hits: TextLink[] = [];
    const words = parsed.tokens.filter(Boolean);
    if (words.length === 0) return hits;
    if (words.length === 1) {
      const w = words[0] as string;
      if (HINDI_STOP.has(w)) return hits;
      const forms = hindiForms(w);
      const seen = new Set<Doc>();
      for (const f of forms) {
        for (const d of postings.get(`hi/${f}`) ?? []) {
          if (seen.has(d) || common(d.ref.klass, 'hi', f)) continue;
          seen.add(d);
          const count = forms.reduce((n, g) => n + (d.counts.get(g) ?? 0), 0);
          if (count >= 2)
            hits.push({ topicId: d.ref.topicId, klass: d.ref.klass, count, basis: BASIS.hindiTitle });
        }
      }
    } else {
      const needle = ` ${words.join(' ')} `;
      for (const d of postings.get(`hi/${words[0]}`) ?? []) {
        let count = 0;
        for (let at = d.text.indexOf(needle); at !== -1; at = d.text.indexOf(needle, at + needle.length - 1))
          count++;
        if (count >= 1)
          hits.push({ topicId: d.ref.topicId, klass: d.ref.klass, count, basis: BASIS.hindiTitle });
      }
    }
    return hits;
  };

  return {
    chapters: refs,
    docs,
    quality: { hindiDocs, hindiSeen, hindiVerified },
    find(parsed) {
      if (parsed.lang === 'hi') return pick(findHindi(parsed));
      return pick([...findEnglish(parsed), ...(viaHindi.get(englishKey(parsed.title)) ?? [])]);
    },
  };
}

/** Reads `lib_hi_en` from a library.db; an empty list when the table is missing. */
export function readHiEn(libraryDb: string): HiEnRow[] {
  const db = new Database(libraryDb, { readonly: true });
  try {
    return db.prepare('SELECT hindi, english, rank FROM lib_hi_en').all() as HiEnRow[];
  } catch {
    return [];
  } finally {
    db.close();
  }
}

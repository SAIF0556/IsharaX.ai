/**
 * Vocabulary gap report (PRD section 9: "content gap report").
 *
 * Given the text of a book's chapters and a built pack, lists the content words the pack cannot
 * resolve, with how often they occur and in which chapters. The result is the to-do list for
 * dictionary work: the most frequent missing words first.
 */
import Database from 'better-sqlite3';
import { englishFallbackCandidates, normaliseToken } from '../pack-format/normalise.ts';
import { makeLemmaLookup } from './hit-rate.ts';
import { ENGLISH_STOPWORDS } from './stopwords.ts';

export interface GapDocument {
  name: string;
  text: string;
}

export interface DocumentCoverage {
  name: string;
  contentTokens: number;
  /** Share of content tokens the pack resolves, counting the app's suffix fallback. */
  coverage: number;
}

export interface MissingWord {
  word: string;
  count: number;
  documents: string[];
}

export interface GapReport {
  contentTokens: number;
  distinctContentWords: number;
  distinctMissing: number;
  /** Coverage of running text (what a reader meets), with the suffix fallback. */
  tokenCoverage: number;
  /** Coverage of distinct words (how big the dictionary gap is). */
  vocabularyCoverage: number;
  documents: DocumentCoverage[];
  missing: MissingWord[];
}

const rate = (n: number, d: number) => (d === 0 ? 0 : Number((n / d).toFixed(4)));

export function buildGapReport(packDbPath: string, docs: readonly GapDocument[]): GapReport {
  const db = new Database(packDbPath, { readonly: true, fileMustExist: true });
  try {
    const known = makeLemmaLookup(db);
    const resolves = (token: string) => known(token) || englishFallbackCandidates(token).some(known);

    const distinct = new Set<string>();
    const missing = new Map<string, { count: number; documents: Set<string> }>();
    const perDoc: DocumentCoverage[] = [];
    let tokens = 0;
    let hits = 0;

    for (const doc of docs) {
      let docTokens = 0;
      let docHits = 0;
      for (const raw of doc.text.split(/\s+/)) {
        const token = raw ? normaliseToken(raw, 'en') : null;
        // Tokens with digits (page numbers, "2026-27", "Class6") are never vocabulary.
        if (token === null || /[0-9]/.test(token) || ENGLISH_STOPWORDS.has(token)) continue;
        docTokens++;
        distinct.add(token);
        if (resolves(token)) {
          docHits++;
        } else {
          const entry = missing.get(token) ?? { count: 0, documents: new Set<string>() };
          entry.count++;
          entry.documents.add(doc.name);
          missing.set(token, entry);
        }
      }
      tokens += docTokens;
      hits += docHits;
      perDoc.push({ name: doc.name, contentTokens: docTokens, coverage: rate(docHits, docTokens) });
    }

    return {
      contentTokens: tokens,
      distinctContentWords: distinct.size,
      distinctMissing: missing.size,
      tokenCoverage: rate(hits, tokens),
      vocabularyCoverage: rate(distinct.size - missing.size, distinct.size),
      documents: perDoc,
      missing: [...missing.entries()]
        .map(([word, v]) => ({ word, count: v.count, documents: [...v.documents].sort() }))
        .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word)),
    };
  } finally {
    db.close();
  }
}

/** CSV for the content team: word, how often, which chapters. */
export function missingToCsv(missing: readonly MissingWord[]): string {
  const cell = (v: string) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
  return (
    [
      'word,count,documents',
      ...missing.map((m) => `${cell(m.word)},${m.count},${cell(m.documents.join(' '))}`),
    ].join('\n') + '\n'
  );
}

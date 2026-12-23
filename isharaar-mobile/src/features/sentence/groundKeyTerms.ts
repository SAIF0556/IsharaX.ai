/**
 * Grounds the key terms of an AI "Simplify & explain" answer (AGENT-01) in signs that really exist
 * on this phone. The server never names a sign: it returns words and synonyms, and each one is looked
 * up here, offline, in the starter pack first and then the Signs Library. A term with no verified
 * match gets no play button: it is shown as text with a fingerspelling cue. Nothing is guessed.
 */
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { findLibrarySigns } from '@/features/library/librarySigns';
import { resolveScannedWord } from '@/features/scanner/resolveWord';

export interface KeyTermInput {
  term: string;
  signSynonyms: readonly string[];
  glossHint: string;
}

export interface GroundedTerm {
  term: string;
  glossHint: string;
  /** A starter-pack word with an approved sign. */
  wordId: string | null;
  /** A Signs Library sign, when the starter pack has none. */
  library: LibraryVideo | null;
  /** The candidate (the term itself or one of its synonyms) that matched; null when nothing did. */
  matched: string | null;
}

export interface GroundDeps {
  resolveWord: (text: string) => Promise<ChainTarget>;
  findLibrary: (text: string) => Promise<LibraryVideo[]>;
}

const DEFAULT_DEPS: GroundDeps = { resolveWord: resolveScannedWord, findLibrary: findLibrarySigns };

/** The term first, then its synonyms in the server's best-first order, without blanks or repeats. */
export function candidatesFor(term: KeyTermInput): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [term.term, ...term.signSynonyms]) {
    const text = raw.trim();
    const key = text.toLocaleLowerCase();
    if (text.length > 0 && !seen.has(key)) {
      seen.add(key);
      out.push(text);
    }
  }
  return out;
}

export async function groundKeyTerms(terms: readonly KeyTermInput[], deps: GroundDeps = DEFAULT_DEPS): Promise<GroundedTerm[]> {
  const out: GroundedTerm[] = [];
  for (const term of terms) {
    out.push(await groundOne(term, deps));
  }
  return out;
}

async function groundOne(term: KeyTermInput, deps: GroundDeps): Promise<GroundedTerm> {
  const candidates = candidatesFor(term);
  const base = { term: term.term.trim(), glossHint: term.glossHint.trim() };
  // 1. The starter pack: approved signs, with a full Chain Card.
  for (const candidate of candidates) {
    const target = await safe(() => deps.resolveWord(candidate), null);
    if (target && target.kind === 'word') {
      return { ...base, wordId: target.wordId, library: null, matched: candidate };
    }
  }
  // 2. The Signs Library (directly, by lemma, or for Hindi through its English meaning).
  for (const candidate of candidates) {
    const videos = await safe(() => deps.findLibrary(candidate), []);
    const first = videos[0];
    if (first) {
      return { ...base, wordId: null, library: first, matched: candidate };
    }
  }
  return { ...base, wordId: null, library: null, matched: null };
}

/** A broken lookup (e.g. library.db missing) counts as "no match", never as an error for the whole card. */
async function safe<T>(run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch {
    return fallback;
  }
}

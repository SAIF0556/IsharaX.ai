/**
 * Runtime fingerspelling (Frontend Tech Doc FE-1.8, FE-1.10 step 3).
 *
 * Words are fingerspelled by chaining the 26 letter clips and 10 digit clips instead of
 * shipping one fingerspelling video per word (saves ~36 MB in the starter pack). Each clip
 * maps to the index of the character it spells, so the printed-word highlight is exact.
 */
import type { FingerspellClip } from '@/data/repositories/wordsRepo';

export interface SpelledLetter {
  symbol: string;
  /** Index into the displayed word string, for the letter highlight. */
  charIndex: number;
  clip: FingerspellClip | null;
}

const SPELLABLE = /^[a-z0-9]$/;

/** Symbols to fetch clips for, in display order. Spaces, hyphens and apostrophes are skipped. */
export function spellableSymbols(word: string): string[] {
  return [...word.toLowerCase()].filter(ch => SPELLABLE.test(ch));
}

export function composeFingerspelling(word: string, clips: ReadonlyMap<string, FingerspellClip>): SpelledLetter[] {
  const out: SpelledLetter[] = [];
  [...word].forEach((ch, charIndex) => {
    const symbol = ch.toLowerCase();
    if (SPELLABLE.test(symbol)) {
      out.push({ symbol, charIndex, clip: clips.get(symbol) ?? null });
    }
  });
  return out;
}

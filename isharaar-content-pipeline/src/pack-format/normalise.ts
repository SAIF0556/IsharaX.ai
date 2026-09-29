// Token normalisation shared by the lemma-map generator (server) and the on-device lookup
// (FE-1.12, FE-3.4). Both sides MUST use this exact function, or lookups silently miss.
//
// Runtime requirements on device: String.prototype.normalize (Hermes with Intl, the RN default on
// Android). No regex Unicode property escapes are used, on purpose.

export type Lang = 'en' | 'hi';

// Escapes only, no literal special characters, so this file survives copy/paste and review.
const CURLY_APOSTROPHES = /[\u2018\u2019\u201B\u2032\u02BC]/g;
const DASHES = /[\u2010-\u2014\u2212]/g;
const COMBINING_MARKS = /[\u0300-\u036F]/g;
const ZERO_WIDTH = /[\u200B-\u200D\uFEFF]/g;

const EN_TOKEN = /^[a-z0-9]+(?:['-][a-z0-9]+)*$/;

// Devanagari letters, signs and digits (U+0900–U+097F, minus the dandas) plus ASCII digits.
const HI_EDGE_JUNK = /^[^\u0900-\u0963\u0966-\u097F0-9]+|[^\u0900-\u0963\u0966-\u097F0-9]+$/g;
const HI_TOKEN = /^[\u0900-\u0963\u0966-\u097F0-9]+$/;

/**
 * Normalise one OCR/text token for lemma lookup. Returns null when nothing lookup-able remains
 * (punctuation-only tokens, stray symbols).
 *
 * English: accents folded ("café" → "cafe"), lower-cased, curly apostrophes straightened,
 * edge punctuation stripped, possessive "'s" / trailing "'" removed, internal characters other
 * than ' and - dropped. Result matches ^[a-z0-9]+(['-][a-z0-9]+)*$.
 *
 * Hindi: NFC (which also canonicalises nukta letters), zero-width joiners removed, edge
 * punctuation and dandas stripped. Result is Devanagari/digits only.
 */
export function normaliseToken(raw: string, lang: Lang): string | null {
  if (lang === 'en') {
    let s = raw.normalize('NFD').replace(COMBINING_MARKS, '').normalize('NFC');
    s = s.replace(CURLY_APOSTROPHES, "'").replace(DASHES, '-').replace(ZERO_WIDTH, '').toLowerCase();
    s = s.replace(/^[^a-z0-9]+|[^a-z0-9']+$/g, '');
    s = s.replace(/'s$/, '').replace(/'+$/, '');
    s = s.replace(/[^a-z0-9'-]/g, '').replace(/(['-])['-]+/g, '$1');
    return EN_TOKEN.test(s) ? s : null;
  }
  let s = raw.normalize('NFC').replace(ZERO_WIDTH, '');
  s = s.replace(HI_EDGE_JUNK, '');
  return HI_TOKEN.test(s) ? s : null;
}

/**
 * Suffix fallback for English lookups that miss (FE-1.12): candidates to retry, in order, after
 * the exact normalised token. Never guesses a "nearest" sign; a miss after these goes to the
 * fingerspelling Not Found card.
 */
export function englishFallbackCandidates(token: string): string[] {
  const out: string[] = [];
  const push = (c: string) => {
    if (c.length >= 2 && c !== token && !out.includes(c)) out.push(c);
  };
  if (token.endsWith('ies')) push(token.slice(0, -3) + 'y');
  if (token.endsWith('es')) push(token.slice(0, -2));
  if (token.endsWith('s') && !token.endsWith('ss')) push(token.slice(0, -1));
  if (token.endsWith('ied')) push(token.slice(0, -3) + 'y');
  if (token.endsWith('ed')) {
    push(token.slice(0, -2));
    push(token.slice(0, -1));
  }
  if (token.endsWith('ing')) {
    push(token.slice(0, -3));
    push(token.slice(0, -3) + 'e');
  }
  return out;
}

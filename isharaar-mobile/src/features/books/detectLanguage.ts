/**
 * Is this book English? The bundled recogniser only knows Latin script, so a Devanagari page
 * yields few or no English function words, while English prose is about a third function words
 * (measured on the six Class 6 English chapters: median 0.39). Judged over the first few pages
 * together, because single poem and title pages dip low (minimum seen 0.06).
 */
import type { BookLang } from '@/data/repositories/booksRepo';

const FUNCTION_WORDS = new Set(
  (
    'the a an and of to in is was were are he she it his her they them that this with for on at as by be ' +
    'from or but not had have has said you i we my me our your their there what when who which so if then up ' +
    'out do did no all one into would could can will just very about more some been how than like over also'
  ).split(' '),
);

export const MIN_TOKENS = 25;
export const MIN_FUNCTION_WORD_SHARE = 0.15;

export function detectBookLanguage(
  pages: readonly (readonly string[])[],
): BookLang {
  let tokens = 0;
  let functionWords = 0;
  for (const page of pages) {
    for (const raw of page) {
      const token = raw.toLowerCase().replace(/[^a-z']/g, '');
      if (token.length < 2) {
        continue;
      }
      tokens++;
      if (FUNCTION_WORDS.has(token)) {
        functionWords++;
      }
    }
  }
  return tokens >= MIN_TOKENS &&
    functionWords / tokens >= MIN_FUNCTION_WORD_SHARE
    ? 'en'
    : 'other';
}

/** Share of tokens that are Devanagari words, below which a book is not treated as Hindi. */
export const MIN_DEVANAGARI_SHARE = 0.4;

const DEVANAGARI_LETTER = /[\u0900-\u0963]/;

/**
 * Is this book Hindi? Judged from Devanagari-recogniser output over the first few pages: a
 * Hindi page is mostly Devanagari tokens, while an English page read by that recogniser yields
 * Latin tokens (or nothing).
 */
export function detectHindiBook(pages: readonly (readonly string[])[]): boolean {
  let tokens = 0;
  let devanagari = 0;
  for (const page of pages) {
    for (const raw of page) {
      if (raw.replace(/[^\p{L}\p{M}]/gu, '').length < 2) {
        continue;
      }
      tokens++;
      if (DEVANAGARI_LETTER.test(raw)) {
        devanagari++;
      }
    }
  }
  return tokens >= MIN_TOKENS && devanagari / tokens >= MIN_DEVANAGARI_SHARE;
}

/**
 * Token normalisation before any lemma lookup (FE-1.12, FE-3.4: never lemmatise first).
 * NFC → lower-case → curly quotes mapped → surrounding punctuation stripped → possessive dropped.
 */

const CURLY_QUOTES: Record<string, string> = {
  '‘': "'",
  '’': "'",
  '‚': "'",
  '‛': "'",
  '“': '"',
  '”': '"',
  '′': "'",
};

// Anything that is not a letter, mark or digit at either end of the token.
const EDGE_PUNCTUATION = /^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu;

export function normaliseToken(raw: string): string {
  let token = raw.normalize('NFC').toLowerCase();
  token = token.replace(/[‘’‚‛“”′]/g, ch => CURLY_QUOTES[ch] ?? ch);
  token = token.replace(EDGE_PUNCTUATION, '');
  if (token.endsWith("'s")) {
    token = token.slice(0, -2);
  } else if (token.endsWith("s'")) {
    token = token.slice(0, -1);
  }
  return token;
}

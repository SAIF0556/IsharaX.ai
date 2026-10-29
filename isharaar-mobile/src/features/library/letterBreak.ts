/**
 * Splits a word into the letters a learner reads one by one. Hindi has no fingerspelling in ISL,
 * so the word is broken into its pieces, as it is taught: each letter on its own and each vowel
 * sign (matra), anusvara or similar mark on its own (पौधा → प, ौ, ध, ा). A half letter keeps its
 * virama (क्ष → क्, ष).
 */
const VIRAMA = 0x094d;
const ZWJ = 0x200d;
const ZWNJ = 0x200c;

function isDevanagariMark(code: number): boolean {
  // Vowel signs, anusvara, visarga, candrabindu, nukta, virama.
  return (code >= 0x0900 && code <= 0x0903) || code === 0x093a || code === 0x093c || (code >= 0x093e && code <= 0x094f) || (code >= 0x0951 && code <= 0x0957) || code === 0x0962 || code === 0x0963;
}

/** A vowel sign or other mark that is written around a letter and taught as a piece of its own. */
export function isMark(piece: string): boolean {
  const code = piece.codePointAt(0) as number;
  return isDevanagariMark(code) && code !== VIRAMA && code !== NUKTA;
}

const NUKTA = 0x093c;

export function splitLetters(word: string): string[] {
  const pieces: string[] = [];
  for (const ch of word.normalize('NFC').trim()) {
    const code = ch.codePointAt(0) as number;
    if (/\s/u.test(ch)) {
      continue;
    }
    // A nukta, a virama (half letter) and joiners stay with the letter they belong to.
    if (pieces.length > 0 && (code === NUKTA || code === VIRAMA || code === ZWJ || code === ZWNJ)) {
      pieces[pieces.length - 1] += ch;
    } else {
      pieces.push(ch);
    }
  }
  return pieces;
}

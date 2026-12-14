// Some Hindi-medium NCERT PDFs (Class 10) are set in the legacy font Walkman-Chanakya 905, which
// keeps Devanagari glyphs under Latin character codes (`ekrk dk v¡py` is `माता का आँचल`). The
// layout is the Kruti Dev one (the common typewriter-like keyboard map) plus a few Chanakya
// quirks. This module converts such text to Unicode.
//
// It is only used for PDFs whose embedded font names are a known legacy Devanagari font (see
// `legacyFontFamily`); it is never run on a guess from the text. The result is still unreviewed:
// callers pass it through the Hindi normaliser, which keeps only tokens that are known Hindi words.

/** Font names (from `pdffonts`) that are legacy Devanagari fonts using the Kruti Dev layout. */
const LEGACY_FONT = /(walkman[-\s]?chanakya|kruti\s?dev|kritidev|devlys|chanakya)/i;

export type LegacyFamily = 'chanakya' | 'krutidev';

/** The legacy family named by a PDF's font list, or null when none of its fonts is a legacy Devanagari font. */
export function legacyFontFamily(fontNames: readonly string[]): LegacyFamily | null {
  const hit = fontNames.find((f) => LEGACY_FONT.test(f));
  if (!hit) return null;
  return /chanakya/i.test(hit) ? 'chanakya' : 'krutidev';
}

/** Font names out of `pdffonts` output (first column, subset prefix `ABCDEF+` removed). */
export function parsePdfFonts(output: string): string[] {
  return output
    .split('\n')
    .slice(2)
    .map((l) => (l.trim().split(/\s+/)[0] ?? '').replace(/^[A-Z]{6}\+/, ''))
    .filter(Boolean);
}

// Consonants. A "half" form (no inherent vowel) is the legacy letter alone; the same letter with
// `k` after it is the full consonant. Chanakya differs from Kruti Dev for dha: `/` is ध and `/k` is धा, the half form is `è`. Letters whose full form has its own code are listed directly.
// prettier-ignore
const FULL: Record<string, string> = {
  d: 'क', x: 'ग', p: 'च', N: 'छ', t: 'ज', '>': 'झ', '¥': 'ञ', V: 'ट', B: 'ठ', M: 'ड', '<': 'ढ', r: 'त', n: 'द', u: 'न', i: 'प',
  Q: 'फ', '/': 'ध', c: 'ब', e: 'म', ';': 'य', j: 'र', y: 'ल', o: 'व', l: 'स', g: 'ह',
};
// prettier-ignore
const HALF: Record<string, string> = {
  D: 'क', '[': 'ख', X: 'ग', '?': 'घ', P: 'च', T: 'ज', '.': 'ण', R: 'त', F: 'थ', 'è': 'ध', U: 'न', I: 'प', '¶': 'फ',
  C: 'ब', H: 'भ', E: 'म', '¸': 'य', Y: 'ल', O: 'व', "'": 'श', '"': 'ष', L: 'स',
};
// prettier-ignore
const SPECIAL: [string, string][] = [
  // vowels
  ['v¡', 'आँ'], ['vkS', 'औ'], ['vks', 'ओ'], ['vk', 'आ'], ['v', 'अ'], ['bZ', 'ई'], ['b', 'इ'], ['m', 'उ'], ['Å', 'ऊ'], [',s', 'ऐ'], [',', 'ए'], ['_', 'ऋ'],
  // conjuncts and ligatures
  ['=k', 'त्र'], ['{k', 'क्ष'], ['{', 'क्ष्'], ['=', 'त्र'], ['K', 'ज्ञ'], ['J', 'श्र'], ['Ø', 'क्र'], ['Ý', 'फ्र'], ['Ù', 'त्त'], ['|', 'द्य'], ['}', 'द्व'],
  ['à', 'ह्न'], ['á', 'ह्य'], ['â', 'ह्म'], ['ã', 'ह्र'], ['Ñ', 'कृ'], ['ç', 'प्र'], ['«', 'त्र्'], ['¿', 'ऽ'],
  // signs
  ['kS', 'ौ'], ['ks', 'ो'], ['k', 'ा'], ['h', 'ी'], ['q', 'ु'], ['w', 'ू'], ['`', 'ृ'], ['s', 'े'], ['S', 'ै'], ['a', 'ं'], ['¡', 'ँ'],
  ['%', 'ः'], ['~', '्'], ['z', '्र'], ['f', 'ि'], ['±', 'ं'], ['Z', ''],
  // punctuation
  ['A', '।'], ['&', '-'], ['-', '.'], [']', ','], ['@', '/'], ['¼', '('], ['½', ')'], ['\\', '?'], ['^', '‘'], ['*', '’'],
];

const TABLE = new Map<string, string>();
for (const [k, v] of Object.entries(FULL)) TABLE.set(k, v);
for (const [k, v] of Object.entries(HALF)) {
  TABLE.set(k, `${v}्`);
  TABLE.set(`${k}k`, v); // half + k is the full consonant: "[k" = ख
}
for (const [k, v] of SPECIAL) TABLE.set(k, v);
const KEYS = [...TABLE.keys()].sort((a, b) => b.length - a.length);
const MAX = KEYS[0]?.length ?? 1;

const CONS = '[क-ह]';
const CLUSTER = `(?:${CONS}़?्)*${CONS}़?`;

/**
 * Chanakya writes ka and its vowel signs with the codes `o` + signs + `Q`: `osQ` is के, `oQ` is क,
 * `oqQ` is कु; `iQ` is a ligature for फ. Rewritten to the ordinary Kruti Dev `d` before conversion.
 */
function chanakyaQuirks(text: string): string {
  return text.replace(/iQ/g, 'Q').replace(/o([sSqwa¡`]*)Q/g, 'd$1');
}

/** Converts legacy-font text to Unicode Devanagari. Latin words come out as nonsense; callers filter by dictionary. */
export function convertLegacy(text: string, family: LegacyFamily = 'chanakya'): string {
  const src = family === 'chanakya' ? chanakyaQuirks(text) : text;
  let out = '';
  for (let i = 0; i < src.length;) {
    let hit = '';
    let uni: string | undefined;
    for (let len = Math.min(MAX, src.length - i); len >= 1; len--) {
      const key = src.slice(i, i + len);
      const v = TABLE.get(key);
      if (v !== undefined) {
        hit = key;
        uni = v;
        break;
      }
    }
    if (uni === undefined) {
      out += src[i];
      i++;
    } else {
      out += uni;
      i += hit.length;
    }
  }
  return (
    out
      // The short i sign is typed before its consonant (cluster): move it after.
      .replace(new RegExp(`ि(${CLUSTER})`, 'g'), '$1ि')
      // Reph is typed after the letter (and its signs) it sits over: move र् in front of the cluster.
      .replace(new RegExp(`(${CLUSTER})([ािीुूृेैोौ]*)(ं|ँ)?`, 'g'), 'र्$1$2$3')
      .replace(//g, '')
      // anusvara before a vowel sign -> after it
      .replace(/([ंँ])([ा-ौ])/g, '$2$1')
      .normalize('NFC')
  );
}

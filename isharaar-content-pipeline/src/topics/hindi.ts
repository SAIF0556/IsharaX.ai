// Hindi text from the NCERT PDFs comes out of `pdftotext` readable but damaged: vowel signs are
// detached by a space ("वश ं ी"), signs land on the wrong letter ("मातृभमि ू"), and conjuncts lose
// a letter ("प्ेम" for "प्रेम"). This module repairs only what it can verify: a repaired word is
// accepted when it is a known Hindi word (a Hindi sign title, or a Hindi word of the Hindi->English
// meaning data) and exactly one candidate is known. Anything else is left as printed and never
// used for matching.

const MARK = /[ऀ-ःऺ-ऻ़ा-ॏ॑-ॗॢ-ॣ]/; // combining signs: matras, anusvara, nukta, virama ...
const VIRAMA = '्';
const ANUSVARA_LIKE = /[ंँः]/;
const VOWEL_SIGN = /[ा-ौॉॊॏॎ]/;
const CONSONANT = /[क-ह]/;
const WORD = /[ऀ-ॿ]+/g;

/** Light clean-up that never changes meaning: NFC, joiners and soft hyphens removed, odd spaces normalised. */
export function cleanHindi(text: string): string {
  return text
    .normalize('NFC')
    .replace(/[\u200b-\u200d\u2060\ufeff\u00ad]/g, '')
    .replace(/[\u00a0\u2000-\u200a\u202f]/g, ' ')
    .replace(/ +/g, ' ');
}

/**
 * Puts a word's marks in canonical order: consonant, nukta, (virama + consonant)*, vowel sign,
 * then anusvara / chandrabindu / visarga. pdftotext often writes the anusvara before the vowel sign.
 */
export function canonicalMarks(word: string): string {
  return word.replace(/([ंँः])([ा-ौॉॊॏॎ])/g, '$2$1').replace(/([ा-ौॉॊॏॎ])\1+/g, '$1');
}

/**
 * Joins combining marks that pdftotext left standing alone after a space onto the word before them:
 * "वश ं ी" -> "वशंी" (then canonicalised to "वशीं"). The result is a candidate, not yet trusted.
 */
export function rejoinDetached(text: string): string {
  return text.replace(/([ऀ-ॿ]) +(?=[ऀ-ःऺ-ऻ़ा-ॏॢ-ॣ])/g, '$1');
}

export interface Lexicon {
  /** True when the word (or a plain inflection of it) is a known Hindi word. */
  has(word: string): boolean;
}

/** Plain inflection forms of a Hindi word, tried in order after the word itself. */
export function hindiForms(word: string): string[] {
  const forms = [word];
  const add = (f: string) => {
    if (f.length >= 2 && !forms.includes(f)) forms.push(f);
  };
  if (word.endsWith('ियों') || word.endsWith('ियाँ') || word.endsWith('ियां')) add(`${word.slice(0, -4)}ी`);
  if (word.endsWith('ाओं') || word.endsWith('ाएँ') || word.endsWith('ाएं')) add(`${word.slice(0, -3)}ा`);
  if (word.endsWith('ों')) {
    add(word.slice(0, -2));
    add(`${word.slice(0, -2)}ा`);
  }
  if (word.endsWith('ें') || word.endsWith('\u0947\u0901')) add(word.slice(0, -2));
  if (word.endsWith('ओं')) add(word.slice(0, -2));
  if (word.endsWith('े') && word.length > 3) add(`${word.slice(0, -1)}ा`);
  if (word.endsWith('ाँ') || word.endsWith('ां')) add(word.slice(0, -2));
  return forms;
}

function* inserts(word: string): Generator<string> {
  // Conjunct letters that extraction drops: प्रेम -> "प्ेम", ज्यादा -> "जयादा", महत्त्व -> "महतव".
  const chars = [...word];
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i] as string;
    const next = chars[i + 1];
    if (c === VIRAMA && next && VOWEL_SIGN.test(next)) {
      // "मित्ों": the letter after the virama is missing.
      for (const r of ['र', 'य', 'व']) yield [...chars.slice(0, i + 1), r, ...chars.slice(i + 1)].join('');
      // ... or the virama is stray.
      yield [...chars.slice(0, i), ...chars.slice(i + 1)].join('');
    }
    if (CONSONANT.test(c) && i > 0 && chars.length >= 3 && next !== VIRAMA) {
      for (const half of ['र', 'य', 'व', 'त'])
        yield [...chars.slice(0, i + 1), VIRAMA, half, ...chars.slice(i + 1)].join('');
    }
  }
}

/** Candidate spellings that move one detached mark to another place in the word. */
function* moves(word: string): Generator<string> {
  const chars = [...word];
  for (let from = 0; from < chars.length; from++) {
    const c = chars[from] as string;
    if (!MARK.test(c) || c === VIRAMA) continue;
    const rest = [...chars.slice(0, from), ...chars.slice(from + 1)];
    for (let to = 1; to <= rest.length; to++) {
      if (to === from) continue;
      const prev = rest[to - 1] as string;
      if (!CONSONANT.test(prev) && !MARK.test(prev)) continue;
      yield canonicalMarks([...rest.slice(0, to), c, ...rest.slice(to)].join(''));
    }
  }
}

/**
 * Returns the verified spelling of one extracted word, or null when it cannot be verified.
 * 1. the word as written (marks put in order);
 * 2. a single repair (a mark moved, a conjunct letter restored, a stray virama dropped) that
 *    gives exactly one known word.
 */
export function repairWord(word: string, lex: Lexicon): string | null {
  const w = canonicalMarks(word);
  if (lex.has(w)) return w;
  const found = new Set<string>();
  for (const gen of [moves(w), inserts(w)]) {
    for (const cand of gen) if (cand !== w && lex.has(cand)) found.add(cand);
  }
  if (found.size === 1) return [...found][0] as string;
  return null;
}

export interface NormalisedHindi {
  /** Verified words in reading order. */
  words: string[];
  /** Devanagari words seen / verified, for the quality report. */
  seen: number;
  verified: number;
}

/**
 * Normalises a chapter's Hindi text and returns the words that could be verified. Unverifiable
 * words are dropped from `words` (they are noise for matching), but are counted in `seen`.
 */
export function normaliseHindi(raw: string, lex: Lexicon): NormalisedHindi {
  const text = rejoinDetached(cleanHindi(raw));
  const words: string[] = [];
  let seen = 0;
  for (const m of text.matchAll(WORD)) {
    const token = m[0];
    // Splits like "बारा ज" are not repaired: only whole tokens are checked.
    if (token.length < 2) continue;
    seen++;
    const fixed = repairWord(token, lex);
    if (fixed) words.push(fixed);
  }
  return { words, seen, verified: words.length };
}

export { ANUSVARA_LIKE };

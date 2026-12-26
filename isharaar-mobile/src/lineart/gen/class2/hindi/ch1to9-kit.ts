/**
 * Helpers for the Class 2 Hindi (Sarangi) picture lessons and games, chapters 1 to 9: splitting a word into its
 * akshar blocks, finding its first letter, joining a matra, a bindi (anusvara) or a chandrabindu to a word, and
 * drawing a big letter, a row of akshar blocks, a labelled card, a speech bubble, a tick and a cross. Pure
 * TypeScript on top of `Draw`. The akshar splitter and the card and block drawings follow the Class 1 Sarangi
 * helpers, so the two books look alike.
 *
 * Hindi is the language being learnt in this book, so a Hindi letter or word being taught is the same text in
 * both fields (`hi('दादी')`); only the explaining words are English in the `en` field.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

export { face } from '@/lineart/gen/hindi/ch1-kit';

export const b = (en: string, hi: string): Bi => ({ en, hi });

/** The same text in both fields: a Hindi letter or word being taught stays in Hindi in English too. */
export const hi = (text: string): Bi => ({ en: text, hi: text });

/** The item at `i` (counting from the end when negative); throws if there is none, so a typo fails the tests. */
export function nth<T>(list: readonly T[], i: number): T {
  const item = list[i < 0 ? list.length + i : i];
  if (item === undefined) {
    throw new Error(`No item ${i} in a list of ${list.length}`);
  }
  return item;
}

// ---------------------------------------------------------------------------------------------------
// Letters and akshar.

/** Independent vowels and consonants (with the nukta forms): each starts a new akshar. */
const BASE = /[\u0904-\u0939\u0958-\u0961]/;
const DEVANAGARI_MARK = /[\u0900-\u097F\u200C\u200D]/;
const VIRAMA = '\u094D';
const NUKTA = '\u093C';
/** The bindi on top of a letter (anusvara), as in शंख. */
export const BINDI = '\u0902';
/** The moon with a dot (chandrabindu), as in माँ. */
export const CHANDRABINDU = '\u0901';

/** Splits a Hindi word into its written akshar blocks: दादी → दा, दी; पतंग → प, तं, ग; माँ → माँ. */
export function akshars(word: string): string[] {
  const out: string[] = [];
  for (const ch of word) {
    const last = out[out.length - 1];
    if (last === undefined || (BASE.test(ch) && !last.endsWith(VIRAMA)) || !DEVANAGARI_MARK.test(ch)) {
      out.push(ch);
    } else {
      out[out.length - 1] = last + ch;
    }
  }
  return out.filter(a => a.trim() !== '' && a !== '-');
}

/** The first letter (वर्ण) of a word, with its nukta: दादी → द, ड़ाल → ड़. */
export function firstLetter(word: string): string {
  const chars = [...word];
  const first = chars[0] ?? '';
  return chars[1] === NUKTA ? first + NUKTA : first;
}

/** Does the word have this letter anywhere (ड is not ड़: the dot below makes it another letter)? */
export function hasLetter(word: string, letter: string): boolean {
  const chars = [...word];
  const [base, dot] = [...letter];
  return chars.some((c, i) => c === base && (dot ? chars[i + 1] === dot : chars[i + 1] !== NUKTA));
}

/** The vowel signs (matras) of the vowels a Class 2 child meets, by the vowel they stand for. */
export const MATRA = {
  'आ': '\u093E',
  'इ': '\u093F',
  'ई': '\u0940',
  'उ': '\u0941',
  'ऊ': '\u0942',
  'ए': '\u0947',
  'ऐ': '\u0948',
  'ओ': '\u094B',
  'औ': '\u094C',
} as const;
export type Vowel = keyof typeof MATRA;

/** The eleven vowels (स्वर) in the book's order, the ones in its vowel train. */
export const VOWELS = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ'] as const;

/** A letter with a matra: withMatra('क', 'आ') = का. */
export const withMatra = (letter: string, vowel: Vowel): string => letter + MATRA[vowel];

/** A sign shown on its own, on a dotted circle as the book prints it: ◌ा, ◌ं, ◌ँ. */
export const signOnCircle = (sign: string): string => '\u25CC' + sign;

/** Does the word have the vowel sign of this vowel? */
export const hasMatra = (word: string, vowel: Vowel): boolean => word.includes(MATRA[vowel]);

/** Puts a bindi on the akshar at `i`: withBindi('पतग', 1) = पतंग. */
export function withBindi(word: string, i: number): string {
  const parts = akshars(word);
  return parts.map((p, k) => (k === i ? p + BINDI : p)).join('');
}

/** Puts a chandrabindu on the akshar at `i`: withChandrabindu('चाद', 0) = चाँद. */
export function withChandrabindu(word: string, i: number): string {
  const parts = akshars(word);
  return parts.map((p, k) => (k === i ? p + CHANDRABINDU : p)).join('');
}

/** The index of each akshar of a word that holds this letter or sign. */
export const partsWith = (word: string, mark: string): number[] => akshars(word).flatMap((p, i) => (p.includes(mark) ? [i] : []));

/** A word with every bindi and chandrabindu taken off: पतंग → पतग, चाँद → चाद (the book's "before" form). */
export const withoutDots = (word: string): string => word.replace(new RegExp(`[${BINDI}${CHANDRABINDU}]`, 'g'), '');

// ---------------------------------------------------------------------------------------------------
// Drawing.

/** A centred label (size 16 by default). */
export function lab(d: Draw, at: Pt, text: Bi | string, o: Opts = {}): Draw {
  return d.text(at, text, { size: 16, ...o });
}

/** A box `w` x `h` centred on `at` with text inside. `mark` makes it stand out: a thick gold border and a tint. */
export function card(d: Draw, at: Pt, w: number, h: number, text: Bi | string, o: Opts & { mark?: boolean } = {}): Draw {
  const { size = 16, mark = false, ...rest } = o;
  d.rect([at[0] - w / 2, at[1] - h / 2], [at[0] + w / 2, at[1] + h / 2], {
    role: mark ? 'accent' : 'grid',
    stroke: mark ? 3.5 : 2,
    fill: mark ? 'tint' : undefined,
    ...rest,
  });
  return d.text([at[0], at[1] + size * 0.35], text, { ...rest, size, role: 'ink' });
}

/** A big letter in a square tile centred on `at`: the shape the child looks at. */
export function letterTile(d: Draw, at: Pt, letter: string, o: Opts & { side?: number } = {}): Draw {
  const { side = 70, ...rest } = o;
  d.rect([at[0] - side / 2, at[1] - side / 2], [at[0] + side / 2, at[1] + side / 2], { role: 'accent', stroke: 3.5, fill: 'tint', ...rest });
  const size = o.size ?? Math.round(side * 0.6);
  return d.text([at[0], at[1] + size * 0.33], letter, { ...rest, size, role: 'ink' });
}

/**
 * A word as a row of akshar blocks centred on `at`, each block `w` wide. Blocks whose index is in `mark` get a
 * thick gold border; the rest a thin grey one. `every` shows the blocks one after another. Returns their centres.
 */
export function blocks(d: Draw, at: Pt, word: string, o: Opts & { w?: number; h?: number; mark?: readonly number[]; every?: number } = {}): Pt[] {
  const { w = 46, h = 46, mark = [], every = 0, size = 24, ...rest } = o;
  const parts = akshars(word);
  const x0 = at[0] - (parts.length * w) / 2 + w / 2;
  const start = rest.at ?? d.t;
  return parts.map((part, i) => {
    const c: Pt = [x0 + i * w, at[1]];
    card(d, c, w - 4, h, part, { ...rest, size, at: start + i * every, mark: mark.includes(i) });
    return c;
  });
}

/** A line with an arrow head at `to`. */
export function arrow(d: Draw, from: Pt, to: Pt, o: Opts = {}): Draw {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const h = 8;
  d.line(from, to, o);
  d.line(to, [to[0] - h * Math.cos(a - 0.5), to[1] - h * Math.sin(a - 0.5)], o);
  d.line(to, [to[0] - h * Math.cos(a + 0.5), to[1] - h * Math.sin(a + 0.5)], o);
  return d;
}

/** A speech bubble: a box centred on `at` with words inside and a tail pointing to `tail` (above or below). */
export function bubble(d: Draw, at: Pt, w: number, h: number, text: Bi | string, tail: Pt, o: Opts = {}): Draw {
  const x0 = at[0] - w / 2;
  const x1 = at[0] + w / 2;
  const y0 = at[1] - h / 2;
  const y1 = at[1] + h / 2;
  const tx = Math.min(Math.max(tail[0], x0 + 10), x1 - 10);
  const pts: Pt[] =
    tail[1] > y1
      ? [[x0, y0], [x1, y0], [x1, y1], [tx + 6, y1], tail, [tx - 6, y1], [x0, y1]]
      : [[x0, y1], [x1, y1], [x1, y0], [tx + 6, y0], tail, [tx - 6, y0], [x0, y0]];
  d.poly(pts, { role: 'accent', ...o });
  const size = o.size ?? 16;
  // An empty text leaves the bubble free for a small picture (a thought, not words).
  if (text !== '') {
    d.text([at[0], at[1] + size * 0.35], text, { ...o, size, role: 'ink' });
  }
  return d;
}

/** A tick (right) centred on `at`. */
export function tick(d: Draw, at: Pt, s = 10, o: Opts = {}): Draw {
  return d.path([[at[0] - s, at[1]], [at[0] - s * 0.3, at[1] + s * 0.7], [at[0] + s, at[1] - s * 0.8]], { role: 'primary', stroke: 3.5, ...o });
}

/** A cross (not this one) centred on `at`. */
export function cross(d: Draw, at: Pt, s = 9, o: Opts = {}): Draw {
  d.line([at[0] - s, at[1] - s], [at[0] + s, at[1] + s], { role: 'accent', stroke: 3, ...o });
  return d.line([at[0] - s, at[1] + s], [at[0] + s, at[1] - s], { role: 'accent', stroke: 3, ...o });
}

/** `n` x positions centred on `centre`, `gap` apart. */
export function xs(n: number, gap: number, centre = 160): number[] {
  return Array.from({ length: n }, (_, i) => centre + (i - (n - 1) / 2) * gap);
}

/** Short wiggly lines beside `at`: something shakes or rings (a sign drawn, never a sound to hear). */
export function shake(d: Draw, at: Pt, o: Opts & { r?: number } = {}): Draw {
  const { r = 14, ...rest } = o;
  [-1, 1].forEach(side => {
    [0, 1].forEach(k => {
      const x = at[0] + side * (r + k * 7);
      d.path([[x, at[1] - 7], [x + side * 3, at[1] - 2], [x, at[1] + 3], [x + side * 3, at[1] + 8]], { role: 'accent', stroke: 2, ...rest });
    });
  });
  return d;
}

/**
 * Helpers for the Class 4 Hindi (Veena) picture lessons and games, chapters 8 to 13: splitting a word into its
 * akshar blocks, finding its first letter, joining a matra to a letter, and drawing a big letter, a row of akshar
 * blocks, a labelled card, a speech bubble and a grid of letters. Pure TypeScript on top of `Draw`.
 * A copy of the Class 3 Veena kit (`gen/class3/hindi/ch1to9-kit.ts`), same names and behaviour, plus `commonEnd`,
 * `endBlocks`, `cellsOf` and `readCells`, so the series reads as one piece; chapters 1 to 7 of this book have
 * their own file, and the kits can be merged once all have landed.
 *
 * Hindi is the language being learnt in this book, so a Hindi letter or word being taught is the same text in
 * both fields (`hi('तरु')`); only the explaining words are English in the `en` field.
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

/** Index of `item` in `list`; throws if it is missing, so an answer index can never silently be -1. */
export function indexIn<T>(list: readonly T[], item: T): number {
  const i = list.indexOf(item);
  if (i < 0) {
    throw new Error(`${String(item)} is not in the list`);
  }
  return i;
}

// ---------------------------------------------------------------------------------------------------
// Letters and akshar.

/** Independent vowels and consonants (with the nukta forms): each starts a new akshar. */
const BASE = /[\u0904-\u0939\u0958-\u0961]/;
const DEVANAGARI_MARK = /[\u0900-\u097F\u200C\u200D]/;
const VIRAMA = '\u094D';
const NUKTA = '\u093C';

/** Splits a Hindi word into its written akshar blocks: भुट्टा → भु, ट्टा; गेहूँ → गे, हूँ. */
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

/** The first letter (वर्ण) of a word, with its nukta: जमाल → ज, ड़ाल → ड़. */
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

/** The matras taught in this book, by the vowel they stand for. */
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

/** A letter with a matra: withMatra('भ', 'उ') = भु. */
export const withMatra = (letter: string, vowel: Vowel): string => letter + MATRA[vowel];

/** A matra shown on its own, on a dotted circle as the book prints it: ◌ु. */
export const matraSign = (vowel: Vowel): string => '\u25CC' + MATRA[vowel];

/** Does the word use this vowel, as a matra (भुट्टा: ु) or as the letter itself (उल्लू: उ)? */
export const hasVowel = (word: string, vowel: Vowel): boolean => word.includes(MATRA[vowel]) || word.includes(vowel);

/** The word with every matra of `vowel` taken out, as the book prints a word for the child to finish: भालू → भाल. */
export const withoutMatra = (word: string, vowel: Vowel): string => word.split(MATRA[vowel]).join('');

/** The last `n` akshar blocks of a word, joined: the written ending two words share (रोटी, छोटी → टी). */
export const ending = (word: string, n = 1): string => akshars(word).slice(-n).join('');

/** The longest written ending two words share, letter by letter: अकड़, पकड़ → कड़ (matras and the dot count). */
export function commonEnd(a: string, c: string): string {
  const x = [...a];
  const y = [...c];
  let n = 0;
  while (n < x.length && n < y.length && x[x.length - 1 - n] === y[y.length - 1 - n]) {
    n++;
  }
  return x.slice(x.length - n).join('');
}

/**
 * Which akshar blocks of `word` lie wholly inside its last `chars` letters (to mark a shared ending), last block
 * first: खोला with ending ोला marks only ला, because खो also holds a letter that is not shared.
 */
export function endBlocks(word: string, chars: number): number[] {
  const parts = akshars(word);
  const out: number[] = [];
  let acc = 0;
  for (let i = parts.length - 1; i >= 0; i--) {
    acc += [...(parts[i] ?? '')].length;
    if (acc > chars) {
      break;
    }
    out.push(i);
  }
  return out;
}

/** The written ending after the first akshar (रोटी → ोटी, छोटी → ोटी): words that share it look alike at the end. */
export function tail(word: string): string {
  const parts = akshars(word);
  const first = nth(parts, 0);
  const base = [...first].find(ch => BASE.test(ch)) ?? '';
  return first.slice(first.lastIndexOf(base) + base.length) + parts.slice(1).join('');
}

// ---------------------------------------------------------------------------------------------------
// Drawing.

/** A centred label (size 16 by default). */
export function lab(d: Draw, at: Pt, text: Bi | string, o: Opts = {}): Draw {
  return d.text(at, text, { size: 16, ...o });
}

/**
 * A label just above everything drawn since item `from` (a person, an animal), centred on it, `gap` units clear
 * of its top. Follows a slide (`move.translate`) of the first item, so a walking figure is labelled where it stops.
 * Draw the figure, then: `const n = d.items.length; person(d, ...); labelAbove(d, n, hi('नाना'));`.
 */
export function labelAbove(d: Draw, from: number, text: Bi | string, o: Opts & { gap?: number } = {}): Draw {
  const { gap = 8, ...rest } = o;
  const items = d.items.slice(from).filter(i => i.kind !== 'text');
  let top = Infinity;
  let minX = Infinity;
  let maxX = -Infinity;
  items.forEach(i =>
    i.pts.forEach(([x, y]) => {
      top = Math.min(top, y - (i.r ?? 0));
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
    }),
  );
  if (!Number.isFinite(top)) {
    throw new Error('labelAbove: nothing was drawn to label');
  }
  const [dx, dy] = items[0]?.move?.translate ?? [0, 0];
  const at = rest.at ?? Math.max(d.t, ...items.map(i => (i.move ? i.move.at + i.move.dur : i.at)));
  return lab(d, [(minX + maxX) / 2 + dx, top + dy - gap], text, { size: 18, ...rest, at });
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
export function bubble(d: Draw, at: Pt, w: number, h: number, text: Bi | string, tailTo: Pt, o: Opts = {}): Draw {
  const x0 = at[0] - w / 2;
  const x1 = at[0] + w / 2;
  const y0 = at[1] - h / 2;
  const y1 = at[1] + h / 2;
  const tx = Math.min(Math.max(tailTo[0], x0 + 10), x1 - 10);
  const pts: Pt[] =
    tailTo[1] > y1
      ? [[x0, y0], [x1, y0], [x1, y1], [tx + 6, y1], tailTo, [tx - 6, y1], [x0, y1]]
      : [[x0, y1], [x1, y1], [x1, y0], [tx + 6, y0], tailTo, [tx - 6, y0], [x0, y0]];
  d.poly(pts, { role: 'accent', ...o });
  const size = o.size ?? 16;
  d.text([at[0], at[1] + size * 0.35], text, { ...o, size, role: 'ink' });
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

/**
 * A grid of letters (rows of cells, `cell` units square, top-left corner at `at`). Cells listed in `mark`
 * ([column, row]) get a thick gold border, one after another `every` seconds apart. Returns a function
 * giving the centre of a cell.
 */
export function letterGrid(
  d: Draw,
  at: Pt,
  cell: number,
  rows: readonly (readonly string[])[],
  o: Opts & { mark?: readonly Pt[]; every?: number; markAt?: number } = {},
): (c: number, r: number) => Pt {
  const { mark = [], every = 0.25, markAt, size = Math.round(cell * 0.5), ...rest } = o;
  const centre = (c: number, r: number): Pt => [at[0] + c * cell + cell / 2, at[1] + r * cell + cell / 2];
  rows.forEach((row, r) =>
    row.forEach((letter, c) => {
      const [x, y] = centre(c, r);
      d.rect([x - cell / 2, y - cell / 2], [x + cell / 2, y + cell / 2], { role: 'grid', stroke: 1.5, ...rest });
      d.text([x, y + size * 0.35], letter, { ...rest, size, role: 'ink' });
    }),
  );
  const start = markAt ?? d.t;
  mark.forEach(([c, r], i) => {
    const [x, y] = centre(c, r);
    d.rect([x - cell / 2 + 2, y - cell / 2 + 2], [x + cell / 2 - 2, y + cell / 2 - 2], { role: 'accent', stroke: 4, at: start + i * every });
  });
  return centre;
}

/** The cells a word fills in a letter grid, from its first cell `at` ([column, row]), across or down. */
export function cellsOf(h: { word: string; at: Pt; down: boolean }): Pt[] {
  return akshars(h.word).map((_, i) => (h.down ? [h.at[0], h.at[1] + i] : [h.at[0] + i, h.at[1]]) as Pt);
}

/** Reads a word back out of a grid from its cells, so a test can prove each hidden word is really there. */
export function readCells(rows: readonly (readonly string[])[], cells: readonly Pt[]): string {
  return cells.map(([c, r]) => rows[r]?.[c] ?? '?').join('');
}

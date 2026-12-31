/**
 * Helpers for the Class 1 Hindi (Sarangi) picture lessons and games, chapters 1 to 10: splitting a word into
 * its akshar blocks, finding its first letter, joining a matra to a letter, and drawing a big letter, a row of
 * akshar blocks, a labelled card, a speech bubble and a small maze. Pure TypeScript on top of `Draw`.
 *
 * Hindi is the language being learnt in this book, so a Hindi letter or word being taught is the same text in
 * both fields (`hi('दादा')`); only the explaining words are English in the `en` field.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

export { face } from '@/lineart/gen/hindi/ch1-kit';

export const b = (en: string, hi: string): Bi => ({ en, hi });

/** The item at `i` (counting from the end when negative); throws if there is none, so a typo fails the tests. */
export function nth<T>(list: readonly T[], i: number): T {
  const item = list[i < 0 ? list.length + i : i];
  if (item === undefined) {
    throw new Error(`No item ${i} in a list of ${list.length}`);
  }
  return item;
}
/** The same text in both fields: a Hindi letter or word being taught stays in Hindi in English too. */
export const hi = (text: string): Bi => ({ en: text, hi: text });

// ---------------------------------------------------------------------------------------------------
// Letters and akshar.

/** Independent vowels and consonants (with the nukta forms): each starts a new akshar. */
const BASE = /[\u0904-\u0939\u0958-\u0961]/;
const DEVANAGARI_MARK = /[\u0900-\u097F\u200C\u200D]/;
const VIRAMA = '\u094D';
const NUKTA = '\u093C';

/** Splits a Hindi word into its written akshar blocks: दादा → दा, दा; अप्पू → अ, प्पू; चाँद → चाँ, द. */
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

/** The first letter (वर्ण) of a word, with its nukta: दादा → द, ड़ाल → ड़. */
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
} as const;
export type Vowel = keyof typeof MATRA;

/** A letter with a matra: withMatra('क', 'आ') = का. */
export const withMatra = (letter: string, vowel: Vowel): string => letter + MATRA[vowel];

/** A matra shown on its own, on a dotted circle as the book prints it: ◌ा. */
export const matraSign = (vowel: Vowel): string => '\u25CC' + MATRA[vowel];

/** The word read back to front, akshar by akshar: नीरा → रानी. */
export const reverseAkshars = (word: string): string => akshars(word).reverse().join('');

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
 * The walls of a small maze of `cols` x `rows` cells (each `cell` wide, top-left corner at `at`): every wall stands
 * except between neighbouring cells of `path` (the way through) and the `open` pairs (dead ends). The outside wall
 * has a gap where the path enters (left side) and where it leaves (right side).
 */
export function mazeWalls(
  d: Draw,
  at: Pt,
  cell: number,
  cols: number,
  rows: number,
  path: readonly Pt[],
  o: Opts & { open?: ReadonlyArray<readonly [Pt, Pt]> } = {},
): Draw {
  const { open = [], ...rest } = o;
  const key = (p: Pt, q: Pt) => [p.join(','), q.join(',')].sort().join('|');
  const gaps = new Set([...path.slice(1).map((c, i) => key(nth(path, i), c)), ...open.map(([p, q]) => key(p, q))]);
  const x = (c: number) => at[0] + c * cell;
  const y = (r: number) => at[1] + r * cell;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c < cols - 1 && !gaps.has(key([c, r], [c + 1, r]))) {
        d.line([x(c + 1), y(r)], [x(c + 1), y(r + 1)], rest);
      }
      if (r < rows - 1 && !gaps.has(key([c, r], [c, r + 1]))) {
        d.line([x(c), y(r + 1)], [x(c + 1), y(r + 1)], rest);
      }
    }
  }
  const side = (c: number, gapRow: number) => {
    if (gapRow > 0) {
      d.line([x(c), y(0)], [x(c), y(gapRow)], rest);
    }
    if (gapRow < rows - 1) {
      d.line([x(c), y(gapRow + 1)], [x(c), y(rows)], rest);
    }
  };
  d.line([x(0), y(0)], [x(cols), y(0)], rest);
  d.line([x(0), y(rows)], [x(cols), y(rows)], rest);
  side(0, nth(path, 0)[1]);
  side(cols, nth(path, -1)[1]);
  return d;
}

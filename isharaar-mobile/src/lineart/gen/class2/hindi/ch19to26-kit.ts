/**
 * Helpers for the Class 2 Hindi (Sarangi) picture lessons and games, chapters 19 to 26: splitting a word into its
 * akshar blocks, finding a letter in a word, and drawing a big letter, a row of akshar blocks, a labelled card, a
 * speech bubble, an arrow, a tick, a cross, a rainbow and a few weather marks. Pure TypeScript on top of `Draw`.
 * A copy of the chapters 10 to 18 helpers (same names and behaviour), so the book looks alike all through while
 * each part of the book keeps its own file.
 *
 * Hindi is the language being learnt in this book, so a Hindi letter or word being taught is the same text in
 * both fields (`hi('छाता')`); only the explaining words are English in the `en` field.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { solve, type Pose } from '@/lineart/figure/rig';
import { arc, GROUND_Y, PERSON_HEIGHT, sidePose, type PersonLook, type SidePoseName } from '@/lineart/gen/figures';
import type { Bi, Pt, Role } from '@/lineart/scene';

export { face, heart, waves } from '@/lineart/gen/hindi/ch1-kit';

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

/** Splits a Hindi word into its written akshar blocks: मूली → मू, ली; पक्षी → प, क्षी; मेंढक → में, ढ, क. */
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

/** The first letter (वर्ण) of a word, with its nukta: डमरू → ड, ड़ → ड़. */
export function firstLetter(word: string): string {
  const chars = [...word];
  const first = chars[0] ?? '';
  return chars[1] === NUKTA ? first + NUKTA : first;
}

/**
 * Does the word have this letter anywhere? A letter is one or more characters (ड, ड़ = ड + nukta, क्ष = क + ् + ष).
 * ड is not ड़ (the dot below makes it another letter), and the क of क्ष is not a क on its own.
 */
export function hasLetter(word: string, letter: string): boolean {
  const chars = [...word];
  const want = [...letter];
  return chars.some((_, i) => {
    if (want.some((c, k) => chars[i + k] !== c)) {
      return false;
    }
    const next = chars[i + want.length];
    // A bare consonant must not be the start of a longer letter: ड before a nukta, क before a virama.
    return !(next === NUKTA || next === VIRAMA);
  });
}

/** A sign shown on its own, on a dotted circle as the book prints it: ◌ी, ◌ं. */
export const signOnCircle = (sign: string): string => '\u25CC' + sign;

/** The index of each akshar of a word that holds this letter. */
export const partsWithLetter = (word: string, letter: string): number[] =>
  akshars(word).flatMap((p, i) => (hasLetter(p, letter) ? [i] : []));

/** Does `word` begin with the shorter word `inner`, letter for letter (गुलाबी begins with गुलाब, then ी)? */
export function startsWithWord(word: string, inner: string): boolean {
  return word.length > inner.length && word.startsWith(inner);
}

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

/**
 * A rainbow: `bands` arcs around `c` (the centre of the bottom), the outer one of radius `r`, `gap` apart, drawn one
 * after another. With `numbers`, each band's number (1 = outermost) is written under its right foot, so the bands
 * can be named in a caption or a legend, not only seen.
 */
export function rainbow(d: Draw, c: Pt, r: number, bands: number, o: Opts & { gap?: number; numbers?: boolean; every?: number } = {}): Draw {
  const { gap = 12, numbers = false, every = 0.25, ...rest } = o;
  const start = rest.at ?? d.t;
  for (let i = 0; i < bands; i++) {
    const ri = r - i * gap;
    d.path(arc(c, ri, 180, 360, 24), { role: i % 2 === 0 ? 'accent' : 'primary', stroke: 3, ...rest, at: start + i * every });
    if (numbers) {
      d.text([c[0] + ri, c[1] + 16], String(i + 1), { size: 12, ...rest, role: 'ink', at: start + i * every + 0.1 });
    }
  }
  return d;
}

/** A zigzag of lightning from `top`, `h` tall. */
export function lightning(d: Draw, top: Pt, h = 40, o: Opts = {}): Draw {
  const [x, y] = top;
  return d.path(
    [
      [x, y],
      [x - h * 0.2, y + h * 0.45],
      [x + h * 0.08, y + h * 0.45],
      [x - h * 0.12, y + h],
    ],
    { role: 'accent', stroke: 3.5, ...o },
  );
}

/** Short wavy gust lines to the right of `at`: the wind blowing (drawn, never heard). */
export function gusts(d: Draw, at: Pt, o: Opts & { n?: number; len?: number } = {}): Draw {
  const { n = 3, len = 50, ...rest } = o;
  for (let i = 0; i < n; i++) {
    const y = at[1] + i * 14;
    const x0 = at[0] + (i % 2) * 10;
    d.path(
      [
        [x0, y],
        [x0 + len * 0.3, y - 4],
        [x0 + len * 0.6, y + 3],
        [x0 + len, y - 2],
      ],
      { role: 'grid', stroke: 2.5, ...rest },
    );
  }
  return d;
}

/** Three small "z" marks rising from `at`: someone is fast asleep. */
export function sleepZ(d: Draw, at: Pt, o: Opts = {}): Draw {
  [0, 1, 2].forEach(i => {
    const s = 5 + i * 2;
    const x = at[0] + i * 12;
    const y = at[1] - i * 14;
    d.path(
      [
        [x - s, y - s],
        [x + s, y - s],
        [x - s, y + s],
        [x + s, y + s],
      ],
      { role: 'grid', stroke: 2, ...o, at: (o.at ?? d.t) + i * 0.2 },
    );
  });
  return d;
}

/** Small tear drops falling from `at`: someone is crying. */
export function tears(d: Draw, at: Pt, o: Opts = {}): Draw {
  [0, 1].forEach(k => {
    const [x, y] = [at[0] + k * 5, at[1] + k * 10];
    d.path(
      [
        [x, y],
        [x - 3, y + 6],
        [x, y + 9],
        [x + 3, y + 6],
        [x, y],
      ],
      { role: 'primary', stroke: 2, ...o },
    );
  });
  return d;
}

/** Radiating marks around `at`: a loud roar, a cry or a flash, shown as lines (a sign drawn, never a sound to hear). */
export function burst(d: Draw, at: Pt, o: Opts & { r?: number; from?: number; to?: number } = {}): Draw {
  const { r = 14, from = -60, to = 60, ...rest } = o;
  for (let a = from; a <= to; a += 30) {
    const rad = (a * Math.PI) / 180;
    d.line([at[0] + r * Math.cos(rad), at[1] + r * Math.sin(rad)], [at[0] + (r + 10) * Math.cos(rad), at[1] + (r + 10) * Math.sin(rad)], {
      role: 'accent',
      stroke: 2.5,
      ...rest,
    });
  }
  return d;
}

/**
 * Where the near hand of `person(d, { at, pose, height, look, facing })` is, so a thing the kit cannot put in a hand
 * (a bat, a rag, a net) can be drawn there. Follows the kit's own placing: named poses stand on the ground (jump and
 * run stay in the air), and grown-ups are drawn from a shorter natural height.
 */
export function handAt(o: { at: Pt; pose: SidePoseName | Pose; height: number; look?: PersonLook; facing?: 'left' | 'right'; phase?: number }): Pt {
  const named = typeof o.pose === 'string';
  const pose = typeof o.pose === 'string' ? sidePose(o.pose, o.phase) : o.pose;
  const sk = solve(pose);
  let dy = 0;
  if (named && o.pose !== 'jump' && o.pose !== 'run') {
    const lowest = Math.max(...sk.legs.flatMap(l => [l.ankle[1], l.toe[1]]));
    dy = GROUND_Y - lowest;
  }
  const hand = sk.arms[0]?.hand ?? sk.shoulder;
  const k = o.height / (o.look === 'adult' || o.look === 'woman' ? PERSON_HEIGHT * 0.8 : PERSON_HEIGHT);
  const flip = o.facing === 'left' ? -1 : 1;
  return [o.at[0] + (hand[0] - 160) * k * flip, o.at[1] + (hand[1] + dy - GROUND_Y) * k];
}

/** The moon for a phase: -1 no moon (only a dashed outline), -0.5 thin, 0 half, 0.5 more than half, 1 full. `wane`
 * mirrors it (the lit side on the left). The lit part is filled lightly; the rest of the round is dashed. */
export function moonPhase(d: Draw, c: Pt, r: number, f: number, wane = false, o: { at?: number; role?: Role } = {}): void {
  const side = wane ? -1 : 1;
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2, dash: f < 1, at, dur: 0.3 });
  if (f <= -1) {
    return;
  }
  const n = 14;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (-90 + (180 * i) / n) * (Math.PI / 180);
    pts.push([c[0] + side * r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  for (let i = n; i >= 0; i--) {
    const a = (-90 + (180 * i) / n) * (Math.PI / 180);
    pts.push([c[0] - side * f * r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  d.poly(pts, { role: o.role ?? 'accent', fill: o.role ?? 'accent', fillOpacity: 0.55, stroke: 2, at, dur: 0.4 });
}

/**
 * Drawing helpers and word counts for Class 3 Maths (Maths Mela / गणित मेला) picture lessons and chapter games.
 * Pure TypeScript like the rest of the line-art kit: no React, no randomness, colours are roles.
 * Only the Class 3 Maths chapters use this file; the shared kit files are never changed.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, type Glyph } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });
export const same = (text: string | number): Bi => ({ en: String(text), hi: String(text) });

/** A quick check with the right answer put at `pos` among the wrong ones, so the index is never typed by hand. */
export function askAt(question: Bi, right: Bi, wrongs: readonly Bi[], pos: number, why: Bi): Check {
  const options = [...wrongs];
  const answer = pos % (wrongs.length + 1);
  options.splice(answer, 0, right);
  return { question, options, answer, why };
}

// ---------------------------------------------------------------------------------------------------
// Words: English letters and Hindi akshar (the Hindi book counts अक्षर, the English book counts letters).

/** The English letters of a word or name ("Forty Three" -> 10 letters; spaces and hyphens do not count). */
export const letters = (word: string): string[] => word.match(/[A-Za-z]/g) ?? [];
export const letterCount = (word: string): number => letters(word).length;

const VIRAMA = '\u094D';
const isConsonant = (ch: string): boolean => /[\u0915-\u0939\u0958-\u095F]/.test(ch);
const isVowel = (ch: string): boolean => /[\u0904-\u0914\u0960\u0961]/.test(ch);

/**
 * The akshar of a Hindi word, as the Hindi book counts them: a new akshar starts at every vowel letter and every
 * consonant that is not joined to the one before (by a virama). So सत्रह is स|त्र|ह (3) and तैंतालीस is तैं|ता|ली|स (4).
 */
export function akshars(word: string): string[] {
  const out: string[] = [];
  let prev = '';
  for (const ch of word) {
    if (isVowel(ch) || (isConsonant(ch) && prev !== VIRAMA)) {
      out.push(ch);
    } else if (out.length > 0 && ch.trim() !== '' && ch !== '-') {
      out[out.length - 1] += ch;
    }
    prev = ch;
  }
  return out;
}
export const aksharCount = (word: string): number => akshars(word).length;

/** How long a word is in each language: English letters, Hindi akshar. */
export const wordLength = (w: Bi): { en: number; hi: number } => ({ en: letterCount(w.en), hi: aksharCount(w.hi) });

/** A word split for counting: "E L E P H A N T" / "च म गा द ड़". */
export const spelled = (w: Bi): Bi => ({ en: letters(w.en).join(' ').toUpperCase(), hi: akshars(w.hi).join(' ') });

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** Hindi number names 1 to 99 (the Hindi book writes 87 as सतासी). */
const HI_NAMES =
  'एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सतासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे'.split(
    ' ',
  );

/** "forty-three", "two hundred and thirty-five" (1 to 999). */
export function nameEn(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const small = r < 20 ? ONES[r] ?? '' : `${TENS[Math.floor(r / 10)] ?? ''}${r % 10 ? `-${ONES[r % 10] ?? ''}` : ''}`;
  if (h === 0) {
    return small;
  }
  return r === 0 ? `${ONES[h] ?? ''} hundred` : `${ONES[h] ?? ''} hundred and ${small}`;
}

/** "तैंतालीस", "दो सौ पैंतीस" (1 to 999). */
export function nameHi(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const small = r === 0 ? '' : HI_NAMES[r - 1] ?? '';
  if (h === 0) {
    return small;
  }
  return `${HI_NAMES[h - 1] ?? ''} सौ${small ? ` ${small}` : ''}`;
}

export const numberName = (n: number): Bi => ({ en: nameEn(n), hi: nameHi(n) });

// ---------------------------------------------------------------------------------------------------
// Small shared drawings.

export interface BoxOpts {
  at?: number;
  hot?: boolean;
  size?: number;
  role?: Role;
  textRole?: Role;
  fill?: Role;
  fillOpacity?: number;
  dash?: boolean;
  hideAt?: number;
  stroke?: number;
  move?: Move;
}

/** A box with a word or number centred in it. A "hot" box is thick-edged and lightly filled (never colour alone). */
export function box(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: BoxOpts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + h], {
    role: o.hot ? 'accent' : (o.role ?? 'ink'),
    stroke: o.stroke ?? (o.hot ? 3.5 : 1.5),
    fill: o.hot ? 'glow' : o.fill,
    fillOpacity: o.hot ? 0.35 : (o.fillOpacity ?? 0.5),
    dash: o.dash,
    at,
    dur: 0.3,
    hideAt: o.hideAt,
    move: o.move,
  });
  const size = o.size ?? 16;
  if ((typeof text === 'string' ? text : text.en) !== '') {
    d.text([x + w / 2, y + h / 2 + size * 0.35], text, { size, role: o.textRole ?? 'ink', at: at + 0.1, dur: 0.2, hideAt: o.hideAt, move: o.move });
  }
}

/** A straight arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const stroke = o.stroke ?? 2;
  d.line(a, b, { ...o, role, stroke, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head = (da: number): Pt => [b[0] - 8 * Math.cos(ang + da), b[1] - 8 * Math.sin(ang + da)];
  d.path([head(0.45), b, head(-0.45)], { role, stroke, at: at + (o.dur ?? 0.5) - 0.1, dur: 0.15, hideAt: o.hideAt });
}

/** An ellipse as a closed path. */
export const ellipse = (c: Pt, rx: number, ry: number, n = 24): Pt[] => arc(c, rx, 0, 360, n, ry).slice(0, n);

// ---------------------------------------------------------------------------------------------------
// Marks (chapter 1, 3): upright strokes in groups of five, the way Deba and Deep mark the wall.

export interface MarksOpts {
  at?: number;
  /** Seconds between two marks appearing (default 0.05). */
  every?: number;
  h?: number;
  /** Space between two strokes of a group, and the extra gap between groups. */
  pitch?: number;
  gap?: number;
  /** Groups in one row before a new row starts. */
  perRow?: number;
  /** Marks in a group (default 5). */
  group?: number;
  rowGap?: number;
  role?: Role;
  stroke?: number;
}

/** Draws `n` marks starting at (x, y) (top of the first stroke). Returns the top point of every mark. */
export function marks(d: Draw, x: number, y: number, n: number, o: MarksOpts = {}): Pt[] {
  const h = o.h ?? 22;
  const pitch = o.pitch ?? 6;
  const gap = o.gap ?? 12;
  const perRow = o.perRow ?? 4;
  const rowGap = o.rowGap ?? 12;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.05;
  const size = o.group ?? 5;
  const groupW = (size - 1) * pitch + gap;
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / size);
    const row = Math.floor(g / perRow);
    const px = x + (g % perRow) * groupW + (i % size) * pitch;
    const py = y + row * (h + rowGap);
    d.line([px, py], [px, py + h], { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at: at + i * every, dur: 0.12 });
    out.push([px, py]);
  }
  return out;
}

/** Strikes out marks (a slanting stroke across each), one after another. */
export function strike(d: Draw, tops: readonly Pt[], o: { at?: number; every?: number; h?: number; role?: Role } = {}): void {
  const h = o.h ?? 22;
  const at = o.at ?? d.t;
  tops.forEach(([x, y], i) => {
    d.line([x - 4, y + h - 3], [x + 4, y + 3], { role: o.role ?? 'accent', stroke: 2.5, at: at + i * (o.every ?? 0.08), dur: 0.12 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Solids (chapter 2): drawn in a simple slanted view. (x, y) is the bottom-left corner of the front face for
// boxes, the centre of the bottom for round solids.

export interface SolidOpts {
  at?: number;
  dur?: number;
  role?: Role;
  stroke?: number;
  /** Fill role for the faces (default tint). */
  fill?: Role;
  /** Show the hidden back edges, dashed. */
  hidden?: boolean;
  hideAt?: number;
  move?: Move;
  dash?: boolean;
}

/** How far the back face sits from the front face, per unit of depth. */
export const DEPTH: Pt = [0.5, -0.4];
/** Round faces are drawn as ellipses this flat (height / width). */
export const ROUND_RY = 0.32;

export interface BoxCorners {
  front: [Pt, Pt, Pt, Pt];
  top: [Pt, Pt, Pt, Pt];
  side: [Pt, Pt, Pt, Pt];
  /** The hidden back face: bottom-left, bottom-right, top-right, top-left. */
  back: [Pt, Pt, Pt, Pt];
  /** The point on top of the box, centred (to stack something on it). */
  topCentre: Pt;
}

/** The corners of a box whose front face has its bottom-left corner at (x, y); no drawing. */
export function boxCorners(x: number, y: number, w: number, h: number, dep: number): BoxCorners {
  const ox = dep * DEPTH[0];
  const oy = dep * DEPTH[1];
  const fl: Pt = [x, y];
  const fr: Pt = [x + w, y];
  const tl: Pt = [x, y - h];
  const tr: Pt = [x + w, y - h];
  const btl: Pt = [x + ox, y - h + oy];
  const btr: Pt = [x + w + ox, y - h + oy];
  const bbr: Pt = [x + w + ox, y + oy];
  const bbl: Pt = [x + ox, y + oy];
  return {
    front: [tl, tr, fr, fl],
    top: [btl, btr, tr, tl],
    side: [tr, btr, bbr, fr],
    back: [bbl, bbr, btr, btl],
    topCentre: [x + w / 2 + ox / 2, y - h + oy / 2],
  };
}

export function cuboid(d: Draw, x: number, y: number, w: number, h: number, dep: number, o: SolidOpts = {}): BoxCorners {
  const b = boxCorners(x, y, w, h, dep);
  const [tl, , fr, fl] = b.front;
  const [bbl, bbr, btr, btl] = b.back;
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.5;
  const base = { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur, hideAt: o.hideAt, move: o.move, dash: o.dash } as const;
  const fill = o.fill ?? 'tint';
  const { front, top, side } = b;
  // an opaque underlay, so a solid drawn later in front hides what is behind it
  d.poly([fl, tl, btl, btr, bbr, fr], { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(front, { ...base, fill, fillOpacity: 0.25 });
  d.poly(top, { ...base, fill, fillOpacity: 0.5 });
  d.poly(side, { ...base, fill, fillOpacity: 0.75 });
  if (o.hidden) {
    d.path([bbl, bbr], { ...base, stroke: 1.5, dash: true });
    d.path([bbl, btl], { ...base, stroke: 1.5, dash: true });
    d.path([bbl, fl], { ...base, stroke: 1.5, dash: true });
  }
  return b;
}

export const cube = (d: Draw, x: number, y: number, s: number, o: SolidOpts = {}): BoxCorners => cuboid(d, x, y, s, s, s, o);

/** A cuboid whose bottom face is centred on `c` (to stand it on top of another solid). */
export const cuboidOn = (d: Draw, c: Pt, w: number, h: number, dep: number, o: SolidOpts = {}): BoxCorners =>
  cuboid(d, c[0] - w / 2 - (dep * DEPTH[0]) / 2, c[1] - (dep * DEPTH[1]) / 2, w, h, dep, o);
export const cubeOn = (d: Draw, c: Pt, s: number, o: SolidOpts = {}): BoxCorners => cuboidOn(d, c, s, s, s, o);

/** The 12 edges (9 seen, 3 hidden at the back) and 8 corners (7 seen, 1 hidden) of a drawn box. */
export function boxParts(b: BoxCorners): { edges: Array<[Pt, Pt]>; hiddenEdges: Array<[Pt, Pt]>; corners: Pt[]; hiddenCorner: Pt } {
  const [tl, tr, fr, fl] = b.front;
  const [bbl, bbr, btr, btl] = b.back;
  return {
    edges: [
      [tl, tr],
      [tr, fr],
      [fr, fl],
      [fl, tl],
      [tl, btl],
      [btl, btr],
      [btr, tr],
      [btr, bbr],
      [bbr, fr],
    ],
    hiddenEdges: [
      [bbl, bbr],
      [bbl, btl],
      [bbl, fl],
    ],
    corners: [tl, tr, fr, fl, btl, btr, bbr],
    hiddenCorner: bbl,
  };
}

/** A cylinder standing on its round face; (cx, y) is the centre of the bottom face. */
export function cylinder(d: Draw, cx: number, y: number, rx: number, h: number, o: SolidOpts = {}): { topCentre: Pt } {
  const ry = rx * ROUND_RY;
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.5;
  const base = { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur, hideAt: o.hideAt, move: o.move, dash: o.dash } as const;
  const top: Pt = [cx, y - h];
  const bottomFront = arc([cx, y], rx, 0, 180, 14, ry);
  const topFront = arc(top, rx, 0, 180, 14, ry);
  const body: Pt[] = [[cx + rx, y - h], ...bottomFront, [cx - rx, y - h], ...topFront.slice().reverse()];
  d.poly([...body, ...arc(top, rx, 180, 360, 14, ry)], { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(body, {
    ...base,
    noStroke: true,
    fill: o.fill ?? 'tint',
    fillOpacity: 0.45,
  });
  d.line([cx - rx, y - h], [cx - rx, y], base);
  d.line([cx + rx, y - h], [cx + rx, y], base);
  d.path(bottomFront, base);
  if (o.hidden) {
    d.path(arc([cx, y], rx, 180, 360, 14, ry), { ...base, stroke: 1.5, dash: true });
  }
  d.poly(ellipse(top, rx, ry), { ...base, fill: o.fill ?? 'tint', fillOpacity: 0.2 });
  return { topCentre: [cx, y - h] };
}

/** A cone standing on its round face; (cx, y) is the centre of the base. */
export function cone(d: Draw, cx: number, y: number, rx: number, h: number, o: SolidOpts = {}): { apex: Pt } {
  const ry = rx * ROUND_RY;
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.5;
  const base = { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur, hideAt: o.hideAt, move: o.move, dash: o.dash } as const;
  const apex: Pt = [cx, y - h];
  const front = arc([cx, y], rx, 0, 180, 14, ry);
  d.poly([apex, ...front], { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly([apex, ...front], { ...base, noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.45 });
  d.path([[cx - rx, y], apex, [cx + rx, y]], base);
  d.path(front, base);
  d.path(arc([cx, y], rx, 180, 360, 14, ry), { ...base, stroke: 1.5, dash: true });
  return { apex };
}

/** A ball: a circle with a dashed line round its middle. */
export function sphere(d: Draw, c: Pt, r: number, o: SolidOpts = {}): void {
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.5;
  const base = { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur, hideAt: o.hideAt, move: o.move, dash: o.dash } as const;
  d.circle(c, r, { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.circle(c, r, { ...base, fill: o.fill ?? 'tint', fillOpacity: 0.45 });
  d.path(arc(c, r, 0, 180, 14, r * 0.3), { ...base, stroke: 1.5 });
  d.path(arc(c, r, 180, 360, 14, r * 0.3), { ...base, stroke: 1.2, dash: true });
}

/** Pip positions of a die face (unit square, 0..1). */
export function pips(n: number): Pt[] {
  const c = 0.5;
  const lo = 0.25;
  const hi = 0.75;
  const table: Record<number, Pt[]> = {
    1: [[c, c]],
    2: [[lo, lo], [hi, hi]],
    3: [[lo, lo], [c, c], [hi, hi]],
    4: [[lo, lo], [hi, lo], [lo, hi], [hi, hi]],
    5: [[lo, lo], [hi, lo], [c, c], [lo, hi], [hi, hi]],
    6: [[lo, lo], [hi, lo], [lo, c], [hi, c], [lo, hi], [hi, hi]],
  };
  return table[n] ?? [];
}

/** Puts `n` pips on a face given by its corners (top-left, top-right, bottom-right, bottom-left). */
export function pipsOn(d: Draw, face: readonly [Pt, Pt, Pt, Pt], n: number, o: { at?: number; r?: number; role?: Role } = {}): void {
  const [a, b, , dd] = face;
  pips(n).forEach(([u, v]) => {
    const p: Pt = [a[0] + u * (b[0] - a[0]) + v * (dd[0] - a[0]), a[1] + u * (b[1] - a[1]) + v * (dd[1] - a[1])];
    d.circle(p, o.r ?? 3, { role: o.role ?? 'ink', fill: o.role ?? 'ink', fillOpacity: 1, stroke: 1, at: o.at ?? d.t, dur: 0.2 });
  });
}

/** A flat die face (a square) with its pips. */
export function dieFace(d: Draw, x: number, y: number, s: number, n: number, o: { at?: number; hot?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + s, y + s], { role: o.hot ? 'accent' : 'ink', stroke: o.hot ? 3.5 : 2, fill: o.hot ? 'glow' : 'tint', fillOpacity: 0.35, at, dur: 0.3 });
  pipsOn(d, [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], n, { at: at + 0.2, r: Math.max(2, s * 0.08) });
}

// ---------------------------------------------------------------------------------------------------
// Matchsticks and bundles (chapters 3, 6): a stick is a line with a round head.

export function stick(d: Draw, x: number, y: number, len = 34, o: { at?: number; role?: Role; hideAt?: number; stroke?: number } = {}): void {
  const at = o.at ?? d.t;
  d.line([x, y + 3], [x, y + len], { role: o.role ?? 'ink', stroke: o.stroke ?? 2, at, dur: 0.2, hideAt: o.hideAt });
  d.circle([x, y + 3], 2.4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at, dur: 0.2, hideAt: o.hideAt });
}

/** A bundle of ten sticks with a band round the middle; (x, y) is its top-left. Width about 22. */
export function bundle(d: Draw, x: number, y: number, len = 34, o: { at?: number; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  for (let i = 0; i < 10; i++) {
    stick(d, x + 2 + i * 2, y, len, { at: at + i * 0.01, hideAt: o.hideAt, stroke: 1.2 });
  }
  d.rect([x - 1, y + len * 0.45], [x + 23, y + len * 0.6], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.5, at: at + 0.15, dur: 0.2, hideAt: o.hideAt });
}

/** A bundle of a hundred (ten bundles tied together): a thick block of sticks with two bands. Width about 34. */
export function hundredBundle(d: Draw, x: number, y: number, len = 40, o: { at?: number; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y + 3], [x + 34, y + len], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at, dur: 0.25, hideAt: o.hideAt });
  for (let i = 1; i < 10; i++) {
    d.line([x + i * 3.4, y + 3], [x + i * 3.4, y + len], { role: 'ink', stroke: 1, at: at + 0.05, dur: 0.2, hideAt: o.hideAt });
  }
  d.rect([x, y], [x + 34, y + 5], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 1, at: at + 0.1, dur: 0.2, hideAt: o.hideAt });
  [0.35, 0.7].forEach(f =>
    d.rect([x - 2, y + len * f], [x + 36, y + len * f + 5], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.6, at: at + 0.2, dur: 0.2, hideAt: o.hideAt }),
  );
}

/** Hundreds, tens and ones of `n` as bundles and loose sticks, left to right from (x, y). Returns the right edge. */
export function sticksFor(d: Draw, n: number, x: number, y: number, o: { at?: number; every?: number; len?: number } = {}): number {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.15;
  const len = o.len ?? 36;
  let cx = x;
  let k = 0;
  for (let i = 0; i < h; i++, k++) {
    hundredBundle(d, cx, y, len + 4, { at: at + k * every });
    cx += 42;
  }
  for (let i = 0; i < t; i++, k++) {
    bundle(d, cx, y + 2, len, { at: at + k * every });
    cx += 27;
  }
  for (let i = 0; i < u; i++, k++) {
    stick(d, cx + 3, y + 2, len, { at: at + k * every });
    cx += 7;
  }
  return cx;
}

// ---------------------------------------------------------------------------------------------------
// Place-value blocks (chapter 6): a flat is a hundred, a rod is ten, a small square is one.

export function flat(d: Draw, x: number, y: number, s = 4, o: { at?: number; role?: Role } = {}): void {
  const at = o.at ?? d.t;
  const w = s * 10;
  d.rect([x, y], [x + w, y + w], { role: o.role ?? 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.25, at, dur: 0.3 });
  for (let i = 1; i < 10; i++) {
    d.line([x + i * s, y], [x + i * s, y + w], { role: 'grid', stroke: 1, at: at + 0.1, dur: 0.2 });
    d.line([x, y + i * s], [x + w, y + i * s], { role: 'grid', stroke: 1, at: at + 0.1, dur: 0.2 });
  }
}

export function rod(d: Draw, x: number, y: number, s = 4, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + s, y + s * 10], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.3, at, dur: 0.3 });
  for (let i = 1; i < 10; i++) {
    d.line([x, y + i * s], [x + s, y + i * s], { role: 'grid', stroke: 1, at: at + 0.1, dur: 0.2 });
  }
}

export function unit(d: Draw, x: number, y: number, s = 4, o: { at?: number } = {}): void {
  d.rect([x, y], [x + s, y + s], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.8, at: o.at ?? d.t, dur: 0.2 });
}

/** Flats, rods and units for `n`, left to right from (x, y) (top). Returns the right edge. */
export function blocksFor(d: Draw, n: number, x: number, y: number, o: { at?: number; every?: number; s?: number } = {}): number {
  const s = o.s ?? 4;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.12;
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  let cx = x;
  let k = 0;
  for (let i = 0; i < h; i++, k++) {
    flat(d, cx, y, s, { at: at + k * every });
    cx += s * 10 + 6;
  }
  for (let i = 0; i < t; i++, k++) {
    rod(d, cx, y, s, { at: at + k * every });
    cx += s + 4;
  }
  cx += t > 0 ? 2 : 0;
  for (let i = 0; i < u; i++, k++) {
    unit(d, cx, y + s * 10 - s - Math.floor(i / 5) * (s + 3), s, { at: at + k * every });
    cx += i % 5 === 4 ? -(4 * (s + 3)) : s + 3;
  }
  return cx;
}

// ---------------------------------------------------------------------------------------------------
// Bead string (ginladi), tens frame and number grid (chapter 4).

export interface Beads {
  at(v: number): Pt;
}

/**
 * A ginladi: beads for `from`..`to` on a string. Every ten beads change between filled and ring beads, so the tens
 * show without colour; a number is written under every tenth bead.
 */
export function ginladi(d: Draw, x0: number, x1: number, y: number, from: number, to: number, o: { at?: number; r?: number; labelEvery?: number } = {}): Beads {
  const at = o.at ?? d.t;
  const n = to - from;
  const step = (x1 - x0) / Math.max(1, n);
  const r = o.r ?? Math.min(5, step * 0.45);
  const pos = (v: number): Pt => [x0 + (v - from) * step, y];
  d.line([x0 - 10, y], [x1 + 10, y], { role: 'grid', stroke: 2, at, dur: 0.4 });
  const every = o.labelEvery ?? 10;
  for (let v = from; v <= to; v++) {
    const tenth = Math.floor((v - 1) / 10) % 2 === 0;
    d.circle(pos(v), r, { role: tenth ? 'primary' : 'accent', fill: tenth ? 'primary' : undefined, fillOpacity: 0.85, stroke: 1.5, at: at + 0.2, dur: 0.3 });
    if (v % every === 0 || v === from || v === to) {
      d.text([pos(v)[0], y + r + 15], String(v), { size: 12, at: at + 0.3, dur: 0.2 });
    }
  }
  return { at: pos };
}

/** A tens frame (2 rows of 5) at (x, y); `a` counters drawn filled, then `b` counters drawn as rings. */
export function tensFrame(d: Draw, x: number, y: number, a: number, b = 0, o: { at?: number; cell?: number; every?: number } = {}): void {
  const cell = o.cell ?? 22;
  const at = o.at ?? d.t;
  d.rect([x, y], [x + cell * 5, y + cell * 2], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  for (let c = 1; c < 5; c++) {
    d.line([x + c * cell, y], [x + c * cell, y + cell * 2], { role: 'ink', stroke: 1.5, at, dur: 0.3 });
  }
  d.line([x, y + cell], [x + cell * 5, y + cell], { role: 'ink', stroke: 1.5, at, dur: 0.3 });
  for (let i = 0; i < Math.min(10, a + b); i++) {
    const c: Pt = [x + (i % 5) * cell + cell / 2, y + Math.floor(i / 5) * cell + cell / 2];
    const filled = i < a;
    d.circle(c, cell * 0.32, {
      role: filled ? 'primary' : 'accent',
      fill: filled ? 'primary' : undefined,
      fillOpacity: 0.85,
      stroke: filled ? 1.5 : 3,
      at: at + 0.3 + i * (o.every ?? 0.08),
      dur: 0.2,
    });
  }
}

/** Cells of a number grid: rows of `cols` numbers, the lowest row at the bottom (as on the book's grid). */
export function numberGrid(
  d: Draw,
  x: number,
  y: number,
  firstRowStart: number,
  rows: number,
  o: { cols?: number; cell?: number; at?: number; hot?: readonly number[]; size?: number; hide?: readonly number[] } = {},
): (v: number) => Pt {
  const cols = o.cols ?? 10;
  const cell = o.cell ?? 24;
  const at = o.at ?? d.t;
  const pos = (v: number): Pt => {
    const k = v - firstRowStart;
    const r = Math.floor(k / cols);
    const c = k % cols;
    return [x + c * cell + cell / 2, y + (rows - 1 - r) * cell + cell / 2];
  };
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = firstRowStart + r * cols + c;
      const [cx, cy] = pos(v);
      const hot = o.hot?.includes(v);
      d.rect([cx - cell / 2, cy - cell / 2], [cx + cell / 2, cy + cell / 2], {
        role: hot ? 'accent' : 'grid',
        stroke: hot ? 3 : 1,
        fill: hot ? 'glow' : undefined,
        fillOpacity: 0.4,
        at: at + (hot ? 0.4 : 0),
        dur: 0.2,
      });
      if (!o.hide?.includes(v)) {
        d.text([cx, cy + 4.5], String(v), { size: o.size ?? 12, at: at + 0.1, dur: 0.2 });
      }
    }
  }
  return pos;
}

// ---------------------------------------------------------------------------------------------------
// Sweets, plates, notes (chapters 4, 7).

export type Sweet = 'laddoo' | 'kaju' | 'jalebi' | 'peda' | 'balushahi';

export function sweet(d: Draw, kind: Sweet, c: Pt, r = 8, o: { at?: number; hideAt?: number; move?: Move; dash?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const base = { at, dur: 0.25, hideAt: o.hideAt, move: o.move, dash: o.dash };
  switch (kind) {
    case 'laddoo':
      d.circle(c, r, { ...base, role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.45 });
      d.circle([c[0] - r * 0.3, c[1] - r * 0.25], r * 0.18, { ...base, role: 'accent', stroke: 1.2 });
      break;
    case 'kaju':
      d.poly([[c[0], c[1] - r], [c[0] + r * 1.2, c[1]], [c[0], c[1] + r], [c[0] - r * 1.2, c[1]]], { ...base, role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8 });
      break;
    case 'jalebi': {
      const pts: Pt[] = Array.from({ length: 30 }, (_, i) => {
        const a = (i / 29) * Math.PI * 4.2;
        const rr = r * (0.2 + (0.8 * i) / 29);
        return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)] as Pt;
      });
      d.path(pts, { ...base, role: 'accent', stroke: 3 });
      break;
    }
    case 'peda':
      d.circle(c, r, { ...base, role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.9 });
      d.circle(c, r * 0.3, { ...base, role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.6 });
      break;
    case 'balushahi':
      d.circle(c, r, { ...base, role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.5 });
      d.path(arc(c, r * 0.55, 200, 340, 8), { ...base, role: 'accent', stroke: 1.5 });
      break;
  }
}

/** A plate seen from the side (two flat ellipses). */
export function plate(d: Draw, c: Pt, rx = 26, o: { at?: number; hot?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.poly(ellipse(c, rx, rx * 0.32), { role: o.hot ? 'accent' : 'ink', stroke: o.hot ? 3 : 2, fill: 'tint', fillOpacity: 0.4, at, dur: 0.3 });
  d.poly(ellipse(c, rx * 0.65, rx * 0.2), { role: 'grid', stroke: 1, at, dur: 0.3 });
}

/** A rupee note with its value written on it. */
export function note(d: Draw, x: number, y: number, value: number, o: { at?: number; w?: number; hot?: boolean } = {}): void {
  const w = o.w ?? 56;
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + w * 0.48], { role: o.hot ? 'accent' : 'primary', stroke: o.hot ? 3 : 2, fill: 'primary', fillOpacity: 0.15, at, dur: 0.3 });
  d.circle([x + w * 0.8, y + w * 0.24], w * 0.1, { role: 'primary', stroke: 1.2, at, dur: 0.3 });
  d.text([x + w * 0.4, y + w * 0.24 + 5], `₹${value}`, { size: 14, role: 'ink', at: at + 0.1, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Things the shared kit does not draw (glyphs in a -1..1 box, y down; see `glyph` in lineart/gen/figures.ts).

const rot = (p: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

export const MELA_GLYPHS = {
  tv: p => {
    p.line([[-0.95, -0.75], [0.95, -0.75], [0.95, 0.5], [-0.95, 0.5]], 'ink', 3, true);
    p.line([[-0.75, -0.57], [0.75, -0.57], [0.75, 0.32], [-0.75, 0.32]], 'primary', 2, true, 'primary');
    p.line([[-0.35, 0.5], [-0.55, 0.9]], 'ink', 3);
    p.line([[0.35, 0.5], [0.55, 0.9]], 'ink', 3);
  },
  lamp: p => {
    p.line([[-0.4, -0.95], [0.4, -0.95], [0.7, -0.2], [-0.7, -0.2]], 'accent', 3, true, 'accent');
    p.line([[0, -0.2], [0, 0.8]], 'ink', 3);
    p.line([[-0.5, 0.9], [0.5, 0.9]], 'ink', 4);
  },
  clock: p => {
    p.ring([0, 0], 0.9, 'ink', 3);
    [0, 90, 180, 270].forEach(a => p.line([rot([0, -0.72], a), rot([0, -0.85], a)], 'ink', 2.5));
    p.line([[0, 0], [0, -0.6]], 'ink', 3);
    p.line([[0, 0], [0.42, 0.1]], 'ink', 3);
  },
  fan: p => {
    p.line([[0, -1], [0, -0.35]], 'ink', 3);
    [90, 210, 330].forEach(a => p.line([rot([0.15, -0.08], a), rot([0.95, -0.12], a), rot([0.95, 0.12], a), rot([0.15, 0.08], a)].map(q => [q[0], q[1] - 0.2] as Pt), 'primary', 2.5, true, 'primary'));
    p.ring([0, -0.2], 0.17, 'ink', 3, true);
  },
  chair: p => {
    p.line([[-0.5, -0.95], [-0.5, 0.1], [0.5, 0.1]], 'ink', 3.5);
    p.line([[-0.5, 0.1], [-0.5, 0.95]], 'ink', 3);
    p.line([[0.5, 0.1], [0.5, 0.95]], 'ink', 3);
    p.line([[-0.5, -0.6], [-0.2, -0.6]], 'ink', 2);
  },
  pillow: p => {
    p.line([[-0.95, -0.45], [0, -0.32], [0.95, -0.45], [0.82, 0], [0.95, 0.45], [0, 0.32], [-0.95, 0.45], [-0.82, 0]], 'ink', 3, true, 'tint');
  },
  blanket: p => {
    p.line([[-0.9, -0.6], [0.9, -0.6], [0.9, 0.6], [-0.9, 0.6]], 'ink', 3, true, 'tint');
    [-0.3, 0.1, 0.5].forEach(y => p.line([[-0.9, y], [0.9, y]], 'primary', 2));
  },
  plane: p => {
    p.line([[-1, -0.05], [-0.7, -0.2], [0.75, -0.2], [1, 0], [0.75, 0.15], [-0.7, 0.15]], 'ink', 3, true);
    p.line([[-0.1, -0.15], [0.25, -0.75], [0.4, -0.75], [0.25, -0.15]], 'ink', 2.5, true);
    p.line([[-0.1, 0.1], [0.25, 0.7], [0.4, 0.7], [0.25, 0.1]], 'ink', 2.5, true);
    p.line([[-0.85, -0.12], [-0.95, -0.55], [-0.7, -0.55], [-0.6, -0.2]], 'ink', 2.5);
  },
  spider: p => {
    p.ring([0, 0.05], 0.38, 'ink', 3, true);
    p.ring([0, -0.45], 0.2, 'ink', 3, true);
    [-1, 1].forEach(s =>
      [-0.25, -0.05, 0.15, 0.35].forEach((y, i) => p.line([[0.3 * s, y], [0.7 * s, y - 0.35 + i * 0.12], [0.95 * s, y + 0.25 + i * 0.12]], 'ink', 2)),
    );
  },
  auto: p => {
    p.line([[-0.95, 0.45], [-0.95, -0.2], [-0.6, -0.75], [0.55, -0.75], [0.75, -0.2], [0.95, 0.05], [0.95, 0.45]], 'ink', 3, true, 'accent');
    p.line([[-0.55, -0.6], [0.45, -0.6], [0.6, -0.2], [-0.55, -0.2]], 'ink', 2, true);
    p.ring([-0.55, 0.62], 0.28, 'ink', 3);
    p.ring([0.6, 0.62], 0.28, 'ink', 3);
  },
  rakhi: p => {
    p.line([[-1, 0.1], [-0.35, 0]], 'accent', 2.5);
    p.line([[0.35, 0], [1, 0.1]], 'accent', 2.5);
    for (let i = 0; i < 6; i++) {
      p.ring(rot([0, -0.28], i * 60), 0.2, 'primary', 2);
    }
    p.ring([0, 0], 0.16, 'accent', 2.5, true);
  },
} satisfies Record<string, Glyph>;

export type MelaThing = keyof typeof MELA_GLYPHS;

/** Draws one of the things above, centred on `at` (`size` is half its width). */
export const melaThing = (d: Draw, name: MelaThing, at: Pt, size = 18, o: { start?: number; hideAt?: number; move?: Move } = {}): void => {
  glyph(d, MELA_GLYPHS[name], { at, size, ...o });
};

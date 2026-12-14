import type { Draw } from '@/lineart/draw';
import { FIT, equation, regularPolygon } from '@/lineart/gen/shapes';
import { rotatePoint } from '@/lineart/geometry';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import { both, type Bi, type Pt, type Role } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 1: Patterns in Mathematics (Hindi book `fhgp101`). Every number in a picture is
 * computed from the sequences below; `__tests__/lineart/chapter1.test.ts` checks them against Tables 1-3.
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// The sequences of Table 1 (and the hexagonal numbers of 1.3), as rules.

const virahanka = (n: number): number[] => {
  const out: number[] = [];
  let [a, b] = [1, 2];
  for (let i = 0; i < n; i++) {
    out.push(a);
    [a, b] = [b, a + b];
  }
  return out;
};

/** The i-th term (i from 0) of each sequence in the chapter. */
export const RULES = {
  ones: () => 1,
  counting: (i: number) => i + 1,
  odd: (i: number) => 2 * i + 1,
  even: (i: number) => 2 * i + 2,
  triangular: (i: number) => ((i + 1) * (i + 2)) / 2,
  square: (i: number) => (i + 1) ** 2,
  cube: (i: number) => (i + 1) ** 3,
  virahanka: (i: number) => virahanka(i + 1)[i] ?? 0,
  powersOf2: (i: number) => 2 ** i,
  powersOf3: (i: number) => 3 ** i,
  hexagonal: (i: number) => 3 * i * (i + 1) + 1,
} as const;

export type SequenceName = keyof typeof RULES;

/** The first `n` terms of a sequence. */
export const first = (name: SequenceName, n: number): number[] => Array.from({ length: n }, (_, i) => RULES[name](i));

/** 1, 1 + 3, 1 + 3 + 5... : the running totals of a list. */
export const runningSums = (xs: readonly number[]): number[] => xs.map((_, i) => xs.slice(0, i + 1).reduce((s, x) => s + x, 0));

/** 1 + 2 + ... + n + ... + 2 + 1 (adding "up and down"). */
export const upAndDown = (n: number): number => {
  const up = first('counting', n);
  return [...up, ...up.slice(0, -1).reverse()].reduce((s, x) => s + x, 0);
};

/** Lines in a complete graph on n dots: every dot joined to every other dot. */
export const completeGraphLines = (n: number): number => (n * (n - 1)) / 2;

/** Small triangles in a stacked triangle with n rows: row r holds 2r - 1 of them. */
export const stackedTriangles = (n: number): number => runningSums(first('odd', n))[n - 1] ?? 0;

/** Line segments in the Koch snowflake after `level` speed bumps. */
export const kochSegments = (level: number): number => 3 * 4 ** level;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers (dots, isometric cubes, the Koch snowflake).

type W = readonly [number, number];

/** Centres of `n` equal columns across a span of the scene. */
const columns = (n: number, x0: number = FIT.x, x1: number = FIT.x + FIT.w): number[] =>
  Array.from({ length: n }, (_, i) => x0 + ((x1 - x0) * (i + 0.5)) / n);

const at = (xs: readonly number[], i: number): number => xs[i] ?? 0;

/** World points (unit spacing) scaled by `gap` with their bounding box centred on (cx, cy). */
function layout(pts: readonly W[], cx: number, cy: number, gap: number): Pt[] {
  const xs = pts.map(p => p[0]);
  const ys = pts.map(p => p[1]);
  const mx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const my = (Math.min(...ys) + Math.max(...ys)) / 2;
  return pts.map(([x, y]) => [cx + (x - mx) * gap, cy + (y - my) * gap] as Pt);
}

/** Half the height of a laid-out group (for placing a label under it). */
const halfHeight = (pts: readonly W[], gap: number): number => ((Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1]))) * gap) / 2;

const rowDots = (n: number): W[] => Array.from({ length: n }, (_, i) => [i, 0] as const);
/** n dots in two rows of pairs; an odd one out sits alone at the end of the top row. */
const pairDots = (n: number): W[] => Array.from({ length: n }, (_, i) => [Math.floor(i / 2), i % 2 === 0 ? 1 : 0] as const);
const triDots = (rows: number): W[] => {
  const out: W[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= r; c++) {
      out.push([c - r / 2, r * 0.87]);
    }
  }
  return out;
};
const squareDots = (n: number): W[] => Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)] as const);
/** Hexagonal dots with k rings (k = 1 is one dot), centre first, ring by ring. */
export function hexDots(k: number): Array<{ p: W; ring: number }> {
  const out: Array<{ p: W; ring: number }> = [];
  for (let q = -(k - 1); q <= k - 1; q++) {
    for (let r = -(k - 1); r <= k - 1; r++) {
      const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
      if (ring <= k - 1) {
        out.push({ p: [q + r / 2, r * 0.866], ring });
      }
    }
  }
  return out.sort((a, b) => a.ring - b.ring);
}

/** Filled dots that pop in one after another. */
function dots(d: Draw, pts: readonly Pt[], o: { at?: number; every?: number; r?: number; role?: Role } = {}): void {
  const t0 = o.at ?? d.t;
  const role = o.role ?? 'ink';
  pts.forEach((p, i) => d.circle(p, o.r ?? 3.5, { role, fill: role, fillOpacity: 1, stroke: 1, at: t0 + i * (o.every ?? 0.03), dur: 0.2 }));
}

/** A number (or word) under a picture. */
const label = (d: Draw, x: number, y: number, text: string | Bi, t: number, role: Role = 'ink', size = 16): void => {
  d.text([x, y], text, { size, role, at: t, dur: 0.3 });
};

const C30 = Math.cos(Math.PI / 6);

/**
 * A box of nx x ny x nz unit cubes seen from a corner (isometric), its bounding box centred on (cx, cy),
 * `u` scene units per cube. Draws the three faces you can see, with the grid of small cubes on each.
 * Returns the bottom of the drawing.
 */
function isoBox(d: Draw, cx: number, cy: number, n: readonly [number, number, number], u: number, t: number, o: { outline?: boolean } = {}): number {
  const [nx, ny, nz] = n;
  const ox = cx - ((nx - ny) / 2) * u * C30;
  const oy = cy - (((nx + ny) * 0.5 - nz) / 2) * u;
  const P = (x: number, y: number, z: number): Pt => [ox + (x - y) * u * C30, oy + (x + y) * u * 0.5 - z * u];
  const faces: Array<{ pts: Pt[]; fill: Role; opacity: number }> = [
    { pts: [P(0, 0, nz), P(nx, 0, nz), P(nx, ny, nz), P(0, ny, nz)], fill: 'tint', opacity: 0.7 },
    { pts: [P(nx, 0, nz), P(nx, ny, nz), P(nx, ny, 0), P(nx, 0, 0)], fill: 'primary', opacity: 0.3 },
    { pts: [P(0, ny, nz), P(nx, ny, nz), P(nx, ny, 0), P(0, ny, 0)], fill: 'accent', opacity: 0.3 },
  ];
  faces.forEach(f => d.poly(f.pts, { role: 'ink', stroke: 2, fill: f.fill, fillOpacity: f.opacity, at: t, dur: 0.5 }));
  const g = { role: 'ink' as Role, stroke: 1, at: t + 0.4, dur: 0.3 };
  for (let i = 1; i < nx; i++) {
    d.path([P(i, 0, nz), P(i, ny, nz), P(i, ny, 0)], g);
  }
  for (let j = 1; j < ny; j++) {
    d.path([P(0, j, nz), P(nx, j, nz), P(nx, j, 0)], g);
  }
  for (let k = 1; k < nz; k++) {
    d.path([P(nx, 0, k), P(nx, ny, k), P(0, ny, k)], g);
  }
  if (o.outline) {
    d.poly([P(0, 0, nz), P(nx, 0, nz), P(nx, 0, 0), P(nx, ny, 0), P(0, ny, 0), P(0, ny, nz)], { role: 'accent', stroke: 4, dash: true, at: t + 0.8, dur: 0.8 });
  }
  return P(nx, ny, 0)[1];
}

/** The Koch snowflake after `level` speed bumps, as a closed polygon around (cx, cy) of the given width. */
export function koch(level: number, cx = 0, cy = 0, width = 1): Pt[] {
  const h = (width * Math.sqrt(3)) / 2;
  // The triangle's centre sits at (cx, cy), so the snowflake (which grows evenly on every side) stays centred.
  let pts: Pt[] = [
    [cx - width / 2, cy + h / 3],
    [cx, cy - (2 * h) / 3],
    [cx + width / 2, cy + h / 3],
  ];
  for (let l = 0; l < level; l++) {
    const next: Pt[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length] ?? a;
      const third: Pt = [(b[0] - a[0]) / 3, (b[1] - a[1]) / 3];
      const p1: Pt = [a[0] + third[0], a[1] + third[1]];
      const p3: Pt = [a[0] + 2 * third[0], a[1] + 2 * third[1]];
      // Corners are listed clockwise on screen, so turning a side by -60 degrees points the bump outwards.
      const peak = rotatePoint(p3, p1, -60);
      next.push(a, p1, peak, p3);
    });
    pts = next;
  }
  return pts;
}

/** A speed-bump arc label row: arcs from each number to the next with a short note under each arc. */
function stepArcs(d: Draw, xs: readonly number[], y: number, notes: ReadonlyArray<string | Bi>, t: number, role: Role = 'accent'): void {
  notes.forEach((note, i) => {
    const a = at(xs, i) + 7;
    const b = at(xs, i + 1) - 7;
    const arc: Pt[] = Array.from({ length: 11 }, (_, k) => [a + ((b - a) * k) / 10, y + 9 * Math.sin((Math.PI * k) / 10)] as Pt);
    d.path(arc, { role, stroke: 2, at: t + i * 0.35, dur: 0.3 });
    d.text([(a + b) / 2, y + 27], note, { size: 14, role, at: t + i * 0.35 + 0.2, dur: 0.2 });
  });
}

/** A row of terms of a sequence, written out, with "..." after them. */
function termRow(d: Draw, values: readonly number[], y: number, t: number, o: { size?: number; every?: number; role?: Role; x0?: number; x1?: number } = {}): number[] {
  const xs = columns(values.length + 1, o.x0, o.x1);
  values.forEach((v, i) => d.text([at(xs, i), y], String(v), { size: o.size ?? 18, role: o.role ?? 'ink', at: t + i * (o.every ?? 0.3), dur: 0.3 }));
  d.text([at(xs, values.length), y], '...', { size: o.size ?? 18, at: t + values.length * (o.every ?? 0.3), dur: 0.3 });
  return xs;
}

/** Lines of working, "1 + 3 = 4", with every "=" in one column and the result in the accent role. */
function sumTable(d: Draw, rows: ReadonlyArray<{ lhs: string; rhs: number }>, x: number, y0: number, dy: number, t: number, size = 16): void {
  rows.forEach((r, i) => {
    const y = y0 + i * dy;
    d.text([x - 6, y], r.lhs, { size, anchor: 'end', at: t + i * 0.5, dur: 0.3 });
    d.text([x, y], `= ${r.rhs}`, { size, anchor: 'start', role: 'accent', at: t + i * 0.5 + 0.25, dur: 0.3 });
  });
}

const plus = (xs: readonly number[]): string => xs.join(' + ');
const tight = (xs: readonly number[]): string => xs.join('+');

// ---------------------------------------------------------------------------------------------------
// Sections, in book order.

const SECTION = {
  what: 'what-is-maths',
  numbers: 'patterns-in-numbers',
  pictures: 'visualising-sequences',
  relations: 'relations-among-sequences',
  shapes: 'patterns-in-shapes',
  links: 'relation-to-number-sequences',
} as const;

// 1.1 What is mathematics? ----------------------------------------------------------------------------

/** The bead pattern: three shapes that repeat. */
export const BEADS = ['circle', 'triangle', 'square'] as const;
export const BEADS_SHOWN = 6;
const BEAD_NAMES: Record<(typeof BEADS)[number], Bi> = {
  circle: { en: 'circle', hi: 'वृत्त' },
  triangle: { en: 'triangle', hi: 'त्रिभुज' },
  square: { en: 'square', hi: 'वर्ग' },
};

function bead(d: Draw, kind: (typeof BEADS)[number], c: Pt, r: number, t: number, o: { dash?: boolean } = {}): void {
  const style = { role: 'ink' as Role, stroke: 2.5, fill: (kind === 'circle' ? 'primary' : kind === 'triangle' ? 'accent' : 'tint') as Role, fillOpacity: 0.6, at: t, dur: 0.4, dash: o.dash };
  if (kind === 'circle') {
    d.circle(c, r, style);
  } else if (kind === 'triangle') {
    d.poly([[c[0], c[1] - r], [c[0] + r * 1.05, c[1] + r * 0.75], [c[0] - r * 1.05, c[1] + r * 0.75]], style);
  } else {
    d.rect([c[0] - r * 0.85, c[1] - r * 0.85], [c[0] + r * 0.85, c[1] + r * 0.85], style);
  }
}

const whatIsMaths: Lesson = {
  id: 'ch1-what-is-maths',
  section: SECTION.what,
  title: cap('Maths is the search for patterns', 'गणित पैटर्नों की खोज है'),
  steps: [
    step(
      'around-us',
      cap(
        'Patterns are all around us: in nature, in our homes and in the sky. Maths looks for patterns, and asks why they happen.',
        'पैटर्न हमारे चारों ओर हैं: प्रकृति में, घरों में और आकाश में। गणित पैटर्न खोजता है और पूछता है कि वे क्यों बनते हैं।',
      ),
      d => {
        const xs = columns(3);
        const y = 92;
        // A flower: six petals round a centre.
        const f: Pt = [at(xs, 0), y];
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          d.circle([f[0] + 20 * Math.cos(a), f[1] + 20 * Math.sin(a)], 12, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: 0.2 + i * 0.15, dur: 0.3 });
        }
        d.circle(f, 9, { role: 'accent', fill: 'accent', fillOpacity: 0.8, stroke: 2, at: 1.1, dur: 0.3 });
        // A brick wall: every other row shifted by half a brick.
        const wx = at(xs, 1) - 40;
        for (let r = 0; r < 4; r++) {
          const shift = r % 2 === 0 ? 0 : 10;
          for (let c = -1; c < 4; c++) {
            const x0 = Math.max(wx, wx + shift + c * 20);
            const x1 = Math.min(wx + 80, wx + shift + (c + 1) * 20);
            if (x1 - x0 > 1) {
              d.rect([x0, y - 32 + r * 16], [x1, y - 16 + r * 16], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.2, at: 1.4 + r * 0.25, dur: 0.3 });
            }
          }
        }
        // The sky: the sun with its rays.
        const s: Pt = [at(xs, 2), y];
        d.circle(s, 16, { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: 2.6, dur: 0.4 });
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          d.line([s[0] + 23 * Math.cos(a), s[1] + 23 * Math.sin(a)], [s[0] + 35 * Math.cos(a), s[1] + 35 * Math.sin(a)], { role: 'accent', stroke: 2.5, at: 2.9 + i * 0.08, dur: 0.15 });
        }
        label(d, at(xs, 0), 160, { en: 'nature', hi: 'प्रकृति' }, 1.2);
        label(d, at(xs, 1), 160, { en: 'home', hi: 'घर' }, 2.3);
        label(d, at(xs, 2), 160, { en: 'sky', hi: 'आकाश' }, 3.6);
      },
      ['pattern', 'nature', 'maths'],
    ),
    step(
      'next',
      cap(
        'Look at the beads: circle, triangle, square, and then the same again. The pattern repeats by a rule. What comes next?',
        'मोतियों को देखिए: वृत्त, त्रिभुज, वर्ग, और फिर वही दोबारा। पैटर्न एक नियम से दोहराता है। आगे क्या आएगा?',
      ),
      d => {
        const xs = columns(BEADS_SHOWN + 1);
        const y = 100;
        d.line([FIT.x, y], [FIT.x + FIT.w, y], { role: 'grid', stroke: 2, dur: 0.6 });
        for (let i = 0; i < BEADS_SHOWN; i++) {
          bead(d, BEADS[i % BEADS.length] ?? 'circle', [at(xs, i), y], 15, 0.5 + i * 0.4);
        }
        const last = at(xs, BEADS_SHOWN);
        d.circle([last, y], 17, { role: 'accent', stroke: 2.5, dash: true, at: 3.1, dur: 0.4 });
        d.text([last, y + 7], '?', { size: 20, role: 'accent', at: 3.3 });
        [0, 3].forEach((s, k) => d.path([[at(xs, s) - 16, y + 30], [at(xs, s) - 16, y + 36], [at(xs, s + 2) + 16, y + 36], [at(xs, s + 2) + 16, y + 30]], { role: 'primary', stroke: 2, at: 3.6 + k * 0.4, dur: 0.4 }));
      },
      ['pattern', 'rule', 'shape'],
      {
        question: { en: 'Which shape comes next?', hi: 'आगे कौन-सी आकृति आएगी?' },
        options: BEADS.map(b => BEAD_NAMES[b]),
        answer: BEADS_SHOWN % BEADS.length,
        why: { en: 'After the square the pattern starts again with a circle.', hi: 'वर्ग के बाद पैटर्न फिर से वृत्त से शुरू होता है।' },
      },
    ),
  ],
};

// 1.2 Patterns in numbers -----------------------------------------------------------------------------

/** A number line from 0 to `max` (labels every unit) on which `values` are marked and joined by jumps. */
function jumpsOnLine(d: Draw, max: number, values: readonly number[], t: number, o: { role?: Role; faint?: readonly number[]; note?: string } = {}): void {
  const y = 140;
  const x0 = FIT.x;
  const x1 = FIT.x + FIT.w;
  const X = (v: number) => x0 + ((x1 - x0) * v) / max;
  d.line([x0, y], [x1, y], { role: 'ink', stroke: 2.5, at: t, dur: 0.5 });
  for (let v = 0; v <= max; v++) {
    d.line([X(v), y - 4], [X(v), y + 4], { role: 'ink', stroke: 2, at: t + 0.2, dur: 0.1 });
    // A long line has no room for every number: write only 0 and the numbers of the sequence.
    if (max <= 10 || v === 0 || values.includes(v)) {
      d.text([X(v), y + 22], String(v), { size: 14, at: t + 0.3, dur: 0.2 });
    }
  }
  const role = o.role ?? 'primary';
  (o.faint ?? []).forEach(v => d.circle([X(v), y], 3.5, { role: 'grid', fill: 'grid', fillOpacity: 1, stroke: 1, at: t + 0.4, dur: 0.2 }));
  values.forEach((v, i) => {
    const s = t + 0.6 + i * 0.45;
    d.circle([X(v), y], 6, { role, fill: role, fillOpacity: 1, stroke: 1, at: s, dur: 0.2 });
    const next = values[i + 1];
    if (next !== undefined) {
      const arc: Pt[] = Array.from({ length: 13 }, (_, k) => [X(v) + ((X(next) - X(v)) * k) / 12, y - 8 - 22 * Math.sin((Math.PI * k) / 12)] as Pt);
      d.path(arc, { role, stroke: 2.5, at: s + 0.1, dur: 0.35 });
      if (o.note) {
        d.text([(X(v) + X(next)) / 2, y - 38], o.note, { size: 14, role, at: s + 0.35, dur: 0.2 });
      }
    }
  });
}

/** How many terms of each Table 1 sequence the pictures write out. */
const SHOWN = 7;

const numberSequences: Lesson = {
  id: 'ch1-number-sequences',
  section: SECTION.numbers,
  title: cap('Number sequences', 'संख्या अनुक्रम'),
  steps: [
    step(
      'counting',
      cap(
        'A number sequence is a list of numbers made by a rule. All 1s: 1, 1, 1... Counting numbers 1, 2, 3, 4... add 1 each time.',
        'संख्या अनुक्रम एक नियम से बनी संख्याओं की सूची है। सभी 1: 1, 1, 1... गणन संख्याएँ 1, 2, 3, 4... में हर बार 1 जुड़ता है।',
      ),
      d => {
        termRow(d, first('ones', SHOWN), 50, 0, { role: 'accent', every: 0.15 });
        jumpsOnLine(d, 8, first('counting', SHOWN), 1.4, { note: '+1' });
      },
      ['number', 'series', 'rule', 'natural number'],
    ),
    step(
      'odd',
      cap(
        'Odd numbers: 1, 3, 5, 7, 9... Start at 1 and jump 2 each time.',
        'विषम संख्याएँ: 1, 3, 5, 7, 9... 1 से शुरू करके हर बार 2 की छलाँग लगाइए।',
      ),
      d => {
        const odd = first('odd', SHOWN);
        jumpsOnLine(d, 14, odd, 0, { note: '+2' });
        equation(d, `${odd.join(', ')}, ...`, 4);
      },
      ['odd number', 'add'],
      (() => {
        const odd = first('odd', SHOWN + 1);
        const last = odd[SHOWN - 1] ?? 0;
        const next = odd[SHOWN] ?? 0;
        const options = [next - 1, next, next + 1];
        return {
          question: { en: `Which odd number comes after ${last}?`, hi: `${last} के बाद कौन-सी विषम संख्या आएगी?` },
          options: options.map(n => both(String(n))),
          answer: options.indexOf(next),
          why: { en: `${last} + 2 = ${next}.`, hi: `${last} + 2 = ${next}।` },
        };
      })(),
    ),
    step(
      'even',
      cap(
        'Even numbers: 2, 4, 6, 8, 10... also jump 2 each time. They sit between the odd numbers (grey dots).',
        'सम संख्याएँ: 2, 4, 6, 8, 10... में भी हर बार 2 की छलाँग है। ये विषम संख्याओं (धूसर बिंदु) के बीच में हैं।',
      ),
      d => {
        const even = first('even', SHOWN);
        jumpsOnLine(d, 14, even, 0, { note: '+2', role: 'accent', faint: first('odd', SHOWN) });
        equation(d, `${even.join(', ')}, ...`, 4);
      },
      ['even number', 'odd number'],
    ),
  ],
};

const sequenceRules: Lesson = {
  id: 'ch1-sequence-rules',
  section: SECTION.numbers,
  title: cap('The rule behind each sequence', 'हर अनुक्रम का नियम'),
  steps: [
    step(
      'triangular',
      cap(
        'Triangular numbers: 1, 3, 6, 10, 15... Add 2, then 3, then 4: each jump is 1 more than the last.',
        'त्रिभुजाकार संख्याएँ: 1, 3, 6, 10, 15... पहले 2 जोड़िए, फिर 3, फिर 4: हर छलाँग पिछली से 1 अधिक है।',
      ),
      d => {
        const tri = first('triangular', SHOWN);
        label(d, 160, 50, { en: 'triangular numbers', hi: 'त्रिभुजाकार संख्याएँ' }, 0, 'primary', 18);
        const xs = termRow(d, tri, 110, 0.3);
        stepArcs(d, xs, 118, tri.slice(1).map((v, i) => `+${v - (tri[i] ?? 0)}`), 2.6);
      },
      ['number', 'add', 'rule'],
    ),
    step(
      'square',
      cap(
        'Square numbers: 1 × 1, 2 × 2, 3 × 3... = 1, 4, 9, 16... The jumps between them are 3, 5, 7, 9: the odd numbers.',
        'वर्ग संख्याएँ: 1 × 1, 2 × 2, 3 × 3... = 1, 4, 9, 16... इनके बीच की छलाँगें 3, 5, 7, 9 हैं: विषम संख्याएँ।',
      ),
      d => {
        const sq = first('square', SHOWN);
        label(d, 160, 44, { en: 'square numbers', hi: 'वर्ग संख्याएँ' }, 0, 'primary', 18);
        const xs = termRow(d, sq, 112, 0.3);
        first('counting', SHOWN).forEach((n, i) => d.text([at(xs, i), 80], `${n}×${n}`, { size: 14, role: 'primary', at: 0.3 + i * 0.3, dur: 0.3 }));
        stepArcs(d, xs, 120, sq.slice(1).map((v, i) => `+${v - (sq[i] ?? 0)}`), 2.6);
      },
      ['square number', 'odd number', 'multiply'],
    ),
    step(
      'virahanka',
      cap(
        'Virahanka numbers: 1, 2, 3, 5, 8, 13, 21... Each number is the sum of the two numbers before it.',
        'विरहांक संख्याएँ: 1, 2, 3, 5, 8, 13, 21... हर संख्या अपने से पहले की दो संख्याओं का योग है।',
      ),
      d => {
        const v = first('virahanka', SHOWN);
        label(d, 160, 32, { en: 'Virahanka numbers', hi: 'विरहांक संख्याएँ' }, 0, 'primary', 18);
        termRow(d, v, 62, 0.3);
        d.line([60, 74], [260, 74], { role: 'grid', stroke: 1.5, at: 2.4 });
        sumTable(d, v.slice(2).map((n, k) => ({ lhs: `${v[k]} + ${v[k + 1]}`, rhs: n })), 166, 98, 22, 2.6, 16);
      },
      ['number', 'sum', 'add'],
      (() => {
        const v = first('virahanka', SHOWN + 1);
        const next = v[SHOWN] ?? 0;
        const a = v[SHOWN - 2] ?? 0;
        const b = v[SHOWN - 1] ?? 0;
        const options = [b + 5, next, 2 * b];
        return {
          question: { en: `Which Virahanka number comes after ${b}?`, hi: `${b} के बाद कौन-सी विरहांक संख्या आएगी?` },
          options: options.map(n => both(String(n))),
          answer: options.indexOf(next),
          why: { en: `Add the last two: ${a} + ${b} = ${next}.`, hi: `पिछली दो जोड़िए: ${a} + ${b} = ${next}।` },
        };
      })(),
    ),
    step(
      'powers',
      cap(
        'Powers of 2: 1, 2, 4, 8, 16... double each time. Powers of 3: 1, 3, 9, 27, 81... multiply by 3 each time.',
        '2 की घातें: 1, 2, 4, 8, 16... हर बार दोगुनी होती हैं। 3 की घातें: 1, 3, 9, 27, 81... में हर बार 3 से गुणा होता है।',
      ),
      d => {
        label(d, 160, 32, { en: 'powers of 2', hi: '2 की घातें' }, 0, 'primary', 16);
        const xs2 = termRow(d, first('powersOf2', SHOWN), 62, 0.2, { size: 17, every: 0.2, x0: 8, x1: 318 });
        stepArcs(d, xs2, 68, Array.from({ length: SHOWN - 1 }, () => '×2'), 1.6);
        label(d, 160, 128, { en: 'powers of 3', hi: '3 की घातें' }, 3.8, 'accent', 16);
        const xs3 = termRow(d, first('powersOf3', SHOWN), 158, 4, { size: 17, every: 0.2, x0: 8, x1: 318 });
        stepArcs(d, xs3, 164, Array.from({ length: SHOWN - 1 }, () => '×3'), 5.4, 'accent');
      },
      ['power', 'multiply', 'double'],
      (() => {
        const p = first('powersOf2', SHOWN + 1);
        const last = p[SHOWN - 1] ?? 0;
        const next = p[SHOWN] ?? 0;
        const options = [last + 2, last + 32, next];
        return {
          question: { en: `Which power of 2 comes after ${last}?`, hi: `${last} के बाद 2 की कौन-सी घात आएगी?` },
          options: options.map(n => both(String(n))),
          answer: options.indexOf(next),
          why: { en: `Double it: 2 × ${last} = ${next}.`, hi: `दोगुना कीजिए: 2 × ${last} = ${next}।` },
        };
      })(),
    ),
  ],
};

// 1.3 Visualising number sequences --------------------------------------------------------------------

const PICTURED = 5;

const pictureDots: Lesson = {
  id: 'ch1-picture-dots',
  section: SECTION.pictures,
  title: cap('Numbers as pictures of dots', 'बिंदुओं के चित्र से संख्याएँ'),
  steps: [
    step(
      'counting',
      cap(
        'A picture can show a sequence. All 1s: one dot each time. Counting numbers: a row that grows by one dot each time.',
        'चित्र से अनुक्रम दिखाया जा सकता है। सभी 1: हर बार एक बिंदु। गणन संख्याएँ: एक पंक्ति जो हर बार एक बिंदु बढ़ती है।',
      ),
      d => {
        const xs = columns(PICTURED);
        first('ones', PICTURED).forEach((n, i) => {
          dots(d, layout(rowDots(n), at(xs, i), 52, 9), { at: 0.2 + i * 0.2, role: 'accent', r: 4 });
          label(d, at(xs, i), 80, String(n), 0.3 + i * 0.2);
        });
        first('counting', PICTURED).forEach((n, i) => {
          dots(d, layout(rowDots(n), at(xs, i), 130, 9), { at: 1.6 + i * 0.4, role: 'primary', r: 4 });
          label(d, at(xs, i), 158, String(n), 1.8 + i * 0.4);
        });
      },
      ['dot', 'number', 'natural number'],
    ),
    step(
      'odd-even',
      cap(
        'Put the dots in pairs. Even numbers make two full rows. Odd numbers always have one dot left over (the gold dot).',
        'बिंदुओं को जोड़ों में रखिए। सम संख्याओं से दो पूरी पंक्तियाँ बनती हैं। विषम संख्याओं में हमेशा एक बिंदु (सुनहरा) बचता है।',
      ),
      d => {
        const xs = columns(PICTURED, 14, 306);
        const row = (values: number[], y: number, t: number) =>
          values.forEach((n, i) => {
            const pts = layout(pairDots(n), at(xs, i), y, 11.5);
            dots(d, pts.slice(0, n - (n % 2)), { at: t + i * 0.4, role: 'primary', r: 3.8 });
            if (n % 2 === 1) {
              const lone = pts[n - 1];
              if (lone) {
                dots(d, [lone], { at: t + i * 0.4 + 0.2, role: 'accent', r: 4.5 });
              }
            }
            label(d, at(xs, i), y + 30, String(n), t + i * 0.4 + 0.1);
          });
        label(d, 160, 34, { en: 'odd numbers', hi: 'विषम संख्याएँ' }, 0, 'ink', 15);
        row(first('odd', PICTURED), 62, 0.2);
        label(d, 160, 124, { en: 'even numbers', hi: 'सम संख्याएँ' }, 2.2, 'ink', 15);
        row(first('even', PICTURED), 152, 2.4);
      },
      ['odd number', 'even number', 'dot'],
      (() => {
        const n = 9;
        const options = [0, 1, 2];
        return {
          question: { en: `Put ${n} dots in pairs. How many dots are left over?`, hi: `${n} बिंदुओं को जोड़ों में रखिए। कितने बिंदु बचेंगे?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(n % 2),
          why: { en: `${n} is odd: ${(n - (n % 2)) / 2} pairs and ${n % 2} left over.`, hi: `${n} विषम है: ${(n - (n % 2)) / 2} जोड़े और ${n % 2} बचा।` },
        };
      })(),
    ),
  ],
};

/** 36 is both a square number (6 × 6) and a triangular number (8 rows). */
export const BOTH_36 = { side: 6, rows: 8 };

const triangularSquare: Lesson = {
  id: 'ch1-triangular-square',
  section: SECTION.pictures,
  title: cap('Triangular and square numbers', 'त्रिभुजाकार और वर्ग संख्याएँ'),
  steps: [
    step(
      'triangular',
      cap(
        'Stack rows of 1, 2, 3, 4... dots. The dots make a triangle: that is why 1, 3, 6, 10, 15 are called triangular numbers.',
        '1, 2, 3, 4... बिंदुओं की पंक्तियाँ रखिए। बिंदुओं से त्रिभुज बनता है: इसलिए 1, 3, 6, 10, 15 त्रिभुजाकार संख्याएँ कहलाती हैं।',
      ),
      d => {
        const xs = columns(PICTURED, 14, 306);
        first('triangular', PICTURED).forEach((n, i) => {
          const rows = i + 1;
          dots(d, layout(triDots(rows), at(xs, i), 150 - halfHeight(triDots(rows), 11), 11), { at: 0.2 + i * 0.6, every: 0.04, role: 'primary', r: 4 });
          label(d, at(xs, i), 178, String(n), 0.5 + i * 0.6);
        });
      },
      ['triangle', 'dot', 'number'],
      (() => {
        const t = first('triangular', PICTURED + 1);
        const next = t[PICTURED] ?? 0;
        const last = t[PICTURED - 1] ?? 0;
        const options = [last + PICTURED, next, last + 2 * PICTURED];
        return {
          question: { en: `Add the next row. Which triangular number comes after ${last}?`, hi: `अगली पंक्ति जोड़िए। ${last} के बाद कौन-सी त्रिभुजाकार संख्या आएगी?` },
          options: options.map(n => both(String(n))),
          answer: options.indexOf(next),
          why: { en: `The next row has ${PICTURED + 1} dots: ${last} + ${PICTURED + 1} = ${next}.`, hi: `अगली पंक्ति में ${PICTURED + 1} बिंदु हैं: ${last} + ${PICTURED + 1} = ${next}।` },
        };
      })(),
    ),
    step(
      'square',
      cap(
        'Square numbers make squares of dots: 1 × 1, 2 × 2, 3 × 3... That is why 1, 4, 9, 16, 25 are called square numbers.',
        'वर्ग संख्याओं से बिंदुओं के वर्ग बनते हैं: 1 × 1, 2 × 2, 3 × 3... इसलिए 1, 4, 9, 16, 25 वर्ग संख्याएँ कहलाती हैं।',
      ),
      d => {
        const xs = columns(PICTURED, 14, 306);
        first('square', PICTURED).forEach((n, i) => {
          const side = i + 1;
          dots(d, layout(squareDots(side), at(xs, i), 150 - halfHeight(squareDots(side), 10), 10), { at: 0.2 + i * 0.7, every: 0.03, role: 'accent', r: 4 });
          label(d, at(xs, i), 178, String(n), 0.5 + i * 0.7);
        });
      },
      ['square number', 'square', 'dot'],
    ),
    step(
      'thirty-six',
      cap(
        '36 is both. 36 dots make a 6 × 6 square, and the same 36 dots make a triangle of 8 rows. One number can play many roles.',
        '36 दोनों है। 36 बिंदुओं से 6 × 6 का वर्ग बनता है, और यही 36 बिंदु 8 पंक्तियों का त्रिभुज बनाते हैं। एक संख्या कई रूप ले सकती है।',
      ),
      d => {
        const { side, rows } = BOTH_36;
        dots(d, layout(squareDots(side), 88, 100, 14), { at: 0.2, every: 0.03, role: 'accent', r: 4.5 });
        dots(d, layout(triDots(rows), 226, 100, 14), { at: 1.6, every: 0.03, role: 'primary', r: 4.5 });
        label(d, 88, 168, `${side} × ${side} = ${side * side}`, 1.4);
        label(d, 226, 168, `${plus(first('counting', 3))} + ... + ${rows} = ${runningSums(first('counting', rows))[rows - 1]}`, 3, 'ink', 14);
      },
      ['square number', 'triangle', 'number'],
    ),
  ],
};

const cubes: Lesson = {
  id: 'ch1-cubes',
  section: SECTION.pictures,
  title: cap('Cube numbers', 'घन संख्याएँ'),
  steps: [
    step(
      'cubes',
      cap(
        'Build cubes from small cubes: 1 × 1 × 1, 2 × 2 × 2, 3 × 3 × 3... They hold 1, 8, 27, 64 small cubes: the cube numbers.',
        'छोटे घनों से घन बनाइए: 1 × 1 × 1, 2 × 2 × 2, 3 × 3 × 3... इनमें 1, 8, 27, 64 छोटे घन हैं: घन संख्याएँ।',
      ),
      d => {
        const sizes = first('counting', 4);
        const xs = [52, 100, 168, 254];
        const u = 11;
        sizes.forEach((n, i) => {
          const h = n * u;
          isoBox(d, at(xs, i), 150 - h, [n, n, n], u, 0.2 + i * 0.9);
          label(d, at(xs, i), 178, String(RULES.cube(n - 1)), 0.8 + i * 0.9);
        });
      },
      ['cube', 'number'],
    ),
    step(
      'layers',
      cap(
        'Count a 3 × 3 × 3 cube in layers. Each layer is 3 × 3 = 9 small cubes, and there are 3 layers: 3 × 9 = 27.',
        '3 × 3 × 3 के घन को परतों में गिनिए। हर परत में 3 × 3 = 9 छोटे घन हैं, और 3 परतें हैं: 3 × 9 = 27।',
      ),
      d => {
        const n = 3;
        const u = 12;
        // The layers are pulled apart so that each one shows its own top of 3 x 3 cubes.
        const stepY = (n + 1) * u + 4;
        for (let k = 0; k < n; k++) {
          const t = 0.2 + k * 0.8;
          const cy = 186 - ((n + 1) * u) / 2 - k * stepY;
          isoBox(d, 140, cy, [n, n, 1], u, t);
          label(d, 236, cy + 6, `${n * n}`, t + 0.5, 'primary', 18);
        }
        equation(d, `${n} × ${n * n} = ${n ** 3}`, 3);
      },
      ['cube', 'multiply'],
      (() => {
        const n = 4;
        const options = [n * n, n * n * 3, n ** 3];
        return {
          question: { en: `How many small cubes make a ${n} × ${n} × ${n} cube?`, hi: `${n} × ${n} × ${n} के घन में कितने छोटे घन हैं?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(n ** 3),
          why: { en: `${n} layers of ${n * n}: ${n} × ${n * n} = ${n ** 3}.`, hi: `${n * n} की ${n} परतें: ${n} × ${n * n} = ${n ** 3}।` },
        };
      })(),
    ),
  ],
};

/** Puts the hexagonal dots of `k` rings at (cx, cy); returns the scene points with their rings. */
const hexAt = (k: number, cx: number, cy: number, gap: number): Array<{ p: Pt; ring: number }> => {
  const hd = hexDots(k);
  const placed = layout(hd.map(h => h.p), cx, cy, gap);
  return hd.map((h, i) => ({ p: placed[i] ?? [cx, cy], ring: h.ring }));
};

/** The powers-of-2 pictures: each is two copies of the one before. Column, row of each dot. */
export function doublingDots(power: number): W[] {
  let pts: W[] = [[0, 0]];
  for (let i = 0; i < power; i++) {
    const w = Math.max(...pts.map(p => p[0])) + 1;
    const h = Math.max(...pts.map(p => p[1])) + 1;
    // Alternate: copy to the right, then copy below, so the picture stays close to square.
    pts = i % 2 === 0 ? [...pts, ...pts.map(([x, y]) => [x + w, y] as const)] : [...pts, ...pts.map(([x, y]) => [x, y + h] as const)];
  }
  return pts;
}

const hexagonalPowers: Lesson = {
  id: 'ch1-hexagonal-powers',
  section: SECTION.pictures,
  title: cap('Hexagonal numbers and powers of 2', 'षड्भुजाकार संख्याएँ और 2 की घातें'),
  steps: [
    step(
      'hexagonal',
      cap(
        'Put a ring of dots round a dot, then another ring. The dots make hexagons: 1, 7, 19, 37. These are hexagonal numbers.',
        'एक बिंदु के चारों ओर बिंदुओं का एक घेरा बनाइए, फिर एक और। बिंदुओं से षड्भुज बनते हैं: 1, 7, 19, 37। ये षड्भुजाकार संख्याएँ हैं।',
      ),
      d => {
        const xs = [50, 100, 170, 256];
        first('hexagonal', 4).forEach((n, i) => {
          const pts = hexAt(i + 1, at(xs, i), 105, 12);
          pts.forEach(({ p, ring }, j) =>
            d.circle(p, 3.6, { role: ring % 2 === 0 ? 'primary' : 'accent', fill: ring % 2 === 0 ? 'primary' : 'accent', fillOpacity: 1, stroke: 1, at: 0.2 + i * 0.9 + ring * 0.25 + j * 0.005, dur: 0.2 }),
          );
          label(d, at(xs, i), 166, String(n), 0.5 + i * 0.9);
        });
      },
      ['hexagon', 'dot', 'number'],
      (() => {
        const h = first('hexagonal', 5);
        const last = h[3] ?? 0;
        const next = h[4] ?? 0;
        const options = [49, 55, next].filter((v, i, a) => a.indexOf(v) === i);
        return {
          question: { en: `Add one more ring. Which hexagonal number comes after ${last}?`, hi: `एक और घेरा जोड़िए। ${last} के बाद कौन-सी षड्भुजाकार संख्या आएगी?` },
          options: options.map(n => both(String(n))),
          answer: options.indexOf(next),
          why: { en: `The new ring has ${next - last} dots: ${last} + ${next - last} = ${next}.`, hi: `नए घेरे में ${next - last} बिंदु हैं: ${last} + ${next - last} = ${next}।` },
        };
      })(),
    ),
    step(
      'powers-of-2',
      cap(
        'Powers of 2 as a picture: put two copies of a picture side by side to get the next one. 1, 2, 4, 8, 16 dots.',
        '2 की घातों का चित्र: अगला चित्र पाने के लिए पिछले चित्र की दो प्रतियाँ साथ रखिए। 1, 2, 4, 8, 16 बिंदु।',
      ),
      d => {
        const xs = [44, 86, 134, 196, 266];
        first('powersOf2', 5).forEach((n, i) => {
          const pts = layout(doublingDots(i), at(xs, i), 100, 12);
          const t = 0.2 + i * 0.9;
          dots(d, pts.slice(0, n === 1 ? 1 : n / 2), { at: t, every: 0.02, role: 'primary', r: 4 });
          if (n > 1) {
            dots(d, pts.slice(n / 2), { at: t + 0.4, every: 0.02, role: 'accent', r: 4 });
          }
          label(d, at(xs, i), 160, String(n), t + 0.2);
        });
      },
      ['power', 'double', 'dot'],
    ),
  ],
};

// 1.4 Relations among number sequences ----------------------------------------------------------------

/** The square-of-dots picture: dot (c, r) belongs to the L-shaped layer max(c, r) + 1. */
export const layerOf = (c: number, r: number): number => Math.max(c, r) + 1;

/** Dots of an n x n grid with the L-shaped layers; each layer has an outline and its size written above it. */
function oddLayers(d: Draw, n: number, cx: number, cy: number, gap: number, t: number, every: number, o: { labels?: boolean; r?: number } = {}): void {
  const P = (c: number, r: number): Pt => [cx + (c - (n - 1) / 2) * gap, cy + (r - (n - 1) / 2) * gap];
  for (let k = 1; k <= n; k++) {
    const role: Role = k % 2 === 1 ? 'primary' : 'accent';
    const s = t + (k - 1) * every;
    const pts: Pt[] = [];
    for (let c = 0; c < k; c++) {
      pts.push(P(c, k - 1));
    }
    for (let r = k - 2; r >= 0; r--) {
      pts.push(P(k - 1, r));
    }
    if (k > 1) {
      d.path([P(0, k - 1), P(k - 1, k - 1), P(k - 1, 0)], { role, stroke: 2, at: s, dur: 0.3 });
    }
    dots(d, pts, { at: s, every: 0.01, role, r: o.r ?? 4 });
    if (o.labels !== false) {
      const top = P(k - 1, 0);
      d.text([top[0], top[1] - 14], String(RULES.odd(k - 1)), { size: 15, role, at: s + 0.2, dur: 0.2 });
    }
  }
}

const oddSum: Lesson = {
  id: 'ch1-odd-sum',
  section: SECTION.relations,
  title: cap('Adding odd numbers gives square numbers', 'विषम संख्याओं का योग: वर्ग संख्याएँ'),
  steps: [
    step(
      'sums',
      cap(
        'Add the odd numbers, starting from 1: 1, 1 + 3, 1 + 3 + 5... The answers are 1, 4, 9, 16, 25, 36: the square numbers!',
        '1 से शुरू करके विषम संख्याएँ जोड़िए: 1, 1 + 3, 1 + 3 + 5... उत्तर हैं 1, 4, 9, 16, 25, 36: वर्ग संख्याएँ!',
      ),
      d => {
        const odd = first('odd', 6);
        const sums = runningSums(odd);
        sumTable(d, odd.map((_, i) => ({ lhs: plus(odd.slice(0, i + 1)), rhs: sums[i] ?? 0 })), 222, 44, 26, 0.2);
      },
      ['odd number', 'add', 'square number'],
    ),
    step(
      'picture',
      cap(
        'A picture shows why. Split a 6 × 6 square of dots into L shapes: 1, 3, 5, 7, 9, 11 dots. So 1 + 3 + 5 + 7 + 9 + 11 = 36.',
        'एक चित्र कारण दिखाता है। 6 × 6 बिंदुओं के वर्ग को L आकारों में बाँटिए: 1, 3, 5, 7, 9, 11 बिंदु। अतः 1 + 3 + 5 + 7 + 9 + 11 = 36।',
      ),
      d => {
        const n = 6;
        oddLayers(d, n, 160, 112, 22, 0.2, 0.8);
        equation(d, `${plus(first('odd', n))} = ${n} × ${n}`, 5.2);
      },
      ['odd number', 'square number', 'grid'],
    ),
    step(
      'ten',
      cap(
        'This works for a square of any size. The first 10 odd numbers fill a 10 × 10 square: their sum is 100.',
        'यह किसी भी माप के वर्ग के लिए होता है। प्रथम 10 विषम संख्याएँ 10 × 10 का वर्ग भरती हैं: इनका योग 100 है।',
      ),
      d => {
        const n = 10;
        oddLayers(d, n, 160, 104, 14.5, 0.2, 0.35, { labels: false, r: 3.2 });
        equation(d, `1 + 3 + ... + ${RULES.odd(n - 1)} = ${n} × ${n} = ${runningSums(first('odd', n))[n - 1]}`, 4);
      },
      ['odd number', 'sum', 'square number'],
      (() => {
        const n = 100;
        const sum = runningSums(first('odd', n))[n - 1] ?? 0;
        const options = [n, 2 * n, sum];
        return {
          question: { en: `What is the sum of the first ${n} odd numbers?`, hi: `प्रथम ${n} विषम संख्याओं का योग क्या है?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(sum),
          why: { en: `They fill a ${n} × ${n} square: ${n} × ${n} = ${sum}.`, hi: `वे ${n} × ${n} का वर्ग भरती हैं: ${n} × ${n} = ${sum}।` },
        };
      })(),
    ),
  ],
};

const upDown: Lesson = {
  id: 'ch1-up-down',
  section: SECTION.relations,
  title: cap('Adding up and down', 'ऊपर और नीचे जोड़ना'),
  steps: [
    step(
      'sums',
      cap(
        'Add the counting numbers up and then down: 1 + 2 + 1, 1 + 2 + 3 + 2 + 1... The answers are again the square numbers.',
        'गणन संख्याओं को ऊपर और फिर नीचे जोड़िए: 1 + 2 + 1, 1 + 2 + 3 + 2 + 1... उत्तर फिर से वर्ग संख्याएँ हैं।',
      ),
      d => {
        const rows = first('counting', 6).map(n => {
          const up = first('counting', n);
          return { lhs: tight([...up, ...up.slice(0, -1).reverse()]), rhs: upAndDown(n) };
        });
        sumTable(d, rows, 236, 44, 26, 0.2, 16);
      },
      ['add', 'square number', 'natural number'],
    ),
    step(
      'diagonals',
      cap(
        'Look along the slanting lines of a 5 × 5 square of dots: 1, 2, 3, 4, 5, 4, 3, 2, 1 dots. Together they make 5 × 5 = 25.',
        '5 × 5 बिंदुओं के वर्ग में तिरछी रेखाओं पर देखिए: 1, 2, 3, 4, 5, 4, 3, 2, 1 बिंदु। सब मिलकर 5 × 5 = 25।',
      ),
      d => {
        const n = 5;
        const gap = 26;
        const cx = 176;
        const cy = 96;
        const P = (c: number, r: number): Pt => [cx + (c - (n - 1) / 2) * gap, cy + (r - (n - 1) / 2) * gap];
        dots(d, layout(squareDots(n), cx, cy, gap), { at: 0, every: 0.02, role: 'ink', r: 4 });
        for (let s = 0; s <= 2 * n - 2; s++) {
          const c0 = Math.min(s, n - 1);
          const r0 = s - c0;
          const count = Math.min(s + 1, 2 * n - 1 - s);
          const role: Role = s % 2 === 0 ? 'primary' : 'accent';
          const a = P(c0, r0);
          const b = P(c0 - (count - 1), r0 + (count - 1));
          const t = 0.8 + s * 0.45;
          d.line([a[0] + 6, a[1] - 6], [b[0] - 6, b[1] + 6], { role, stroke: 3, dash: s % 2 === 1, at: t, dur: 0.3 });
          d.text([b[0] - 15, b[1] + 21], String(count), { size: 15, role, at: t + 0.2, dur: 0.2 });
        }
        equation(d, `${tight([...first('counting', n), ...first('counting', n - 1).reverse()])} = ${upAndDown(n)}`, 5.2);
      },
      ['square number', 'diagonal', 'dot'],
      (() => {
        const n = 7;
        const sum = upAndDown(n);
        const options = [runningSums(first('counting', n))[n - 1] ?? 0, sum, 2 * (runningSums(first('counting', n))[n - 1] ?? 0)];
        return {
          question: { en: `What is 1 + 2 + ... + ${n} + ... + 2 + 1?`, hi: `1 + 2 + ... + ${n} + ... + 2 + 1 कितना है?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(sum),
          why: { en: `It fills a ${n} × ${n} square: ${sum}. So up to 100 and down gives 100 × 100 = ${upAndDown(100)}.`, hi: `यह ${n} × ${n} का वर्ग भरता है: ${sum}। 100 तक ऊपर-नीचे जोड़ने पर 100 × 100 = ${upAndDown(100)}।` },
        };
      })(),
    ),
  ],
};

const addingUp: Lesson = {
  id: 'ch1-adding-up',
  section: SECTION.relations,
  title: cap('Adding up a sequence', 'अनुक्रम को जोड़ते जाना'),
  steps: [
    step(
      'ones',
      cap(
        'Add up the 1s: 1, 1 + 1, 1 + 1 + 1... gives the counting numbers. Add the 1s up and down and you get the odd numbers.',
        'सभी 1 जोड़ते जाइए: 1, 1 + 1, 1 + 1 + 1... से गणन संख्याएँ मिलती हैं। 1 को ऊपर और नीचे जोड़ने पर विषम संख्याएँ मिलती हैं।',
      ),
      d => {
        const k = 5;
        const counting = runningSums(first('ones', k));
        const odd = first('odd', k);
        label(d, 90, 36, { en: 'up', hi: 'ऊपर' }, 0, 'primary', 15);
        label(d, 226, 36, { en: 'up and down', hi: 'ऊपर और नीचे' }, 2.4, 'accent', 15);
        counting.forEach((n, i) => {
          const y = 62 + i * 27;
          dots(d, rowDots(n).map(([c]) => [44 + c * 14, y] as Pt), { at: 0.3 + i * 0.4, role: 'primary', r: 4.5 });
          d.text([132, y + 5], String(n), { size: 15, role: 'primary', at: 0.4 + i * 0.4 });
        });
        odd.forEach((n, i) => {
          const y = 62 + i * 27;
          dots(d, layout(rowDots(n), 226, y, 11), { at: 2.6 + i * 0.4, role: 'accent', r: 4.5 });
          d.text([290, y + 5], String(n), { size: 15, role: 'accent', anchor: 'end', at: 2.7 + i * 0.4 });
        });
        d.line([160, 30], [160, 186], { role: 'grid', stroke: 1.5, at: 2.4 });
      },
      ['add', 'natural number', 'odd number'],
    ),
    step(
      'counting',
      cap(
        'Add up the counting numbers: 1, 1 + 2, 1 + 2 + 3... Each new row adds one more dot, so you get the triangular numbers.',
        'गणन संख्याएँ जोड़ते जाइए: 1, 1 + 2, 1 + 2 + 3... हर नई पंक्ति में एक बिंदु अधिक है, इसलिए त्रिभुजाकार संख्याएँ मिलती हैं।',
      ),
      d => {
        const rows = 5;
        const totals = runningSums(first('counting', rows));
        for (let r = 0; r < rows; r++) {
          const y = 48 + r * 28;
          const t = 0.2 + r * 0.7;
          dots(d, rowDots(r + 1).map(([c]) => [96 + c * 18, y] as Pt), { at: t, role: r % 2 === 0 ? 'primary' : 'accent', r: 5 });
          d.text([78, y + 5], `+${r + 1}`, { size: 15, anchor: 'end', role: r % 2 === 0 ? 'primary' : 'accent', at: t });
          d.text([192, y + 5], `= ${totals[r]}`, { size: 16, anchor: 'start', at: t + 0.3 });
        }
      },
      ['add', 'natural number', 'triangle'],
      (() => {
        const n = 6;
        const sum = runningSums(first('counting', n))[n - 1] ?? 0;
        const options = [sum - n, sum, n * n];
        return {
          question: { en: `What is ${plus(first('counting', n))}?`, hi: `${plus(first('counting', n))} कितना है?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(sum),
          why: { en: `The 6th triangular number: ${sum - n} + ${n} = ${sum}.`, hi: `छठी त्रिभुजाकार संख्या: ${sum - n} + ${n} = ${sum}।` },
        };
      })(),
    ),
    step(
      'triangle-pairs',
      cap(
        'Add two triangular numbers next to each other: 1 + 3, 3 + 6, 6 + 10, 10 + 15. Two triangles fit into a square: 10 + 15 = 25.',
        'दो क्रमागत त्रिभुजाकार संख्याएँ जोड़िए: 1 + 3, 3 + 6, 6 + 10, 10 + 15। दो त्रिभुज मिलकर वर्ग बनाते हैं: 10 + 15 = 25।',
      ),
      d => {
        const n = 5;
        const gap = 24;
        const cx = 160;
        const cy = 100;
        const P = (c: number, r: number): Pt => [cx + (c - (n - 1) / 2) * gap, cy + (r - (n - 1) / 2) * gap];
        const lower: Pt[] = [];
        const upper: Pt[] = [];
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            (c <= r ? lower : upper).push(P(c, r));
          }
        }
        dots(d, lower, { at: 0.2, every: 0.05, role: 'primary', r: 5 });
        dots(d, upper, { at: 1.4, every: 0.05, role: 'accent', r: 5 });
        // The staircase between the two triangles.
        const stair: Pt[] = [];
        for (let k = 0; k < n; k++) {
          stair.push([P(k, k)[0] - gap / 2, P(k, k)[1] - gap / 2], [P(k, k)[0] + gap / 2, P(k, k)[1] - gap / 2]);
        }
        d.path(stair, { role: 'ink', stroke: 2.5, dash: true, at: 2.4, dur: 0.8 });
        label(d, P(0, n - 1)[0] - 4, P(0, n - 1)[1] + 26, String(lower.length), 2.8, 'primary', 16);
        label(d, P(n - 1, 0)[0] + 4, P(n - 1, 0)[1] - 18, String(upper.length), 2.8, 'accent', 16);
        equation(d, `${upper.length} + ${lower.length} = ${n} × ${n} = ${n * n}`, 3.4);
      },
      ['triangle', 'square number', 'add'],
    ),
  ],
};

/** The convex hull of some points, pushed `pad` units outwards: an outline drawn round a group of dots. */
function padHull(points: readonly Pt[], pad: number): Pt[] {
  const ps = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: Pt[]): Pt[] => {
    const out: Pt[] = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2] ?? p, out[out.length - 1] ?? p, p) <= 1) {
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  const hull = [...half(ps), ...half([...ps].reverse())];
  const c: Pt = [hull.reduce((a, p) => a + p[0], 0) / hull.length, hull.reduce((a, p) => a + p[1], 0) / hull.length];
  return hull.map(p => {
    const len = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1;
    return [p[0] + ((p[0] - c[0]) / len) * pad, p[1] + ((p[1] - c[1]) / len) * pad] as Pt;
  });
}

const moreLinks: Lesson = {
  id: 'ch1-more-links',
  section: SECTION.relations,
  title: cap('More links between sequences', 'अनुक्रमों के बीच और संबंध'),
  steps: [
    step(
      'powers-plus-one',
      cap(
        'Add the powers of 2: 1 + 2 + 4 + 8 = 15. Add 1 more and you get 16, the next power of 2. The extra 1 doubles, again and again.',
        '2 की घातें जोड़िए: 1 + 2 + 4 + 8 = 15। इसमें 1 और जोड़ने पर 16 मिलता है, 2 की अगली घात। अतिरिक्त 1 बार-बार दोगुना होता है।',
      ),
      d => {
        const pw = first('powersOf2', 4);
        const total = pw.reduce((s, x) => s + x, 0) + 1;
        const u = FIT.w / total;
        const y = 100;
        const box = (i: number, role: Role, fill: Role, t: number) =>
          d.rect([FIT.x + i * u, y - 18], [FIT.x + (i + 1) * u, y + 18], { role, stroke: 1.5, fill, fillOpacity: 0.45, at: t, dur: 0.2 });
        box(0, 'ink', 'accent', 0.2);
        d.text([FIT.x + u / 2, y - 30], '+1', { size: 15, role: 'accent', at: 0.3 });
        let start = 1;
        let running = 1;
        pw.forEach((p, k) => {
          const t = 0.8 + k * 0.9;
          for (let i = 0; i < p; i++) {
            box(start + i, 'ink', k % 2 === 0 ? 'primary' : 'tint', t);
          }
          d.path([[FIT.x + start * u + 2, y + 24], [FIT.x + start * u + 2, y + 30], [FIT.x + (start + p) * u - 2, y + 30], [FIT.x + (start + p) * u - 2, y + 24]], { role: 'ink', stroke: 1.5, at: t + 0.2, dur: 0.2 });
          d.text([FIT.x + (start + p / 2) * u, y + 48], String(p), { size: 15, at: t + 0.3 });
          running += p;
          // The running total (with the extra 1) at the end of each group: 2, 4, 8, 16, each a power of 2.
          const x = FIT.x + (start + p) * u;
          d.line([x, y - 18], [x, y - 26], { role: 'accent', stroke: 2, at: t + 0.4, dur: 0.1 });
          d.text([x, y - 30], `${running}`, { size: 15, role: 'accent', anchor: x > 280 ? 'end' : 'middle', at: t + 0.4 });
          start += p;
        });
        equation(d, `${plus(pw)} + 1 = ${total}`, 4.6);
      },
      ['power', 'add', 'double'],
      (() => {
        const pw = first('powersOf2', 5);
        const sum = pw.reduce((s, x) => s + x, 0) + 1;
        const options = [sum - 1, sum, sum + 1];
        return {
          question: { en: `What is ${plus(pw)} + 1?`, hi: `${plus(pw)} + 1 कितना है?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(sum),
          why: { en: `It is the next power of 2: 2 × ${pw[pw.length - 1]} = ${sum}.`, hi: `यह 2 की अगली घात है: 2 × ${pw[pw.length - 1]} = ${sum}।` },
        };
      })(),
    ),
    step(
      'six-triangles',
      cap(
        'Multiply a triangular number by 6 and add 1: 6 × 6 + 1 = 37, a hexagonal number. The hexagon is 6 triangles of 6 dots round 1 dot.',
        'त्रिभुजाकार संख्या को 6 से गुणा करके 1 जोड़िए: 6 × 6 + 1 = 37, एक षड्भुजाकार संख्या। षड्भुज = 1 बिंदु के चारों ओर 6 बिंदुओं के 6 त्रिभुज।',
      ),
      d => {
        const k = 4;
        const cx = 160;
        const cy = 100;
        const pts = hexAt(k, cx, cy, 22);
        // Sector s holds the dots whose direction from the centre is from 60s up to (not including) 60s + 60 degrees.
        const sectorOf = (p: Pt): number => {
          const a = (((Math.atan2(cy - p[1], p[0] - cx) * 180) / Math.PI) % 360 + 360) % 360;
          return Math.floor(((a + 1) % 360) / 60);
        };
        const centre = pts.find(x => x.ring === 0);
        if (centre) {
          d.circle(centre.p, 6, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2, dur: 0.2 });
        }
        for (let s = 0; s < 6; s++) {
          const role: Role = s % 2 === 0 ? 'primary' : 'accent';
          const group = pts.filter(x => x.ring > 0 && sectorOf(x.p) === s).map(x => x.p);
          const t = 0.6 + s * 0.6;
          d.poly(padHull(group, 8), { role, stroke: 2, fill: role, fillOpacity: 0.12, at: t, dur: 0.4 });
          dots(d, group, { at: t + 0.2, every: 0.05, role, r: 5 });
        }
        const tri = RULES.triangular(k - 2);
        equation(d, `6 × ${tri} + 1 = ${6 * tri + 1}`, 4.4);
      },
      ['hexagon', 'triangle', 'multiply'],
    ),
    step(
      'hexagons-make-cubes',
      cap(
        'Add the hexagonal numbers: 1, 1 + 7, 1 + 7 + 19... gives 1, 8, 27: the cube numbers. Seen from a corner, a cube outline is a hexagon.',
        'षड्भुजाकार संख्याएँ जोड़िए: 1, 1 + 7, 1 + 7 + 19... से 1, 8, 27 मिलते हैं: घन संख्याएँ। कोने से देखने पर घन की रूपरेखा षड्भुज है।',
      ),
      d => {
        const xs = [60, 140, 240];
        const hex = first('hexagonal', 3);
        const sums = runningSums(hex);
        const u = 14;
        first('counting', 3).forEach((n, i) => {
          const t = 0.2 + i * 1.2;
          isoBox(d, at(xs, i), 150 - n * u, [n, n, n], u, t, { outline: n > 1 });
          label(d, at(xs, i), 172, i === 0 ? '1' : `${plus(hex.slice(0, i + 1))}`, t + 0.6, 'ink', 14);
          label(d, at(xs, i), 192, `= ${sums[i]}`, t + 0.8, 'accent', 16);
        });
      },
      ['cube', 'hexagon', 'add'],
    ),
  ],
};

// 1.5 Patterns in shapes ------------------------------------------------------------------------------

/** Draws a regular polygon with n sides, centred on c, about `size` across. Returns its corners. */
function polygonAt(d: Draw, n: number, c: Pt, size: number, t: number, o: { fill?: Role; role?: Role } = {}): Pt[] {
  const unit = regularPolygon(n, 1, 0, 0);
  const xs = unit.map(p => p[0]);
  const ys = unit.map(p => p[1]);
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const my = (Math.max(...ys) + Math.min(...ys)) / 2;
  const pts = unit.map(([x, y]) => [c[0] + ((x - mx) * size) / span, c[1] + ((y - my) * size) / span] as Pt);
  d.poly(pts, { role: o.role ?? 'ink', stroke: 2.5, fill: o.fill ?? 'tint', fillOpacity: 0.6, at: t, dur: 0.6 });
  return pts;
}

/** A complete graph: n dots on a circle, every pair joined. */
function completeGraph(d: Draw, n: number, c: Pt, size: number, t: number, o: { every?: number } = {}): Pt[] {
  const pts: Pt[] =
    n === 2
      ? [
          [c[0] - size * 0.4, c[1]],
          [c[0] + size * 0.4, c[1]],
        ]
      : Array.from({ length: n }, (_, i) => {
          const a = Math.PI / 2 + (2 * Math.PI * i) / n + (n === 4 ? Math.PI / 4 : 0);
          return [c[0] + (size / 2) * Math.cos(a), c[1] - (size / 2) * Math.sin(a)] as Pt;
        });
  let k = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      d.line(pts[i] ?? c, pts[j] ?? c, { role: 'primary', stroke: 2, at: t + 0.3 + k * (o.every ?? 0.08), dur: 0.2 });
      k++;
    }
  }
  dots(d, pts, { at: t, every: 0.02, role: 'ink', r: 3.5 });
  return pts;
}

/** A stacked triangle with `rows` rows of small triangles (point at the top), width `w`, bottom at `bottom`. */
function stackedTriangle(d: Draw, rows: number, cx: number, bottom: number, w: number, t: number): void {
  const h = (w * Math.sqrt(3)) / 2;
  const A: Pt = [cx, bottom - h];
  const B: Pt = [cx - w / 2, bottom];
  const C: Pt = [cx + w / 2, bottom];
  const mix = (p: Pt, q: Pt, f: number): Pt => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
  d.poly([A, B, C], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: t, dur: 0.5 });
  for (let i = 1; i < rows; i++) {
    const f = i / rows;
    const o = { role: 'ink' as Role, stroke: 1.5, at: t + 0.4, dur: 0.3 };
    d.line(mix(A, B, f), mix(A, C, f), o);
    d.line(mix(B, C, f), mix(A, C, f), o);
    d.line(mix(C, B, f), mix(A, B, f), o);
  }
}

function stackedSquare(d: Draw, n: number, cx: number, bottom: number, w: number, t: number): void {
  const s = w / n;
  const x0 = cx - w / 2;
  const y0 = bottom - w;
  d.rect([x0, y0], [x0 + w, bottom], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: t, dur: 0.5 });
  for (let i = 1; i < n; i++) {
    d.line([x0 + i * s, y0], [x0 + i * s, bottom], { role: 'ink', stroke: 1.5, at: t + 0.4, dur: 0.3 });
    d.line([x0, y0 + i * s], [x0 + w, y0 + i * s], { role: 'ink', stroke: 1.5, at: t + 0.4, dur: 0.3 });
  }
}

/** Regular polygons drawn in the shape lessons: 3 to 10 sides. */
export const POLYGON_SIDES = Array.from({ length: 8 }, (_, i) => i + 3);

const shapeSequences: Lesson = {
  id: 'ch1-shape-sequences',
  section: SECTION.shapes,
  title: cap('Shape sequences', 'आकार अनुक्रम'),
  steps: [
    step(
      'regular-polygons',
      cap(
        'Regular polygons: triangle, square, pentagon, hexagon, heptagon, octagon, nonagon, decagon. Each has one side more than the last.',
        'सम बहुभुज: त्रिभुज, चतुर्भुज, पंचभुज, षड्भुज, सप्तभुज, अष्टभुज, नवभुज, दशभुज। हर एक में पिछले से एक भुजा अधिक है।',
      ),
      d => {
        const xs = columns(4);
        POLYGON_SIDES.forEach((n, i) => {
          const c: Pt = [at(xs, i % 4), i < 4 ? 64 : 146];
          polygonAt(d, n, c, 58, 0.2 + i * 0.5, { fill: i % 2 === 0 ? 'tint' : 'glow' });
        });
      },
      ['polygon', 'shape', 'regular'],
    ),
    step(
      'complete-graphs',
      cap(
        'Complete graphs: put dots in a circle and join every dot to every other dot with a line. K2 has 2 dots, K3 has 3, and so on.',
        'संपूर्ण आलेख: बिंदुओं को घेरे में रखिए और हर बिंदु को हर दूसरे बिंदु से रेखा द्वारा जोड़िए। K2 में 2 बिंदु, K3 में 3, इसी प्रकार आगे।',
      ),
      d => {
        const xs = columns(5, 14, 306);
        first('counting', 5).map(i => i + 1).forEach((n, i) => {
          completeGraph(d, n, [at(xs, i), 100], 46, 0.2 + i * 1.1);
          label(d, at(xs, i), 152, `K${n}`, 0.4 + i * 1.1);
        });
      },
      ['dot', 'line', 'join'],
    ),
    step(
      'stacked',
      cap(
        'Stacked squares and stacked triangles: each shape has one more row of small squares or small triangles than the last.',
        'ढेरित वर्ग और ढेरित त्रिभुज: हर आकार में पिछले से छोटे वर्गों या छोटे त्रिभुजों की एक पंक्ति अधिक है।',
      ),
      d => {
        const xs = columns(5, 14, 306);
        first('counting', 5).forEach((n, i) => {
          stackedSquare(d, n, at(xs, i), 92, 11 * n, 0.2 + i * 0.5);
          stackedTriangle(d, n, at(xs, i), 182, 11 * n, 3 + i * 0.5);
        });
      },
      ['square', 'triangle', 'shape'],
    ),
    step(
      'koch',
      cap(
        'The Koch snowflake: start with a triangle. Then put a bump in the middle of every line segment, again and again.',
        'कोच हिमकण: एक त्रिभुज से शुरू कीजिए। फिर हर रेखाखंड के बीच में एक उभार बनाइए, बार-बार।',
      ),
      d => {
        const xs = columns(4);
        [0, 1, 2, 3].forEach((level, i) => {
          d.poly(koch(level, at(xs, i), 100, 50), { role: 'primary', stroke: 1.8, fill: 'tint', fillOpacity: 0.5, at: 0.2 + i * 1.1, dur: 0.9 });
        });
      },
      ['triangle', 'line segment', 'shape'],
    ),
  ],
};

// 1.6 Relation to number sequences --------------------------------------------------------------------

const polygonSides: Lesson = {
  id: 'ch1-polygon-sides',
  section: SECTION.links,
  title: cap('Sides and corners of regular polygons', 'सम बहुभुजों की भुजाएँ और कोने'),
  steps: [
    step(
      'sides',
      cap(
        'Count the sides of the regular polygons: 3, 4, 5, 6, 7, 8... They are the counting numbers, starting from 3.',
        'सम बहुभुजों की भुजाएँ गिनिए: 3, 4, 5, 6, 7, 8... ये 3 से शुरू होने वाली गणन संख्याएँ हैं।',
      ),
      d => {
        const xs = columns(3);
        POLYGON_SIDES.slice(0, 6).forEach((n, i) => {
          const c: Pt = [at(xs, i % 3), i < 3 ? 62 : 146];
          polygonAt(d, n, c, 64, 0.2 + i * 0.6, { fill: i % 2 === 0 ? 'tint' : 'glow' });
          d.text([c[0], c[1] + 8], String(n), { size: 22, role: 'primary', at: 0.6 + i * 0.6 });
        });
      },
      ['side', 'polygon', 'natural number'],
    ),
    step(
      'regular',
      cap(
        'Regular means all the sides are equal and all the corners are equal. A hexagon has 6 sides and 6 corners.',
        'सम का अर्थ है सभी भुजाएँ बराबर और सभी कोने बराबर। षड्भुज की 6 भुजाएँ और 6 कोने हैं।',
      ),
      d => {
        const n = 6;
        const pts = polygonAt(d, n, [160, 100], 140, 0.2);
        pts.forEach((p, i) => {
          const q = pts[(i + 1) % n] ?? p;
          const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
          const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
          const nx = (-(q[1] - p[1]) / len) * 6;
          const ny = ((q[0] - p[0]) / len) * 6;
          d.line([m[0] - nx, m[1] - ny], [m[0] + nx, m[1] + ny], { role: 'primary', stroke: 3, at: 1 + i * 0.2, dur: 0.15 });
        });
        dots(d, pts, { at: 2.4, every: 0.2, role: 'accent', r: 6 });
        equation(d, { en: `${n} sides, ${n} corners`, hi: `${n} भुजाएँ, ${n} कोने` }, 3.8);
      },
      ['regular', 'side', 'corner', 'hexagon'],
      (() => {
        const n = 10;
        const options = [n - 1, n, 2 * n];
        return {
          question: { en: `A decagon has ${n} sides. How many corners does it have?`, hi: `दशभुज की ${n} भुजाएँ हैं। इसके कितने कोने हैं?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(n),
          why: { en: 'A polygon has as many corners as sides.', hi: 'बहुभुज में जितनी भुजाएँ उतने ही कोने होते हैं।' },
        };
      })(),
    ),
  ],
};

const completeGraphs: Lesson = {
  id: 'ch1-complete-graphs',
  section: SECTION.links,
  title: cap('Lines in complete graphs', 'संपूर्ण आलेखों में रेखाएँ'),
  steps: [
    step(
      'count',
      cap(
        'Count the lines in K2, K3, K4, K5, K6: 1, 3, 6, 10, 15. These are the triangular numbers!',
        'K2, K3, K4, K5, K6 में रेखाएँ गिनिए: 1, 3, 6, 10, 15। ये त्रिभुजाकार संख्याएँ हैं!',
      ),
      d => {
        const xs = columns(5, 14, 306);
        first('counting', 5).map(i => i + 1).forEach((n, i) => {
          completeGraph(d, n, [at(xs, i), 90], 46, 0.2 + i * 1.2, { every: 0.06 });
          label(d, at(xs, i), 140, `K${n}`, 0.3 + i * 1.2, 'ink', 15);
          label(d, at(xs, i), 172, String(completeGraphLines(n)), 0.9 + i * 1.2, 'accent', 18);
        });
      },
      ['line', 'dot', 'join'],
    ),
    step(
      'new-dot',
      cap(
        'Why? Add a 5th dot to K4. It must join the 4 old dots: 4 new lines. So K5 has 6 + 4 = 10 lines, like adding up the counting numbers.',
        'क्यों? K4 में 5वाँ बिंदु जोड़िए। उसे 4 पुराने बिंदुओं से जुड़ना है: 4 नई रेखाएँ। अतः K5 में 6 + 4 = 10 रेखाएँ, गणन संख्याओं को जोड़ने जैसा।',
      ),
      d => {
        const old = 4;
        const c: Pt = [160, 104];
        const R = 74;
        const pts: Pt[] = Array.from({ length: old + 1 }, (_, i) => {
          const a = Math.PI / 2 + (2 * Math.PI * i) / (old + 1);
          return [c[0] + R * Math.cos(a), c[1] - R * Math.sin(a)] as Pt;
        });
        const newDot = pts[0] ?? c;
        const olds = pts.slice(1);
        let k = 0;
        for (let i = 0; i < old; i++) {
          for (let j = i + 1; j < old; j++) {
            d.line(olds[i] ?? c, olds[j] ?? c, { role: 'primary', stroke: 2.5, at: 0.3 + k * 0.15, dur: 0.2 });
            k++;
          }
        }
        dots(d, olds, { at: 0.1, role: 'ink', r: 5 });
        d.circle(newDot, 7, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.8, dur: 0.3 });
        olds.forEach((p, i) => d.line(newDot, p, { role: 'accent', stroke: 3.5, dash: true, at: 2.3 + i * 0.4, dur: 0.3 }));
        equation(d, `${completeGraphLines(old)} + ${old} = ${completeGraphLines(old + 1)}`, 4);
      },
      ['line', 'dot', 'add'],
      (() => {
        const n = 7;
        const lines = completeGraphLines(n);
        const options = [lines - 3, lines, 2 * lines];
        return {
          question: { en: `K6 has ${completeGraphLines(n - 1)} lines. How many lines does K7 have?`, hi: `K6 में ${completeGraphLines(n - 1)} रेखाएँ हैं। K7 में कितनी रेखाएँ होंगी?` },
          options: options.map(k2 => both(String(k2))),
          answer: options.indexOf(lines),
          why: { en: `The new dot joins ${n - 1} old dots: ${completeGraphLines(n - 1)} + ${n - 1} = ${lines}.`, hi: `नया बिंदु ${n - 1} पुराने बिंदुओं से जुड़ता है: ${completeGraphLines(n - 1)} + ${n - 1} = ${lines}।` },
        };
      })(),
    ),
  ],
};

const stacked: Lesson = {
  id: 'ch1-stacked',
  section: SECTION.links,
  title: cap('Counting in stacked shapes', 'ढेरित आकारों में गिनती'),
  steps: [
    step(
      'squares',
      cap(
        'Count the small squares in the stacked squares: 1, 4, 9, 16, 25. Each is a square of side 1, 2, 3, 4, 5: the square numbers.',
        'ढेरित वर्गों में छोटे वर्ग गिनिए: 1, 4, 9, 16, 25। हर एक 1, 2, 3, 4, 5 भुजा का वर्ग है: वर्ग संख्याएँ।',
      ),
      d => {
        const xs = columns(5);
        first('counting', 5).forEach((n, i) => {
          stackedSquare(d, n, at(xs, i), 150, 9 * n, 0.2 + i * 0.6);
          label(d, at(xs, i), 178, String(n * n), 0.7 + i * 0.6, 'accent', 18);
        });
      },
      ['square', 'square number'],
    ),
    step(
      'triangles',
      cap(
        'In a stacked triangle, the rows hold 1, 3, 5, 7 small triangles: odd numbers. Adding odd numbers gives squares: 1 + 3 + 5 + 7 = 16.',
        'ढेरित त्रिभुज की पंक्तियों में 1, 3, 5, 7 छोटे त्रिभुज हैं: विषम संख्याएँ। विषम संख्याओं का योग वर्ग है: 1 + 3 + 5 + 7 = 16।',
      ),
      d => {
        const rows = 4;
        const w = 168;
        const bottom = 180;
        const cx = 140;
        stackedTriangle(d, rows, cx, bottom, w, 0.2);
        const h = (w * Math.sqrt(3)) / 2;
        first('odd', rows).forEach((n, r) => {
          const y = bottom - h + ((r + 0.5) * h) / rows;
          d.text([cx + w / 2 - ((rows - r - 1) * w) / (2 * rows) + 30, y + 6], String(n), { size: 17, role: 'accent', anchor: 'start', at: 1 + r * 0.5 });
        });
        equation(d, `${plus(first('odd', rows))} = ${stackedTriangles(rows)}`, 3.2);
      },
      ['triangle', 'odd number', 'square number'],
      (() => {
        const rows = 5;
        const n = stackedTriangles(rows);
        const options = [RULES.triangular(rows - 1), 20, n];
        return {
          question: { en: `A stacked triangle has ${rows} rows. How many small triangles?`, hi: `ढेरित त्रिभुज में ${rows} पंक्तियाँ हैं। कितने छोटे त्रिभुज हैं?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(n),
          why: { en: `${plus(first('odd', rows))} = ${n} = ${rows} × ${rows}.`, hi: `${plus(first('odd', rows))} = ${n} = ${rows} × ${rows}।` },
        };
      })(),
    ),
  ],
};

const kochLesson: Lesson = {
  id: 'ch1-koch',
  section: SECTION.links,
  title: cap('Line segments in the Koch snowflake', 'कोच हिमकण में रेखाखंड'),
  steps: [
    step(
      'bump',
      cap(
        'Each line segment is replaced by a speed bump: 4 segments, each one third as long. So the number of segments grows 4 times.',
        'हर रेखाखंड की जगह एक गति उभार आता है: 4 रेखाखंड, हर एक एक-तिहाई लंबा। इसलिए रेखाखंडों की संख्या 4 गुना हो जाती है।',
      ),
      d => {
        const a: Pt = [52, 70];
        const b: Pt = [268, 70];
        d.line(a, b, { role: 'ink', stroke: 3, at: 0.2, dur: 0.6 });
        const y = 178;
        const p0: Pt = [52, y];
        const third = (268 - 52) / 3;
        const p1: Pt = [52 + third, y];
        const p3: Pt = [52 + 2 * third, y];
        const peak = rotatePoint(p3, p1, -60);
        const p4: Pt = [268, y];
        [[p0, p1], [p1, peak], [peak, p3], [p3, p4]].forEach(([s, e], i) => {
          d.line(s as Pt, e as Pt, { role: i % 2 === 0 ? 'primary' : 'accent', stroke: 4, at: 1.4 + i * 0.4, dur: 0.3 });
        });
        d.path([[160, 82], [160, 102]], { role: 'ink', stroke: 2, at: 1, dur: 0.2 });
        d.path([[154, 96], [160, 103], [166, 96]], { role: 'ink', stroke: 2, at: 1.1, dur: 0.2 });
        label(d, 160, 56, '1', 0.6, 'ink', 16);
        equation(d, '1 → 4', 3.2);
      },
      ['line segment'],
    ),
    step(
      'count',
      cap(
        'Count the line segments: 3, then 3 × 4 = 12, then 12 × 4 = 48. That is 3 times the powers of 4.',
        'रेखाखंड गिनिए: 3, फिर 3 × 4 = 12, फिर 12 × 4 = 48। यह 4 की घातों का तीन गुना है।',
      ),
      d => {
        const xs = columns(3);
        [0, 1, 2].forEach(level => {
          d.poly(koch(level, at(xs, level), 98, 70), { role: 'primary', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.2 + level * 1.2, dur: 1 });
          label(d, at(xs, level), 170, String(kochSegments(level)), 1 + level * 1.2, 'accent', 18);
        });
      },
      ['line segment', 'multiply', 'power'],
      (() => {
        const next = kochSegments(3);
        const options = [kochSegments(2) + 4, kochSegments(2) * 2, next];
        return {
          question: { en: `Which comes after 3, 12, ${kochSegments(2)}?`, hi: `3, 12, ${kochSegments(2)} के बाद क्या आएगा?` },
          options: options.map(k => both(String(k))),
          answer: options.indexOf(next),
          why: { en: `Every segment becomes 4: ${kochSegments(2)} × 4 = ${next}.`, hi: `हर रेखाखंड 4 बनता है: ${kochSegments(2)} × 4 = ${next}।` },
        };
      })(),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  number: 1,
  subject: 'maths',
  topicId: 'class6.maths.1',
  title: { en: 'Patterns in Mathematics', hi: 'गणित में पैटर्न' },
  sections: [
    { id: SECTION.what, title: { en: 'What is mathematics?', hi: 'गणित क्या है?' }, ref: '1.1' },
    { id: SECTION.numbers, title: { en: 'Patterns in numbers', hi: 'संख्याओं में पैटर्न' }, ref: '1.2' },
    { id: SECTION.pictures, title: { en: 'Visualising number sequences', hi: 'संख्या अनुक्रमों का दृश्यांकन' }, ref: '1.3' },
    { id: SECTION.relations, title: { en: 'Relations among number sequences', hi: 'संख्या अनुक्रमों के बीच संबंध' }, ref: '1.4' },
    { id: SECTION.shapes, title: { en: 'Patterns in shapes', hi: 'आकारों में पैटर्न' }, ref: '1.5' },
    { id: SECTION.links, title: { en: 'Relation to number sequences', hi: 'संख्या अनुक्रमों से संबंध' }, ref: '1.6' },
  ],
  lessons: [
    whatIsMaths,
    numberSequences,
    sequenceRules,
    pictureDots,
    triangularSquare,
    cubes,
    hexagonalPowers,
    oddSum,
    upDown,
    addingUp,
    moreLinks,
    shapeSequences,
    polygonSides,
    completeGraphs,
    stacked,
    kochLesson,
  ],
};

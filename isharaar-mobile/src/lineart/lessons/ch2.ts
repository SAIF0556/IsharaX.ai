import type { Draw, Opts } from '@/lineart/draw';
import { polar, rightAngleMark } from '@/lineart/gen/angles';
import { arrowHead, arrowLine, clockFace, distToLine, heading, label, lerp, pointMark, protractor, wedge } from '@/lineart/gen/lineAngleTools';
import { View, equation } from '@/lineart/gen/shapes';
import { arcPoints, dist, num, pathLength } from '@/lineart/geometry';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import { both, type Bi, type Move, type Pt, type Role } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 2: Lines and Angles (Hindi book `fhgp102`, रेखाएँ और कोण). Lessons follow the book's
 * sections 2.1 to 2.11. Every angle, count and reading in a picture is computed from the constants below,
 * which the chapter test checks against the textbook's printed numbers.
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });
/** "35°" */
const dg = (n: number): string => `${num(n)}°`;

// ---------------------------------------------------------------------------------------------------------
// Small drawing helpers used only by this chapter
// ---------------------------------------------------------------------------------------------------------

/** A point's letter, `off` units from the point in direction `deg`. */
function nameAt(d: Draw, p: Pt, deg: number, text: string | Bi, o: Opts & { off?: number } = {}): void {
  const { off = 15, ...rest } = o;
  label(d, polar(p, deg, off), text, { size: 16, ...rest });
}

interface AngleOpts {
  arm?: number;
  /** Length of the second arm (default: same as the first). */
  arm2?: number;
  r?: number;
  at?: number;
  move?: Move;
  hideAt?: number;
  label?: string | Bi;
  labelR?: number;
  arcRole?: Role;
  armRole?: Role;
  stroke?: number;
  dash?: boolean;
}

/** An angle at `v` from direction a0 to a1 (counter-clockwise on screen): two arms and an arc. Can move. */
function angle(d: Draw, v: Pt, a0: number, a1: number, o: AngleOpts = {}): void {
  const at = o.at ?? d.t;
  const arm = o.arm ?? 90;
  const r = o.r ?? 26;
  const common = { move: o.move, hideAt: o.hideAt };
  const armOpts: Opts = { role: o.armRole ?? 'ink', stroke: o.stroke ?? 2.5, dash: o.dash, at, dur: 0.5, ...common };
  d.line(v, polar(v, a0, arm), armOpts);
  d.line(v, polar(v, a1, o.arm2 ?? arm), armOpts);
  const steps = Math.max(6, Math.round(Math.abs(a1 - a0) / 6));
  d.path(arcPoints(v, r, a0, a1, steps), { role: o.arcRole ?? 'accent', stroke: 3, at: at + 0.4, dur: 0.4, ...common });
  if (o.label !== undefined) {
    label(d, polar(v, (a0 + a1) / 2, o.labelR ?? r + 16), o.label, { size: 15, role: o.arcRole ?? 'accent', at: at + 0.7, ...common });
  }
}

/** Only the arc of an angle (for marking an angle between lines already drawn). */
function arc(d: Draw, v: Pt, a0: number, a1: number, r: number, o: Opts = {}): void {
  const steps = Math.max(6, Math.round(Math.abs(a1 - a0) / 6));
  d.path(arcPoints(v, r, a0, a1, steps), { role: 'accent', stroke: 3, dur: 0.4, ...o });
}

/** The vertex that centres an angle (arms `arm` long, from a0 turning `size` degrees) on (cx, cy). */
function fitAngle(cx: number, cy: number, a0: number, size: number, arm: number, r = 24): Pt {
  const o: Pt = [0, 0];
  const pts: Pt[] = [o, polar(o, a0, arm), polar(o, a0 + size, arm), ...arcPoints(o, r + 18, a0, a0 + size, 24)];
  const xs = pts.map(p => p[0]);
  const ys = pts.map(p => p[1]);
  return [cx - (Math.min(...xs) + Math.max(...xs)) / 2, cy - (Math.min(...ys) + Math.max(...ys)) / 2];
}

// ---------------------------------------------------------------------------------------------------------
// Facts the pictures are built from (asserted in __tests__/lineart/chapter2.test.ts)
// ---------------------------------------------------------------------------------------------------------

export type AngleKind = 'acute' | 'right' | 'obtuse' | 'straight' | 'reflex' | 'full';

/** Section 2.11: the kind of an angle from its degree measure. */
export function kindOf(deg: number): AngleKind {
  if (deg < 90) {
    return 'acute';
  }
  if (deg === 90) {
    return 'right';
  }
  if (deg < 180) {
    return 'obtuse';
  }
  if (deg === 180) {
    return 'straight';
  }
  return deg < 360 ? 'reflex' : 'full';
}

const KIND: Record<AngleKind, Bi> = {
  acute: cap('acute angle', 'न्यून कोण'),
  right: cap('right angle', 'समकोण'),
  obtuse: cap('obtuse angle', 'अधिक कोण'),
  straight: cap('straight angle', 'सरल कोण'),
  reflex: cap('reflex angle', 'प्रतिवर्ती कोण'),
  full: cap('full turn', 'पूर्ण घुमाव'),
};

/** Section 2.9: a full turn is 360 equal parts of 1°. */
export const FULL_TURN = 360;
export const STRAIGHT = FULL_TURN / 2;
export const RIGHT = STRAIGHT / 2;

/** 2.1: the three points of the book's example. */
export const POINTS: ReadonlyArray<{ n: string; p: Pt }> = [
  { n: 'Z', p: [95, 80] },
  { n: 'P', p: [235, 72] },
  { n: 'T', p: [175, 158] },
];

/** 2.2: three ways from A to B (wavy, bent, straight); the straight one is the shortest. */
const SEG_A: Pt = [60, 150];
const SEG_B: Pt = [255, 90];
const SEG_N: Pt = (() => {
  const len = dist(SEG_A, SEG_B);
  return [(SEG_B[1] - SEG_A[1]) / -len, (SEG_B[0] - SEG_A[0]) / len];
})();
export const PATHS: ReadonlyArray<{ n: string; pts: Pt[] }> = [
  {
    n: '1',
    pts: Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      const base = lerp(SEG_A, SEG_B, t);
      const off = Math.sin(Math.PI * t) * (30 + 9 * Math.sin(6 * Math.PI * t));
      return [base[0] + SEG_N[0] * off, base[1] + SEG_N[1] * off] as Pt;
    }),
  },
  { n: '2', pts: [SEG_A, [115, 40], SEG_B] },
  { n: '3', pts: [SEG_A, SEG_B] },
];
export const shortestPath = (): number => {
  const lens = PATHS.map(p => pathLength(p.pts, false));
  return lens.indexOf(Math.min(...lens));
};

/** 2.5 exercises 5 and 6: n points, no three on a line. */
export const linesThrough = (n: number): number => (n * (n - 1)) / 2;
/** Each point is the vertex of one angle for every pair of the other points. */
export const anglesNamed = (n: number): number => n * linesThrough(n - 1);

/** 2.5: Vidya's book cover in positions 1 to 6 (degrees turned from the closed cover). */
export const BOOK_POSITIONS = [25, 55, 90, 125, 155, 180] as const;

/** 2.6: superimposing ∠ABC on ∠PQR, and equal angles ∠AOB and ∠XOY. */
export const SUPER = { abc: 40, pqr: 65, aob: 50, xoy: 50 } as const;
/** 2.6 exercise 2(b): ∠AOB and ∠XOB share arm OB. */
export const SHARED = { oa: 40, ox: 75 } as const;
/** 2.6 without superimposition: two beaks compared with a see-through circle. */
export const BEAKS = { left: 45, right: 55 } as const;

/** 2.7: the slit's angle and three pairs of rotating arms. */
export const SLIT = 50;
export const ARM_PAIRS = [70, 30, 50] as const;

/** 2.8 exercise 4: equilateral triangles, the midpoints joined again at each level. */
type Seg = readonly [Pt, Pt];
const TRI_H = Math.sqrt(3) / 2;
export function acuteFigure(level: number): Seg[] {
  let tri: [Pt, Pt, Pt] = [[0, TRI_H], [1, TRI_H], [0.5, 0]];
  const sides = (t: [Pt, Pt, Pt]): Seg[] => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]];
  const segs = sides(tri);
  for (let k = 1; k < level; k++) {
    tri = [lerp(tri[0], tri[1], 0.5), lerp(tri[1], tri[2], 0.5), lerp(tri[2], tri[0], 0.5)];
    segs.push(...sides(tri));
  }
  return segs;
}

/** Every acute angle in a figure of segments: at each corner, every pair of rays less than 90° apart. */
export function acuteAngles(segs: readonly Seg[]): Array<{ v: Pt; from: number; to: number }> {
  const key = (p: Pt) => `${p[0].toFixed(5)},${p[1].toFixed(5)}`;
  const verts = new Map<string, Pt>();
  segs.forEach(([a, b]) => {
    verts.set(key(a), a);
    verts.set(key(b), b);
  });
  const out: Array<{ v: Pt; from: number; to: number }> = [];
  verts.forEach(v => {
    const dirs = new Set<number>();
    segs.forEach(([a, b]) => {
      if (Math.abs(dist(a, v) + dist(v, b) - dist(a, b)) > 1e-9) {
        return;
      }
      [a, b].forEach(e => {
        if (dist(e, v) > 1e-9) {
          dirs.add((Math.round(heading(v, e) * 1000) / 1000) % 360);
        }
      });
    });
    const list = [...dirs].sort((x, y) => x - y);
    list.forEach((h1, i) => {
      list.slice(i + 1).forEach(h2 => {
        const diff = h2 - h1;
        const size = Math.min(diff, 360 - diff);
        if (size > 1e-6 && size < 90 - 1e-6) {
          out.push(diff <= 180 ? { v, from: h1, to: h2 } : { v, from: h2, to: h1 + 360 });
        }
      });
    });
  });
  return out;
}

/** 2.9: the numbers up to 10 that divide 360 exactly (all but 7), and 12 and 24. */
export const DIVIDES_360 = (n: number): boolean => FULL_TURN % n === 0;

/** 2.9: the protractor readings of the book's examples. */
export const KAL = 30;
export const TOS = { t: 20, s: 55 } as const;
export const AOB_READ = 70;
export const MISREAD = 35;

/** 2.9 "make your own protractor": each fold halves the last angle. */
export const FOLDS = [STRAIGHT, STRAIGHT / 2, STRAIGHT / 4, STRAIGHT / 8] as const;

/** 2.9 where are the angles: a clock's hands at h o'clock (h ≤ 6) are h × 30° apart. */
export const clockAngle = (h: number): number => h * (FULL_TURN / 12);

/** 2.10: ∠TIN and the two angle-guessing games. */
export const TIN = 30;
export const GAME1 = { target: 49, guess: 39 } as const;
export const GAME2 = { target: 34, drawn: 25 } as const;
export const score = (a: number, b: number): number => Math.abs(a - b);

/** 2.11: examples of each kind, and the exercise angles to sort. */
export const EXAMPLES = { acute: [40, 50, 75], obtuse: [110, 130], reflex: [230, 300] } as const;
export const TO_SORT = [140, 82, 195, 70, 35] as const;
/** 2.11 "let us explore": ∠TER = 80°, ∠SER = 90°. */
export const TER = 80;
export const bet = (): number => STRAIGHT - TER;
export const set = (): number => RIGHT - TER;
/** 2.11 exercises 6 and 7. */
export const CHAKRA_SPOKES = 24;
export const spokeAngle = (): number => FULL_TURN / CHAKRA_SPOKES;
export const largestAcuteSpokes = (): number => {
  const a = spokeAngle();
  return Math.ceil(RIGHT / a) * a === RIGHT ? RIGHT - a : Math.floor(RIGHT / a) * a;
};
/** "I am acute; 2, 3 and 4 times me are acute; 5 times me is obtuse." */
export const fitsRiddle = (x: number): boolean => [1, 2, 3, 4].every(k => kindOf(k * x) === 'acute') && kindOf(5 * x) === 'obtuse';

// ---------------------------------------------------------------------------------------------------------
// 2.1 Point
// ---------------------------------------------------------------------------------------------------------

function pencil(d: Draw, tip: Pt, deg: number, len: number, o: Opts): void {
  const cone = polar(tip, deg, 28);
  const top = polar(tip, deg, len);
  const side = (p: Pt, s: number): Pt => polar(p, deg + 90 * s, 9);
  d.poly([tip, side(cone, -1), side(top, -1), side(top, 1), side(cone, 1)], { role: 'ink', fill: 'tint', fillOpacity: 0.9, stroke: 2, dur: 0.5, ...o });
  d.line(side(cone, -1), side(cone, 1), { role: 'ink', stroke: 1.5, dur: 0.3, ...o });
}

const point: Lesson = {
  id: 'ch2-point',
  section: 'point',
  title: cap('A point', 'बिंदु'),
  steps: [
    step(
      'dot',
      cap(
        'Touch paper with a sharp pencil tip. The tiny dot shows a point. A point marks an exact place; it has no length, width or height.',
        'नुकीली पेंसिल से कागज पर एक बिंदु अंकित कीजिए। बिंदु एक सटीक स्थान बताता है। इसकी कोई लंबाई, चौड़ाई या ऊँचाई नहीं होती।',
      ),
      d => {
        const tip: Pt = [150, 140];
        pencil(d, tip, 55, 110, { at: 0, move: { at: 1.4, dur: 0.8, translate: [45, -25] } });
        pointMark(d, tip, { at: 1.4 });
        label(d, [150, 172], cap('point', 'बिंदु'), { at: 2.2, role: 'primary' });
      },
      ['point', 'dot'],
    ),
    step(
      'names',
      cap(
        'Three points on a page. We name each one with a capital letter: point Z, point P and point T.',
        'कागज पर तीन बिंदु हैं। हर बिंदु को अंग्रेजी के बड़े अक्षर से व्यक्त करते हैं: बिंदु Z, बिंदु P और बिंदु T।',
      ),
      d => {
        POINTS.forEach(({ n, p }, i) => {
          pointMark(d, p, { at: 0.3 + i * 0.5 });
          nameAt(d, p, 45, n, { at: 0.5 + i * 0.5, off: 17 });
        });
        equation(d, { en: POINTS.map(p => `point ${p.n}`).join(', '), hi: POINTS.map(p => `बिंदु ${p.n}`).join(', ') }, 2);
      },
      ['point', 'name', 'letter'],
      {
        question: cap('How many points are on this page?', 'इस कागज पर कितने बिंदु हैं?'),
        options: [both('2'), both('3'), both('4')],
        answer: ['2', '3', '4'].indexOf(String(POINTS.length)),
        why: cap(`Count the dots: ${POINTS.map(p => p.n).join(', ')}.`, `बिंदु गिनिए: ${POINTS.map(p => p.n).join(', ')}।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.2 Line segment
// ---------------------------------------------------------------------------------------------------------

const shortest = shortestPath();

const segment: Lesson = {
  id: 'ch2-line-segment',
  section: 'segment',
  title: cap('A line segment', 'रेखाखंड'),
  steps: [
    step(
      'crease',
      cap(
        'Fold a sheet of paper and open it. The fold mark is a line segment. Its two end points are A and B.',
        'एक कागज को मोड़कर खोलिए। मोड़ का निशान एक रेखाखंड है। इसके दो अंत्य बिंदु A और B हैं।',
      ),
      d => {
        const a: Pt = [130, 40];
        const b: Pt = [195, 180];
        d.rect([60, 40], [260, 180], { fill: 'tint', fillOpacity: 0.7, dur: 0.6 });
        d.line(a, b, { role: 'accent', stroke: 4, at: 0.8, dur: 1 });
        pointMark(d, a, { at: 1.8 });
        pointMark(d, b, { at: 1.8 });
        nameAt(d, a, 135, 'A', { at: 2, off: 17 });
        nameAt(d, b, 315, 'B', { at: 2, off: 17 });
        equation(d, cap('end points: A and B', 'अंत्य बिंदु: A और B'), 2.4);
      },
      ['line segment', 'paper', 'point'],
    ),
    step(
      'paths',
      cap(
        'Points A and B can be joined by many paths: wavy, bent or straight. Look: which path is the shortest?',
        'बिंदु A और B को कई मार्गों से जोड़ा जा सकता है: टेढ़ा, मुड़ा हुआ या सीधा। देखिए, सबसे छोटा मार्ग कौन-सा है?',
      ),
      d => {
        PATHS.forEach((p, i) => {
          d.path(p.pts, { role: i === 2 ? 'accent' : 'ink', stroke: i === 2 ? 3.5 : 2, at: 0.3 + i * 0.9, dur: 0.8 });
        });
        const wave = PATHS[0]?.pts ?? [];
        const w = wave[Math.round(wave.length * 0.42)] ?? SEG_A;
        label(d, [w[0] + SEG_N[0] * 16, w[1] + SEG_N[1] * 16], '1', { at: 1, role: 'primary' });
        label(d, [104, 32], '2', { at: 1.9, role: 'primary' });
        const mid = lerp(SEG_A, SEG_B, 0.5);
        label(d, [mid[0] - SEG_N[0] * 14, mid[1] - SEG_N[1] * 14], '3', { at: 2.8, role: 'primary' });
        [SEG_A, SEG_B].forEach(p => pointMark(d, p, { at: 0 }));
        nameAt(d, SEG_A, 180, 'A', { at: 0 });
        nameAt(d, SEG_B, 0, 'B', { at: 0 });
      },
      ['path', 'line segment', 'short'],
      {
        question: cap('Which path from A to B is the shortest?', 'A से B तक सबसे छोटा मार्ग कौन-सा है?'),
        options: PATHS.map(p => cap(`path ${p.n}`, `मार्ग ${p.n}`)),
        answer: shortest,
        why: cap(`The straight path ${PATHS[shortest]?.n ?? ''} is the shortest way.`, `सीधा मार्ग ${PATHS[shortest]?.n ?? ''} सबसे छोटा है।`),
      },
    ),
    step(
      'segment',
      cap(
        'The shortest path from A to B, with A and B, is the line segment AB. We may also call it BA. A and B are its end points.',
        'A से B तक का सबसे छोटा मार्ग (A और B सहित) रेखाखंड AB कहलाता है। इसे BA भी कह सकते हैं। A और B इसके अंत्य बिंदु हैं।',
      ),
      d => {
        d.line(SEG_A, SEG_B, { role: 'accent', stroke: 4, dur: 0.8 });
        [SEG_A, SEG_B].forEach(p => pointMark(d, p, { at: 0.8, r: 5 }));
        nameAt(d, SEG_A, 90, 'A', { at: 1 });
        nameAt(d, SEG_B, 90, 'B', { at: 1 });
        label(d, [SEG_A[0], SEG_A[1] + 22], cap('end point', 'अंत्य बिंदु'), { at: 1.4, size: 14, role: 'primary' });
        label(d, [SEG_B[0], SEG_B[1] + 22], cap('end point', 'अंत्य बिंदु'), { at: 1.4, size: 14, role: 'primary' });
        equation(d, cap('line segment AB = BA', 'रेखाखंड AB = BA'), 1.8);
      },
      ['line segment', 'point'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.3 Line
// ---------------------------------------------------------------------------------------------------------

const LINE_A: Pt = [100, 140];
const LINE_B: Pt = [220, 80];
const LINE_TRIES = [-50, -25, 0, 25, 50] as const;
const linesThroughBoth = LINE_TRIES.filter(off => {
  const h = heading(LINE_A, LINE_B) + off;
  return distToLine(LINE_B, LINE_A, polar(LINE_A, h, 10)) < 0.5;
}).length;

const line: Lesson = {
  id: 'ch2-line',
  section: 'line',
  title: cap('A line', 'रेखा'),
  steps: [
    step(
      'extend',
      cap(
        'Stretch segment AB past A and past B, with no end. That is a line. We call it line AB, or name it with a small letter like l.',
        'रेखाखंड AB को A से आगे और B से आगे बिना किसी अंत के बढ़ाइए। यह एक रेखा है। इसे रेखा AB या l जैसे छोटे अक्षर से व्यक्त करते हैं।',
      ),
      d => {
        const a: Pt = [130, 125];
        const b: Pt = [190, 95];
        d.line(a, b, { role: 'accent', stroke: 4, dur: 0.6 });
        [a, b].forEach(p => pointMark(d, p, { at: 0.6 }));
        nameAt(d, a, -63, 'A', { at: 0.7, off: 17 });
        nameAt(d, b, -63, 'B', { at: 0.7, off: 17 });
        arrowLine(d, lerp(a, b, -1.6), lerp(a, b, 2.6), { at: 1.2, dur: 1.2 });
        const end = lerp(a, b, 2.3);
        nameAt(d, end, 117, 'l', { at: 2.4, off: 16, role: 'primary' });
        equation(d, cap('line AB  (or line l)', 'रेखा AB  (या रेखा l)'), 2.6);
      },
      ['line', 'line segment'],
    ),
    step(
      'one-point',
      cap(
        'Rihan marks one point P. How many lines can pass through it? Turn a line about P: it takes very many positions.',
        'रिहान ने एक बिंदु P अंकित किया। उससे होकर कितनी रेखाएँ जा सकती हैं? P के परित रेखा घुमाइए: अनगिनत रेखाएँ बनती हैं।',
      ),
      d => {
        const p: Pt = [160, 108];
        [0, 36, 72, 108, 144].forEach((deg, i) => {
          arrowLine(d, polar(p, deg + 180, 78), polar(p, deg, 78), { at: 0.4 + i * 0.6, dur: 0.5, role: i % 2 ? 'primary' : 'ink', stroke: 2 });
        });
        pointMark(d, p, { at: 0, r: 5 });
        nameAt(d, p, 18, 'P', { at: 0, off: 38 });
      },
      ['line', 'point'],
      {
        question: cap('How many lines can pass through one point?', 'एक बिंदु से होकर कितनी रेखाएँ जा सकती हैं?'),
        options: [cap('only 1', 'केवल 1'), cap('only 2', 'केवल 2'), cap('very many', 'अनगिनत')],
        answer: 2,
        why: cap('A line can turn about the point into countless positions.', 'रेखा बिंदु के परित घूमकर अनगिनत स्थितियाँ ले सकती है।'),
      },
    ),
    step(
      'two-points',
      cap(
        'Sheetal marks two points A and B. Many lines pass through A, but only one also passes through B. Two points fix exactly one line.',
        'शीतल ने दो बिंदु A और B अंकित किए। A से कई रेखाएँ जाती हैं, पर B से भी केवल एक। दो बिंदु एक अद्वितीय रेखा निर्धारित करते हैं।',
      ),
      d => {
        const h = heading(LINE_A, LINE_B);
        LINE_TRIES.forEach((off, i) => {
          const hit = distToLine(LINE_B, LINE_A, polar(LINE_A, h + off, 10)) < 0.5;
          d.line(polar(LINE_A, h + off + 180, 60), polar(LINE_A, h + off, hit ? 175 : 118), {
            role: hit ? 'accent' : 'grid',
            stroke: hit ? 4 : 2,
            dash: !hit,
            at: hit ? 2.6 : 0.4 + i * 0.4,
            dur: 0.5,
          });
        });
        [LINE_A, LINE_B].forEach(p => pointMark(d, p, { at: 0, r: 5 }));
        nameAt(d, LINE_A, h - 90, 'A', { at: 0, off: 24 });
        nameAt(d, LINE_B, h - 90, 'B', { at: 0, off: 20 });
      },
      ['line', 'point'],
      {
        question: cap('How many different lines pass through both A and B?', 'A और B दोनों से होकर कितनी भिन्न रेखाएँ जाती हैं?'),
        options: [both('1'), both('2'), cap('very many', 'अनगिनत')],
        answer: linesThroughBoth === 1 ? 0 : 2,
        why: cap('Only one line passes through two given points.', 'दो दिए गए बिंदुओं से होकर केवल एक रेखा जाती है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.4 Ray
// ---------------------------------------------------------------------------------------------------------

const RAY_NAMES = ['OB', 'AO', 'BA'] as const;

const ray: Lesson = {
  id: 'ch2-ray',
  section: 'ray',
  title: cap('A ray', 'किरण'),
  steps: [
    step(
      'sun',
      cap(
        'Light from the sun, a torch or a lighthouse starts at a point and goes on in one direction without end. This is a ray.',
        'सूर्य, टॉर्च या लाइट हाउस से निकला प्रकाश एक बिंदु से शुरू होकर एक ही दिशा में बिना अंत के बढ़ता है। यह किरण है।',
      ),
      d => {
        const c: Pt = [160, 108];
        d.circle(c, 26, { role: 'accent', fill: 'glow', fillOpacity: 0.6, stroke: 3, dur: 0.5 });
        for (let i = 0; i < 8; i++) {
          const deg = i * 45 + 22.5;
          const from = polar(c, deg, 34);
          d.line(from, polar(from, deg, 52), { role: 'ink', stroke: 2.5, at: 0.6 + i * 0.25, dur: 0.5 });
          arrowHead(d, from, polar(from, deg, 52), { at: 1 + i * 0.25 });
          pointMark(d, from, { at: 0.6 + i * 0.25, r: 3 });
        }
      },
      ['ray', 'sun', 'torch', 'light'],
    ),
    step(
      'name',
      cap(
        'A ray starts at its start point A and passes through P. We call it ray AP: the start point is written first.',
        'किरण प्रारंभिक बिंदु A से शुरू होकर P से गुजरती है। इसे किरण AP कहते हैं: प्रारंभिक बिंदु पहले लिखा जाता है।',
      ),
      d => {
        const a: Pt = [70, 165];
        const deg = 35;
        const tip = polar(a, deg, 225);
        d.line(a, tip, { role: 'ink', stroke: 3, dur: 1.2 });
        arrowHead(d, a, tip, { at: 1.1 });
        const p = polar(a, deg, 140);
        pointMark(d, a, { at: 0, r: 5 });
        pointMark(d, p, { at: 1, r: 5 });
        nameAt(d, a, deg - 90, 'A', { at: 0.2, off: 18 });
        nameAt(d, p, deg - 90, 'P', { at: 1.2, off: 18 });
        label(d, [a[0] + 4, a[1] + 34], cap('start point', 'प्रारंभिक बिंदु'), { at: 0.4, size: 14, role: 'primary' });
        equation(d, cap('ray AP', 'किरण AP'), 1.8);
      },
      ['ray', 'point', 'name'],
    ),
    step(
      'same-ray',
      cap(
        'Ray OA starts at O and also passes through B, so it can be called OB too. It cannot be called AO: AO would start at A.',
        'किरण OA, O से शुरू होकर B से भी गुजरती है, इसलिए इसे OB भी कह सकते हैं। इसे AO नहीं लिख सकते: AO तो A से शुरू होगी।',
      ),
      d => {
        const o: Pt = [100, 180];
        const deg = 60;
        const tip = polar(o, deg, 170);
        d.line(o, tip, { role: 'ink', stroke: 3, dur: 1 });
        arrowHead(d, o, tip, { at: 0.9 });
        const pa = polar(o, deg, 70);
        const pb = polar(o, deg, 135);
        [o, pa, pb].forEach((p, i) => {
          pointMark(d, p, { at: 0.2 + i * 0.4, r: 5 });
          nameAt(d, p, deg - 90, 'OAB'[i] ?? '', { at: 0.3 + i * 0.4, off: 18 });
        });
        equation(d, cap('ray OA = ray OB', 'किरण OA = किरण OB'), 1.8);
      },
      ['ray', 'name'],
      {
        question: cap('Which is another name for this ray?', 'इस किरण का दूसरा नाम कौन-सा है?'),
        options: RAY_NAMES.map(n => both(n)),
        answer: RAY_NAMES.findIndex(n => n.startsWith('O')),
        why: cap('A ray’s name starts with its start point O.', 'किरण का नाम उसके प्रारंभिक बिंदु O से शुरू होता है।'),
      },
    ),
  ],
};

const ON_LINE = { l: [[40, 150], [285, 95]] as [Pt, Pt], pts: [{ n: 'D', f: 0.45, off: -38 }, { n: 'E', f: 0.2, off: 0 }, { n: 'F', f: 0.75, off: 0 }] };
const onLinePoint = (f: number, off: number): Pt => {
  const [a, b] = ON_LINE.l;
  const base = lerp(a, b, f);
  const len = dist(a, b);
  return [base[0] + ((b[1] - a[1]) / len) * -off, base[1] + ((b[0] - a[0]) / len) * off];
};
const offLine = ON_LINE.pts.findIndex(p => distToLine(onLinePoint(p.f, p.off), ON_LINE.l[0], ON_LINE.l[1]) > 1);

const meet: Lesson = {
  id: 'ch2-meet',
  section: 'ray',
  title: cap('Where rays and lines meet', 'किरणें और रेखाएँ कहाँ मिलती हैं'),
  steps: [
    step(
      'rays-meet',
      cap('Rays OP and OQ start at the same point O. They meet at O.', 'किरणें OP और OQ एक ही बिंदु O से शुरू होती हैं। वे बिंदु O पर मिलती हैं।'),
      d => {
        const o: Pt = [95, 160];
        const p = polar(o, 15, 180);
        const q = polar(o, 70, 130);
        [p, q].forEach((tip, i) => {
          d.line(o, tip, { stroke: 3, at: 0.3 + i * 0.6, dur: 0.6 });
          arrowHead(d, o, tip, { at: 0.8 + i * 0.6 });
        });
        pointMark(d, o, { at: 0, r: 5 });
        nameAt(d, o, 225, 'O', { at: 0, off: 17 });
        nameAt(d, polar(o, 15, 150), -75, 'P', { at: 0.8, off: 17 });
        nameAt(d, polar(o, 70, 105), 160, 'Q', { at: 1.4, off: 17 });
        pointMark(d, polar(o, 15, 150), { at: 0.8 });
        pointMark(d, polar(o, 70, 105), { at: 1.4 });
      },
      ['ray', 'point'],
    ),
    step(
      'cross',
      cap(
        'Lines XY and PQ cross each other at point M. They are intersecting lines. M lies on both lines.',
        'रेखाएँ XY और PQ बिंदु M पर एक दूसरे को प्रतिच्छेद करती हैं। ये प्रतिच्छेदी रेखाएँ हैं। M दोनों रेखाओं पर स्थित है।',
      ),
      d => {
        const m: Pt = [160, 105];
        arrowLine(d, polar(m, 200, 125), polar(m, 20, 125), { at: 0.2, dur: 0.8 });
        arrowLine(d, polar(m, 300, 92), polar(m, 120, 92), { at: 1, dur: 0.8 });
        [[200, 'X'], [20, 'Y'], [300, 'P'], [120, 'Q']].forEach(([deg, n]) => {
          const p = polar(m, Number(deg), Number(deg) % 180 === 20 ? 95 : 65);
          pointMark(d, p, { at: 1.8 });
          nameAt(d, p, Number(deg) + 90, String(n), { at: 1.9, off: 16 });
        });
        pointMark(d, m, { at: 2.2, r: 6, role: 'accent' });
        nameAt(d, m, 70, 'M', { at: 2.3, off: 20, role: 'accent' });
      },
      ['intersecting lines', 'point of intersection', 'line'],
    ),
    step(
      'on-line',
      cap('Some points lie on line l and some do not. Look closely at D, E and F.', 'कुछ बिंदु रेखा l पर स्थित हैं और कुछ नहीं। बिंदु D, E और F को ध्यान से देखिए।'),
      d => {
        const [a, b] = ON_LINE.l;
        arrowLine(d, a, b, { dur: 0.8 });
        nameAt(d, lerp(a, b, 0.95), 110, 'l', { at: 0.8, off: 18, role: 'primary' });
        ON_LINE.pts.forEach(({ n, f, off }, i) => {
          const p = onLinePoint(f, off);
          pointMark(d, p, { at: 1 + i * 0.4, r: 5 });
          nameAt(d, p, -70, n, { at: 1.1 + i * 0.4, off: 19 });
        });
      },
      ['point', 'line'],
      {
        question: cap('Which point does not lie on line l?', 'कौन-सा बिंदु रेखा l पर स्थित नहीं है?'),
        options: ON_LINE.pts.map(p => both(p.n)),
        answer: offLine,
        why: cap('D is off the line; E and F are on it.', 'D रेखा से बाहर है; E और F रेखा पर हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.5 Angle
// ---------------------------------------------------------------------------------------------------------

const DBE = 'DBE';

function angleDBE(d: Draw, at: number): Pt {
  const b: Pt = [110, 160];
  const tipE = polar(b, 0, 165);
  const tipD = polar(b, 50, 160);
  [tipE, tipD].forEach((tip, i) => {
    d.line(b, tip, { stroke: 3, at: at + i * 0.5, dur: 0.6 });
    arrowHead(d, b, tip, { at: at + 0.5 + i * 0.5 });
  });
  pointMark(d, b, { at, r: 5 });
  nameAt(d, b, 200, 'B', { at, off: 17 });
  pointMark(d, polar(b, 0, 130), { at: at + 0.6 });
  nameAt(d, polar(b, 0, 130), 270, 'E', { at: at + 0.6, off: 17 });
  pointMark(d, polar(b, 50, 125), { at: at + 1.1 });
  nameAt(d, polar(b, 50, 125), 140, 'D', { at: at + 1.1, off: 17 });
  return b;
}

const angleParts: Lesson = {
  id: 'ch2-angle-parts',
  section: 'angle',
  title: cap('An angle: vertex and arms', 'कोण: शीर्ष और भुजाएँ'),
  steps: [
    step(
      'parts',
      cap(
        'Rays BD and BE start at the same point B. They make an angle. B is the vertex; BD and BE are the arms.',
        'किरणें BD और BE एक ही प्रारंभिक बिंदु B से निकलती हैं। इनसे एक कोण बनता है। B शीर्ष है; BD और BE भुजाएँ हैं।',
      ),
      d => {
        const b = angleDBE(d, 0);
        label(d, [b[0] - 10, b[1] + 22], cap('vertex', 'शीर्ष'), { at: 1.8, size: 14, role: 'primary' });
        label(d, [b[0] + 70, b[1] + 16], cap('arm', 'भुजा'), { at: 2.1, size: 14, role: 'primary' });
        label(d, polar(polar(b, 50, 75), 140, 22), cap('arm', 'भुजा'), { at: 2.1, size: 14, role: 'primary' });
      },
      ['angle', 'vertex', 'arm', 'ray'],
    ),
    step(
      'name',
      cap(
        'A small arc at the vertex marks the angle. Name it ∠DBE or ∠EBD, with the vertex letter in the middle, or just ∠B.',
        'शीर्ष पर छोटा चाप कोण को दर्शाता है। इसे ∠DBE या ∠EBD लिखते हैं, शीर्ष का अक्षर बीच में। या केवल ∠B लिखते हैं।',
      ),
      d => {
        const b = angleDBE(d, 0);
        arc(d, b, 0, 50, 30, { at: 1.6 });
        equation(d, both('∠DBE = ∠EBD = ∠B'), 2);
      },
      ['angle', 'vertex', 'name'],
      {
        question: cap('In ∠DBE, which point is the vertex?', '∠DBE में शीर्ष कौन-सा बिंदु है?'),
        options: [both('D'), both('B'), both('E')],
        answer: ['D', 'B', 'E'].indexOf(DBE[1] ?? ''),
        why: cap('The vertex letter is written in the middle.', 'शीर्ष का अक्षर बीच में लिखा जाता है।'),
      },
    ),
  ],
};

const SPINE: Pt = [160, 165];
const bigger23 = (BOOK_POSITIONS[2] ?? 0) > (BOOK_POSITIONS[1] ?? 0) ? 1 : 0;

const angleTurn: Lesson = {
  id: 'ch2-angle-turn',
  section: 'angle',
  title: cap('An angle is an amount of turn', 'कोण घुमाव की मात्रा है'),
  steps: [
    step(
      'book',
      cap(
        'Vidya opens her book cover. From position 1 to 6 the cover turns more and more, so the angle grows bigger.',
        'विद्या अपनी पुस्तक का कवर खोलती है। स्थिति 1 से 6 तक कवर अधिक घूमता है, इसलिए कोण बड़ा होता जाता है।',
      ),
      d => {
        d.line(SPINE, polar(SPINE, 0, 118), { stroke: 5, dur: 0.5 });
        BOOK_POSITIONS.forEach((deg, i) => {
          d.line(SPINE, polar(SPINE, deg, 112), { role: i % 2 ? 'primary' : 'ink', stroke: 2.5, dash: i % 2 === 1, at: 0.6 + i * 0.6, dur: 0.5 });
          label(d, polar(SPINE, deg, 128), String(i + 1), { at: 0.9 + i * 0.6, size: 15, role: 'accent' });
        });
        pointMark(d, SPINE, { at: 0, r: 5 });
      },
      ['angle', 'book', 'turn'],
      {
        question: cap('Which angle is bigger: position 2 or position 3?', 'कौन-सा कोण बड़ा है: स्थिति 2 या स्थिति 3?'),
        options: [cap('position 2', 'स्थिति 2'), cap('position 3', 'स्थिति 3')],
        answer: bigger23,
        why: cap('In position 3 the cover has turned more.', 'स्थिति 3 में कवर अधिक घूमा है।'),
      },
    ),
    step(
      'turn',
      cap(
        'The size of an angle is the amount of turn about the vertex that takes one arm to the other arm.',
        'कोण का आकार घुमाव की वह मात्रा है जो शीर्ष के परित पहली भुजा को दूसरी भुजा तक ले जाती है।',
      ),
      d => {
        const v: Pt = [100, 165];
        const turn = 65;
        d.line(v, polar(v, 0, 170), { role: 'ink', stroke: 2.5, dur: 0.5 });
        d.line(v, polar(v, 0, 160), { role: 'accent', stroke: 4, at: 0.6, dur: 0.3, move: { at: 1, dur: 1.6, rotate: { c: v, deg: -turn } } });
        const arcPts = arcPoints(v, 55, 0, turn, 16);
        d.path(arcPts, { role: 'primary', stroke: 2.5, at: 2.7, dur: 0.6 });
        arrowHead(d, arcPts[arcPts.length - 2] ?? v, arcPts[arcPts.length - 1] ?? v, { role: 'primary', at: 3.2 });
        pointMark(d, v, { at: 0, r: 5 });
        label(d, [v[0] + 120, v[1] + 18], cap('start position', 'प्रारंभिक स्थिति'), { at: 0.4, size: 14 });
        label(d, polar(polar(v, turn, 120), turn - 90, 52), cap('end position', 'अंतिम स्थिति'), { at: 2.7, size: 14, role: 'accent' });
        label(d, [v[0] - 6, v[1] + 18], cap('vertex', 'शीर्ष'), { at: 0.4, size: 14, role: 'primary' });
        equation(d, cap('amount of turn = size of the angle', 'घुमाव की मात्रा = कोण का आकार'), 3.4);
      },
      ['angle', 'turn', 'rotation', 'vertex'],
    ),
    step(
      'divider',
      cap(
        'Open a divider or a pair of scissors. The arms turn about the joint and make an angle. The joint is the vertex.',
        'डिवाइडर या कैंची खोलिए। भुजाएँ जोड़ के परित घूमती हैं और कोण बनाती हैं। जोड़ वाला बिंदु शीर्ष है।',
      ),
      d => {
        const h: Pt = [160, 45];
        const leg = (deg: number, o: Opts) => {
          const end = polar(h, deg, 130);
          d.line(h, end, { role: 'ink', stroke: 5, dur: 0.5, ...o });
        };
        leg(262, { at: 0.2 });
        leg(278, { at: 0.2, move: { at: 1, dur: 1.5, rotate: { c: h, deg: -40 } } });
        d.circle(h, 7, { role: 'ink', fill: 'tint', fillOpacity: 1, stroke: 3, at: 0.2 });
        arc(d, h, 262, 318, 40, { at: 2.7 });
        label(d, [h[0] + 40, h[1] - 8], cap('vertex', 'शीर्ष'), { at: 2.9, size: 14, role: 'primary', anchor: 'start' });
      },
      ['divider', 'scissors', 'angle', 'vertex'],
    ),
  ],
};

const THREE: Pt[] = [[90, 160], [235, 150], [150, 48]];
const FOUR: Pt[] = [[70, 165], [250, 168], [232, 50], [95, 42]];

const countAngles: Lesson = {
  id: 'ch2-count-angles',
  section: 'angle',
  title: cap('Lines and angles from points', 'बिंदुओं से रेखाएँ और कोण'),
  steps: [
    step(
      'three',
      cap(
        `Mark A, B, C, not on one line. Draw every line through two of them: ${linesThrough(3)} lines. Each point is the vertex of one angle: ∠BAC, ∠ABC, ∠ACB.`,
        `A, B, C ऐसे अंकित कीजिए कि वे एक रेखा पर न हों। दो-दो बिंदुओं से ${linesThrough(3)} रेखाएँ बनती हैं। हर बिंदु एक कोण का शीर्ष है: ∠BAC, ∠ABC, ∠ACB।`,
      ),
      d => {
        const pairs: Array<[number, number]> = [[0, 1], [1, 2], [2, 0]];
        pairs.forEach(([i, j], k) => {
          const a = THREE[i] ?? THREE[0] ?? [0, 0];
          const b = THREE[j] ?? a;
          arrowLine(d, lerp(a, b, -0.3), lerp(a, b, 1.3), { at: 0.3 + k * 0.6, dur: 0.5, stroke: 2 });
        });
        THREE.forEach((p, i) => {
          const q = THREE[(i + 1) % 3] ?? p;
          const s = THREE[(i + 2) % 3] ?? p;
          let a0 = heading(p, q);
          let a1 = heading(p, s);
          if ((a1 - a0 + 360) % 360 > 180) {
            [a0, a1] = [a1, a0];
          }
          arc(d, p, a0, a0 + ((a1 - a0 + 360) % 360), 20, { at: 2.4 + i * 0.3 });
          pointMark(d, p, { at: 0 });
          const c: Pt = [(THREE.reduce((m, t) => m + t[0], 0)) / 3, THREE.reduce((m, t) => m + t[1], 0) / 3];
          nameAt(d, p, heading(c, p), 'ABC'[i] ?? '', { at: 0, off: 28 });
        });
        equation(d, cap(`${linesThrough(3)} lines, ${anglesNamed(3)} angles`, `${linesThrough(3)} रेखाएँ, ${anglesNamed(3)} कोण`), 3.4);
      },
      ['line', 'angle', 'point'],
    ),
    step(
      'four',
      cap(
        `With 4 points, no three on a line, there are ${linesThrough(4)} lines. At A there are 3 angles: ∠BAC, ∠CAD, ∠BAD. Each point has 3, so 4 × 3 = ${anglesNamed(4)} angles.`,
        `4 बिंदु, जिनमें कोई तीन एक रेखा पर नहीं, से ${linesThrough(4)} रेखाएँ बनती हैं। A पर 3 कोण हैं: ∠BAC, ∠CAD, ∠BAD। हर बिंदु पर 3, अतः 4 × 3 = ${anglesNamed(4)} कोण।`,
      ),
      d => {
        let k = 0;
        FOUR.forEach((a, i) => {
          FOUR.slice(i + 1).forEach(b => {
            d.line(a, b, { stroke: 2, at: 0.3 + k * 0.3, dur: 0.4 });
            k += 1;
          });
        });
        const a = FOUR[0] ?? [0, 0];
        const hs = [1, 2, 3].map(i => {
          const h = heading(a, FOUR[i] ?? a);
          return h > 180 ? h - 360 : h;
        });
        const [hb = 0, hc = 0, hd = 0] = hs;
        arc(d, a, hb, hc, 26, { at: 2.4 });
        arc(d, a, hc, hd, 26, { at: 2.8, role: 'primary' });
        arc(d, a, hb, hd, 40, { at: 3.2, dash: true });
        FOUR.forEach((p, i) => {
          pointMark(d, p, { at: 0 });
          nameAt(d, p, heading([160, 105], p), 'ABCD'[i] ?? '', { at: 0, off: 17 });
        });
        equation(d, cap(`${linesThrough(4)} lines, 4 × 3 = ${anglesNamed(4)} angles`, `${linesThrough(4)} रेखाएँ, 4 × 3 = ${anglesNamed(4)} कोण`), 3.6);
      },
      ['line', 'angle', 'point'],
      {
        question: cap('5 points, no three on a line. How many lines join them in pairs?', '5 बिंदु, कोई तीन एक रेखा पर नहीं। दो-दो को जोड़ने वाली कितनी रेखाएँ बनेंगी?'),
        options: [both('5'), both(String(linesThrough(5))), both('20')],
        answer: 1,
        why: cap(`Each of 5 points joins 4 others: 5 × 4 ÷ 2 = ${linesThrough(5)}.`, `हर बिंदु 4 से जुड़ता है: 5 × 4 ÷ 2 = ${linesThrough(5)}।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.6 Comparing angles
// ---------------------------------------------------------------------------------------------------------

const superimpose: Lesson = {
  id: 'ch2-superimpose',
  section: 'compare',
  title: cap('Comparing by superimposition', 'अध्यारोपण द्वारा कोणों की तुलना'),
  steps: [
    step(
      'move',
      cap(
        'Put ∠ABC on ∠PQR: vertex B on vertex Q and arm BC along QR. Arm BA stays inside, so ∠PQR is bigger than ∠ABC.',
        '∠ABC को ∠PQR पर रखिए: शीर्ष B, शीर्ष Q पर और भुजा BC, QR पर। भुजा BA अंदर रहती है, अतः ∠PQR, ∠ABC से बड़ा है।',
      ),
      d => {
        const b: Pt = [40, 168];
        const q: Pt = [170, 168];
        const move: Move = { at: 2, dur: 1.5, translate: [q[0] - b[0], 0] };
        angle(d, q, 0, SUPER.pqr, { arm: 120, r: 42, at: 0.2, arcRole: 'primary' });
        nameAt(d, polar(q, SUPER.pqr, 120), 155, 'P', { at: 0.6 });
        nameAt(d, polar(q, 0, 120), 270, 'R', { at: 0.6 });
        const qName = { at: 0.6, hideAt: 3.5 };
        nameAt(d, q, 270, 'Q', qName);
        label(d, [q[0], q[1] + 16], 'Q (B)', { at: 3.5, size: 16 });
        angle(d, b, 0, SUPER.abc, { arm: 90, r: 26, at: 0.8, move });
        nameAt(d, polar(b, SUPER.abc, 90), 130, 'A', { at: 1.2, move });
        nameAt(d, polar(b, 0, 90), 270, 'C', { at: 1.2, move });
        nameAt(d, b, 270, 'B', { at: 1.2, hideAt: 2 });
      },
      ['compare', 'angle', 'vertex', 'arm'],
    ),
    step(
      'equal',
      cap(
        '∠AOB placed on ∠XOY: OA falls exactly on OX and OB on OY. The two angles are equal: both come from the same turn.',
        '∠AOB को ∠XOY पर रखा: OA ठीक OX पर और OB ठीक OY पर पड़ती है। दोनों कोण समान हैं: दोनों का घुमाव समान है।',
      ),
      d => {
        const o1: Pt = [40, 168];
        const o2: Pt = [170, 168];
        const move: Move = { at: 2, dur: 1.5, translate: [o2[0] - o1[0], 0] };
        angle(d, o2, 0, SUPER.xoy, { arm: 105, r: 34, at: 0.2, arcRole: 'primary', stroke: 5 });
        angle(d, o1, 0, SUPER.aob, { arm: 105, r: 26, at: 0.8, move, armRole: 'accent' });
        nameAt(d, polar(o2, SUPER.xoy, 105), 140, 'X', { at: 0.6, hideAt: 3.5 });
        nameAt(d, polar(o2, 0, 105), 270, 'Y', { at: 0.6, hideAt: 3.5 });
        nameAt(d, o2, 270, 'O', { at: 0.6 });
        nameAt(d, polar(o1, SUPER.aob, 105), 140, 'A', { at: 1.2, hideAt: 2 });
        nameAt(d, polar(o1, 0, 105), 270, 'B', { at: 1.2, hideAt: 2 });
        nameAt(d, o1, 270, 'O', { at: 1.2, hideAt: 2 });
        nameAt(d, polar(o2, SUPER.xoy, 105), 140, 'X (A)', { at: 3.5, off: 26 });
        nameAt(d, polar(o2, 0, 105), 270, 'Y (B)', { at: 3.5 });
        equation(d, both('∠AOB = ∠XOY'), 3.7);
      },
      ['compare', 'equal', 'angle'],
    ),
    step(
      'shared-arm',
      cap(
        '∠AOB and ∠XOB share the vertex O and the arm OB. Arm OA lies inside ∠XOB. Which angle is bigger?',
        '∠AOB और ∠XOB का शीर्ष O और भुजा OB उभयनिष्ठ हैं। भुजा OA, ∠XOB के अंदर है। कौन-सा कोण बड़ा है?',
      ),
      d => {
        const o: Pt = [80, 168];
        d.line(o, polar(o, 0, 200), { stroke: 3, dur: 0.5 });
        d.line(o, polar(o, SHARED.oa, 190), { stroke: 3, at: 0.5, dur: 0.5 });
        d.line(o, polar(o, SHARED.ox, 150), { stroke: 3, at: 1, dur: 0.5 });
        arc(d, o, 0, SHARED.oa, 34, { at: 1.6 });
        arc(d, o, 0, SHARED.ox, 52, { at: 2, role: 'primary', dash: true });
        nameAt(d, o, 225, 'O', { at: 0 });
        nameAt(d, polar(o, 0, 200), 270, 'B', { at: 0.4 });
        nameAt(d, polar(o, SHARED.oa, 190), SHARED.oa + 90, 'A', { at: 0.9 });
        nameAt(d, polar(o, SHARED.ox, 150), SHARED.ox + 90, 'X', { at: 1.4 });
      },
      ['compare', 'angle', 'arm'],
      {
        question: cap('Which is bigger: ∠AOB or ∠XOB?', 'कौन-सा बड़ा है: ∠AOB या ∠XOB?'),
        options: [both('∠AOB'), both('∠XOB')],
        answer: SHARED.ox > SHARED.oa ? 1 : 0,
        why: cap('OX turns further from OB than OA does.', 'OX, OB से OA की तुलना में अधिक घूमी है।'),
      },
    ),
  ],
};

const O1: Pt = [60, 125];
const O2: Pt = [195, 125];
const LOW = -15;
const CIRCLE_R = 45;

const circleCompare: Lesson = {
  id: 'ch2-circle-compare',
  section: 'compare',
  title: cap('Comparing without superimposition', 'बिना अध्यारोपण के कोणों की तुलना'),
  steps: [
    step(
      'mark',
      cap(
        'Two cranes open their beaks. Put a see-through circle with its centre on vertex O. Mark A and B where the arms cross the circle.',
        'दो सारस अपनी चोंच खोलते हैं। पारदर्शी वृत्त का केंद्र शीर्ष O पर रखिए। जहाँ भुजाएँ वृत्त को काटती हैं वहाँ A और B अंकित कीजिए।',
      ),
      d => {
        angle(d, O1, LOW, LOW + BEAKS.left, { arm: 100, r: 18, at: 0.2 });
        angle(d, O2, LOW, LOW + BEAKS.right, { arm: 100, r: 18, at: 0.6 });
        d.circle(O1, CIRCLE_R, { role: 'primary', fill: 'tint', fillOpacity: 0.35, stroke: 2, dash: true, at: 1.2 });
        d.path(arcPoints(O1, CIRCLE_R, LOW, LOW + BEAKS.left, 10), { role: 'accent', stroke: 5, at: 1.8 });
        pointMark(d, polar(O1, LOW, CIRCLE_R), { at: 2.2, role: 'accent' });
        pointMark(d, polar(O1, LOW + BEAKS.left, CIRCLE_R), { at: 2.2, role: 'accent' });
        nameAt(d, polar(O1, LOW, CIRCLE_R), LOW - 60, 'A', { at: 2.3, off: 18 });
        nameAt(d, polar(O1, LOW + BEAKS.left, CIRCLE_R), LOW + BEAKS.left + 60, 'B', { at: 2.3, off: 18 });
        nameAt(d, O1, 180, 'O', { at: 0.2 });
        label(d, [O1[0] + 40, 190], '1', { at: 0.2, role: 'primary' });
        label(d, [O2[0] + 40, 190], '2', { at: 0.6, role: 'primary' });
      },
      ['compare', 'transparent', 'circle', 'angle'],
    ),
    step(
      'move',
      cap(
        'Slide the circle onto the second angle: centre on the vertex, OA along one arm. The other arm passes beyond B.',
        'वृत्त को दूसरे कोण पर रखिए: केंद्र शीर्ष पर और OA एक भुजा पर। दूसरी भुजा B से आगे से गुजरती है।',
      ),
      d => {
        angle(d, O1, LOW, LOW + BEAKS.left, { arm: 100, r: 18, at: 0 });
        angle(d, O2, LOW, LOW + BEAKS.right, { arm: 100, r: 18, at: 0 });
        const move: Move = { at: 0.8, dur: 1.6, translate: [O2[0] - O1[0], O2[1] - O1[1]] };
        d.circle(O1, CIRCLE_R, { role: 'primary', fill: 'tint', fillOpacity: 0.35, stroke: 2, dash: true, at: 0, move });
        d.path(arcPoints(O1, CIRCLE_R, LOW, LOW + BEAKS.left, 10), { role: 'accent', stroke: 5, at: 0, move });
        nameAt(d, polar(O1, LOW, CIRCLE_R), LOW - 60, 'A', { at: 0, move, off: 18 });
        nameAt(d, polar(O1, LOW + BEAKS.left, CIRCLE_R), LOW + BEAKS.left + 60, 'B', { at: 0, move, off: 18 });
        d.path(arcPoints(O2, CIRCLE_R, LOW + BEAKS.left, LOW + BEAKS.right, 6), { role: 'primary', stroke: 6, at: 2.6, dur: 0.5 });
        label(d, [O1[0] + 40, 190], '1', { at: 0, role: 'primary' });
        label(d, [O2[0] + 40, 190], '2', { at: 0, role: 'primary' });
      },
      ['compare', 'circle', 'angle'],
      {
        question: cap('Which crane opens its beak wider?', 'कौन-सा सारस अपनी चोंच अधिक खोलता है?'),
        options: [cap('crane 1', 'सारस 1'), cap('crane 2', 'सारस 2')],
        answer: BEAKS.right > BEAKS.left ? 1 : 0,
        why: cap('The arm of angle 2 passes beyond B, so its angle is bigger.', 'कोण 2 की भुजा B से आगे है, इसलिए उसका कोण बड़ा है।'),
      },
    ),
    step(
      'arm-length',
      cap(
        'Longer arms do not make a bigger angle. These two angles have the same turn, so they are equal.',
        'लंबी भुजाओं से कोण बड़ा नहीं होता। इन दोनों कोणों का घुमाव समान है, इसलिए दोनों कोण समान हैं।',
      ),
      d => {
        const size = 40;
        angle(d, [40, 150], 0, size, { arm: 72, r: 30, at: 0.2, label: dg(size), labelR: 54 });
        angle(d, [135, 150], 0, size, { arm: 155, r: 30, at: 0.8, label: dg(size), labelR: 54 });
      },
      ['angle', 'length', 'equal'],
      {
        question: cap('The right angle has longer arms. Is it bigger?', 'दाएँ कोण की भुजाएँ लंबी हैं। क्या वह बड़ा है?'),
        options: [cap('bigger', 'बड़ा'), cap('the same', 'समान'), cap('smaller', 'छोटा')],
        answer: 1,
        why: cap('An angle’s size is its turn, not the length of its arms.', 'कोण का आकार उसका घुमाव है, भुजाओं की लंबाई नहीं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.7 Rotating arms
// ---------------------------------------------------------------------------------------------------------

const passes = ARM_PAIRS.findIndex(a => a === SLIT);

const slit: Lesson = {
  id: 'ch2-rotating-arms',
  section: 'rotating-arms',
  title: cap('Rotating arms and a slit', 'घूर्णन भुजाएँ और झिरी'),
  steps: [
    step(
      'arms',
      cap(
        'Push two paper straws into the arms of a clip: rotating arms. Turn one straw to make the angle bigger or smaller.',
        'कागज के दो पाइप क्लिप की भुजाओं में डालिए: घूर्णन भुजा तैयार है। एक पाइप घुमाकर कोण बड़ा या छोटा कीजिए।',
      ),
      d => {
        const c: Pt = [90, 160];
        d.line(c, polar(c, 0, 190), { role: 'primary', stroke: 8, dur: 0.6 });
        d.line(c, polar(c, 20, 140), { role: 'primary', stroke: 8, at: 0.4, dur: 0.6, move: { at: 1.4, dur: 2, rotate: { c, deg: -50 } } });
        d.circle(c, 9, { role: 'ink', fill: 'tint', fillOpacity: 1, stroke: 3, at: 0.2 });
        arc(d, c, 0, 70, 40, { at: 3.5 });
      },
      ['angle', 'rotation', 'arm'],
    ),
    step(
      'slit',
      cap(
        `A slit in card has a fixed angle. Arms with a bigger or a smaller angle cannot go through it. Only arms with an equal angle pass.`,
        'गत्ते में बनी झिरी का कोण निश्चित है। झिरी से बड़े या छोटे कोण वाली भुजाएँ नहीं गुजर सकतीं। केवल समान कोण वाली भुजाएँ गुजरती हैं।',
      ),
      d => {
        ARM_PAIRS.forEach((a, i) => {
          const v: Pt = [24 + i * 100, 150];
          wedge(d, v, 74, 0, SLIT, { at: 0.2 + i * 0.3 });
          d.line(v, polar(v, 0, 68), { role: 'primary', stroke: 5, at: 1.2 + i * 0.5, dur: 0.4 });
          d.line(v, polar(v, a, 68), { role: 'primary', stroke: 5, at: 1.2 + i * 0.5, dur: 0.4 });
          label(d, [v[0] + 40, 180], String(i + 1), { at: 1.2 + i * 0.5, role: 'accent' });
        });
      },
      ['angle', 'arm', 'compare'],
      {
        question: cap('Which pair of arms can pass through the slit?', 'कौन-सी भुजाएँ झिरी से गुजर सकती हैं?'),
        options: ARM_PAIRS.map((_, i) => both(String(i + 1))),
        answer: passes,
        why: cap('Only pair 3 has the same angle as the slit.', 'केवल 3 का कोण झिरी के कोण के समान है।'),
      },
    ),
    step(
      'cut',
      cap(
        'Cut the arms shorter: the angle stays the same. Passing the slit depends only on the angle, not on the arm length.',
        'भुजाओं को काटकर छोटा कीजिए: कोण वही रहता है। झिरी से गुजरना केवल कोण पर निर्भर करता है, भुजाओं की लंबाई पर नहीं।',
      ),
      d => {
        const v: Pt = [70, 160];
        d.line(v, polar(v, 0, 210), { stroke: 3, dur: 0.5, hideAt: 1.6 });
        d.line(v, polar(v, SLIT, 200), { stroke: 3, dur: 0.5, hideAt: 1.6 });
        d.line(polar(v, 0, 110), polar(v, 0, 210), { role: 'grid', stroke: 3, dash: true, at: 1.6, dur: 0.2 });
        d.line(polar(v, SLIT, 110), polar(v, SLIT, 200), { role: 'grid', stroke: 3, dash: true, at: 1.6, dur: 0.2 });
        d.line(v, polar(v, 0, 110), { stroke: 3, at: 1.6, dur: 0.2 });
        d.line(v, polar(v, SLIT, 110), { stroke: 3, at: 1.6, dur: 0.2 });
        angle(d, v, 0, SLIT, { arm: 0, r: 40, at: 0.4, label: dg(SLIT), labelR: 62 });
        equation(d, cap(`still ${dg(SLIT)}`, `अभी भी ${dg(SLIT)}`), 2.2);
      },
      ['angle', 'length', 'equal'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.8 Special angles
// ---------------------------------------------------------------------------------------------------------

const SO: Pt = [160, 150];

const straightRight: Lesson = {
  id: 'ch2-straight-right',
  section: 'special',
  title: cap('Straight angle and right angle', 'सरल कोण और समकोण'),
  steps: [
    step(
      'straight',
      cap(
        'Open a book flat on a table: the cover makes a half turn. Both arms lie on one straight line. This is a straight angle, ∠AOB.',
        'पुस्तक को मेज पर पूरा खोलिए: कवर आधा घुमाव लेता है। दोनों भुजाएँ एक सरल रेखा पर हैं। यह सरल कोण ∠AOB है।',
      ),
      d => {
        d.line(SO, polar(SO, 0, 125), { stroke: 4, dur: 0.5 });
        d.line(SO, polar(SO, 0, 125), { role: 'accent', stroke: 4, at: 0.5, dur: 0.2, move: { at: 0.8, dur: 2, rotate: { c: SO, deg: -STRAIGHT } } });
        arc(d, SO, 0, STRAIGHT, 32, { at: 2.9, dur: 0.6 });
        nameAt(d, polar(SO, 180, 125), 270, 'A', { at: 2.9 });
        nameAt(d, SO, 270, 'O', { at: 0 });
        nameAt(d, polar(SO, 0, 125), 270, 'B', { at: 0 });
        equation(d, cap(`half turn: ∠AOB = ${dg(STRAIGHT)}`, `आधा घुमाव: ∠AOB = ${dg(STRAIGHT)}`), 3.4);
      },
      ['straight angle', 'half', 'turn', 'book'],
    ),
    step(
      'split',
      cap(
        'Any ray OC from O splits the straight angle into two angles, ∠AOC and ∠COB. Can we make the two equal?',
        'O से निकली कोई भी किरण OC सरल कोण को दो कोणों ∠AOC और ∠COB में बाँटती है। क्या दोनों को समान बना सकते हैं?',
      ),
      d => {
        arrowLine(d, polar(SO, 180, 130), polar(SO, 0, 130), { dur: 0.5 });
        const c = 118;
        d.line(SO, polar(SO, c, 120), { stroke: 3, at: 0.6, dur: 0.5 });
        arrowHead(d, SO, polar(SO, c, 120), { at: 1 });
        arc(d, SO, 0, c, 30, { at: 1.3 });
        arc(d, SO, c, 180, 42, { at: 1.7, role: 'primary' });
        nameAt(d, polar(SO, c, 120), c - 90, 'C', { at: 1.1, off: 16 });
        nameAt(d, polar(SO, 180, 110), 270, 'A', { at: 0.4 });
        nameAt(d, SO, 270, 'O', { at: 0.4 });
        nameAt(d, polar(SO, 0, 110), 270, 'B', { at: 0.4 });
      },
      ['straight angle', 'ray', 'angle'],
    ),
    step(
      'fold',
      cap(
        'Fold the paper through O so that OB lies exactly on OA. Open it: the fold OC makes two equal angles. Each is a right angle.',
        'कागज को O से इस प्रकार मोड़िए कि OB, OA को पूरी तरह ढक ले। खोलने पर मोड़ OC से दो समान कोण बनते हैं। प्रत्येक समकोण है।',
      ),
      d => {
        const top = 62;
        d.rect([40, top], [160, SO[1]], { fill: 'tint', fillOpacity: 0.7, stroke: 1.5, dur: 0.4 });
        const flip: Move = { at: 1, dur: 1.6, flip: { a: SO, b: [SO[0], top] } };
        d.rect([160, top], [280, SO[1]], { fill: 'tint', fillOpacity: 0.7, stroke: 1.5, dur: 0.4, move: flip, hideAt: 3 });
        d.line(SO, [280, SO[1]], { role: 'accent', stroke: 4, at: 0.4, move: flip, hideAt: 3 });
        d.rect([160, top], [280, SO[1]], { fill: 'tint', fillOpacity: 0.7, stroke: 1.5, at: 3, dur: 0 });
        d.line(SO, [280, SO[1]], { role: 'accent', stroke: 4, at: 3, dur: 0 });
        d.line(SO, [40, SO[1]], { role: 'ink', stroke: 4, at: 0.4 });
        d.line(SO, [SO[0], top], { role: 'primary', stroke: 3, dash: true, at: 3.2, dur: 0.5 });
        rightAngleMark(d, SO, 0, 90, 16, { at: 3.7 });
        rightAngleMark(d, SO, 90, 180, 16, { at: 3.7 });
        nameAt(d, [SO[0], top], 90, 'C', { at: 3.5, off: 12 });
        nameAt(d, [40, SO[1]], 270, 'A', { at: 0.4 });
        nameAt(d, SO, 270, 'O', { at: 0.4 });
        nameAt(d, [280, SO[1]], 270, 'B', { at: 3 });
        equation(d, cap('straight angle = 2 right angles', 'सरल कोण = 2 समकोण'), 4);
      },
      ['right angle', 'straight angle', 'paper', 'equal'],
    ),
    step(
      'perpendicular',
      cap(
        'Two lines that meet at a right angle are perpendicular lines. The small square marks the right angle.',
        'जब दो रेखाएँ समकोण पर मिलती हैं तब वे लंब रेखाएँ कहलाती हैं। छोटा वर्ग समकोण को दर्शाता है।',
      ),
      d => {
        const m: Pt = [160, 105];
        arrowLine(d, polar(m, 200, 120), polar(m, 20, 120), { dur: 0.6 });
        arrowLine(d, polar(m, 290, 82), polar(m, 110, 82), { at: 0.7, dur: 0.6 });
        rightAngleMark(d, m, 20, 110, 16, { at: 1.5 });
      },
      ['perpendicular line', 'right angle', 'line'],
      {
        question: cap('A straight angle is half a turn. What part of a full turn is a right angle?', 'सरल कोण आधा घुमाव है। समकोण पूर्ण घुमाव का कितना भाग है?'),
        options: [both('1/2'), both('1/3'), both('1/4')],
        answer: ['1/2', '1/3', '1/4'].indexOf(`1/${FULL_TURN / RIGHT}`),
        why: cap('Half of a half turn is a quarter turn.', 'आधे घुमाव का आधा, पूर्ण घुमाव का चतुर्थांश है।'),
      },
    ),
  ],
};

const SORT_SET = [
  { a0: 200, size: 140 },
  { a0: 30, size: 35 },
  { a0: 120, size: 90 },
] as const;

const acuteObtuse: Lesson = {
  id: 'ch2-acute-obtuse',
  section: 'special',
  title: cap('Acute and obtuse angles', 'न्यून कोण और अधिक कोण'),
  steps: [
    step(
      'acute',
      cap(
        'An angle smaller than a right angle is an acute angle. Its turn is less than a quarter of a full turn. Acute means sharp.',
        'समकोण से छोटा कोण न्यून कोण कहलाता है। इसका घुमाव पूर्ण घुमाव के चतुर्थांश से कम है। न्यून का अर्थ नुकीला है।',
      ),
      d => {
        const v: Pt = [110, 165];
        d.line(v, polar(v, 90, 135), { role: 'grid', stroke: 2.5, dash: true, dur: 0.5 });
        rightAngleMark(d, v, 0, 90, 14, { role: 'grid', at: 0.4 });
        angle(d, v, 0, 45, { arm: 165, r: 44, at: 0.8 });
        label(d, polar(v, 22, 82), KIND.acute, { at: 1.6, role: 'accent', size: 15 });
        label(d, polar(v, 90, 148), KIND.right, { at: 0.5, role: 'primary', size: 14 });
      },
      ['acute angle', 'right angle'],
    ),
    step(
      'obtuse',
      cap(
        'An angle bigger than a right angle but smaller than a straight angle is an obtuse angle. Obtuse means blunt.',
        'समकोण से बड़ा पर सरल कोण से छोटा कोण अधिक कोण कहलाता है। अधिक का अर्थ कुंद है।',
      ),
      d => {
        const v: Pt = [160, 165];
        d.line(v, polar(v, 90, 125), { role: 'grid', stroke: 2.5, dash: true, dur: 0.5 });
        d.line(v, polar(v, 180, 125), { role: 'grid', stroke: 2.5, dash: true, dur: 0.5 });
        angle(d, v, 0, 130, { arm: 125, r: 34, at: 0.8 });
        label(d, polar(v, 32, 75), KIND.obtuse, { at: 1.6, role: 'accent', size: 15 });
      },
      ['obtuse angle', 'right angle', 'straight angle'],
    ),
    step(
      'sort',
      cap(
        'Up to a right angle: acute. Between a right angle and a straight angle: obtuse. Look at the three angles.',
        'समकोण से कम: न्यून कोण। समकोण और सरल कोण के बीच: अधिक कोण। तीनों कोणों को देखिए।',
      ),
      d => {
        SORT_SET.forEach(({ a0, size }, i) => {
          const v = fitAngle(58 + i * 102, 100, a0, size, 46, 18);
          if (size === RIGHT) {
            d.line(v, polar(v, a0, 46), { stroke: 2.5, at: 0.3 + i * 0.6 });
            d.line(v, polar(v, a0 + size, 46), { stroke: 2.5, at: 0.3 + i * 0.6 });
            rightAngleMark(d, v, a0, a0 + size, 12, { at: 0.7 + i * 0.6 });
          } else {
            angle(d, v, a0, a0 + size, { arm: 46, r: 18, at: 0.3 + i * 0.6 });
          }
          label(d, [58 + i * 102, 172], String(i + 1), { at: 0.5 + i * 0.6, role: 'primary' });
        });
      },
      ['acute angle', 'obtuse angle', 'right angle'],
      {
        question: cap('Which angle is obtuse?', 'कौन-सा कोण अधिक कोण है?'),
        options: SORT_SET.map((_, i) => both(String(i + 1))),
        answer: SORT_SET.findIndex(s => kindOf(s.size) === 'obtuse'),
        why: cap('Angle 1 opens wider than a right angle, but less than a straight angle.', 'कोण 1 समकोण से अधिक पर सरल कोण से कम खुला है।'),
      },
    ),
  ],
};

/** Draws one triangle figure (level 1, 2, 3...) in `v` with an arc on each acute angle; returns the count. */
function acuteTriangles(d: Draw, v: View, level: number, at: number, arcs: boolean): number {
  const segs = acuteFigure(level);
  segs.forEach(([a, b], i) => d.line(v.p(a[0], a[1]), v.p(b[0], b[1]), { stroke: 2, at: at + (i < 3 ? 0 : 0.3), dur: 0.4 }));
  const found = acuteAngles(segs);
  if (arcs) {
    found.forEach(({ v: p, from, to }, i) => {
      arc(d, v.p(p[0], p[1]), from + 6, to - 6, Math.max(7, v.len(0.08)), { at: at + 0.8 + i * 0.05, dur: 0.2, role: i % 2 ? 'primary' : 'accent', stroke: 2.5 });
    });
  }
  return found.length;
}

const acutePattern: Lesson = {
  id: 'ch2-acute-pattern',
  section: 'special',
  title: cap('Counting acute angles', 'न्यून कोण गिनना'),
  steps: [
    step(
      'two',
      cap(
        `The first triangle has ${acuteAngles(acuteFigure(1)).length} acute angles. Join the midpoints of its sides: each midpoint adds 3 more, so now there are ${acuteAngles(acuteFigure(2)).length}.`,
        `पहले त्रिभुज में ${acuteAngles(acuteFigure(1)).length} न्यून कोण हैं। भुजाओं के मध्य-बिंदु जोड़िए: हर मध्य-बिंदु पर 3 और, अब ${acuteAngles(acuteFigure(2)).length} हो गए।`,
      ),
      d => {
        const a = acuteTriangles(d, new View(1, TRI_H, { x: 20, y: 40, w: 125, h: 125 }), 1, 0.2, true);
        const b = acuteTriangles(d, new View(1, TRI_H, { x: 165, y: 40, w: 135, h: 135 }), 2, 1.6, true);
        label(d, [82, 188], String(a), { at: 1.4, role: 'accent', size: 18 });
        label(d, [232, 188], String(b), { at: 3.6, role: 'accent', size: 18 });
      },
      ['acute angle', 'triangle'],
    ),
    step(
      'pattern',
      cap(
        `Count again in each new figure: ${[1, 2, 3].map(k => acuteAngles(acuteFigure(k)).length).join(', ')}... Can you see the pattern?`,
        `हर नई आकृति में फिर गिनिए: ${[1, 2, 3].map(k => acuteAngles(acuteFigure(k)).length).join(', ')}... क्या आप पैटर्न देखते हैं?`,
      ),
      d => {
        const counts = [1, 2, 3].map((level, i) =>
          acuteTriangles(d, new View(1, TRI_H, { x: 14 + i * 100, y: 50, w: 92, h: 92 }), level, 0.3 + i * 0.8, false),
        );
        counts.forEach((n, i) => label(d, [60 + i * 100, 150], String(n), { at: 1 + i * 0.8, role: 'accent', size: 18 }));
        equation(d, `${counts.join(', ')}, ?`, 3);
      },
      ['acute angle', 'triangle'],
      (() => {
        const next = acuteAngles(acuteFigure(4)).length;
        const opts = [next - 3, next, next + 3];
        return {
          question: cap('How many acute angles will the next figure have?', 'अगली आकृति में कितने न्यून कोण होंगे?'),
          options: opts.map(n => both(String(n))),
          answer: 1,
          why: cap(`Each figure adds 9 more: ${next - 9} + 9 = ${next}.`, `हर आकृति में 9 बढ़ते हैं: ${next - 9} + 9 = ${next}।`),
        };
      })(),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.9 Measuring angles
// ---------------------------------------------------------------------------------------------------------

const DIV_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const dividesText = DIV_LIST.filter(DIVIDES_360).join(', ');

const degrees: Lesson = {
  id: 'ch2-degrees',
  section: 'measure',
  title: cap('Degrees', 'अंश (डिग्री)'),
  steps: [
    step(
      'parts',
      cap(
        `Split the full turn at the centre of a circle into ${FULL_TURN} equal parts. Each part is 1 degree, written 1°.`,
        `वृत्त के केंद्र पर पूर्ण घुमाव को ${FULL_TURN} बराबर भागों में बाँटिए। प्रत्येक भाग का माप 1 अंश (डिग्री) है, जिसे 1° लिखते हैं।`,
      ),
      d => {
        const c: Pt = [160, 105];
        const r = 78;
        d.circle(c, r, { stroke: 2, dur: 0.4 });
        for (let k = 0; k < FULL_TURN; k++) {
          const long = k % 10 === 0;
          d.line(polar(c, k, r), polar(c, k, r - (long ? 10 : 4)), { role: long ? 'ink' : 'grid', stroke: 1, at: 0.4 + (k / FULL_TURN) * 2.4, dur: 0.05 });
        }
        pointMark(d, c, { at: 0 });
        equation(d, cap(`${FULL_TURN} parts, each 1°`, `${FULL_TURN} भाग, प्रत्येक 1°`), 3);
      },
      ['degree', 'circle', 'divide'],
    ),
    step(
      'thirty',
      cap(
        `This angle holds ${KAL} units of 1°. So its measure is ${dg(KAL)}.`,
        `इस कोण में 1° की ${KAL} इकाइयाँ हैं। इसलिए इसका माप ${dg(KAL)} है।`,
      ),
      d => {
        const v: Pt = [50, 175];
        d.line(v, polar(v, 0, 250), { stroke: 2.5, dur: 0.5 });
        d.line(v, polar(v, KAL, 250), { stroke: 2.5, dur: 0.5 });
        d.path(arcPoints(v, 215, 0, KAL, 30), { role: 'grid', stroke: 1, at: 0.5 });
        for (let k = 1; k < KAL; k++) {
          d.line(polar(v, k, 200), polar(v, k, 215), { role: k % 10 === 0 ? 'accent' : 'ink', stroke: 1, at: 0.6 + k * 0.06, dur: 0.05 });
        }
        label(d, polar(v, KAL / 2, 165), cap(`${KAL} units`, `${KAL} इकाई`), { at: 2.6, role: 'accent', size: 15 });
        equation(d, cap(`${KAL} units of 1° = ${dg(KAL)}`, `1° की ${KAL} इकाई = ${dg(KAL)}`), 2.8);
      },
      ['degree', 'angle', 'measure'],
      {
        question: cap('How many 1° parts fit in a right angle?', 'एक समकोण में 1° के कितने भाग हैं?'),
        options: [both('30'), both(String(RIGHT)), both('180')],
        answer: 1,
        why: cap(`A right angle is a quarter turn: ${FULL_TURN} ÷ 4 = ${RIGHT}.`, `समकोण चौथाई घुमाव है: ${FULL_TURN} ÷ 4 = ${RIGHT}।`),
      },
    ),
    step(
      'turns',
      cap(
        `A full turn is ${dg(FULL_TURN)}. A straight angle is half of it: ${dg(STRAIGHT)}. Two right angles make a straight angle, so a right angle is ${dg(RIGHT)}.`,
        `पूर्ण घुमाव ${dg(FULL_TURN)} है। सरल कोण इसका आधा है: ${dg(STRAIGHT)}। दो समकोण मिलकर सरल कोण बनाते हैं, इसलिए समकोण ${dg(RIGHT)} का है।`,
      ),
      d => {
        const y = 105;
        const full: Pt = [58, y];
        d.circle(full, 36, { role: 'grid', stroke: 1.5, dash: true });
        d.line(full, polar(full, 0, 40), { stroke: 3 });
        arc(d, full, 0, 350, 20, { at: 0.4, dur: 0.8 });
        const st: Pt = [160, y + 14];
        d.line(polar(st, 180, 44), polar(st, 0, 44), { stroke: 3, at: 1 });
        arc(d, st, 0, 180, 20, { at: 1.4 });
        const rt: Pt = [240, y + 14];
        d.line(rt, polar(rt, 0, 50), { stroke: 3, at: 2 });
        d.line(rt, polar(rt, 90, 50), { stroke: 3, at: 2 });
        rightAngleMark(d, rt, 0, 90, 14, { at: 2.4 });
        ([[58, FULL_TURN, KIND.full], [160, STRAIGHT, KIND.straight], [262, RIGHT, KIND.right]] as const).forEach(([x, n, k], i) => {
          label(d, [x, 158], k, { size: 14, at: 0.6 + i, role: 'primary' });
          label(d, [x, 180], dg(n), { size: 18, at: 0.8 + i, role: 'accent' });
        });
      },
      ['degree', 'straight angle', 'right angle', 'complete angle'],
    ),
    step(
      'why-360',
      cap(
        `Why ${FULL_TURN}? It divides exactly by ${dividesText}, but not by 7. It also divides by 12 and 24.`,
        `${FULL_TURN} ही क्यों? यह ${dividesText} से पूरा विभाजित होता है, पर 7 से नहीं। यह 12 और 24 से भी विभाजित होता है।`,
      ),
      d => {
        DIV_LIST.forEach((n, i) => {
          const x = 60 + (i % 5) * 50;
          const y = i < 5 ? 55 : 130;
          const ok = DIVIDES_360(n);
          label(d, [x, y], `÷${n}`, { size: 16, role: 'primary', at: 0.3 + i * 0.25 });
          label(d, [x, y + 26], ok ? String(FULL_TURN / n) : num(FULL_TURN / n, 1), { size: 16, role: 'ink', at: 0.4 + i * 0.25 });
          if (!ok) {
            d.line([x - 22, y + 33], [x + 22, y + 19], { role: 'accent', stroke: 3, at: 0.6 + i * 0.25 });
          }
        });
        equation(d, cap(`${FULL_TURN} ÷ 12 = ${FULL_TURN / 12},  ${FULL_TURN} ÷ 24 = ${FULL_TURN / 24}`, `${FULL_TURN} ÷ 12 = ${FULL_TURN / 12},  ${FULL_TURN} ÷ 24 = ${FULL_TURN / 24}`), 3);
      },
      ['divide', 'degree'],
    ),
    step(
      'eight',
      cap(
        `A circle cut into 8 equal parts: each angle at the centre is ${FULL_TURN} ÷ 8 = ${dg(FULL_TURN / 8)}.`,
        `वृत्त को 8 बराबर भागों में बाँटा: केंद्र पर प्रत्येक कोण ${FULL_TURN} ÷ 8 = ${dg(FULL_TURN / 8)} है।`,
      ),
      d => {
        const c: Pt = [160, 105];
        d.circle(c, 76, { stroke: 2, dur: 0.4 });
        for (let k = 0; k < 8; k++) {
          d.line(c, polar(c, k * 45, 76), { stroke: 2, at: 0.4 + k * 0.2, dur: 0.3 });
        }
        arc(d, c, 0, 45, 34, { at: 2.2 });
        label(d, polar(c, 22.5, 54), dg(FULL_TURN / 8), { at: 2.5, role: 'accent', size: 15 });
      },
      ['circle', 'divide', 'degree'],
      {
        question: cap('A circle is cut into 12 equal parts. What is each angle?', 'वृत्त को 12 बराबर भागों में बाँटा। प्रत्येक कोण कितना है?'),
        options: [both(dg(FULL_TURN / 12)), both('12°'), both('36°')],
        answer: 0,
        why: cap(`${FULL_TURN} ÷ 12 = ${FULL_TURN / 12}`, `${FULL_TURN} ÷ 12 = ${FULL_TURN / 12}`),
      },
    ),
  ],
};

const PC: Pt = [160, 180];
const PR = 100;

const protractorLesson: Lesson = {
  id: 'ch2-protractor',
  section: 'measure',
  title: cap('Measuring with a protractor', 'चाँदे से कोण मापना'),
  steps: [
    step(
      'marks',
      cap(
        'A protractor is a half circle split into 180 parts of 1°. There is a long mark every 10° and a middle mark every 5°.',
        'चाँदा (कोणमापक) एक अर्धवृत्त है, जिसे 1° के 180 भागों में बाँटा गया है। हर 10° पर लंबा और हर 5° पर मध्यम चिह्न है।',
      ),
      d => {
        protractor(d, PC, PR + 20, { every: 1, at: 0.2 });
        equation(d, cap(`${STRAIGHT} parts of 1°`, `1° के ${STRAIGHT} भाग`), 1.4);
      },
      ['protractor', 'semicircle', 'degree'],
    ),
    step(
      'kal',
      cap(
        `Put the centre on vertex A and arm AL along the base line. Count from AL to AK: 3 long marks, ${KAL} units. ∠KAL = ${dg(KAL)}.`,
        `केंद्र शीर्ष A पर और भुजा AL आधार रेखा पर रखिए। AL से AK तक 3 लंबे चिह्न, यानी ${KAL} इकाई। ∠KAL = ${dg(KAL)}।`,
      ),
      d => {
        protractor(d, PC, PR, { every: 1, at: 0 });
        d.line(PC, polar(PC, 0, 135), { stroke: 3, at: 0.8 });
        d.line(PC, polar(PC, KAL, 135), { stroke: 3, at: 1.2 });
        [10, 20, 30].forEach((n, i) => d.line(polar(PC, n, PR), polar(PC, n, PR - 14), { role: 'accent', stroke: 3, at: 1.8 + i * 0.4, dur: 0.2 }));
        label(d, polar(PC, KAL + 9, PR + 14), String(KAL), { size: 15, role: 'accent', at: 3 });
        nameAt(d, PC, 270, 'A', { at: 0.8 });
        nameAt(d, polar(PC, 0, 135), 270, 'L', { at: 0.8 });
        nameAt(d, polar(PC, KAL, 135), KAL, 'K', { at: 1.2, off: 12 });
        equation(d, both(`∠KAL = ${dg(KAL)}`), 3.2);
      },
      ['protractor', 'measure', 'angle'],
    ),
    step(
      'two-scales',
      cap(
        `A marked protractor has two scales: one counts from the right, one from the left. Arms OT and OS cross the outer scale at ${TOS.t} and ${TOS.s}.`,
        `चिह्नित चाँदे पर संख्याओं के दो सेट हैं: एक दाएँ से, एक बाएँ से। भुजाएँ OT और OS बाहरी स्केल पर ${TOS.t} और ${TOS.s} से गुजरती हैं।`,
      ),
      d => {
        protractor(d, PC, PR, { at: 0, numbers: [0, 90, 180], inner: true });
        const dt = STRAIGHT - TOS.t;
        const ds = STRAIGHT - TOS.s;
        d.line(PC, polar(PC, dt, 125), { stroke: 3, at: 1 });
        d.line(PC, polar(PC, ds, 125), { stroke: 3, at: 1.4 });
        label(d, polar(PC, dt + 7, PR + 12), String(TOS.t), { size: 15, role: 'accent', at: 1.6 });
        label(d, polar(PC, ds - 8, PR + 12), String(TOS.s), { size: 15, role: 'accent', at: 1.8 });
        nameAt(d, polar(PC, dt, 125), dt, 'T', { at: 1, off: 11 });
        nameAt(d, polar(PC, ds, 125), ds, 'S', { at: 1.4, off: 11 });
        nameAt(d, PC, 270, 'O', { at: 0.5 });
        arc(d, PC, ds, dt, 26, { at: 2.2 });
        equation(d, both(`∠TOS = ${TOS.s} − ${TOS.t} = ${dg(TOS.s - TOS.t)}`), 2.6);
      },
      ['protractor', 'measure', 'subtract'],
      {
        question: cap(`OT is on ${TOS.t} and OS is on ${TOS.s}. What is ∠TOS?`, `OT, ${TOS.t} पर और OS, ${TOS.s} पर है। ∠TOS कितना है?`),
        options: [both(dg(TOS.s - TOS.t)), both(dg(TOS.s + TOS.t)), both(dg(TOS.s))],
        answer: 0,
        why: cap(`Count the units between them: ${TOS.s} − ${TOS.t} = ${TOS.s - TOS.t}.`, `दोनों के बीच की इकाइयाँ: ${TOS.s} − ${TOS.t} = ${TOS.s - TOS.t}।`),
      },
    ),
    step(
      'zero',
      cap(
        `Easier: put the centre on vertex O and arm OB through 0. Read the scale that starts at that 0: ∠AOB = ${dg(AOB_READ)}.`,
        `आसान तरीका: केंद्र शीर्ष O पर और भुजा OB को 0 से गुजारिए। उसी 0 से शुरू होने वाला स्केल पढ़िए: ∠AOB = ${dg(AOB_READ)}।`,
      ),
      d => {
        protractor(d, PC, PR, { at: 0, numbers: [0, 90, 180], inner: true });
        d.line(PC, polar(PC, 0, 135), { stroke: 3, at: 0.8 });
        d.line(PC, polar(PC, AOB_READ, 125), { stroke: 3, at: 1.2 });
        label(d, polar(PC, AOB_READ - 13, PR - 44), String(AOB_READ), { size: 15, role: 'accent', at: 1.8 });
        nameAt(d, PC, 270, 'O', { at: 0.8 });
        nameAt(d, polar(PC, 0, 135), 270, 'B', { at: 0.8 });
        nameAt(d, polar(PC, AOB_READ, 125), AOB_READ, 'A', { at: 1.2, off: 11 });
        equation(d, both(`∠AOB = ${dg(AOB_READ)}`), 2.2);
      },
      ['protractor', 'measure', 'angle'],
    ),
    step(
      'mistake',
      cap(
        'Careful: each mark has two numbers. Start from the 0 that lies on an arm, and read that same scale.',
        'ध्यान दीजिए: हर चिह्न पर दो संख्याएँ हैं। जिस 0 पर भुजा है, उसी 0 से शुरू होने वाला स्केल पढ़िए।',
      ),
      d => {
        protractor(d, PC, PR, { at: 0, numbers: [0, 90, 180], inner: true });
        d.line(PC, polar(PC, 0, 135), { stroke: 3, at: 0.8 });
        d.line(PC, polar(PC, MISREAD, 130), { stroke: 3, at: 1.2 });
        label(d, polar(PC, MISREAD - 9, PR - 40), String(MISREAD), { size: 15, role: 'primary', at: 1.8 });
        label(d, polar(PC, MISREAD + 16, PR - 22), String(STRAIGHT - MISREAD), { size: 15, role: 'ink', at: 1.8 });
        nameAt(d, PC, 270, 'O', { at: 0.8 });
        nameAt(d, polar(PC, 0, 135), 270, 'B', { at: 0.8 });
      },
      ['protractor', 'measure'],
      {
        question: cap(`Arm OB is on the inner 0. The other arm shows ${MISREAD} and ${STRAIGHT - MISREAD}. The angle?`, `भुजा OB आंतरिक 0 पर है। दूसरी भुजा पर ${MISREAD} और ${STRAIGHT - MISREAD} हैं। कोण कितना है?`),
        options: [both(dg(MISREAD)), both(dg(STRAIGHT - MISREAD))],
        answer: kindOf(MISREAD) === 'acute' ? 0 : 1,
        why: cap(`Read the inner scale from its 0. The angle is acute: ${dg(MISREAD)}.`, `आंतरिक स्केल उसके 0 से पढ़िए। कोण न्यून है: ${dg(MISREAD)}।`),
      },
    ),
  ],
};

const FC: Pt = [160, 172];
const FR = 108;

function semicircle(d: Draw, at: number, o: Opts = {}): void {
  d.poly([polar(FC, 0, FR), ...arcPoints(FC, FR, 0, 180, 30)], { role: 'ink', fill: 'tint', fillOpacity: 0.7, stroke: 2, at, dur: 0.4, ...o });
}
function creases(d: Draw, degs: readonly number[], at: number, role: Role = 'primary'): void {
  degs.forEach((deg, i) => d.line(FC, polar(FC, deg, FR), { role, stroke: 2, dash: true, at: at + i * 0.15, dur: 0.4 }));
}
/** Folding the left part of the half circle (from `from` to 180°) over the crease at `crease`. */
function foldOver(d: Draw, from: number, crease: number, at: number): void {
  d.poly([FC, ...arcPoints(FC, FR, from, 180, 20)], {
    role: 'accent',
    fill: 'glow',
    fillOpacity: 0.5,
    stroke: 2,
    at,
    dur: 0.3,
    move: { at: at + 0.4, dur: 1.4, flip: { a: FC, b: polar(FC, crease, 10) } },
    hideAt: at + 2.2,
  });
}

const paperProtractor: Lesson = {
  id: 'ch2-paper-protractor',
  section: 'measure',
  title: cap('Make your own protractor', 'स्वयं का चाँदा बनाएँ'),
  steps: [
    step(
      'half',
      cap(
        `Cut out a paper circle: a full turn, ${dg(FULL_TURN)}. Fold it into two equal halves and cut along the fold. Write 0° and ${dg(STRAIGHT)} at its ends.`,
        `कागज का एक वृत्त काटिए: पूरा चक्कर ${dg(FULL_TURN)}। इसे मोड़कर दो समान आधे भाग बनाइए और मोड़ से काटिए। सिरों पर 0° और ${dg(STRAIGHT)} लिखिए।`,
      ),
      d => {
        const c: Pt = [160, 115];
        const r = 75;
        d.poly(arcPoints(c, r, 0, 180, 30), { fill: 'tint', fillOpacity: 0.7, stroke: 2, dur: 0.4 });
        d.poly(arcPoints(c, r, 180, 360, 30), {
          role: 'accent',
          fill: 'glow',
          fillOpacity: 0.5,
          stroke: 2,
          dur: 0.4,
          move: { at: 0.8, dur: 1.4, flip: { a: polar(c, 180, r), b: polar(c, 0, r) } },
          hideAt: 2.4,
        });
        d.line(polar(c, 180, r), polar(c, 0, r), { role: 'primary', stroke: 2, dash: true, at: 0.5 });
        label(d, [c[0] + r, c[1] + 18], '0°', { at: 2.4, role: 'accent' });
        label(d, [c[0] - r, c[1] + 18], dg(STRAIGHT), { at: 2.4, role: 'accent' });
        equation(d, both(`${dg(FULL_TURN)} ÷ 2 = ${dg(FOLDS[0])}`), 2.8);
      },
      ['circle', 'half', 'semicircle', 'paper'],
    ),
    step(
      'quarter',
      cap(
        `Fold the half circle in half again. The fold marks a quarter of a full turn: ${dg(FOLDS[0])} ÷ 2 = ${dg(FOLDS[1])}.`,
        `अर्धवृत्त को फिर आधा मोड़िए। मोड़ पूर्ण घुमाव का चतुर्थांश दर्शाता है: ${dg(FOLDS[0])} ÷ 2 = ${dg(FOLDS[1])}।`,
      ),
      d => {
        semicircle(d, 0);
        foldOver(d, 90, 90, 0.5);
        creases(d, [90], 2.7);
        label(d, polar(FC, 90, FR + 14), dg(FOLDS[1]), { at: 3, role: 'accent' });
        label(d, [FC[0] + FR, FC[1] + 18], '0°', { at: 0.3 });
        label(d, [FC[0] - FR, FC[1] + 18], dg(STRAIGHT), { at: 0.3 });
      },
      ['quarter', 'right angle', 'semicircle'],
    ),
    step(
      'eighth',
      cap(
        `Fold once more: half of ${dg(FOLDS[1])} is ${dg(FOLDS[2])}. The new folds mark ${dg(FOLDS[2])} and ${dg(STRAIGHT)} − ${dg(FOLDS[2])} = ${dg(STRAIGHT - FOLDS[2])}.`,
        `एक बार और मोड़िए: ${dg(FOLDS[1])} का आधा ${dg(FOLDS[2])} है। नए मोड़ ${dg(FOLDS[2])} और ${dg(STRAIGHT)} − ${dg(FOLDS[2])} = ${dg(STRAIGHT - FOLDS[2])} दर्शाते हैं।`,
      ),
      d => {
        semicircle(d, 0);
        creases(d, [90], 0.2, 'grid');
        creases(d, [FOLDS[2], STRAIGHT - FOLDS[2]], 0.8);
        label(d, polar(FC, 90, FR + 14), dg(FOLDS[1]), { at: 0.3 });
        label(d, polar(FC, FOLDS[2], FR + 18), dg(FOLDS[2]), { at: 1.4, role: 'accent' });
        label(d, polar(FC, STRAIGHT - FOLDS[2], FR + 18), dg(STRAIGHT - FOLDS[2]), { at: 1.4, role: 'accent' });
        label(d, [FC[0] + FR, FC[1] + 18], '0°', { at: 0.3 });
        label(d, [FC[0] - FR, FC[1] + 18], dg(STRAIGHT), { at: 0.3 });
      },
      ['protractor', 'degree', 'half'],
    ),
    step(
      'sixteenth',
      cap(
        `One more fold gives marks at ${[1, 3, 5, 7].map(k => dg(k * FOLDS[3])).join(', ')}. Name them A to I.`,
        `एक और मोड़ से ${[1, 3, 5, 7].map(k => dg(k * FOLDS[3])).join(', ')} पर निशान मिलते हैं। इन्हें A, B, C, … नाम दीजिए।`,
      ),
      d => {
        semicircle(d, 0);
        creases(d, [45, 90, 135], 0.2, 'grid');
        creases(d, [1, 3, 5, 7].map(k => k * FOLDS[3]), 0.8);
        for (let k = 0; k <= 8; k++) {
          nameAt(d, polar(FC, k * FOLDS[3], FR), k * FOLDS[3], 'ABCDEFGHI'[k] ?? '', { at: 1.6 + k * 0.1, off: 13, size: 15 });
        }
        nameAt(d, FC, 270, 'O', { at: 0.2 });
      },
      ['protractor', 'degree', 'equal'],
      {
        question: cap('∠AOB = ∠BOC = … = ∠HOI. What is each angle?', '∠AOB = ∠BOC = … = ∠HOI। प्रत्येक कोण कितना है?'),
        options: [both(dg(FOLDS[3])), both('20°'), both('45°')],
        answer: 0,
        why: cap(`8 equal angles make ${dg(STRAIGHT)}: ${STRAIGHT} ÷ 8 = ${num(FOLDS[3])}.`, `8 समान कोण मिलकर ${dg(STRAIGHT)}: ${STRAIGHT} ÷ 8 = ${num(FOLDS[3])}।`),
      },
    ),
    step(
      'bisector',
      cap(
        'Each fold cut an angle into two equal halves. This is bisecting the angle; the fold line is the angle bisector.',
        'हर मोड़ ने एक कोण को दो बराबर भागों में बाँटा। इसे कोण को समद्विभाजित करना कहते हैं; मोड़ की रेखा कोण समद्विभाजक है।',
      ),
      d => {
        const v: Pt = [70, 170];
        const size = 80;
        d.line(v, polar(v, 0, 200), { stroke: 3, dur: 0.5 });
        d.line(v, polar(v, size, 150), { stroke: 3, dur: 0.5 });
        d.line(v, polar(v, 0, 150), { role: 'accent', stroke: 4, at: 0.6, dur: 0.3, move: { at: 1, dur: 1.4, flip: { a: v, b: polar(v, size / 2, 10) } }, hideAt: 2.6 });
        d.line(v, polar(v, size / 2, 195), { role: 'primary', stroke: 2.5, dash: true, at: 2.6, dur: 0.5 });
        arc(d, v, 0, size / 2 - 2, 50, { at: 3 });
        arc(d, v, size / 2 + 2, size, 50, { at: 3 });
        label(d, polar(v, size / 4, 70), dg(size / 2), { at: 3.3, role: 'accent', size: 15 });
        label(d, polar(v, (3 * size) / 4, 70), dg(size / 2), { at: 3.3, role: 'accent', size: 15 });
        label(d, polar(v, size / 2, 210), cap('bisector', 'समद्विभाजक'), { at: 3.2, role: 'primary', size: 14 });
      },
      ['bisector', 'angle', 'half', 'equal'],
    ),
  ],
};

const CLOCK_SHOWN = [2, 4, 6] as const;
const CLOCK_ASK = 4;

const clocks: Lesson = {
  id: 'ch2-where-angles',
  section: 'measure',
  title: cap('Where are the angles?', 'कोण कहाँ हैं?'),
  steps: [
    step(
      'one',
      cap(
        `At 1 o'clock the hands of a clock make a ${dg(clockAngle(1))} angle. The 12 numbers split the full turn of ${dg(FULL_TURN)} into 12 equal parts.`,
        `1 बजे घड़ी की सूइयों के बीच ${dg(clockAngle(1))} का कोण होता है। 12 संख्याएँ ${dg(FULL_TURN)} के पूर्ण घुमाव को 12 बराबर भागों में बाँटती हैं।`,
      ),
      d => {
        const c: Pt = [160, 102];
        const { hourDeg, minuteDeg } = clockFace(d, c, 80, 1, { at: 0 });
        arc(d, c, hourDeg, minuteDeg, 26, { at: 1.4 });
        equation(d, cap(`1 o'clock: ${FULL_TURN}° ÷ 12 = ${dg(clockAngle(1))}`, `1 बजे: ${FULL_TURN}° ÷ 12 = ${dg(clockAngle(1))}`), 1.8);
      },
      ['clock', 'angle', 'degree'],
    ),
    step(
      'more',
      cap(
        `At 2 o'clock the hands are 2 parts apart: 2 × 30° = ${dg(clockAngle(2))}. At 6 o'clock they make a straight angle: ${dg(clockAngle(6))}.`,
        `2 बजे सूइयाँ 2 भाग दूर हैं: 2 × 30° = ${dg(clockAngle(2))}। 6 बजे वे सरल कोण बनाती हैं: ${dg(clockAngle(6))}।`,
      ),
      d => {
        CLOCK_SHOWN.forEach((h, i) => {
          const c: Pt = [58 + i * 102, 92];
          const { hourDeg, minuteDeg } = clockFace(d, c, 46, h, { at: i * 0.7, numbers: [3, 6, 9] });
          arc(d, c, Math.min(hourDeg, minuteDeg), Math.max(hourDeg, minuteDeg), 12, { at: i * 0.7 + 0.9, stroke: 2.5 });
          label(d, [c[0], 156], cap(`${h} o'clock`, `${h} बजे`), { at: i * 0.7 + 0.6, size: 14 });
          label(d, [c[0], 180], h === CLOCK_ASK ? '?' : dg(clockAngle(h)), { at: i * 0.7 + 1, size: 18, role: 'accent' });
        });
      },
      ['clock', 'angle', 'straight angle'],
      {
        question: cap(`What angle do the hands make at ${CLOCK_ASK} o'clock?`, `${CLOCK_ASK} बजे सूइयाँ कितने अंश का कोण बनाती हैं?`),
        options: [both('40°'), both(dg(clockAngle(CLOCK_ASK))), both('90°')],
        answer: 1,
        why: cap(`${CLOCK_ASK} parts of 30°: ${CLOCK_ASK} × 30° = ${dg(clockAngle(CLOCK_ASK))}.`, `30° के ${CLOCK_ASK} भाग: ${CLOCK_ASK} × 30° = ${dg(clockAngle(CLOCK_ASK))}।`),
      },
    ),
    step(
      'door',
      cap(
        'A door turns about its hinge. The hinge is the vertex; the closed and the open door are the arms. The angle tells how wide it is open.',
        'दरवाजा अपने कब्जे के परित घूमता है। कब्जा शीर्ष है; बंद और खुला दरवाजा भुजाएँ हैं। कोण बताता है कि दरवाजा कितना खुला है।',
      ),
      d => {
        const h: Pt = [100, 150];
        d.line([30, 150], h, { stroke: 6, dur: 0.4 });
        d.line([215, 150], [292, 150], { stroke: 6, dur: 0.4 });
        d.line(h, [212, 150], { role: 'grid', stroke: 2, dash: true, at: 0.6 });
        d.line(h, [212, 150], { role: 'primary', stroke: 7, at: 0.4, dur: 0.3, move: { at: 1, dur: 1.6, rotate: { c: h, deg: -70 } } });
        d.circle(h, 6, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.4 });
        arc(d, h, 0, 70, 46, { at: 2.8 });
        label(d, [h[0], h[1] + 24], cap('hinge', 'कब्जा'), { at: 0.6, size: 14, role: 'primary' });
        label(d, polar(h, 35, 66), '70°', { at: 3, role: 'accent', size: 15 });
      },
      ['door', 'angle', 'vertex', 'arm'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.10 Drawing angles
// ---------------------------------------------------------------------------------------------------------

const DI: Pt = [160, 170];
const TIN_NAME = 'TIN';

function baseIN(d: Draw, at: number): void {
  d.line(DI, [292, DI[1]], { stroke: 3, at, dur: 0.6 });
  pointMark(d, DI, { at });
  nameAt(d, DI, 270, 'I', { at });
  nameAt(d, [285, DI[1]], 270, 'N', { at: at + 0.5 });
}

const drawAngle: Lesson = {
  id: 'ch2-draw-angle',
  section: 'draw',
  title: cap(`Drawing an angle of ${dg(TIN)}`, `${dg(TIN)} का कोण बनाना`),
  steps: [
    step(
      'base',
      cap(
        `Vidya wants to draw ∠TIN = ${dg(TIN)}. I is the vertex. Step 1: draw the arm IN.`,
        `विद्या चाँदे से ${dg(TIN)} का ∠TIN बनाना चाहती है। I शीर्ष होगा। चरण 1: भुजा IN खींचिए।`,
      ),
      d => baseIN(d, 0.2),
      ['draw', 'angle', 'arm'],
    ),
    step(
      'place',
      cap('Step 2: put the centre of the protractor on I. Line IN up with the 0 line.', 'चरण 2: चाँदे के केंद्र को I पर रखिए और IN को 0 रेखा पर संरेखित कीजिए।'),
      d => {
        baseIN(d, 0);
        protractor(d, DI, 100, { at: 0.6, numbers: [0, 90, 180], inner: true });
      },
      ['protractor', 'draw'],
    ),
    step(
      'mark',
      cap(`Step 3: start at the 0 on IN. Go 10, 20, 30 and mark point T at ${dg(TIN)}.`, `चरण 3: IN पर स्थित 0 से शुरू कीजिए। 10, 20, 30 तक देखिए और ${dg(TIN)} पर बिंदु T अंकित कीजिए।`),
      d => {
        baseIN(d, 0);
        protractor(d, DI, 100, { at: 0, numbers: [0, 90, 180], inner: true });
        [10, 20, 30].forEach((n, i) => label(d, polar(DI, n - 6, 120), String(n), { size: 14, role: 'accent', at: 0.8 + i * 0.5 }));
        const t = polar(DI, TIN, 106);
        pointMark(d, t, { at: 2.4, r: 5, role: 'accent' });
        nameAt(d, t, TIN + 70, 'T', { at: 2.5, off: 17 });
      },
      ['protractor', 'draw', 'point'],
    ),
    step(
      'join',
      cap(`Step 4: join I to T with a ruler. ∠TIN = ${dg(TIN)} is ready.`, `चरण 4: पैमाने (रूलर) से I को T से जोड़िए। ∠TIN = ${dg(TIN)} बन गया।`),
      d => {
        baseIN(d, 0);
        const t = polar(DI, TIN, 100);
        d.line(DI, polar(DI, TIN, 130), { stroke: 3, at: 0.6, dur: 0.6 });
        pointMark(d, t, { at: 0.2 });
        nameAt(d, t, TIN + 90, 'T', { at: 0.2, off: 17 });
        arc(d, DI, 0, TIN, 40, { at: 1.3 });
        label(d, polar(DI, TIN / 2, 58), dg(TIN), { at: 1.6, role: 'accent', size: 15 });
        equation(d, both(`∠TIN = ${dg(TIN)}`), 1.8);
      },
      ['draw', 'ruler', 'angle'],
      {
        question: cap('Which point is the vertex of ∠TIN?', '∠TIN का शीर्ष कौन-सा बिंदु है?'),
        options: [both('T'), both('I'), both('N')],
        answer: ['T', 'I', 'N'].indexOf(TIN_NAME[1] ?? ''),
        why: cap('The middle letter, I, names the vertex.', 'बीच का अक्षर I शीर्ष है।'),
      },
    ),
    step(
      'game',
      cap(
        `Angle game: team 1 draws ${dg(GAME1.target)}. Team 2 guesses ${dg(GAME1.guess)}. Their score is the gap: ${score(GAME1.target, GAME1.guess)}. The lowest total score wins.`,
        `खेल: टीम 1 ने ${dg(GAME1.target)} का कोण बनाया। टीम 2 का अनुमान ${dg(GAME1.guess)} है। प्राप्तांक अंतर है: ${score(GAME1.target, GAME1.guess)}। सबसे कम प्राप्तांक वाली टीम जीतती है।`,
      ),
      d => {
        const v: Pt = [60, 170];
        d.line(v, polar(v, 0, 230), { stroke: 3, dur: 0.5 });
        d.line(v, polar(v, GAME1.target, 180), { stroke: 3, at: 0.5, dur: 0.5 });
        d.line(v, polar(v, GAME1.guess, 180), { role: 'primary', stroke: 3, dash: true, at: 1.2, dur: 0.5 });
        label(d, polar(v, GAME1.target, 197), dg(GAME1.target), { at: 0.9, size: 15 });
        label(d, polar(v, GAME1.guess, 200), cap(`guess ${dg(GAME1.guess)}`, `अनुमान ${dg(GAME1.guess)}`), { at: 1.6, size: 14, role: 'primary', anchor: 'start' });
        arc(d, v, GAME1.guess, GAME1.target, 120, { at: 2 });
        equation(d, cap(`score = ${GAME1.target} − ${GAME1.guess} = ${score(GAME1.target, GAME1.guess)}`, `प्राप्तांक = ${GAME1.target} − ${GAME1.guess} = ${score(GAME1.target, GAME1.guess)}`), 2.4);
      },
      ['game', 'angle', 'degree'],
      {
        question: cap(`Team 1 says ${dg(GAME2.target)}. Team 2 draws ${dg(GAME2.drawn)}. What is team 2’s score?`, `टीम 1 ने ${dg(GAME2.target)} कहा। टीम 2 ने ${dg(GAME2.drawn)} बनाया। टीम 2 का प्राप्तांक?`),
        options: [both(String(score(GAME2.target, GAME2.drawn))), both(String(GAME2.target + GAME2.drawn)), both(String(GAME2.drawn))],
        answer: 0,
        why: cap(`The gap: ${GAME2.target} − ${GAME2.drawn} = ${score(GAME2.target, GAME2.drawn)}.`, `अंतर: ${GAME2.target} − ${GAME2.drawn} = ${score(GAME2.target, GAME2.drawn)}।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------
// 2.11 Types of angles and their measures
// ---------------------------------------------------------------------------------------------------------

function examples(d: Draw, list: ReadonlyArray<{ a0: number; size: number }>, arm: number): void {
  const w = 264 / list.length;
  list.forEach(({ a0, size }, i) => {
    const cx = 28 + w * (i + 0.5);
    const r = size > 180 ? 18 : 24;
    const v = fitAngle(cx, 100, a0, size, arm, r + 8);
    angle(d, v, a0, a0 + size, { arm, r, at: 0.3 + i * 0.7, label: dg(size), labelR: r + (size > 180 ? 26 : 17) });
  });
}

const ACUTE_SHOWN = [{ a0: 0, size: 40 }, { a0: 95, size: 50 }, { a0: 200, size: 75 }].map((s, i) => ({ ...s, size: EXAMPLES.acute[i] ?? s.size }));
const OBTUSE_SHOWN = [{ a0: 10, size: 110 }, { a0: 200, size: 130 }].map((s, i) => ({ ...s, size: EXAMPLES.obtuse[i] ?? s.size }));
const REFLEX_SHOWN = [{ a0: 0, size: 230 }, { a0: 60, size: 300 }].map((s, i) => ({ ...s, size: EXAMPLES.reflex[i] ?? s.size }));
const SORT_ASK = TO_SORT[2];
const KIND_OPTIONS: AngleKind[] = ['acute', 'obtuse', 'reflex'];

const angleTypes: Lesson = {
  id: 'ch2-angle-types',
  section: 'types',
  title: cap('Kinds of angles in degrees', 'कोणों के प्रकार और उनके माप'),
  steps: [
    step(
      'acute',
      cap(
        `Acute angles are smaller than a right angle: more than 0° and less than ${dg(RIGHT)}. Here are ${ACUTE_SHOWN.map(s => dg(s.size)).join(', ')}.`,
        `न्यून कोण समकोण से छोटे होते हैं: 0° से अधिक और ${dg(RIGHT)} से कम। ये ${ACUTE_SHOWN.map(s => dg(s.size)).join(', ')} के कोण हैं।`,
      ),
      d => {
        examples(d, ACUTE_SHOWN, 62);
        equation(d, cap(`0° < acute angle < ${dg(RIGHT)}`, `0° < न्यून कोण < ${dg(RIGHT)}`), 2.4);
      },
      ['acute angle', 'degree'],
    ),
    step(
      'obtuse',
      cap(
        `Obtuse angles are bigger than a right angle and smaller than a straight angle: between ${dg(RIGHT)} and ${dg(STRAIGHT)}.`,
        `अधिक कोण समकोण से बड़े और सरल कोण से छोटे होते हैं: ${dg(RIGHT)} से अधिक और ${dg(STRAIGHT)} से कम।`,
      ),
      d => {
        examples(d, OBTUSE_SHOWN, 62);
        equation(d, cap(`${dg(RIGHT)} < obtuse angle < ${dg(STRAIGHT)}`, `${dg(RIGHT)} < अधिक कोण < ${dg(STRAIGHT)}`), 1.8);
      },
      ['obtuse angle', 'degree'],
    ),
    step(
      'reflex',
      cap(
        `Reflex angles are bigger than a straight angle but smaller than a full turn: between ${dg(STRAIGHT)} and ${dg(FULL_TURN)}. The arc goes the long way round.`,
        `प्रतिवर्ती कोण सरल कोण से बड़े और पूर्ण कोण से छोटे होते हैं: ${dg(STRAIGHT)} से अधिक और ${dg(FULL_TURN)} से कम। चाप लंबे रास्ते से घूमता है।`,
      ),
      d => {
        examples(d, REFLEX_SHOWN, 56);
        equation(d, cap(`${dg(STRAIGHT)} < reflex angle < ${dg(FULL_TURN)}`, `${dg(STRAIGHT)} < प्रतिवर्ती कोण < ${dg(FULL_TURN)}`), 1.8);
      },
      ['reflex angle', 'degree', 'complete angle'],
    ),
    step(
      'sort',
      cap(
        `Sort angles by their measure. The book asks you to draw ${TO_SORT.map(dg).join(', ')}. Look at the ${dg(SORT_ASK)} angle.`,
        `कोणों को उनके माप से वर्गीकृत कीजिए। पुस्तक ${TO_SORT.map(dg).join(', ')} के कोण बनाने को कहती है। ${dg(SORT_ASK)} के कोण को देखिए।`,
      ),
      d => {
        const v = fitAngle(160, 105, 0, SORT_ASK, 100, 30);
        d.line(v, polar(v, STRAIGHT, 100), { role: 'grid', stroke: 2, dash: true, at: 0.2 });
        angle(d, v, 0, SORT_ASK, { arm: 100, r: 30, at: 0.4, label: dg(SORT_ASK), labelR: 50 });
      },
      ['reflex angle', 'straight angle'],
      {
        question: cap(`What kind of angle is ${dg(SORT_ASK)}?`, `${dg(SORT_ASK)} किस प्रकार का कोण है?`),
        options: KIND_OPTIONS.map(k => KIND[k]),
        answer: KIND_OPTIONS.indexOf(kindOf(SORT_ASK)),
        why: cap(`${dg(SORT_ASK)} is more than ${dg(STRAIGHT)} and less than ${dg(FULL_TURN)}.`, `${dg(SORT_ASK)}, ${dg(STRAIGHT)} से अधिक और ${dg(FULL_TURN)} से कम है।`),
      },
    ),
  ],
};

const E: Pt = [160, 168];

const straightParts: Lesson = {
  id: 'ch2-straight-parts',
  section: 'types',
  title: cap('Parts of a straight angle', 'सरल कोण के भाग'),
  steps: [
    step(
      'bet',
      cap(
        `∠REB is a straight angle: ${dg(STRAIGHT)}. Ray ET marks off ∠TER = ${dg(TER)}. The rest is ∠BET.`,
        `∠REB एक सरल कोण है: ${dg(STRAIGHT)}। किरण ET से ∠TER = ${dg(TER)} बनता है। शेष भाग ∠BET है।`,
      ),
      d => {
        d.line([30, E[1]], [290, E[1]], { stroke: 3, dur: 0.6 });
        [[40, 'B'], [E[0], 'E'], [280, 'R']].forEach(([x, n]) => {
          pointMark(d, [Number(x), E[1]], { at: 0.4 });
          nameAt(d, [Number(x), E[1]], 270, String(n), { at: 0.4 });
        });
        d.line(E, polar(E, TER, 140), { stroke: 3, at: 0.8, dur: 0.5 });
        nameAt(d, polar(E, TER, 140), TER - 90, 'T', { at: 1.2 });
        arc(d, E, 0, TER, 34, { at: 1.4 });
        label(d, polar(E, TER / 2, 54), dg(TER), { at: 1.7, role: 'accent', size: 15 });
        arc(d, E, TER, STRAIGHT, 26, { at: 2.2, role: 'primary' });
        label(d, polar(E, (TER + STRAIGHT) / 2, 46), '?', { at: 2.5, role: 'primary', size: 18 });
      },
      ['straight angle', 'angle'],
      {
        question: cap(`∠TER = ${dg(TER)}. What is ∠BET?`, `∠TER = ${dg(TER)}। ∠BET कितना है?`),
        options: [both(dg(bet())), both(dg(TER)), both(dg(RIGHT - TER))],
        answer: 0,
        why: cap(`${STRAIGHT} − ${TER} = ${bet()}`, `${STRAIGHT} − ${TER} = ${bet()}`),
      },
    ),
    step(
      'set',
      cap(
        `∠SER is a right angle, ${dg(RIGHT)}. ∠TER takes ${dg(TER)} of it, so ∠SET = ${RIGHT}° − ${TER}° = ${dg(set())}.`,
        `∠SER एक समकोण है, ${dg(RIGHT)}। इसमें से ${dg(TER)} ∠TER है, अतः ∠SET = ${RIGHT}° − ${TER}° = ${dg(set())}।`,
      ),
      d => {
        d.line([30, E[1]], [290, E[1]], { stroke: 3, dur: 0.4 });
        [[40, 'B'], [E[0], 'E'], [280, 'R']].forEach(([x, n]) => nameAt(d, [Number(x), E[1]], 270, String(n), { at: 0 }));
        d.line(E, polar(E, TER, 140), { stroke: 3, at: 0.2 });
        d.line(E, polar(E, RIGHT, 140), { stroke: 3, at: 0.6 });
        nameAt(d, polar(E, TER, 140), 0, 'T', { at: 0.2, off: 12 });
        nameAt(d, polar(E, RIGHT, 140), 180, 'S', { at: 0.6, off: 12 });
        rightAngleMark(d, E, 0, RIGHT, 14, { at: 1, role: 'primary' });
        arc(d, E, 0, TER, 34, { at: 1.2 });
        label(d, polar(E, TER / 2, 54), dg(TER), { at: 1.4, role: 'accent', size: 15 });
        arc(d, E, TER, RIGHT, 110, { at: 1.8, stroke: 4 });
        equation(d, both(`∠SET = ${RIGHT}° − ${TER}° = ${dg(set())}`), 2.2);
      },
      ['right angle', 'angle', 'subtract'],
    ),
  ],
};

const RIDDLE_TRY = 15;
const RIDDLE_OPTIONS = [15, 20, 25] as const;

const puzzles: Lesson = {
  id: 'ch2-angle-puzzles',
  section: 'types',
  title: cap('Angle puzzles', 'कोणों की पहेलियाँ'),
  steps: [
    step(
      'chakra',
      cap(
        `The Ashoka Chakra has ${CHAKRA_SPOKES} spokes, equally spaced around a full turn of ${dg(FULL_TURN)}.`,
        `अशोक चक्र में ${CHAKRA_SPOKES} तीलियाँ हैं, जो ${dg(FULL_TURN)} के पूर्ण घुमाव में बराबर दूरी पर हैं।`,
      ),
      d => {
        const c: Pt = [160, 105];
        d.circle(c, 80, { stroke: 3, dur: 0.4 });
        d.circle(c, 10, { stroke: 2, at: 0.3 });
        for (let k = 0; k < CHAKRA_SPOKES; k++) {
          d.line(polar(c, k * spokeAngle(), 10), polar(c, k * spokeAngle(), 80), { stroke: 1.5, at: 0.5 + k * 0.06, dur: 0.2 });
        }
        wedge(d, c, 78, 0, spokeAngle(), { at: 2.2, role: 'accent', fill: 'glow', fillOpacity: 0.7, stroke: 2.5 });
      },
      ['wheel', 'angle', 'degree'],
      {
        question: cap('What angle is there between two neighbouring spokes?', 'दो संलग्न तीलियों के बीच कितने अंश का कोण है?'),
        options: [both(dg(spokeAngle())), both(`${CHAKRA_SPOKES}°`), both('30°')],
        answer: 0,
        why: cap(`${FULL_TURN} ÷ ${CHAKRA_SPOKES} = ${spokeAngle()}`, `${FULL_TURN} ÷ ${CHAKRA_SPOKES} = ${spokeAngle()}`),
      },
    ),
    step(
      'largest-acute',
      cap(
        `The largest acute angle between two spokes is ${largestAcuteSpokes() / spokeAngle()} gaps: ${dg(largestAcuteSpokes())}. One more gap makes ${dg(RIGHT)}, a right angle.`,
        `दो तीलियों के बीच सबसे बड़ा न्यून कोण ${largestAcuteSpokes() / spokeAngle()} अंतराल का है: ${dg(largestAcuteSpokes())}। एक और अंतराल से ${dg(RIGHT)}, समकोण बनता है।`,
      ),
      d => {
        const c: Pt = [160, 105];
        d.circle(c, 80, { stroke: 3, dur: 0.4 });
        for (let k = 0; k < CHAKRA_SPOKES; k++) {
          const deg = k * spokeAngle();
          const hot = deg === 0 || deg === largestAcuteSpokes();
          d.line(polar(c, deg, 10), polar(c, deg, 80), { stroke: hot ? 4 : 1.5, role: hot ? 'ink' : 'grid', at: 0.3, dur: 0.2 });
        }
        arc(d, c, 0, largestAcuteSpokes(), 46, { at: 1 });
        label(d, polar(c, largestAcuteSpokes() / 2, 62), dg(largestAcuteSpokes()), { at: 1.4, role: 'accent', size: 15 });
        equation(d, both(`${largestAcuteSpokes() / spokeAngle()} × ${dg(spokeAngle())} = ${dg(largestAcuteSpokes())}`), 1.8);
      },
      ['acute angle', 'wheel'],
    ),
    step(
      'riddle',
      cap(
        `Riddle: I am acute. 2, 3 and 4 times me are acute, but 5 times me is obtuse. Try ${dg(RIDDLE_TRY)}: 5 × ${RIDDLE_TRY}° = ${dg(5 * RIDDLE_TRY)}, still acute.`,
        `पहेली: मैं न्यून कोण हूँ। मेरा 2, 3 और 4 गुना भी न्यून है, पर 5 गुना अधिक कोण है। ${dg(RIDDLE_TRY)} लीजिए: 5 × ${RIDDLE_TRY}° = ${dg(5 * RIDDLE_TRY)}, अभी भी न्यून।`,
      ),
      d => {
        const v: Pt = [70, 178];
        d.line(v, polar(v, 0, 210), { stroke: 3, dur: 0.4 });
        d.line(v, polar(v, RIGHT, 150), { role: 'grid', stroke: 2, dash: true, dur: 0.4 });
        rightAngleMark(d, v, 0, RIGHT, 12, { role: 'grid', at: 0.3 });
        [1, 2, 3, 4, 5].forEach((k, i) => {
          d.line(v, polar(v, k * RIDDLE_TRY, 150), { stroke: 2.5, role: k === 5 ? 'accent' : 'ink', at: 0.6 + i * 0.5, dur: 0.4 });
          label(d, polar(v, k * RIDDLE_TRY, 168), `${k}×`, { size: 14, at: 0.8 + i * 0.5, role: k === 5 ? 'accent' : 'primary' });
        });
        equation(d, cap(`5 × ${RIDDLE_TRY}° = ${dg(5 * RIDDLE_TRY)} < ${dg(RIGHT)}`, `5 × ${RIDDLE_TRY}° = ${dg(5 * RIDDLE_TRY)} < ${dg(RIGHT)}`), 3.4);
      },
      ['acute angle', 'obtuse angle', 'puzzle'],
      {
        question: cap('Which angle fits the riddle?', 'कौन-सा कोण पहेली में सही बैठता है?'),
        options: RIDDLE_OPTIONS.map(n => both(dg(n))),
        answer: RIDDLE_OPTIONS.findIndex(fitsRiddle),
        why: cap('4 × 20° = 80° is acute and 5 × 20° = 100° is obtuse.', '4 × 20° = 80° न्यून है और 5 × 20° = 100° अधिक कोण है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------------

const SECTIONS: Section[] = [
  { id: 'point', ref: '2.1', title: cap('Point', 'बिंदु') },
  { id: 'segment', ref: '2.2', title: cap('Line segment', 'रेखाखंड') },
  { id: 'line', ref: '2.3', title: cap('Line', 'रेखा') },
  { id: 'ray', ref: '2.4', title: cap('Ray', 'किरण') },
  { id: 'angle', ref: '2.5', title: cap('Angle', 'कोण') },
  { id: 'compare', ref: '2.6', title: cap('Comparing angles', 'कोणों की तुलना') },
  { id: 'rotating-arms', ref: '2.7', title: cap('Making rotating arms', 'घूर्णन भुजाएँ बनाना') },
  { id: 'special', ref: '2.8', title: cap('Special types of angles', 'विशेष प्रकार के कोण') },
  { id: 'measure', ref: '2.9', title: cap('Measuring angles', 'कोणों को मापना') },
  { id: 'draw', ref: '2.10', title: cap('Drawing angles', 'कोणों को बनाना') },
  { id: 'types', ref: '2.11', title: cap('Types of angles and their measures', 'कोणों के प्रकार और उनके माप') },
];

export const CHAPTER_2: Chapter = {
  number: 2,
  subject: 'maths',
  topicId: 'class6.maths.2',
  title: { en: 'Lines and Angles', hi: 'रेखाएँ और कोण' },
  sections: SECTIONS,
  lessons: [
    point,
    segment,
    line,
    ray,
    meet,
    angleParts,
    angleTurn,
    countAngles,
    superimpose,
    circleCompare,
    slit,
    straightRight,
    acuteObtuse,
    acutePattern,
    degrees,
    protractorLesson,
    paperProtractor,
    clocks,
    drawAngle,
    angleTypes,
    straightParts,
    puzzles,
  ],
};

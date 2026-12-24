/**
 * Picture lessons for Class 2 Maths, chapter 3: Fun with Numbers. Book: Joyful Mathematics, bejm103.pdf /
 * bhjm103.pdf. Lesson ids start with `c2-maths-ch3-`.
 * Every landing number, pattern and window is computed by the functions below, which the pictures use too;
 * __tests__/lineart/class2/maths/chapter3.test.ts checks them against the book's answers.
 */
import type { Draw } from '@/lineart/draw';
import { animal } from '@/lineart/gen/figures';
import { flower, hop, numberStrip, numPick, pick } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const YES = cap('Yes', 'हाँ');
const NO = cap('No', 'नहीं');

// ---------------------------------------------------------------------------------------------------
// The numbers of the chapter.

/** Where you stand after each move (+ forward, - backward), starting at `start`. */
export const walk = (start: number, moves: readonly number[]): number[] => moves.reduce<number[]>((acc, m) => [...acc, (acc[acc.length - 1] ?? start) + m], []);
export const land = (start: number, moves: readonly number[]): number => walk(start, moves).pop() ?? start;

/** The number strip animals (Look at the number strip): start and moves. */
export const STRIP = {
  butterfly: { start: 52, flower: 58 },
  bee: { start: 78, red: 83, yellow: 88 },
  squirrel: { start: 95, moves: [-2, 5, -3] },
  frog: { start: 68, moves: [2, -7, -3] },
} as const;

/** Guess my Place: the ants on the 20 to 80 line, and the two things to draw. */
export const ANTS = [30, 50, 60] as const;
export const DRAW_ON_LINE = { ant: 65, sugar: 79 } as const;

/** `count` numbers counting from `start` in steps of `by` (negative to count back). */
export const skip = (start: number, by: number, count: number): number[] => Array.from({ length: count }, (_, i) => start + i * by);

/** Do you land on `target`, starting at `start` and jumping `by` each time? */
export const lands = (start: number, by: number, target: number): boolean => (target - start) % by === 0 && (target - start) / by >= 0;

/** "Jump and find the answers": start, step, target. */
export const JUMPS = [
  { start: 10, by: 10, target: 100 },
  { start: 5, by: 5, target: 40 },
  { start: 0, by: 5, target: 55 },
  { start: 4, by: 2, target: 17 },
  { start: 13, by: 3, target: 24 },
] as const;

/** Steps to count back from `from` to 0 in steps of `by` (Mala and Viraaj). */
export const stepsBack = (from: number, by: number): number => from / by;

/** Numbers up to 100 said when counting in every one of `steps` (the number chart's common numbers). */
export const common = (steps: readonly number[]): number[] => Array.from({ length: 100 }, (_, i) => i + 1).filter(n => steps.every(s => n % s === 0));

/** The number window on the 1 to 100 chart: above is 10 less, below 10 more, left 1 less, right 1 more. */
export const windowAt = (n: number) => ({ above: n - 10, below: n + 10, left: n - 1, right: n + 1 });

/** The growing block patterns (Exploring Patterns): blocks in the n-th shape. */
export type Growth = 'stairs' | 'square' | 'twoRows';
export const blocksIn = (kind: Growth, n: number): number => (kind === 'stairs' ? (n * (n + 1)) / 2 : kind === 'square' ? n * n : 2 * (n + 1) + n);

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

/** A number line from `from` to `to` between x0 and x1; a tick at every `every`, a number at every `labelEvery`. */
export function numberLine(d: Draw, from: number, to: number, x0: number, x1: number, y: number, o: { every?: number; labelEvery?: number; at?: number; size?: number } = {}): (v: number) => Pt {
  const at = o.at ?? d.t;
  const every = o.every ?? 1;
  const labelEvery = o.labelEvery ?? every;
  const pos = (v: number): Pt => [x0 + ((v - from) / (to - from)) * (x1 - x0), y];
  d.line([x0 - 6, y], [x1 + 6, y], { role: 'ink', stroke: 2, at, dur: 0.4 });
  for (let v = from; v <= to; v += every) {
    const big = (v - from) % labelEvery === 0;
    d.line([pos(v)[0], y - (big ? 6 : 3)], [pos(v)[0], y + (big ? 6 : 3)], { role: 'ink', stroke: big ? 2 : 1.2, at: at + 0.2, dur: 0.2 });
    if (big) {
      d.text([pos(v)[0], y + 22], String(v), { size: o.size ?? 13, at: at + 0.3, dur: 0.2 });
    }
  }
  return pos;
}

/** Hops along a run of numbers, each labelled with its count (1, 2, 3 ...) when `count` is set. */
function hops(d: Draw, pos: (v: number) => Pt, path: readonly number[], at: number, o: { up?: boolean; role?: Role; count?: boolean; every?: number; height?: number } = {}): number {
  const every = o.every ?? 0.3;
  for (let i = 1; i < path.length; i++) {
    const a = pos(path[i - 1] ?? 0);
    const b = pos(path[i] ?? 0);
    const up = o.up ?? (path[i] ?? 0) >= (path[i - 1] ?? 0);
    hop(d, [a[0], a[1] + (up ? -10 : 10)], [b[0], b[1] + (up ? -10 : 10)], {
      up,
      role: o.role ?? 'primary',
      at: at + (i - 1) * every,
      dur: 0.25,
      ...(o.height !== undefined ? { height: o.height } : {}),
      ...(o.count ? { label: String(i) } : {}),
    });
  }
  return at + (path.length - 1) * every;
}

/** A cross over a number that is never reached. */
function miss(d: Draw, c: Pt, at: number): void {
  d.line([c[0] - 7, c[1] - 7], [c[0] + 7, c[1] + 7], { role: 'accent', stroke: 3, at, dur: 0.2 });
  d.line([c[0] + 7, c[1] - 7], [c[0] - 7, c[1] + 7], { role: 'accent', stroke: 3, at: at + 0.1, dur: 0.2 });
}

/** A ring round a number that is reached. */
function ring(d: Draw, c: Pt, r: number, at: number, role: Role = 'primary'): void {
  d.circle(c, r, { role, stroke: 2.5, at, dur: 0.2 });
}

/** The 1 to 100 chart, cells `w` by `h`, top-left (x, y). Returns each number's cell centre. */
export function numberChart(d: Draw, x: number, y: number, w: number, h: number, o: { at?: number; size?: number; highlight?: readonly number[]; role?: Role } = {}): (n: number) => Pt {
  const at = o.at ?? d.t;
  const centre = (n: number): Pt => [x + ((n - 1) % 10) * w + w / 2, y + Math.floor((n - 1) / 10) * h + h / 2];
  (o.highlight ?? []).forEach((n, i) => {
    const c = centre(n);
    d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { role: o.role ?? 'primary', noStroke: true, fill: o.role ?? 'primary', fillOpacity: 0.3, at: at + 0.8 + i * 0.12, dur: 0.15 });
  });
  for (let k = 0; k <= 10; k++) {
    d.line([x + k * w, y], [x + k * w, y + 10 * h], { role: 'grid', stroke: 1, at, dur: 0.3 });
    d.line([x, y + k * h], [x + 10 * w, y + k * h], { role: 'grid', stroke: 1, at, dur: 0.3 });
  }
  for (let n = 1; n <= 100; n++) {
    const c = centre(n);
    d.text([c[0], c[1] + 4.5], String(n), { size: o.size ?? 12, at: at + 0.3, dur: 0.1 });
  }
  return centre;
}

/** Shape n of a growing block pattern, squares of side s, bottom-left at (x, base). Returns its width. */
export function growing(d: Draw, kind: Growth, n: number, x: number, base: number, s: number, o: { at?: number; dash?: boolean; role?: Role } = {}): number {
  const at = o.at ?? d.t;
  const cells: Array<[number, number]> = [];
  if (kind === 'stairs') {
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n - r; c++) {
        cells.push([c, r]);
      }
    }
  } else if (kind === 'square') {
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        cells.push([c, r]);
      }
    }
  } else {
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < n + 1; c++) {
        cells.push([c, r]);
      }
    }
    for (let c = 0; c < n; c++) {
      cells.push([c, 2]);
    }
  }
  cells.forEach(([c, r], i) =>
    d.rect([x + c * s, base - (r + 1) * s], [x + (c + 1) * s, base - r * s], { role: o.role ?? 'ink', stroke: 2, dash: o.dash ?? false, fill: 'primary', fillOpacity: o.dash ? 0.08 : 0.25, at: at + i * 0.04, dur: 0.15 }),
  );
  return (kind === 'twoRows' ? n + 1 : n) * s;
}

const SECTION = { to100: 'numbers-to-100', jumps: 'jumps-and-patterns', chart: 'number-chart' } as const;

// ---------------------------------------------------------------------------------------------------
// The ginladi: 100 beads in rows of ten.

const BEAD_X0 = 92;
const BEAD_GAP = 17;
const beadAt = (n: number): Pt => [BEAD_X0 + ((n - 1) % 10) * BEAD_GAP, 30 + Math.floor((n - 1) / 10) * 18];
const CARDS = [38, 44, 58, 65, 98] as const;

function ginladi(d: Draw, at: number): void {
  for (let r = 0; r < 10; r++) {
    const y = beadAt(r * 10 + 1)[1];
    d.line([BEAD_X0 - 12, y], [BEAD_X0 + 9 * BEAD_GAP + 12, y], { role: 'grid', stroke: 1.5, at: at + r * 0.15, dur: 0.15 });
    for (let i = 1; i <= 10; i++) {
      d.circle(beadAt(r * 10 + i), 6.5, { role: 'ink', stroke: 1.5, fill: r % 2 ? 'primary' : 'accent', fillOpacity: 0.55, at: at + r * 0.15 + 0.05, dur: 0.1 });
    }
  }
}

const ginladiLesson: Lesson = {
  id: 'c2-maths-ch3-ginladi',
  section: SECTION.to100,
  title: cap('Beads on a ginladi', 'गिनलड़ी के मोती'),
  steps: [
    step(
      'hundred',
      cap('A ginladi is a string of beads in groups of ten. Count in tens: 10, 20, 30 ... 100.', 'गिनलड़ी में मोती दस-दस के समूह में हैं। दस-दस गिनो: 10, 20, 30 ... 100।'),
      d => {
        ginladi(d, 0.1);
        for (let r = 1; r <= 10; r++) {
          d.text([BEAD_X0 + 9 * BEAD_GAP + 34, beadAt(r * 10)[1] + 4], String(r * 10), { size: 13, role: 'primary', at: 1.8 + r * 0.2 });
        }
      },
      ['number', 'group'],
      numPick(cap('How many beads are on the ginladi?', 'गिनलड़ी में कितने मोती हैं?'), 100, [10, 90], cap('10 groups of 10 beads make 100.', '10 मोतियों के 10 समूह 100 बनाते हैं।'), 2),
    ),
    step(
      'cards',
      cap('Put number cards on the ginladi: 38 is 3 full tens and 8 more beads.', 'गिनलड़ी पर संख्या कार्ड लगाओ: 38 यानी 3 पूरी दहाई और 8 मोती।'),
      d => {
        ginladi(d, 0.1);
        CARDS.forEach((n, i) => {
          const b = beadAt(n);
          ring(d, b, 9.5, 1.8 + i * 0.6, 'ink');
          d.rect([18, b[1] - 9], [52, b[1] + 9], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at: 1.8 + i * 0.6, dur: 0.2 });
          d.text([35, b[1] + 5], String(n), { size: 13, at: 1.9 + i * 0.6 });
          d.line([52, b[1]], [BEAD_X0 - 12, b[1]], { role: 'grid', stroke: 1, dash: true, at: 2 + i * 0.6, dur: 0.2 });
        });
      },
      ['number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Moving along the number strip.

const stripLesson: Lesson = {
  id: 'c2-maths-ch3-number-strip',
  section: SECTION.to100,
  title: cap('Steps on the number strip', 'संख्या पट्टी पर कदम'),
  steps: [
    step(
      'butterfly',
      cap(`The butterfly is on ${STRIP.butterfly.start}. It moves ${STRIP.butterfly.flower - STRIP.butterfly.start} steps forward to the flower on ${STRIP.butterfly.flower}.`, `तितली ${STRIP.butterfly.start} पर है। वह ${STRIP.butterfly.flower - STRIP.butterfly.start} कदम आगे जाकर ${STRIP.butterfly.flower} के फूल तक पहुँचती है।`),
      d => {
        const pos = numberStrip(d, 50, 60, 17, 120, 26, { at: 0.1 });
        animal(d, 'butterfly', { at: [pos(STRIP.butterfly.start)[0], 166], scale: 0.5, start: 0.5 });
        flower(d, [pos(STRIP.butterfly.flower)[0], 160], 9, { at: 0.6 });
        hops(d, pos, skip(STRIP.butterfly.start, 1, STRIP.butterfly.flower - STRIP.butterfly.start + 1), 1, { count: true });
      },
      ['number'],
      numPick(cap('How many steps does the butterfly move?', 'तितली कितने कदम चलती है?'), STRIP.butterfly.flower - STRIP.butterfly.start, [5, 8], cap('Count the hops from 52 to 58.', '52 से 58 तक की कूद गिनो।'), 1),
    ),
    step(
      'bee',
      cap(`The bee moves ${STRIP.bee.red - STRIP.bee.start} steps from ${STRIP.bee.start} to ${STRIP.bee.red}, then ${STRIP.bee.yellow - STRIP.bee.red} more to ${STRIP.bee.yellow}.`, `मधुमक्खी ${STRIP.bee.start} से ${STRIP.bee.red} तक ${STRIP.bee.red - STRIP.bee.start} कदम, फिर ${STRIP.bee.yellow} तक ${STRIP.bee.yellow - STRIP.bee.red} कदम चलती है।`),
      d => {
        const pos = numberStrip(d, 76, 90, 10, 120, 20, { at: 0.1 });
        flower(d, [pos(STRIP.bee.red)[0], 160], 8, { at: 0.5 });
        flower(d, [pos(STRIP.bee.yellow)[0], 160], 8, { at: 0.5, role: 'primary' });
        const t = hops(d, pos, skip(STRIP.bee.start, 1, STRIP.bee.red - STRIP.bee.start + 1), 1, { count: true });
        hops(d, pos, skip(STRIP.bee.red, 1, STRIP.bee.yellow - STRIP.bee.red + 1), t + 0.4, { count: true, role: 'accent' });
        d.text([pos(STRIP.bee.start)[0], 166], cap('bee', 'मधुमक्खी'), { size: 12, at: 0.5 });
      },
      ['number'],
    ),
    step(
      'squirrel',
      cap(`The squirrel on ${STRIP.squirrel.start} jumps 2 back, 5 forward, 3 back. It lands on ${land(STRIP.squirrel.start, STRIP.squirrel.moves)}.`, `${STRIP.squirrel.start} पर गिलहरी 2 पीछे, 5 आगे, 3 पीछे कूदती है। वह ${land(STRIP.squirrel.start, STRIP.squirrel.moves)} पर पहुँचती है।`),
      d => {
        const pos = numberStrip(d, 88, 100, 17, 110, 22, { at: 0.1 });
        const path = [STRIP.squirrel.start, ...walk(STRIP.squirrel.start, STRIP.squirrel.moves)];
        path.slice(1).forEach((v, i) => {
          const a = pos(path[i] ?? v);
          const b = pos(v);
          const up = v > (path[i] ?? v);
          hop(d, [a[0], a[1] + (up ? -12 : 12)], [b[0], b[1] + (up ? -12 : 12)], { up, at: 0.8 + i * 0.7, label: `${up ? '+' : '-'}${Math.abs(v - (path[i] ?? v))}`, role: up ? 'primary' : 'accent', height: 18 + i * 6 });
        });
        ring(d, pos(land(STRIP.squirrel.start, STRIP.squirrel.moves)), 12, 3);
      },
      ['number'],
    ),
    step(
      'frog',
      cap(`The frog on ${STRIP.frog.start} jumps 2 forward, 7 back, 3 back. It lands on ${land(STRIP.frog.start, STRIP.frog.moves)}.`, `${STRIP.frog.start} पर मेंढक 2 आगे, 7 पीछे, 3 पीछे कूदता है। वह ${land(STRIP.frog.start, STRIP.frog.moves)} पर पहुँचता है।`),
      d => {
        const pos = numberStrip(d, 57, 72, 16, 110, 18, { at: 0.1, size: 12 });
        animal(d, 'frog', { at: [pos(STRIP.frog.start)[0], 66], scale: 0.5, start: 0.4 });
        const path = [STRIP.frog.start, ...walk(STRIP.frog.start, STRIP.frog.moves)];
        path.slice(1).forEach((v, i) => {
          const a = pos(path[i] ?? v);
          const b = pos(v);
          const up = v > (path[i] ?? v);
          hop(d, [a[0], a[1] + (up ? -12 : 12)], [b[0], b[1] + (up ? -12 : 12)], { up, at: 0.8 + i * 0.7, label: `${up ? '+' : '-'}${Math.abs(v - (path[i] ?? v))}`, role: up ? 'primary' : 'accent', height: 18 + i * 8 });
        });
        ring(d, pos(land(STRIP.frog.start, STRIP.frog.moves)), 11, 3);
      },
      ['number'],
      numPick(cap('Where does the frog land?', 'मेंढक कहाँ पहुँचता है?'), land(STRIP.frog.start, STRIP.frog.moves), [63, 70], cap('68 + 2 = 70, 70 - 7 = 63, 63 - 3 = 60.', '68 + 2 = 70, 70 - 7 = 63, 63 - 3 = 60।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Guess my place: ants on a number line.

const antsLesson: Lesson = {
  id: 'c2-maths-ch3-number-line',
  section: SECTION.to100,
  title: cap('Ants on a number line', 'संख्या रेखा पर चींटियाँ'),
  steps: [
    step(
      'ants',
      cap(`Three ants sit on the line from 20 to 80: on ${ANTS.join(', ')}.`, `20 से 80 की रेखा पर तीन चींटियाँ बैठी हैं: ${ANTS.join(', ')} पर।`),
      d => {
        const pos = numberLine(d, 20, 80, 30, 290, 130, { every: 1, labelEvery: 10, at: 0.1 });
        ANTS.forEach((v, i) => {
          animal(d, 'ant', { at: [pos(v)[0], 124], scale: 0.42, start: 1 + i * 0.5 });
          d.text([pos(v)[0], 88], String(v), { size: 16, role: 'primary', at: 1.3 + i * 0.5 });
        });
      },
      ['number', 'line'],
    ),
    step(
      'draw-more',
      cap(`Now an ant on ${DRAW_ON_LINE.ant} and a sugar cube on ${DRAW_ON_LINE.sugar}. Count on from 60 and from 70.`, `अब ${DRAW_ON_LINE.ant} पर एक चींटी और ${DRAW_ON_LINE.sugar} पर चीनी का टुकड़ा। 60 और 70 से आगे गिनो।`),
      d => {
        const pos = numberLine(d, 20, 80, 30, 290, 130, { every: 1, labelEvery: 10, at: 0.1 });
        animal(d, 'ant', { at: [pos(DRAW_ON_LINE.ant)[0], 124], scale: 0.42, start: 0.8 });
        const s = pos(DRAW_ON_LINE.sugar);
        d.rect([s[0] - 7, 108], [s[0] + 7, 122], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at: 1.4 });
        d.text([pos(DRAW_ON_LINE.ant)[0], 88], String(DRAW_ON_LINE.ant), { size: 16, role: 'primary', at: 1.2 });
        d.text([s[0], 98], String(DRAW_ON_LINE.sugar), { size: 16, role: 'accent', at: 1.8 });
      },
      ['number', 'line', 'sugar'],
      numPick(cap('The sugar cube is 1 before 80. Which number?', 'चीनी का टुकड़ा 80 से 1 पहले है। कौन-सी संख्या?'), DRAW_ON_LINE.sugar, [81, 70], cap('Just before 80 comes 79.', '80 से ठीक पहले 79 आता है।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jumping forward in equal steps.

const JUMPY = skip(1, 3, 7);
const FIVES = skip(40, 5, 8);
const TENS = skip(50, 10, 5);

const skipLesson: Lesson = {
  id: 'c2-maths-ch3-skip-count',
  section: SECTION.jumps,
  title: cap('Jump in equal steps', 'बराबर-बराबर कूदो'),
  steps: [
    step(
      'threes',
      cap(`Jumpy the frog jumps 3 at a time: ${JUMPY.join(', ')}.`, `जम्पी मेंढक हर बार 3 कूदता है: ${JUMPY.join(', ')}।`),
      d => {
        const pos = numberLine(d, 1, 20, 18, 302, 140, { every: 1, labelEvery: 1, size: 12, at: 0.1 });
        animal(d, 'frog', { at: [pos(1)[0], 126], scale: 0.4, start: 0.5 });
        hops(d, pos, JUMPY, 1, { every: 0.45, height: 22 });
        JUMPY.forEach((v, i) => d.circle(pos(v), 4, { role: 'primary', fill: 'primary', at: 1.2 + i * 0.45 }));
      },
      ['number', 'pattern'],
      numPick(cap('1, 4, 7. What comes next?', '1, 4, 7. आगे क्या आएगा?'), JUMPY[3] ?? 10, [8, 11], cap('Each jump adds 3: 7 + 3 = 10.', 'हर कूद में 3 जुड़ता है: 7 + 3 = 10।'), 2),
    ),
    step(
      'fives',
      cap(`Jump in fives: ${FIVES.join(', ')}.`, `पाँच-पाँच की कूद: ${FIVES.join(', ')}।`),
      d => {
        const pos = numberLine(d, 40, 75, 24, 296, 140, { every: 1, labelEvery: 5, at: 0.1 });
        hops(d, pos, FIVES, 0.8, { every: 0.4, height: 26 });
      },
      ['number', 'pattern'],
    ),
    step(
      'tens',
      cap(`Jump in tens: ${TENS.join(', ')}. Only the tens digit changes.`, `दस-दस की कूद: ${TENS.join(', ')}। केवल दहाई का अंक बदलता है।`),
      d => {
        const pos = numberLine(d, 50, 90, 30, 290, 140, { every: 1, labelEvery: 10, at: 0.1 });
        hops(d, pos, TENS, 0.8, { every: 0.45, height: 34 });
      },
      ['number', 'pattern'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jumping backward.

export const BACK = { threes: skip(40, -3, 5), fives: skip(70, -5, 5), tens: skip(100, -10, 5), twenties: skip(100, -20, 5) };

const backLesson: Lesson = {
  id: 'c2-maths-ch3-count-back',
  section: SECTION.jumps,
  title: cap('Jump backward', 'पीछे की ओर कूदो'),
  steps: [
    step(
      'back-threes',
      cap(`Back 3 each time: ${BACK.threes.join(', ')}.`, `हर बार 3 पीछे: ${BACK.threes.join(', ')}।`),
      d => {
        const pos = numberLine(d, 25, 40, 24, 296, 130, { every: 1, labelEvery: 5, at: 0.1 });
        hops(d, pos, BACK.threes, 0.8, { every: 0.45, role: 'accent', up: true, height: 26 });
        BACK.threes.forEach((v, i) => d.text([pos(v)[0], 86], String(v), { size: 14, role: 'accent', at: 1 + i * 0.45 }));
      },
      ['number', 'pattern'],
      numPick(cap('40, 37, 34. What comes next?', '40, 37, 34. आगे क्या आएगा?'), BACK.threes[3] ?? 31, [33, 30], cap('Each jump takes away 3: 34 - 3 = 31.', 'हर कूद में 3 घटता है: 34 - 3 = 31।'), 1),
    ),
    step(
      'back-tens',
      cap(`From 100, back in tens: ${BACK.tens.join(', ')}. Back in twenties: ${BACK.twenties.join(', ')}.`, `100 से दस-दस पीछे: ${BACK.tens.join(', ')}। बीस-बीस पीछे: ${BACK.twenties.join(', ')}।`),
      d => {
        const top = numberLine(d, 20, 100, 30, 290, 80, { every: 10, labelEvery: 10, at: 0.1 });
        hops(d, top, BACK.tens, 0.6, { every: 0.35, role: 'accent', up: true, height: 18 });
        const bottom = numberLine(d, 20, 100, 30, 290, 176, { every: 10, labelEvery: 10, at: 2 });
        hops(d, bottom, BACK.twenties, 2.5, { every: 0.45, role: 'primary', up: true, height: 28 });
      },
      ['number', 'pattern'],
    ),
    step(
      'mala-viraaj',
      cap(`From 20 to 0: Mala counts back in ones, ${stepsBack(20, 1)} steps. Viraaj counts back in twos, ${stepsBack(20, 2)} steps.`, `20 से 0 तक: माला एक-एक पीछे गिनती है, ${stepsBack(20, 1)} कदम। विराज दो-दो, ${stepsBack(20, 2)} कदम।`),
      d => {
        const a = numberLine(d, 0, 20, 30, 290, 90, { every: 1, labelEvery: 5, at: 0.1 });
        hops(d, a, skip(20, -1, stepsBack(20, 1) + 1), 0.5, { every: 0.08, role: 'accent', up: true, height: 8 });
        d.text([30, 52], cap(`Mala: ${stepsBack(20, 1)} steps`, `माला: ${stepsBack(20, 1)} कदम`), { size: 14, anchor: 'start', at: 0.4 });
        const b = numberLine(d, 0, 20, 30, 290, 190, { every: 1, labelEvery: 5, at: 2.2 });
        hops(d, b, skip(20, -2, stepsBack(20, 2) + 1), 2.6, { every: 0.15, role: 'primary', up: true, height: 14 });
        d.text([30, 150], cap(`Viraaj: ${stepsBack(20, 2)} steps`, `विराज: ${stepsBack(20, 2)} कदम`), { size: 14, anchor: 'start', at: 2.4 });
      },
      ['number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Will you land on it?

function jumpPicture(d: Draw, start: number, by: number, target: number, from: number, to: number, labelEvery: number): void {
  const pos = numberLine(d, from, to, 24, 296, 140, { every: 1, labelEvery, at: 0.1 });
  const path = skip(start, by, Math.floor((to - start) / by) + 1);
  hops(d, pos, path, 0.8, { every: 0.35, height: 22 });
  path.forEach((v, i) => d.circle(pos(v), 4, { role: 'primary', fill: 'primary', at: 0.9 + i * 0.35 }));
  const t = pos(target);
  d.text([t[0], 74], String(target), { size: 18, role: lands(start, by, target) ? 'primary' : 'accent', at: 0.9 + path.length * 0.35 });
  d.line([t[0], 80], [t[0], 128], { role: 'grid', stroke: 1, dash: true, at: 0.9 + path.length * 0.35 });
  if (!lands(start, by, target)) {
    miss(d, t, 1.2 + path.length * 0.35);
  }
}

const JUMP_ON = JUMPS.map(j => ({ ...j, yes: lands(j.start, j.by, j.target) }));

const landLesson: Lesson = {
  id: 'c2-maths-ch3-will-you-land',
  section: SECTION.jumps,
  title: cap('Will you land on it?', 'क्या उस पर पहुँचोगे?'),
  steps: [
    step(
      'twos-from-4',
      cap('Start at 4 and jump in twos: 4, 6, 8 ... 16, 18. You jump over 17, so the answer is no.', '4 से शुरू करके दो-दो कूदो: 4, 6, 8 ... 16, 18। 17 छूट जाता है, इसलिए उत्तर है नहीं।'),
      d => jumpPicture(d, 4, 2, 17, 0, 20, 5),
      ['number'],
    ),
    step(
      'threes-from-13',
      cap('Start at 13 and jump in threes: 13, 16, 19, 22, 25. You never land on 24.', '13 से तीन-तीन कूदो: 13, 16, 19, 22, 25। 24 पर कभी नहीं पहुँचते।'),
      d => jumpPicture(d, 13, 3, 24, 10, 30, 5),
      ['number'],
    ),
    step(
      'fives-from-0',
      cap('Start at 0 and jump in fives: 5, 10, 15 ... 50, 55. Yes, you land on 55.', '0 से पाँच-पाँच कूदो: 5, 10, 15 ... 50, 55। हाँ, 55 पर पहुँचते हो।'),
      d => jumpPicture(d, 0, 5, 55, 0, 60, 10),
      ['number'],
      pick(cap('Start at 5, jump in fives. Will you land on 40?', '5 से पाँच-पाँच कूदो। क्या 40 पर पहुँचोगे?'), JUMP_ON[1]?.yes ? YES : NO, [JUMP_ON[1]?.yes ? NO : YES], cap('5, 10, 15, 20, 25, 30, 35, 40: yes.', '5, 10, 15, 20, 25, 30, 35, 40: हाँ।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Patterns in the number chart, and the number window.

export const JUST_BEFORE_TENS = Array.from({ length: 10 }, (_, i) => i * 10 + 9);
export const DIAGONAL = skip(1, 11, 10);

const chartLesson: Lesson = {
  id: 'c2-maths-ch3-number-chart',
  section: SECTION.chart,
  title: cap('Patterns in the number chart', 'संख्या चार्ट में पैटर्न'),
  steps: [
    step(
      'just-before',
      cap('Just before 10 is 9, just before 20 is 19, before 30 is 29. They all end in 9.', '10 से ठीक पहले 9, 20 से पहले 19, 30 से पहले 29। सबके अंत में 9 है।'),
      d => {
        numberChart(d, 20, 22, 28, 19.5, { at: 0.1, highlight: JUST_BEFORE_TENS });
      },
      ['number', 'pattern'],
    ),
    step(
      'diagonal',
      cap(`Go down one row and right one box: ${DIAGONAL.slice(0, 4).join(', ')} ... Each is 11 more.`, `एक पंक्ति नीचे और एक खाना दाएँ: ${DIAGONAL.slice(0, 4).join(', ')} ... हर बार 11 अधिक।`),
      d => {
        numberChart(d, 20, 22, 28, 19.5, { at: 0.1, highlight: DIAGONAL, role: 'accent' });
      },
      ['number', 'pattern'],
      numPick(cap('1, 12, 23. What comes next?', '1, 12, 23. आगे क्या आएगा?'), DIAGONAL[3] ?? 34, [24, 33], cap('One row down is 10 more, one box right is 1 more: 23 + 11 = 34.', 'एक पंक्ति नीचे 10 अधिक, एक खाना दाएँ 1 अधिक: 23 + 11 = 34।'), 1),
    ),
    step(
      'twos-and-fives',
      cap(`Counting in twos and in fives, both say ${common([2, 5]).slice(0, 3).join(', ')} ... 100: the last column.`, `दो-दो और पाँच-पाँच, दोनों गिनती में ${common([2, 5]).slice(0, 3).join(', ')} ... 100 आते हैं: आखिरी स्तंभ।`),
      d => {
        numberChart(d, 20, 22, 28, 19.5, { at: 0.1, highlight: common([2, 5]) });
      },
      ['number', 'pattern'],
    ),
  ],
};

const WINDOW_AT = 28;
const WINDOW_CHECK = 53;

function windowCross(d: Draw, n: number, at: number): void {
  const w = windowAt(n);
  const s = 44;
  const c: Pt = [160, 112];
  const cells: Array<[number, number, number, Bi | null]> = [
    [0, 0, n, null],
    [0, -1, w.above, cap('10 less', '10 कम')],
    [0, 1, w.below, cap('10 more', '10 अधिक')],
    [-1, 0, w.left, cap('1 less', '1 कम')],
    [1, 0, w.right, cap('1 more', '1 अधिक')],
  ];
  cells.forEach(([dx, dy, v, label], i) => {
    const m: Pt = [c[0] + dx * s, c[1] + dy * s];
    d.rect([m[0] - s / 2, m[1] - s / 2], [m[0] + s / 2, m[1] + s / 2], { role: i === 0 ? 'primary' : 'ink', stroke: i === 0 ? 3 : 2, fill: i === 0 ? 'primary' : 'tint', fillOpacity: i === 0 ? 0.25 : 0.6, at: at + i * 0.5, dur: 0.2 });
    d.text([m[0], m[1] + 7], String(v), { size: 20, at: at + i * 0.5 + 0.1 });
    if (label) {
      // Each label sits on the far side of its box: above the top one, below the bottom one, outside the sides.
      const lp: Pt = dx === 0 ? [m[0], m[1] + (dy < 0 ? -s / 2 - 8 : s / 2 + 18)] : [m[0] + dx * (s / 2 + 6), m[1] + 5];
      d.text(lp, label, { size: 13, role: 'accent', anchor: dx < 0 ? 'end' : dx > 0 ? 'start' : 'middle', at: at + i * 0.5 + 0.2 });
    }
  });
}

const windowLesson: Lesson = {
  id: 'c2-maths-ch3-number-window',
  section: SECTION.chart,
  title: cap("Lakshanya's number window", 'लक्षन्या की संख्या खिड़की'),
  steps: [
    step(
      'window-28',
      cap(`A window on ${WINDOW_AT}: above is ${windowAt(WINDOW_AT).above}, below is ${windowAt(WINDOW_AT).below}, left ${windowAt(WINDOW_AT).left}, right ${windowAt(WINDOW_AT).right}.`, `${WINDOW_AT} पर खिड़की: ऊपर ${windowAt(WINDOW_AT).above}, नीचे ${windowAt(WINDOW_AT).below}, बाएँ ${windowAt(WINDOW_AT).left}, दाएँ ${windowAt(WINDOW_AT).right}।`),
      d => windowCross(d, WINDOW_AT, 0.1),
      ['number', 'left', 'right'],
    ),
    step(
      'window-53',
      cap(`Move the window to ${WINDOW_CHECK}. Up is 10 less, down is 10 more.`, `खिड़की ${WINDOW_CHECK} पर रखो। ऊपर 10 कम, नीचे 10 अधिक।`),
      d => windowCross(d, WINDOW_CHECK, 0.1),
      ['number'],
      numPick(cap(`Which number is just below ${WINDOW_CHECK}?`, `${WINDOW_CHECK} के ठीक नीचे कौन-सी संख्या है?`), windowAt(WINDOW_CHECK).below, [windowAt(WINDOW_CHECK).above, windowAt(WINDOW_CHECK).right], cap('One row down on the chart is 10 more.', 'चार्ट में एक पंक्ति नीचे 10 अधिक है।'), 2),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Growing block patterns.

function growRow(d: Draw, kind: Growth, shown: number, s: number): void {
  let x = 24;
  for (let n = 1; n <= shown + 1; n++) {
    const next = n === shown + 1;
    const w = growing(d, kind, n, x, 176, s, { at: 0.2 + (n - 1) * 0.9, dash: next, role: next ? 'accent' : 'ink' });
    d.text([x + w / 2, 200], next ? `${blocksIn(kind, n)}?` : String(blocksIn(kind, n)), { size: 16, role: next ? 'accent' : 'ink', at: 0.6 + (n - 1) * 0.9 });
    x += w + 22;
  }
}

const growLesson: Lesson = {
  id: 'c2-maths-ch3-growing-patterns',
  section: SECTION.jumps,
  title: cap('Growing block patterns', 'बढ़ते ब्लॉकों के पैटर्न'),
  steps: [
    step(
      'stairs',
      cap(`Each shape adds a longer row: ${[1, 2, 3].map(n => blocksIn('stairs', n)).join(', ')}, then ${blocksIn('stairs', 4)}.`, `हर आकृति में एक लंबी पंक्ति जुड़ती है: ${[1, 2, 3].map(n => blocksIn('stairs', n)).join(', ')}, फिर ${blocksIn('stairs', 4)}।`),
      d => growRow(d, 'stairs', 3, 15),
      ['pattern'],
      numPick(cap('1, 3, 6 blocks. How many next?', '1, 3, 6 ब्लॉक। आगे कितने?'), blocksIn('stairs', 4), [9, 8], cap('Add a row of 4: 6 + 4 = 10.', '4 की पंक्ति जोड़ो: 6 + 4 = 10।'), 1),
    ),
    step(
      'squares',
      cap(`Squares of blocks: ${[1, 2, 3].map(n => blocksIn('square', n)).join(', ')}, then ${blocksIn('square', 4)}.`, `ब्लॉकों के वर्ग: ${[1, 2, 3].map(n => blocksIn('square', n)).join(', ')}, फिर ${blocksIn('square', 4)}।`),
      d => growRow(d, 'square', 3, 13),
      ['pattern', 'square'],
    ),
    step(
      'plus-three',
      cap(`Each shape has 3 more blocks: ${[1, 2].map(n => blocksIn('twoRows', n)).join(', ')}, then ${blocksIn('twoRows', 3)}.`, `हर आकृति में 3 ब्लॉक अधिक: ${[1, 2].map(n => blocksIn('twoRows', n)).join(', ')}, फिर ${blocksIn('twoRows', 3)}।`),
      d => growRow(d, 'twoRows', 2, 18),
      ['pattern'],
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 3,
  topicId: 'class2.maths.3',
  title: chapterTitle(2, 'maths', 3),
  sections: [
    { id: SECTION.to100, title: cap('Numbers up to 100', '100 तक की संख्याएँ'), ref: '3' },
    { id: SECTION.jumps, title: cap('Jumps and patterns', 'कूद और पैटर्न'), ref: '3' },
    { id: SECTION.chart, title: cap('The number chart', 'संख्या चार्ट'), ref: '3' },
  ],
  lessons: [ginladiLesson, stripLesson, antsLesson, skipLesson, backLesson, landLesson, growLesson, chartLesson, windowLesson],
};

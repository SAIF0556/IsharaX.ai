import type { Draw, Opts } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { jump, markValue, type NumberLine } from '@/lineart/gen/numberline';
import {
  clockText,
  collatz,
  collatzNext,
  countWithDigits,
  digitCount,
  digitSum,
  digitsOf,
  gridNeighbours,
  gridSupercells,
  digitSwapsGiving,
  isPalindrome,
  kaprekarChain,
  largestSmallest,
  largestWithDigitSum,
  lineUpFor,
  mostTwos,
  nextPalindromeTime,
  palindromePuzzle,
  palindromesFrom,
  permutations,
  reachable,
  reverse,
  reverseAddChain,
  rowSupercells,
  smallestWithDigitSum,
  tallerNeighbours,
  timesDigitWritten,
  winningNumbers,
} from '@/lineart/gen/numberplay';
import { group } from '@/lineart/geometry';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import { both, type Bi, type Pt, type Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const g = group;
/** Writes a number for a number line: 4 digits plain (as the book's lines do), 5 with a comma. */
const nl = (v: number): string => (v < 10000 ? String(v) : g(v));

/** A quick check whose right answer is found by value, so the index is never typed by hand. */
function ask(question: Bi, options: Bi[], right: string, why: Bi): Check {
  const plain = (x: string) => x.replace(/,/g, '');
  const answer = options.findIndex(o => plain(o.en) === plain(right));
  if (answer < 0) {
    throw new Error(`check answer ${right} is not an option`);
  }
  return { question, options, answer, why };
}
const nums = (...vs: Array<number | string>): Bi[] => vs.map(v => both(typeof v === 'number' ? g(v) : v));

// ---------------------------------------------------------------------------------------------
// Small drawing helpers (boxes, arrows, a number line with staggered labels, children)
// ---------------------------------------------------------------------------------------------

interface BoxOpts {
  at?: number;
  hot?: boolean;
  size?: number;
  role?: Role;
  textRole?: Role;
  fill?: Role;
  dash?: boolean;
  hideAt?: number;
  stroke?: number;
}

/** A box with a word or number centred in it. A "hot" box is thick-edged and lightly filled (never colour alone). */
function box(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: BoxOpts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + h], {
    role: o.hot ? 'accent' : (o.role ?? 'ink'),
    stroke: o.stroke ?? (o.hot ? 4 : 1.5),
    fill: o.hot ? 'glow' : o.fill,
    fillOpacity: o.hot ? 0.35 : 0.5,
    dash: o.dash,
    at,
    dur: 0.3,
    hideAt: o.hideAt,
  });
  const size = o.size ?? 16;
  d.text([x + w / 2, y + h / 2 + size * 0.35], text, { size, role: o.textRole ?? 'ink', at: at + 0.1, dur: 0.2, hideAt: o.hideAt });
}

/** Re-draws a box as hot on top of a plain one (the number is written again so the fill never hides it). */
const heat = (d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, at: number, size = 16): void =>
  box(d, x, y, w, h, text, { at, hot: true, size });

function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const stroke = o.stroke ?? 2;
  d.line(a, b, { ...o, role, stroke, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head = (da: number): Pt => [b[0] - 8 * Math.cos(ang + da), b[1] - 8 * Math.sin(ang + da)];
  d.path([head(0.45), b, head(-0.45)], { role, stroke, at: at + (o.dur ?? 0.5) - 0.1, dur: 0.15, hideAt: o.hideAt });
}

/** A number line whose labels alternate between two rows, so long numbers never touch. */
function line(
  d: Draw,
  s: { min: number; max: number; step: number; y: number; x0?: number; x1?: number; at?: number; arrows?: boolean; label?: (v: number, i: number) => string | null; labelAt?: (i: number) => number; labelRole?: (i: number) => Role },
): NumberLine {
  const { min, max, step: st, y, x0 = 36, x1 = 284, at = d.t } = s;
  const pos = (v: number): Pt => [x0 + ((v - min) / (max - min)) * (x1 - x0), y];
  const ext = s.arrows === false ? 0 : 10;
  d.line([x0 - ext, y], [x1 + ext, y], { stroke: 2.5, at, dur: 0.5 });
  if (ext) {
    d.path([[x0 - ext + 7, y - 5], [x0 - ext, y], [x0 - ext + 7, y + 5]], { stroke: 2.5, at, dur: 0.2 });
    d.path([[x1 + ext - 7, y - 5], [x1 + ext, y], [x1 + ext - 7, y + 5]], { stroke: 2.5, at, dur: 0.2 });
  }
  const n = Math.round((max - min) / st);
  for (let i = 0; i <= n; i++) {
    const v = min + i * st;
    const [x] = pos(v);
    d.line([x, y - 5], [x, y + 5], { stroke: 2, at: at + 0.3 + i * 0.02, dur: 0.1 });
    const text = s.label ? s.label(v, i) : g(v);
    if (text !== null) {
      d.text([x, y + (i % 2 === 0 ? 21 : 38)], text, { size: 14, role: s.labelRole ? s.labelRole(i) : 'ink', at: s.labelAt ? s.labelAt(i) : at + 0.4 + i * 0.02, dur: 0.25 });
    }
  }
  return { at: pos, y, x0, x1, min, max };
}

/** A jump drawn above the line in either direction (the shared `jump` arches below for leftward jumps). */
function arcAbove(d: Draw, axis: NumberLine, from: number, to: number, height: number, label: string, at: number, role: Role): void {
  const a = axis.at(from);
  const b = axis.at(to);
  const path: Pt[] = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return [a[0] + (b[0] - a[0]) * t, a[1] - height * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(path, { role, stroke: 3, at, dur: 0.7, dash: role === 'accent' });
  const prev = path[21] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 9 * Math.cos(ang + da), b[1] - 9 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 3, at: at + 0.6, dur: 0.15 });
  d.text([(a[0] + b[0]) / 2, a[1] - height - 6], label, { size: 15, role, at: at + 0.7, dur: 0.2 });
}

const GROUND = 194;

/** A child drawn as a head and body; `h` is the height in scene units. */
function child(d: Draw, x: number, h: number, at: number, hot = false): void {
  const top = GROUND - h;
  const r = 8;
  const legTop = GROUND - Math.max(20, h * 0.33);
  d.circle([x, top + r], r, { at, dur: 0.3, fill: 'tint', fillOpacity: 1, stroke: 2 });
  d.poly([[x - 9, top + 2 * r + 2], [x + 9, top + 2 * r + 2], [x + 7, legTop], [x - 7, legTop]], {
    at,
    dur: 0.3,
    role: hot ? 'accent' : 'ink',
    stroke: hot ? 3.5 : 2,
    fill: hot ? 'glow' : 'tint',
    fillOpacity: hot ? 0.45 : 1,
  });
  d.line([x - 4, legTop], [x - 5, GROUND], { at, dur: 0.3, stroke: 2.5 });
  d.line([x + 4, legTop], [x + 5, GROUND], { at, dur: 0.3, stroke: 2.5 });
}

/** The number a child says, in a speech circle above the row. */
function says(d: Draw, x: number, h: number, n: number, at: number, hot = false): void {
  d.line([x, 47], [x, GROUND - h - 3], { role: 'grid', stroke: 1, dash: true, at, dur: 0.2 });
  d.circle([x, 33], 13, { role: hot ? 'accent' : 'primary', stroke: hot ? 3.5 : 2, fill: hot ? 'glow' : undefined, fillOpacity: 0.35, at, dur: 0.2 });
  d.text([x, 39], String(n), { size: 17, role: hot ? 'accent' : 'primary', at, dur: 0.2 });
}

/** A row of children of heights ranked 1..n, each saying how many neighbours are taller. */
function lineUp(d: Draw, ranks: readonly number[], o: { at?: number; every?: number; hot?: (call: number, i: number) => boolean; x0?: number; gap?: number } = {}): number[] {
  const n = ranks.length;
  const calls = tallerNeighbours(ranks);
  const at = o.at ?? 0;
  const gap = o.gap ?? (n > 5 ? 32 : 40);
  const x0 = o.x0 ?? 160 - ((n - 1) * gap) / 2;
  const hOf = (r: number) => 62 + ((r - 1) * 78) / Math.max(1, Math.max(...ranks) - 1);
  d.line([20, GROUND], [300, GROUND], { role: 'grid', stroke: 2, at, dur: 0.3 });
  ranks.forEach((r, i) => child(d, x0 + i * gap, hOf(r), at + 0.1 * i, o.hot ? o.hot(calls[i] ?? 0, i) : false));
  calls.forEach((c, i) => says(d, x0 + i * gap, hOf(ranks[i] ?? 1), c, at + 1 + i * (o.every ?? 0.35), o.hot ? o.hot(c, i) : false));
  return calls;
}

/** A digit in a square tile. */
const tile = (d: Draw, x: number, y: number, digit: string, at: number, o: BoxOpts = {}): void =>
  box(d, x, y, 28, 32, digit, { size: 20, at, fill: 'tint', ...o });

/** A number written as a column sum or difference, right-aligned at `x`. */
function column(d: Draw, x: number, y: number, a: string, b: string, result: string, sign: '+' | '−', at: number, o: { size?: number; label?: Bi } = {}): void {
  const size = o.size ?? 20;
  const w = Math.max(a.length, b.length, result.length) * size * 0.58;
  if (a !== '') {
    d.text([x, y], a, { size, anchor: 'end', at, dur: 0.3 });
  }
  d.text([x, y + size + 6], b, { size, anchor: 'end', at: at + 0.4, dur: 0.3 });
  d.text([x - w - 6, y + size + 6], sign, { size, anchor: 'end', at: at + 0.4, dur: 0.3 });
  d.line([x - w - 22, y + size + 14], [x + 4, y + size + 14], { stroke: 2, at: at + 0.8, dur: 0.3 });
  d.text([x, y + 2 * size + 22], result, { size, anchor: 'end', role: 'primary', at: at + 1.2, dur: 0.3 });
  if (o.label) {
    d.text([x - w / 2, y - size - 4], o.label, { size: 14, role: 'accent', at, dur: 0.3 });
  }
}

// ---------------------------------------------------------------------------------------------
// 3.1 Numbers can tell us things
// ---------------------------------------------------------------------------------------------

/** Our own line-ups (heights ranked 1 = shortest). */
export const LINE_UPS = {
  trio: [2, 1, 3],
  eight: [3, 6, 1, 5, 8, 2, 7, 4],
};
/** Can a child at either end of a row of 5 ever say 2? (No: an end child has only one neighbour.) */
export const END_CAN_SAY_TWO = permutations(5).some(p => {
  const c = tallerNeighbours(p);
  return c[0] === 2 || c[4] === 2;
});
export const ZERO_ONE_TWO = lineUpFor([0, 1, 2, 1, 0]);
export const ALL_ONES = lineUpFor([1, 1, 1, 1, 1]);
export const MOST_TWOS = mostTwos(5);

const tallerNeighboursLesson: Lesson = {
  id: 'ch3-taller-neighbours',
  section: 'numbers-tell',
  title: cap('What do the numbers say?', 'संख्याएँ क्या बताती हैं?'),
  steps: [
    step(
      'rule',
      cap(
        'Each child says how many children right next to them are taller. The middle child is shorter than both neighbours, so says 2.',
        'हर बच्चा बताता है कि उसके बगल में खड़े कितने बच्चे उससे लंबे हैं। बीच वाला बच्चा दोनों पड़ोसियों से छोटा है, इसलिए वह 2 कहता है।',
      ),
      d => {
        const calls = lineUp(d, LINE_UPS.trio, { gap: 60, hot: (_, i) => i === 1 });
        const midH = 62;
        d.line([95, GROUND - midH], [225, GROUND - midH], { role: 'primary', stroke: 2, dash: true, at: 2.4, dur: 0.6 });
        equation(d, cap(`the middle child says ${calls[1]}`, `बीच वाला बच्चा ${calls[1]} कहता है`), 3);
      },
      ['number', 'tall', 'neighbor'],
    ),
    step(
      'row',
      cap(
        'Now 8 children stand in a row. Look at each number: it counts only the taller children standing right beside that child.',
        'अब 8 बच्चे एक पंक्ति में खड़े हैं। हर संख्या को देखिए: वह केवल ठीक बगल में खड़े लंबे बच्चों को गिनती है।',
      ),
      d => {
        lineUp(d, LINE_UPS.eight);
      },
      ['number', 'tall', 'height'],
    ),
    step(
      'ends',
      cap(
        'A child at the end of the row has only one neighbour. So the children at the ends can say 0 or 1, never 2.',
        'पंक्ति के अंत में खड़े बच्चे का केवल एक पड़ोसी होता है। इसलिए अंत वाले बच्चे 0 या 1 कह सकते हैं, 2 कभी नहीं।',
      ),
      d => {
        const ranks = [2, 4, 1, 5, 3];
        lineUp(d, ranks, { hot: (_, i) => i === 0 || i === ranks.length - 1 });
        // A cross where the missing neighbour would stand.
        [[60 - 30, 1], [260 + 30, 1]].forEach(([x = 0]) => {
          d.line([x - 7, GROUND - 40], [x + 7, GROUND - 26], { role: 'accent', stroke: 3, at: 3.2, dur: 0.2 });
          d.line([x + 7, GROUND - 40], [x - 7, GROUND - 26], { role: 'accent', stroke: 3, at: 3.3, dur: 0.2 });
        });
      },
      ['neighbor', 'number'],
      ask(
        cap('Can the child at the end of a row say 2?', 'क्या पंक्ति के अंत में खड़ा बच्चा 2 कह सकता है?'),
        [cap('Yes', 'हाँ'), cap('No', 'नहीं')],
        END_CAN_SAY_TWO ? 'Yes' : 'No',
        cap('An end child has only one neighbour to compare with.', 'अंत वाले बच्चे का केवल एक ही पड़ोसी होता है।'),
      ),
    ),
    step(
      'zero-one-two',
      cap(
        'Is 0, 1, 2, 1, 0 possible? Yes. Put the shortest child in the middle and let the heights grow towards both ends.',
        'क्या 0, 1, 2, 1, 0 संभव है? हाँ। सबसे छोटे बच्चे को बीच में रखिए और दोनों सिरों की ओर लंबाई बढ़ने दीजिए।',
      ),
      d => {
        lineUp(d, ZERO_ONE_TWO ?? [1], { hot: c => c === 2 });
      },
      ['number', 'short', 'tall'],
    ),
    step(
      'most-twos',
      cap(
        'With 5 children, at most 2 can say 2. A child who says 2 needs taller children on both sides, and the ends cannot say 2.',
        '5 बच्चों में अधिक से अधिक 2 बच्चे 2 कह सकते हैं। 2 कहने वाले के दोनों ओर लंबे बच्चे चाहिए, और अंत वाले 2 नहीं कह सकते।',
      ),
      d => {
        lineUp(d, MOST_TWOS.heights, { hot: c => c === 2 });
      },
      ['number', 'tall'],
      ask(
        cap('5 children: how many at most can say 2?', '5 बच्चे: अधिक से अधिक कितने बच्चे 2 कह सकते हैं?'),
        nums(1, 2, 3, 4),
        String(MOST_TWOS.count),
        cap('Two "2" children cannot stand side by side, and the ends cannot say 2.', '"2" कहने वाले दो बच्चे साथ नहीं खड़े हो सकते, और अंत वाले 2 नहीं कह सकते।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.2 Supercells
// ---------------------------------------------------------------------------------------------

export const SUPERCELL_ROWS = {
  first: [43, 79, 75, 63, 10, 29, 28, 34],
  second: [200, 577, 626, 345, 790, 694, 109, 198],
  exercise: [6828, 670, 9435, 3780, 3708, 7308, 8000, 5583, 52],
};
/** Table 1 of the book (4 × 4). */
export const TABLE_1 = [
  [2430, 7500, 7350, 9870],
  [3115, 4795, 9124, 9230],
  [4580, 8632, 8280, 3446],
  [5785, 1944, 5805, 6034],
];
/** The digit-swap grid from the chapter's last exercises (one supercell; one swap makes four). */
export const SWAP_GRID = [
  [16200, 39344, 29765],
  [23609, 62871, 45306],
  [19381, 50319, 38408],
];
export const SWAPS = digitSwapsGiving(SWAP_GRID, 4);

function supercellRow(d: Draw, row: readonly number[], y: number, at: number, o: { x0?: number; w?: number; hotAt?: number; size?: number } = {}): void {
  const w = o.w ?? 33;
  const x0 = o.x0 ?? 160 - (row.length * w) / 2;
  row.forEach((v, i) => box(d, x0 + i * w, y, w, 36, String(v), { at: at + i * 0.05, size: o.size ?? 15 }));
  if (o.hotAt !== undefined) {
    rowSupercells(row).forEach((i, k) => heat(d, x0 + i * w, y, w, 36, String(row[i]), (o.hotAt ?? 0) + k * 0.4, o.size ?? 15));
  }
}

const supercellsRow: Lesson = {
  id: 'ch3-supercells-row',
  section: 'supercells',
  title: cap('Supercells in a row', 'पंक्ति में महाकोष्ठ'),
  steps: [
    step(
      'meet',
      cap(
        'A cell is a supercell when its number is bigger than the numbers in the cells next to it. Look at the thick boxes.',
        'यदि कोष्ठ की संख्या संलग्न कोष्ठों की संख्याओं से बड़ी है, तो वह महाकोष्ठ है। मोटे किनारे वाले कोष्ठ देखिए।',
      ),
      d => {
        supercellRow(d, SUPERCELL_ROWS.first, 80, 0, { hotAt: 1.2 });
        const sc = rowSupercells(SUPERCELL_ROWS.first).map(i => SUPERCELL_ROWS.first[i]).join(', ');
        equation(d, cap(`supercells: ${sc}`, `महाकोष्ठ: ${sc}`), 2.6);
      },
      ['cell', 'big', 'compare'],
    ),
    step(
      'why',
      cap(
        '626 is bigger than 577 and 345, so it is a supercell. 198 has only one neighbour, 109. 200 is not: 577 is bigger.',
        '626, 577 और 345 से बड़ी है, इसलिए महाकोष्ठ है। 198 का केवल एक संलग्न कोष्ठ 109 है। 200 नहीं है: 577 बड़ी है।',
      ),
      d => {
        supercellRow(d, SUPERCELL_ROWS.second, 40, 0, { hotAt: 1 });
        d.at(2.4);
        d.text([160, 116], both('577 < 626 > 345'), { size: 18, role: 'primary' });
        d.after(0.8).text([160, 146], cap('109 < 198  (one neighbour)', '109 < 198  (एक संलग्न कोष्ठ)'), { size: 16, role: 'primary' });
        d.after(0.8).text([160, 176], cap('200 < 577  (not a supercell)', '200 < 577  (महाकोष्ठ नहीं)'), { size: 16 });
      },
      ['cell', 'compare', 'adjacent'],
    ),
    step(
      'find',
      cap(
        'Your turn. Compare each number with the numbers on its left and right. How many supercells does this row have?',
        'अब आप कीजिए। हर संख्या की तुलना उसके बाएँ और दाएँ की संख्याओं से कीजिए। इस पंक्ति में कितने महाकोष्ठ हैं?',
      ),
      d => {
        supercellRow(d, SUPERCELL_ROWS.exercise, 80, 0, { w: 35, size: 13 });
      },
      ['cell', 'compare'],
      ask(
        cap('How many supercells are in this row?', 'इस पंक्ति में कितने महाकोष्ठ हैं?'),
        nums(2, 3, 4, 5),
        String(rowSupercells(SUPERCELL_ROWS.exercise).length),
        cap(
          `${rowSupercells(SUPERCELL_ROWS.exercise).map(i => SUPERCELL_ROWS.exercise[i]).join(', ')} are bigger than their neighbours.`,
          `${rowSupercells(SUPERCELL_ROWS.exercise).map(i => SUPERCELL_ROWS.exercise[i]).join(', ')} अपने संलग्न कोष्ठों से बड़ी हैं।`,
        ),
      ),
    ),
  ],
};

function table(d: Draw, grid: ReadonlyArray<readonly number[]>, x0: number, y0: number, w: number, h: number, at: number, size = 16): void {
  grid.forEach((row, r) => row.forEach((v, c) => box(d, x0 + c * w, y0 + r * h, w, h, nl(v), { at: at + (r * row.length + c) * 0.04, size })));
}

const T = { x0: 48, y0: 26, w: 56, h: 40 };
const supercellsGrid: Lesson = {
  id: 'ch3-supercells-grid',
  section: 'supercells',
  title: cap('Supercells in a table', 'सारणी में महाकोष्ठ'),
  steps: [
    step(
      'neighbours',
      cap(
        'In a table, the neighbours are the cells just left, right, above and below. 8632 is bigger than all four, so it is a supercell.',
        'सारणी में समीपवर्ती कोष्ठ ठीक बाएँ, दाएँ, ऊपर और नीचे वाले हैं। 8632 चारों से बड़ी है, इसलिए यह महाकोष्ठ है।',
      ),
      d => {
        table(d, TABLE_1, T.x0, T.y0, T.w, T.h, 0);
        const [r, c] = [2, 1];
        [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([rr = 0, cc = 0], k) => {
          d.rect([T.x0 + cc * T.w + 4, T.y0 + rr * T.h + 4], [T.x0 + (cc + 1) * T.w - 4, T.y0 + (rr + 1) * T.h - 4], { role: 'primary', stroke: 2.5, dash: true, at: 1.6 + k * 0.3 });
        });
        heat(d, T.x0 + c * T.w, T.y0 + r * T.h, T.w, T.h, nl(TABLE_1[r]?.[c] ?? 0), 1);
      },
      ['cell', 'adjacent'],
    ),
    step(
      'all',
      cap(
        `Check every cell the same way. This table has ${gridSupercells(TABLE_1).length} supercells, including 5785 in the corner.`,
        `हर कोष्ठ को इसी तरह जाँचिए। इस सारणी में ${gridSupercells(TABLE_1).length} महाकोष्ठ हैं, कोने वाली 5785 भी।`,
      ),
      d => {
        table(d, TABLE_1, T.x0, T.y0, T.w, T.h, 0);
        gridSupercells(TABLE_1).forEach(([r, c], k) => heat(d, T.x0 + c * T.w, T.y0 + r * T.h, T.w, T.h, nl(TABLE_1[r]?.[c] ?? 0), 1 + k * 0.5));
      },
      ['cell'],
    ),
    step(
      'largest',
      cap(
        'The cell with the biggest number, 9870, is bigger than every other cell. So it is always a supercell.',
        'सबसे बड़ी संख्या 9870 वाला कोष्ठ बाकी सभी कोष्ठों से बड़ा है। इसलिए वह हमेशा महाकोष्ठ होता है।',
      ),
      d => {
        table(d, TABLE_1, T.x0, T.y0, T.w, T.h, 0);
        const max = Math.max(...TABLE_1.flat());
        TABLE_1.forEach((row, r) => row.forEach((v, c) => v === max && heat(d, T.x0 + c * T.w, T.y0 + r * T.h, T.w, T.h, nl(v), 1.2)));
      },
      ['cell', 'greatest'],
      ask(
        cap('Is the cell with the biggest number always a supercell?', 'क्या सबसे बड़ी संख्या वाला कोष्ठ हमेशा महाकोष्ठ होता है?'),
        [cap('Yes', 'हाँ'), cap('No', 'नहीं')],
        (() => {
          const max = Math.max(...TABLE_1.flat());
          return gridSupercells(TABLE_1).some(([r, c]) => TABLE_1[r]?.[c] === max) ? 'Yes' : 'No';
        })(),
        cap('It is bigger than all numbers, so bigger than its neighbours too.', 'वह सभी संख्याओं से बड़ी है, तो अपने पड़ोसियों से भी बड़ी है।'),
      ),
    ),
    step(
      'swap',
      (() => {
        const s = SWAPS[0];
        return cap(
          `Here only ${g(s?.from ?? 0)} is a supercell. Swap two of its digits to make ${g(s?.to ?? 0)}. Now there are 4 supercells.`,
          `यहाँ केवल ${g(s?.from ?? 0)} महाकोष्ठ है। इसके दो अंकों की अदला-बदली से ${g(s?.to ?? 0)} बनाइए। अब 4 महाकोष्ठ हैं।`,
        );
      })(),
      d => {
        const s = SWAPS[0] ?? { r: 1, c: 1, from: 0, to: 0 };
        const W = 80;
        const H = 46;
        const x0 = 40;
        const y0 = 24;
        const SWAP_AT = 3;
        const after = SWAP_GRID.map((row, r) => row.map((v, c) => (r === s.r && c === s.c ? s.to : v)));
        SWAP_GRID.forEach((row, r) =>
          row.forEach((v, c) => {
            const changing = r === s.r && c === s.c;
            box(d, x0 + c * W, y0 + r * H, W, H, g(v), { at: (r * 3 + c) * 0.05, hideAt: changing ? SWAP_AT : undefined });
          }),
        );
        gridSupercells(SWAP_GRID).forEach(([r, c]) => box(d, x0 + c * W, y0 + r * H, W, H, g(SWAP_GRID[r]?.[c] ?? 0), { hot: true, at: 1, hideAt: SWAP_AT }));
        box(d, x0 + s.c * W, y0 + s.r * H, W, H, g(s.to), { at: SWAP_AT, textRole: 'primary', stroke: 3, role: 'primary', dash: true });
        gridSupercells(after).forEach(([r, c], k) => heat(d, x0 + c * W, y0 + r * H, W, H, g(after[r]?.[c] ?? 0), SWAP_AT + 0.8 + k * 0.4));
        equation(d, both(`${g(s.from)} → ${g(s.to)}`), SWAP_AT);
      },
      ['cell', 'digit', 'puzzle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.3 Patterns of numbers on the number line
// ---------------------------------------------------------------------------------------------

/** The book's four sequences: the first value, the step, and which ticks are printed. */
export const SEQUENCES = {
  a: { min: 1990, step: 5, known: [4, 6] },
  b: { min: 9993, step: 1, known: [3, 4] },
  c: { min: 15077, step: 1, known: [0, 1, 6] },
  d: { min: 83705, step: 1000, known: [3, 4] },
};
const TICKS = 10;
export const sequenceValues = (s: { min: number; step: number }): number[] => Array.from({ length: TICKS }, (_, i) => s.min + i * s.step);


function sequenceStep(d: Draw, s: { min: number; step: number; known: number[] }): void {
  const vals = sequenceValues(s);
  const known = new Set(s.known);
  let k = 0;
  const order = vals.map((_, i) => (known.has(i) ? -1 : k++));
  line(d, {
    min: s.min,
    max: s.min + (TICKS - 1) * s.step,
    step: s.step,
    y: 100,
    label: v => nl(v),
    labelAt: i => (known.has(i) ? 0.6 : 1.6 + (order[i] ?? 0) * 0.3),
    labelRole: i => (known.has(i) ? 'ink' : 'primary'),
  });
  // The given numbers are boxed, so they stay apart from the ones the learner finds.
  s.known.forEach(i => {
    const x = 36 + (i * 248) / (TICKS - 1);
    const y = 100 + (i % 2 === 0 ? 21 : 38);
    d.rect([x - 27, y - 15], [x + 27, y + 5], { role: 'accent', stroke: 2, at: 0.8 });
  });
  const st = s.step;
  equation(d, cap(`each step: +${g(st)}`, `हर कदम: +${g(st)}`), 1.6 + k * 0.3);
}

const numberLineLesson: Lesson = {
  id: 'ch3-number-line',
  section: 'number-line',
  title: cap('Numbers on the number line', 'संख्या रेखा पर संख्याएँ'),
  steps: [
    step(
      'zoom',
      cap(
        '2180 and 2754 both lie between 2000 and 3000. Zoom in: 2180 is near 2000, and 2754 is nearer to 3000.',
        '2180 और 2754 दोनों 2000 और 3000 के बीच हैं। पास से देखिए: 2180, 2000 के पास है और 2754, 3000 के अधिक पास है।',
      ),
      d => {
        const top = line(d, { min: 1000, max: 10000, step: 1000, y: 50, at: 0, label: v => nl(v) });
        const [a] = top.at(2000);
        const [b] = top.at(3000);
        d.line([a, 50], [b, 50], { role: 'accent', stroke: 6, at: 1 });
        d.line([a, 96], [36, 140], { role: 'grid', stroke: 1.5, dash: true, at: 1.3 });
        d.line([b, 96], [284, 140], { role: 'grid', stroke: 1.5, dash: true, at: 1.3 });
        const zoom = line(d, { min: 2000, max: 3000, step: 100, y: 150, at: 1.6, arrows: false, label: v => (v === 2000 || v === 3000 || v === 2500 ? String(v) : null) });
        [2180, 2754].forEach((v, i) => {
          markValue(d, zoom, v, { at: 2.6 + i * 0.6 });
          d.text([zoom.at(v)[0], 171], String(v), { size: 15, role: 'accent', at: 2.7 + i * 0.6 });
          d.circle(top.at(v), 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2.6 + i * 0.6 });
        });
      },
      ['number line', 'number'],
    ),
    step(
      'same-digits',
      cap(
        'Same digits, different places. 5030 is just after 5000, but 5300 is much further. 9950 is bigger than 9590.',
        'अंक वही, स्थान अलग। 5030, 5000 के ठीक बाद है, पर 5300 बहुत आगे है। 9950, 9590 से बड़ी है।',
      ),
      d => {
        const top = line(d, { min: 5000, max: 5500, step: 100, y: 70, at: 0, arrows: false, label: v => String(v) });
        const bottom = line(d, { min: 9500, max: 10000, step: 100, y: 160, at: 0.4, arrows: false, label: v => (v < 10000 ? String(v) : g(v)) });
        [5030, 5300].forEach((v, i) => markValue(d, top, v, { label: String(v), at: 1.4 + i * 0.5 }));
        [9590, 9950].forEach((v, i) => markValue(d, bottom, v, { label: String(v), at: 2.6 + i * 0.5 }));
      },
      ['number line', 'digit', 'place value'],
      ask(
        cap('Which is bigger?', 'कौन-सी संख्या बड़ी है?'),
        nums('9590', '9950'),
        String(Math.max(9590, 9950)),
        cap('9950 has 9 hundreds; 9590 has only 5 hundreds.', '9950 में 9 सैकड़े हैं; 9590 में केवल 5 सैकड़े हैं।'),
      ),
    ),
    step(
      'by-fives',
      cap(
        '2010 and 2020 are two ticks apart, so each tick adds 5. Count on and back in fives to fill the line.',
        '2010 और 2020 के बीच दो खाने हैं, इसलिए हर खाना 5 जोड़ता है। 5-5 आगे और पीछे गिनकर रेखा पूरी कीजिए।',
      ),
      d => sequenceStep(d, SEQUENCES.a),
      ['number line', 'pattern'],
    ),
    step(
      'cross-10000',
      cap(
        '9996, 9997: each tick adds 1. After 9999 comes 10,000, the first 5-digit number.',
        '9996, 9997: हर खाना 1 जोड़ता है। 9999 के बाद 10,000 आता है, पाँच अंकों की पहली संख्या।',
      ),
      d => sequenceStep(d, SEQUENCES.b),
      ['number line', 'number'],
      ask(
        cap('What comes just after 9999?', '9999 के ठीक बाद क्या आता है?'),
        nums('10,000', '9100', '1000', '99,910'),
        g(9999 + 1),
        cap('9999 + 1 = 10,000.', '9999 + 1 = 10,000'),
      ),
    ),
    step(
      'by-ones',
      cap(
        '15,077, 15,078 and so on: each tick adds 1. Count on to check that 15,083 is in the right place.',
        '15,077, 15,078 आदि: हर खाना 1 जोड़ता है। आगे गिनकर देखिए कि 15,083 सही स्थान पर है।',
      ),
      d => sequenceStep(d, SEQUENCES.c),
      ['number line', 'pattern'],
    ),
    step(
      'by-thousands',
      cap(
        '86,705 and then 87,705: each tick adds 1000. Only the thousands digit changes.',
        '86,705 और फिर 87,705: हर खाना 1000 जोड़ता है। केवल हजार का अंक बदलता है।',
      ),
      d => sequenceStep(d, SEQUENCES.d),
      ['number line', 'place value'],
      ask(
        cap('Which number comes after 87,705 on this line?', 'इस रेखा पर 87,705 के बाद कौन-सी संख्या है?'),
        nums('88,705', '87,706', '87,805', '97,705'),
        g(87705 + SEQUENCES.d.step),
        cap('Each tick adds 1000: 87,705 + 1000 = 88,705.', 'हर खाना 1000 जोड़ता है: 87,705 + 1000 = 88,705'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.4 Playing with digits
// ---------------------------------------------------------------------------------------------

export const DIGIT_SUM_14 = [68, 176, 545];
export const CONSECUTIVE = [123, 234, 345, 456, 567, 678, 789];

const digitsLesson: Lesson = {
  id: 'ch3-digits',
  section: 'digits',
  title: cap('Playing with digits', 'अंकों के साथ खेल'),
  steps: [
    step(
      'how-many',
      cap(
        'There are 9 one-digit numbers (1 to 9) and 90 two-digit numbers (10 to 99). Each count is 10 times the one before.',
        '1 अंक वाली 9 संख्याएँ (1 से 9) और 2 अंकों वाली 90 संख्याएँ (10 से 99) हैं। हर गिनती पिछली की 10 गुनी है।',
      ),
      d => {
        d.at(0);
        d.text([52, 36], cap('digits', 'अंक'), { size: 15, role: 'accent' });
        d.text([140, 36], cap('from – to', 'से – तक'), { size: 15, role: 'accent' });
        d.text([228, 36], cap('how many', 'कितनी'), { size: 15, role: 'accent' });
        d.line([28, 44], [292, 44], { role: 'grid', stroke: 1.5 });
        for (let k = 1; k <= 5; k++) {
          const y = 44 + k * 28;
          const lo = 10 ** (k - 1);
          const hi = 10 ** k - 1;
          d.at(0.4 + k * 0.5);
          d.text([52, y], String(k), { size: 16 });
          d.text([140, y], `${nl(lo)} – ${nl(hi)}`, { size: 15 });
          d.text([228, y], g(countWithDigits(k)), { size: 16, role: 'primary' });
          if (k > 1) {
            const ya = y - 28 - 5;
            d.path([[262, ya], [272, ya + 10], [272, y - 15], [262, y - 5]], { role: 'accent', stroke: 2, at: 3.4 + k * 0.3 });
            d.text([282, y - 13], '×10', { size: 14, role: 'accent', anchor: 'start', at: 3.4 + k * 0.3 }).items.length;
          }
        }
      },
      ['digit', 'number'],
      ask(
        cap('How many 3-digit numbers are there?', '3 अंकों वाली कितनी संख्याएँ हैं?'),
        nums(899, 900, 999, 1000),
        g(countWithDigits(3)),
        cap('From 100 to 999 there are 999 − 99 = 900 numbers.', '100 से 999 तक 999 − 99 = 900 संख्याएँ हैं।'),
      ),
    ),
    step(
      'sum-14',
      cap(
        'Komal adds the digits of 68, 176 and 545. Each time the sum of the digits is 14.',
        'कोमल 68, 176 और 545 के अंकों को जोड़ती है। हर बार अंकों का योगफल 14 आता है।',
      ),
      d => {
        DIGIT_SUM_14.forEach((n, r) => {
          const y = 34 + r * 54;
          const ds = digitsOf(n);
          ds.forEach((dg, i) => tile(d, 40 + i * 32, y, String(dg), r * 0.9 + i * 0.1));
          d.text([150, y + 23], `${ds.join(' + ')} = ${digitSum(n)}`, { size: 18, anchor: 'start', role: 'primary', at: r * 0.9 + 0.5 });
        });
      },
      ['digit', 'sum', 'same'],
    ),
    step(
      'smallest',
      cap(
        'The smallest number whose digits add to 14? One digit is at most 9, so we need two. Keep the tens digit small: 5 and 9.',
        'अंकों का योगफल 14 वाली सबसे छोटी संख्या? एक अंक अधिकतम 9 है, तो दो अंक चाहिए। दहाई का अंक छोटा रखिए: 5 और 9।',
      ),
      d => {
        const n = smallestWithDigitSum(14);
        const ds = digitsOf(n);
        d.text([120, 50], both('t'), { size: 16, role: 'accent', at: 0 });
        d.text([200, 50], both('u'), { size: 16, role: 'accent', at: 0 });
        ds.forEach((dg, i) => box(d, 90 + i * 80, 62, 60, 70, String(dg), { size: 36, fill: 'tint', at: 0.5 + i * 0.6 }));
        equation(d, both(`${ds.join(' + ')} = 14  →  ${n}`), 2);
      },
      ['digit', 'smallest', 'sum'],
      ask(
        cap('Smallest number with digit sum 14?', 'अंकों का योगफल 14 वाली सबसे छोटी संख्या?'),
        nums(59, 68, 77, 95),
        String(smallestWithDigitSum(14)),
        cap('Two digits are needed; the smallest tens digit is 14 − 9 = 5.', 'दो अंक चाहिए; दहाई का सबसे छोटा अंक 14 − 9 = 5 है।'),
      ),
    ),
    step(
      'largest',
      cap(
        'The largest 5-digit number with digit sum 14: put the biggest digits first. 9 + 5 = 14, then zeros.',
        'अंकों का योगफल 14 वाली 5 अंकों की सबसे बड़ी संख्या: बड़े अंक पहले रखिए। 9 + 5 = 14, फिर शून्य।',
      ),
      d => {
        const n = largestWithDigitSum(14, 5);
        const places = ['tth', 'th', 'h', 't', 'u'];
        digitsOf(n).forEach((dg, i) => {
          d.text([62 + i * 49 + 20, 52], both(places[i] ?? ''), { size: 15, role: 'accent', at: 0 });
          box(d, 62 + i * 49, 62, 40, 56, String(dg), { size: 28, fill: 'tint', at: 0.4 + i * 0.4 });
        });
        equation(d, both(`${g(n)}`), 2.6, { size: 22, role: 'primary' });
      },
      ['digit', 'greatest', 'place value'],
    ),
    step(
      'consecutive',
      cap(
        'Numbers with consecutive digits: 123, 234, 345... Each digit sum is 3 more than the one before.',
        'क्रमागत अंकों वाली संख्याएँ: 123, 234, 345... हर अंकों का योगफल पिछले से 3 अधिक है।',
      ),
      d => {
        CONSECUTIVE.forEach((n, i) => {
          const y = 36 + i * 22;
          d.at(i * 0.45);
          d.text([90, y], String(n), { size: 16 });
          d.text([150, y], `${digitsOf(n).join(' + ')} = ${digitSum(n)}`, { size: 16, role: 'primary', anchor: 'start' });
          if (i > 0) {
            d.text([282, y - 6], `+${digitSum(n) - digitSum(CONSECUTIVE[i - 1] ?? 0)}`, { size: 14, role: 'accent', at: i * 0.45 + 0.2 });
          }
        });
        d.line([110, 24], [110, 180], { role: 'grid', stroke: 1, at: 0 });
      },
      ['digit', 'sum', 'pattern'],
    ),
  ],
};

export const SEVENS = { to100: timesDigitWritten(7, 100), to1000: timesDigitWritten(7, 1000) };

/** Grid of 0..99 by tens (rows) and units (columns). */
const DG = { x0: 84, y0: 38, w: 20.6, h: 15 };
function digitGrid(d: Draw, at: number): void {
  for (let i = 0; i < 10; i++) {
    d.text([DG.x0 + i * DG.w + DG.w / 2, DG.y0 - 6], String(i), { size: 14, role: 'accent', at });
    d.text([DG.x0 - 8, DG.y0 + i * DG.h + DG.h / 2 + 5], String(i), { size: 14, role: 'accent', anchor: 'end', at });
  }
  d.text([DG.x0 - 34, DG.y0 + 5 * DG.h + 5], both('t'), { size: 15, at });
  d.text([DG.x0 + 5 * DG.w, 16], both('u'), { size: 15, at });
  for (let i = 0; i <= 10; i++) {
    d.line([DG.x0 + i * DG.w, DG.y0], [DG.x0 + i * DG.w, DG.y0 + 10 * DG.h], { role: 'grid', stroke: 1, at, dur: 0.2 });
    d.line([DG.x0, DG.y0 + i * DG.h], [DG.x0 + 10 * DG.w, DG.y0 + i * DG.h], { role: 'grid', stroke: 1, at, dur: 0.2 });
  }
}
const shadeCell = (d: Draw, r: number, c: number, at: number, role: Role = 'primary', dash = false): void => {
  d.rect([DG.x0 + c * DG.w + 1.5, DG.y0 + r * DG.h + 1.5], [DG.x0 + (c + 1) * DG.w - 1.5, DG.y0 + (r + 1) * DG.h - 1.5], { role, stroke: dash ? 2 : 1, dash, fill: role, fillOpacity: dash ? 0 : 0.45, at, dur: 0.2 });
};

const detective: Lesson = {
  id: 'ch3-digit-detective',
  section: 'digits',
  title: cap('Digit detective', 'अंक जासूस'),
  steps: [
    step(
      'units',
      cap(
        'Dinesh writes 1 to 100. Each row is a tens digit, each column a units digit. 7 is the units digit 10 times: 7, 17, ... 97.',
        'दिनेश 1 से 100 तक लिखता है। हर पंक्ति दहाई का अंक, हर स्तंभ इकाई का अंक है। इकाई में 7 दस बार: 7, 17, ... 97।',
      ),
      d => {
        digitGrid(d, 0);
        for (let r = 0; r < 10; r++) {
          shadeCell(d, r, 7, 0.8 + r * 0.15);
        }
        equation(d, both('7, 17, 27, … 97  →  10'), 2.6);
      },
      ['digit', 'column'],
    ),
    step(
      'tens',
      cap(
        `7 is also the tens digit 10 times: 70 to 79. 77 has two 7s. So 7 is written ${SEVENS.to100} times from 1 to 100.`,
        `दहाई में भी 7 दस बार आता है: 70 से 79। 77 में दो 7 हैं। इसलिए 1 से 100 तक 7 कुल ${SEVENS.to100} बार लिखा जाता है।`,
      ),
      d => {
        digitGrid(d, 0);
        for (let r = 0; r < 10; r++) {
          shadeCell(d, r, 7, 0.3);
        }
        for (let c = 0; c < 10; c++) {
          shadeCell(d, 7, c, 1 + c * 0.15, 'accent', true);
        }
        d.circle([DG.x0 + 7.5 * DG.w, DG.y0 + 7.5 * DG.h], 13, { role: 'accent', stroke: 3, at: 2.8 });
        equation(d, both(`10 + 10 = ${SEVENS.to100}`), 3.2);
      },
      ['digit'],
      ask(
        cap('How many times is 7 written from 1 to 100?', '1 से 100 तक 7 कितनी बार लिखा जाता है?'),
        nums(10, 11, 19, 20),
        String(SEVENS.to100),
        cap('10 times in the units place and 10 times in the tens place.', 'इकाई के स्थान पर 10 बार और दहाई के स्थान पर 10 बार।'),
      ),
    ),
    step(
      'thousand',
      cap(
        `From 1 to 1000, 7 is the units digit 100 times, the tens digit 100 times and the hundreds digit 100 times: ${SEVENS.to1000} in all.`,
        `1 से 1000 तक 7 इकाई में 100 बार, दहाई में 100 बार और सैकड़े में 100 बार आता है: कुल ${SEVENS.to1000} बार।`,
      ),
      d => {
        const rows: Bi[] = [cap('units', 'इकाई'), cap('tens', 'दहाई'), cap('hundreds', 'सैकड़ा')];
        rows.forEach((label, i) => {
          const y = 40 + i * 50;
          d.at(i * 0.7);
          d.text([88, y + 22], label, { size: 16, anchor: 'end' });
          d.rect([100, y], [250, y + 32], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2, dur: 0.6 });
          d.text([175, y + 22], '100', { size: 18, at: i * 0.7 + 0.4 });
        });
        equation(d, both(`100 + 100 + 100 = ${SEVENS.to1000}`), 2.4);
      },
      ['digit', 'place value'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.5 Pretty palindromic patterns
// ---------------------------------------------------------------------------------------------

export const PALINDROMES = [66, 848, 575, 797, 1111];
export const PALINDROMES_123 = palindromesFrom([1, 2, 3]);
/** The book's reverse-and-add examples. */
export const REVERSE_ADD = [34, 29, 48, 76];
export const PUZZLE = palindromePuzzle();

function reverseAdd(d: Draw, x: number, y: number, start: number, at: number): number {
  const chain = reverseAddChain(start);
  let n = start;
  chain.forEach((sum, i) => {
    column(d, x, y + i * 62, i === 0 ? String(n) : '', String(reverse(n)), String(sum), '+', at + i * 1.6, { size: 20 });
    n = sum;
  });
  return chain.length;
}

const palindromes: Lesson = {
  id: 'ch3-palindromes',
  section: 'palindromes',
  title: cap('Palindromes', 'पैलिंड्रोम संख्याएँ'),
  steps: [
    step(
      'both-ways',
      cap(
        '848 reads the same from left to right and from right to left. Such numbers are palindromes: 66, 575, 797, 1111 too.',
        '848 बाएँ से दाएँ और दाएँ से बाएँ एक जैसा पढ़ा जाता है। ऐसी संख्याएँ पैलिंड्रोम हैं: 66, 575, 797, 1111 भी।',
      ),
      d => {
        const ds = digitsOf(848);
        ds.forEach((dg, i) => box(d, 112 + i * 34, 62, 30, 40, String(dg), { size: 24, fill: 'tint', at: i * 0.15 }));
        arrow(d, [114, 50], [206, 50], { role: 'primary', stroke: 3, at: 0.8, dur: 0.8 });
        arrow(d, [206, 116], [114, 116], { role: 'accent', stroke: 3, dash: true, at: 1.8, dur: 0.8 });
        PALINDROMES.filter(n => n !== 848).forEach((n, i) => {
          box(d, 46 + i * 60, 140, 48, 30, String(n), { size: 16, at: 2.8 + i * 0.25 });
        });
      },
      ['palindrome', 'number', 'reverse'],
    ),
    step(
      'with-123',
      cap(
        `3-digit palindromes made from the digits 1, 2 and 3: the first and last digits match. There are ${PALINDROMES_123.length} of them.`,
        `1, 2 और 3 अंकों से बनी 3 अंकों की पैलिंड्रोम संख्याएँ: पहला और आखिरी अंक एक ही है। ये ${PALINDROMES_123.length} हैं।`,
      ),
      d => {
        PALINDROMES_123.forEach((n, i) => {
          const r = Math.floor(i / 3);
          const c = i % 3;
          box(d, 62 + c * 70, 30 + r * 48, 56, 36, String(n), { size: 18, at: i * 0.25, fill: r === 1 ? 'tint' : undefined });
        });
        equation(d, both(`3 × 3 = ${PALINDROMES_123.length}`), 2.8);
      },
      ['palindrome', 'digit'],
      ask(
        cap('How many 3-digit palindromes use only 1, 2, 3?', 'केवल 1, 2, 3 से कितनी 3 अंकों की पैलिंड्रोम संख्याएँ बनती हैं?'),
        nums(6, 9, 27),
        String(PALINDROMES_123.length),
        cap('3 choices for the outer digits × 3 for the middle digit = 9.', 'बाहरी अंकों के 3 विकल्प × बीच के अंक के 3 विकल्प = 9।'),
      ),
    ),
    step(
      'reverse-add',
      cap(
        'Reverse a 2-digit number and add. 34 + 43 = 77 is a palindrome: stop. 29 + 92 = 121: stop.',
        '2 अंकों की संख्या को पलटकर जोड़िए। 34 + 43 = 77 पैलिंड्रोम है: रुक जाइए। 29 + 92 = 121: रुक जाइए।',
      ),
      d => {
        reverseAdd(d, 120, 60, 34, 0);
        reverseAdd(d, 240, 60, 29, 2);
      },
      ['palindrome', 'reverse', 'add'],
    ),
    step(
      'again',
      cap(
        'If the sum is not a palindrome, reverse it and add again. 48 → 132 → 363 and 76 → 143 → 484.',
        'यदि योगफल पैलिंड्रोम नहीं है, तो उसे पलटकर फिर जोड़िए। 48 → 132 → 363 और 76 → 143 → 484।',
      ),
      d => {
        reverseAdd(d, 120, 40, 48, 0);
        reverseAdd(d, 240, 40, 76, 3.4);
      },
      ['palindrome', 'reverse', 'add'],
      ask(
        cap('How many rounds of reverse-and-add does 48 need?', '48 को कितनी बार पलटकर जोड़ना पड़ता है?'),
        nums(1, 2, 3),
        String(reverseAddChain(48).length),
        cap('48 + 84 = 132, then 132 + 231 = 363.', '48 + 84 = 132, फिर 132 + 231 = 363'),
      ),
    ),
    step(
      'puzzle',
      cap(
        'I am an odd 5-digit palindrome. My tens digit is 2 × my units digit, and my hundreds digit is 2 × my tens digit. Who am I?',
        'मैं 5 अंकों का विषम पैलिंड्रोम हूँ। मेरा दहाई का अंक इकाई के अंक का दो गुना और सैकड़े का अंक दहाई के अंक का दो गुना है। मैं कौन हूँ?',
      ),
      d => {
        const n = PUZZLE[0] ?? 0;
        const places = ['tth', 'th', 'h', 't', 'u'];
        const ds = digitsOf(n);
        // Units first (odd), then tens, hundreds, then the mirror digits.
        const order = [4, 3, 2, 1, 0];
        places.forEach((p, i) => {
          d.text([66 + i * 49 + 20, 52], both(p), { size: 15, role: 'accent', at: 0 });
          d.rect([66 + i * 49, 62], [106 + i * 49, 118], { stroke: 2, at: 0, dur: 0.3 });
        });
        order.forEach((i, k) => {
          d.text([86 + i * 49, 100], String(ds[i] ?? 0), { size: 28, role: k < 3 ? 'primary' : 'ink', at: 0.8 + k * 0.7 });
        });
        d.text([160, 150], cap('u = 1 (odd),  t = 2 × 1,  h = 2 × 2', 'इकाई = 1 (विषम), दहाई = 2 × 1, सैकड़ा = 2 × 2'), { size: 14, at: 4.4 });
        equation(d, both(g(n)), 4.8, { role: 'primary', size: 22 });
      },
      ['palindrome', 'odd number', 'puzzle'],
      ask(
        cap('Which number is it?', 'वह संख्या कौन-सी है?'),
        nums('12,421', '24,842', '13,631', '36,963'),
        g(PUZZLE[0] ?? 0),
        cap('Units 1 is odd, tens 2, hundreds 4; then mirror them.', 'इकाई 1 विषम है, दहाई 2, सैकड़ा 4; फिर उल्टे क्रम में दोहराइए।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.6 Kaprekar's magic number
// ---------------------------------------------------------------------------------------------

export const KAPREKAR_START = 6382;
export const KAPREKAR = kaprekarChain(KAPREKAR_START);
export const KAPREKAR_3 = kaprekarChain(352, 3);

const kaprekar: Lesson = {
  id: 'ch3-kaprekar',
  section: 'kaprekar',
  title: cap("Kaprekar's magic number", 'कापरेकर की जादुई संख्या'),
  steps: [
    step(
      'a-and-b',
      cap(
        'Take a 4-digit number, 6382. Arrange its digits from big to small: A = 8632. From small to big: B = 2368.',
        'चार अंकों की संख्या 6382 लीजिए। इसके अंकों से सबसे बड़ी संख्या A = 8632 और सबसे छोटी संख्या B = 2368 बनाइए।',
      ),
      d => {
        const first = KAPREKAR[0] ?? { a: 0, b: 0, c: 0 };
        digitsOf(KAPREKAR_START).forEach((dg, i) => tile(d, 104 + i * 30, 30, String(dg), i * 0.1));
        d.text([160, 108], both(`A = ${first.a}`), { size: 24, role: 'primary', at: 1 });
        d.text([160, 150], both(`B = ${first.b}`), { size: 24, role: 'accent', at: 1.8 });
        d.text([160, 182], cap('biggest − smallest next', 'अगला: सबसे बड़ी − सबसे छोटी'), { size: 14, at: 2.4 });
      },
      ['digit', 'greatest', 'smallest'],
    ),
    step(
      'subtract',
      cap(
        'Subtract: C = A − B = 8632 − 2368 = 6264. Now do the same with the digits of C.',
        'घटाइए: C = A − B = 8632 − 2368 = 6264। अब C के अंकों के साथ यही कीजिए।',
      ),
      d => {
        const first = KAPREKAR[0] ?? { a: 0, b: 0, c: 0 };
        column(d, 200, 60, String(first.a), String(first.b), String(first.c), '−', 0, { size: 26 });
        d.text([240, 60], both('A'), { size: 18, role: 'primary', anchor: 'start', at: 0 });
        d.text([240, 92], both('B'), { size: 18, role: 'accent', anchor: 'start', at: 0.4 });
        d.text([240, 134], both('C'), { size: 18, role: 'primary', anchor: 'start', at: 1.2 });
      },
      ['subtract'],
    ),
    step(
      'repeat',
      cap(
        'Keep going: 6642 − 2466 = 4176, then 7641 − 1467 = 6174. After that 6174 comes back every time: the Kaprekar constant.',
        'आगे जारी रखिए: 6642 − 2466 = 4176, फिर 7641 − 1467 = 6174। इसके बाद हर बार 6174 ही आता है: कापरेकर स्थिरांक।',
      ),
      d => {
        KAPREKAR.forEach((s, i) => {
          const y = 42 + i * 40;
          const last = s.c === 6174;
          d.text([200, y], both(`${s.a} − ${s.b} =`), { size: 20, anchor: 'end', at: i * 0.9 });
          d.text([212, y], String(s.c), { size: 22, anchor: 'start', role: last ? 'primary' : 'ink', at: i * 0.9 + 0.4 });
          if (last) {
            d.rect([206, y - 20], [266, y + 7], { role: 'primary', stroke: 3, at: i * 0.9 + 0.6 });
          }
        });
        d.path([[270, 156], [290, 140], [290, 110], [270, 94]], { role: 'accent', stroke: 2.5, dash: true, at: 3.6 });
        equation(d, cap('6174 repeats', '6174 दोहराता है'), 3.8, { role: 'primary' });
      },
      ['constant', 'subtract'],
      ask(
        cap('Which number keeps coming back?', 'कौन-सी संख्या बार-बार आती है?'),
        nums('6264', '4176', '6174'),
        String(KAPREKAR[KAPREKAR.length - 1]?.c ?? 0),
        cap('7641 − 1467 = 6174, and 6174 gives 6174 again.', '7641 − 1467 = 6174, और 6174 से फिर 6174 मिलता है।'),
      ),
    ),
    step(
      'three-digits',
      cap(
        'With 3-digit numbers the same steps end at 495. Start at 352: 297, 693, 594, then 495 again and again.',
        '3 अंकों की संख्याओं के साथ यही चरण 495 पर रुकते हैं। 352 से: 297, 693, 594, फिर बार-बार 495।',
      ),
      d => {
        KAPREKAR_3.forEach((s, i) => {
          const y = 38 + i * 34;
          d.text([196, y], both(`${s.a} − ${String(s.b).padStart(3, '0')} =`), { size: 19, anchor: 'end', at: i * 0.8 });
          d.text([208, y], String(s.c), { size: 20, anchor: 'start', role: s.c === 495 ? 'primary' : 'ink', at: i * 0.8 + 0.3 });
        });
      },
      ['constant', 'digit'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.7 Clock and calendar numbers
// ---------------------------------------------------------------------------------------------

export const NEXT_PALINDROME = nextPalindromeTime([10, 1]);
export const PRATIBHA = largestSmallest([4, 7, 3, 2]);
export const FIVE_DIGIT_PALINDROMES = { largest: 99999, smallest: 10001 };

const clockFace = (d: Draw, x: number, y: number, text: string, at: number, hot = false): void => {
  d.rect([x - 44, y - 24], [x + 44, y + 24], { stroke: hot ? 4 : 3, role: hot ? 'accent' : 'ink', fill: 'tint', fillOpacity: 0.6, at, dur: 0.3 });
  d.text([x, y + 10], text, { size: 28, at: at + 0.2, dur: 0.3 });
};

const clockCalendar: Lesson = {
  id: 'ch3-clock-calendar',
  section: 'clock-calendar',
  title: cap('Clock and calendar numbers', 'घड़ी और कैलेंडर की संख्याएँ'),
  steps: [
    step(
      'times',
      cap(
        'Some clock times make patterns. 4:44 and 12:21 read the same both ways. In 10:10, the 10 repeats.',
        'घड़ी के कुछ समयों में पैटर्न दिखते हैं। 4:44 और 12:21 दोनों ओर से एक जैसे पढ़े जाते हैं। 10:10 में 10 दोहराया जाता है।',
      ),
      d => {
        clockFace(d, 70, 70, '4:44', 0, isPalindrome('444'));
        clockFace(d, 250, 70, '12:21', 0.6, isPalindrome('1221'));
        clockFace(d, 160, 150, '10:10', 1.2);
        d.line([128, 167], [152, 167], { role: 'primary', stroke: 3, at: 2 });
        d.line([168, 167], [192, 167], { role: 'primary', stroke: 3, at: 2.3 });
      },
      ['clock', 'time', 'palindrome'],
    ),
    step(
      'next',
      cap(
        `It is 10:01. The next time that reads the same both ways is ${clockText(NEXT_PALINDROME.time)}, ${NEXT_PALINDROME.minutes} minutes later.`,
        `अभी 10:01 बजे हैं। अगला पैलिंड्रोम समय ${clockText(NEXT_PALINDROME.time)} है, ${NEXT_PALINDROME.minutes} मिनट बाद।`,
      ),
      d => {
        // Minutes after 10:00.
        const start = 1;
        const end = (NEXT_PALINDROME.time[0] - 10) * 60 + NEXT_PALINDROME.time[1];
        const tl = line(d, { min: 0, max: 80, step: 10, y: 130, at: 0, label: v => clockText([10 + Math.floor(v / 60), v % 60]) });
        markValue(d, tl, start, { label: '10:01', at: 0.8, above: 52 });
        jump(d, tl, start, 61, { label: '+60', at: 1.4, dur: 0.9, height: 30 });
        jump(d, tl, 61, end, { label: `+${end - 61}`, at: 2.5, dur: 0.6, height: 18 });
        markValue(d, tl, end, { label: clockText(NEXT_PALINDROME.time), at: 3.2, above: 52, role: 'primary' });
        equation(d, cap(`${NEXT_PALINDROME.minutes} minutes`, `${NEXT_PALINDROME.minutes} मिनट`), 3.6);
      },
      ['clock', 'minute', 'palindrome'],
      ask(
        cap('From 10:01, how many minutes to the next palindrome time?', '10:01 से अगले पैलिंड्रोम समय तक कितने मिनट?'),
        nums(10, 60, 70, 110),
        String(NEXT_PALINDROME.minutes),
        cap('10:01 to 11:01 is 60 minutes; 10 more reach 11:11.', '10:01 से 11:01 तक 60 मिनट; 10 और मिनट में 11:11।'),
      ),
    ),
    step(
      'dates',
      cap(
        "Manish's birthday 20/12/2012 repeats the digits 2, 0, 1, 2. Meghna's birthday 11/02/2011 reads the same both ways.",
        'मनीष का जन्मदिन 20/12/2012 है, इसमें 2, 0, 1, 2 दोहराए जाते हैं। मेघना का जन्मदिन 11/02/2011 दोनों ओर से एक जैसा पढ़ा जाता है।',
      ),
      d => {
        d.text([160, 62], '20/12/2012', { size: 30, at: 0 });
        d.line([62, 72], [126, 72], { role: 'primary', stroke: 3, at: 0.8 });
        d.line([190, 72], [258, 72], { role: 'primary', stroke: 3, at: 1.1 });
        d.text([160, 140], '11/02/2011', { size: 30, at: 1.6 });
        arrow(d, [70, 156], [250, 156], { role: 'primary', stroke: 2.5, at: 2.4, dur: 0.7 });
        arrow(d, [250, 172], [70, 172], { role: 'accent', stroke: 2.5, dash: true, at: 3.2, dur: 0.7 });
        equation(d, both(`11022011 ↔ ${String(reverse(11022011)).padStart(8, '0')}`), 4);
      },
      ['calendar', 'date', 'palindrome'],
    ),
    step(
      'pratibha',
      cap(
        `Pratibha uses 4, 7, 3, 2. The largest number is ${PRATIBHA.largest}, the smallest ${PRATIBHA.smallest}. Their difference is ${PRATIBHA.largest - PRATIBHA.smallest}, their sum ${PRATIBHA.largest + PRATIBHA.smallest}.`,
        `प्रतिभा 4, 7, 3, 2 लेती है। सबसे बड़ी संख्या ${PRATIBHA.largest}, सबसे छोटी ${PRATIBHA.smallest}। अंतर ${PRATIBHA.largest - PRATIBHA.smallest} और योगफल ${PRATIBHA.largest + PRATIBHA.smallest} है।`,
      ),
      d => {
        [4, 7, 3, 2].forEach((dg, i) => tile(d, 104 + i * 30, 24, String(dg), i * 0.1));
        column(d, 120, 100, String(PRATIBHA.largest), String(PRATIBHA.smallest), String(PRATIBHA.largest - PRATIBHA.smallest), '−', 0.8, { size: 20 });
        column(d, 250, 100, String(PRATIBHA.largest), String(PRATIBHA.smallest), String(PRATIBHA.largest + PRATIBHA.smallest), '+', 2.4, { size: 20 });
      },
      ['greatest', 'smallest'],
    ),
    step(
      'five-digit',
      cap(
        `The largest 5-digit palindrome is 99,999 and the smallest is 10,001. Their sum is ${g(99999 + 10001)} and their difference ${g(99999 - 10001)}.`,
        `5 अंकों का सबसे बड़ा पैलिंड्रोम 99,999 और सबसे छोटा 10,001 है। योगफल ${g(99999 + 10001)} और अंतर ${g(99999 - 10001)} है।`,
      ),
      d => {
        const { largest: L, smallest: S } = FIVE_DIGIT_PALINDROMES;
        column(d, 130, 60, g(L), g(S), g(L + S), '+', 0, { size: 20 });
        column(d, 270, 60, g(L), g(S), g(L - S), '−', 1.8, { size: 20 });
      },
      ['palindrome', 'sum'],
      ask(
        cap('99,999 − 10,001 = ?', '99,999 − 10,001 = ?'),
        nums('89,998', '89,999', '90,000', '1,10,000'),
        g(FIVE_DIGIT_PALINDROMES.largest - FIVE_DIGIT_PALINDROMES.smallest),
        cap('99,999 − 10,000 = 89,999, then 1 less: 89,998.', '99,999 − 10,000 = 89,999, फिर 1 कम: 89,998'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.8 Mental math
// ---------------------------------------------------------------------------------------------

export const MIDDLE = [25000, 400, 13000, 1500, 60000];
export const MADE_38800 = [25000, 400, 400, 13000];
export const MADE_3400 = [1500, 1500, 400];
/** Thousands from 1000 to 20,000 that the middle column cannot make. */
export const CANNOT_MAKE = (() => {
  const ok = reachable(MIDDLE.map(v => v / 100), 200);
  return Array.from({ length: 20 }, (_, i) => (i + 1) * 1000).filter(v => !ok.has(v / 100));
})();
export const SUBTRACT_EXAMPLE = { start: 40000, moves: [-800, 300, 300] };

const MB = { x: 125, w: 70, h: 24, y0: 28, gap: 34 };
function middleColumn(d: Draw, at: number): Pt[] {
  return MIDDLE.map((v, i) => {
    const y = MB.y0 + i * MB.gap;
    box(d, MB.x, y, MB.w, MB.h, g(v), { at: at + i * 0.1, size: 15, fill: 'tint' });
    return [MB.x, y + MB.h / 2] as Pt;
  });
}

const mentalMath: Lesson = {
  id: 'ch3-mental-math',
  section: 'mental-math',
  title: cap('Mental math', 'मानसिक गणित'),
  steps: [
    step(
      'make-38800',
      cap(
        'Use the numbers in the middle column, as often as you like. 38,800 = 25,000 + 400 × 2 + 13,000.',
        'मध्य स्तंभ की संख्याओं का जितनी बार चाहें प्रयोग कीजिए। 38,800 = 25,000 + 400 × 2 + 13,000',
      ),
      d => {
        const mids = middleColumn(d, 0);
        box(d, 30, 84, 74, 30, g(MADE_38800.reduce((a, b) => a + b, 0)), { size: 16, hot: true, at: 0.6 });
        // 400 is used twice, so two arrows leave it.
        const from: Array<[number, number, number]> = [[0, 0, 88], [1, -4, 95], [1, 4, 101], [2, 0, 108]];
        from.forEach(([i, dy, ty], k) => {
          const p = mids[i] ?? [0, 0];
          arrow(d, [p[0], p[1] + dy], [104, ty], { role: 'primary', stroke: 2, at: 1.2 + k * 0.5 });
        });
        equation(d, both(`25,000 + 400 × 2 + 13,000 = ${g(MADE_38800.reduce((a, b) => a + b, 0))}`), 3);
      },
      ['add', 'sum', 'column'],
    ),
    step(
      'make-3400',
      cap(
        '3400 = 1500 + 1500 + 400. Small numbers can be made from the middle column too.',
        '3400 = 1500 + 1500 + 400। मध्य स्तंभ से छोटी संख्याएँ भी बनाई जा सकती हैं।',
      ),
      d => {
        const mids = middleColumn(d, 0).map(([, y]) => [MB.x + MB.w, y] as Pt);
        box(d, 216, 84, 74, 30, g(MADE_3400.reduce((a, b) => a + b, 0)), { size: 16, hot: true, at: 0.6 });
        // 1500 is used twice, so two arrows leave it.
        const from: Array<[number, number, number]> = [[3, -4, 104], [3, 4, 110], [1, 0, 92]];
        from.forEach(([i, dy, ty], k) => {
          const p = mids[i] ?? [0, 0];
          arrow(d, [p[0], p[1] + dy], [216, ty], { role: 'primary', stroke: 2, at: 1.2 + k * 0.5 });
        });
        equation(d, both(`1500 + 1500 + 400 = ${MADE_3400.reduce((a, b) => a + b, 0)}`), 2.6);
      },
      ['add', 'sum'],
    ),
    step(
      'not-1000',
      cap(
        'Can we make 1000? 400 + 400 = 800 is too small, 400 × 3 = 1200 too big, and 1500 is too big. Every other thousand can be made.',
        'क्या 1000 बना सकते हैं? 400 + 400 = 800 छोटा है, 400 × 3 = 1200 बड़ा है, 1500 भी बड़ा है। बाकी सभी हजार बन सकते हैं।',
      ),
      d => {
        const tl = line(d, { min: 0, max: 10000, step: 1000, y: 110, at: 0, label: v => (v === 0 ? '0' : nl(v)) });
        for (let v = 1000; v <= 10000; v += 1000) {
          const [x, y] = tl.at(v);
          const at = 1 + (v / 1000) * 0.25;
          if (CANNOT_MAKE.includes(v)) {
            d.line([x - 8, y - 34], [x + 8, y - 18], { role: 'accent', stroke: 3.5, at, dur: 0.2 });
            d.line([x + 8, y - 34], [x - 8, y - 18], { role: 'accent', stroke: 3.5, at, dur: 0.2 });
          } else {
            d.circle([x, y - 26], 6, { role: 'primary', fill: 'primary', fillOpacity: 1, at, dur: 0.2 });
          }
        }
        equation(d, cap('1000 cannot be made', '1000 नहीं बन सकता'), 4);
      },
      ['add', 'number line'],
      ask(
        cap('Which one can the middle column NOT make?', 'मध्य स्तंभ से कौन-सी संख्या नहीं बन सकती?'),
        nums('1000', '2000', '3000', '14,000'),
        nl(CANNOT_MAKE[0] ?? 0),
        cap('Nothing from 400, 1500, 13,000... adds up to exactly 1000.', '400, 1500, 13,000... से ठीक 1000 नहीं बनता।'),
      ),
    ),
    step(
      'add-subtract',
      cap(
        'Now we may also subtract. 39,800 = 40,000 − 800 + 300 + 300. Follow the jumps on the number line.',
        'अब घटा भी सकते हैं। 39,800 = 40,000 − 800 + 300 + 300। संख्या रेखा पर छलाँगें देखिए।',
      ),
      d => {
        const stops = [SUBTRACT_EXAMPLE.start];
        SUBTRACT_EXAMPLE.moves.forEach(m => stops.push((stops[stops.length - 1] ?? 0) + m));
        const tl = line(d, { min: 39100, max: 40100, step: 100, y: 150, at: 0, label: v => (stops.includes(v) ? g(v) : null) });
        let v = SUBTRACT_EXAMPLE.start;
        markValue(d, tl, v, { at: 0.8 });
        SUBTRACT_EXAMPLE.moves.forEach((m, i) => {
          const to = v + m;
          arcAbove(d, tl, v, to, m < 0 ? 84 : 26 + i * 12, m < 0 ? `−${Math.abs(m)}` : `+${m}`, 1.2 + i * 1.1, m < 0 ? 'accent' : 'primary');
          v = to;
        });
        markValue(d, tl, v, { at: 4.6, role: 'primary' });
        equation(d, both(`40,000 − 800 + 300 + 300 = ${g(v)}`), 4.8);
      },
      ['add', 'subtract', 'number line'],
    ),
  ],
};

export const OPERATIONS = { add: [12350, 24545], sub: [48952, 24547] };
export const DIGITS_FACTS = {
  smallestFive: 10000 + 10000,
  largestFive: 99999 + 99999,
  largestFourPlusTwo: 9999 + 99,
};

const digitsOps: Lesson = {
  id: 'ch3-digits-operations',
  section: 'mental-math',
  title: cap('Digits and operations', 'अंक और संक्रियाएँ'),
  steps: [
    step(
      'five-and-five',
      cap(
        'Two 5-digit numbers can add up to a 5-digit number: 12,350 + 24,545 = 36,895. A difference can be 5-digit too.',
        '5 अंकों की दो संख्याओं का योगफल 5 अंकों की संख्या हो सकता है: 12,350 + 24,545 = 36,895। अंतर भी 5 अंकों का हो सकता है।',
      ),
      d => {
        const [a = 0, b = 0] = OPERATIONS.add;
        const [c = 0, e = 0] = OPERATIONS.sub;
        column(d, 130, 70, g(a), g(b), g(a + b), '+', 0, { size: 20 });
        column(d, 275, 70, g(c), g(e), g(c - e), '−', 1.8, { size: 20 });
      },
      ['addition', 'subtraction', 'digit'],
    ),
    step(
      'sometimes',
      cap(
        '5-digit + 5-digit gives a 5-digit number only sometimes. 10,000 + 10,000 has 5 digits, but 99,999 + 99,999 has 6.',
        '5 अंकों की संख्या + 5 अंकों की संख्या कभी-कभी ही 5 अंकों की होती है। 10,000 + 10,000 में 5 अंक, पर 99,999 + 99,999 में 6 अंक।',
      ),
      d => {
        column(d, 130, 70, '10,000', '10,000', g(DIGITS_FACTS.smallestFive), '+', 0, { size: 20 });
        column(d, 285, 70, '99,999', '99,999', g(DIGITS_FACTS.largestFive), '+', 1.8, { size: 20 });
        d.text([92, 190], cap(`${digitCount(DIGITS_FACTS.smallestFive)} digits`, `${digitCount(DIGITS_FACTS.smallestFive)} अंक`), { size: 15, role: 'accent', at: 1.4 });
        d.text([240, 190], cap(`${digitCount(DIGITS_FACTS.largestFive)} digits`, `${digitCount(DIGITS_FACTS.largestFive)} अंक`), { size: 15, role: 'accent', at: 3.2 });
      },
      ['addition', 'digit'],
    ),
    step(
      'never',
      cap(
        '4-digit + 2-digit: even the biggest, 9999 + 99, is only 10,098. It can never have 6 digits.',
        '4 अंकों की संख्या + 2 अंकों की संख्या: सबसे बड़ा योगफल 9999 + 99 = 10,098 है। इसमें कभी 6 अंक नहीं हो सकते।',
      ),
      d => {
        column(d, 200, 70, '9999', '99', g(DIGITS_FACTS.largestFourPlusTwo), '+', 0, { size: 24 });
        d.text([160, 190], cap(`at most ${digitCount(DIGITS_FACTS.largestFourPlusTwo)} digits`, `अधिक से अधिक ${digitCount(DIGITS_FACTS.largestFourPlusTwo)} अंक`), { size: 16, role: 'accent', at: 1.8 });
      },
      ['addition', 'digit'],
      ask(
        cap('4-digit + 2-digit gives a 6-digit number:', '4 अंकों की संख्या + 2 अंकों की संख्या = 6 अंकों की संख्या:'),
        [cap('Always', 'हमेशा'), cap('Sometimes', 'कभी-कभी'), cap('Never', 'कभी नहीं')],
        digitCount(DIGITS_FACTS.largestFourPlusTwo) >= 6 ? 'Sometimes' : 'Never',
        cap('The biggest possible sum, 10,098, has only 5 digits.', 'सबसे बड़ा योगफल 10,098 है, उसमें केवल 5 अंक हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.9 Playing with number patterns
// ---------------------------------------------------------------------------------------------

/** Pattern a: rows of 40s (4 each) and 50s (5 each). */
export const PATTERN_A = [[40, 40, 40, 40], [50, 50, 50, 50, 50], [40, 40, 40, 40], [50, 50, 50, 50, 50], [40, 40, 40, 40]];
/** Pattern c: 8 columns; 4 rows of 32, then 4 rows of 64 in columns 1-3 and 8. */
export const PATTERN_C: Array<Array<number | null>> = [
  ...Array.from({ length: 4 }, () => Array<number | null>(8).fill(32)),
  ...Array.from({ length: 4 }, () => [64, 64, 64, null, null, null, null, 64]),
];
export const patternTotal = (p: ReadonlyArray<ReadonlyArray<number | null>>): number => p.flat().reduce<number>((s, v) => s + (v ?? 0), 0);

const patternSums: Lesson = {
  id: 'ch3-pattern-sums',
  section: 'number-patterns',
  title: cap('Quick sums of patterns', 'पैटर्न का शीघ्र योगफल'),
  steps: [
    step(
      'rows',
      cap(
        'Do not add one by one. Each row of 40s makes 160 and each row of 50s makes 250. Three 160s and two 250s make 980.',
        'एक-एक करके मत जोड़िए। 40 की हर पंक्ति 160 और 50 की हर पंक्ति 250 बनाती है। तीन 160 और दो 250 मिलकर 980 बनाते हैं।',
      ),
      d => {
        PATTERN_A.forEach((row, r) => {
          const y = 26 + r * 34;
          const off = row.length === 4 ? 22 : 0;
          row.forEach((v, c) => box(d, 30 + off + c * 44, y, 36, 24, String(v), { size: 15, at: r * 0.3, fill: v === 40 ? 'tint' : undefined }));
          d.text([292, y + 18], `= ${row.reduce((a, b) => a + b, 0)}`, { size: 15, role: 'primary', anchor: 'end', at: 1.8 + r * 0.3 });
        });
        equation(d, both(`3 × 160 + 2 × 250 = ${patternTotal(PATTERN_A)}`), 3.6);
      },
      ['pattern', 'sum'],
    ),
    step(
      'count-cells',
      cap(
        'Count the cells first: 32 cells hold 32 and 16 cells hold 64. 32 × 32 = 1024 and 16 × 64 = 1024.',
        'पहले कोष्ठ गिनिए: 32 कोष्ठों में 32 और 16 कोष्ठों में 64 है। 32 × 32 = 1024 और 16 × 64 = 1024।',
      ),
      d => {
        PATTERN_C.forEach((row, r) =>
          row.forEach((v, c) => {
            if (v !== null) {
              box(d, 40 + c * 30, 22 + r * 20, 30, 20, String(v), { size: 14, at: r * 0.15, fill: v === 64 ? 'tint' : undefined, stroke: 1 });
            }
          }),
        );
        const n32 = PATTERN_C.flat().filter(v => v === 32).length;
        const n64 = PATTERN_C.flat().filter(v => v === 64).length;
        equation(d, both(`${n32} × 32 + ${n64} × 64 = ${n32 * 32} + ${n64 * 64}`), 2);
      },
      ['pattern', 'multiply', 'cell'],
    ),
    step(
      'total',
      cap(
        `So the whole pattern adds up to 1024 + 1024 = ${patternTotal(PATTERN_C)}. Two 32s also make one 64: 32 × 64 = ${32 * 64}.`,
        `इसलिए पूरे पैटर्न का योगफल 1024 + 1024 = ${patternTotal(PATTERN_C)} है। दो 32 मिलकर एक 64 भी बनाते हैं: 32 × 64 = ${32 * 64}।`,
      ),
      d => {
        PATTERN_C.forEach((row, r) =>
          row.forEach((v, c) => {
            if (v !== null) {
              box(d, 40 + c * 30, 22 + r * 20, 30, 20, String(v), { size: 14, at: 0, fill: v === 64 ? 'tint' : undefined, stroke: 1 });
            }
          }),
        );
        // Pair neighbouring 32s: each pair is one 64.
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 8; c += 2) {
            d.line([44 + c * 30, 39 + r * 20], [96 + c * 30, 39 + r * 20], { role: 'primary', stroke: 2.5, at: 0.6 + (r * 4 + c / 2) * 0.12 });
          }
        }
        equation(d, both(`32 × 64 = ${patternTotal(PATTERN_C)}`), 2.8);
      },
      ['pattern', 'sum', 'multiplication'],
      ask(
        cap('What do all the numbers in this pattern add up to?', 'इस पैटर्न की सभी संख्याओं का योगफल क्या है?'),
        nums(1024, 2048, 3072, 96),
        g(patternTotal(PATTERN_C)),
        cap('1024 from the 32s and 1024 from the 64s.', '32 वाले कोष्ठों से 1024 और 64 वाले कोष्ठों से 1024।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.10 Collatz conjecture
// ---------------------------------------------------------------------------------------------

export const COLLATZ_STARTS = [12, 17, 21, 22];

function collatzBars(d: Draw, start: number, at: number): void {
  const seq = collatz(start);
  const max = Math.max(...seq);
  const n = seq.length;
  const slot = 264 / n;
  const bw = slot * 0.7;
  const base = 186;
  const top = 46;
  seq.forEach((v, i) => {
    const x = 28 + i * slot + (slot - bw) / 2;
    const h = Math.max(3, ((base - top) * v) / max);
    const odd = v % 2 === 1;
    d.rect([x, base], [x + bw, base - h], { role: odd ? 'accent' : 'primary', stroke: odd ? 2.5 : 1.5, dash: odd, fill: odd ? 'glow' : 'primary', fillOpacity: 0.35, at: at + i * 0.3, dur: 0.25 });
    d.text([x + bw / 2, base - h - 6], String(v), { size: 14, at: at + i * 0.3 + 0.1, dur: 0.2 });
  });
  d.line([24, base], [296, base], { stroke: 2, at, dur: 0.3 });
}

const collatzLesson: Lesson = {
  id: 'ch3-collatz',
  section: 'collatz',
  title: cap('The Collatz conjecture', 'कोलाट्ज़ अनुमान'),
  steps: [
    step(
      'rule',
      cap(
        'The rule: if a number is even, halve it. If it is odd, multiply it by 3 and add 1. Then repeat.',
        'नियम: यदि संख्या सम है तो उसका आधा कीजिए। यदि विषम है तो 3 से गुणा करके 1 जोड़िए। फिर दोहराइए।',
      ),
      d => {
        box(d, 34, 50, 70, 40, '12', { size: 22, at: 0 });
        d.text([69, 112], cap('even', 'सम'), { size: 15, role: 'primary', at: 0.3 });
        arrow(d, [112, 70], [208, 70], { role: 'primary', stroke: 3, at: 0.8 });
        d.text([160, 60], '÷ 2', { size: 18, role: 'primary', at: 1 });
        box(d, 216, 50, 70, 40, String(collatzNext(12)), { size: 22, at: 1.4 });
        box(d, 34, 130, 70, 40, '3', { size: 22, at: 2, dash: true, role: 'accent' });
        d.text([69, 192], cap('odd', 'विषम'), { size: 15, role: 'accent', at: 2.3 });
        arrow(d, [112, 150], [208, 150], { role: 'accent', stroke: 3, dash: true, at: 2.8 });
        d.text([160, 140], '× 3 + 1', { size: 18, role: 'accent', at: 3 });
        box(d, 216, 130, 70, 40, String(collatzNext(3)), { size: 22, at: 3.4 });
      },
      ['rule', 'even number', 'odd number'],
    ),
    step(
      'from-12',
      cap(
        `Start at 12 and follow the rule: ${collatz(12).join(', ')}. It reaches 1. Dashed bars are odd numbers.`,
        `12 से शुरू करके नियम अपनाइए: ${collatz(12).join(', ')}। यह 1 पर पहुँचता है। धारीदार स्तंभ विषम संख्याएँ हैं।`,
      ),
      d => collatzBars(d, 12, 0),
      ['pattern', 'half', 'odd number'],
    ),
    step(
      'from-17',
      cap(
        'Start at 17: it climbs up to 52, then falls back down to 1.',
        '17 से शुरू कीजिए: यह 52 तक ऊपर जाता है, फिर नीचे 1 तक आता है।',
      ),
      d => collatzBars(d, 17, 0),
      ['pattern', 'odd number', 'even number'],
      ask(
        cap('13 is odd. What comes after 13?', '13 विषम है। 13 के बाद क्या आता है?'),
        nums(14, 26, 39, 40),
        String(collatzNext(13)),
        cap('3 × 13 + 1 = 40.', '3 × 13 + 1 = 40'),
      ),
    ),
    step(
      'unsolved',
      cap(
        'In 1937 Lothar Collatz guessed that every start number reaches 1. Nobody has proved it yet: it is an unsolved problem.',
        'सन् 1937 में लोथर कोलाट्ज़ ने अनुमान लगाया कि हर संख्या से शुरू करके हम 1 पर पहुँचेंगे। यह आज भी एक अनसुलझी समस्या है।',
      ),
      d => {
        COLLATZ_STARTS.forEach((s, i) => {
          const y = 40 + i * 34;
          const seq = collatz(s);
          d.at(i * 0.6);
          d.text([70, y], String(s), { size: 20, anchor: 'end' });
          arrow(d, [80, y - 6], [190, y - 6], { role: 'primary', stroke: 2, dash: true });
          d.text([205, y], '1', { size: 20, role: 'primary' });
          d.text([230, y], cap(`${seq.length - 1} steps`, `${seq.length - 1} चरण`), { size: 14, anchor: 'start', role: 'accent' });
        });
        d.text([160, 186], cap('every number → 1 ?', 'हर संख्या → 1 ?'), { size: 18, role: 'accent', at: 3 });
      },
      ['number', 'step'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.11 Simple estimation
// ---------------------------------------------------------------------------------------------

export const SECTIONS_6 = [32, 29, 35];

const estimation: Lesson = {
  id: 'ch3-estimation',
  section: 'estimation',
  title: cap('Simple estimation', 'सरल आकलन'),
  steps: [
    step(
      'sections',
      cap(
        "Paromita's class has 32 children. The other two sections have 29 and 35. That is about 100 children in class 6.",
        'परोमिता की कक्षा में 32 बच्चे हैं। दो अन्य सेक्शन में 29 और 35 बच्चे हैं। यानी कक्षा 6 में लगभग 100 बच्चे।',
      ),
      d => {
        SECTIONS_6.forEach((n, k) => {
          const x0 = 30 + k * 90;
          d.rect([x0, 30], [x0 + 80, 150], { stroke: 2, fill: 'tint', fillOpacity: 0.5, at: k * 0.5 });
          for (let i = 0; i < n; i++) {
            const c = i % 6;
            const r = Math.floor(i / 6);
            d.circle([x0 + 10 + c * 12, 42 + r * 16], 4, { role: 'primary', fill: 'primary', fillOpacity: 1, at: k * 0.5 + 0.3, dur: 0.2 });
          }
          d.text([x0 + 40, 172], String(n), { size: 18, at: k * 0.5 + 0.6 });
        });
        const sum = SECTIONS_6.reduce((a, b) => a + b, 0);
        equation(d, cap(`${SECTIONS_6.join(' + ')} = ${sum}, about 100`, `${SECTIONS_6.join(' + ')} = ${sum}, लगभग 100`), 2.4);
      },
      ['estimation', 'class', 'approximate'],
    ),
    step(
      'school',
      cap(
        'The school has classes 6 to 10. If each class has about 100 children, the school has about 5 × 100 = 500 students.',
        'विद्यालय में कक्षा 6 से 10 तक हैं। यदि हर कक्षा में लगभग 100 बच्चे हैं, तो विद्यालय में लगभग 5 × 100 = 500 विद्यार्थी हैं।',
      ),
      d => {
        [6, 7, 8, 9, 10].forEach((c, i) => {
          const x = 30 + i * 53;
          box(d, x, 50, 46, 34, String(c), { size: 18, at: i * 0.3, fill: 'tint' });
          d.text([x + 23, 110], both('≈ 100'), { size: 14, role: 'primary', at: i * 0.3 + 0.4 });
        });
        equation(d, cap('5 × 100 = about 500', '5 × 100 = लगभग 500'), 2.4);
      },
      ['estimation', 'school', 'student'],
      ask(
        cap('About how many students are in the school?', 'विद्यालय में लगभग कितने विद्यार्थी हैं?'),
        nums(100, 300, 500, 5000),
        String(5 * 100),
        cap('5 classes with about 100 each: 5 × 100 = 500.', '5 कक्षाएँ, हर एक में लगभग 100: 5 × 100 = 500'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 3.12 Games and winning strategies
// ---------------------------------------------------------------------------------------------

export const GAME_21 = winningNumbers(21, 3);
export const GAME_99 = winningNumbers(99, 3);
export const GAME_22 = winningNumbers(22, 3);
/** A sample game to 21 (the moves each player adds, starting from 0). */
const SAMPLE_21 = [3, 3, 2, 3, 3, 2, 3, 2];

const games: Lesson = {
  id: 'ch3-games',
  section: 'games',
  title: cap('The game of 21', '21 का खेल'),
  steps: [
    step(
      'rules',
      cap(
        'Two players take turns. Each adds 1, 2 or 3 to the last number said. Whoever says 21 first wins.',
        'दो खिलाड़ी बारी-बारी से खेलते हैं। हर बार पिछली संख्या में 1, 2 या 3 जोड़ते हैं। जो पहले 21 पर पहुँचेगा, वह जीतेगा।',
      ),
      d => {
        const tl = line(d, { min: 0, max: 21, step: 1, y: 120, at: 0, label: v => (v % 3 === 0 ? String(v) : null) });
        let v = 0;
        SAMPLE_21.forEach((m, i) => {
          const to = Math.min(21, v + m);
          const a = i % 2 === 0;
          jump(d, tl, v, to, { label: `+${to - v}`, at: 0.8 + i * 0.6, dur: 0.5, role: a ? 'primary' : 'accent', height: a ? 22 : 34 });
          v = to;
        });
        markValue(d, tl, 21, { label: cap('win', 'जीत'), at: 6, role: 'primary', above: 58 });
      },
      ['game', 'add', 'win'],
    ),
    step(
      'winning',
      cap(
        'Count back from 21 in fours: 17, 13, 9, 5, 1. Say 1 first. Whatever the other player adds, add the rest of 4 and land on the next one.',
        '21 से 4-4 पीछे गिनिए: 17, 13, 9, 5, 1। पहले 1 बोलिए। दूसरा खिलाड़ी जो भी जोड़े, आप 4 पूरा कीजिए और अगली संख्या पर पहुँचिए।',
      ),
      d => {
        const tl = line(d, { min: 0, max: 21, step: 1, y: 120, at: 0, label: v => (GAME_21.includes(v) ? String(v) : null), labelRole: () => 'primary' });
        GAME_21.forEach((w, i) => {
          markValue(d, tl, w, { at: 0.8 + i * 0.3, role: 'primary' });
          const next = GAME_21[i + 1];
          if (next !== undefined) {
            jump(d, tl, w, next, { label: '4', at: 2.8 + i * 0.6, dur: 0.5, height: 26 });
          }
        });
      },
      ['game', 'win', 'pattern'],
      ask(
        cap('Which number should the first player say?', 'पहले खिलाड़ी को कौन-सी संख्या बोलनी चाहिए?'),
        nums(1, 2, 3),
        String(GAME_21[0] ?? 0),
        cap('From 1 you can always reach 5, 9, 13, 17 and 21.', '1 से आप हमेशा 5, 9, 13, 17 और 21 पर पहुँच सकते हैं।'),
      ),
    ),
    step(
      'to-99',
      cap(
        'Game 2: first to 99 wins. Count back in fours from 99: 95, 91, ... 7, 3. The first player says 3 and keeps to this pattern.',
        'खेल 2: जो पहले 99 पर पहुँचे वह जीतेगा। 99 से 4-4 पीछे गिनिए: 95, 91, ... 7, 3। पहला खिलाड़ी 3 बोले और इसी पैटर्न पर चले।',
      ),
      d => {
        const tl = line(d, { min: 0, max: 100, step: 4, y: 120, at: 0, label: v => (v === 0 || v === 100 ? String(v) : null) });
        GAME_99.forEach((w, i) => {
          const [x, y] = tl.at(w);
          d.circle([x, y], 4.5, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 0.8 + i * 0.12, dur: 0.15 });
        });
        markValue(d, tl, GAME_99[0] ?? 0, { label: String(GAME_99[0] ?? 0), at: 4, role: 'accent', above: 22 });
        markValue(d, tl, 99, { label: '99', at: 4.4, role: 'accent', above: 22 });
        equation(d, both(`3, 7, 11, 15, … 95, 99`), 4.8);
      },
      ['game', 'win', 'pattern'],
      ask(
        cap('Game to 99: what should the first player say?', '99 वाला खेल: पहले खिलाड़ी को क्या बोलना चाहिए?'),
        nums(1, 3, 4, 9),
        String(GAME_99[0] ?? 0),
        cap('99 − 4 − 4 − ... ends at 3.', '99 से 4-4 घटाते जाने पर 3 बचता है।'),
      ),
    ),
    step(
      'to-22',
      cap(
        `Start at 0 and add 1 to 3 each turn; first to 22 wins. Now the winning numbers are ${GAME_22.join(', ')}: add 2 first.`,
        `0 से शुरू करके हर बार 1 से 3 जोड़िए; जो पहले 22 पर पहुँचे वह जीतेगा। अब जीतने वाली संख्याएँ ${GAME_22.join(', ')} हैं: पहले 2 जोड़िए।`,
      ),
      d => {
        const tl = line(d, { min: 0, max: 22, step: 1, y: 120, at: 0, label: v => (v === 0 || GAME_22.includes(v) ? String(v) : null) });
        jump(d, tl, 0, GAME_22[0] ?? 0, { label: '+2', at: 0.8, role: 'accent', height: 24 });
        GAME_22.forEach((w, i) => {
          markValue(d, tl, w, { at: 1.4 + i * 0.3, role: 'primary' });
          const next = GAME_22[i + 1];
          if (next !== undefined) {
            jump(d, tl, w, next, { label: '4', at: 3.2 + i * 0.5, dur: 0.45, height: 26 });
          }
        });
      },
      ['game', 'win', 'zero'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------

const SECTIONS: Section[] = [
  { id: 'numbers-tell', title: cap('Numbers can tell us things', 'संख्याएँ हमें कुछ बता सकती हैं'), ref: '3.1' },
  { id: 'supercells', title: cap('Supercells', 'महाकोष्ठ'), ref: '3.2' },
  { id: 'number-line', title: cap('Patterns of numbers on the number line', 'संख्या रेखा पर संख्याओं के पैटर्न'), ref: '3.3' },
  { id: 'digits', title: cap('Playing with digits', 'अंकों के साथ खेल'), ref: '3.4' },
  { id: 'palindromes', title: cap('Pretty palindromic patterns', 'आकर्षक विलोमाक्षर पैटर्न'), ref: '3.5' },
  { id: 'kaprekar', title: cap("The magic number of Kaprekar", 'कापरेकर की जादुई संख्या'), ref: '3.6' },
  { id: 'clock-calendar', title: cap('Clock and calendar numbers', 'घड़ी और कैलेंडर की संख्याएँ'), ref: '3.7' },
  { id: 'mental-math', title: cap('Mental math', 'मानसिक गणित'), ref: '3.8' },
  { id: 'number-patterns', title: cap('Playing with number patterns', 'संख्या पैटर्न के साथ खेलना'), ref: '3.9' },
  { id: 'collatz', title: cap('An unsolved mystery: the Collatz conjecture', 'एक अनसुलझा रहस्य: कोलाट्ज़ अनुमान'), ref: '3.10' },
  { id: 'estimation', title: cap('Simple estimation', 'सरल आकलन'), ref: '3.11' },
  { id: 'games', title: cap('Games and winning strategies', 'खेल और जीतने की युक्तियाँ'), ref: '3.12' },
];

/**
 * Class 6 Maths chapter 3: Number Play (Hindi book `fhgp103`). Picture lessons are written here:
 * add sections, then lessons whose `section` is one of their ids (see docs/line-art-lessons.md, section 3.4).
 */
export const CHAPTER_3: Chapter = {
  number: 3,
  subject: 'maths',
  topicId: 'class6.maths.3',
  title: { en: 'Number Play', hi: 'संख्याओं का खेल' },
  sections: SECTIONS,
  lessons: [
    tallerNeighboursLesson,
    supercellsRow,
    supercellsGrid,
    numberLineLesson,
    digitsLesson,
    detective,
    palindromes,
    kaprekar,
    clockCalendar,
    mentalMath,
    digitsOps,
    patternSums,
    collatzLesson,
    estimation,
    games,
  ],
};

/** Exported for the chapter test. */
export const _helpers = { gridNeighbours, isPalindrome, digitSum };

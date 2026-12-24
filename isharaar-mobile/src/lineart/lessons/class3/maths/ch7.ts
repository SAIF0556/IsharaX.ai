/**
 * Picture lessons for Class 3 Maths, chapter 7: Raksha Bandhan (रक्षाबंधन). Book: Maths Mela, cemm107.pdf /
 * chmm107.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c3-maths-ch7-`.
 * Test: __tests__/lineart/class3/maths/chapter7.test.ts.
 *
 * Hindi words are the Hindi book's: बार (times), गुणा, पहाड़ा, समान रूप से बाँटना/वितरित, शेष, पुष्प, धागे, मोती,
 * कदम छोड़कर छलाँग, तीलियाँ (sticks and spokes), मुर्गी-पालन केंद्र, चूजे, गौशाला, लिफाफे, संख्या-पत्रक, अंतिम अंक.
 * Every number is worked out in code (the envelope puzzle is solved by search), and the test pins it to the book.
 */
import type { Draw } from '@/lineart/draw';
import { animal, thing } from '@/lineart/gen/figures';
import { jump, markValue, numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import { askAt, bi, box, ellipse, melaThing, note, plate, same, sweet } from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Small drawing helpers.

/** An arc from a to b (above, or below with `below`) with an arrow head and an optional label. */
function bow(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string | Bi; height?: number; role?: Role; below?: boolean; dur?: number }): void {
  const h = (o.height ?? 22) * (o.below ? -1 : 1);
  const role = o.role ?? 'primary';
  const dur = o.dur ?? 0.3;
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at: o.at, dur });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: o.at + dur - 0.05, dur: 0.1 });
  if (o.label !== undefined) {
    d.text([(a[0] + b[0]) / 2, o.below ? a[1] - h + 16 : a[1] - h - 6], o.label, { size: 13, role, at: o.at + 0.2 });
  }
}

const bead = (d: Draw, c: Pt, at: number) => d.circle(c, 4, { role: 'primary', fill: 'primary', fillOpacity: 0.6, stroke: 1.5, at, dur: 0.15 });
const threads = (d: Draw, c: Pt, at: number) => {
  d.line([c[0] - 10, c[1] - 4], [c[0] + 10, c[1] - 8], { role: 'accent', stroke: 2.5, at, dur: 0.2 });
  d.line([c[0] - 10, c[1] + 6], [c[0] + 10, c[1] + 2], { role: 'accent', stroke: 2.5, at: at + 0.1, dur: 0.2 });
};
const flowerAt = (d: Draw, c: Pt, size: number, at: number) => thing(d, 'flower', { at: c, size, start: at });
const plant = (d: Draw, c: Pt, at: number) => d.circle(c, 3.2, { role: 'accent', fill: 'accent', fillOpacity: 0.8, stroke: 1, at, dur: 0.1 });

/** Four beads in a little square. */
function fourBeads(d: Draw, c: Pt, at: number): void {
  [
    [-6, -6],
    [6, -6],
    [-6, 6],
    [6, 6],
  ].forEach(([dx, dy], i) => bead(d, [c[0] + (dx ?? 0), c[1] + (dy ?? 0)], at + i * 0.05));
}

/** A wheel with `n` spokes. */
function wheel(d: Draw, c: Pt, r: number, at: number, n = 5, o: { dash?: boolean; role?: Role } = {}): void {
  const role = o.role ?? 'ink';
  d.circle(c, r, { role, stroke: 2, at, dur: 0.2, dash: o.dash });
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n - Math.PI / 2;
    d.line(c, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], { role: o.dash ? 'grid' : 'accent', stroke: 1.5, at: at + 0.1, dur: 0.15, dash: o.dash });
  }
}

/** A bicycle centred on c. */
function cycle(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.circle([x - 22, y], 14, { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.circle([x + 22, y], 14, { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.path([[x - 22, y], [x - 4, y - 20], [x + 14, y - 20], [x + 22, y]], { role: 'primary', stroke: 2.5, at: at + 0.1, dur: 0.2 });
  d.path([[x - 4, y - 20], [x, y], [x - 22, y]], { role: 'primary', stroke: 2.5, at: at + 0.1, dur: 0.2 });
  d.line([x - 10, y - 26], [x + 0, y - 26], { role: 'ink', stroke: 3, at: at + 0.2, dur: 0.1 });
  d.line([x + 14, y - 20], [x + 14, y - 30], { role: 'ink', stroke: 2, at: at + 0.2, dur: 0.1 });
  d.line([x + 9, y - 30], [x + 19, y - 30], { role: 'ink', stroke: 2.5, at: at + 0.2, dur: 0.1 });
}

/** Mithu's sticks: `cols` sticks standing, `rows` sticks lying across them, a dot at every crossing. */
function crossSticks(d: Draw, rows: number, cols: number, o: { x0: number; x1: number; y0: number; y1: number; at: number }): Pt[] {
  const xs = Array.from({ length: cols }, (_, i) => o.x0 + 20 + (i * (o.x1 - o.x0 - 40)) / Math.max(1, cols - 1));
  const ys = Array.from({ length: rows }, (_, i) => (rows === 1 ? (o.y0 + o.y1) / 2 : o.y0 + 20 + (i * (o.y1 - o.y0 - 40)) / (rows - 1)));
  xs.forEach((x, i) => d.line([x, o.y0], [x, o.y1], { role: 'ink', stroke: 3, at: o.at + i * 0.08, dur: 0.2 }));
  ys.forEach((y, i) => d.line([o.x0, y], [o.x1, y], { role: 'primary', stroke: 3, at: o.at + 0.6 + i * 0.3, dur: 0.2 }));
  const dots: Pt[] = [];
  ys.forEach((y, r) =>
    xs.forEach((x, c) => {
      dots.push([x, y]);
      d.circle([x, y], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: o.at + 1.2 + r * 0.4 + c * 0.05, dur: 0.1 });
    }),
  );
  return dots;
}

/** A column of "a − b = c" lines, one appearing at a time (repeated subtraction). */
function ladder(d: Draw, start: number, take: number, x: number, y: number, o: { at: number; gap?: number; every?: number; size?: number }): number[] {
  const left = takeAway(start, take);
  const gap = o.gap ?? 28;
  const size = o.size ?? 15;
  d.text([x, y], String(start), { size, anchor: 'start', at: o.at });
  left.forEach((v, i) => d.text([x, y + (i + 1) * gap], `− ${take} = ${v}`, { size, anchor: 'start', role: v === 0 ? 'primary' : 'ink', at: o.at + (i + 1) * (o.every ?? 0.5) }));
  return left;
}

// ---------------------------------------------------------------------------------------------------
// The numbers behind the pictures.

/** What one rakhi needs (p. 83-84). */
export const RAKHI = { flowers: 1, threads: 2, beads: 4 } as const;
export const rakhiNeeds = (n: number) => ({ flowers: n * RAKHI.flowers, threads: n * RAKHI.threads, beads: n * RAKHI.beads });
/** How many rakhis a stock makes: the part that runs out first decides (p. 85: 30 of each make 7). */
export const rakhisFrom = (stock: { flowers: number; threads: number; beads: number }) =>
  Math.min(Math.floor(stock.flowers / RAKHI.flowers), Math.floor(stock.threads / RAKHI.threads), Math.floor(stock.beads / RAKHI.beads));

/** Repeated subtraction: what is left after each take, until nothing is left or too little. */
export function takeAway(start: number, take: number): number[] {
  const out: number[] = [];
  for (let left = start - take; left >= 0; left -= take) {
    out.push(left);
  }
  return out;
}

export const LADDOO_BOX = { rows: 3, perRow: 3 } as const;
export const JALEBIS = { groups: 6, each: 4, family: 9 } as const;
export const FLOWER_BED = { rows: 8, perRow: 6 } as const;

/** Landings when skip jumping by `by` from 0, `n` jumps. */
export const skipLandings = (by: number, n: number) => Array.from({ length: n }, (_, i) => (i + 1) * by);
/** The jump size of a list of landings that go up by the same step (p. 97: 32, 40, 48, 56). */
export const jumpOf = (landings: readonly number[]) => (landings[1] ?? 0) - (landings[0] ?? 0);
/** Equal jump sizes (more than 1, less than the target) that land on `target` from 0. */
export const jumpSizesTo = (target: number) => Array.from({ length: Math.max(0, target - 2) }, (_, i) => i + 2).filter(s => target % s === 0);
/** Numbers up to `max` that only jumps of 1 reach (p. 97). */
export const onlyByOne = (max: number) => Array.from({ length: Math.max(0, max - 1) }, (_, i) => i + 2).filter(n => jumpSizesTo(n).length === 0);

export const MISSED = [32, 40, 48, 56] as const;
export const STICK_ROWS = [1, 3] as const;
/** Last digit of n × 5: 5 when n ends in an odd digit, 0 when it ends in an even one (p. 99). */
export const lastDigitTimes5 = (n: number) => (n * 5) % 10;

export const SPOKES_PER_WHEEL = 5;
export const spokesFor = (wheels: number) => wheels * SPOKES_PER_WHEEL;
export const wheelsFrom = (spokes: number) => Math.floor(spokes / SPOKES_PER_WHEEL);
export const LEGS = { spider: 8, cow: 4, ant: 6 } as const;
export const AUTO_WHEELS = 3;
export const COW_HORNS = 2;

/** Frog jumps of 7 (p. 103). */
export const FROG = { jump: 7, end: 50 } as const;
export const frogForward = () => skipLandings(FROG.jump, Math.floor(FROG.end / FROG.jump));
export const frogBack = () => takeAway(FROG.end, FROG.jump);

export const RABDI = { cups: 5, price: 75, note: 100 } as const;
export const rabdiCost = RABDI.cups * RABDI.price;
export const rabdiNotes = Math.ceil(rabdiCost / RABDI.note);
export const rabdiChange = rabdiNotes * RABDI.note - rabdiCost;
export const SHELLS = { total: 112, perNecklace: 28, friends: 3 } as const;
export const notesFor = (amount: number, value: number) => amount / value;

/** The envelope puzzle (p. 106): cards 1 to 10, two in each envelope, the product written on top. */
export const ENVELOPES = [7, 18, 32, 20, 45] as const;
/** Every way to fill the envelopes, each card used once. The book's puzzle has exactly one. */
export function solveEnvelopes(products: readonly number[], cards: readonly number[] = Array.from({ length: 10 }, (_, i) => i + 1)): Array<Array<[number, number]>> {
  const [first, ...rest] = products;
  if (first === undefined) {
    return [[]];
  }
  const out: Array<Array<[number, number]>> = [];
  cards.forEach((a, i) =>
    cards.slice(i + 1).forEach(b => {
      if (a * b === first) {
        solveEnvelopes(
          rest,
          cards.filter(c => c !== a && c !== b),
        ).forEach(tail => out.push([[a, b], ...tail]));
      }
    }),
  );
  return out;
}

// ---------------------------------------------------------------------------------------------------
// Making rakhis (p. 83-85).

const SLOTS = [40, 100, 160, 220, 280];

const rakhis: Lesson = {
  id: 'c3-maths-ch7-rakhis',
  section: 'festival',
  title: bi('Making rakhis', 'राखियाँ बनाना'),
  steps: [
    step(
      'parts',
      bi('Dhara and Gopal make rakhis for the festival. Each rakhi needs 1 flower, 2 threads and 4 beads.', 'धारा और गोपाल त्योहार के लिए राखियाँ बनाते हैं। हर राखी में 1 पुष्प, 2 धागे और 4 मोती लगते हैं।'),
      d => {
        melaThing(d, 'rakhi', [90, 110], 60, { start: 0.2 });
        flowerAt(d, [190, 50], 12, 0.8);
        d.text([214, 55], bi('1 flower', '1 पुष्प'), { size: 15, anchor: 'start', at: 0.8 });
        threads(d, [190, 104], 1.2);
        d.text([214, 109], bi('2 threads', '2 धागे'), { size: 15, anchor: 'start', at: 1.2 });
        fourBeads(d, [190, 160], 1.6);
        d.text([214, 165], bi('4 beads', '4 मोती'), { size: 15, anchor: 'start', at: 1.6 });
      },
      ['raksha bandhan', 'thread', 'flower'],
    ),
    step(
      'flowers',
      bi('5 rakhis need 1 flower each: 1 + 1 + 1 + 1 + 1 = 5. We say 5 times 1 is 5, and write 5 × 1 = 5.', '5 राखियों में हर एक में 1 पुष्प: 1 + 1 + 1 + 1 + 1 = 5। इसे 5 बार 1 कहते हैं और 5 × 1 = 5 लिखते हैं।'),
      d => {
        SLOTS.forEach((x, i) => {
          melaThing(d, 'rakhi', [x, 50], 24, { start: 0.2 + i * 0.1 });
          flowerAt(d, [x, 104], 11, 0.8 + i * 0.25);
          d.text([x, 138], '1', { size: 15, role: 'accent', at: 0.9 + i * 0.25 });
        });
        d.text([160, 178], '1 + 1 + 1 + 1 + 1 = 5', { size: 17, at: 2.2 });
        equation(d, same('5 × 1 = 5'), 2.8);
      },
      ['flower', 'multiply'],
    ),
    step(
      'threads',
      bi('Each rakhi uses 2 threads. For 5 rakhis: 2 + 2 + 2 + 2 + 2 = 10. That is 5 times 2: 5 × 2 = 10.', 'हर राखी में 2 धागे। 5 राखियों के लिए: 2 + 2 + 2 + 2 + 2 = 10। यानी 5 बार 2: 5 × 2 = 10।'),
      d => {
        SLOTS.forEach((x, i) => {
          melaThing(d, 'rakhi', [x, 50], 24, { start: 0.2 + i * 0.1 });
          threads(d, [x, 104], 0.8 + i * 0.25);
          d.text([x, 138], '2', { size: 15, role: 'accent', at: 0.9 + i * 0.25 });
        });
        d.text([160, 178], '2 + 2 + 2 + 2 + 2 = 10', { size: 17, at: 2.2 });
        equation(d, same('5 × 2 = 10'), 2.8);
      },
      ['thread', 'multiply'],
    ),
    step(
      'beads',
      bi('Each rakhi uses 4 beads. For 5 rakhis: 4 + 4 + 4 + 4 + 4 = 20. 5 times 4 is 20: 5 × 4 = 20.', 'हर राखी में 4 मोती। 5 राखियों के लिए: 4 + 4 + 4 + 4 + 4 = 20। 5 बार 4 = 20: 5 × 4 = 20।'),
      d => {
        SLOTS.forEach((x, i) => {
          melaThing(d, 'rakhi', [x, 50], 24, { start: 0.2 + i * 0.1 });
          fourBeads(d, [x, 104], 0.8 + i * 0.25);
          d.text([x, 138], '4', { size: 15, role: 'accent', at: 0.9 + i * 0.25 });
        });
        d.text([160, 178], '4 + 4 + 4 + 4 + 4 = 20', { size: 17, at: 2.2 });
        equation(d, same('5 × 4 = 20'), 2.8);
      },
      ['multiply', 'add'],
    ),
    step(
      'ten',
      bi('For 10 rakhis: 10 × 1 = 10 flowers, 10 × 2 = 20 threads and 10 × 4 = 40 beads.', '10 राखियों के लिए: 10 × 1 = 10 पुष्प, 10 × 2 = 20 धागे और 10 × 4 = 40 मोती।'),
      d => {
        d.text([160, 28], bi('10 rakhis', '10 राखियाँ'), { size: 16, role: 'primary', at: 0.2 });
        const need = rakhiNeeds(10);
        flowerAt(d, [80, 70], 12, 0.5);
        d.text([110, 76], `10 × ${RAKHI.flowers} = ${need.flowers}`, { size: 18, anchor: 'start', at: 0.7 });
        threads(d, [80, 122], 1.1);
        d.text([110, 128], `10 × ${RAKHI.threads} = ${need.threads}`, { size: 18, anchor: 'start', at: 1.3 });
        fourBeads(d, [80, 174], 1.7);
        d.text([110, 180], `10 × ${RAKHI.beads} = ${need.beads}`, { size: 18, anchor: 'start', at: 1.9 });
      },
      ['multiply'],
    ),
    step(
      'thirty',
      bi('There are 30 flowers, 30 threads and 30 beads. The beads run out first: 7 rakhis use 28 beads, and 2 are left.', '30 पुष्प, 30 धागे और 30 मोती हैं। मोती पहले खत्म होते हैं: 7 राखियों में 28 मोती लगते हैं, 2 बचते हैं।'),
      d => {
        const made = rakhisFrom({ flowers: 30, threads: 30, beads: 30 });
        for (let g = 0; g < made; g++) {
          const c: Pt = [30 + g * 37, 70];
          fourBeads(d, c, 0.2 + g * 0.2);
          d.circle(c, 15, { role: 'grid', stroke: 1.5, dash: true, at: 0.3 + g * 0.2, dur: 0.2 });
          d.text([c[0], 106], String(g + 1), { size: 13, role: 'primary', at: 0.4 + g * 0.2 });
        }
        bead(d, [286, 64], 1.8);
        bead(d, [298, 76], 1.8);
        d.text([292, 106], bi('left', 'शेष'), { size: 13, role: 'accent', at: 1.9 });
        d.text([160, 150], `${made} × 4 = ${made * 4}`, { size: 18, at: 2.2 });
        d.text([160, 182], bi('30 − 28 = 2 beads left', '30 − 28 = 2 मोती शेष'), { size: 15, role: 'accent', at: 2.6 });
      },
      ['left', 'multiply'],
      askAt(bi('How many rakhis can they make with 30 of each?', 'हर चीज़ 30 हो तो कितनी राखियाँ बनेंगी?'), same(7), [same(15), same(30), same(8)], 0, bi('7 × 4 = 28 beads; 2 beads cannot make another rakhi.', '7 × 4 = 28 मोती; 2 मोतियों से और राखी नहीं बनती।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A box of laddoos (p. 86).

function laddooBox(d: Draw, x: number, y: number, cell: number, at: number): void {
  const w = cell * LADDOO_BOX.perRow + 16;
  d.rect([x, y], [x + w, y + cell * LADDOO_BOX.rows + 16], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.3, at, dur: 0.3 });
  for (let r = 0; r < LADDOO_BOX.rows; r++) {
    for (let c = 0; c < LADDOO_BOX.perRow; c++) {
      sweet(d, 'laddoo', [x + 8 + cell / 2 + c * cell, y + 8 + cell / 2 + r * cell], cell * 0.38, { at: at + 0.3 + r * 0.3 + c * 0.05 });
    }
  }
}

const laddoos: Lesson = {
  id: 'c3-maths-ch7-laddoo-box',
  section: 'festival',
  title: bi('A box of laddoos', 'लड्डुओं का डिब्बा'),
  steps: [
    step(
      'box',
      bi('The shopkeeper puts laddoos in a box: 3 rows of 3. 3 + 3 + 3 = 9, or 3 times 3 is 9: 3 × 3 = 9.', 'दुकानदार लड्डू डिब्बे में रखता है: 3-3 की 3 पंक्तियाँ। 3 + 3 + 3 = 9, यानी 3 बार 3 = 9: 3 × 3 = 9।'),
      d => {
        laddooBox(d, 106, 30, 32, 0.2);
        [0, 1, 2].forEach(r => d.text([240, 60 + r * 32], '3', { size: 16, role: 'accent', anchor: 'start', at: 0.6 + r * 0.3 }));
        d.text([160, 168], '3 + 3 + 3 = 9', { size: 17, at: 1.6 });
        equation(d, same('3 × 3 = 9'), 2.2);
      },
      ['sweet', 'box', 'shopkeeper'],
    ),
    step(
      'two-boxes',
      bi('Two boxes: 9 + 9 = 18, so 2 × 9 = 18. Count by rows: 6 rows of 3, so 6 × 3 = 18 too.', 'दो डिब्बे: 9 + 9 = 18, तो 2 × 9 = 18। पंक्तियों से गिनो: 3-3 की 6 पंक्तियाँ, तो 6 × 3 = 18।'),
      d => {
        laddooBox(d, 36, 30, 30, 0.2);
        laddooBox(d, 180, 30, 30, 0.6);
        d.text([89, 158], '9', { size: 16, role: 'accent', at: 1.4 });
        d.text([233, 158], '9', { size: 16, role: 'accent', at: 1.4 });
        d.text([160, 186], '9 + 9 = 18', { size: 17, at: 1.8 });
        d.text([90, 222], '2 × 9 = 18', { size: 18, at: 2.4 });
        d.text([230, 222], '6 × 3 = 18', { size: 18, at: 2.8 });
      },
      ['sweet', 'box'],
      askAt(bi('How many rows of 3 are in the two boxes?', 'दोनों डिब्बों में 3-3 की कितनी पंक्तियाँ हैं?'), same(6), [same(3), same(9)], 2, bi('Each box has 3 rows: 3 + 3 = 6 rows.', 'हर डिब्बे में 3 पंक्तियाँ: 3 + 3 = 6।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sharing equally (p. 87-91).

const PLATE_XS = Array.from({ length: 9 }, (_, i) => 40 + i * 30);

const sharing: Lesson = {
  id: 'c3-maths-ch7-sharing',
  section: 'festival',
  title: bi('Sharing equally', 'समान रूप से बाँटना'),
  steps: [
    step(
      'deal-one',
      bi('18 laddoos for 9 people. Put one laddoo on each plate. 9 laddoos are left.', '9 लोगों के लिए 18 लड्डू। हर थाली में एक लड्डू रखो। 9 लड्डू शेष हैं।'),
      d => {
        PLATE_XS.forEach((x, i) => {
          plate(d, [x, 150], 13, { at: 0.2 });
          sweet(d, 'laddoo', [x, 62], 6, { at: 0.3 + i * 0.03 });
          sweet(d, 'laddoo', [x, 40], 6, { at: 0.3 + i * 0.03, move: { at: 1 + i * 0.15, dur: 0.4, translate: [0, 104] } });
        });
        d.text([160, 196], bi('left: 9', 'शेष: 9'), { size: 16, role: 'accent', at: 2.6 });
      },
      ['share', 'equal'],
    ),
    step(
      'deal-two',
      bi('Put one more on each plate. Now 0 are left. Each person gets 2. We write 18 ÷ 9 = 2.', 'हर थाली में एक और रखो। अब 0 शेष। हर एक को 2 मिले। इसे 18 ÷ 9 = 2 लिखते हैं।'),
      d => {
        PLATE_XS.forEach((x, i) => {
          plate(d, [x, 150], 13, { at: 0.2 });
          sweet(d, 'laddoo', [x - 6, 144], 5, { at: 0.3 });
          sweet(d, 'laddoo', [x, 62], 5, { at: 0.3, move: { at: 0.8 + i * 0.15, dur: 0.4, translate: [6, 82] } });
        });
        d.text([160, 192], bi('left: 0', 'शेष: 0'), { size: 16, role: 'primary', at: 2.4 });
        equation(d, same('18 ÷ 9 = 2'), 2.8);
      },
      ['share', 'divide'],
      askAt(bi('18 laddoos are shared equally by 9 people. How many does each get?', '18 लड्डू 9 लोगों में समान बाँटे। हर एक को कितने मिले?'), same(2), [same(9), same(3)], 0, bi('9 plates with 2 each make 18.', '9 थालियों में 2-2 यानी 18।')),
    ),
    step(
      'kaju',
      bi('20 kaju katlis go on 5 plates. Each round takes away 5: 15, 10, 5, 0. After 4 rounds, each plate has 4.', '20 काजू कतलियाँ 5 थालियों में। हर बार 5 कम होती हैं: 15, 10, 5, 0। 4 बार के बाद हर थाली में 4।'),
      d => {
        const left = takeAway(20, 5);
        for (let p = 0; p < 5; p++) {
          const x = 30 + p * 40;
          plate(d, [x, 130], 17, { at: 0.2 });
          left.forEach((_, r) => sweet(d, 'kaju', [x + (r % 2 ? 6 : -6), 120 - Math.floor(r / 2) * 12], 4.5, { at: 0.6 + r * 0.6 + p * 0.05 }));
        }
        ladder(d, 20, 5, 232, 40, { at: 0.3, gap: 30, every: 0.6 });
        equation(d, same('20 ÷ 5 = 4'), 3.2);
      },
      ['divide', 'subtract'],
    ),
    step(
      'pedas',
      bi('16 kaju katlis on 4 plates: 4 each, so 16 ÷ 4 = 4. 15 pedas on 5 plates: 3 each, so 15 ÷ 5 = 3.', '16 काजू कतलियाँ 4 थालियों में: 4-4, तो 16 ÷ 4 = 4। 15 पेड़े 5 थालियों में: 3-3, तो 15 ÷ 5 = 3।'),
      d => {
        for (let p = 0; p < 4; p++) {
          const x = 24 + p * 36;
          plate(d, [x, 120], 15, { at: 0.2 });
          [0, 1, 2, 3].forEach(r => sweet(d, 'kaju', [x + (r % 2 ? 5 : -5), 112 - Math.floor(r / 2) * 11], 4, { at: 0.4 + r * 0.3 }));
        }
        for (let p = 0; p < 5; p++) {
          const x = 180 + p * 29;
          plate(d, [x, 120], 13, { at: 1.6 });
          [
            [-5, 113],
            [5, 113],
            [0, 103],
          ].forEach(([dx, y], r) => sweet(d, 'peda', [x + (dx ?? 0), y ?? 0], 5, { at: 1.8 + r * 0.3 }));
        }
        d.text([78, 166], '16 ÷ 4 = 4', { size: 17, at: 1.4 });
        d.text([238, 166], '15 ÷ 5 = 3', { size: 17, at: 2.8 });
      },
      ['plate', 'share'],
    ),
    step(
      'cycles',
      bi('Each cycle needs 2 wheels. 12 wheels are enough for 6 cycles. 12 ÷ 2 = 6.', 'हर साइकिल में 2 पहिए लगते हैं। 12 पहियों से 6 साइकिलें बनती हैं। 12 ÷ 2 = 6।'),
      d => {
        [60, 160, 260].forEach((x, i) => {
          cycle(d, [x, 74], 0.2 + i * 0.3);
          cycle(d, [x, 154], 1.1 + i * 0.3);
        });
        equation(d, same('12 ÷ 2 = 6'), 2.2);
      },
      ['cycle', 'wheel'],
      askAt(bi('How many cycles can 10 wheels make?', '10 पहियों से कितनी साइकिलें बनेंगी?'), same(5), [same(10), same(8), same(20)], 1, bi('5 cycles with 2 wheels each use 10 wheels.', '5 साइकिलों में 2-2 पहिए यानी 10।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jalebis and the flower bed (p. 92-93).

function plantGrid(d: Draw, x0: number, y0: number, rows: number, cols: number, band: 'rows' | 'cols', at: number): void {
  const gap = 13;
  if (band === 'rows') {
    for (let r = 0; r < rows; r++) {
      d.rect([x0 - 6, y0 + r * gap - 5], [x0 + (cols - 1) * gap + 6, y0 + r * gap + 5], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.15, at: at + 0.6 + r * 0.15, dur: 0.15 });
    }
  } else {
    for (let c = 0; c < cols; c++) {
      d.rect([x0 + c * gap - 5, y0 - 6], [x0 + c * gap + 5, y0 + (rows - 1) * gap + 6], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.12, at: at + 0.6 + c * 0.15, dur: 0.15 });
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      plant(d, [x0 + c * gap, y0 + r * gap], at + r * 0.03);
    }
  }
}

const groups: Lesson = {
  id: 'c3-maths-ch7-groups',
  section: 'groups',
  title: bi('Equal groups', 'बराबर समूह'),
  steps: [
    step(
      'jalebis',
      bi('Bappa bought jalebis. They are in 6 groups of 4: 4 + 4 + 4 + 4 + 4 + 4 = 24. So 6 × 4 = 24.', 'बप्पा जलेबियाँ लाए। वे 4-4 के 6 समूहों में हैं: 4 + 4 + 4 + 4 + 4 + 4 = 24। तो 6 × 4 = 24।'),
      d => {
        [70, 160, 250].forEach((x, i) =>
          [56, 128].forEach((y, j) => {
            const at = 0.2 + (j * 3 + i) * 0.25;
            d.circle([x, y], 30, { role: 'grid', stroke: 1.5, dash: true, at, dur: 0.2 });
            [
              [-12, -12],
              [12, -12],
              [-12, 12],
              [12, 12],
            ].forEach(([dx, dy]) => sweet(d, 'jalebi', [x + (dx ?? 0), y + (dy ?? 0)], 9, { at: at + 0.1 }));
          }),
        );
        d.text([160, 186], '4 + 4 + 4 + 4 + 4 + 4 = 24', { size: 15, at: 1.9 });
        equation(d, same('6 × 4 = 24'), 2.4);
      },
      ['jalebi', 'group'],
    ),
    step(
      'enough',
      bi('9 people are at home. 24 jalebis give 4 each to only 6 of them. For all 9 they need 9 × 4 = 36.', 'घर में 9 लोग हैं। 24 जलेबियों से केवल 6 लोगों को 4-4 मिलेंगी। सब 9 के लिए 9 × 4 = 36 चाहिए।'),
      d => {
        PLATE_XS.forEach((x, i) => {
          if (i < 6) {
            plate(d, [x, 110], 13, { at: 0.2 + i * 0.15, hot: true });
            d.text([x, 88], '4', { size: 15, role: 'accent', at: 0.3 + i * 0.15 });
          } else {
            d.poly(ellipse([x, 110], 13, 4.2), { role: 'grid', stroke: 2, dash: true, at: 1.3 + (i - 6) * 0.2, dur: 0.2 });
            d.text([x, 88], '?', { size: 15, at: 1.4 + (i - 6) * 0.2 });
          }
        });
        d.text([118, 140], bi('24 jalebis', '24 जलेबियाँ'), { size: 13, role: 'accent', at: 1.2 });
        d.text([250, 140], bi('none', 'कोई नहीं'), { size: 13, at: 1.9 });
        d.text([160, 184], bi('24 is not enough', '24 काफ़ी नहीं'), { size: 16, at: 2.2 });
        equation(d, same('9 × 4 = 36'), 2.6);
      },
      ['family', 'more'],
      askAt(bi('How many more jalebis must they buy?', 'उन्हें कितनी और जलेबियाँ लानी होंगी?'), same(12), [same(3), same(36)], 0, bi('They need 36 and have 24: 36 − 24 = 12.', '36 चाहिए, 24 हैं: 36 − 24 = 12।')),
    ),
    step(
      'rows',
      bi('Dhara counts 8 rows of 6 plants: 8 × 6 = 48. Gopal counts 6 columns of 8: 6 × 8 = 48.', 'धारा 6-6 पौधों की 8 पंक्तियाँ गिनती है: 8 × 6 = 48। गोपाल 8-8 के 6 स्तंभ गिनता है: 6 × 8 = 48।'),
      d => {
        d.text([77, 24], bi('Dhara: rows', 'धारा: पंक्तियाँ'), { size: 13, role: 'primary', at: 0.2 });
        plantGrid(d, 45, 44, FLOWER_BED.rows, FLOWER_BED.perRow, 'rows', 0.3);
        d.text([77, 170], `${FLOWER_BED.rows} × ${FLOWER_BED.perRow} = ${FLOWER_BED.rows * FLOWER_BED.perRow}`, { size: 16, role: 'primary', at: 1.8 });
        d.text([243, 24], bi('Gopal: columns', 'गोपाल: स्तंभ'), { size: 13, role: 'accent', at: 2 });
        plantGrid(d, 211, 44, FLOWER_BED.rows, FLOWER_BED.perRow, 'cols', 2.1);
        d.text([243, 170], `${FLOWER_BED.perRow} × ${FLOWER_BED.rows} = ${FLOWER_BED.rows * FLOWER_BED.perRow}`, { size: 16, role: 'accent', at: 3.2 });
      },
      ['garden', 'column'],
    ),
    step(
      'both',
      bi('Both are right. Turn the flower bed and rows become columns. The number of plants stays 48.', 'दोनों सही हैं। क्यारी घुमाओ तो पंक्तियाँ स्तंभ बन जाती हैं। पौधे 48 ही रहते हैं।'),
      d => {
        plantGrid(d, 50, 50, FLOWER_BED.rows, FLOWER_BED.perRow, 'rows', 0.2);
        d.path([[140, 96], [176, 96]], { role: 'ink', stroke: 2.5, at: 1.2, dur: 0.3 });
        d.path([[168, 89], [176, 96], [168, 103]], { role: 'ink', stroke: 2.5, at: 1.4, dur: 0.1 });
        d.text([158, 82], bi('turn', 'घुमाओ'), { size: 13, at: 1.2 });
        plantGrid(d, 196, 64, FLOWER_BED.perRow, FLOWER_BED.rows, 'cols', 1.5);
        equation(d, same('8 × 6 = 6 × 8 = 48'), 2.6);
      },
      ['same', 'garden'],
      askAt(bi('Dhara says 8 × 6. Gopal says 6 × 8. Who is right?', 'धारा कहती है 8 × 6। गोपाल कहता है 6 × 8। कौन सही है?'), bi('Both', 'दोनों'), [bi('Only Dhara', 'केवल धारा'), bi('Only Gopal', 'केवल गोपाल')], 2, bi('8 × 6 and 6 × 8 are both 48.', '8 × 6 और 6 × 8 दोनों 48 हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Counting in twos, skip jumping (p. 94-96).

function chick(d: Draw, c: Pt, at: number): void {
  d.circle(c, 6, { role: 'accent', fill: 'glow', fillOpacity: 0.7, stroke: 1.5, at, dur: 0.15 });
  d.circle([c[0] + 6, c[1] - 6], 3.5, { role: 'accent', fill: 'glow', fillOpacity: 0.7, stroke: 1.5, at, dur: 0.15 });
  d.path([[c[0] + 9, c[1] - 7], [c[0] + 13, c[1] - 6], [c[0] + 9, c[1] - 5]], { role: 'accent', stroke: 1.5, at, dur: 0.1 });
}

function skipLine(d: Draw, by: number, jumps: number, o: { max: number; step: number; labelEvery: number; y?: number; at: number; height?: number; labels?: boolean }): ReturnType<typeof numberLine> {
  const nl = numberLine(d, { min: 0, max: o.max, step: o.step, labelEvery: o.labelEvery, y: o.y ?? 140, at: o.at, size: 12, tickHeight: 6 });
  skipLandings(by, jumps).forEach((v, i) => jump(d, nl, v - by, v, { at: o.at + 0.6 + i * 0.25, dur: 0.25, height: o.height ?? 22, label: o.labels ? `+${by}` : undefined }));
  return nl;
}

const skipJumps: Lesson = {
  id: 'c3-maths-ch7-skip-jumps',
  section: 'jumps',
  title: bi('Skip jumping', 'कदम छोड़कर छलाँग'),
  steps: [
    step(
      'chicks',
      bi('At the farm, the children count chicks in twos: 2, 4, 6, 8, 10. 5 times 2 is 10: 5 × 2 = 10.', 'मुर्गी-पालन केंद्र में बच्चे चूजे दो-दो करके गिनते हैं: 2, 4, 6, 8, 10। 5 बार 2 = 10: 5 × 2 = 10।'),
      d => {
        animal(d, 'hen', { at: [56, 176], scale: 1.3, start: 0.2 });
        for (let r = 0; r < 5; r++) {
          const y = 36 + r * 32;
          chick(d, [122, y], 0.5 + r * 0.4);
          chick(d, [146, y], 0.55 + r * 0.4);
          d.text([178, y + 5], `${r + 1} × 2 = ${(r + 1) * 2}`, { size: 16, anchor: 'start', at: 0.7 + r * 0.4 });
        }
      },
      ['hen', 'pair'],
    ),
    step(
      'by-3',
      bi('Atya draws a number track. Dhara skip jumps by 3 from 0: 3, 6, 9, 12 and on. 10 jumps reach 30.', 'आत्या संख्या-पथ बनाती हैं। धारा 0 से 3-3 की छलाँग लगाती है: 3, 6, 9, 12 … 10 छलाँगों में 30।'),
      d => {
        skipLine(d, 3, 10, { max: 30, step: 1, labelEvery: 3, at: 0.2 });
        d.text([160, 70], bi('jumps of 3', '3 की छलाँगें'), { size: 16, role: 'primary', at: 0.4 });
      },
      ['jump', 'number line'],
      askAt(bi('Where does Dhara land after 7 jumps of 3?', '3 की 7 छलाँगों के बाद धारा कहाँ पहुँचेगी?'), same(21), [same(24), same(10)], 0, bi('3 + 3 + 3 + 3 + 3 + 3 + 3 = 21, or 7 × 3 = 21.', '3 + 3 + 3 + 3 + 3 + 3 + 3 = 21, यानी 7 × 3 = 21।')),
    ),
    step(
      'jump-table',
      bi('Each jump adds 3. 4 jumps: 3 + 3 + 3 + 3 = 12 = 4 × 3. The landing numbers make the times-3 table.', 'हर छलाँग 3 जोड़ती है। 4 छलाँगें: 3 + 3 + 3 + 3 = 12 = 4 × 3। पहुँचने की संख्याएँ 3 का पहाड़ा बनाती हैं।'),
      d => {
        skipLandings(3, 10).forEach((v, i) => {
          const col = Math.floor(i / 5);
          const row = i % 5;
          d.text([60 + col * 150, 44 + row * 34], `${i + 1} × 3 = ${v}`, { size: 17, anchor: 'start', role: i === 3 ? 'accent' : 'ink', at: 0.2 + i * 0.2 });
        });
      },
      ['pattern', 'multiply'],
    ),
    step(
      'by-6',
      bi('Skip jumps of 6 land on 6, 12, 18, 24 … 60. They make the times-6 table: 4 × 6 = 24.', '6 की छलाँगें 6, 12, 18, 24 … 60 पर पहुँचती हैं। ये 6 का पहाड़ा हैं: 4 × 6 = 24।'),
      d => {
        skipLine(d, 6, 10, { max: 60, step: 2, labelEvery: 3, at: 0.2 });
        d.text([160, 70], bi('jumps of 6', '6 की छलाँगें'), { size: 16, role: 'primary', at: 0.4 });
        equation(d, same('4 × 6 = 24'), 3.2);
      },
      ['jump', 'pattern'],
      askAt(bi('What is 5 × 6?', '5 × 6 कितना है?'), same(30), [same(36), same(11)], 1, bi('5 jumps of 6: 6, 12, 18, 24, 30.', '6 की 5 छलाँगें: 6, 12, 18, 24, 30।')),
    ),
    step(
      'by-4',
      bi('On the path, jumps of 4 land on 4, 8, 12, 16 … Each landing is one more 4: 4 + 4 = 2 × 4 = 8.', 'रास्ते पर 4 की छलाँगें 4, 8, 12, 16 … पर पहुँचती हैं। हर बार एक 4 और: 4 + 4 = 2 × 4 = 8।'),
      d => {
        skipLine(d, 4, 10, { max: 40, step: 1, labelEvery: 4, at: 0.2, labels: true, height: 20 });
        equation(d, same('4 + 4 + 4 = 3 × 4 = 12'), 3.2);
      },
      ['jump', 'add'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jump games (p. 97).

const jumpGames: Lesson = {
  id: 'c3-maths-ch7-jump-games',
  section: 'jumps',
  title: bi('Jump games', 'छलाँग के खेल'),
  steps: [
    step(
      'find-jump',
      bi('Gopal wrote down Dhara’s landings but missed the first few: 32, 40, 48, 56. Each is 8 more. Dhara jumps by 8.', 'गोपाल ने धारा की छलाँगें लिखीं, पर पहली कुछ छूट गईं: 32, 40, 48, 56। हर अगली 8 अधिक। धारा 8 की छलाँग लगाती है।'),
      d => {
        const cards = [...MISSED, '?'];
        cards.forEach((v, i) => box(d, 16 + i * 60, 100, 50, 40, String(v), { at: 0.2 + i * 0.2, size: 18, hot: v === '?' }));
        for (let i = 0; i < cards.length - 1; i++) {
          bow(d, [41 + i * 60, 96], [101 + i * 60, 96], { at: 1.2 + i * 0.3, label: `+${jumpOf(MISSED)}`, height: 26 });
        }
      },
      ['jump', 'number'],
      askAt(bi('Where does Dhara land next?', 'धारा अगली छलाँग में कहाँ पहुँचेगी?'), same(64), [same(60), same(57)], 2, bi('56 + 8 = 64.', '56 + 8 = 64।')),
    ),
    step(
      'flower-12',
      bi('Atya puts a flower on 12. You may not jump straight to 12. Jumps of 6 get there in 2 jumps; jumps of 4 take 3.', 'आत्या 12 पर पुष्प रखती हैं। सीधे 12 पर नहीं कूद सकते। 6 की छलाँग से 2 बार में पहुँचते हैं; 4 की से 3 बार में।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 12, y: 120, at: 0.2, size: 13 });
        flowerAt(d, [nl.at(12)[0], 92], 12, 0.4);
        // Both kinds of jump arc above the line (high for 6, low for 4), so the tick numbers stay clear.
        [6, 12].forEach((v, i) => bow(d, nl.at(v - 6), nl.at(v), { at: 0.8 + i * 0.4, height: 46 }));
        [4, 8, 12].forEach((v, i) => bow(d, nl.at(v - 4), nl.at(v), { at: 1.8 + i * 0.4, height: 18, role: 'accent' }));
        d.text([160, 50], bi('jumps of 6: 2 jumps', '6 की छलाँग: 2 बार'), { size: 15, role: 'primary', at: 1 });
        d.text([160, 196], bi('jumps of 4: 3 jumps', '4 की छलाँग: 3 बार'), { size: 15, role: 'accent', at: 2.2 });
      },
      ['flower', 'game'],
    ),
    step(
      'only-1',
      bi('Can equal jumps reach 7? Jumps of 2, 3, 4, 5 or 6 all miss it. Only jumps of 1 work. 11 and 13 are like 7.', 'क्या बराबर छलाँगें 7 पर पहुँचेंगी? 2, 3, 4, 5, 6 की छलाँगें चूक जाती हैं। केवल 1 की छलाँग काम करती है। 11 और 13 भी ऐसे ही हैं।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 14, y: 130, at: 0.2, size: 13 });
        [7, 11, 13].forEach((v, i) => markValue(d, nl, v, { at: 0.8 + i * 0.4, label: '1', above: 18 }));
        markValue(d, nl, 12, { at: 2.2, role: 'primary' });
        d.text([160, 60], bi('only jumps of 1 reach 7, 11, 13', '7, 11, 13 पर केवल 1 की छलाँग'), { size: 14, role: 'accent', at: 2 });
        d.text([nl.at(12)[0], 186], bi('12: jumps of 2, 3, 4, 6', '12: 2, 3, 4, 6 की छलाँग'), { size: 13, role: 'primary', anchor: 'end', at: 2.4 });
      },
      ['jump', 'equal'],
      askAt(bi('Which number can only be reached by jumps of 1?', 'किस संख्या पर केवल 1 की छलाँग से पहुँचते हैं?'), same(17), [same(16), same(15)], 0, bi('16 is 2 jumps of 8 and 15 is 3 jumps of 5, but 17 has no equal jumps.', '16 = 8 की 2 छलाँगें, 15 = 5 की 3, पर 17 की बराबर छलाँगें नहीं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tables with sticks, patterns in tables (p. 98-100).

const stickTables: Lesson = {
  id: 'c3-maths-ch7-stick-tables',
  section: 'tables',
  title: bi('Tables with sticks', 'तीलियों से पहाड़े'),
  steps: [
    step(
      'one',
      bi('Mithu stands 5 sticks side by side and lays 1 stick across them. He counts the crossings: 5. So 1 × 5 = 5.', 'मिट्ठू 5 तीलियाँ खड़ी रखता है और 1 तीली उनके ऊपर आड़ी। वह मिलने के बिंदु गिनता है: 5। तो 1 × 5 = 5।'),
      d => {
        crossSticks(d, 1, 5, { x0: 60, x1: 260, y0: 40, y1: 160, at: 0.2 });
        d.text([284, 106], '5', { size: 18, role: 'accent', at: 1.6 });
        equation(d, same('1 × 5 = 5'), 2);
      },
      ['stick', 'multiply'],
    ),
    step(
      'three',
      bi('With 3 sticks across, each one crosses 5: 5, 10, 15 crossings. 3 × 5 = 15.', '3 आड़ी तीलियाँ, हर एक 5 को काटती है: 5, 10, 15 बिंदु। 3 × 5 = 15।'),
      d => {
        crossSticks(d, 3, 5, { x0: 60, x1: 250, y0: 30, y1: 180, at: 0.2 });
        [5, 10, 15].forEach((v, i) => d.text([280, 55 + i * 55], String(v), { size: 17, role: 'accent', at: 1.5 + i * 0.4 }));
        equation(d, same('3 × 5 = 15'), 2.8);
      },
      ['stick', 'multiply'],
      askAt(bi('How many crossings do 4 sticks across 5 sticks make?', '5 खड़ी तीलियों पर 4 आड़ी तीलियाँ: कितने बिंदु?'), same(20), [same(9), same(15)], 0, bi('4 × 5 = 20.', '4 × 5 = 20।')),
    ),
    step(
      'table-5',
      bi('In the times-5 table, the answers end in 5, 0, 5, 0 … So 11 × 5 ends in 5 and 12 × 5 ends in 0.', '5 के पहाड़े में उत्तर के अंतिम अंक 5, 0, 5, 0 … हैं। तो 11 × 5 का अंतिम अंक 5 और 12 × 5 का 0।'),
      d => {
        for (let n = 1; n <= 10; n++) {
          const col = Math.floor((n - 1) / 5);
          const row = (n - 1) % 5;
          const x = 120 + col * 150;
          const y = 40 + row * 34;
          d.text([x, y], `${n} × 5 =`, { size: 17, anchor: 'end', at: 0.2 + n * 0.15 });
          d.text([x + 8, y], String(n * 5), { size: 17, anchor: 'start', role: lastDigitTimes5(n) === 5 ? 'accent' : 'primary', at: 0.3 + n * 0.15 });
        }
      },
      ['pattern', 'multiply'],
      askAt(bi('What is the last digit of 18 × 5?', '18 × 5 का अंतिम अंक क्या है?'), same(0), [same(5), same(8)], 0, bi('2, 4, 6, 8 times 5 end in 0, and 18 ends in 8.', '2, 4, 6, 8 का 5 गुना 0 पर खत्म होता है, और 18 में 8 है।')),
    ),
    step(
      'add-tables',
      bi('Look at row 2 of the times-2, times-3 and times-5 tables: 4 + 6 = 10. Every row adds up the same way.', '2, 3 और 5 के पहाड़ों की दूसरी पंक्ति देखो: 4 + 6 = 10। हर पंक्ति ऐसे ही जुड़ती है।'),
      d => {
        [bi('× 2', '× 2'), bi('× 3', '× 3'), bi('× 5', '× 5')].forEach((h, i) => d.text([80 + i * 90, 34], h, { size: 16, role: 'primary', at: 0.2 }));
        [1, 2, 3, 4].forEach((n, r) => {
          const y = 70 + r * 34;
          const at = 0.5 + r * 0.5;
          d.text([80, y], String(n * 2), { size: 18, at, role: r === 1 ? 'accent' : 'ink' });
          d.text([125, y], '+', { size: 18, at });
          d.text([170, y], String(n * 3), { size: 18, at, role: r === 1 ? 'accent' : 'ink' });
          d.text([215, y], '=', { size: 18, at });
          d.text([260, y], String(n * 5), { size: 18, at, role: r === 1 ? 'accent' : 'ink' });
        });
      },
      ['add', 'pattern'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Story sums (p. 100).

const stories: Lesson = {
  id: 'c3-maths-ch7-stories',
  section: 'problems',
  title: bi('Number stories', 'संख्याओं की कहानियाँ'),
  steps: [
    step(
      'jars',
      bi('There are 5 jars with 4 cookies in each. 4 + 4 + 4 + 4 + 4 = 20 cookies. 5 × 4 = 20.', '5 पात्र हैं, हर एक में 4 बिस्कुट। 4 + 4 + 4 + 4 + 4 = 20 बिस्कुट। 5 × 4 = 20।'),
      d => {
        SLOTS.forEach((x, i) => {
          const at = 0.2 + i * 0.3;
          d.rect([x - 16, 58], [x + 16, 66], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.4, at, dur: 0.2 });
          d.rect([x - 20, 66], [x + 20, 130], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.2, at, dur: 0.2 });
          [
            [-8, 88],
            [8, 88],
            [-8, 112],
            [8, 112],
          ].forEach(([dx, y]) => d.circle([x + (dx ?? 0), y ?? 0], 7, { role: 'accent', stroke: 1.5, fill: 'glow', fillOpacity: 0.6, at: at + 0.1, dur: 0.15 }));
          d.text([x, 152], '4', { size: 15, role: 'accent', at: at + 0.1 });
        });
        equation(d, same('5 × 4 = 20'), 2);
      },
      ['jar', 'biscuit'],
    ),
    step(
      'idli',
      bi('An idli stand has 6 plates. Each plate makes 4 idlis. In one go it makes 6 × 4 = 24 idlis.', 'इडली के पात्र में 6 थालियाँ हैं। हर थाली में 4 इडली। एक बार में 6 × 4 = 24 इडली।'),
      d => {
        d.line([110, 36], [110, 180], { role: 'ink', stroke: 3, at: 0.2, dur: 0.3 });
        for (let k = 0; k < 6; k++) {
          const y = 50 + k * 24;
          const at = 0.4 + k * 0.25;
          d.poly(ellipse([110, y], 64, 8), { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.3, at, dur: 0.2 });
          [-45, -18, 18, 45].forEach(dx => d.poly(ellipse([110 + dx, y - 4], 9, 4), { role: 'accent', stroke: 1.5, fill: 'glow', fillOpacity: 0.7, at: at + 0.1, dur: 0.1 }));
        }
        d.text([250, 80], bi('6 plates', '6 थालियाँ'), { size: 15, at: 1 });
        d.text([250, 112], bi('4 on each', 'हर एक में 4'), { size: 15, role: 'accent', at: 1.4 });
        equation(d, same('6 × 4 = 24'), 2.2);
      },
      ['plate'],
    ),
    step(
      'equal-jumps',
      bi('Roro takes 6 equal jumps from 0 to 18, so each jump is 3: 18 ÷ 6 = 3. Toto also takes 6 jumps, but not equal ones.', 'रोरो 0 से 18 तक 6 बराबर छलाँगें लगाता है, तो हर छलाँग 3: 18 ÷ 6 = 3। टोटो भी 6 छलाँगें लगाता है, पर बराबर नहीं।'),
      d => {
        // One number line each, so the two runs of jumps never cross the tick numbers.
        const roro = numberLine(d, { min: 0, max: 18, labelEvery: 3, y: 80, at: 0.2, size: 12, tickHeight: 6 });
        skipLandings(3, 6).forEach((v, i) => bow(d, roro.at(v - 3), roro.at(v), { at: 0.6 + i * 0.25, height: 22 }));
        const totoLine = numberLine(d, { min: 0, max: 18, labelEvery: 3, y: 180, at: 2, size: 12, tickHeight: 6 });
        const toto = [2, 6, 7, 12, 14, 18];
        toto.forEach((v, i) => bow(d, totoLine.at(i === 0 ? 0 : (toto[i - 1] ?? 0)), totoLine.at(v), { at: 2.4 + i * 0.25, height: 18, role: 'accent' }));
        d.text([160, 34], bi('Roro: 6 jumps of 3', 'रोरो: 3 की 6 छलाँगें'), { size: 15, role: 'primary', at: 0.6 });
        d.text([160, 134], bi('Toto: 2, 4, 1, 5, 2, 4', 'टोटो: 2, 4, 1, 5, 2, 4'), { size: 15, role: 'accent', at: 2.2 });
      },
      ['jump', 'equal', 'different'],
    ),
    step(
      'savings',
      bi('Suma saves ₹8 every day: 8, 16, 24, 32, 40, 48, 56. She has ₹56 after 7 days. 7 × 8 = 56.', 'सुमा हर दिन ₹8 बचाती है: 8, 16, 24, 32, 40, 48, 56। 7 दिन बाद उसके पास ₹56। 7 × 8 = 56।'),
      d => {
        skipLandings(8, 7).forEach((v, i) => {
          const x = 14 + i * 43;
          d.text([x + 19, 70], bi(`day ${i + 1}`, `दिन ${i + 1}`), { size: 12, at: 0.2 + i * 0.25 });
          box(d, x, 82, 38, 34, `₹${v}`, { at: 0.3 + i * 0.25, size: 13, hot: i === 6 });
        });
        equation(d, same('7 × 8 = 56'), 2.4);
      },
      ['number'],
      askAt(bi('How many days does Suma need to save ₹40?', 'सुमा को ₹40 बचाने में कितने दिन लगेंगे?'), same(5), [same(4), same(8)], 0, bi('5 × 8 = 40.', '5 × 8 = 40।')),
    ),
    step(
      'shells',
      bi('Mary has 63 sea shells. She gives 7 to each of 5 friends: 5 × 7 = 35. She has 63 − 35 = 28 left.', 'मैरी के पास 63 सीपियाँ हैं। वह 5 मित्रों को 7-7 देती है: 5 × 7 = 35। उसके पास 63 − 35 = 28 बचीं।'),
      d => {
        SLOTS.forEach((x, i) => {
          const at = 0.2 + i * 0.3;
          d.circle([x, 76], 24, { role: 'grid', stroke: 1.5, dash: true, at, dur: 0.2 });
          for (let k = 0; k < 7; k++) {
            const c: Pt = k === 6 ? [x, 76] : [x + 13 * Math.cos((k * Math.PI) / 3), 76 + 13 * Math.sin((k * Math.PI) / 3)];
            d.circle(c, 4.5, { role: 'accent', stroke: 1.5, fill: 'glow', fillOpacity: 0.6, at: at + 0.1, dur: 0.1 });
          }
          d.text([x, 118], '7', { size: 15, role: 'accent', at: at + 0.1 });
        });
        d.text([160, 160], '5 × 7 = 35', { size: 17, at: 1.9 });
        equation(d, same('63 − 35 = 28'), 2.5);
      },
      ['sea', 'left', 'subtract'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Spokes for the rath (p. 101-102).

const spokes: Lesson = {
  id: 'c3-maths-ch7-spokes',
  section: 'problems',
  title: bi('Spokes for the rath', 'रथ के पहियों की तीलियाँ'),
  steps: [
    step(
      'ten-wheels',
      bi('Bhim makes a cardboard rath. Each wheel needs 5 spokes. 10 wheels need 5 + 5 + … ten times: 10 × 5 = 50.', 'भीम गत्ते का रथ बनाता है। हर पहिये में 5 तीलियाँ। 10 पहियों में 5 + 5 + … दस बार: 10 × 5 = 50।'),
      d => {
        for (let i = 0; i < 10; i++) {
          wheel(d, [40 + (i % 5) * 60, i < 5 ? 60 : 124], 22, 0.2 + i * 0.15);
        }
        equation(d, same(`10 × 5 = ${spokesFor(10)}`), 2);
      },
      ['wheel', 'multiply'],
    ),
    step(
      'twenty',
      bi('Bhim needs 20 wheels. The first 10 need 50 spokes. The next 10 need 50 more. 50 + 50 = 100 spokes.', 'भीम को 20 पहिए चाहिए। पहले 10 में 50 तीलियाँ। अगले 10 में 50 और। 50 + 50 = 100 तीलियाँ।'),
      d => {
        [20, 180].forEach((x0, g) => {
          d.rect([x0, 34], [x0 + 120, 120], { role: 'grid', stroke: 1.5, dash: true, at: 0.2 + g * 0.8, dur: 0.2 });
          for (let i = 0; i < 10; i++) {
            wheel(d, [x0 + 16 + (i % 5) * 22, i < 5 ? 58 : 96], 9, 0.3 + g * 0.8 + i * 0.05);
          }
          d.text([x0 + 60, 142], '50', { size: 17, role: 'accent', at: 0.9 + g * 0.8 });
        });
        d.text([160, 82], '+', { size: 20, at: 1 });
        d.text([160, 178], '50 + 50 = 100', { size: 17, at: 2 });
        equation(d, same(`20 × 5 = ${spokesFor(20)}`), 2.5);
      },
      ['wheel', 'add'],
      askAt(bi('How many spokes do 30 wheels need?', '30 पहियों में कितनी तीलियाँ लगेंगी?'), same(spokesFor(30)), [same(100), same(35)], 0, bi('Three tens of wheels: 50 + 50 + 50 = 150.', 'पहियों के तीन दस: 50 + 50 + 50 = 150।')),
    ),
    step(
      'tens',
      bi('Every 10 more wheels add 50 spokes: 40 × 5 = 200, 50 × 5 = 250 … 100 × 5 = 500.', 'हर 10 और पहियों से 50 तीलियाँ बढ़ती हैं: 40 × 5 = 200, 50 × 5 = 250 … 100 × 5 = 500।'),
      d => {
        for (let k = 1; k <= 10; k++) {
          const col = Math.floor((k - 1) / 5);
          const row = (k - 1) % 5;
          const x = 124 + col * 152;
          const y = 40 + row * 34;
          d.text([x, y], `${k * 10} × 5 =`, { size: 16, anchor: 'end', at: 0.2 + k * 0.15 });
          d.text([x + 8, y], String(spokesFor(k * 10)), { size: 16, anchor: 'start', role: 'accent', at: 0.3 + k * 0.15 });
        }
      },
      ['pattern'],
    ),
    step(
      'forty-five',
      bi('Gopal has 45 spokes. 10 spokes make 2 wheels. 45 spokes make 9 wheels, so 10 wheels need 5 more.', 'गोपाल के पास 45 तीलियाँ हैं। 10 तीलियों से 2 पहिए। 45 से 9 पहिए बनते हैं, 10 पहियों के लिए 5 और चाहिए।'),
      d => {
        const made = wheelsFrom(45);
        for (let i = 0; i < 10; i++) {
          wheel(d, [40 + (i % 5) * 60, i < 5 ? 60 : 124], 22, 0.2 + i * 0.2, 5, i < made ? {} : { dash: true, role: 'grid' });
        }
        d.text([280, 164], bi('5 more', '5 और'), { size: 14, role: 'accent', at: 2.2 });
        equation(d, same(`${made} × 5 = 45`), 2.6);
      },
      ['wheel', 'more'],
      askAt(bi('How many wheels can 60 spokes make?', '60 तीलियों से कितने पहिए बनेंगे?'), same(wheelsFrom(60)), [same(10), same(6)], 1, bi('12 × 5 = 60.', '12 × 5 = 60।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Legs, wheels and horns (p. 102-103).

const legs: Lesson = {
  id: 'c3-maths-ch7-legs',
  section: 'problems',
  title: bi('Legs, wheels and horns', 'पैर, पहिए और सींग'),
  steps: [
    step(
      'spiders',
      bi('A spider has 8 legs. 5 spiders have 40 legs and 10 spiders have 80. 15 spiders have 80 + 40 = 120 legs.', 'मकड़ी के 8 पैर होते हैं। 5 मकड़ियों के 40 पैर, 10 के 80। 15 मकड़ियों के 80 + 40 = 120 पैर।'),
      d => {
        SLOTS.forEach((x, i) => {
          melaThing(d, 'spider', [x, 56], 22, { start: 0.2 + i * 0.2 });
          d.text([x, 100], String(LEGS.spider), { size: 15, role: 'accent', at: 0.3 + i * 0.2 });
        });
        d.text([160, 136], `5 × 8 = ${5 * LEGS.spider}`, { size: 16, at: 1.4 });
        d.text([160, 164], `10 × 8 = ${10 * LEGS.spider}`, { size: 16, at: 1.8 });
        d.text([160, 194], `15 × 8 = 80 + 40 = ${15 * LEGS.spider}`, { size: 16, role: 'primary', at: 2.2 });
      },
      ['spider'],
    ),
    step(
      'spider-group',
      bi('A group of spiders has 32 legs. Count in 8s: 8, 16, 24, 32. That is 4 spiders: 32 ÷ 8 = 4.', 'मकड़ियों के एक समूह के 32 पैर हैं। 8-8 गिनो: 8, 16, 24, 32। यानी 4 मकड़ियाँ: 32 ÷ 8 = 4।'),
      d => {
        [55, 125, 195, 265].forEach((x, i) => {
          melaThing(d, 'spider', [x, 70], 24, { start: 0.2 + i * 0.4 });
          d.text([x, 120], String((i + 1) * LEGS.spider), { size: 16, role: 'accent', at: 0.4 + i * 0.4 });
        });
        equation(d, same('32 ÷ 8 = 4'), 2.2);
      },
      ['spider', 'group'],
      askAt(bi('How many legs do 3 spiders have?', '3 मकड़ियों के कितने पैर?'), same(3 * LEGS.spider), [same(11), same(32)], 1, bi('8 + 8 + 8 = 24.', '8 + 8 + 8 = 24।')),
    ),
    step(
      'autos',
      bi('An auto rickshaw has 3 wheels. 18 autos: 10 × 3 = 30 and 8 × 3 = 24, so 54 wheels. 36 wheels fit 12 autos.', 'ऑटो-रिक्शा में 3 पहिए होते हैं। 18 ऑटो: 10 × 3 = 30 और 8 × 3 = 24, तो 54 पहिए। 36 पहिए 12 ऑटो के।'),
      d => {
        melaThing(d, 'auto', [70, 90], 44, { start: 0.2 });
        d.text([70, 160], bi('3 wheels', '3 पहिए'), { size: 15, role: 'accent', at: 0.6 });
        d.text([190, 50], '10 × 3 = 30', { size: 16, anchor: 'start', at: 1 });
        d.text([190, 80], '8 × 3 = 24', { size: 16, anchor: 'start', at: 1.4 });
        d.text([190, 110], `18 × 3 = ${18 * AUTO_WHEELS}`, { size: 16, anchor: 'start', role: 'primary', at: 1.8 });
        d.text([190, 160], `36 ÷ 3 = ${36 / AUTO_WHEELS}`, { size: 16, anchor: 'start', role: 'accent', at: 2.4 });
      },
      ['wheel'],
    ),
    step(
      'cows',
      bi('Micky the mouse sees 48 cow legs: that is 12 cows. Karry the crow sees 24 horns: also 12 cows, with 48 legs.', 'मिकी चूहा गायों के 48 पैर देखता है: यानी 12 गायें। कौआ 24 सींग देखता है: वही 12 गायें, 48 पैर।'),
      d => {
        animal(d, 'cow', { at: [72, 150], scale: 1.1, start: 0.2 });
        d.text([72, 178], bi('4 legs, 2 horns', '4 पैर, 2 सींग'), { size: 13, role: 'accent', at: 0.6 });
        d.text([174, 60], `48 ÷ 4 = ${48 / LEGS.cow}`, { size: 16, anchor: 'start', at: 1 });
        d.text([174, 100], `24 ÷ 2 = ${24 / COW_HORNS}`, { size: 16, anchor: 'start', at: 1.6 });
        d.text([174, 140], `12 × 4 = ${12 * LEGS.cow}`, { size: 16, anchor: 'start', role: 'primary', at: 2.2 });
      },
      ['cow'],
      askAt(bi('A shed has 5 cows. How many horns are there?', 'गौशाला में 5 गायें हैं। कितने सींग हैं?'), same(5 * COW_HORNS), [same(20), same(5)], 2, bi('Each cow has 2 horns: 5 × 2 = 10.', 'हर गाय के 2 सींग: 5 × 2 = 10।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The frog's jumps of 7 (p. 103).

const frogLine = (d: Draw, at: number) => numberLine(d, { min: 0, max: 50, labelEvery: 7, y: 130, at, size: 12, tickHeight: 5, x0: 20, x1: 290 });

const frog: Lesson = {
  id: 'c3-maths-ch7-frog',
  section: 'frog',
  title: bi('Jumps of 7', '7 की छलाँगें'),
  steps: [
    step(
      'forward',
      bi('A frog starts at 0 and jumps 7 each time: 7, 14, 21, 28, 35, 42, 49. One more jump passes 50, so 49 is the largest.', 'मेंढक 0 से 7-7 की छलाँग लगाता है: 7, 14, 21, 28, 35, 42, 49। अगली छलाँग 50 के पार, तो 49 सबसे बड़ी।'),
      d => {
        const nl = frogLine(d, 0.2);
        frogForward().forEach((v, i) => jump(d, nl, v - 7, v, { at: 0.6 + i * 0.3, dur: 0.3, height: 26 }));
        animal(d, 'frog', { at: [nl.at(49)[0] - 6, 92], scale: 0.7, start: 2.8 });
        d.text([160, 190], bi('49 + 7 = 56: past 50', '49 + 7 = 56: 50 के पार'), { size: 15, role: 'accent', at: 3 });
      },
      ['frog', 'jump'],
      askAt(bi('How many jumps of 7 take the frog to 49?', '7 की कितनी छलाँगों में मेंढक 49 पर पहुँचेगा?'), same(7), [same(6), same(8)], 1, bi('7 × 7 = 49.', '7 × 7 = 49।')),
    ),
    step(
      'backward',
      bi('Now it jumps back 7 from 50: 43, 36, 29, 22, 15, 8, 1. From 1 it cannot jump back 7 any more.', 'अब वह 50 से 7-7 पीछे कूदता है: 43, 36, 29, 22, 15, 8, 1। 1 से वह 7 पीछे नहीं कूद सकता।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 50, labelEvery: 10, y: 110, at: 0.2, size: 12, tickHeight: 5, x0: 20, x1: 290 });
        // Arcs above the line (the kit's leftward jump arcs below, over the tick numbers).
        frogBack().forEach((v, i) => bow(d, nl.at(v + 7), nl.at(v), { at: 0.6 + i * 0.3, height: 22 }));
        d.text([160, 52], frogBack().join(', '), { size: 15, role: 'primary', at: 2.8 });
        markValue(d, nl, 1, { at: 3, label: '1', above: -40 });
      },
      ['frog', 'jump'],
    ),
    step(
      'to-zero',
      bi('To land on 0 with jumps of 7, start on 7, 14, 21, 28, 35, 42 or 49. These numbers are the times-7 table.', '7 की छलाँगों से 0 पर पहुँचने के लिए 7, 14, 21, 28, 35, 42 या 49 से शुरू करो। ये 7 का पहाड़ा हैं।'),
      d => {
        const nl = frogLine(d, 0.2);
        frogForward().forEach((v, i) => markValue(d, nl, v, { at: 0.6 + i * 0.2 }));
        d.text([160, 70], bi('start here to land on 0', 'यहाँ से शुरू करो तो 0 पर पहुँचोगे'), { size: 15, role: 'accent', at: 2.2 });
      },
      ['pattern', 'jump'],
      askAt(bi('From which number can the frog land on 0?', 'मेंढक किस संख्या से 0 पर पहुँच सकता है?'), same(35), [same(36), same(30)], 0, bi('35 = 5 × 7, so 5 jumps back reach 0.', '35 = 5 × 7, तो 5 छलाँगों में 0।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Puri beach: money and sea shells (p. 104-105).

function hanging(d: Draw, x: number, at: number): void {
  d.path([[x - 24, 70], [x, 40], [x + 24, 70]], { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.rect([x - 26, 70], [x + 26, 130], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.2, at, dur: 0.3 });
  d.circle([x, 100], 12, { role: 'primary', stroke: 2, at: at + 0.2, dur: 0.2 });
  [-18, -6, 6, 18].forEach(dx => d.line([x + dx, 130], [x + dx, 144], { role: 'accent', stroke: 2, at: at + 0.3, dur: 0.1 }));
}

function necklace(d: Draw, c: Pt, at: number): void {
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    d.circle([c[0] + 18 * Math.cos(a), c[1] + 18 * Math.sin(a)], 3.5, { role: 'accent', stroke: 1.2, fill: 'glow', fillOpacity: 0.7, at: at + k * 0.02, dur: 0.1 });
  }
}

const beach: Lesson = {
  id: 'c3-maths-ch7-beach',
  section: 'beach',
  title: bi('At Puri beach', 'पुरी के समुद्री तट पर'),
  steps: [
    step(
      'wall-hanging',
      bi('At Puri beach, one wall hanging costs ₹42. Two cost ₹42 + ₹42 = 2 × ₹42 = ₹84.', 'पुरी के तट पर एक दीवार-लटकन ₹42 की है। दो का मूल्य ₹42 + ₹42 = 2 × ₹42 = ₹84।'),
      d => {
        hanging(d, 100, 0.2);
        hanging(d, 220, 0.8);
        d.text([100, 168], '₹42', { size: 16, role: 'accent', at: 0.6 });
        d.text([220, 168], '₹42', { size: 16, role: 'accent', at: 1.2 });
        equation(d, same('42 + 42 = 2 × 42 = 84'), 1.8);
      },
      ['beach', 'price'],
    ),
    step(
      'rabdi',
      bi('Preeti buys 5 cups of rabdi at ₹75 each: ₹375. She gives four ₹100 notes. The shopkeeper returns ₹25.', 'प्रीति ₹75 वाले 5 कप रबड़ी लेती है: ₹375। वह ₹100 के चार नोट देती है। दुकानदार ₹25 लौटाता है।'),
      d => {
        SLOTS.forEach((x, i) => {
          d.poly([[x - 14, 40], [x + 14, 40], [x + 10, 72], [x - 10, 72]], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.2 + i * 0.15, dur: 0.2 });
          d.text([x, 92], '₹75', { size: 12, role: 'accent', at: 0.3 + i * 0.15 });
        });
        for (let k = 0; k < rabdiNotes; k++) {
          note(d, 22 + k * 70, 108, RABDI.note, { at: 1.2 + k * 0.2, w: 64 });
        }
        d.text([160, 168], `${rabdiNotes * RABDI.note} − ${rabdiCost} = ${rabdiChange}`, { size: 17, at: 2.2 });
        equation(d, same(`5 × 75 = ${rabdiCost}`), 2.6);
      },
      ['cup', 'shopkeeper', 'cost'],
      askAt(bi('How much do 2 cups of rabdi cost?', 'रबड़ी के 2 कप का मूल्य कितना?'), same('₹150'), [same('₹77'), same('₹175')], 0, bi('75 + 75 = 150.', '75 + 75 = 150।')),
    ),
    step(
      'necklaces',
      bi('Dhruv has 112 shells. Each necklace takes 28: 84, 56, 28 are left. 3 friends get one each, and 28 are still left.', 'ध्रुव के पास 112 सीपियाँ हैं। हर हार में 28: 84, 56, 28 बचीं। 3 मित्रों को एक-एक हार, फिर भी 28 बचीं।'),
      d => {
        const left = ladder(d, SHELLS.total, SHELLS.perNecklace, 200, 40, { at: 0.2, gap: 30, every: 0.6 });
        left.forEach((_, i) => necklace(d, [50 + (i % 2) * 70, 70 + Math.floor(i / 2) * 70], 0.7 + i * 0.6));
      },
      ['necklace', 'sea'],
      askAt(bi('How many necklaces can 112 shells make?', '112 सीपियों से कितने हार बनेंगे?'), same(4), [same(3), same(5)], 0, bi('28 + 28 + 28 + 28 = 112.', '28 + 28 + 28 + 28 = 112।')),
    ),
    step(
      'notes',
      bi('Preeti changes a ₹500 note. She can get 10 notes of ₹50, or 25 notes of ₹20, or 50 notes of ₹10.', 'प्रीति ₹500 का नोट बदलती है। उसे ₹50 के 10, या ₹20 के 25, या ₹10 के 50 नोट मिल सकते हैं।'),
      d => {
        note(d, 20, 90, 500, { at: 0.2, w: 80, hot: true });
        d.text([118, 114], '=', { size: 22, at: 0.6 });
        [50, 20, 10].forEach((v, i) => {
          const y = 40 + i * 52;
          note(d, 140, y, v, { at: 0.8 + i * 0.5, w: 56 });
          d.text([210, y + 19], `× ${notesFor(500, v)}`, { size: 18, anchor: 'start', role: 'accent', at: 1 + i * 0.5 });
        });
      },
      ['number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The envelope puzzle (p. 106).

function envelope(d: Draw, x: number, y: number, label: string, at: number, hot = false): void {
  d.rect([x, y], [x + 52, y + 36], { role: hot ? 'accent' : 'ink', stroke: hot ? 3 : 2, fill: 'tint', fillOpacity: 0.3, at, dur: 0.2 });
  d.path([[x, y], [x + 26, y + 18], [x + 52, y]], { role: 'ink', stroke: 1.5, at: at + 0.1, dur: 0.15 });
  d.text([x + 26, y + 32], label, { size: 14, role: 'primary', at: at + 0.15 });
}

const ENV_XS = [14, 74, 134, 194, 254];

const envelopes: Lesson = {
  id: 'c3-maths-ch7-envelopes',
  section: 'puzzle',
  title: bi('The envelope puzzle', 'लिफाफों की पहेली'),
  steps: [
    step(
      'rules',
      bi('Ten cards, 1 to 10, go into 5 envelopes, 2 in each. An envelope shows its two cards multiplied: 5 × 9 = 45.', '1 से 10 तक के 10 पत्रक 5 लिफाफों में हैं, हर एक में 2। लिफाफे पर दोनों का गुणा लिखा है: 5 × 9 = 45।'),
      d => {
        for (let n = 1; n <= 10; n++) {
          box(d, 12 + (n - 1) * 30, 24, 26, 30, String(n), { at: 0.2 + n * 0.05, size: 14 });
        }
        ENVELOPES.forEach((p, i) => envelope(d, ENV_XS[i] ?? 0, 100, String(p), 1 + i * 0.2, p === 45));
        d.text([(ENV_XS[4] ?? 0) + 26, 160], '5 × 9', { size: 14, role: 'accent', at: 2.2 });
      },
      ['envelope', 'card', 'multiply'],
    ),
    step(
      'solve',
      bi('7 can only be 1 × 7. 32 is 4 × 8. 9 is used, so 18 is 3 × 6. That leaves 2 and 10: 20 = 2 × 10.', '7 केवल 1 × 7 है। 32 = 4 × 8। 9 लग चुका, तो 18 = 3 × 6। बचे 2 और 10: 20 = 2 × 10।'),
      d => {
        const [solution] = solveEnvelopes(ENVELOPES);
        ENVELOPES.forEach((p, i) => {
          const x = ENV_XS[i] ?? 0;
          envelope(d, x, 60, String(p), 0.2 + i * 0.1);
          const pair = solution?.[i];
          if (pair) {
            d.text([x + 26, 126], `${pair[0]} × ${pair[1]}`, { size: 15, role: 'accent', at: [4, 2, 1, 3, 0][i] ?? 0 });
          }
        });
        d.text([160, 176], bi('every card is used once', 'हर पत्रक एक ही बार'), { size: 14, role: 'primary', at: 4.6 });
      },
      ['envelope', 'card'],
      askAt(bi('Which two cards are in the 32 envelope?', '32 वाले लिफाफे में कौन-से दो पत्रक हैं?'), bi('4 and 8', '4 और 8'), [bi('2 and 16', '2 और 16'), bi('3 and 10', '3 और 10')], 1, bi('4 × 8 = 32, and 16 is not a card.', '4 × 8 = 32, और 16 का पत्रक नहीं है।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'festival', title: bi('Getting ready for the festival', 'त्योहार की तैयारी'), ref: '7' },
  { id: 'groups', title: bi('Equal groups', 'बराबर समूह'), ref: '7' },
  { id: 'jumps', title: bi('Skip jumping', 'कदम छोड़कर छलाँग'), ref: '7' },
  { id: 'tables', title: bi('Times tables', 'पहाड़े'), ref: '7' },
  { id: 'problems', title: bi('Number stories', 'संख्याओं की कहानियाँ'), ref: '7' },
  { id: 'frog', title: bi('Jumps of 7', '7 की छलाँगें'), ref: '7' },
  { id: 'beach', title: bi('At the beach', 'समुद्री तट पर'), ref: '7' },
  { id: 'puzzle', title: bi('A puzzle', 'एक पहेली'), ref: '7' },
];

export const CHAPTER_7: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 7,
  topicId: 'class3.maths.7',
  title: chapterTitle(3, 'maths', 7),
  sections: SECTIONS,
  lessons: [rakhis, laddoos, sharing, groups, skipJumps, jumpGames, stickTables, stories, spokes, legs, frog, beach, envelopes],
};

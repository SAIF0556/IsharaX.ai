/**
 * Picture lessons for Class 3 Maths, chapter 12: Give and Take (लेन-देन). Book: Maths Mela, cemm112.pdf / chmm112.pdf.
 * Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch12-`.
 * Test: __tests__/lineart/class3/maths/chapter12.test.ts.
 *
 * Adding and taking away 3-digit numbers (number snakes, Kishan's saplings with hundreds, tens and ones, the number
 * grid), money (swapping in Jadupur, notes and coins, Peter uncle's shop), estimating to the nearest hundred,
 * comparing without working out, and the number-card puzzle.
 *
 * Hindi words are the Hindi book's: जोड़ो, घटाओ, पौधशाला, पौधे, बॉक्स आरेख, सैकड़ा, दहाई, इकाई, संख्या-रेखा, जाल,
 * आदान-प्रदान, बोरी, साड़ी, नोट, सिक्के, हवा-मिठाई, टॉफ़ी, अनार, पीटर चाचा, गल्ला, गुल्लक, अनुमान, निकटतम सौ.
 */
import type { Draw } from '@/lineart/draw';
import { person } from '@/lineart/gen/figures';
import { numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import {
  arrow,
  askAt,
  bi,
  box,
  cross,
  ellipse,
  hop,
  hundredTile,
  oneTile,
  placeValues,
  same,
  tenTile,
  tick,
  tilesFor,
} from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Number facts used by the lessons and the games.

/** A sum written as its terms, e.g. 489 + 21 + 15 is [489, 21, 15] and 519 − 40 is [519, -40]. */
export type Terms = readonly number[];
export const total = (t: Terms) => t.reduce((a, b) => a + b, 0);
export const show = (t: Terms) => t.map((v, i) => (i === 0 ? String(v) : v < 0 ? ` − ${-v}` : ` + ${v}`)).join('');
/** Nearest hundred (a number ending in 50 goes up). */
export const nearestHundred = (n: number) => Math.round(n / 100) * 100;
/** Does working out a + b or a − b need a swap of 1 ten for 10 ones, or 1 hundred for 10 tens? */
export function needsExchange(t: Terms): boolean {
  const [a = 0, b = 0] = t;
  const ones = (n: number) => Math.abs(n) % 10;
  const tens = (n: number) => Math.floor(Math.abs(n) / 10) % 10;
  if (b >= 0) {
    return ones(a) + ones(b) >= 10 || tens(a) + tens(b) + (ones(a) + ones(b) >= 10 ? 1 : 0) >= 10;
  }
  const borrow = ones(a) < ones(b) ? 1 : 0;
  return borrow === 1 || tens(a) - borrow < tens(b);
}

/** The opening page's number snakes: a start and a rule. */
export const SNAKES = [
  { from: 334, by: 2 },
  { from: 375, by: 5 },
  { from: 387, by: -5 },
  { from: 234, by: 6 },
  { from: 357, by: -6 },
  { from: 288, by: 9 },
  { from: 331, by: -9 },
] as const;
export const run = (from: number, by: number, n: number) => Array.from({ length: n }, (_, i) => from + i * by);

/** Kishan's saplings (p. 151-153). */
export const HAD = 364;
export const BROUGHT = 52;
export const ORDERED = 230;
export const PACKED = 75;
/** "Let us Do" on p. 154. */
export const KISHAN_PROBLEMS: ReadonlyArray<{ terms: Terms; story: Bi }> = [
  { terms: [456, -63], story: bi('Had 456, gave away 63', '456 थे, 63 बाँटे') },
  { terms: [309, 80], story: bi('Had 309, got 80 more', '309 थे, 80 और मिले') },
  { terms: [270, -36], story: bi('270 against a friend’s 36', '270 और मित्र के 36') },
];

/** The number grid on p. 155: rows of ten from 451 to 530, the biggest row on top. */
export const GRID_LOW = 451;
export const GRID_ROWS = 8;
export const GRID_SUMS: readonly Terms[] = [
  [456, 10],
  [481, 19],
  [489, 21, 15],
  [405, 23],
  [467, 51],
  [519, -40],
];
export const inGrid = (n: number) => n >= GRID_LOW && n < GRID_LOW + GRID_ROWS * 10;

/** "Do as directed" on p. 156: add 100, 10 or 1 again and again. */
export const ADD_AGAIN = [269, 454] as const;
export const ADD_BY = [100, 10, 1] as const;

/** Jadupur's swaps (p. 156). */
export const SWAPS = { rice: 5, vegetables: 10, onions: 5, sarees: 2 } as const;
/** A ₹10 note buys 1 hawa mithai or 10 toffees (p. 157). */
export const NOTE_10 = 10;
export const TOFFEES_FOR_10 = 10;
export const toffeePrice = NOTE_10 / TOFFEES_FOR_10;
/** Salma's 2 milk bottles and Kiran's basket of pomegranates, ₹100 each (5 in the basket, counted in the picture). */
export const MILK = { count: 2, paid: 100 } as const;
export const POMEGRANATES = { count: 5, paid: 100 } as const;
export const milkBottlePrice = MILK.paid / MILK.count;
export const pomegranatePrice = POMEGRANATES.paid / POMEGRANATES.count;

/** Notes and coins, as rupee values. */
export type Money = readonly number[];
export const COIN_VALUES = [1, 2, 5] as const;
export const isCoin = (v: number) => (COIN_VALUES as readonly number[]).includes(v);
/** Groups of the same value, as in the matching page (p. 158). */
export const SAME_VALUE: ReadonlyArray<readonly [Money, Money]> = [
  [[50, 50], [100]],
  [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [10]],
  [
    [10, 10, 2],
    [20, 2],
  ],
  [
    [5, 5, 2],
    [10, 1, 1],
  ],
  [
    [50, 20],
    [20, 20, 20, 10],
  ],
];
/** Things to buy on p. 159 and two ways each to pay with ₹50, ₹20, ₹10 notes and ₹5, ₹2, ₹1 coins. */
export const SHOP: ReadonlyArray<{ thing: Bi; price: number; ways: readonly [Money, Money] }> = [
  {
    thing: bi('Toy car', 'खिलौना कार'),
    price: 55,
    ways: [
      [50, 5],
      [20, 20, 10, 5],
    ],
  },
  {
    thing: bi('Laddoos', 'लड्डू'),
    price: 30,
    ways: [
      [20, 10],
      [10, 10, 10],
    ],
  },
  {
    thing: bi('Milk packet', 'दूध का पैकेट'),
    price: 28,
    ways: [
      [20, 5, 2, 1],
      [10, 10, 5, 2, 1],
    ],
  },
  { thing: bi('Crayons', 'क्रेयॉन'), price: 20, ways: [[20], [10, 10]] },
];
export const HUNDREDS_IN_500 = 500 / 100;

/** Peter uncle's shop (p. 160-162). */
export const MORNING = 465;
export const AFTERNOON = 756;
/** Counting up from the morning amount: to the next ten, the next hundred, the right hundred, then the rest. */
export function countUp(from: number, to: number): number[] {
  const stops = [from];
  const next10 = Math.ceil(from / 10) * 10;
  const next100 = Math.ceil(from / 100) * 100;
  const last100 = Math.floor(to / 100) * 100;
  for (const s of [next10, next100, last100, to]) {
    const prev = stops[stops.length - 1] ?? from;
    if (s > prev && s <= to) {
      stops.push(s);
    }
  }
  return stops;
}
export const RICE = 640;
export const SUGAR = 215;
export const GROCERIES = 209;
export const REENA_NOTE = 500;
export const SHIREEN = { start: 150, weekly: 100, weeks: 4 } as const;
export const shireenAfter = (weeks: number) => SHIREEN.start + SHIREEN.weekly * weeks;

/** Estimates to the nearest hundred (p. 162). */
export const ESTIMATES: readonly Terms[] = [
  [156, 34],
  [125, -15],
  [105, 195],
  [205, 215],
  [500, -395],
  [765, -567],
  [505, 405],
];
/** Compare without working out (p. 163): which side of each row is more. */
export const COMPARE: ReadonlyArray<readonly [Terms, Terms]> = [
  [
    [373, 23],
    [373, 40],
  ],
  [
    [240, 10],
    [204, 10],
  ],
  [
    [900, 9],
    [890, 60],
  ],
  [
    [345, -45],
    [345, -54],
  ],
  [
    [800, -8],
    [700, -8],
  ],
];
/** The equal pairs on p. 163. */
export const EQUAL_PAIRS: ReadonlyArray<readonly [Terms, Terms]> = [
  [
    [516, 100],
    [816, -200],
  ],
  [
    [615, -200],
    [400, 15],
  ],
  [
    [350, 50],
    [450, -50],
  ],
];
/** The loop on p. 163: from 120, add 3, add 7, take away 3, take away 7. */
export const LOOP_START = 120;
export const LOOP_STEPS = [3, 7, -3, -7] as const;
export const loopStops = () => LOOP_STEPS.reduce<number[]>((acc, s) => [...acc, (acc[acc.length - 1] ?? LOOP_START) + s], [LOOP_START]);

/** Number cards 0 to 5 (p. 164): every way to make two 3-digit numbers, no number starting with 0. */
export const CARDS = [0, 1, 2, 3, 4, 5] as const;
function cardPairs(): Array<readonly [number, number]> {
  const out: Array<readonly [number, number]> = [];
  const perm = (left: number[], used: number[]): void => {
    if (used.length === 6) {
      const [a = 0, b = 0, c = 0, e = 0, f = 0, g = 0] = used;
      if (a !== 0 && e !== 0) {
        out.push([a * 100 + b * 10 + c, e * 100 + f * 10 + g]);
      }
      return;
    }
    left.forEach((v, i) => perm([...left.slice(0, i), ...left.slice(i + 1)], [...used, v]));
  };
  perm([...CARDS], []);
  return out;
}
const PAIRS = cardPairs();
export const BIGGEST_SUM = Math.max(...PAIRS.map(([a, b]) => a + b));
export const SMALLEST_DIFFERENCE = Math.min(...PAIRS.map(([a, b]) => Math.abs(a - b)));
/** The pairs we show: 531 + 420 and 301 − 254. */
export const SUM_PAIR = [531, 420] as const;
export const DIFF_PAIR = [301, 254] as const;

/** "Solve the equations" on p. 164. */
export const EQUATIONS: readonly Terms[] = [
  [265, 9],
  [405, 56],
  [825, 175],
  [600, -82],
  [568, -5],
  [653, -356],
];

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** A number snake: a head with an eye, then a body of round segments with the numbers in them. */
function snake(d: Draw, nums: readonly number[], y: number, at: number): void {
  const r = 19;
  const gap = 40;
  const x0 = 160 - ((nums.length - 1) * gap) / 2 + 14;
  d.poly(ellipse([x0 - 40, y], 20, 15, 16), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at, dur: 0.2 });
  d.circle([x0 - 46, y - 5], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.1 });
  d.path(
    [
      [x0 - 60, y + 2],
      [x0 - 70, y + 2],
      [x0 - 75, y - 2],
    ],
    { role: 'accent', stroke: 2, at: at + 0.1 },
  );
  nums.forEach((n, i) => {
    d.circle([x0 + i * gap, y], r, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.2 + i * 0.25 });
    d.text([x0 + i * gap, y + 5], String(n), { size: 14, at: at + 0.3 + i * 0.25 });
  });
}

/** A potted sapling. */
function sapling(d: Draw, x: number, y: number, at: number): void {
  d.poly(
    [
      [x - 8, y - 12],
      [x + 8, y - 12],
      [x + 6, y],
      [x - 6, y],
    ],
    { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.8, at },
  );
  d.line([x, y - 12], [x, y - 26], { role: 'primary', stroke: 2, at });
  d.poly(ellipse([x - 6, y - 24], 6, 3, 10), { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.4, at });
  d.poly(ellipse([x + 6, y - 28], 6, 3, 10), { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.4, at });
}

/**
 * A box diagram: a long bar cut into parts sized by their values, each labelled (an unknown part is dashed and
 * shows "?"), with a bracket over the whole bar showing the total.
 */
function boxDiagram(
  d: Draw,
  x: number,
  y: number,
  w: number,
  parts: ReadonlyArray<{ value: number; label: string | Bi; unknown?: boolean }>,
  whole: string | Bi,
  at: number,
): void {
  const h = 34;
  const sum = parts.reduce((a, p) => a + p.value, 0);
  let cx = x;
  parts.forEach((p, i) => {
    const pw = (w * p.value) / sum;
    d.rect([cx, y], [cx + pw, y + h], {
      role: p.unknown ? 'accent' : 'ink',
      stroke: 2,
      fill: p.unknown ? 'tint' : 'glow',
      fillOpacity: 0.7,
      at: at + i * 0.3,
      dash: p.unknown === true,
    });
    d.text([cx + pw / 2, y + h / 2 + 5], p.label, { size: 14, role: p.unknown ? 'accent' : 'ink', at: at + 0.1 + i * 0.3 });
    cx += pw;
  });
  if ((typeof whole === 'string' ? whole : whole.en) !== '') {
    d.path(
      [
        [x, y - 6],
        [x, y - 14],
        [x + w, y - 14],
        [x + w, y - 6],
      ],
      { role: 'ink', stroke: 1.5, at: at + 0.8 },
    );
    d.text([x + w / 2, y - 20], whole, { size: 14, at: at + 0.9 });
  }
}

/** A rupee note, top-left (x, y), with its value written on it. */
function rupeeNote(d: Draw, x: number, y: number, v: number, at: number, w = 46): void {
  const h = w * 0.5;
  d.rect([x, y], [x + w, y + h], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.7, at, dur: 0.2 });
  d.rect([x + 3, y + 3], [x + w - 3, y + h - 3], { role: 'grid', stroke: 0.8, at, dur: 0.2 });
  d.text([x + w / 2, y + h / 2 + 5], `₹${v}`, { size: w >= 46 ? 13 : 12, at: at + 0.05 });
}

/** A rupee coin centred on c. */
function rupeeCoin(d: Draw, c: Pt, v: number, at: number, r = 12): void {
  d.circle(c, r, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at, dur: 0.2 });
  d.circle(c, r - 3, { role: 'grid', stroke: 0.8, at, dur: 0.2 });
  d.text([c[0], c[1] + 4.5], `₹${v}`, { size: 12, at: at + 0.05 });
}

/** Notes and coins in a row from (x, y) (top), coins of radius `coinR`. Returns the right edge. */
function payRow(d: Draw, money: Money, x: number, y: number, at: number, every = 0.15, coinR = 12): number {
  let cx = x;
  money.forEach((v, i) => {
    if (isCoin(v)) {
      rupeeCoin(d, [cx + coinR, y + 12], v, at + i * every, coinR);
      cx += 2 * coinR + 4;
    } else {
      rupeeNote(d, cx, y, v, at + i * every);
      cx += 50;
    }
  });
  return cx;
}

/** A sack tied at the top, standing on y, centred on x, with a short word on it. */
function sack(d: Draw, x: number, y: number, at: number, label?: string | Bi): void {
  d.path(
    [
      [x - 6, y - 34],
      [x - 13, y - 22],
      [x - 14, y - 4],
      [x - 10, y],
      [x + 10, y],
      [x + 14, y - 4],
      [x + 13, y - 22],
      [x + 6, y - 34],
      [x - 6, y - 34],
    ],
    { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.6, at, dur: 0.2 },
  );
  d.line([x - 7, y - 30], [x + 7, y - 30], { role: 'ink', stroke: 2, at });
  if (label) {
    d.text([x, y - 10], label, { size: 12, at: at + 0.05 });
  }
}

/** A folded saree: a stack of three cloth layers with a border stripe. */
function saree(d: Draw, x: number, y: number, at: number): void {
  for (let i = 0; i < 3; i++) {
    d.rect([x, y - 12 - i * 10], [x + 44, y - 2 - i * 10], { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: at + i * 0.1 });
    d.line([x + 36, y - 12 - i * 10], [x + 36, y - 2 - i * 10], { role: 'accent', stroke: 2, at: at + i * 0.1 });
  }
}

/** Candy floss (hawa mithai) on a stick. */
function hawaMithai(d: Draw, x: number, y: number, at: number): void {
  d.line([x, y], [x, y - 30], { role: 'ink', stroke: 2.5, at });
  for (const [dx, dy] of [
    [-8, -38],
    [8, -38],
    [0, -50],
  ] as const) {
    d.circle([x + dx, y + dy], 12, { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: at + 0.1 });
  }
}

/** A wrapped toffee. */
function toffee(d: Draw, c: Pt, at: number): void {
  d.poly(ellipse(c, 7, 5, 12), { role: 'ink', stroke: 1.8, fill: 'glow', fillOpacity: 1, at });
  d.poly(
    [
      [c[0] - 7, c[1]],
      [c[0] - 13, c[1] - 5],
      [c[0] - 13, c[1] + 5],
    ],
    { role: 'ink', stroke: 1.5, at },
  );
  d.poly(
    [
      [c[0] + 7, c[1]],
      [c[0] + 13, c[1] - 5],
      [c[0] + 13, c[1] + 5],
    ],
    { role: 'ink', stroke: 1.5, at },
  );
}

/** A milk bottle standing on y. */
function milkBottle(d: Draw, x: number, y: number, at: number): void {
  d.path(
    [
      [x - 10, y],
      [x - 10, y - 30],
      [x - 5, y - 38],
      [x - 5, y - 44],
      [x + 5, y - 44],
      [x + 5, y - 38],
      [x + 10, y - 30],
      [x + 10, y],
      [x - 10, y],
    ],
    { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at, dur: 0.2 },
  );
}

/** A basket of `n` round fruits standing on y. */
function basket(d: Draw, x: number, y: number, n: number, at: number): void {
  for (let i = 0; i < n; i++) {
    const c: Pt = [x - 20 + (i % 3) * 20 + (i >= 3 ? 10 : 0), y - 22 - (i >= 3 ? 14 : 0)];
    d.circle(c, 9, { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: at + 0.1 + i * 0.1 });
    d.line([c[0] - 2, c[1] - 9], [c[0] - 3, c[1] - 12], { role: 'accent', stroke: 1.5, at: at + 0.1 + i * 0.1 });
    d.line([c[0] + 2, c[1] - 9], [c[0] + 3, c[1] - 12], { role: 'accent', stroke: 1.5, at: at + 0.1 + i * 0.1 });
  }
  d.path(
    [
      [x - 34, y - 22],
      [x - 26, y],
      [x + 26, y],
      [x + 34, y - 22],
      [x - 34, y - 22],
    ],
    { role: 'ink', stroke: 2.5, fill: 'glow', fillOpacity: 0.8, at, dur: 0.2 },
  );
}

/** A toy car standing on y. */
function toyCar(d: Draw, x: number, y: number, at: number): void {
  d.path(
    [
      [x - 30, y - 8],
      [x - 30, y - 22],
      [x - 16, y - 24],
      [x - 8, y - 38],
      [x + 14, y - 38],
      [x + 22, y - 24],
      [x + 30, y - 22],
      [x + 30, y - 8],
      [x - 30, y - 8],
    ],
    { role: 'ink', stroke: 2.5, fill: 'glow', fillOpacity: 0.8, at, dur: 0.3 },
  );
  d.line([x + 3, y - 38], [x + 3, y - 24], { role: 'ink', stroke: 1.5, at });
  d.circle([x - 16, y - 6], 7, { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 1, at: at + 0.1 });
  d.circle([x + 16, y - 6], 7, { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 1, at: at + 0.1 });
}

/** A price label tied to a thing. */
function price(d: Draw, c: Pt, v: number, at: number): void {
  box(d, c[0] - 22, c[1] - 11, 44, 22, `₹${v}`, { at, size: 13 });
}

/** A small hundreds/tens/ones table with the digits of n. */
function htoTable(d: Draw, n: number, x: number, y: number, at: number): void {
  const heads = [bi('H', 'सै'), bi('T', 'द'), bi('O', 'इ')];
  const digits = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  heads.forEach((h, i) => {
    box(d, x + i * 30, y, 30, 22, h, { at, size: 13 });
    box(d, x + i * 30, y + 22, 30, 24, same(digits[i] ?? 0), { at: at + 0.3 + i * 0.1, size: 15, hot: true });
  });
}

// ---------------------------------------------------------------------------------------------------
// Number snakes (p. 150).

const [ADD2, , SUB5, , , ADD9] = SNAKES;

const snakes: Lesson = {
  id: 'c3-maths-ch12-snakes',
  section: 'hops',
  title: bi('Number snakes', 'संख्या वाले साँप'),
  steps: [
    step(
      'add2',
      bi(
        `Each snake has a rule. This one adds ${ADD2.by} every time, starting from ${ADD2.from}.`,
        `हर साँप का एक नियम है। यह ${ADD2.from} से शुरू होकर हर बार ${ADD2.by} जोड़ता है।`,
      ),
      d => {
        box(d, 20, 40, 90, 26, bi(`Add ${ADD2.by}`, `${ADD2.by} जोड़ो`), { at: 0.1, size: 14, hot: true });
        snake(d, run(ADD2.from, ADD2.by, 6), 120, 0.3);
        equation(d, same(`${ADD2.from} + ${ADD2.by} = ${ADD2.from + ADD2.by}`), 2);
      },
      ['add', 'pattern'],
    ),
    step(
      'sub5',
      bi(
        `This snake takes away ${-SUB5.by} every time, starting from ${SUB5.from}. The numbers get smaller.`,
        `यह साँप ${SUB5.from} से शुरू होकर हर बार ${-SUB5.by} घटाता है। संख्याएँ छोटी होती जाती हैं।`,
      ),
      d => {
        box(d, 20, 40, 110, 26, bi(`Subtract ${-SUB5.by}`, `${-SUB5.by} घटाओ`), { at: 0.1, size: 14, hot: true });
        snake(d, run(SUB5.from, SUB5.by, 6), 120, 0.3);
      },
      ['subtract', 'pattern'],
      askAt(
        bi(`${run(SUB5.from, SUB5.by, 3).join(', ')}, ___. What comes next?`, `${run(SUB5.from, SUB5.by, 3).join(', ')}, ___। आगे क्या आएगा?`),
        same(SUB5.from + 3 * SUB5.by),
        [same(SUB5.from + 3 * SUB5.by + 10), same(SUB5.from + 3 * SUB5.by - 1)],
        1,
        bi('377 take away 5 is 372.', '377 में से 5 घटाने पर 372।'),
      ),
    ),
    step(
      'add9',
      bi(
        `To add ${ADD9.by}, add 10 and then take 1 back: ${ADD9.from} + 10 = ${ADD9.from + 10}, then ${ADD9.from + 10} − 1 = ${ADD9.from + ADD9.by}.`,
        `${ADD9.by} जोड़ने के लिए 10 जोड़ो, फिर 1 घटाओ: ${ADD9.from} + 10 = ${ADD9.from + 10}, फिर ${ADD9.from + 10} − 1 = ${ADD9.from + ADD9.by}।`,
      ),
      d => {
        box(d, 20, 40, 90, 26, bi(`Add ${ADD9.by}`, `${ADD9.by} जोड़ो`), { at: 0.1, size: 14, hot: true });
        snake(d, run(ADD9.from, ADD9.by, 6), 120, 0.3);
        equation(d, same(`${ADD9.from} + 10 − 1 = ${ADD9.from + ADD9.by}`), 2);
      },
      ['add', 'subtract'],
      askAt(
        bi(`${run(ADD9.from, ADD9.by, 2).join(', ')}, ___. What comes next?`, `${run(ADD9.from, ADD9.by, 2).join(', ')}, ___। आगे क्या आएगा?`),
        same(ADD9.from + 2 * ADD9.by),
        [same(ADD9.from + 2 * ADD9.by - 10), same(ADD9.from + 2 * ADD9.by + 1)],
        0,
        bi('297 + 10 = 307, and 1 less is 306.', '297 + 10 = 307, और 1 कम 306।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kishan's saplings: adding (p. 150-152).

const SUM = HAD + BROUGHT;

const saplings: Lesson = {
  id: 'c3-maths-ch12-saplings',
  section: 'add-take',
  title: bi("Kishan's saplings: adding", 'किशन के पौधे: जोड़ना'),
  steps: [
    step(
      'story',
      bi(
        `Kishan runs a plant nursery. He had ${HAD} saplings and brought ${BROUGHT} more from a friend's village. How many now?`,
        `किशन की पौधशाला है। उसके पास ${HAD} पौधे थे, वह मित्र के गाँव से ${BROUGHT} और लाया। अब कितने हैं?`,
      ),
      d => {
        for (let i = 0; i < 7; i++) {
          sapling(d, 40 + i * 40, 70, 0.1 + i * 0.08);
        }
        boxDiagram(
          d,
          30,
          130,
          260,
          [
            { value: HAD, label: same(HAD) },
            { value: BROUGHT, label: `+${BROUGHT}` },
          ],
          bi('total: ?', 'कुल: ?'),
          0.8,
        );
      },
      ['add', 'total'],
    ),
    step(
      'tiles',
      bi(
        `${HAD} is 3 hundreds, 6 tens, 4 ones. ${BROUGHT} is 5 tens, 2 ones. Together 11 tens: swap 10 tens for 1 hundred.`,
        `${HAD} = 3 सैकड़े, 6 दहाई, 4 इकाई। ${BROUGHT} = 5 दहाई, 2 इकाई। कुल 11 दहाई: 10 दहाई के बदले 1 सैकड़ा।`,
      ),
      d => {
        tilesFor(d, HAD, 30, 40, { at: 0.1 });
        d.text([270, 62], same(HAD), { size: 15, at: 0.5 });
        tilesFor(d, BROUGHT, 30, 90, { at: 0.8 });
        d.text([270, 112], same(BROUGHT), { size: 15, at: 1.1 });
        d.text([160, 150], bi('6 tens + 5 tens = 11 tens', '6 दहाई + 5 दहाई = 11 दहाई'), { size: 14, at: 1.6 });
        for (let i = 0; i < 10; i++) {
          tenTile(d, 70 + i * 8.5, 164, 22, 2 + i * 0.05);
        }
        arrow(d, [164, 175], [196, 175], { role: 'primary', at: 2.6 });
        hundredTile(d, 206, 164, 22, 2.8);
      },
      ['add', 'number'],
    ),
    step(
      'answer',
      bi(
        `Now there are 4 hundreds, 1 ten and 6 ones. ${HAD} + ${BROUGHT} = ${SUM} saplings.`,
        `अब 4 सैकड़े, 1 दहाई और 6 इकाई हैं। ${HAD} + ${BROUGHT} = ${SUM} पौधे।`,
      ),
      d => {
        tilesFor(d, SUM, 30, 60, { at: 0.1 });
        htoTable(d, SUM, 200, 50, 0.8);
        equation(d, same(`${HAD} + ${BROUGHT} = ${SUM}`), 1.6);
      },
      ['add', 'total'],
      askAt(
        bi(`${HAD} + ${BROUGHT} = ?`, `${HAD} + ${BROUGHT} = ?`),
        same(SUM),
        [same(SUM - 10), same(SUM - 100)],
        2,
        bi('4 hundreds, 1 ten and 6 ones make 416.', '4 सैकड़े, 1 दहाई और 6 इकाई = 416।'),
      ),
    ),
    step(
      'line',
      bi(
        `Or hop on a number line: 5 hops of 10 take ${HAD} to ${HAD + 50}, then 2 hops of 1 reach ${SUM}.`,
        `या संख्या-रेखा पर कूदो: 10 की 5 छलाँगें ${HAD} से ${HAD + 50} तक, फिर 1 की 2 छलाँगें ${SUM} तक।`,
      ),
      d => {
        const nl = numberLine(d, { min: 360, max: 420, step: 10, x0: 20, x1: 300, y: 140, at: 0.1, size: 13 });
        const stops = [...run(HAD, 10, 6), SUM - 1, SUM];
        stops.slice(1).forEach((v, i) => {
          const a = nl.at(stops[i] ?? HAD);
          const b = nl.at(v);
          hop(d, a, b, v - (stops[i] ?? HAD) === 10 ? '+10' : '', 0.6 + i * 0.4, { height: v - (stops[i] ?? HAD) === 10 ? 22 : 10 });
        });
        d.circle(nl.at(HAD), 4.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 });
        d.circle(nl.at(SUM), 4.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 3.4 });
        d.text([nl.at(HAD)[0], 186], same(HAD), { size: 13, role: 'accent', at: 0.4 });
        d.text([nl.at(SUM)[0], 186], same(SUM), { size: 13, role: 'accent', at: 3.4 });
        d.text([nl.at(SUM)[0] - 4, 92], '+1 +1', { size: 12, role: 'primary', at: 3.2 });
      },
      ['number line', 'add'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kishan's saplings: taking away (p. 152-154).

const AFTER_ONES = ORDERED - (PACKED % 10);
const LEFT_TO_PACK = ORDERED - PACKED;

const packing: Lesson = {
  id: 'c3-maths-ch12-packing',
  section: 'add-take',
  title: bi("Kishan's saplings: taking away", 'किशन के पौधे: घटाना'),
  steps: [
    step(
      'order',
      bi(
        `A school orders ${ORDERED} saplings. Kishan has packed ${PACKED} in a box. How many more must he pack?`,
        `एक विद्यालय ने ${ORDERED} पौधे मँगाए। किशन ने ${PACKED} एक डिब्बे में रख दिए। उसे और कितने रखने हैं?`,
      ),
      d => {
        boxDiagram(
          d,
          30,
          100,
          260,
          [
            { value: PACKED, label: same(PACKED) },
            { value: LEFT_TO_PACK, label: '?', unknown: true },
          ],
          bi(`ordered: ${ORDERED}`, `मँगाए: ${ORDERED}`),
          0.2,
        );
        d.text([62, 160], bi('in the box', 'डिब्बे में'), { size: 13, at: 1 });
        d.text([200, 160], bi('still to pack', 'अभी रखने हैं'), { size: 13, role: 'accent', at: 1.2 });
      },
      ['subtract', 'box'],
    ),
    step(
      'ones',
      bi(
        `${ORDERED} has no ones. Change 1 ten into 10 ones, then take away 5 ones. ${ORDERED} − 5 = ${AFTER_ONES}.`,
        `${ORDERED} में कोई इकाई नहीं। 1 दहाई को 10 इकाई में बदलो, फिर 5 इकाई घटाओ। ${ORDERED} − 5 = ${AFTER_ONES}।`,
      ),
      d => {
        hundredTile(d, 30, 60, 26, 0.1);
        hundredTile(d, 62, 60, 26, 0.2);
        tenTile(d, 100, 60, 26, 0.3);
        tenTile(d, 110, 60, 26, 0.35);
        tenTile(d, 120, 60, 26, 0.4);
        cross(d, [123, 73], 10, { at: 0.9 });
        arrow(d, [140, 73], [168, 73], { role: 'primary', at: 1.1 });
        for (let i = 0; i < 10; i++) {
          const x = 180 + (i % 5) * 12;
          const y = 62 + Math.floor(i / 5) * 12;
          oneTile(d, x, y, 32, 1.3 + i * 0.05);
          if (i >= 5) {
            cross(d, [x + 4, y + 4], 6, { at: 2.2 + (i - 5) * 0.1 });
          }
        }
        d.text([160, 130], bi('10 ones − 5 ones = 5 ones', '10 इकाई − 5 इकाई = 5 इकाई'), { size: 14, at: 2.6 });
        equation(d, same(`${ORDERED} − 5 = ${AFTER_ONES}`), 3);
      },
      ['subtract', 'change'],
    ),
    step(
      'tens',
      bi(
        `Now take away 7 tens. ${AFTER_ONES} has only 2 tens, so open 1 hundred into 10 tens: 12 tens − 7 tens = 5 tens.`,
        `अब 7 दहाई घटानी हैं। ${AFTER_ONES} में केवल 2 दहाई हैं, तो 1 सैकड़ा खोलकर 10 दहाई बनाओ: 12 − 7 = 5 दहाई।`,
      ),
      d => {
        hundredTile(d, 20, 60, 26, 0.1);
        for (let i = 0; i < 12; i++) {
          const x = 62 + i * 10;
          tenTile(d, x, 60, 26, 0.3 + i * 0.05);
          if (i >= 5) {
            cross(d, [x + 3, 73], 6, { at: 1.4 + (i - 5) * 0.1 });
          }
        }
        for (let i = 0; i < 5; i++) {
          oneTile(d, 196 + i * 10, 78, 32, 0.9 + i * 0.05);
        }
        htoTable(d, LEFT_TO_PACK, 210, 110, 2.4);
        d.text([90, 140], bi(`${LEFT_TO_PACK} left to pack`, `${LEFT_TO_PACK} रखने बाकी`), { size: 14, role: 'accent', at: 2.6 });
        equation(d, same(`${AFTER_ONES} − 70 = ${LEFT_TO_PACK}`), 2.8);
      },
      ['subtract', 'number'],
      askAt(
        bi('How many more saplings must Kishan pack?', 'किशन को और कितने पौधे रखने हैं?'),
        same(LEFT_TO_PACK),
        [same(LEFT_TO_PACK + 10), same(LEFT_TO_PACK + 100)],
        0,
        bi(
          `${ORDERED} − ${PACKED} = ${LEFT_TO_PACK}. Check: ${PACKED} + ${LEFT_TO_PACK} = ${ORDERED}.`,
          `${ORDERED} − ${PACKED} = ${LEFT_TO_PACK}। जाँचो: ${PACKED} + ${LEFT_TO_PACK} = ${ORDERED}।`,
        ),
      ),
    ),
    step(
      'more',
      bi(
        'Draw a box diagram for any story first, then work it out. Here are three more from Kishan’s nursery.',
        'हर कहानी का पहले बॉक्स आरेख बनाओ, फिर हल करो। किशन की पौधशाला से तीन और।',
      ),
      d => {
        KISHAN_PROBLEMS.forEach((p, i) => {
          const y = 30 + i * 64;
          d.text([130, y], p.story, { size: 13, at: 0.2 + i * 0.6 });
          const [a = 0, b = 0] = p.terms;
          const parts =
            b < 0
              ? [
                  { value: -b, label: same(-b) },
                  { value: total(p.terms), label: same(total(p.terms)) },
                ]
              : [
                  { value: a, label: same(a) },
                  { value: b, label: same(b) },
                ];
          boxDiagram(d, 40, y + 8, 180, parts, '', 0.3 + i * 0.6);
          d.text([268, y + 22], show(p.terms), { size: 12, at: 0.5 + i * 0.6 });
          d.text([268, y + 38], `= ${total(p.terms)}`, { size: 13, role: 'accent', at: 0.6 + i * 0.6 });
        });
      },
      ['subtract', 'add'],
      askAt(
        bi('Kishan had 456 saplings and gave away 63. How many are left?', 'किशन के पास 456 पौधे थे, उसने 63 बाँटे। कितने बचे?'),
        same(total(KISHAN_PROBLEMS[0]?.terms ?? [])),
        [same(413), same(519)],
        1,
        bi('456 − 63: open 1 hundred to take 6 tens from 5 tens. 393 are left.', '456 − 63: 5 दहाई में से 6 दहाई घटाने को 1 सैकड़ा खोलो। 393 बचे।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The number grid (p. 155-156).

const CW = 29.6;
const CH = 20;
const GX = 12;
const GY = 22;
const cellOf = (n: number): Pt => {
  const c = (n - 1) % 10;
  const r = GRID_ROWS - 1 - Math.floor((n - GRID_LOW) / 10);
  return [GX + (c + 0.5) * CW, GY + (r + 0.5) * CH];
};

function grid(d: Draw, at: number): void {
  for (let i = 0; i <= 10; i++) {
    d.line([GX + i * CW, GY], [GX + i * CW, GY + GRID_ROWS * CH], { role: 'grid', stroke: 1, at, dur: 0.2 });
  }
  for (let j = 0; j <= GRID_ROWS; j++) {
    d.line([GX, GY + j * CH], [GX + 10 * CW, GY + j * CH], { role: 'grid', stroke: 1, at, dur: 0.2 });
  }
  for (let n = GRID_LOW; n < GRID_LOW + GRID_ROWS * 10; n++) {
    const [x, y] = cellOf(n);
    d.text([x, y + 4.5], String(n), { size: 12, at: at + 0.3 });
  }
}

function ring(d: Draw, n: number, at: number, role: Role = 'accent'): void {
  d.poly(ellipse(cellOf(n), 15, 10, 16), { role, stroke: 2.5, at, dur: 0.2 });
}

const gridLesson: Lesson = {
  id: 'c3-maths-ch12-grid',
  section: 'grid',
  title: bi('Moving on the number grid', 'संख्या जाल पर चलना'),
  steps: [
    step(
      'up',
      bi(
        'Each row of this grid is 10 more than the row below it. Adding 10 moves one row up: 456 + 10 = 466.',
        'इस जाल की हर पंक्ति नीचे वाली से 10 अधिक है। 10 जोड़ने पर एक पंक्ति ऊपर: 456 + 10 = 466।',
      ),
      d => {
        grid(d, 0.1);
        ring(d, 456, 1);
        arrow(d, [cellOf(456)[0] + 10, cellOf(456)[1] - 6], [cellOf(466)[0] + 10, cellOf(466)[1] + 6], { role: 'primary', at: 1.3 });
        ring(d, 466, 1.6);
        equation(d, same(`456 + 10 = ${456 + 10}`), 1.8);
      },
      ['grid', 'add'],
    ),
    step(
      'nineteen',
      bi('481 + 19: go 2 rows up to add 20, then 1 step back. 481 + 19 = 500.', '481 + 19: 20 जोड़ने को 2 पंक्ति ऊपर, फिर 1 कदम पीछे। 481 + 19 = 500।'),
      d => {
        grid(d, 0.1);
        ring(d, 481, 1);
        arrow(d, [cellOf(481)[0] - 12, cellOf(481)[1] - 9], [cellOf(501)[0] - 12, cellOf(501)[1] + 9], { role: 'primary', at: 1.3 });
        ring(d, 501, 1.6, 'grid');
        ring(d, total([481, 19]), 2);
        equation(d, same(`481 + 20 − 1 = ${total([481, 19])}`), 2.2);
      },
      ['grid', 'add'],
      askAt(
        bi('467 + 51 = ?', '467 + 51 = ?'),
        same(total([467, 51])),
        [same(total([467, 51]) - 10), same(total([467, 51]) + 10)],
        1,
        bi('5 rows up is 517, then 1 more step: 518.', '5 पंक्ति ऊपर 517, फिर 1 कदम: 518।'),
      ),
    ),
    step(
      'down',
      bi('Taking away 10 moves one row down. 519 − 40 is 4 rows down: 479.', '10 घटाने पर एक पंक्ति नीचे। 519 − 40 यानी 4 पंक्ति नीचे: 479।'),
      d => {
        grid(d, 0.1);
        ring(d, 519, 1);
        arrow(d, [cellOf(519)[0] + 12, cellOf(519)[1] + 6], [cellOf(479)[0] + 12, cellOf(479)[1] - 6], { role: 'primary', at: 1.3 });
        ring(d, total([519, -40]), 1.8);
        equation(d, same(`519 − 40 = ${total([519, -40])}`), 2);
      },
      ['grid', 'subtract'],
      askAt(
        bi('489 + 21 + 15 = ?', '489 + 21 + 15 = ?'),
        same(total([489, 21, 15])),
        [same(515), same(535)],
        2,
        bi('489 + 21 = 510, and 510 + 15 = 525.', '489 + 21 = 510, और 510 + 15 = 525।'),
      ),
    ),
    step(
      'again',
      bi('Add 100, 10 or 1 again and again, and watch which digit changes each time.', '100, 10 या 1 बार-बार जोड़ो और देखो हर बार कौन-सा अंक बदलता है।'),
      d => {
        const start = ADD_AGAIN[0];
        ADD_BY.forEach((by, k) => {
          const x = 60 + k * 100;
          box(d, x - 40, 30, 80, 26, bi(`Add ${by}`, `${by} जोड़ो`), { at: 0.1 + k * 0.2, size: 13, hot: true });
          run(start, by, 5).forEach((v, i) => {
            d.text([x, 80 + i * 24], String(v), { size: 15, at: 0.5 + k * 0.8 + i * 0.12 });
          });
        });
      },
      ['pattern', 'add'],
      askAt(
        bi(`${ADD_AGAIN[1]} + 10 = ?`, `${ADD_AGAIN[1]} + 10 = ?`),
        same(ADD_AGAIN[1] + 10),
        [same(ADD_AGAIN[1] + 100), same(ADD_AGAIN[1] + 1)],
        0,
        bi('Adding 10 changes only the tens digit: 454 becomes 464.', '10 जोड़ने पर केवल दहाई का अंक बदलता है: 454 से 464।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Swapping and money (p. 156-157).

const exchange: Lesson = {
  id: 'c3-maths-ch12-exchange',
  section: 'money',
  title: bi('Before money, and with money', 'पैसे से पहले, और पैसे के साथ'),
  steps: [
    step(
      'rice',
      bi(
        `Long ago in Jadupur, people swapped things. Shaamu Kaka gave ${SWAPS.rice} sacks of rice and got ${SWAPS.vegetables} sacks of vegetables.`,
        `बहुत पहले जादूपुर में लोग चीज़ें बदलते थे। शामू काका ने ${SWAPS.rice} बोरी चावल दिए और ${SWAPS.vegetables} बोरी सब्ज़ियाँ लीं।`,
      ),
      d => {
        for (let i = 0; i < SWAPS.rice; i++) {
          sack(d, 26 + i * 26, 110, 0.1 + i * 0.1);
        }
        d.text([78, 130], bi('rice', 'चावल'), { size: 14, at: 0.6 });
        arrow(d, [150, 80], [180, 80], { role: 'primary', at: 0.9 });
        arrow(d, [180, 96], [150, 96], { role: 'primary', at: 1 });
        for (let i = 0; i < SWAPS.vegetables; i++) {
          sack(d, 200 + (i % 5) * 24, 90 + Math.floor(i / 5) * 46, 1.2 + i * 0.08);
        }
        d.text([248, 160], bi('vegetables', 'सब्ज़ियाँ'), { size: 14, at: 2 });
        person(d, { at: [78, 234], pose: 'stand', look: 'adult', height: 62, start: 0.2 });
        person(d, { at: [252, 236], pose: 'stand', look: 'woman', height: 50, start: 0.3, facing: 'left' });
      },
      ['rice', 'vegetables'],
    ),
    step(
      'sarees',
      bi(
        `Dariya Didi gave Bablu Dada ${SWAPS.onions} sacks of onions for ${SWAPS.sarees} sarees. Swaps need different amounts, so fair deals are hard.`,
        `दरिया दीदी ने ${SWAPS.onions} बोरी प्याज़ देकर बबलू दादा से ${SWAPS.sarees} साड़ियाँ लीं। अदला-बदली में मात्रा अलग होती है, बराबरी कठिन है।`,
      ),
      d => {
        for (let i = 0; i < SWAPS.onions; i++) {
          sack(d, 30 + i * 26, 130, 0.1 + i * 0.1);
        }
        d.text([82, 150], bi('onions', 'प्याज़'), { size: 14, at: 0.6 });
        arrow(d, [156, 100], [190, 100], { role: 'primary', at: 0.9 });
        arrow(d, [190, 116], [156, 116], { role: 'primary', at: 1 });
        for (let i = 0; i < SWAPS.sarees; i++) {
          saree(d, 206 + i * 54, 130, 1.2 + i * 0.3);
        }
        d.text([258, 150], bi('sarees', 'साड़ियाँ'), { size: 14, at: 1.8 });
        d.text([160, 196], same(`${SWAPS.onions} ⇄ ${SWAPS.sarees}`), { size: 18, role: 'accent', at: 2.2 });
      },
      ['onion', 'village'],
    ),
    step(
      'note',
      bi(
        `Today we use money. A ₹${NOTE_10} note buys 1 hawa mithai or ${TOFFEES_FOR_10} toffees. So a hawa mithai costs more than a toffee.`,
        `आज हम पैसे का उपयोग करते हैं। ₹${NOTE_10} के नोट से 1 हवा-मिठाई या ${TOFFEES_FOR_10} टॉफ़ी आती हैं। तो हवा-मिठाई टॉफ़ी से महँगी है।`,
      ),
      d => {
        hawaMithai(d, 50, 160, 0.6);
        arrow(d, [128, 110], [84, 110], { role: 'primary', at: 0.4 });
        rupeeNote(d, 132, 96, NOTE_10, 0.1, 56);
        arrow(d, [192, 110], [216, 110], { role: 'primary', at: 0.4 });
        for (let i = 0; i < TOFFEES_FOR_10; i++) {
          toffee(d, [232 + (i % 2) * 34, 50 + Math.floor(i / 2) * 26], 0.8 + i * 0.08);
        }
        d.text([50, 186], bi('1 hawa mithai', '1 हवा-मिठाई'), { size: 13, at: 1.4 });
        d.text([250, 196], bi(`${TOFFEES_FOR_10} toffees`, `${TOFFEES_FOR_10} टॉफ़ी`), { size: 13, at: 1.6 });
      },
      ['toffee', 'sweet'],
      askAt(
        bi('Which costs more?', 'किसका मूल्य अधिक है?'),
        bi('A hawa mithai', 'एक हवा-मिठाई'),
        [bi('A toffee', 'एक टॉफ़ी'), bi('Both cost the same', 'दोनों बराबर')],
        0,
        bi(
          `₹${NOTE_10} buys only 1 hawa mithai but ${TOFFEES_FOR_10} toffees, so one toffee is ₹${toffeePrice}.`,
          `₹${NOTE_10} में 1 हवा-मिठाई पर ${TOFFEES_FOR_10} टॉफ़ी, तो एक टॉफ़ी ₹${toffeePrice} की।`,
        ),
      ),
    ),
    step(
      'milk',
      bi(
        `Salma pays ₹${MILK.paid} for ${MILK.count} bottles of milk. Kiran pays ₹${POMEGRANATES.paid} for a basket of ${POMEGRANATES.count} pomegranates.`,
        `सलमा ने ₹${MILK.paid} में दूध की ${MILK.count} बोतलें लीं। किरण ने ₹${POMEGRANATES.paid} में ${POMEGRANATES.count} अनार की टोकरी ली।`,
      ),
      d => {
        for (let i = 0; i < MILK.count; i++) {
          milkBottle(d, 40 + i * 30, 110, 0.1 + i * 0.1);
        }
        rupeeNote(d, 100, 80, MILK.paid, 0.4, 52);
        d.text([80, 140], bi(`₹${milkBottlePrice} each`, `हर एक ₹${milkBottlePrice}`), { size: 14, role: 'accent', at: 1.4 });
        basket(d, 220, 110, POMEGRANATES.count, 0.7);
        rupeeNote(d, 262, 80, POMEGRANATES.paid, 1, 52);
        d.text([240, 140], bi(`₹${pomegranatePrice} each`, `हर एक ₹${pomegranatePrice}`), { size: 14, role: 'accent', at: 1.8 });
        equation(d, same(`${MILK.paid} = ${milkBottlePrice} + ${milkBottlePrice}`), 2.2);
      },
      ['milk', 'pomegranate'],
      askAt(
        bi('Which costs more: one bottle of milk or one pomegranate?', 'किसका मूल्य अधिक है: दूध की बोतल या अनार?'),
        bi('A milk bottle', 'दूध की बोतल'),
        [bi('A pomegranate', 'अनार')],
        1,
        bi(
          `₹100 buys only ${MILK.count} bottles but ${POMEGRANATES.count} pomegranates: ₹${milkBottlePrice} against ₹${pomegranatePrice}.`,
          `₹100 में केवल ${MILK.count} बोतलें पर ${POMEGRANATES.count} अनार: ₹${milkBottlePrice} और ₹${pomegranatePrice}।`,
        ),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Notes and coins (p. 158-159).

const [CAR, , , CRAYONS] = SHOP;
const sum = (m: Money) => m.reduce((a, b) => a + b, 0);

const pay: Lesson = {
  id: 'c3-maths-ch12-pay',
  section: 'money',
  title: bi('Notes and coins', 'नोट और सिक्के'),
  steps: [
    step(
      'same',
      bi(
        'Different notes and coins can make the same amount: two ₹50 notes make ₹100, and ten ₹1 coins make ₹10.',
        'अलग-अलग नोट और सिक्के एक ही राशि बना सकते हैं: ₹50 के दो नोट = ₹100, और ₹1 के दस सिक्के = ₹10।',
      ),
      d => {
        SAME_VALUE.slice(0, 4).forEach(([left, right], i) => {
          const y = 24 + i * 46;
          const end = payRow(d, left, 10, y, 0.2 + i * 0.5, 0.05, left.length > 5 ? 8 : 12);
          d.text([Math.max(end, 170) + 8, y + 17], '=', { size: 18, at: 0.4 + i * 0.5 });
          payRow(d, right, Math.max(end, 170) + 22, y, 0.5 + i * 0.5, 0.05);
          d.text([306, y + 17], same(sum(left)), { size: 13, role: 'accent', at: 0.6 + i * 0.5 });
        });
      },
      ['coin', 'equal'],
    ),
    step(
      'car',
      bi(
        `A toy car costs ₹${CAR?.price ?? 0}. Pay with ₹50 + ₹5, or with ₹20 + ₹20 + ₹10 + ₹5. Both make ₹${CAR?.price ?? 0}.`,
        `खिलौना कार ₹${CAR?.price ?? 0} की है। ₹50 + ₹5 दो, या ₹20 + ₹20 + ₹10 + ₹5। दोनों से ₹${CAR?.price ?? 0}।`,
      ),
      d => {
        toyCar(d, 60, 90, 0.1);
        price(d, [130, 60], CAR?.price ?? 0, 0.4);
        payRow(d, CAR?.ways[0] ?? [], 30, 120, 0.8);
        tick(d, [290, 132], 10, { at: 1.4 });
        payRow(d, CAR?.ways[1] ?? [], 30, 170, 1.6);
        tick(d, [290, 182], 10, { at: 2.4 });
      },
      ['car', 'cost'],
      askAt(
        bi(`Crayons cost ₹${CRAYONS?.price ?? 0}. Which is another way to pay?`, `क्रेयॉन ₹${CRAYONS?.price ?? 0} के हैं। देने का दूसरा तरीका कौन-सा है?`),
        same(`₹10 + ₹10`),
        [same('₹10 + ₹5'), same('₹5 + ₹5 + ₹5')],
        2,
        bi('₹10 + ₹10 = ₹20. The others make only ₹15.', '₹10 + ₹10 = ₹20। बाकी से केवल ₹15 बनते हैं।'),
      ),
    ),
    step(
      'five-hundred',
      bi(
        `Have you seen a ₹500 note? It is worth as much as ${HUNDREDS_IN_500} notes of ₹100.`,
        `क्या तुमने ₹500 का नोट देखा है? यह ₹100 के ${HUNDREDS_IN_500} नोटों के बराबर है।`,
      ),
      d => {
        rupeeNote(d, 110, 40, 500, 0.1, 100);
        d.text([160, 120], '=', { size: 22, at: 0.6 });
        for (let i = 0; i < HUNDREDS_IN_500; i++) {
          rupeeNote(d, 22 + i * 56, 140, 100, 0.8 + i * 0.2, 52);
        }
        equation(d, same('100 + 100 + 100 + 100 + 100 = 500'), 2);
      },
      ['equal', 'number'],
      askAt(
        bi('How many ₹100 notes make ₹500?', '₹500 के लिए ₹100 के कितने नोट?'),
        same(HUNDREDS_IN_500),
        [same(50), same(4)],
        1,
        bi('Count in hundreds: 100, 200, 300, 400, 500. That is 5 notes.', 'सैकड़ों में गिनो: 100, 200, 300, 400, 500। यानी 5 नोट।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Peter uncle's shop (p. 160-162).

const EARNED = AFTERNOON - MORNING;
const SALE = RICE + SUGAR;
const CHANGE = REENA_NOTE - GROCERIES;

const peter: Lesson = {
  id: 'c3-maths-ch12-peter',
  section: 'money',
  title: bi("Peter uncle's shop", 'पीटर चाचा की दुकान'),
  steps: [
    step(
      'box',
      bi(
        `Peter uncle had ₹${MORNING} in his money box in the morning and ₹${AFTERNOON} by afternoon. How much did he earn?`,
        `सुबह पीटर चाचा के गल्ले में ₹${MORNING} थे और दोपहर तक ₹${AFTERNOON}। उन्होंने कितना कमाया?`,
      ),
      d => {
        boxDiagram(
          d,
          30,
          90,
          260,
          [
            { value: MORNING, label: `₹${MORNING}` },
            { value: EARNED, label: '?', unknown: true },
          ],
          bi(`afternoon: ₹${AFTERNOON}`, `दोपहर: ₹${AFTERNOON}`),
          0.2,
        );
        d.text([100, 150], bi('morning', 'सुबह'), { size: 13, at: 1 });
        d.text([240, 150], bi('earned', 'कमाई'), { size: 13, role: 'accent', at: 1.2 });
      },
      ['morning', 'afternoon'],
    ),
    step(
      'count-up',
      bi(
        `Count up from ${MORNING}: +5 to 470, +30 to 500, +200 to 700, +56 to ${AFTERNOON}. 5 + 30 + 200 + 56 = ${EARNED}.`,
        `${MORNING} से आगे गिनो: +5 से 470, +30 से 500, +200 से 700, +56 से ${AFTERNOON}। 5 + 30 + 200 + 56 = ${EARNED}।`,
      ),
      d => {
        // An empty number line: the stops are spread out evenly (not to scale) so every hop has room for its label.
        const stops = countUp(MORNING, AFTERNOON);
        const xs = stops.map((_, i) => 30 + (i * 260) / (stops.length - 1));
        d.line([16, 140], [304, 140], { role: 'ink', stroke: 2.5, at: 0.1, dur: 0.4 });
        stops.forEach((v, i) => {
          const x = xs[i] ?? 0;
          d.line([x, 134], [x, 146], { role: 'ink', stroke: 2, at: 0.2 + i * 0.4 });
          d.text([x, 164], String(v), { size: 13, role: i === 0 || i === stops.length - 1 ? 'accent' : 'ink', at: 0.3 + i * 0.4 });
          if (i > 0) {
            const prev = stops[i - 1] ?? MORNING;
            hop(d, [xs[i - 1] ?? 0, 140], [x, 140], `+${v - prev}`, 0.2 + i * 0.4, { height: 26 });
          }
        });
        equation(d, same(`5 + 30 + 200 + 56 = ${EARNED}`), 2.4);
      },
      ['add', 'number line'],
      askAt(
        bi('How much did Peter uncle earn since the morning?', 'पीटर चाचा ने सुबह से कितना कमाया?'),
        same(`₹${EARNED}`),
        [same(`₹${EARNED + 100}`), same(`₹${AFTERNOON + MORNING}`)],
        0,
        bi(
          `${AFTERNOON} − ${MORNING} = ${EARNED}. Check: ${MORNING} + ${EARNED} = ${AFTERNOON}.`,
          `${AFTERNOON} − ${MORNING} = ${EARNED}। जाँचो: ${MORNING} + ${EARNED} = ${AFTERNOON}।`,
        ),
      ),
    ),
    step(
      'sale',
      bi(
        `He sold rice for ₹${RICE} and sugar for ₹${SUGAR}. Estimate: about 600 + 200 = 800. Then add: ₹${SALE}.`,
        `उन्होंने ₹${RICE} का चावल और ₹${SUGAR} की चीनी बेची। अनुमान: लगभग 600 + 200 = 800। फिर जोड़ो: ₹${SALE}।`,
      ),
      d => {
        const rows: ReadonlyArray<{ label: Bi; amount: number; y: number; at: number }> = [
          { label: bi(`rice ₹${RICE}`, `चावल ₹${RICE}`), amount: RICE, y: 30, at: 0.1 },
          { label: bi(`sugar ₹${SUGAR}`, `चीनी ₹${SUGAR}`), amount: SUGAR, y: 88, at: 0.8 },
        ];
        rows.forEach(r => {
          d.text([160, r.y], r.label, { size: 14, at: r.at });
          const { h, t, o } = placeValues(r.amount);
          [
            [100, h],
            [10, t],
            [1, o],
          ].forEach(([v = 0, n = 0], k) => {
            if (n === 0) return;
            const x = 30 + k * 96;
            if (v === 1) rupeeCoin(d, [x + 14, r.y + 24], v, r.at + 0.2 + k * 0.1);
            else rupeeNote(d, x, r.y + 12, v, r.at + 0.2 + k * 0.1, 46);
            d.text([x + (v === 1 ? 46 : 66), r.y + 30], `× ${n}`, { size: 14, at: r.at + 0.3 + k * 0.1 });
          });
        });
        htoTable(d, SALE, 115, 146, 1.8);
        equation(d, same(`${RICE} + ${SUGAR} = ${SALE}`), 2.4);
      },
      ['rice', 'sugar'],
      askAt(
        bi('How much did he earn from the rice and sugar?', 'चावल और चीनी से उन्होंने कितना कमाया?'),
        same(`₹${SALE}`),
        [same(`₹${SALE - 100}`), same(`₹${RICE - SUGAR}`)],
        2,
        bi('6 + 2 = 8 hundreds, 4 + 1 = 5 tens, 0 + 5 = 5 ones: 855.', '6 + 2 = 8 सैकड़े, 4 + 1 = 5 दहाई, 0 + 5 = 5 इकाई: 855।'),
      ),
    ),
    step(
      'change',
      bi(
        `Reena buys groceries for ₹${GROCERIES} and pays with a ₹${REENA_NOTE} note. Peter uncle gives back ₹${CHANGE}.`,
        `रीना ने ₹${GROCERIES} का किराने का सामान लिया और ₹${REENA_NOTE} का नोट दिया। पीटर चाचा ₹${CHANGE} लौटाते हैं।`,
      ),
      d => {
        boxDiagram(
          d,
          30,
          90,
          260,
          [
            { value: GROCERIES, label: `₹${GROCERIES}` },
            { value: CHANGE, label: '?', unknown: true },
          ],
          bi(`paid: ₹${REENA_NOTE}`, `दिए: ₹${REENA_NOTE}`),
          0.2,
        );
        d.text([100, 150], bi('groceries', 'सामान'), { size: 13, at: 1 });
        d.text([224, 150], bi('money back', 'लौटाए'), { size: 13, role: 'accent', at: 1.2 });
        equation(d, same(`${REENA_NOTE} − ${GROCERIES} = ${CHANGE}`), 1.6);
      },
      ['shop', 'change'],
      askAt(
        bi(`₹${REENA_NOTE} − ₹${GROCERIES} = ?`, `₹${REENA_NOTE} − ₹${GROCERIES} = ?`),
        same(`₹${CHANGE}`),
        [same(`₹${CHANGE + 10}`), same(`₹${CHANGE + 100}`)],
        1,
        bi(
          `Count up: 209 + 1 = 210, + 90 = 300, + 200 = 500. 1 + 90 + 200 = ${CHANGE}.`,
          `आगे गिनो: 209 + 1 = 210, + 90 = 300, + 200 = 500। 1 + 90 + 200 = ${CHANGE}।`,
        ),
      ),
    ),
    step(
      'piggy',
      bi(
        `Shireen has ₹${SHIREEN.start} in her piggy bank and puts in ₹${SHIREEN.weekly} every week. After ${SHIREEN.weeks} weeks she has ₹${shireenAfter(
          SHIREEN.weeks,
        )}.`,
        `शिरीन की गुल्लक में ₹${SHIREEN.start} हैं, वह हर सप्ताह ₹${SHIREEN.weekly} डालती है। ${SHIREEN.weeks} सप्ताह बाद ₹${shireenAfter(
          SHIREEN.weeks,
        )} होंगे।`,
      ),
      d => {
        for (let w = 0; w <= SHIREEN.weeks; w++) {
          const x = 36 + w * 62;
          const top = 170 - shireenAfter(w) / 4.5;
          d.rect([x - 18, top], [x + 18, 170], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.25, at: 0.2 + w * 0.4 });
          d.text([x, top - 6], `₹${shireenAfter(w)}`, { size: 12, at: 0.3 + w * 0.4 });
          d.text([x, 188], w === 0 ? bi('now', 'अभी') : bi(`week ${w}`, `सप्ताह ${w}`), { size: 12, at: 0.3 + w * 0.4 });
        }
        d.line([10, 170], [310, 170], { role: 'ink', stroke: 2, at: 0.1 });
      },
      ['add', 'total'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Estimate and compare (p. 162-163).

const estimate: Lesson = {
  id: 'c3-maths-ch12-estimate',
  section: 'estimate',
  title: bi('Estimate and compare', 'अनुमान और तुलना'),
  steps: [
    step(
      'nearest',
      bi(
        `156 + 34 = ${total([156, 34])}. On the number line ${total([156, 34])} is nearer 200 than 100, so it is about 200.`,
        `156 + 34 = ${total([156, 34])}। संख्या-रेखा पर ${total([156, 34])}, 100 की बजाय 200 के पास है, तो लगभग 200।`,
      ),
      d => {
        const v = total([156, 34]);
        const nl = numberLine(d, { min: 100, max: 300, step: 10, x0: 20, x1: 300, y: 120, labelEvery: 5, at: 0.1, size: 13 });
        d.circle(nl.at(v), 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.8 });
        d.text([nl.at(v)[0] - 20, 96], same(v), { size: 14, role: 'accent', at: 0.9 });
        hop(d, nl.at(v), nl.at(nearestHundred(v)), `${nearestHundred(v) - v}`, 1.1, { height: 14 });
        hop(d, nl.at(v), nl.at(100), `${v - 100}`, 1.3, { below: true, height: 26, role: 'grid' });
        d.text([250, 196], bi(`about ${nearestHundred(v)}`, `लगभग ${nearestHundred(v)}`), { size: 14, role: 'primary', at: 1.6 });
      },
      ['number line', 'sum'],
      askAt(
        bi('205 + 215 is about how much?', '205 + 215 लगभग कितना है?'),
        same(nearestHundred(total([205, 215]))),
        [same(300), same(500)],
        1,
        bi('205 + 215 = 420, which is nearer 400 than 500.', '205 + 215 = 420, जो 500 की बजाय 400 के पास है।'),
      ),
    ),
    step(
      'compare',
      bi(
        'Compare without working out: 373 + 40 is more than 373 + 23. Both start at 373, and 40 is more than 23.',
        'बिना हल किए तुलना करो: 373 + 40, 373 + 23 से अधिक है। दोनों 373 से शुरू होते हैं और 40, 23 से अधिक है।',
      ),
      d => {
        COMPARE.slice(0, 4).forEach(([l, r], i) => {
          const y = 30 + i * 44;
          const leftMore = total(l) > total(r);
          box(d, 30, y, 110, 30, same(show(l)), { at: 0.2 + i * 0.4, size: 15 });
          box(d, 180, y, 110, 30, same(show(r)), { at: 0.2 + i * 0.4, size: 15 });
          d.poly(ellipse([leftMore ? 85 : 235, y + 15], 64, 20, 24), { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.4 });
        });
        d.text([160, 214], bi('ringed: the bigger one', 'घेरा: बड़ा वाला'), { size: 13, at: 2.2 });
      },
      ['more', 'add'],
      askAt(
        bi('Which is more: 800 − 8 or 700 − 8?', 'कौन अधिक है: 800 − 8 या 700 − 8?'),
        same('800 − 8'),
        [same('700 − 8')],
        0,
        bi('Both take away 8, and 800 starts bigger.', 'दोनों में 8 घटते हैं, और 800 बड़ा है।'),
      ),
    ),
    step(
      'equal',
      bi(
        'Some pairs are equal: 516 + 100 and 816 − 200 are both 616. Find the partner of each one.',
        'कुछ जोड़े बराबर हैं: 516 + 100 और 816 − 200 दोनों 616 हैं। हर एक का जोड़ीदार खोजो।',
      ),
      d => {
        EQUAL_PAIRS.forEach(([l, r], i) => {
          const y = 34 + i * 52;
          box(d, 20, y, 106, 30, same(show(l)), { at: 0.2 + i * 0.5, size: 15 });
          d.text([144, y + 21], '=', { size: 20, at: 0.4 + i * 0.5 });
          box(d, 162, y, 106, 30, same(show(r)), { at: 0.4 + i * 0.5, size: 15 });
          d.text([296, y + 21], same(total(l)), { size: 14, role: 'accent', at: 0.6 + i * 0.5 });
        });
      },
      ['equal', 'subtract'],
      askAt(
        bi('Which one equals 350 + 50?', '350 + 50 के बराबर कौन है?'),
        same('450 − 50'),
        [same('615 − 200'), same('400 + 15')],
        2,
        bi('350 + 50 = 400 and 450 − 50 = 400.', '350 + 50 = 400 और 450 − 50 = 400।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Number puzzles (p. 163-164).

/** Where each loop step's label sits: top, right, bottom and left edges. */
const LOOP_LABELS: Pt[] = [
  [160, 40],
  [266, 110],
  [160, 186],
  [52, 110],
];

function card(d: Draw, x: number, y: number, digit: number, at: number, hot = false): void {
  box(d, x, y, 26, 34, same(digit), { at, size: 18, hot });
}

const puzzles: Lesson = {
  id: 'c3-maths-ch12-puzzles',
  section: 'puzzles',
  title: bi('Number puzzles', 'संख्या पहेलियाँ'),
  steps: [
    step(
      'loop',
      bi(
        `Start at ${LOOP_START}. Add 3, add 7, take away 3, take away 7: you come back to ${LOOP_START}!`,
        `${LOOP_START} से शुरू करो। 3 जोड़ो, 7 जोड़ो, 3 घटाओ, 7 घटाओ: तुम फिर ${LOOP_START} पर आ जाते हो!`,
      ),
      d => {
        const stops = loopStops();
        const at: Pt[] = [
          [80, 50],
          [240, 50],
          [240, 160],
          [80, 160],
        ];
        stops.slice(0, 4).forEach((v, i) => {
          d.poly(ellipse(at[i] ?? [0, 0], 30, 18, 20), { role: 'ink', stroke: 2.5, fill: 'glow', fillOpacity: 0.6, at: 0.2 + i * 0.6 });
          d.text([(at[i] ?? [0, 0])[0], (at[i] ?? [0, 0])[1] + 6], String(v), { size: 16, at: 0.3 + i * 0.6 });
        });
        LOOP_STEPS.forEach((s, i) => {
          const a = at[i] ?? [0, 0];
          const b = at[(i + 1) % 4] ?? [0, 0];
          const ux = Math.sign(b[0] - a[0]);
          const uy = Math.sign(b[1] - a[1]);
          arrow(d, [a[0] + ux * 34, a[1] + uy * 22], [b[0] - ux * 34, b[1] - uy * 22], { role: 'primary', at: 0.5 + i * 0.6 });
          d.text(LOOP_LABELS[i] ?? [0, 0], s > 0 ? `+${s}` : `−${-s}`, { size: 15, role: 'primary', at: 0.6 + i * 0.6 });
        });
      },
      ['add', 'subtract'],
      askAt(
        bi(`${LOOP_START} + 3 + 7 = ?`, `${LOOP_START} + 3 + 7 = ?`),
        same(LOOP_START + 10),
        [same(LOOP_START + 37), same(LOOP_START + 4)],
        0,
        bi('3 + 7 = 10, so 120 + 10 = 130.', '3 + 7 = 10, तो 120 + 10 = 130।'),
      ),
    ),
    step(
      'sum',
      bi(
        `Make two 3-digit numbers with cards 0 to 5. For the biggest sum, put 5 and 4 in the hundreds: ${SUM_PAIR[0]} + ${SUM_PAIR[1]} = ${BIGGEST_SUM}.`,
        `0 से 5 तक के पत्तों से दो 3-अंकीय संख्याएँ बनाओ। सबसे बड़े योग के लिए 5 और 4 सैकड़े पर: ${SUM_PAIR[0]} + ${SUM_PAIR[1]} = ${BIGGEST_SUM}।`,
      ),
      d => {
        CARDS.forEach((c, i) => card(d, 70 + i * 32, 24, c, 0.1 + i * 0.1));
        SUM_PAIR.forEach((n, row) => {
          String(n)
            .split('')
            .forEach((ch, i) => card(d, 120 + i * 32, 80 + row * 44, Number(ch), 0.9 + row * 0.4 + i * 0.1, i === 0));
        });
        d.text([100, 150], '+', { size: 22, at: 1.4 });
        d.line([110, 166], [222, 166], { role: 'ink', stroke: 2.5, at: 1.6 });
        d.text([166, 192], same(BIGGEST_SUM), { size: 20, role: 'accent', at: 1.8 });
      },
      ['card', 'sum'],
    ),
    step(
      'difference',
      bi(
        `For the smallest difference, use hundreds next to each other: ${DIFF_PAIR[0]} − ${DIFF_PAIR[1]} = ${SMALLEST_DIFFERENCE}.`,
        `सबसे छोटे अंतर के लिए पास-पास के सैकड़े लो: ${DIFF_PAIR[0]} − ${DIFF_PAIR[1]} = ${SMALLEST_DIFFERENCE}।`,
      ),
      d => {
        DIFF_PAIR.forEach((n, row) => {
          String(n)
            .split('')
            .forEach((ch, i) => card(d, 120 + i * 32, 40 + row * 44, Number(ch), 0.2 + row * 0.4 + i * 0.1, i === 0));
        });
        d.text([100, 110], '−', { size: 22, at: 0.8 });
        d.line([110, 126], [222, 126], { role: 'ink', stroke: 2.5, at: 1 });
        d.text([166, 152], same(SMALLEST_DIFFERENCE), { size: 20, role: 'accent', at: 1.2 });
        d.text([160, 196], bi('3 hundreds and 2 hundreds are next to each other', '3 सैकड़े और 2 सैकड़े पास-पास'), { size: 13, at: 1.6 });
      },
      ['card', 'subtract'],
      askAt(
        bi('Which pair has the smaller difference?', 'किस जोड़े का अंतर छोटा है?'),
        same(`${DIFF_PAIR[0]} and ${DIFF_PAIR[1]}`),
        [same('501 and 432'), same('345 and 210')],
        1,
        bi(
          `${DIFF_PAIR[0]} − ${DIFF_PAIR[1]} = ${SMALLEST_DIFFERENCE}; 501 − 432 = 69; 345 − 210 = 135.`,
          `${DIFF_PAIR[0]} − ${DIFF_PAIR[1]} = ${SMALLEST_DIFFERENCE}; 501 − 432 = 69; 345 − 210 = 135।`,
        ),
      ),
    ),
  ],
};

const sections: Section[] = [
  { id: 'hops', title: bi('Number snakes', 'संख्या वाले साँप'), ref: '12' },
  { id: 'add-take', title: bi('Adding and taking away', 'जोड़ना और घटाना'), ref: '12' },
  { id: 'grid', title: bi('The number grid', 'संख्या जाल'), ref: '12' },
  { id: 'money', title: bi('Money', 'पैसे'), ref: '12' },
  { id: 'estimate', title: bi('Estimate and compare', 'अनुमान और तुलना'), ref: '12' },
  { id: 'puzzles', title: bi('Number puzzles', 'संख्या पहेलियाँ'), ref: '12' },
];

export const CHAPTER_12: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 12,
  topicId: 'class3.maths.12',
  title: chapterTitle(3, 'maths', 12),
  sections,
  lessons: [snakes, saplings, packing, gridLesson, exchange, pay, peter, estimate, puzzles],
};

/**
 * Picture lessons for Class 2 Maths, chapter 10: Fun at the Fair (money). Book: Joyful Mathematics, bejm110.pdf /
 * bhjm110.pdf. Lesson ids start with `c2-maths-ch10-`. Every amount is worked out from the prices and coins below
 * (`total`, `won`, `cost`); __tests__/lineart/class2/maths/chapter10.test.ts checks them against the book's answers.
 * The balloons' colours are always written as words and their prizes on the balloons, so nothing hangs on colour.
 */
import type { Draw } from '@/lineart/draw';
import { thing } from '@/lineart/gen/figures';
import { coin, hop, note, numPick, pick } from '@/lineart/gen/class2/maths/kit';
import { column, work } from '@/lineart/lessons/class2/maths/ch6';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const rs = (n: number): string => `₹${n}`;
const add = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------------------------------------------
// Spending at the fair.

/** Rupal's ₹50 and the three rides she takes (prices read from the coins and notes under each ride). */
export const RUPAL = { given: 50, rides: [10, 20, 15] };
/** Her friend counts up from what is left: rides, snacks, candies. */
export const FRIEND = { given: 50, left: 8, spends: [20, 20, 2] };
/** The book's own question: father gives ₹40 and ₹3 is left. */
export const YOUR_FAIR = { given: 40, left: 3 };
export const spent = (given: number, left: number): number => given - left;
/** Ride tickets (book): 2 tickets of ₹20, ₹30 in ₹10 tickets, 2 tickets of ₹15. */
export const TICKETS = { twenty: { price: 20, count: 2 }, ten: { price: 10, money: 30 }, fifteen: { price: 15, count: 2 } };

// ---------------------------------------------------------------------------------------------------
// Coins and notes.

export const COINS = [1, 2, 5, 10];
export const NOTES = [10, 20, 50, 100, 200, 500];
export const PAISE_IN_RUPEE = 100;
/** Old coins Tejal's grandmother shows her, in paise. */
export const OLD_COINS = [10, 20, 25, 50];
export const coinsForRupee = (paise: number): number => PAISE_IN_RUPEE / paise;

// ---------------------------------------------------------------------------------------------------
// Pop the balloon.

export type Colour = 'pink' | 'red' | 'blue' | 'yellow' | 'green';
export const PRIZE: Record<Colour, number> = { pink: 1, red: 2, blue: 5, yellow: 10, green: 20 };
export const COLOUR_NAME: Record<Colour, Bi> = {
  pink: cap('pink', 'गुलाबी'),
  red: cap('red', 'लाल'),
  blue: cap('blue', 'नीला'),
  yellow: cap('yellow', 'पीला'),
  green: cap('green', 'हरा'),
};
export const CHANCES = { count: 3, price: 10 };
export const won = (popped: readonly Colour[]): number => add(popped.map(c => PRIZE[c]));
/** The balloons Matru popped in the book's table. */
export const POPPED: Colour[][] = [
  ['red', 'pink'],
  ['red', 'green', 'red'],
  ['blue', 'blue', 'pink'],
  ['green', 'yellow'],
];
const BY_PRIZE: Colour[] = (Object.keys(PRIZE) as Colour[]).sort((a, b) => PRIZE[b] - PRIZE[a]);
/** Fewest balloons that win exactly `amount` (biggest prize first). */
export function toWin(amount: number): Colour[] {
  const out: Colour[] = [];
  let rest = amount;
  for (const c of BY_PRIZE) {
    while (rest >= PRIZE[c]) {
      out.push(c);
      rest -= PRIZE[c];
    }
  }
  return out;
}
/** The most money from `k` differently coloured balloons. */
export const best = (k: number): Colour[] => BY_PRIZE.slice(0, k);

// ---------------------------------------------------------------------------------------------------
// Paying an amount in different ways: how many of each coin or note.

export type Purse = Partial<Record<1 | 2 | 5 | 10 | 20 | 50, number>>;
export const total = (p: Purse): number => add(Object.entries(p).map(([v, n]) => Number(v) * (n ?? 0)));
/** The book's filled-in row for ₹54, and two more ways of our own. */
export const WAY_54: Purse = { 2: 2, 10: 3, 20: 1 };
export const WAY_54_B: Purse = { 50: 1, 2: 2 };
export const WAY_85: Purse = { 50: 1, 20: 1, 10: 1, 5: 1 };
const purseText = (p: Purse): string =>
  (Object.entries(p) as Array<[string, number]>)
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .flatMap(([v, n]) => Array.from({ length: n }, () => rs(Number(v))))
    .join(' + ');

// ---------------------------------------------------------------------------------------------------
// Let us buy.

export type Item = 'ball' | 'balloon' | 'notebook' | 'curd' | 'pencil' | 'biscuits' | 'bottle' | 'crayons' | 'oranges' | 'pen' | 'mug' | 'milk' | 'car';
export const PRICE: Record<Item, number> = { ball: 20, balloon: 10, notebook: 15, curd: 28, pencil: 3, biscuits: 5, bottle: 55, crayons: 20, oranges: 30, pen: 10, mug: 10, milk: 32, car: 15 };
export const ITEM_NAME: Record<Item, Bi> = {
  ball: cap('ball', 'गेंद'),
  balloon: cap('balloon', 'गुब्बारा'),
  notebook: cap('notebook', 'कॉपी'),
  curd: cap('curd', 'दही'),
  pencil: cap('pencil', 'पेंसिल'),
  biscuits: cap('biscuits', 'बिस्किट'),
  bottle: cap('bottle', 'बोतल'),
  crayons: cap('crayons', 'क्रेयॉन'),
  oranges: cap('oranges', 'संतरे'),
  pen: cap('pen', 'पेन'),
  mug: cap('mug', 'मग'),
  milk: cap('milk', 'दूध'),
  car: cap('toy car', 'खिलौना कार'),
};
export const cost = (items: readonly Item[]): number => add(items.map(i => PRICE[i]));
/** The book's three baskets and the money in hand for each. */
export const BASKETS: Array<{ items: Item[]; have: number[] }> = [
  { items: ['notebook', 'curd'], have: [10, 20] },
  { items: ['oranges', 'mug'], have: [50, 5] },
  { items: ['crayons', 'ball', 'bottle'], have: [20, 10, 10] },
];
/** Positive: money left; negative: money still needed. */
export const balance = (b: { items: Item[]; have: number[] }): number => add(b.have) - cost(b.items);

/** The book's word problems and sums. */
export const STORIES = { jayant: [25, 40], kanika: [43, 14], vivek: [30, 60], ajay: [58, 48] } as const;
export const SUMS: Array<[number, number]> = [
  [18, 32],
  [15, 27],
  [47, 50],
  [22, 35],
];

const SECTION = { spend: 'spend', money: 'money', game: 'game', pay: 'pay', buy: 'buy' } as const;

// ---------------------------------------------------------------------------------------------------
// Drawing pieces.

/** A price written as a coin (under ₹20) or a note. */
function money(d: Draw, c: Pt, v: number, at: number, big = false): void {
  if (COINS.includes(v) && v < 20) {
    coin(d, c, big ? 20 : 16, rs(v), { at });
  } else {
    note(d, c, big ? 60 : 50, rs(v), { at });
  }
}

/** An old paise coin: its number on the coin and "paise" written under it. */
function paiseCoin(d: Draw, c: Pt, r: number, p: number, at: number): void {
  coin(d, c, r, String(p), { at });
  d.text([c[0], c[1] + r + 14], cap('paise', 'पैसे'), { size: 12, at: at + 0.1 });
}

function ride(d: Draw, kind: number, c: Pt, at: number): void {
  const [x, y] = c;
  if (kind === 0) {
    // A merry-go-round: roof, pole, floor and two seats.
    d.poly(
      [
        [x - 34, y - 14],
        [x, y - 40],
        [x + 34, y - 14],
      ],
      { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at },
    );
    d.line([x, y - 14], [x, y + 30], { role: 'ink', stroke: 3, at: at + 0.1 });
    d.rect([x - 34, y + 30], [x + 34, y + 36], { role: 'ink', stroke: 2, at: at + 0.1 });
    [-22, 22].forEach(dx => {
      d.line([x + dx, y - 14], [x + dx, y + 8], { role: 'ink', stroke: 1.5, at: at + 0.2 });
      d.rect([x + dx - 7, y + 8], [x + dx + 7, y + 16], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.4, at: at + 0.2 });
    });
  } else if (kind === 1) {
    // A toy train: engine and two coaches.
    d.rect([x - 40, y - 4], [x - 14, y + 20], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at });
    d.rect([x - 36, y - 20], [x - 26, y - 4], { role: 'ink', stroke: 2, at });
    [-10, 16].forEach(dx => d.rect([x + dx, y], [x + dx + 22, y + 20], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: at + 0.1 }));
    [-34, -20, -4, 10, 22, 36].forEach(dx => d.circle([x + dx, y + 24], 4, { role: 'ink', stroke: 2, at: at + 0.2 }));
  } else {
    // A giant wheel: wheel, spokes, stand and seats.
    d.circle([x, y - 6], 30, { role: 'ink', stroke: 2.5, at });
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 4;
      d.line([x - 30 * Math.cos(a), y - 6 - 30 * Math.sin(a)], [x + 30 * Math.cos(a), y - 6 + 30 * Math.sin(a)], { role: 'grid', stroke: 1.5, at: at + 0.1 });
    }
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      d.circle([x + 30 * Math.cos(a), y - 6 + 30 * Math.sin(a)], 4, { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.6, at: at + 0.2 });
    }
    d.path(
      [
        [x - 20, y + 36],
        [x, y - 6],
        [x + 20, y + 36],
      ],
      { role: 'ink', stroke: 2.5, at: at + 0.1 },
    );
  }
}

/** A balloon with its prize written on it and its colour named under the string. */
export function balloon(d: Draw, c: Pt, colour: Colour, at: number, r = 16, name = true): void {
  const [x, y] = c;
  d.poly(
    Array.from({ length: 20 }, (_, i) => {
      const t = (i / 20) * 2 * Math.PI;
      return [x + r * Math.sin(t), y - r * 1.15 * Math.cos(t)] as Pt;
    }),
    { role: 'ink', stroke: 2, fill: colour === 'green' || colour === 'blue' ? 'primary' : 'accent', fillOpacity: 0.25, at },
  );
  d.line([x, y + r * 1.15], [x, y + r * 1.15 + 14], { role: 'ink', stroke: 1.2, at: at + 0.1 });
  d.text([x, y + 5], rs(PRIZE[colour]), { size: 12, at: at + 0.1 });
  if (name) {
    d.text([x, y + r * 1.15 + 28], COLOUR_NAME[colour], { size: 12, at: at + 0.2 });
  }
}

/** A row of popped balloons and what they win. */
function poppedRow(d: Draw, popped: readonly Colour[], y: number, at: number): void {
  popped.forEach((c, i) => balloon(d, [160 + (i - (popped.length - 1) / 2) * 56, y], c, at + i * 0.2, 15));
  d.text([160, y + 72], `${popped.map(c => PRIZE[c]).join(' + ')} = ${rs(won(popped))}`, { size: 18, role: 'primary', at: at + popped.length * 0.2 + 0.2 });
}

/** A price tag hanging from a string, centred at c. */
function tag(d: Draw, c: Pt, v: number, at: number): void {
  d.rect([c[0] - 18, c[1] - 10], [c[0] + 18, c[1] + 10], { role: 'ink', stroke: 1.8, fill: 'tint', fillOpacity: 0.8, at });
  d.text([c[0], c[1] + 5], rs(v), { size: 13, at: at + 0.1 });
}

function itemPicture(d: Draw, item: Item, c: Pt, at: number): void {
  const [x, y] = c;
  if (item === 'notebook') {
    thing(d, 'book', { at: c, size: 26, start: at });
  } else if (item === 'curd') {
    thing(d, 'bowl', { at: c, size: 26, start: at });
  } else if (item === 'mug') {
    thing(d, 'glass', { at: c, size: 26, start: at });
  } else if (item === 'ball' || item === 'bottle' || item === 'pencil') {
    thing(d, item, { at: c, size: 26, start: at });
  } else if (item === 'crayons') {
    for (let k = 0; k < 4; k++) {
      d.rect([x - 16 + k * 8, y - 14], [x - 10 + k * 8, y + 14], { role: k % 2 ? 'primary' : 'accent', stroke: 1.5, fill: k % 2 ? 'primary' : 'accent', fillOpacity: 0.4, at: at + k * 0.05 });
    }
  } else {
    // A net of oranges.
    [
      [-9, 6],
      [9, 6],
      [0, -8],
      [-12, -6],
      [12, -6],
    ].forEach(([dx, dy], k) => d.circle([x + (dx ?? 0), y + (dy ?? 0)], 7, { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.35, at: at + k * 0.05 }));
  }
}

/** One basket from the shop: the items with tags, what they cost, the money in hand and the difference. */
function basketPicture(d: Draw, b: { items: Item[]; have: number[] }, at: number): void {
  const n = b.items.length;
  b.items.forEach((it, i) => {
    const x = 160 + (i - (n - 1) / 2) * 90;
    itemPicture(d, it, [x, 46], at + i * 0.3);
    tag(d, [x, 86], PRICE[it], at + i * 0.3 + 0.2);
  });
  d.text([160, 124], `${b.items.map(i => rs(PRICE[i])).join(' + ')} = ${rs(cost(b.items))}`, { size: 16, role: 'accent', at: at + n * 0.3 + 0.2 });
  d.text([50, 168], cap('you have', 'आपके पास'), { size: 13, at: at + n * 0.3 + 0.5 });
  b.have.forEach((v, i) => money(d, [118 + i * 62, 164], v, at + n * 0.3 + 0.6 + i * 0.15));
  const left = balance(b);
  d.text([160, 222], left >= 0 ? cap(`${rs(left)} left`, `${rs(left)} बचे`) : cap(`${rs(-left)} more needed`, `${rs(-left)} और चाहिए`), { size: 18, role: 'primary', at: at + n * 0.3 + 1.2 });
}

/** Two bars: a has `a`, b has `a + more` (Kanika has ₹14 more than Meera). */
function moreBars(d: Draw, a: number, more: number, who: [Bi, Bi], at: number): void {
  const k = 2.4;
  d.text([40, 64], who[0], { size: 13, at });
  d.rect([80, 50], [80 + a * k, 74], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at, dur: 0.3 });
  d.text([80 + (a * k) / 2, 67], rs(a), { size: 13, at: at + 0.2 });
  d.text([40, 124], who[1], { size: 13, at: at + 0.5 });
  d.rect([80, 110], [80 + a * k, 134], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: at + 0.5, dur: 0.3 });
  d.rect([80 + a * k, 110], [80 + (a + more) * k, 134], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: at + 0.9, dur: 0.3 });
  d.text([80 + (a * k) / 2, 127], rs(a), { size: 13, at: at + 0.7 });
  d.text([80 + (a + more / 2) * k, 127], rs(more), { size: 12, role: 'primary', at: at + 1.1 });
  d.text([160, 190], `${a} + ${more} = ${rs(a + more)}`, { size: 20, role: 'primary', at: at + 1.5 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const rupal: Lesson = {
  id: 'c2-maths-ch10-rupal',
  section: SECTION.spend,
  title: cap('Rupal at the fair', 'मेले में रूपल'),
  steps: [
    step(
      'rides',
      cap(`Rupal has ${rs(RUPAL.given)}. The rides cost ${RUPAL.rides.map(rs).join(', ')}.`, `रूपल के पास ${rs(RUPAL.given)} हैं। झूलों के दाम ${RUPAL.rides.map(rs).join(', ')} हैं।`),
      d => {
        RUPAL.rides.forEach((v, i) => {
          const x = 60 + i * 100;
          ride(d, i, [x, 80], 0.1 + i * 0.5);
          money(d, [x, 170], v, 0.4 + i * 0.5, true);
        });
      },
      ['fair', 'price', 'coin'],
    ),
    step(
      'spent-left',
      cap(
        `She spends ${RUPAL.rides.join(' + ')} = ${rs(add(RUPAL.rides))}. ${rs(RUPAL.given)} − ${rs(add(RUPAL.rides))} = ${rs(spent(RUPAL.given, add(RUPAL.rides)))} is left.`,
        `वह ${RUPAL.rides.join(' + ')} = ${rs(add(RUPAL.rides))} खर्च करती है। ${rs(RUPAL.given)} − ${rs(add(RUPAL.rides))} = ${rs(spent(RUPAL.given, add(RUPAL.rides)))} बचे।`,
      ),
      d => {
        RUPAL.rides.forEach((v, i) => money(d, [50 + i * 70, 60], v, 0.1 + i * 0.3));
        d.text([260, 66], `= ${rs(add(RUPAL.rides))}`, { size: 20, role: 'accent', at: 1.1 });
        note(d, [70, 150], 70, rs(RUPAL.given), { at: 1.5 });
        d.text([128, 156], '−', { size: 22, at: 1.8 });
        d.text([170, 156], rs(add(RUPAL.rides)), { size: 20, role: 'accent', at: 1.9 });
        d.text([214, 156], '=', { size: 22, at: 2.1 });
        coin(d, [262, 150], 22, rs(spent(RUPAL.given, add(RUPAL.rides))), { at: 2.3 });
      },
      ['fair', 'subtract', 'coin'],
      numPick(cap('How much money is left with Rupal?', 'रूपल के पास कितने पैसे बचे?'), spent(RUPAL.given, add(RUPAL.rides)), [add(RUPAL.rides), 15], cap('50 − 45 = 5. ₹5 is left.', '50 − 45 = 5। ₹5 बचे।'), 2, rs),
    ),
    step(
      'count-up',
      cap(`Her friend has ${rs(FRIEND.left)} left. She counts up ${FRIEND.spends.join(', ')} to ${rs(FRIEND.given)}: she spent ${rs(add(FRIEND.spends))}.`, `मित्र के पास ${rs(FRIEND.left)} बचे। वह ${FRIEND.spends.join(', ')} जोड़कर ${rs(FRIEND.given)} तक गिनती है: खर्च ${rs(add(FRIEND.spends))}।`),
      d => {
        const x = (v: number): number => 30 + ((v - FRIEND.left) / (FRIEND.given - FRIEND.left)) * 260;
        d.line([20, 130], [300, 130], { role: 'ink', stroke: 2, at: 0.1 });
        const what = [cap('rides', 'झूले'), cap('snacks', 'खाना'), cap('candies', 'टॉफी')];
        let v = FRIEND.left;
        d.text([x(v), 152], rs(v), { size: 14, at: 0.2 });
        FRIEND.spends.forEach((s, i) => {
          hop(d, [x(v), 128], [x(v + s), 128], { label: `+${s}`, at: 0.5 + i * 0.6, height: s > 5 ? 26 : 14, size: 13 });
          v += s;
          // A short hop puts two points close together: write them apart.
          const short = s < 5;
          const nextShort = (FRIEND.spends[i + 1] ?? 99) < 5;
          d.text([x(v) + (short ? 14 : nextShort ? -14 : 0), 152], rs(v), { size: 14, at: 0.9 + i * 0.6 });
          d.text([short ? x(v) : (x(v - s) + x(v)) / 2, short ? 194 : 176], what[i] ?? cap('', ''), { size: 12, role: 'accent', at: 0.9 + i * 0.6 });
        });
        d.text([150, 226], `${FRIEND.spends.join(' + ')} = ${rs(add(FRIEND.spends))}`, { size: 20, role: 'primary', at: 2.6 });
      },
      ['add', 'fair', 'number'],
      numPick(
        cap(`You got ${rs(YOUR_FAIR.given)} and ${rs(YOUR_FAIR.left)} is left. How much did you spend?`, `आपको ${rs(YOUR_FAIR.given)} मिले और ${rs(YOUR_FAIR.left)} बचे। कितने खर्च किए?`),
        spent(YOUR_FAIR.given, YOUR_FAIR.left),
        [43, 33],
        cap('Count up from 3 to 40: 37.', '3 से 40 तक आगे गिनो: 37।'),
        0,
        rs,
      ),
    ),
  ],
};

const tickets: Lesson = {
  id: 'c2-maths-ch10-tickets',
  section: SECTION.spend,
  title: cap('Ride tickets', 'झूले के टिकट'),
  steps: [
    step(
      'two-tickets',
      cap(`One ticket costs ${rs(TICKETS.twenty.price)}. Two tickets cost ${rs(TICKETS.twenty.price)} + ${rs(TICKETS.twenty.price)} = ${rs(TICKETS.twenty.price * TICKETS.twenty.count)}.`, `एक टिकट ${rs(TICKETS.twenty.price)} का है। दो टिकट: ${rs(TICKETS.twenty.price)} + ${rs(TICKETS.twenty.price)} = ${rs(TICKETS.twenty.price * TICKETS.twenty.count)}।`),
      d => {
        ride(d, 1, [70, 90], 0.1);
        for (let i = 0; i < TICKETS.twenty.count; i++) {
          d.rect([150 + i * 80, 64], [214 + i * 80, 104], { role: 'ink', stroke: 2, dash: true, fill: 'tint', fillOpacity: 0.8, at: 0.6 + i * 0.4 });
          d.text([182 + i * 80, 90], rs(TICKETS.twenty.price), { size: 16, at: 0.7 + i * 0.4 });
        }
        d.text([222, 170], `${rs(TICKETS.twenty.price)} + ${rs(TICKETS.twenty.price)} = ${rs(TICKETS.twenty.price * TICKETS.twenty.count)}`, { size: 20, role: 'primary', at: 1.6 });
      },
      ['fair', 'price', 'add'],
    ),
    step(
      'how-many',
      cap(`With ${rs(TICKETS.ten.money)} you get ${TICKETS.ten.money / TICKETS.ten.price} tickets of ${rs(TICKETS.ten.price)}.`, `${rs(TICKETS.ten.money)} में ${rs(TICKETS.ten.price)} वाले ${TICKETS.ten.money / TICKETS.ten.price} टिकट आते हैं।`),
      d => {
        const n = TICKETS.ten.money / TICKETS.ten.price;
        for (let i = 0; i < n; i++) {
          d.rect([40 + i * 84, 60], [104 + i * 84, 100], { role: 'ink', stroke: 2, dash: true, fill: 'tint', fillOpacity: 0.8, at: 0.2 + i * 0.4 });
          d.text([72 + i * 84, 86], rs(TICKETS.ten.price), { size: 16, at: 0.3 + i * 0.4 });
        }
        d.text([160, 160], `${Array.from({ length: n }, () => TICKETS.ten.price).join(' + ')} = ${rs(TICKETS.ten.money)}`, { size: 20, role: 'primary', at: 0.4 + n * 0.4 });
      },
      ['fair', 'price', 'number'],
      numPick(cap(`What do 2 tickets of ${rs(TICKETS.fifteen.price)} cost?`, `${rs(TICKETS.fifteen.price)} वाले 2 टिकट कितने के?`), TICKETS.fifteen.price * TICKETS.fifteen.count, [25, 17], cap('15 + 15 = 30.', '15 + 15 = 30।'), 1, rs),
    ),
  ],
};

const coinsNotes: Lesson = {
  id: 'c2-maths-ch10-coins-notes',
  section: SECTION.money,
  title: cap('Coins and notes', 'सिक्के और नोट'),
  steps: [
    step(
      'notes-coins',
      cap('We pay with coins and notes. Coins: ₹1, ₹2, ₹5, ₹10. Notes: ₹10 up to ₹500.', 'हम सिक्कों और नोटों से पैसे देते हैं। सिक्के: ₹1, ₹2, ₹5, ₹10। नोट: ₹10 से ₹500 तक।'),
      d => {
        COINS.forEach((v, i) => coin(d, [52 + i * 72, 44], 22, rs(v), { at: 0.1 + i * 0.2 }));
        NOTES.forEach((v, i) => note(d, [60 + (i % 3) * 100, 120 + Math.floor(i / 3) * 70], 80, rs(v), { at: 1 + i * 0.2 }));
      },
      ['coin', 'number'],
    ),
    step(
      'paise',
      cap(`Old coins: 50 paise + 50 paise = ₹1. ${PAISE_IN_RUPEE} paise make ₹1.`, `पुराने सिक्के: 50 पैसे + 50 पैसे = ₹1। ${PAISE_IN_RUPEE} पैसे = 1 रुपया।`),
      d => {
        OLD_COINS.forEach((p, i) => paiseCoin(d, [52 + i * 72, 40], 22, p, 0.1 + i * 0.2));
        paiseCoin(d, [60, 160], 24, 50, 1.2);
        d.text([110, 166], '+', { size: 22, at: 1.4 });
        paiseCoin(d, [160, 160], 24, 50, 1.5);
        d.text([210, 166], '=', { size: 22, at: 1.7 });
        coin(d, [262, 160], 26, '₹1', { at: 1.9 });
      },
      ['coin', 'add', 'equal'],
    ),
    step(
      'make-a-rupee',
      cap(`${coinsForRupee(25)} coins of 25 paise make ₹1: 25 + 25 + 25 + 25 = 100 paise.`, `25 पैसे के ${coinsForRupee(25)} सिक्के ₹1 बनाते हैं: 25 + 25 + 25 + 25 = 100 पैसे।`),
      d => {
        [25, 20].forEach((p, row) => {
          const n = coinsForRupee(p);
          for (let i = 0; i < n; i++) {
            paiseCoin(d, [36 + i * 46, 56 + row * 96], 18, p, 0.1 + row * 1.2 + i * 0.15);
          }
          d.text([278, 62 + row * 96], '= ₹1', { size: 18, role: 'primary', at: 0.2 + row * 1.2 + n * 0.15 });
        });
      },
      ['coin', 'equal', 'number'],
      numPick(cap('How many 20 paise coins make ₹1?', '20 पैसे के कितने सिक्के ₹1 बनाते हैं?'), coinsForRupee(20), [4, 2], cap('20 + 20 + 20 + 20 + 20 = 100 paise.', '20 + 20 + 20 + 20 + 20 = 100 पैसे।'), 2),
    ),
  ],
};

const [P0, P1, P2] = [POPPED[0] ?? [], POPPED[1] ?? [], POPPED[2] ?? []];

const balloons: Lesson = {
  id: 'c2-maths-ch10-balloons',
  section: SECTION.game,
  title: cap('Pop the balloon', 'गुब्बारा फोड़ो'),
  steps: [
    step(
      'prizes',
      cap(`Pop the balloon! ${CHANCES.count} chances cost ${rs(CHANCES.price)}. Each colour wins a different prize.`, `गुब्बारा फोड़ो! ${rs(CHANCES.price)} में ${CHANCES.count} अवसर। हर रंग का इनाम अलग है।`),
      d => {
        (Object.keys(PRIZE) as Colour[]).forEach((c, i) => balloon(d, [40 + i * 60, 90], c, 0.1 + i * 0.3, 20));
      },
      ['game', 'fair', 'red', 'green', 'blue', 'yellow'],
    ),
    step(
      'popped',
      cap(
        `Red and pink win ${P0.map(c => PRIZE[c]).join(' + ')} = ${rs(won(P0))}. Red, green, red win ${P1.map(c => PRIZE[c]).join(' + ')} = ${rs(won(P1))}.`,
        `लाल और गुलाबी: ${P0.map(c => PRIZE[c]).join(' + ')} = ${rs(won(P0))}। लाल, हरा, लाल: ${P1.map(c => PRIZE[c]).join(' + ')} = ${rs(won(P1))}।`,
      ),
      d => {
        poppedRow(d, P0, 30, 0.1);
        poppedRow(d, P1, 136, 1.2);
      },
      ['game', 'add', 'red', 'green'],
      numPick(cap('Blue, blue and pink. How much does Matru win?', 'नीला, नीला और गुलाबी। मटरू कितना जीता?'), won(P2), [7, 10], cap('5 + 5 + 1 = 11.', '5 + 5 + 1 = 11।'), 1, rs),
    ),
    step(
      'make-17',
      cap(`To win ₹17, pop ${toWin(17).map(c => COLOUR_NAME[c].en).join(', ')}: ${toWin(17).map(c => PRIZE[c]).join(' + ')} = 17.`, `₹17 जीतने के लिए ${toWin(17).map(c => COLOUR_NAME[c].hi).join(', ')} फोड़ो: ${toWin(17).map(c => PRIZE[c]).join(' + ')} = 17।`),
      d => poppedRow(d, toWin(17), 80, 0.1),
      ['game', 'add', 'yellow', 'blue', 'red'],
    ),
    step(
      'most',
      cap(`The most from 3 different balloons: ${rs(won(best(3)))}. From 4: ${rs(won(best(4)))}.`, `3 अलग रंग के गुब्बारों से सबसे अधिक: ${rs(won(best(3)))}। 4 से: ${rs(won(best(4)))}।`),
      d => {
        poppedRow(d, best(3), 30, 0.1);
        poppedRow(d, best(4), 136, 1.2);
      },
      ['game', 'more', 'add'],
      numPick(cap('Green and yellow. How much is won?', 'हरा और पीला। कितना जीता?'), won(POPPED[3] ?? []), [12, 25], cap('20 + 10 = 30.', '20 + 10 = 30।'), 0, rs),
    ),
  ],
};

const pay: Lesson = {
  id: 'c2-maths-ch10-pay',
  section: SECTION.pay,
  title: cap('Pay in different ways', 'अलग-अलग तरीकों से दो'),
  steps: [
    step(
      'way-54',
      cap(`Pay ${rs(total(WAY_54))} with two ₹2 coins, three ₹10 notes and one ₹20 note.`, `${rs(total(WAY_54))} ऐसे दो: ₹2 के दो सिक्के, ₹10 के तीन नोट और ₹20 का एक नोट।`),
      d => {
        coin(d, [40, 60], 18, '₹2', { at: 0.1 });
        coin(d, [84, 60], 18, '₹2', { at: 0.2 });
        [0, 1, 2].forEach(i => note(d, [60 + i * 70, 130], 60, '₹10', { at: 0.5 + i * 0.2 }));
        note(d, [270, 130], 60, '₹20', { at: 1.2 });
        d.text([160, 200], `4 + 30 + 20 = ${rs(total(WAY_54))}`, { size: 20, role: 'primary', at: 1.6 });
      },
      ['coin', 'add', 'equal'],
    ),
    step(
      'another-way',
      cap(`Another way: ${purseText(WAY_54_B)} = ${rs(total(WAY_54_B))}.`, `दूसरा तरीका: ${purseText(WAY_54_B)} = ${rs(total(WAY_54_B))}।`),
      d => {
        note(d, [80, 90], 80, '₹50', { at: 0.1 });
        coin(d, [170, 90], 20, '₹2', { at: 0.5 });
        coin(d, [230, 90], 20, '₹2', { at: 0.7 });
        d.text([160, 180], `${purseText(WAY_54_B)} = ${rs(total(WAY_54_B))}`, { size: 20, role: 'primary', at: 1.1 });
      },
      ['coin', 'add', 'equal'],
      pick(cap('Which makes ₹85?', 'किससे ₹85 बनते हैं?'), cap(purseText(WAY_85), purseText(WAY_85)), [cap(purseText({ 50: 1, 20: 1, 10: 1 }), purseText({ 50: 1, 20: 1, 10: 1 })), cap(purseText({ 50: 1, 20: 1, 5: 1, 2: 1 }), purseText({ 50: 1, 20: 1, 5: 1, 2: 1 }))], cap('50 + 20 + 10 + 5 = 85.', '50 + 20 + 10 + 5 = 85।'), 1),
    ),
  ],
};

const B = (i: number) => BASKETS[i] ?? { items: [], have: [] };
const buy: Lesson = {
  id: 'c2-maths-ch10-buy',
  section: SECTION.buy,
  title: cap('Let us buy', 'आओ खरीदें'),
  steps: [
    step(
      'need-more',
      cap(`Notebook and curd cost ${rs(cost(B(0).items))}. You have ${rs(add(B(0).have))}: ${rs(-balance(B(0)))} more is needed.`, `कॉपी और दही ${rs(cost(B(0).items))} के। आपके पास ${rs(add(B(0).have))} हैं: ${rs(-balance(B(0)))} और चाहिए।`),
      d => basketPicture(d, B(0), 0.1),
      ['price', 'add', 'subtract'],
    ),
    step(
      'left-over',
      cap(`Oranges and a mug cost ${rs(cost(B(1).items))}. You have ${rs(add(B(1).have))}: ${rs(balance(B(1)))} is left.`, `संतरे और मग ${rs(cost(B(1).items))} के। आपके पास ${rs(add(B(1).have))} हैं: ${rs(balance(B(1)))} बचे।`),
      d => basketPicture(d, B(1), 0.1),
      ['price', 'orange', 'subtract'],
    ),
    step(
      'big-basket',
      cap(`Crayons, a ball and a bottle cost ${rs(cost(B(2).items))}. You have ${rs(add(B(2).have))}.`, `क्रेयॉन, गेंद और बोतल ${rs(cost(B(2).items))} के। आपके पास ${rs(add(B(2).have))} हैं।`),
      d => basketPicture(d, B(2), 0.1),
      ['price', 'ball', 'bottle'],
      numPick(cap(`They cost ${rs(cost(B(2).items))} and you have ${rs(add(B(2).have))}. How much more is needed?`, `दाम ${rs(cost(B(2).items))}, आपके पास ${rs(add(B(2).have))}। कितने और चाहिए?`), -balance(B(2)), [45, cost(B(2).items)], cap('95 − 40 = 55.', '95 − 40 = 55।'), 2, rs),
    ),
  ],
};

const S = STORIES;
const stories: Lesson = {
  id: 'c2-maths-ch10-stories',
  section: SECTION.buy,
  title: cap('Money stories', 'पैसों की कहानियाँ'),
  steps: [
    step(
      'jayant',
      cap(`Jayant spends ${rs(S.jayant[0])} on pens and ${rs(S.jayant[1])} on notebooks: ${rs(work(S.jayant[0], '+', S.jayant[1]))} in all.`, `जयंत ने पेन पर ${rs(S.jayant[0])} और कॉपियों पर ${rs(S.jayant[1])} खर्च किए: कुल ${rs(work(S.jayant[0], '+', S.jayant[1]))}।`),
      d => {
        column(d, S.jayant[0], '+', S.jayant[1], 50, 50, { at: 0.1, answer: true });
        thing(d, 'pencil', { at: [220, 80], size: 30, start: 0.3 });
        thing(d, 'book', { at: [220, 160], size: 30, start: 0.5 });
        d.text([270, 86], rs(S.jayant[0]), { size: 15, at: 0.4 });
        d.text([270, 166], rs(S.jayant[1]), { size: 15, at: 0.6 });
      },
      ['add', 'price'],
    ),
    step(
      'kanika',
      cap(`Meera has ${rs(S.kanika[0])}. Kanika has ${rs(S.kanika[1])} more: ${rs(work(S.kanika[0], '+', S.kanika[1]))}.`, `मीरा के पास ${rs(S.kanika[0])} हैं। कनिका के पास ${rs(S.kanika[1])} अधिक: ${rs(work(S.kanika[0], '+', S.kanika[1]))}।`),
      d => moreBars(d, S.kanika[0], S.kanika[1], [cap('Meera', 'मीरा'), cap('Kanika', 'कनिका')], 0.1),
      ['more', 'add'],
    ),
    step(
      'vivek',
      cap(`Bread costs ${rs(S.vivek[0])} and a chocolate ${rs(S.vivek[1])}. Vivek needs ${rs(work(S.vivek[0], '+', S.vivek[1]))}.`, `ब्रैड ${rs(S.vivek[0])} की और चॉकलेट ${rs(S.vivek[1])} की। विवेक को ${rs(work(S.vivek[0], '+', S.vivek[1]))} चाहिए।`),
      d => {
        column(d, S.vivek[0], '+', S.vivek[1], 50, 50, { at: 0.1, answer: true });
        tag(d, [230, 80], S.vivek[0], 0.3);
        d.text([230, 112], cap('bread', 'ब्रैड'), { size: 13, at: 0.4 });
        tag(d, [230, 150], S.vivek[1], 0.5);
        d.text([230, 182], cap('chocolate', 'चॉकलेट'), { size: 13, at: 0.6 });
      },
      ['add', 'price'],
    ),
    step(
      'ajay',
      cap(`Ajay has ${rs(S.ajay[0])} and spends ${rs(S.ajay[1])}. ${rs(work(S.ajay[0], '−', S.ajay[1]))} is left.`, `अजय के पास ${rs(S.ajay[0])} हैं, ${rs(S.ajay[1])} खर्च किए। ${rs(work(S.ajay[0], '−', S.ajay[1]))} बचे।`),
      d => {
        column(d, S.ajay[0], '−', S.ajay[1], 50, 50, { at: 0.1, answer: true });
        coin(d, [240, 120], 26, rs(work(S.ajay[0], '−', S.ajay[1])), { at: 1.6 });
      },
      ['subtract', 'coin'],
      numPick(cap(`What is ${rs(SUMS[0]?.[0] ?? 0)} + ${rs(SUMS[0]?.[1] ?? 0)}?`, `${rs(SUMS[0]?.[0] ?? 0)} + ${rs(SUMS[0]?.[1] ?? 0)} कितने?`), add(SUMS[0] ?? []), [40, 41], cap('18 + 32: 8 + 2 = 10, so 40 + 10 = 50.', '18 + 32: 8 + 2 = 10, तो 40 + 10 = 50।'), 1, rs),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 10,
  topicId: 'class2.maths.10',
  title: chapterTitle(2, 'maths', 10),
  sections: [
    { id: SECTION.spend, title: cap('Spending at the fair', 'मेले में खर्च'), ref: '10' },
    { id: SECTION.money, title: cap('Coins and notes', 'सिक्के और नोट'), ref: '10' },
    { id: SECTION.game, title: cap('Pop the balloon', 'गुब्बारा फोड़ो'), ref: '10' },
    { id: SECTION.pay, title: cap('Paying in ways', 'पैसे देने के तरीके'), ref: '10' },
    { id: SECTION.buy, title: cap('Let us buy', 'आओ खरीदें'), ref: '10' },
  ],
  lessons: [rupal, tickets, coinsNotes, balloons, pay, buy, stories],
};

/**
 * Picture lessons for Class 4 Maths, chapter 3: Patterns Around Us (हमारे चारों ओर पैटर्न (प्रतिरूप)). Book: Maths
 * Mela, demm103.pdf / dhmm103.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start
 * with `c4-maths-ch3-`. Test: __tests__/lineart/class4/maths/chapter3.test.ts.
 *
 * Hindi words are the Hindi book's: पैटर्न (प्रतिरूप), शीर्ष दृश्य, नारियल के वृक्ष, कप, ट्रे (थाली), लड्डू, पेड़ा,
 * खेल-मुद्रा, धनराशि, युग्म, सम संख्या, विषम संख्या, अंक, 2-अंकीय, पहाड़ा, लगातार संख्याएँ.
 * As in the book, even numbers sit in squares and odd numbers in circles, so shape (not colour) tells them apart.
 */
import type { Draw } from '@/lineart/draw';
import { askAt, bi, box, same } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

export const isEven = (n: number): boolean => n % 2 === 0;
export const PARITY: Record<'odd' | 'even', Bi> = {
  odd: bi('odd', 'विषम'),
  even: bi('even', 'सम'),
};
export const parityOf = (n: number): Bi => (isEven(n) ? PARITY.even : PARITY.odd);

/** A number in a square (even) or a circle (odd), as the book marks them. */
export function tagged(d: Draw, c: Pt, n: number, at: number, size = 14): void {
  const r = size * 0.85 + String(n).length * 2;
  if (isEven(n)) d.rect([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.4, at });
  else d.circle(c, r, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.4, at });
  d.text([c[0], c[1] + size * 0.36], String(n), { size, at });
}

// ---------------------------------------------------------------------------------------------------
// Money drawings (our own; plain lines and the ₹ sign).

export type Rupees = 1 | 2 | 5 | 10 | 20;
export function coin(d: Draw, c: Pt, value: Rupees, at: number, r = 15): void {
  d.circle(c, r, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: value === 1 || value === 2 ? 0.1 : 0.35, at });
  if (value === 10 || value === 20) d.circle(c, r * 0.84, { role: 'ink', stroke: 1.2, at });
  d.text([c[0], c[1] + 4.5], `₹${value}`, { size: 12, at });
}
export function note(d: Draw, c: Pt, value: Rupees, at: number, upright = false): void {
  const [w, h] = upright ? [24, 50] : [50, 24];
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at });
  d.text([c[0], c[1] + 4.5], `₹${value}`, { size: 13, at });
}

// ---------------------------------------------------------------------------------------------------
// Gundappa's coconut trees (p. 34): 3 × 3 blocks of 3 × 3 trees, seen from the top.

export const TREES = { blocks: 3, perSide: 3 } as const;
export const treeCount = (TREES.blocks * TREES.perSide) ** 2;
export const perBlock = TREES.perSide ** 2;
export const COCONUTS_EACH = 5;
export const coconutCount = treeCount * COCONUTS_EACH;

function orchard(d: Draw, at: number, hotBlock?: number): void {
  const gap = 15;
  const blockGap = 12;
  const side = TREES.perSide * gap;
  for (let bi2 = 0; bi2 < TREES.blocks ** 2; bi2++) {
    const bx = 24 + (bi2 % TREES.blocks) * (side + blockGap);
    const by = 32 + Math.floor(bi2 / TREES.blocks) * (side + blockGap);
    if (hotBlock !== undefined && bi2 <= hotBlock) d.rect([bx - 2, by - 2], [bx + side + 2, by + side + 2], { role: 'accent', stroke: 2.5, at: at + 0.4 + bi2 * 0.25 });
    for (let k = 0; k < perBlock; k++) {
      const c: Pt = [bx + (k % TREES.perSide) * gap + gap / 2, by + Math.floor(k / TREES.perSide) * gap + gap / 2];
      d.circle(c, 5, { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.5, at });
    }
  }
}

const trees: Lesson = {
  id: 'c4-maths-ch3-trees',
  section: 'count',
  title: bi('Coconut trees from the top', 'ऊपर से नारियल के वृक्ष'),
  steps: [
    step(
      'top',
      bi('This is Gundappa’s land seen from the top. Each dot is one coconut tree. The trees stand in blocks.', 'यह ऊपर से दिखती गुंडप्पा की भूमि है। हर बिंदु एक नारियल का वृक्ष है। वृक्ष खंडों में लगे हैं।'),
      d => {
        orchard(d, 0.2);
        d.text([258, 100], bi('top view', 'शीर्ष दृश्य'), { size: 14, role: 'accent', at: 1 });
      },
      ['coconut', 'top view'],
    ),
    step(
      'blocks',
      bi(`Each block has ${TREES.perSide} rows of ${TREES.perSide}: ${perBlock} trees. There are ${TREES.blocks ** 2} blocks. Count in nines.`, `हर खंड में ${TREES.perSide}-${TREES.perSide} की ${TREES.perSide} पंक्तियाँ: ${perBlock} वृक्ष। कुल ${TREES.blocks ** 2} खंड हैं। नौ-नौ करके गिनो।`),
      d => {
        orchard(d, 0.1, TREES.blocks ** 2 - 1);
        const nines = Array.from({ length: TREES.blocks ** 2 }, (_, i) => (i + 1) * perBlock);
        nines.forEach((n, i) => d.text([258, 34 + i * 20], String(n), { size: 14, role: i === nines.length - 1 ? 'accent' : 'ink', at: 0.5 + i * 0.25 }));
      },
      ['coconut', 'count maths'],
      askAt(
        bi('How many coconut trees does Gundappa have?', 'गुंडप्पा के पास कितने नारियल के वृक्ष हैं?'),
        same(treeCount),
        [same(treeCount - perBlock), same(perBlock * TREES.blocks)],
        2,
        bi(`${TREES.blocks ** 2} blocks of ${perBlock} make ${treeCount}.`, `${perBlock}-${perBlock} के ${TREES.blocks ** 2} खंड: ${treeCount}।`),
      ),
    ),
    step(
      'coconuts',
      bi(`He picks ${COCONUTS_EACH} coconuts from every tree. 80 trees give 400, and 1 more tree gives 5. Total ${coconutCount}.`, `वह हर वृक्ष से ${COCONUTS_EACH} नारियल तोड़ता है। 80 वृक्षों से 400, और 1 वृक्ष से 5। कुल ${coconutCount}।`),
      d => {
        for (let k = 0; k < COCONUTS_EACH; k++) d.circle([60 + k * 26, 60], 10, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 0.2 + k * 0.15 });
        d.text([240, 66], bi('1 tree: 5', '1 वृक्ष: 5'), { size: 15, at: 1 });
        box(d, 30, 100, 260, 34, `80 × 5 = ${80 * COCONUTS_EACH}`, { at: 1.6, size: 16 });
        box(d, 30, 142, 260, 34, `1 × 5 = ${COCONUTS_EACH}`, { at: 2.2, size: 16 });
        d.text([160, 208], `${80 * COCONUTS_EACH} + ${COCONUTS_EACH} = ${coconutCount}`, { size: 18, role: 'accent', at: 2.8 });
      },
      ['coconut', 'tree'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Muniamma's cups (p. 34): six stacks, counted in the book's picture.

export const CUPS = [11, 10, 9, 9, 10, 11] as const;
export const cupTotal = CUPS.reduce((a, b) => a + b, 0);
export const evenedOut = cupTotal / CUPS.length;

function cupStacks(d: Draw, stacks: readonly number[], at: number, moved = false): void {
  stacks.forEach((n, i) => {
    const x = 34 + i * 46;
    for (let k = 0; k < n; k++) {
      const y = 196 - k * 13;
      d.poly(
        [
          [x - 15, y - 10],
          [x + 15, y - 10],
          [x + 11, y],
          [x - 11, y],
        ],
        { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: moved && k === n - 1 && CUPS[i] !== n ? 0.9 : 0.3, at: at + i * 0.1 },
      );
    }
    d.text([x, 216], String(n), { size: 14, at: at + 0.6 });
  });
}

const cups: Lesson = {
  id: 'c4-maths-ch3-cups',
  section: 'count',
  title: bi('Muniamma’s cups', 'मुनिअम्मा के कप'),
  steps: [
    step(
      'stacks',
      bi(`Muniamma stacks her cups in a pattern: ${CUPS.join(', ')}. The tall stacks are at the ends.`, `मुनिअम्मा अपने कप एक पैटर्न में रखती है: ${CUPS.join(', ')}। ऊँचे ढेर किनारों पर हैं।`),
      d => cupStacks(d, CUPS, 0.2),
      ['cup', 'pattern'],
    ),
    step(
      'even-out',
      bi(`Move the top cup of each 11-stack onto a 9-stack. Now every stack has ${evenedOut} cups.`, `11 वाले हर ढेर का ऊपरी कप 9 वाले ढेर पर रखो। अब हर ढेर में ${evenedOut} कप हैं।`),
      d => cupStacks(d, CUPS.map(() => evenedOut), 0.2, true),
      ['cup', 'equal'],
    ),
    step(
      'total',
      bi(`${CUPS.length} stacks of ${evenedOut} make ${cupTotal} cups.`, `${evenedOut}-${evenedOut} के ${CUPS.length} ढेर: ${cupTotal} कप।`),
      d => {
        cupStacks(d, CUPS.map(() => evenedOut), 0.1);
        d.text([160, 40], `${CUPS.length} × ${evenedOut} = ${cupTotal}`, { size: 18, role: 'accent', at: 0.8 });
      },
      ['cup', 'count maths'],
      askAt(
        bi('How many cups are there?', 'कुल कितने कप हैं?'),
        same(cupTotal),
        [same(cupTotal - 6), same(cupTotal + 4)],
        1,
        bi(`11 + 10 + 9 + 9 + 10 + 11 = ${cupTotal}.`, `11 + 10 + 9 + 9 + 10 + 11 = ${cupTotal}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Laddoos and pedas on trays (p. 34), counted in the book's picture: 3 trays alike.

export const TRAY = { arm: 3, trays: 3 } as const;
export const laddoosPerTray = 4 * TRAY.arm;
export const pedasPerTray = 4 * TRAY.arm + 1;
export const laddooTotal = laddoosPerTray * TRAY.trays;
export const pedaTotal = pedasPerTray * TRAY.trays;

function laddoo(d: Draw, c: Pt, at: number): void {
  d.circle(c, 7, { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.7, at });
  d.line([c[0] - 4, c[1] - 4], [c[0] + 4, c[1] + 4], { role: 'ink', stroke: 1.2, at });
  d.line([c[0] - 4, c[1] + 4], [c[0] + 4, c[1] - 4], { role: 'ink', stroke: 1.2, at });
}
function peda(d: Draw, c: Pt, at: number): void {
  d.circle(c, 7, { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.2, at });
  d.circle(c, 2, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
}

function tray(d: Draw, cx: number, cy: number, at: number, stacked: boolean): void {
  const s = 18;
  const half = (TRAY.arm + 0.8) * s;
  if (stacked)
    for (let k = TRAY.trays - 1; k > 0; k--) d.rect([cx - half - k * 7, cy - half + k * 7], [cx + half - k * 7, cy + half + k * 7], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at });
  d.rect([cx - half, cy - half], [cx + half, cy + half], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at });
  peda(d, [cx, cy], at + 0.2);
  for (let k = 1; k <= TRAY.arm; k++) {
    [
      [k, 0],
      [-k, 0],
      [0, k],
      [0, -k],
    ].forEach(([dx, dy]) => peda(d, [cx + (dx ?? 0) * s, cy + (dy ?? 0) * s], at + 0.2 + k * 0.1));
    [
      [k, k],
      [-k, k],
      [k, -k],
      [-k, -k],
    ].forEach(([dx, dy]) => laddoo(d, [cx + (dx ?? 0) * s, cy + (dy ?? 0) * s], at + 0.6 + k * 0.1));
  }
}

const trays: Lesson = {
  id: 'c4-maths-ch3-trays',
  section: 'count',
  title: bi('Laddoos and pedas', 'लड्डू और पेड़े'),
  steps: [
    step(
      'one-tray',
      bi(`On one tray the pedas make a plus sign: ${pedasPerTray}. The laddoos make a cross: 4 arms of ${TRAY.arm}, so ${laddoosPerTray}.`, `एक ट्रे में पेड़े धन का चिह्न बनाते हैं: ${pedasPerTray}। लड्डू गुणा का चिह्न: ${TRAY.arm}-${TRAY.arm} की 4 भुजाएँ, यानी ${laddoosPerTray}।`),
      d => {
        tray(d, 110, 120, 0.2, false);
        laddoo(d, [230, 90], 1.2);
        d.text([248, 95], bi(`laddoo ${laddoosPerTray}`, `लड्डू ${laddoosPerTray}`), { size: 14, anchor: 'start', at: 1.2 });
        peda(d, [230, 140], 1.4);
        d.text([248, 145], bi(`peda ${pedasPerTray}`, `पेड़ा ${pedasPerTray}`), { size: 14, anchor: 'start', at: 1.4 });
      },
      ['sweets', 'pattern'],
    ),
    step(
      'three-trays',
      bi(`${TRAY.trays} trays are alike and stacked. Laddoos: ${laddoosPerTray} × ${TRAY.trays} = ${laddooTotal}. Pedas: ${pedasPerTray} × ${TRAY.trays} = ${pedaTotal}.`, `${TRAY.trays} ट्रे एक जैसी हैं और एक के ऊपर एक रखी हैं। लड्डू: ${laddoosPerTray} × ${TRAY.trays} = ${laddooTotal}। पेड़े: ${pedasPerTray} × ${TRAY.trays} = ${pedaTotal}।`),
      d => {
        tray(d, 120, 110, 0.2, true);
        d.text([262, 90], `${laddooTotal}`, { size: 18, role: 'accent', at: 1.4 });
        laddoo(d, [238, 84], 1.4);
        d.text([262, 140], `${pedaTotal}`, { size: 18, role: 'accent', at: 1.6 });
        peda(d, [238, 134], 1.6);
      },
      ['sweets', 'count maths'],
      askAt(
        bi(`How many laddoos are on the ${TRAY.trays} trays?`, `${TRAY.trays} ट्रे में कुल कितने लड्डू हैं?`),
        same(laddooTotal),
        [same(laddoosPerTray), same(pedaTotal)],
        0,
        bi(`${laddoosPerTray} on each tray, ${TRAY.trays} trays: ${laddooTotal}.`, `हर ट्रे में ${laddoosPerTray}, ${TRAY.trays} ट्रे: ${laddooTotal}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Patterns with money (p. 35). Pattern A is as printed. In pattern B the 4 grey corner coins cannot be read in the
// book; they are taken as ₹1 (see the notes).

export const MONEY_A: ReadonlyArray<readonly [Rupees, number]> = [
  [5, 4],
  [10, 4],
  [20, 1],
];
export const MONEY_B: ReadonlyArray<readonly [Rupees, number]> = [
  [10, 6],
  [5, 8],
  [1, 4],
];
export const moneyTotal = (m: ReadonlyArray<readonly [Rupees, number]>): number => m.reduce((s, [v, n]) => s + v * n, 0);
export const SHOW_36: readonly Rupees[] = [10, 10, 10, 5, 1];

export function patternA(d: Draw, cx: number, cy: number, at: number): void {
  const R = 56;
  coin(d, [cx, cy], 20, at);
  [0, 90, 180, 270].forEach((a, i) => coin(d, [cx + R * Math.cos((a * Math.PI) / 180), cy - R * Math.sin((a * Math.PI) / 180)], 5, at + 0.3 + i * 0.1));
  [45, 135, 225, 315].forEach((a, i) => coin(d, [cx + R * 0.72 * Math.cos((a * Math.PI) / 180), cy - R * 0.72 * Math.sin((a * Math.PI) / 180)], 10, at + 0.8 + i * 0.1));
}

function patternB(d: Draw, at: number): void {
  [
    [116, 50],
    [176, 50],
    [116, 180],
    [176, 180],
  ].forEach(([x, y], i) => note(d, [x ?? 0, y ?? 0], 10, at + i * 0.1));
  note(d, [62, 115], 10, at + 0.4, true);
  note(d, [230, 115], 10, at + 0.5, true);
  for (let k = 0; k < 8; k++) coin(d, [101 + (k % 4) * 30, 100 + Math.floor(k / 4) * 30], 5, at + 0.8 + k * 0.05, 13);
  [
    [62, 50],
    [230, 50],
    [62, 180],
    [230, 180],
  ].forEach(([x, y], i) => coin(d, [x ?? 0, y ?? 0], 1, at + 1.3 + i * 0.1));
}

const money: Lesson = {
  id: 'c4-maths-ch3-money',
  section: 'money',
  title: bi('Patterns with money', 'रुपये-पैसों के पैटर्न'),
  steps: [
    step(
      'pattern-a',
      bi(`Shirley’s pattern: four ₹5 coins, four ₹10 coins and one ₹20 coin. 20 + 40 + 20 = ₹${moneyTotal(MONEY_A)}.`, `शर्ली का पैटर्न: ₹5 के चार, ₹10 के चार और ₹20 का एक सिक्का। 20 + 40 + 20 = ₹${moneyTotal(MONEY_A)}।`),
      d => {
        patternA(d, 110, 115, 0.2);
        MONEY_A.forEach(([v, n], i) => d.text([258, 70 + i * 26], `${n} × ₹${v} = ₹${n * v}`, { size: 14, at: 1.4 + i * 0.3 }));
        d.text([258, 160], `₹${moneyTotal(MONEY_A)}`, { size: 20, role: 'accent', at: 2.4 });
      },
      ['coin', 'pattern'],
      askAt(
        bi('How much money is in this pattern?', 'इस पैटर्न में कितनी धनराशि है?'),
        same(`₹${moneyTotal(MONEY_A)}`),
        [same('₹60'), same('₹90')],
        1,
        bi('₹20 + ₹40 + ₹20 = ₹80.', '₹20 + ₹40 + ₹20 = ₹80।'),
      ),
    ),
    step(
      'pattern-b',
      bi(`Shiv’s pattern: six ₹10 notes, eight ₹5 coins and four ₹1 coins. 60 + 40 + 4 = ₹${moneyTotal(MONEY_B)}.`, `शिव का पैटर्न: ₹10 के छह नोट, ₹5 के आठ और ₹1 के चार सिक्के। 60 + 40 + 4 = ₹${moneyTotal(MONEY_B)}।`),
      d => {
        patternB(d, 0.2);
        d.text([292, 118], `₹${moneyTotal(MONEY_B)}`, { size: 18, role: 'accent', at: 2.4 });
      },
      ['coin', 'count maths'],
    ),
    step(
      'show-36',
      bi(`To show ₹36: three ₹10, one ₹5 and one ₹1. 10 + 10 + 10 + 5 + 1 = ${SHOW_36.reduce((a, b) => a + b, 0)}.`, `₹36 दिखाने के लिए: ₹10 के तीन, ₹5 का एक और ₹1 का एक। 10 + 10 + 10 + 5 + 1 = ${SHOW_36.reduce((a, b) => a + b, 0)}।`),
      d => {
        SHOW_36.forEach((v, i) => (v === 10 ? note(d, [50 + i * 58, 110], v, 0.2 + i * 0.3) : coin(d, [50 + i * 58, 110], v, 0.2 + i * 0.3, 16)));
        d.text([160, 190], `₹${SHOW_36.reduce((a, b) => a + b, 0)}`, { size: 22, role: 'accent', at: 2 });
      },
      ['coin'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Two ways (pp. 35-36): Shiv puts coins in pairs; Shirley always has one left. Counted in the book's picture.

export const SHIV = [4, 14, 12, 8, 6] as const;
export const SHIRLEY = [3, 11, 17, 5, 7, 1] as const;

/** A card of coins in rows of 2; an odd count leaves one coin alone at the bottom. */
export function pairCard(d: Draw, n: number, x: number, yTop: number, at: number, label = true, k = 1): number {
  const rows = Math.ceil(n / 2);
  const h = (rows * 13 + 8) * k;
  d.rect([x - 15 * k, yTop], [x + 15 * k, yTop + h], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.3, at });
  for (let i = 0; i < n; i++) {
    const alone = i === n - 1 && !isEven(n);
    d.circle([x + (i % 2 === 0 ? -6 : 6) * k, yTop + (10 + Math.floor(i / 2) * 13) * k], 5 * k, {
      role: alone ? 'accent' : 'ink',
      stroke: alone ? 2.5 : 1.5,
      fill: 'accent',
      fillOpacity: alone ? 0.9 : 0.4,
      at: at + 0.02 * i,
    });
  }
  if (label) tagged(d, [x, yTop + h + 16], n, at + 0.3, 13);
  return h;
}

const pairs: Lesson = {
  id: 'c4-maths-ch3-pairs',
  section: 'odd-even',
  title: bi('Pairs and one left over', 'युग्म और एक बचा'),
  steps: [
    step(
      'shiv',
      bi(`Shiv puts his coins in pairs. No coin is left alone: ${SHIV.join(', ')}. These are even numbers.`, `शिव अपने सिक्के युग्मों में रखता है। कोई सिक्का अकेला नहीं बचता: ${SHIV.join(', ')}। ये सम संख्याएँ हैं।`),
      d => {
        SHIV.forEach((n, i) => pairCard(d, n, 40 + i * 58, 24, 0.2 + i * 0.4));
      },
      ['pair', 'even number'],
    ),
    step(
      'shirley',
      bi(`Shirley’s coins also go in pairs, but one coin is always left alone: ${SHIRLEY.join(', ')}. These are odd numbers.`, `शर्ली के सिक्के भी युग्मों में हैं, पर हर बार एक सिक्का अकेला बचता है: ${SHIRLEY.join(', ')}। ये विषम संख्याएँ हैं।`),
      d => {
        SHIRLEY.forEach((n, i) => pairCard(d, n, 32 + i * 51, 20, 0.2 + i * 0.4));
      },
      ['pair', 'odd number'],
      askAt(
        bi('Shiv has 14 coins in pairs. Is 14 odd or even?', 'शिव के 14 सिक्के युग्मों में हैं। 14 सम है या विषम?'),
        PARITY.even,
        [PARITY.odd],
        1,
        bi('7 pairs and none left over.', '7 युग्म और कोई नहीं बचा।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Crayons (p. 37): 1 to 20 in two columns; the ones digit decides.

export const CHECK_NUMBERS = [30, 78, 300, 415, 46, 67, 154, 99] as const;
export const EVEN_DIGITS = [0, 2, 4, 6, 8] as const;
export const ODD_DIGITS = [1, 3, 5, 7, 9] as const;

const ones: Lesson = {
  id: 'c4-maths-ch3-ones-digit',
  section: 'odd-even',
  title: bi('Look at the ones digit', 'इकाई का अंक देखो'),
  steps: [
    step(
      'crayons',
      bi('Line up 1 to 20 two at a time. The left column is all odd, the right column all even.', '1 से 20 तक दो-दो करके लगाओ। बाएँ स्तंभ में सब विषम, दाएँ में सब सम हैं।'),
      d => {
        for (let n = 1; n <= 20; n++) {
          const row = Math.floor((n - 1) / 2);
          const col = (n - 1) % 2;
          const x = 60 + Math.floor(row / 5) * 120 + col * 40;
          const y = 40 + (row % 5) * 36;
          tagged(d, [x, y], n, 0.2 + n * 0.08, 13);
        }
        d.text([90, 224], bi('odd: circle', 'विषम: गोला'), { size: 13, at: 2 });
        d.text([230, 224], bi('even: square', 'सम: वर्ग'), { size: 13, at: 2.2 });
      },
      ['odd number', 'even number'],
    ),
    step(
      'ones',
      bi(`Even numbers end in ${EVEN_DIGITS.join(', ')}. Odd numbers end in ${ODD_DIGITS.join(', ')}. Only the last digit matters.`, `सम संख्याओं के अंत में ${EVEN_DIGITS.join(', ')} आता है। विषम के अंत में ${ODD_DIGITS.join(', ')}। केवल अंतिम अंक देखो।`),
      d => {
        box(d, 14, 22, 140, 190, '', { at: 0.1 });
        box(d, 166, 22, 140, 190, '', { at: 0.1 });
        d.text([84, 44], PARITY.odd, { size: 15, role: 'accent', at: 0.2 });
        d.text([236, 44], PARITY.even, { size: 15, role: 'accent', at: 0.2 });
        const odd = CHECK_NUMBERS.filter(n => !isEven(n));
        const even = CHECK_NUMBERS.filter(isEven);
        odd.forEach((n, i) => tagged(d, [52 + (i % 2) * 64, 80 + Math.floor(i / 2) * 50], n, 0.5 + i * 0.3, 14));
        even.forEach((n, i) => tagged(d, [204 + (i % 2) * 64, 80 + Math.floor(i / 2) * 50], n, 1.7 + i * 0.3, 14));
      },
      ['odd number', 'even number', 'digit'],
      askAt(
        bi('Is 415 odd or even?', '415 सम है या विषम?'),
        PARITY.odd,
        [PARITY.even],
        0,
        bi('It ends in 5, an odd digit.', 'इसके अंत में 5 है, जो विषम अंक है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Neighbours and runs (p. 38).

export const RUN_START = 20;
export const RUN = Array.from({ length: 10 }, (_, i) => RUN_START + i);
export const UP_TO = 100;
export const evensUpTo = (n: number): number => Math.floor(n / 2);
export const oddsUpTo = (n: number): number => n - evensUpTo(n);

const neighbours: Lesson = {
  id: 'c4-maths-ch3-neighbours',
  section: 'odd-even',
  title: bi('Odd and even take turns', 'विषम और सम बारी-बारी से'),
  steps: [
    step(
      'odd-middle',
      bi('Shirley’s find: on both sides of an odd number sit even numbers. 36, 37, 38.', 'शर्ली ने देखा: विषम संख्या के दोनों ओर सम संख्याएँ होती हैं। 36, 37, 38।'),
      d => {
        [36, 37, 38].forEach((n, i) => tagged(d, [90 + i * 70, 100], n, 0.2 + i * 0.4, 20));
        d.text([160, 170], bi('even, odd, even', 'सम, विषम, सम'), { size: 16, at: 1.6 });
      },
      ['odd number', 'even number'],
    ),
    step(
      'even-middle',
      bi('Shiv checks the other way: around an even number sit odd numbers. 51, 52, 53.', 'शिव दूसरी ओर से जाँचता है: सम संख्या के दोनों ओर विषम संख्याएँ होती हैं। 51, 52, 53।'),
      d => {
        [51, 52, 53].forEach((n, i) => tagged(d, [90 + i * 70, 100], n, 0.2 + i * 0.4, 20));
        d.text([160, 170], bi('odd, even, odd', 'विषम, सम, विषम'), { size: 16, at: 1.6 });
      },
      ['odd number', 'even number'],
    ),
    step(
      'run',
      bi(`Ten numbers in a row, ${RUN[0]} to ${RUN[RUN.length - 1]}: square, circle, square, circle. So from 1 to ${UP_TO} there are ${evensUpTo(UP_TO)} of each.`, `लगातार दस संख्याएँ, ${RUN[0]} से ${RUN[RUN.length - 1]}: वर्ग, गोला, वर्ग, गोला। इसलिए 1 से ${UP_TO} तक दोनों ${evensUpTo(UP_TO)}-${evensUpTo(UP_TO)} हैं।`),
      d => {
        RUN.forEach((n, i) => tagged(d, [34 + (i % 5) * 63, i < 5 ? 70 : 140], n, 0.2 + i * 0.25, 16));
        d.text([160, 205], bi(`1 to ${UP_TO}: ${oddsUpTo(UP_TO)} odd, ${evensUpTo(UP_TO)} even`, `1 से ${UP_TO}: ${oddsUpTo(UP_TO)} विषम, ${evensUpTo(UP_TO)} सम`), { size: 15, role: 'accent', at: 3 });
      },
      ['odd number', 'even number', 'pattern'],
      askAt(
        bi(`From 1 to ${UP_TO}, are there more odd or even numbers?`, `1 से ${UP_TO} तक विषम संख्याएँ अधिक हैं या सम?`),
        bi('the same number of each', 'दोनों बराबर'),
        [bi('more odd', 'विषम अधिक'), bi('more even', 'सम अधिक')],
        2,
        bi(`They take turns, so ${evensUpTo(UP_TO)} and ${oddsUpTo(UP_TO)}.`, `वे बारी-बारी से आती हैं, इसलिए ${evensUpTo(UP_TO)} और ${oddsUpTo(UP_TO)}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Making numbers (p. 38) and the times-2 table (p. 36).

export const DIGITS = [1, 6] as const;
export const madeNumbers = [DIGITS[0] * 10 + DIGITS[1], DIGITS[1] * 10 + DIGITS[0]];
export const TIMES2 = Array.from({ length: 10 }, (_, i) => 2 * (i + 1));

const making: Lesson = {
  id: 'c4-maths-ch3-make-numbers',
  section: 'odd-even',
  title: bi('Make even numbers', 'सम संख्याएँ बनाओ'),
  steps: [
    step(
      'digits',
      bi(`With the digits 1 and 6 we can make ${madeNumbers[0]} and ${madeNumbers[1]}. ${madeNumbers[0]} ends in 6, so it is even. ${madeNumbers[1]} ends in 1: odd.`, `अंक 1 और 6 से ${madeNumbers[0]} और ${madeNumbers[1]} बनते हैं। ${madeNumbers[0]} के अंत में 6 है, इसलिए सम। ${madeNumbers[1]} के अंत में 1: विषम।`),
      d => {
        box(d, 40, 30, 44, 44, '1', { at: 0.1, size: 22 });
        box(d, 100, 30, 44, 44, '6', { at: 0.2, size: 22 });
        madeNumbers.forEach((n, i) => {
          tagged(d, [110 + i * 110, 140], n, 0.8 + i * 0.6, 24);
          d.text([110 + i * 110, 200], parityOf(n), { size: 15, at: 1.2 + i * 0.6 });
        });
      },
      ['even number', 'digit'],
      askAt(
        bi('Which number made from 4 and 7 is even?', '4 और 7 से बनी कौन-सी संख्या सम है?'),
        same(74),
        [same(47)],
        1,
        bi('74 ends in 4, an even digit.', '74 के अंत में 4 है, जो सम अंक है।'),
      ),
    ),
    step(
      'times2',
      bi('Every answer in the times-2 table is a number of pairs, so every one of them is even.', '2 के पहाड़े का हर गुणनफल युग्मों की गिनती है, इसलिए हर एक सम है।'),
      d => {
        TIMES2.forEach((n, i) => tagged(d, [34 + (i % 5) * 63, i < 5 ? 70 : 140], n, 0.2 + i * 0.2, 16));
        d.text([160, 205], bi('2, 4, 6, … 20: all even', '2, 4, 6, … 20: सभी सम'), { size: 15, role: 'accent', at: 2.4 });
      },
      ['even number', 'multiplication'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'count', title: bi('Count in groups', 'समूह बनाकर गिनो'), ref: '3' },
  { id: 'money', title: bi('Patterns with money', 'रुपये-पैसों के पैटर्न'), ref: '3' },
  { id: 'odd-even', title: bi('Odd and even numbers', 'विषम और सम संख्याएँ'), ref: '3' },
];

export const CHAPTER_3: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 3,
  topicId: 'class4.maths.3',
  title: chapterTitle(4, 'maths', 3),
  sections,
  lessons: [trees, cups, trays, money, pairs, ones, neighbours, making],
};

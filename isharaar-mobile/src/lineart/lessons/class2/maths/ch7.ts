/**
 * Picture lessons for Class 2 Maths, chapter 7: Rani's Gift (length, weight and how much a bottle holds). Book:
 * Joyful Mathematics, bejm107.pdf / bhjm107.pdf. Lesson ids start with `c2-maths-ch7-`.
 * Handspan counts come from the bed's drawn length and each hand's drawn span, path lengths from the drawn points,
 * and balances tilt by the weights below; __tests__/lineart/class2/maths/chapter7.test.ts checks the book's numbers.
 */
import type { Draw } from '@/lineart/draw';
import { thing } from '@/lineart/gen/figures';
import { balance, numPick, pick } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// Length.

/** The bed's drawn length and each person's handspan (px): the carpenter made it 10 of his own handspans. */
export const BED = 260;
export const HANDS = { carpenter: 26, king: 32.5, child: 18.6 } as const;
export type Hand = keyof typeof HANDS;
/** How many handspans long the bed is for each hand (whole spans). */
export const spansOf = (length: number, span: number): number => Math.round(length / span);
export const ORDERED = 10;

/** Three ways from A to B (Let us Do): a straight one, a zigzag and a winding one. */
export const PATHS: Record<'straight' | 'zigzag' | 'winding', Pt[]> = {
  straight: [
    [40, 120],
    [280, 120],
  ],
  zigzag: [
    [40, 120],
    [80, 70],
    [120, 170],
    [160, 70],
    [200, 170],
    [240, 70],
    [280, 120],
  ],
  winding: Array.from({ length: 25 }, (_, i) => [40 + i * 10, 120 + 60 * Math.sin((i / 24) * Math.PI * 3)] as Pt),
};
export const pathLength = (pts: readonly Pt[]): number => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - (pts[i] ?? p)[0], p[1] - (pts[i] ?? p)[1]), 0);
export const shortest = (paths: Record<string, readonly Pt[]>): string => Object.entries(paths).sort((a, b) => pathLength(a[1]) - pathLength(b[1]))[0]?.[0] ?? '';

/** How Many Blocks? The camel toy is 7 blocks tall (the book's printed answer). */
export const CAMEL_BLOCKS = 7;
/** Our own toy towers for comparing (not from the book). */
export const TOYS: ReadonlyArray<{ en: string; hi: string; blocks: number }> = [
  { en: 'doll', hi: 'गुड़िया', blocks: 4 },
  { en: 'camel', hi: 'ऊँट', blocks: CAMEL_BLOCKS },
  { en: 'horse', hi: 'घोड़ा', blocks: 5 },
];
export const tallest = (toys: typeof TOYS): string => [...toys].sort((a, b) => b.blocks - a.blocks)[0]?.en ?? '';

// ---------------------------------------------------------------------------------------------------
// Weight.

/** Weights in mangoes, as the see-saw shows: 1 coconut = 2 mangoes; the watermelon balances 6 mangoes. */
export const WEIGHT = { mango: 1, coconut: 2, watermelon: 6 } as const;
export type Fruit = keyof typeof WEIGHT;
export const FRUIT_NAME: Record<Fruit, Bi> = { mango: cap('mango', 'आम'), coconut: cap('coconut', 'नारियल'), watermelon: cap('watermelon', 'तरबूज') };
export const weigh = (side: Partial<Record<Fruit, number>>): number => (Object.keys(side) as Fruit[]).reduce((s, f) => s + WEIGHT[f] * (side[f] ?? 0), 0);
/** How a balance tips: -1 left side down, 0 level, 1 right side down. */
export const tip = (left: Partial<Record<Fruit, number>>, right: Partial<Record<Fruit, number>>): -1 | 0 | 1 => {
  const d = weigh(right) - weigh(left);
  return d > 0 ? 1 : d < 0 ? -1 : 0;
};
/** How many of `unit` balance one `of`. */
export const howMany = (of: Fruit, unit: Fruit): number => WEIGHT[of] / WEIGHT[unit];

// ---------------------------------------------------------------------------------------------------
// How much: nimbu pani and bottles.

/** One glass of nimbu pani. */
export const RECIPE = { water: 1, sugar: 1, lemon: 2, salt: 1 } as const;
export type Part = keyof typeof RECIPE;
/** The recipe for n glasses: each part n times. */
export const forGlasses = (n: number): Record<Part, number> => ({ water: RECIPE.water * n, sugar: RECIPE.sugar * n, lemon: RECIPE.lemon * n, salt: RECIPE.salt * n });
export const RAGHU_GLASSES = 3;
export const RAGHU_BOTTLE = 4;

const SECTION = { length: 'length', weight: 'weight', holds: 'how-much' } as const;

// ---------------------------------------------------------------------------------------------------
// Drawing pieces.

/** A carved bed seen from the side: headboard on the left, `len` long from x0, top at y. */
function bed(d: Draw, x0: number, y: number, len: number, at: number): void {
  d.rect([x0 - 10, y - 50], [x0, y + 40], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at, dur: 0.3 });
  d.rect([x0, y], [x0 + len, y + 14], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: at + 0.1, dur: 0.3 });
  [x0 + 8, x0 + len - 8].forEach(x => d.line([x, y + 14], [x, y + 40], { role: 'ink', stroke: 3, at: at + 0.2 }));
}

/** Handspans laid along the bed top: little arcs, numbered. */
function spans(d: Draw, x0: number, y: number, span: number, len: number, at: number, role: Role): number {
  const n = spansOf(len, span);
  for (let i = 0; i < n; i++) {
    const a = x0 + i * span;
    const b = Math.min(x0 + len, a + span);
    d.path(
      Array.from({ length: 9 }, (_, k) => [a + ((b - a) * k) / 8, y - 4 - 12 * Math.sin((Math.PI * k) / 8)] as Pt),
      { role, stroke: 2, at: at + i * 0.15, dur: 0.12 },
    );
    if (n <= 10 || i === n - 1) {
      d.text([(a + b) / 2, y - 22], String(i + 1), { size: 12, role, at: at + i * 0.15 });
    }
  }
  return n;
}

/** One handspan drawn `k` times its size, with a name under it: the arc from thumb tip to little finger tip. */
function spanMark(d: Draw, c: Pt, span: number, k: number, label: Bi, at: number, role: Role): void {
  const w = span * k;
  d.path(
    Array.from({ length: 13 }, (_, i) => [c[0] - w / 2 + (w * i) / 12, c[1] - 16 * Math.sin((Math.PI * i) / 12)] as Pt),
    { role, stroke: 3, at, dur: 0.3 },
  );
  [c[0] - w / 2, c[0] + w / 2].forEach(x => d.line([x, c[1] - 5], [x, c[1] + 5], { role, stroke: 2.5, at }));
  d.text([c[0], c[1] + 24], label, { size: 13, role, at: at + 0.2 });
}

function fruit(d: Draw, f: Fruit, c: Pt, at: number): void {
  if (f === 'mango') {
    d.circle(c, 8, { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.6, at, dur: 0.1 });
  } else if (f === 'coconut') {
    d.circle(c, 13, { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.35, at, dur: 0.15 });
    d.line([c[0] - 4, c[1] - 9], [c[0] + 4, c[1] - 9], { role: 'ink', stroke: 2, at, dur: 0.1 });
  } else {
    d.circle(c, 21, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.35, at, dur: 0.2 });
    [-10, 0, 10].forEach(dx => d.path([[c[0] + dx * 0.6, c[1] - 20], [c[0] + dx * 1.3, c[1]], [c[0] + dx * 0.6, c[1] + 20]], { role: 'primary', stroke: 1.5, at: at + 0.1, dur: 0.1 }));
  }
}

const SIZE: Record<Fruit, number> = { mango: 8, coconut: 13, watermelon: 21 };

/** Fruits heaped on a pan resting at p (rows of 3 for small fruit). */
function heap(d: Draw, f: Fruit, n: number, p: Pt, at: number): void {
  const r = SIZE[f];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 3);
    const inRow = Math.min(3, n - row * 3);
    const col = i % 3;
    fruit(d, f, [p[0] + (col - (inRow - 1) / 2) * (2 * r + 1), p[1] - r - row * (2 * r - 2)], at + i * 0.1);
  }
}

/** A balance with fruit on both pans, tipped as the weights say. */
function scales(d: Draw, left: Partial<Record<Fruit, number>>, right: Partial<Record<Fruit, number>>, at: number, cx = 160): void {
  const { left: l, right: r } = balance(d, cx, 220, 90, tip(left, right) * 10, { at });
  (Object.keys(left) as Fruit[]).forEach(f => heap(d, f, left[f] ?? 0, l, at + 0.7));
  (Object.keys(right) as Fruit[]).forEach(f => heap(d, f, right[f] ?? 0, r, at + 1));
}

function glass(d: Draw, x: number, base: number, full: boolean, at: number): void {
  d.path(
    [
      [x - 12, base - 40],
      [x - 9, base],
      [x + 9, base],
      [x + 12, base - 40],
    ],
    { role: 'ink', stroke: 2, at, dur: 0.2 },
  );
  if (full) {
    d.poly(
      [
        [x - 11, base - 30],
        [x - 9, base - 1],
        [x + 9, base - 1],
        [x + 11, base - 30],
      ],
      { role: 'primary', noStroke: true, fill: 'primary', fillOpacity: 0.35, at: at + 0.1, dur: 0.2 },
    );
  }
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const story: Lesson = {
  id: 'c2-maths-ch7-handspans',
  section: SECTION.length,
  title: cap("The queen's bed", 'रानी का पलंग'),
  steps: [
    step(
      'carpenter',
      cap(`The king asks for a bed ${ORDERED} handspans long. The carpenter measures with his own hand.`, `राजा ${ORDERED} बालिश्त लंबा पलंग माँगते हैं। बढ़ई अपने हाथ से नापता है।`),
      d => {
        bed(d, 40, 150, BED, 0.1);
        const n = spans(d, 40, 150, HANDS.carpenter, BED, 0.6, 'primary');
        d.text([170, 220], cap(`carpenter: ${n} handspans`, `बढ़ई: ${n} बालिश्त`), { size: 15, role: 'primary', at: 2.4 });
      },
      ['measure', 'length'],
    ),
    step(
      'king',
      cap('The queen cannot fit. The king measures with his bigger hand: only 8 handspans!', 'रानी नहीं समातीं। राजा अपने बड़े हाथ से नापते हैं: केवल 8 बालिश्त!'),
      d => {
        bed(d, 40, 150, BED, 0.1);
        const n = spans(d, 40, 150, HANDS.king, BED, 0.6, 'accent');
        d.text([170, 220], cap(`king: ${n} handspans`, `राजा: ${n} बालिश्त`), { size: 15, role: 'accent', at: 2.2 });
      },
      ['measure', 'length', 'short'],
      pick(cap('Why did the king count fewer handspans?', 'राजा ने कम बालिश्त क्यों गिने?'), cap('His hand is bigger', 'उनका हाथ बड़ा है'), [cap('The bed grew', 'पलंग बढ़ गया'), cap('His hand is smaller', 'उनका हाथ छोटा है')], cap('A bigger hand covers more of the bed each time.', 'बड़ा हाथ हर बार पलंग का ज़्यादा हिस्सा नापता है।'), 0),
    ),
    step(
      'child',
      cap("The carpenter's son measures with his small hand: 14 handspans. Same bed, three numbers!", 'बढ़ई का बेटा अपने छोटे हाथ से नापता है: 14 बालिश्त। एक ही पलंग, तीन संख्याएँ!'),
      d => {
        bed(d, 40, 150, BED, 0.1);
        const n = spans(d, 40, 150, HANDS.child, BED, 0.6, 'primary');
        d.text([170, 220], cap(`child: ${n} handspans`, `बच्चा: ${n} बालिश्त`), { size: 15, role: 'primary', at: 2.8 });
      },
      ['measure', 'length'],
    ),
    step(
      'same-measure',
      cap('Hands are not the same size. To agree, everyone must measure with one same thing.', 'सबके हाथ एक नाप के नहीं होते। एक जैसा नाप पाने के लिए सब एक ही चीज़ से नापें।'),
      d => {
        const who: Record<Hand, Bi> = { king: cap('king', 'राजा'), carpenter: cap('carpenter', 'बढ़ई'), child: cap('child', 'बच्चा') };
        (['king', 'carpenter', 'child'] as Hand[]).forEach((h, i) => {
          spanMark(d, [60 + i * 100, 80], HANDS[h], 2, who[h], 0.1 + i * 0.3, i === 1 ? 'primary' : 'accent');
          d.text([60 + i * 100, 146], String(spansOf(BED, HANDS[h])), { size: 22, at: 0.4 + i * 0.3 });
        });
        d.rect([40, 180], [280, 192], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 1.6 });
        for (let x = 40; x <= 280; x += 24) {
          d.line([x, 180], [x, 186], { role: 'ink', stroke: 1.5, at: 1.8 });
        }
        d.text([160, 218], cap('one same measure', 'एक ही नाप'), { size: 15, role: 'primary', at: 2 });
      },
      ['measure', 'equal'],
    ),
  ],
};

const paths: Lesson = {
  id: 'c2-maths-ch7-paths',
  section: SECTION.length,
  title: cap('Long and short paths', 'लंबा और छोटा रास्ता'),
  steps: [
    step(
      'three-paths',
      cap('Three paths from A to B. The straight one is the shortest; the winding one is long.', 'क से ख तक तीन रास्ते। सीधा रास्ता सबसे छोटा है; घुमावदार रास्ता लंबा।'),
      d => {
        const roles: Record<keyof typeof PATHS, Role> = { straight: 'primary', zigzag: 'ink', winding: 'accent' };
        (Object.keys(PATHS) as Array<keyof typeof PATHS>).forEach((k, i) => d.path(PATHS[k], { role: roles[k], stroke: k === 'straight' ? 4 : 2.5, at: 0.2 + i * 0.8, dur: 0.7 }));
        d.circle([40, 120], 6, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.1 });
        d.circle([280, 120], 6, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.1 });
        d.text([24, 126], cap('A', 'क'), { size: 16, at: 0.1 });
        d.text([298, 126], cap('B', 'ख'), { size: 16, at: 0.1 });
      },
      ['long', 'short', 'straight'],
      pick(cap('Kavita is late for school. Which path should she take?', 'कविता को स्कूल की देर हो रही है। वह कौन-सा रास्ता ले?'), cap('the straight one', 'सीधा रास्ता'), [cap('the winding one', 'घुमावदार रास्ता'), cap('the zigzag one', 'टेढ़ा-मेढ़ा रास्ता')], cap('The straight path is the shortest way.', 'सीधा रास्ता सबसे छोटा है।'), 1),
    ),
    step(
      'thread',
      cap('Lay a thread along each path, then pull it straight. The longer thread is the longer path.', 'हर रास्ते पर धागा रखो, फिर सीधा खींचो। लंबा धागा यानी लंबा रास्ता।'),
      d => {
        const len = (k: keyof typeof PATHS) => pathLength(PATHS[k]) * 0.4;
        (['straight', 'zigzag', 'winding'] as const).forEach((k, i) => {
          d.line([30, 70 + i * 50], [30 + len(k), 70 + i * 50], { role: k === 'straight' ? 'primary' : k === 'winding' ? 'accent' : 'ink', stroke: 4, at: 0.2 + i * 0.5, dur: 0.4 });
        });
        d.text([60, 56], cap('straight', 'सीधा'), { size: 12, role: 'primary', at: 0.2 });
        d.text([60, 106], cap('zigzag', 'टेढ़ा-मेढ़ा'), { size: 12, at: 0.7 });
        d.text([60, 156], cap('winding', 'घुमावदार'), { size: 12, role: 'accent', at: 1.2 });
      },
      ['long', 'short', 'measure'],
    ),
  ],
};

/** A simple camel toy whose hump top stands `h` above the ground at base. */
function camel(d: Draw, x: number, base: number, h: number, at: number): void {
  const k = h / 70;
  const P = (dx: number, dy: number): Pt => [x + dx * k, base - dy * k];
  d.line(P(0, 34), P(40, 34), { role: 'ink', stroke: 2.5, at, dur: 0.2 });
  d.path([P(0, 34), P(4, 48), P(14, 64), P(22, 70), P(30, 64), P(38, 50), P(42, 46)], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  d.path([P(42, 46), P(50, 58), P(58, 64), P(66, 60), P(64, 55), P(56, 56), P(48, 42), P(40, 34)], { role: 'ink', stroke: 2.5, at: at + 0.2, dur: 0.3 });
  [4, 12, 30, 38].forEach((dx, i) => d.line(P(dx, 34), P(dx, 0), { role: 'ink', stroke: 2.5, at: at + 0.4 + i * 0.05 }));
}

function tower(d: Draw, x: number, base: number, n: number, s: number, at: number): void {
  for (let i = 0; i < n; i++) {
    d.rect([x, base - (i + 1) * s], [x + s, base - i * s], { role: 'ink', stroke: 1.8, fill: i % 2 === 0 ? 'primary' : 'accent', fillOpacity: 0.35, at: at + i * 0.12, dur: 0.1 });
  }
}

const blocks: Lesson = {
  id: 'c2-maths-ch7-blocks',
  section: SECTION.length,
  title: cap('How many blocks tall?', 'कितने ब्लॉक्स लंबा?'),
  steps: [
    step(
      'camel',
      cap(`Stack blocks beside a toy to find its height. The camel is ${CAMEL_BLOCKS} blocks tall.`, `खिलौने के पास ब्लॉक रखकर उसकी ऊँचाई पता करो। ऊँट ${CAMEL_BLOCKS} ब्लॉक्स लंबा है।`),
      d => {
        const s = 22;
        d.line([20, 210], [300, 210], { role: 'grid', stroke: 1.5, at: 0.1 });
        camel(d, 40, 210, CAMEL_BLOCKS * s, 0.2);
        tower(d, 230, 210, CAMEL_BLOCKS, s, 0.8);
        d.line([88, 210 - CAMEL_BLOCKS * s], [252, 210 - CAMEL_BLOCKS * s], { role: 'grid', stroke: 1, dash: true, at: 1.8 });
        d.text([284, 120], String(CAMEL_BLOCKS), { size: 26, role: 'primary', at: 2 });
      },
      ['measure', 'tall'],
    ),
    step(
      'compare',
      cap('Count the blocks to compare toys. More blocks means taller.', 'ब्लॉक गिनकर खिलौनों की तुलना करो। ज़्यादा ब्लॉक यानी ज़्यादा ऊँचा।'),
      d => {
        const s = 20;
        d.line([20, 200], [300, 200], { role: 'grid', stroke: 1.5, at: 0.1 });
        TOYS.forEach((t, i) => {
          tower(d, 60 + i * 90, 200, t.blocks, s, 0.2 + i * 0.6);
          d.text([70 + i * 90, 222], cap(t.en, t.hi), { size: 13, at: 0.2 + i * 0.6 });
          d.text([70 + i * 90, 192 - t.blocks * s], String(t.blocks), { size: 15, role: 'primary', at: 0.6 + i * 0.6 });
        });
      },
      ['tall', 'more', 'short'],
      pick(cap('Which toy is the tallest?', 'सबसे ऊँचा खिलौना कौन-सा है?'), cap('camel', 'ऊँट'), [cap('doll', 'गुड़िया'), cap('horse', 'घोड़ा')], cap(`The camel needs ${CAMEL_BLOCKS} blocks, the most.`, `ऊँट को ${CAMEL_BLOCKS} ब्लॉक लगे, सबसे ज़्यादा।`), 2),
    ),
  ],
};

const heavy: Lesson = {
  id: 'c2-maths-ch7-heavy-light',
  section: SECTION.weight,
  title: cap('Heavier or lighter?', 'भारी या हल्का?'),
  steps: [
    step(
      'goes-down',
      cap('On a balance, the heavier side goes down. A coconut is heavier than a mango.', 'तराजू में भारी पलड़ा नीचे जाता है। नारियल आम से भारी है।'),
      d => {
        scales(d, { coconut: 1 }, { mango: 1 }, 0.1);
        d.text([70, 228], cap('heavy', 'भारी'), { size: 14, role: 'primary', at: 1.6 });
        d.text([250, 228], cap('light', 'हल्का'), { size: 14, role: 'accent', at: 1.7 });
      },
      ['heavy', 'light', 'balance'],
    ),
    step(
      'level',
      cap('When both sides weigh the same, the balance stays level. 1 coconut weighs as much as 2 mangoes.', 'दोनों ओर बराबर भार हो तो तराजू सीधा रहता है। 1 नारियल = 2 आम।'),
      d => scales(d, { coconut: 1 }, { mango: howMany('coconut', 'mango') }, 0.1),
      ['balance', 'equal'],
      pick(cap('A coconut on one side, one mango on the other. Which side goes down?', 'एक ओर नारियल, दूसरी ओर एक आम। कौन-सा पलड़ा नीचे जाएगा?'), cap('the coconut side', 'नारियल वाला'), [cap('the mango side', 'आम वाला'), cap('neither', 'कोई नहीं')], cap('One coconut weighs as much as two mangoes.', 'एक नारियल दो आमों जितना भारी है।'), 0),
    ),
  ],
};

const seesaw: Lesson = {
  id: 'c2-maths-ch7-see-saw',
  section: SECTION.weight,
  title: cap('Fruits on the see-saw', 'झूले पर फल'),
  steps: [
    step(
      'mangoes',
      cap(`The watermelon sits on one side. ${howMany('watermelon', 'mango')} mangoes on the other side balance it.`, `एक ओर तरबूज बैठा। दूसरी ओर ${howMany('watermelon', 'mango')} आम उसके बराबर हो गए।`),
      d => scales(d, { watermelon: 1 }, { mango: howMany('watermelon', 'mango') }, 0.1),
      ['balance', 'watermelon', 'mango'],
    ),
    step(
      'coconuts',
      cap('1 coconut weighs as much as 2 mangoes. How many coconuts balance the watermelon?', '1 नारियल 2 आमों जितना भारी है। कितने नारियल तरबूज के बराबर होंगे?'),
      d => {
        scales(d, { watermelon: 1 }, { coconut: howMany('watermelon', 'coconut') }, 0.1);
        d.text([160, 30], cap('2 mangoes = 1 coconut', '2 आम = 1 नारियल'), { size: 13, at: 1.8 });
      },
      ['balance', 'coconut'],
      numPick(cap('How many coconuts balance the watermelon?', 'कितने नारियल तरबूज के बराबर हैं?'), howMany('watermelon', 'coconut'), [6, 2], cap('6 mangoes, and every 2 mangoes make 1 coconut: 3.', '6 आम, हर 2 आम = 1 नारियल: 3।'), 1),
    ),
  ],
};

const PART_NAME: Record<Part, Bi> = {
  water: cap('glass of water', 'गिलास पानी'),
  sugar: cap('spoon of sugar', 'चम्मच चीनी'),
  lemon: cap('spoons of lemon juice', 'चम्मच नींबू रस'),
  salt: cap('pinch of salt', 'चुटकी नमक'),
};

function recipeRows(d: Draw, n: number, at: number, top = 50): void {
  const r = forGlasses(n);
  (Object.keys(r) as Part[]).forEach((p, i) => {
    const y = top + i * (n > 1 ? 40 : 44);
    d.text([60, y + 6], String(r[p]), { size: 22, role: 'primary', at: at + i * 0.4 });
    d.text([180, y + 6], PART_NAME[p], { size: 14, at: at + i * 0.4 });
  });
}

const nimbu: Lesson = {
  id: 'c2-maths-ch7-nimbu-pani',
  section: SECTION.holds,
  title: cap('Making nimbu pani', 'नींबू पानी बनाओ'),
  steps: [
    step(
      'one-glass',
      cap('For 1 glass: 1 glass of water, 1 spoon of sugar, 2 spoons of lemon juice, a pinch of salt.', '1 गिलास के लिए: 1 गिलास पानी, 1 चम्मच चीनी, 2 चम्मच नींबू रस, चुटकी भर नमक।'),
      d => recipeRows(d, 1, 0.1),
      ['lemon', 'water', 'sugar', 'salt'],
    ),
    step(
      'three-glasses',
      cap(`For ${RAGHU_GLASSES} glasses, take everything ${RAGHU_GLASSES} times.`, `${RAGHU_GLASSES} गिलास के लिए हर चीज़ ${RAGHU_GLASSES} बार लो।`),
      d => {
        [0, 1, 2].forEach(i => glass(d, 160 + (i - 1) * 30, 62, true, 0.1 + i * 0.2));
        recipeRows(d, RAGHU_GLASSES, 0.8, 96);
      },
      ['lemon', 'glass', 'spoon'],
      numPick(cap('How many spoons of lemon juice for 3 glasses?', '3 गिलास के लिए कितने चम्मच नींबू रस?'), forGlasses(RAGHU_GLASSES).lemon, [3, 5], cap('2 spoons each time: 2 + 2 + 2 = 6.', 'हर बार 2 चम्मच: 2 + 2 + 2 = 6।'), 2),
    ),
  ],
};

function bottleFill(d: Draw, x: number, glasses: number, at: number): void {
  thing(d, 'bottle', { at: [x, 92], size: 54, start: at });
  for (let i = 0; i < glasses; i++) {
    glass(d, x - ((glasses - 1) * 30) / 2 + i * 30, 210, true, at + 0.4 + i * 0.3);
  }
  d.text([x, 230], cap(`${glasses} glasses`, `${glasses} गिलास`), { size: 14, role: 'primary', at: at + 0.5 + glasses * 0.3 });
}

const bottles: Lesson = {
  id: 'c2-maths-ch7-bottles',
  section: SECTION.holds,
  title: cap('How much does a bottle hold?', 'बोतल में कितना आता है?'),
  steps: [
    step(
      'raghu',
      cap(`Raghu's bottle is filled with ${RAGHU_BOTTLE} glasses of water.`, `रघु की बोतल ${RAGHU_BOTTLE} गिलास पानी से भरती है।`),
      d => bottleFill(d, 160, RAGHU_BOTTLE, 0.1),
      ['bottle', 'glass', 'water'],
    ),
    step(
      'compare',
      cap('A friend’s bottle fills with 3 glasses. It holds less water than Raghu’s.', 'दोस्त की बोतल 3 गिलास से भरती है। उसमें रघु की बोतल से कम पानी आता है।'),
      d => {
        bottleFill(d, 90, RAGHU_BOTTLE, 0.1);
        bottleFill(d, 240, 3, 1.6);
      },
      ['bottle', 'measure'],
      pick(cap('Which bottle holds more water?', 'किस बोतल में ज़्यादा पानी आता है?'), cap(`Raghu's: ${RAGHU_BOTTLE} glasses`, `रघु की: ${RAGHU_BOTTLE} गिलास`), [cap("the friend's: 3 glasses", 'दोस्त की: 3 गिलास')], cap(`${RAGHU_BOTTLE} glasses is more than 3.`, `${RAGHU_BOTTLE} गिलास 3 से ज़्यादा है।`), 0),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 7,
  topicId: 'class2.maths.7',
  title: chapterTitle(2, 'maths', 7),
  sections: [
    { id: SECTION.length, title: cap('Length', 'लंबाई'), ref: '7' },
    { id: SECTION.weight, title: cap('Heavy and light', 'भारी और हल्का'), ref: '7' },
    { id: SECTION.holds, title: cap('How much it holds', 'कितना समाता है'), ref: '7' },
  ],
  lessons: [story, paths, blocks, heavy, seesaw, nimbu, bottles],
};

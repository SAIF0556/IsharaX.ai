/**
 * Picture lessons for Class 2 Maths, chapter 11: Data Handling, with the Puzzles pages printed in the same PDF.
 * Book: Joyful Mathematics, bejm111.pdf / bhjm111.pdf. Lesson ids start with `c2-maths-ch11-`. The counts are the
 * book's pictures counted once (`COLOURS`, `PICNIC`); most, least and totals are worked out by `most`, `least` and
 * `sumOf`, and the puzzles by `trick`, `cuts` and `arms`. __tests__/lineart/class2/maths/chapter11.test.ts checks
 * them against the book's answers.
 */
import type { Draw } from '@/lineart/draw';
import { thing } from '@/lineart/gen/figures';
import { numPick, pick } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const upper = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);

// ---------------------------------------------------------------------------------------------------
// Data: a name, its words in both languages and how many children chose it.

export interface Tally {
  key: string;
  name: Bi;
  count: number;
}
/** Favourite colours: the shirts of the ten children in the book's picture. */
export const COLOURS: Tally[] = [
  { key: 'red', name: cap('red', 'लाल'), count: 1 },
  { key: 'green', name: cap('green', 'हरा'), count: 3 },
  { key: 'blue', name: cap('blue', 'नीला'), count: 4 },
  { key: 'yellow', name: cap('yellow', 'पीला'), count: 2 },
];
/** Picnic day: the fruit each child in the book's picture is eating. */
export const PICNIC: Tally[] = [
  { key: 'banana', name: cap('banana', 'केला'), count: 5 },
  { key: 'guava', name: cap('guava', 'अमरूद'), count: 3 },
  { key: 'apple', name: cap('apple', 'सेब'), count: 2 },
  { key: 'orange', name: cap('orange', 'संतरा'), count: 2 },
  { key: 'kiwi', name: cap('kiwi', 'कीवी'), count: 1 },
];
export const sumOf = (t: readonly Tally[]): number => t.reduce((a, x) => a + x.count, 0);
export const most = (t: readonly Tally[]): Tally => t.reduce((a, x) => (x.count > a.count ? x : a));
export const least = (t: readonly Tally[]): Tally => t.reduce((a, x) => (x.count < a.count ? x : a));
export const countOf = (t: readonly Tally[], key: string): number => t.find(x => x.key === key)?.count ?? 0;
export type Compare = 'more' | 'less' | 'equal';
export const compare = (t: readonly Tally[], a: string, b: string): Compare => {
  const d = countOf(t, a) - countOf(t, b);
  return d > 0 ? 'more' : d < 0 ? 'less' : 'equal';
};
export const COMPARE_WORD: Record<Compare, Bi> = { more: cap('more than', 'से अधिक'), less: cap('less than', 'से कम'), equal: cap('equal to', 'के बराबर') };
const T = (t: readonly Tally[], key: string): Tally => t.find(x => x.key === key) ?? { key, name: cap(key, key), count: 0 };

// ---------------------------------------------------------------------------------------------------
// Puzzles.

/** Think of a number, double it, add 8, take away half, take away the number: the steps, ending at 4. */
export function trick(n: number): number[] {
  const doubled = n * 2;
  const added = doubled + 8;
  const halved = added - added / 2;
  return [n, doubled, added, halved, halved - n];
}
/** I double a number and get `d`: the number. */
export const undouble = (d: number): number => d / 2;
/** Cutting a cloth `metres` long into 1 metre pieces. */
export const cuts = (metres: number): number => metres - 1;
export const CLOTH = 6;
/** 1 to 7 on three arms of two boxes around a middle circle: the pairs that give every arm the same total. */
export function arms(middle: number): { pairs: Array<[number, number]>; total: number } {
  const rest = [1, 2, 3, 4, 5, 6, 7].filter(n => n !== middle);
  const pairs: Array<[number, number]> = [0, 1, 2].map(i => [rest[i] ?? 0, rest[5 - i] ?? 0]);
  const [p] = pairs;
  return { pairs, total: middle + (p?.[0] ?? 0) + (p?.[1] ?? 0) };
}

const SECTION = { tables: 'tables', charts: 'charts', puzzles: 'puzzles' } as const;

// ---------------------------------------------------------------------------------------------------
// Drawing pieces.


function shirt(d: Draw, c: Pt, s: number, role: Role, at: number): void {
  const [x, y] = c;
  d.poly(
    [
      [x - s * 0.3, y - s * 0.5],
      [x - s * 0.7, y - s * 0.2],
      [x - s * 0.5, y + s * 0.05],
      [x - s * 0.35, y - s * 0.05],
      [x - s * 0.35, y + s * 0.5],
      [x + s * 0.35, y + s * 0.5],
      [x + s * 0.35, y - s * 0.05],
      [x + s * 0.5, y + s * 0.05],
      [x + s * 0.7, y - s * 0.2],
      [x + s * 0.3, y - s * 0.5],
    ],
    { role: 'ink', stroke: 1.8, fill: role, fillOpacity: 0.35, at, dur: 0.15 },
  );
}

function fruit(d: Draw, key: string, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  if (key === 'banana' || key === 'apple') {
    thing(d, key, { at: c, size: s, start: at });
  } else if (key === 'kiwi') {
    d.circle(c, s * 0.45, { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.3, at });
    d.circle(c, s * 0.15, { role: 'ink', stroke: 1, at: at + 0.1 });
  } else {
    d.circle(c, s * 0.45, { role: 'ink', stroke: 2, fill: key === 'orange' ? 'accent' : 'primary', fillOpacity: 0.35, at });
    d.path(
      [
        [x, y - s * 0.45],
        [x + s * 0.2, y - s * 0.65],
      ],
      { role: 'primary', stroke: 2, at: at + 0.1 },
    );
  }
}

/** A smiling face: one child in a picture chart. */
function face(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at, dur: 0.1 });
  d.circle([c[0] - r * 0.35, c[1] - r * 0.2], r * 0.12, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 0.8, at, dur: 0.1 });
  d.circle([c[0] + r * 0.35, c[1] - r * 0.2], r * 0.12, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 0.8, at, dur: 0.1 });
  d.path(
    [
      [c[0] - r * 0.4, c[1] + r * 0.2],
      [c[0], c[1] + r * 0.5],
      [c[0] + r * 0.4, c[1] + r * 0.2],
    ],
    { role: 'ink', stroke: 1.2, at, dur: 0.1 },
  );
}

/** A picture chart: one column per name, one face per child, the name under the column and the count on top. */
function faceChart(d: Draw, t: readonly Tally[], at: number, ring?: string): void {
  const w = 300 / t.length;
  d.line([10, 196], [310, 196], { role: 'ink', stroke: 2, at });
  t.forEach((x, i) => {
    const cx = 10 + w / 2 + i * w;
    for (let k = 0; k < x.count; k++) {
      face(d, [cx, 182 - k * 28], 11, at + 0.2 + i * 0.3 + k * 0.08);
    }
    d.text([cx, 216], x.name, { size: 13, role: ring === x.key ? 'primary' : 'ink', at: at + 0.2 + i * 0.3 });
    if (ring === x.key) {
      d.rect([cx - w / 2 + 4, 182 - x.count * 28 + 8], [cx + w / 2 - 4, 226], { role: 'primary', stroke: 2.5, dash: true, at: at + 2 });
    }
  });
}

/** Number boxes joined by arrows, each with a small word above saying what was done. */
function chain(d: Draw, nums: readonly number[], words: readonly Bi[], y: number, at: number): void {
  const n = nums.length;
  const gap = 300 / n;
  nums.forEach((v, i) => {
    const x = 10 + gap / 2 + i * gap;
    const h = Math.min(22, gap / 2 - 12);
    d.rect([x - h, y - 18], [x + h, y + 18], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.7, at: at + i * 0.6 });
    d.text([x, y + 8], String(v), { size: 20, role: i === n - 1 ? 'primary' : 'ink', at: at + i * 0.6 + 0.1 });
    if (i > 0) {
      d.line([x - gap + h + 2, y], [x - h - 2, y], { role: 'accent', stroke: 2, at: at + i * 0.6 - 0.2 });
      d.path(
        [
          [x - h - 8, y - 5],
          [x - h - 2, y],
          [x - h - 8, y + 5],
        ],
        { role: 'accent', stroke: 2, at: at + i * 0.6 - 0.1 },
      );
      d.text([x - gap / 2, y - 30], words[i - 1] ?? cap('', ''), { size: 12, role: 'accent', at: at + i * 0.6 - 0.2 });
    }
  });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const colours: Lesson = {
  id: 'c2-maths-ch11-colours',
  section: SECTION.tables,
  title: cap('Favourite colours', 'मनपसंद रंग'),
  steps: [
    step(
      'count',
      cap(`Count the shirts: ${COLOURS.map(c => `${c.name.en} ${c.count}`).join(', ')}.`, `कमीज़ें गिनो: ${COLOURS.map(c => `${c.name.hi} ${c.count}`).join(', ')}।`),
      d => {
        COLOURS.forEach((c, i) => {
          const x = 46 + i * 76;
          // The colour is the word above the column; every shirt is drawn alike, so no tint can mislead.
          d.text([x, 26], c.name, { size: 14, role: 'primary', at: 0.1 + i * 0.4 });
          for (let k = 0; k < c.count; k++) {
            shirt(d, [x, 56 + k * 38], 30, 'tint', 0.2 + i * 0.4 + k * 0.1);
          }
          d.rect([x - 24, 204], [x + 24, 232], { role: 'ink', stroke: 2, at: 0.3 + i * 0.4 });
          d.text([x, 225], String(c.count), { size: 18, role: 'primary', at: 0.4 + i * 0.4 });
        });
      },
      ['colour', 'favourite', 'data'],
    ),
    step(
      'most-least',
      cap(`${upper(most(COLOURS).name.en)} is liked the most (${most(COLOURS).count}). ${upper(least(COLOURS).name.en)} is liked the least (${least(COLOURS).count}).`, `${most(COLOURS).name.hi} सबसे अधिक पसंद (${most(COLOURS).count})। ${least(COLOURS).name.hi} सबसे कम पसंद (${least(COLOURS).count})।`),
      d => faceChart(d, COLOURS, 0.1, most(COLOURS).key),
      ['favourite', 'blue', 'red', 'more'],
      pick(cap('Which colour is liked more than green?', 'कौन-सा रंग हरे से अधिक पसंद है?'), T(COLOURS, 'blue').name, [T(COLOURS, 'yellow').name, T(COLOURS, 'red').name], cap('Blue 4 is more than green 3.', 'नीला 4, हरे 3 से अधिक है।'), 2),
    ),
  ],
};

const picnic: Lesson = {
  id: 'c2-maths-ch11-picnic',
  section: SECTION.tables,
  title: cap('Picnic day', 'पिकनिक'),
  steps: [
    step(
      'table',
      cap(`Children eat their favourite fruits. ${sumOf(PICNIC)} children in all.`, `बच्चे अपनी पसंद के फल खा रहे हैं। कुल ${sumOf(PICNIC)} बच्चे।`),
      d => {
        PICNIC.forEach((f, i) => {
          const y = 30 + i * 42;
          fruit(d, f.key, [50, y], 26, 0.1 + i * 0.4);
          d.text([130, y + 5], f.name, { size: 15, at: 0.2 + i * 0.4 });
          d.rect([200, y - 16], [250, y + 16], { role: 'ink', stroke: 2, at: 0.2 + i * 0.4 });
          d.text([225, y + 7], String(f.count), { size: 18, role: 'primary', at: 0.3 + i * 0.4 });
        });
        d.text([290, 124], `= ${sumOf(PICNIC)}`, { size: 18, role: 'accent', at: 2.4 });
      },
      ['banana', 'apple', 'orange', 'data'],
    ),
    step(
      'most-least',
      cap(`Most children eat ${most(PICNIC).name.en}s (${most(PICNIC).count}). The fewest eat ${least(PICNIC).name.en} (${least(PICNIC).count}).`, `सबसे अधिक बच्चे ${most(PICNIC).name.hi} खा रहे हैं (${most(PICNIC).count})। सबसे कम ${least(PICNIC).name.hi} (${least(PICNIC).count})।`),
      d => faceChart(d, PICNIC, 0.1, most(PICNIC).key),
      ['banana', 'favourite', 'more'],
      numPick(cap('How many children eat apples?', 'कितने बच्चे सेब खा रहे हैं?'), countOf(PICNIC, 'apple'), [3, 5], cap('Count the apple column: 2.', 'सेब का खाना गिनो: 2।'), 1),
    ),
    step(
      'compare',
      cap(`Guava (${countOf(PICNIC, 'guava')}) is more than apple (${countOf(PICNIC, 'apple')}). Apple (${countOf(PICNIC, 'apple')}) is less than banana (${countOf(PICNIC, 'banana')}).`, `अमरूद (${countOf(PICNIC, 'guava')}) सेब (${countOf(PICNIC, 'apple')}) से अधिक। सेब (${countOf(PICNIC, 'apple')}) केले (${countOf(PICNIC, 'banana')}) से कम।`),
      d => {
        (['guava', 'apple', 'banana'] as const).forEach((k, i) => {
          const x = 60 + i * 100;
          const n = countOf(PICNIC, k);
          fruit(d, k, [x, 30], 24, 0.1 + i * 0.4);
          d.rect([x - 20, 200 - n * 24], [x + 20, 200], { role: 'ink', stroke: 2, fill: k === 'apple' ? 'accent' : 'primary', fillOpacity: 0.3, at: 0.3 + i * 0.4, dur: 0.3 });
          d.text([x, 192 - n * 24], String(n), { size: 16, role: 'primary', at: 0.5 + i * 0.4 });
          d.text([x, 220], T(PICNIC, k).name, { size: 13, at: 0.3 + i * 0.4 });
        });
      },
      ['more', 'apple', 'banana'],
      pick(cap('Children eating apples are ___ children eating oranges.', 'सेब खाने वाले बच्चे संतरा खाने वालों ___ हैं।'), COMPARE_WORD[compare(PICNIC, 'apple', 'orange')], [COMPARE_WORD.more, COMPARE_WORD.less], cap('Apple 2, orange 2: the same.', 'सेब 2, संतरा 2: बराबर।'), 2),
    ),
  ],
};

const chart: Lesson = {
  id: 'c2-maths-ch11-face-chart',
  section: SECTION.charts,
  title: cap('A chart of faces', 'चेहरों का चार्ट'),
  steps: [
    step(
      'one-face',
      cap('In a picture chart, one face stands for one child.', 'चित्र-चार्ट में एक चेहरा एक बच्चे को दिखाता है।'),
      d => {
        face(d, [90, 100], 26, 0.1);
        d.text([160, 108], '=', { size: 26, at: 0.5 });
        d.text([236, 108], cap('1 child', '1 बच्चा'), { size: 20, role: 'primary', at: 0.7 });
      },
      ['picture', 'data', 'number'],
    ),
    step(
      'read',
      cap(`The tallest column is ${most(PICNIC).name.en}: ${most(PICNIC).count} faces, so ${most(PICNIC).count} children.`, `सबसे ऊँचा खाना ${most(PICNIC).name.hi} का: ${most(PICNIC).count} चेहरे, यानी ${most(PICNIC).count} बच्चे।`),
      d => faceChart(d, PICNIC, 0.1, most(PICNIC).key),
      ['picture', 'data', 'banana'],
      numPick(cap('How many faces are in the guava column?', 'अमरूद के खाने में कितने चेहरे हैं?'), countOf(PICNIC, 'guava'), [2, 5], cap('One face for each child: 3.', 'हर बच्चे का एक चेहरा: 3।'), 0),
    ),
  ],
};

const START = 5;
const STEPS_WORDS: Bi[] = [cap('double', 'दोगुना'), cap('add 8', '8 जोड़ो'), cap('take half', 'आधा घटाओ'), cap(`take ${START}`, `${START} घटाओ`)];
const trickLesson: Lesson = {
  id: 'c2-maths-ch11-number-trick',
  section: SECTION.puzzles,
  title: cap('A number trick', 'संख्या का खेल'),
  steps: [
    step(
      'start',
      cap(`Think of ${START}. Double it: ${trick(START)[1]}. Add 8: ${trick(START)[2]}.`, `${START} सोचो। दोगुना करो: ${trick(START)[1]}। 8 जोड़ो: ${trick(START)[2]}।`),
      d => chain(d, trick(START).slice(0, 3), STEPS_WORDS, 110, 0.1),
      ['double', 'add', 'number'],
    ),
    step(
      'end',
      cap(`Take away half: ${trick(START)[3]}. Take away ${START}: ${trick(START)[4]}. You always get 4!`, `आधा घटाओ: ${trick(START)[3]}। ${START} घटाओ: ${trick(START)[4]}। हर बार 4 आता है!`),
      d => chain(d, trick(START), STEPS_WORDS, 110, 0.1),
      ['half', 'subtract', 'number'],
      numPick(cap('Start with 7 and play the trick. What do you get?', '7 से यह खेल खेलो। अंत में क्या आता है?'), trick(7)[4] ?? 4, [7, 14], cap('7, 14, 22, 11, then 11 − 7 = 4.', '7, 14, 22, 11, फिर 11 − 7 = 4।'), 1),
    ),
    step(
      'double-18',
      cap(`I double a number and get 18. The number is ${undouble(18)}, since ${undouble(18)} + ${undouble(18)} = 18.`, `मैंने एक संख्या दोगुनी की, 18 मिला। संख्या ${undouble(18)} है, क्योंकि ${undouble(18)} + ${undouble(18)} = 18।`),
      d => {
        const n = undouble(18);
        [0, 1].forEach(row => {
          for (let k = 0; k < n; k++) {
            d.circle([60 + k * 24, 80 + row * 40], 9, { role: row ? 'accent' : 'primary', fill: row ? 'accent' : 'primary', fillOpacity: 0.5, at: 0.1 + row * 0.8 + k * 0.06 });
          }
          d.text([290, 86 + row * 40], String(n), { size: 18, at: 0.6 + row * 0.8 });
        });
        d.text([160, 200], `${n} + ${n} = 18`, { size: 22, role: 'primary', at: 1.8 });
      },
      ['double', 'half', 'number'],
    ),
  ],
};

const ARMS = arms(4);
const armsLesson: Lesson = {
  id: 'c2-maths-ch11-three-arms',
  section: SECTION.puzzles,
  title: cap('Three arms, one total', 'तीन भुजाएँ, एक योग'),
  steps: [
    step(
      'middle-4',
      cap(`Put 4 in the middle and pairs ${ARMS.pairs.map(p => p.join(' and ')).join(', ')} on the arms. Each arm makes ${ARMS.total}.`, `बीच में 4, भुजाओं पर ${ARMS.pairs.map(p => p.join(' और ')).join(', ')}। हर भुजा का योग ${ARMS.total}।`),
      d => {
        const c: Pt = [150, 120];
        d.circle(c, 16, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at: 0.1 });
        d.text([c[0], c[1] + 7], '4', { size: 18, at: 0.2 });
        ARMS.pairs.forEach((p, i) => {
          const a = ((-150 + i * 120) * Math.PI) / 180;
          const u: Pt = [Math.cos(a), Math.sin(a)];
          d.line([c[0] + u[0] * 16, c[1] + u[1] * 16], [c[0] + u[0] * 86, c[1] + u[1] * 86], { role: 'grid', stroke: 1.5, at: 0.3 + i * 0.5 });
          p.forEach((v, k) => {
            const b: Pt = [c[0] + u[0] * (46 + k * 40), c[1] + u[1] * (46 + k * 40)];
            d.rect([b[0] - 13, b[1] - 13], [b[0] + 13, b[1] + 13], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.4 + i * 0.5 + k * 0.1 });
            d.text([b[0], b[1] + 6], String(v), { size: 16, at: 0.5 + i * 0.5 + k * 0.1 });
          });
        });
        d.text([270, 126], `= ${ARMS.total}`, { size: 20, role: 'primary', at: 2 });
      },
      ['add', 'equal', 'number'],
      numPick(cap('With 4 in the middle, what does each arm add up to?', 'बीच में 4 हो तो हर भुजा का योग कितना?'), ARMS.total, [10, 11], cap('1 + 4 + 7 = 12, 2 + 4 + 6 = 12, 3 + 4 + 5 = 12.', '1 + 4 + 7 = 12, 2 + 4 + 6 = 12, 3 + 4 + 5 = 12।'), 2),
    ),
    step(
      'other-middles',
      cap(`It works with 1 in the middle too (each arm ${arms(1).total}) and with 7 (each arm ${arms(7).total}).`, `बीच में 1 हो तब भी (हर भुजा ${arms(1).total}) और 7 हो तब भी (हर भुजा ${arms(7).total})।`),
      d => {
        [1, 7].forEach((m, i) => {
          const y = 60 + i * 100;
          const a = arms(m);
          d.circle([40, y], 15, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at: 0.1 + i * 1.2 });
          d.text([40, y + 6], String(m), { size: 16, at: 0.2 + i * 1.2 });
          a.pairs.forEach((p, k) => d.text([110 + k * 66, y + 6], `${p[0]}+${p[1]}`, { size: 15, at: 0.4 + i * 1.2 + k * 0.2 }));
          d.text([292, y + 6], `= ${a.total}`, { size: 17, role: 'primary', at: 1 + i * 1.2 });
        });
      },
      ['add', 'equal'],
    ),
  ],
};

const moreLesson: Lesson = {
  id: 'c2-maths-ch11-more-puzzles',
  section: SECTION.puzzles,
  title: cap('More puzzles', 'और पहेलियाँ'),
  steps: [
    step(
      'cloth',
      cap(`A ${CLOTH} metre cloth is cut 1 metre at a time: ${cuts(CLOTH)} cuts make ${CLOTH} pieces.`, `${CLOTH} मीटर कपड़ा हर बार 1 मीटर कटता है: ${cuts(CLOTH)} बार काटने पर ${CLOTH} टुकड़े।`),
      d => {
        const x0 = 22;
        const w = 46;
        d.rect([x0, 90], [x0 + CLOTH * w, 130], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 0.1 });
        for (let k = 1; k <= cuts(CLOTH); k++) {
          d.line([x0 + k * w, 80], [x0 + k * w, 140], { role: 'primary', stroke: 2.5, dash: true, at: 0.5 + k * 0.3 });
          d.text([x0 + k * w, 70], String(k), { size: 13, role: 'primary', at: 0.5 + k * 0.3 });
        }
        for (let k = 0; k < CLOTH; k++) {
          d.text([x0 + k * w + w / 2, 160], cap('1 m', '1 मी'), { size: 12, at: 2.2 });
        }
        d.text([160, 210], cap(`${cuts(CLOTH)} cuts`, `${cuts(CLOTH)} बार`), { size: 20, role: 'primary', at: 2.5 });
      },
      ['length', 'measure', 'long'],
      numPick(cap('A 4 metre cloth, cut 1 metre at a time. How many cuts?', '4 मीटर कपड़ा, हर बार 1 मीटर। कितनी बार काटें?'), cuts(4), [4, 5], cap('The last piece needs no cut: 4 − 1 = 3.', 'आखिरी टुकड़ा काटना नहीं पड़ता: 4 − 1 = 3।'), 0),
    ),
    step(
      'wheel',
      cap('I am in a bicycle, a car and a bus. I make them run. I am a wheel: a circle!', 'मैं साइकिल, कार और बस में हूँ। मैं उन्हें चलाता हूँ। मैं पहिया हूँ: गोला!'),
      d => {
        [70, 160, 250].forEach((x, i) => {
          d.circle([x, 110], 32, { role: 'ink', stroke: 4, at: 0.1 + i * 0.4 });
          d.circle([x, 110], 6, { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: 0.2 + i * 0.4 });
          for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) / 4;
            d.line([x - 28 * Math.cos(a), 110 - 28 * Math.sin(a)], [x + 28 * Math.cos(a), 110 + 28 * Math.sin(a)], { role: 'grid', stroke: 1.5, at: 0.3 + i * 0.4 });
          }
        });
        d.text([160, 190], cap('circle', 'गोला'), { size: 22, role: 'primary', at: 1.6 });
      },
      ['wheel', 'circle', 'bus', 'car'],
      pick(cap('What shape is a wheel?', 'पहिये का आकार क्या है?'), cap('circle', 'गोला'), [cap('square', 'वर्ग'), cap('triangle', 'त्रिभुज')], cap('A wheel is round, so it can roll.', 'पहिया गोल है, इसलिए लुढ़कता है।'), 0),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 11,
  topicId: 'class2.maths.11',
  title: chapterTitle(2, 'maths', 11),
  sections: [
    { id: SECTION.tables, title: cap('Count and fill the table', 'गिनो और तालिका भरो'), ref: '11' },
    { id: SECTION.charts, title: cap('Picture charts', 'चित्र-चार्ट'), ref: '11' },
    { id: SECTION.puzzles, title: cap('Puzzles', 'पहेलियाँ'), ref: '11' },
  ],
  lessons: [colours, picnic, chart, trickLesson, armsLesson, moreLesson],
};

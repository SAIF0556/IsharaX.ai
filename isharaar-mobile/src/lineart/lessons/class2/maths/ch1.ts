/**
 * Picture lessons for Class 2 Maths, chapter 1: A Day at the Beach (Counting in Groups). Book: Joyful Mathematics,
 * bejm101.pdf / bhjm101.pdf. Lesson ids start with `c2-maths-ch1-`.
 * Every number in a picture is computed from the variables below; __tests__/lineart/class2/maths/chapter1.test.ts
 * checks them against the book's printed answers.
 */
import type { Draw } from '@/lineart/draw';
import { front, thing } from '@/lineart/gen/figures';
import { card, counters, gridPts, numPick, pick, tenStrip, toTable, tray, unitBlock } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import { both, type Bi, type Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// The numbers of the chapter.

export const tensOf = (n: number): number => Math.floor(n / 10);
export const onesOf = (n: number): number => n % 10;
/** `tens` tens and `ones` ones, as a number. */
export const make = (tens: number, ones: number): number => tens * 10 + ones;

/** The chikoos Manoj puts in trays of ten (Tasty Chikoos), and the ones of "Let us Match". */
export const CHIKOOS = [25, 43, 35, 58] as const;
export const MATCH_CHIKOOS = [80, 72, 56, 28] as const;
/** "Complete the below table": total blocks, then ten strips and units. */
export const BLOCK_TABLE = [24, 36, 72, 69, 46] as const;
/** Let us Make 100: yellow and red ten strips. */
export const STRIPS_70 = 7;

/** Every two-digit number, for the "Who am I?" riddles. */
export const TWO_DIGIT = Array.from({ length: 90 }, (_, i) => i + 10);
export const WHO_AM_I = {
  largest: Math.max(...TWO_DIGIT),
  largestNoRepeat: Math.max(...TWO_DIGIT.filter(n => tensOf(n) !== onesOf(n))),
  smallest: Math.min(...TWO_DIGIT),
  smallestRepeated: Math.min(...TWO_DIGIT.filter(n => tensOf(n) === onesOf(n))),
  smallestThreeTens: Math.min(...TWO_DIGIT.filter(n => tensOf(n) === 3)),
  largestTwoOnes: Math.max(...TWO_DIGIT.filter(n => onesOf(n) === 2)),
};

/** The month of the calendar on page 14: August 2023. Day 0 is Sunday. */
export const AUGUST = { year: 2023, month: 7, days: 31 };
export const weekdayOf = (day: number): number => new Date(AUGUST.year, AUGUST.month, day).getDay();
export const FESTIVALS = { independence: 15, onam: 29, rakhi: 30 };
const WEEKDAYS: Bi[] = [
  cap('Sunday', 'रविवार'),
  cap('Monday', 'सोमवार'),
  cap('Tuesday', 'मंगलवार'),
  cap('Wednesday', 'बुधवार'),
  cap('Thursday', 'गुरुवार'),
  cap('Friday', 'शुक्रवार'),
  cap('Saturday', 'शनिवार'),
];
const DAY_HEAD: Bi[] = [cap('Sun', 'रवि'), cap('Mon', 'सोम'), cap('Tue', 'मंगल'), cap('Wed', 'बुध'), cap('Thu', 'गुरु'), cap('Fri', 'शुक्र'), cap('Sat', 'शनि')];
const dayName = (i: number): Bi => WEEKDAYS[i] ?? WEEKDAYS[0] ?? cap('', '');

/** The snake-boat race (Vallam kali): each boat's distance from the finish line (our own picture). */
export const BOATS = [
  { name: 'A', gap: 150 },
  { name: 'B', gap: 20 },
  { name: 'C', gap: 95 },
  { name: 'D', gap: 55 },
  { name: 'E', gap: 180 },
] as const;
/** Boats in the order they reach the finish line: the nearest first. */
export const raceOrder = (): string[] => [...BOATS].sort((a, b) => a.gap - b.gap).map(b => b.name);
const ORDINALS: Bi[] = [cap('1st', 'पहला'), cap('2nd', 'दूसरा'), cap('3rd', 'तीसरा'), cap('4th', 'चौथा'), cap('5th', 'पाँचवाँ')];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

/** A seashell: a scallop fan with three ribs, centred on c. */
function shell(d: Draw, c: Pt, r: number, o: { at?: number; move?: { at: number; dur: number; translate: Pt } } = {}): void {
  const at = o.at ?? d.t;
  const fan: Pt[] = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI + (Math.PI * i) / 8;
    return [c[0] + r * Math.cos(a), c[1] + r * 0.2 + r * 0.9 * Math.sin(a)] as Pt;
  });
  const foot: Pt = [c[0], c[1] + r * 0.8];
  d.poly([foot, ...fan], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.3, at, dur: 0.2, move: o.move });
  [-0.45, 0, 0.45].forEach(k => d.line(foot, [c[0] + k * r, c[1] - r * 0.55 + Math.abs(k) * r * 0.3], { role: 'ink', stroke: 1, at, dur: 0.2, move: o.move }));
}

/** A balloon on a string ending at `hand`. */
function balloon(d: Draw, c: Pt, r: number, hand: Pt, at: number): void {
  d.circle(c, r, { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.25, at, dur: 0.2 });
  d.line([c[0], c[1] + r], hand, { role: 'grid', stroke: 1, at, dur: 0.2 });
}

/** Trays of ten on the left and loose things on the right, with a count under each part. */
function traysAndLoose(d: Draw, n: number, at: number, o: { x0?: number; x1?: number; cy?: number; label?: boolean; trayW?: number } = {}): number {
  const t = tensOf(n);
  const ones = onesOf(n);
  const x0 = o.x0 ?? 30;
  const x1 = o.x1 ?? 290;
  const cy = o.cy ?? 100;
  const w = o.trayW ?? 46;
  const perRow = 3;
  const rows = Math.max(1, Math.ceil(t / perRow));
  const looseW = 70;
  const trayArea = x1 - x0 - looseW;
  for (let i = 0; i < t; i++) {
    const col = i % perRow;
    const row = Math.floor(i / perRow);
    const cx = x0 + trayArea / 2 + (col - (Math.min(t, perRow) - 1) / 2) * (w + 8);
    const y = cy + (row - (rows - 1) / 2) * (w * 0.46 + 10);
    tray(d, cx, y, w, { at: at + i * 0.3 });
  }
  const looseAt = at + t * 0.3 + 0.2;
  counters(d, gridPts(ones, 3, x1 - looseW / 2, cy, 15), { at: looseAt, every: 0.1, r: 5, role: 'accent' });
  if (o.label ?? true) {
    const ly = cy + rows * (w * 0.46 + 10) / 2 + 26;
    d.text([x0 + trayArea / 2, ly], { en: `${t} trays`, hi: `${t} थाल` }, { size: 15, at: looseAt, dur: 0.3 });
    d.text([x1 - looseW / 2, ly], { en: `${ones} loose`, hi: `${ones} खुले` }, { size: 15, role: 'accent', at: looseAt + ones * 0.1, dur: 0.3 });
  }
  return looseAt + ones * 0.1 + 0.3;
}

const SECTION = { groups: 'counting-in-groups', tens: 'tens-and-ones', compare: 'more-or-less', around: 'numbers-around-us' } as const;

// ---------------------------------------------------------------------------------------------------
// Counting in groups.

const NECKLACES = 3;
const BUNCHES = 2;
const LOOSE_BALLOONS = 4;

const countInGroups: Lesson = {
  id: 'c2-maths-ch1-count-in-groups',
  section: SECTION.groups,
  title: cap('Count in groups of ten', 'दस-दस के समूह में गिनो'),
  steps: [
    step(
      'scattered',
      cap('Surbhi has many shells. Counting one by one is slow. Let us make groups of 10.', 'सुरभि के पास बहुत सीपियाँ हैं। एक-एक गिनना धीमा है। आओ, 10-10 के समूह बनाएँ।'),
      d => {
        const n = NECKLACES * 10;
        const rowPts = gridPts(n, 10, 160, 105, 24);
        for (let i = 0; i < n; i++) {
          // A fixed scatter (no randomness): spread on a spiral, then each shell slides into its row of ten.
          const a = i * 2.4;
          const rr = 18 + i * 2.7;
          const from: Pt = [160 + rr * Math.cos(a) * 1.5, 105 + rr * Math.sin(a) * 0.75];
          const to = rowPts[i] ?? from;
          shell(d, from, 8, { at: 0.1 + i * 0.03, move: { at: 2 + Math.floor(i / 10) * 0.8, dur: 0.8, translate: [to[0] - from[0], to[1] - from[1]] } });
        }
      },
      ['group'],
      numPick(cap('How many shells are in one row?', 'एक पंक्ति में कितनी सीपियाँ हैं?'), 10, [3, 30], cap('Each row is a group of 10.', 'हर पंक्ति 10 का एक समूह है।'), 1),
    ),
    step(
      'necklaces',
      cap(`Each necklace has 10 shells. ${NECKLACES} necklaces have ${NECKLACES * 10} shells.`, `हर माला में 10 सीपियाँ हैं। ${NECKLACES} मालाओं में ${NECKLACES * 10} सीपियाँ हैं।`),
      d => {
        for (let k = 0; k < NECKLACES; k++) {
          const cx = 70 + k * 90;
          const bead = (t: number): Pt => [cx - 36 * Math.cos(Math.PI * t), 80 + 40 * Math.sin(Math.PI * t)];
          d.path(Array.from({ length: 13 }, (_, i) => bead(i / 12)), { role: 'grid', stroke: 1.5, at: k * 0.8, dur: 0.3 });
          for (let i = 0; i < 10; i++) {
            shell(d, bead((i + 0.5) / 10), 6, { at: k * 0.8 + 0.2 + i * 0.04 });
          }
          d.text([cx, 160], String((k + 1) * 10), { size: 18, role: 'primary', at: k * 0.8 + 0.7 });
        }
      },
      ['necklace', 'group'],
      numPick(cap(`How many shells in ${NECKLACES} necklaces?`, `${NECKLACES} मालाओं में कितनी सीपियाँ?`), NECKLACES * 10, [NECKLACES + 10, NECKLACES], cap(`10, 20, 30: count the necklaces in tens.`, `10, 20, 30: मालाओं को दस-दस करके गिनो।`), 2),
    ),
    step(
      'balloons',
      cap(
        `${BUNCHES} bunches of 10 balloons and ${LOOSE_BALLOONS} loose balloons: ${make(BUNCHES, LOOSE_BALLOONS)} balloons.`,
        `10-10 गुब्बारों के ${BUNCHES} गुच्छे और ${LOOSE_BALLOONS} खुले गुब्बारे: ${make(BUNCHES, LOOSE_BALLOONS)} गुब्बारे।`,
      ),
      d => {
        for (let b = 0; b < BUNCHES; b++) {
          const hand: Pt = [68 + b * 100, 170];
          gridPts(10, 5, hand[0], 80, 18).forEach((p, i) => balloon(d, p, 7, hand, b * 0.9 + i * 0.05));
          d.text([hand[0], 190], '10', { size: 16, role: 'primary', at: b * 0.9 + 0.6 });
        }
        const hand: Pt = [255, 170];
        gridPts(LOOSE_BALLOONS, 2, hand[0], 90, 20).forEach((p, i) => balloon(d, p, 8, [p[0], 150], 2 + i * 0.2));
        d.text([255, 190], String(LOOSE_BALLOONS), { size: 16, role: 'accent', at: 2.8 });
        d.text([160, 222], `10 + 10 + ${LOOSE_BALLOONS} = ${make(BUNCHES, LOOSE_BALLOONS)}`, { size: 18, at: 3.2 });
      },
      ['group'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chikoos in trays of ten.

const chikooTrays: Lesson = {
  id: 'c2-maths-ch1-chikoo-trays',
  section: SECTION.groups,
  title: cap('Chikoos in trays', 'थालों में चीकू'),
  steps: [
    step(
      'one-tray',
      cap('Manoj puts chikoos in trays. One tray holds 10 chikoos.', 'मनोज चीकू थालों में रखता है। एक थाल में 10 चीकू आते हैं।'),
      d => {
        tray(d, 160, 100, 150, { at: 0.2 });
        gridPts(10, 5, 160, 100, 150 / 5.4).forEach((p, i) => d.text([p[0], i < 5 ? 58 : 154], String(i + 1), { size: 14, role: 'primary', at: 0.6 + i * 0.15 }));
        d.text([160, 200], cap('1 tray = 10 chikoos', '1 थाल = 10 चीकू'), { size: 18, at: 2.3 });
      },
      ['chikoo'],
    ),
    ...CHIKOOS.filter(n => n !== 35).map((n, k) =>
      step(
        `chikoos-${n}`,
        cap(`${n} chikoos: ${tensOf(n)} full trays of ten and ${onesOf(n)} chikoos left.`, `${n} चीकू: दस-दस के ${tensOf(n)} भरे थाल और ${onesOf(n)} चीकू बचे।`),
        d => {
          const end = traysAndLoose(d, n, 0.2);
          d.text([160, 222], `${n} = ${tensOf(n) * 10} + ${onesOf(n)}`, { size: 18, at: end });
        },
        ['chikoo', 'group'],
        k === 2
          ? numPick(cap(`${n} chikoos. How many full trays?`, `${n} चीकू। कितने भरे थाल?`), tensOf(n), [onesOf(n), tensOf(n) + 1], cap(`${n} has ${tensOf(n)} tens.`, `${n} में ${tensOf(n)} दहाई हैं।`), 0)
          : undefined,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Block sticks and ten strips.

const BLOCKS_34 = 34;

const blockSticks: Lesson = {
  id: 'c2-maths-ch1-block-stick',
  section: SECTION.tens,
  title: cap('Block sticks and ten strips', 'ब्लॉक स्टिक और दस की पट्टी'),
  steps: [
    step(
      'stick',
      cap('Stack 10 blocks. They make 1 block stick.', '10 ब्लॉक एक के ऊपर एक रखो। इनसे 1 ब्लॉक स्टिक बनती है।'),
      d => {
        const s = 15;
        for (let i = 0; i < 10; i++) {
          unitBlock(d, 100, 180 - (i + 1) * s, s, { at: 0.2 + i * 0.25 });
          d.text([90, 180 - i * s - 3], String(i + 1), { size: 12, anchor: 'end', role: 'primary', at: 0.2 + i * 0.25 });
        }
        d.text([210, 105], cap('10 blocks', '10 ब्लॉक'), { size: 18, at: 2.8 });
        d.text([210, 130], '=', { size: 18, at: 3 });
        d.text([210, 155], cap('1 block stick', '1 ब्लॉक स्टिक'), { size: 18, role: 'primary', at: 3.2 });
      },
      ['group'],
    ),
    step(
      'strip',
      cap('A ten strip also has 10 units. 1 ten strip = 10 units.', 'दस की पट्टी में भी 10 इकाइयाँ हैं। 1 दस की पट्टी = 10 इकाइयाँ।'),
      d => {
        const s = 24;
        tenStrip(d, 40, 80, s, { at: 0.2 });
        for (let i = 0; i < 10; i++) {
          d.text([40 + i * s + s / 2, 70], String(i + 1), { size: 13, role: 'primary', at: 0.6 + i * 0.15 });
        }
        d.text([160, 150], cap('1 ten strip = 10 units', '1 दस की पट्टी = 10 इकाइयाँ'), { size: 18, at: 2.3 });
      },
    ),
    step(
      'thirty-four',
      cap(`${tensOf(BLOCKS_34)} block sticks and ${onesOf(BLOCKS_34)} blocks make ${BLOCKS_34} blocks.`, `${tensOf(BLOCKS_34)} ब्लॉक स्टिक और ${onesOf(BLOCKS_34)} ब्लॉक से ${BLOCKS_34} ब्लॉक बनते हैं।`),
      d => {
        sticksAndBlocks(d, BLOCKS_34, 0.2);
        d.text([160, 222], `${tensOf(BLOCKS_34) * 10} + ${onesOf(BLOCKS_34)} = ${BLOCKS_34}`, { size: 18, at: 2.4 });
      },
      [],
      numPick(cap('How many blocks are there?', 'कुल कितने ब्लॉक हैं?'), BLOCKS_34, [make(onesOf(BLOCKS_34), tensOf(BLOCKS_34)), tensOf(BLOCKS_34) + onesOf(BLOCKS_34)], cap(`3 sticks are 30. 30 and 4 make 34.`, `3 स्टिक 30 हैं। 30 और 4 मिलकर 34 बनते हैं।`), 1),
    ),
  ],
};

/** Upright block sticks (tens) and single blocks (ones) for `n`, centred, standing on y 176. */
function sticksAndBlocks(d: Draw, n: number, at: number, s = 12): number {
  const t = tensOf(n);
  const ones = onesOf(n);
  const width = t * (s + 5) + 14 + (ones > 0 ? 2 * s + 3 : 0);
  let x = 160 - width / 2;
  for (let i = 0; i < t; i++) {
    tenStrip(d, x, 176 - 10 * s, s, { vertical: true, at: at + i * 0.3 });
    x += s + 5;
  }
  x += 14;
  for (let j = 0; j < ones; j++) {
    unitBlock(d, x + (j % 2) * (s + 3), 176 - (Math.floor(j / 2) + 1) * (s + 2), s, { at: at + t * 0.3 + j * 0.15 });
  }
  d.text([160 - width / 2 + (t * (s + 5)) / 2 - 2, 196], { en: `${t} tens`, hi: `${t} दहाई` }, { size: 14, at: at + t * 0.3 });
  if (ones > 0) {
    d.text([x + s, 196], { en: `${ones} ${ones === 1 ? 'one' : 'ones'}`, hi: `${ones} इकाई` }, { size: 14, role: 'accent', at: at + t * 0.3 + ones * 0.15 });
  }
  return at + t * 0.3 + ones * 0.15 + 0.3;
}

// ---------------------------------------------------------------------------------------------------
// Make 100.

const make100: Lesson = {
  id: 'c2-maths-ch1-make-100',
  section: SECTION.tens,
  title: cap('Make 100', 'सौ बनाओ'),
  steps: [
    step(
      'ten-strips',
      cap('Join 10 ten strips. They make a square of 100 units.', '10 दस की पट्टियाँ जोड़ो। इनसे 100 इकाइयों का एक वर्ग बनता है।'),
      d => {
        const s = 14;
        for (let i = 0; i < 10; i++) {
          tenStrip(d, 90 + i * s, 30, s, { vertical: true, at: 0.2 + i * 0.35 });
          d.text([90 + i * s + s / 2, 186], String(i + 1), { size: 12, role: 'primary', at: 0.2 + i * 0.35 });
        }
        d.text([160, 222], cap('10 ten strips = 100 units', '10 दस की पट्टियाँ = 100 इकाइयाँ'), { size: 18, at: 4 });
      },
      ['group'],
    ),
    step(
      'seventy-thirty',
      cap(`${STRIPS_70} plain strips are ${STRIPS_70 * 10}. ${10 - STRIPS_70} shaded strips are ${100 - STRIPS_70 * 10}. Together 100.`, `${STRIPS_70} सादी पट्टियाँ ${STRIPS_70 * 10} हैं। ${10 - STRIPS_70} रंगी पट्टियाँ ${100 - STRIPS_70 * 10} हैं। कुल 100।`),
      d => {
        const s = 14;
        for (let i = 0; i < 10; i++) {
          const shaded = i >= STRIPS_70;
          tenStrip(d, 90 + i * s, 30, s, { vertical: true, at: 0.2 + i * 0.2, fill: shaded ? 'accent' : 'tint', dash: shaded });
        }
        d.text([90 + (STRIPS_70 * s) / 2, 190], String(STRIPS_70 * 10), { size: 18, at: 2.4 });
        d.text([90 + STRIPS_70 * s + ((10 - STRIPS_70) * s) / 2, 190], String(100 - STRIPS_70 * 10), { size: 18, role: 'accent', at: 2.6 });
        d.text([160, 222], `${STRIPS_70 * 10} + ${100 - STRIPS_70 * 10} = 100`, { size: 18, at: 3 });
      },
      [],
      numPick(cap('Now 6 strips are shaded. How many plain ones make 100?', 'अब 6 पट्टियाँ रंगी हैं। 100 के लिए कितनी सादी पट्टियाँ?'), 10 - 6, [6, 10], cap('6 tens and 4 tens make 10 tens, that is 100.', '6 दहाई और 4 दहाई मिलकर 10 दहाई, यानी 100।'), 2),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tens and ones.

const tensOnesLesson: Lesson = {
  id: 'c2-maths-ch1-tens-ones',
  section: SECTION.tens,
  title: cap('Tens and ones', 'दहाई और इकाई'),
  steps: [31, 93, 29].map((n, k) =>
    step(
      `n${n}`,
      k === 2
        ? cap('Look at the sticks and blocks. Write the tens and the ones.', 'स्टिक और ब्लॉक देखो। दहाई और इकाई लिखो।')
        : cap(`${tensOf(n)} tens and ${onesOf(n)} ${onesOf(n) === 1 ? 'one' : 'ones'}: ${tensOf(n) * 10} + ${onesOf(n)} = ${n}.`, `${tensOf(n)} दहाई और ${onesOf(n)} इकाई: ${tensOf(n) * 10} + ${onesOf(n)} = ${n}।`),
      d => {
        sticksAndBlocks(d, n, 0.2, 11);
        toTable(d, 236, 30, 26, tensOf(n), k === 2 ? '?' : onesOf(n), { at: 2.2 });
        if (k < 2) {
          d.text([262, 112], String(n), { size: 22, role: 'primary', at: 2.8 });
        }
      },
      [],
      k === 2
        ? numPick(cap(`${tensOf(n)} tens and ${onesOf(n)} ones make which number?`, `${tensOf(n)} दहाई और ${onesOf(n)} इकाई से कौन-सी संख्या बनती है?`), n, [make(onesOf(n), tensOf(n)), tensOf(n) + onesOf(n)], cap(`${tensOf(n) * 10} and ${onesOf(n)} make ${n}.`, `${tensOf(n) * 10} और ${onesOf(n)} मिलकर ${n} बनते हैं।`), 0)
        : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Make a number with cards (52 = 50 + 2).

const CARD_NUMBERS = [52, 27, 73] as const;

const makeNumbers: Lesson = {
  id: 'c2-maths-ch1-make-numbers',
  section: SECTION.tens,
  title: cap('Make a number with cards', 'कार्ड से संख्या बनाओ'),
  steps: CARD_NUMBERS.map((n, k) =>
    step(
      `cards-${n}`,
      k === 2
        ? cap(`${n} is ${tensOf(n) * 10} and ${onesOf(n)}. Slide the cards together.`, `${n} में ${tensOf(n) * 10} और ${onesOf(n)} हैं। कार्ड को साथ खिसकाओ।`)
        : cap(`Put the ${onesOf(n)} card on the 0 of ${tensOf(n) * 10}. It makes ${n}.`, `${onesOf(n)} वाला कार्ड ${tensOf(n) * 10} के 0 पर रखो। ${n} बनता है।`),
      d => {
        // The tens card is two digits wide; the ones card slides onto its zero.
        const tensC: Pt = [110, 95];
        const w1 = 64;
        const w2 = 32;
        const target: Pt = [tensC[0] + w1 / 4, tensC[1]];
        const start: Pt = [230, 95];
        card(d, tensC, w1, String(tensOf(n) * 10), { at: 0.2, size: 26, h: 44 });
        card(d, start, w2, String(onesOf(n)), { at: 0.6, size: 26, h: 44, role: 'primary', move: { at: 1.6, dur: 1, translate: [target[0] - start[0], target[1] - start[1]] } });
        d.text([110, 160], String(n), { size: 26, role: 'primary', at: 2.8 });
        d.text([160, 222], `${tensOf(n) * 10} + ${onesOf(n)} = ${n}`, { size: 18, at: 3 });
      },
      [],
      k === 1
        ? numPick(cap(`${tensOf(n) * 10} and ${onesOf(n)} make which number?`, `${tensOf(n) * 10} और ${onesOf(n)} से कौन-सी संख्या बनती है?`), n, [Number(`${tensOf(n) * 10}${onesOf(n)}`), tensOf(n) + onesOf(n)], cap(`${tensOf(n)} tens and ${onesOf(n)} ones are ${n}.`, `${tensOf(n)} दहाई और ${onesOf(n)} इकाई ${n} हैं।`), 2)
        : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// More or less.

export const ORANGES = { suraj: 43, other: 34, sameTens: 47 } as const;

const compare: Lesson = {
  id: 'c2-maths-ch1-more-or-less',
  section: SECTION.compare,
  title: cap('Which is more?', 'कौन-से अधिक हैं?'),
  steps: [
    step(
      'oranges',
      cap(`Suraj has ${ORANGES.suraj} oranges. They fill ${tensOf(ORANGES.suraj)} trays, and ${onesOf(ORANGES.suraj)} are left.`, `सूरज के पास ${ORANGES.suraj} संतरे हैं। ${tensOf(ORANGES.suraj)} डिब्बे भरे, ${onesOf(ORANGES.suraj)} संतरे बचे।`),
      d => {
        traysAndLoose(d, ORANGES.suraj, 0.2);
      },
      ['orange'],
    ),
    step(
      'more-tens',
      cap(`${ORANGES.suraj} has ${tensOf(ORANGES.suraj)} tens. ${ORANGES.other} has ${tensOf(ORANGES.other)} tens. So ${ORANGES.suraj} is more.`, `${ORANGES.suraj} में ${tensOf(ORANGES.suraj)} दहाई हैं, ${ORANGES.other} में ${tensOf(ORANGES.other)}। इसलिए ${ORANGES.suraj} अधिक है।`),
      d => {
        sideBySide(d, ORANGES.suraj, ORANGES.other);
      },
      ['more', 'orange'],
    ),
    step(
      'same-tens',
      cap(`${ORANGES.sameTens} and ${ORANGES.suraj} both have 4 tens. ${onesOf(ORANGES.sameTens)} ones is more than ${onesOf(ORANGES.suraj)}.`, `${ORANGES.sameTens} और ${ORANGES.suraj} दोनों में 4 दहाई हैं। ${onesOf(ORANGES.sameTens)} इकाई, ${onesOf(ORANGES.suraj)} से अधिक हैं।`),
      d => {
        sideBySide(d, ORANGES.sameTens, ORANGES.suraj);
      },
      ['more'],
      pick(
        cap('Which is less: 27 bananas or 72 bananas?', 'कौन-से कम हैं: 27 केले या 72 केले?'),
        cap('27 bananas', '27 केले'),
        [cap('72 bananas', '72 केले'), cap('Both the same', 'दोनों बराबर')],
        cap('27 has 2 tens. 72 has 7 tens.', '27 में 2 दहाई हैं। 72 में 7 दहाई हैं।'),
        1,
      ),
    ),
  ],
};

/** A number as trays of ten (two to a row) and loose fruit, in a half of the picture centred on x = cx. */
function halfTrays(d: Draw, n: number, cx: number, at: number): void {
  const w = 44;
  const t = tensOf(n);
  for (let i = 0; i < t; i++) {
    tray(d, cx - 46 + (i % 2) * (w + 6), 52 + Math.floor(i / 2) * 30, w, { at: at + i * 0.25 });
  }
  counters(d, gridPts(onesOf(n), 2, cx + 52, 60, 13), { at: at + t * 0.25 + 0.2, every: 0.08, r: 5, role: 'accent' });
}

/** Two numbers as trays and loose fruit, side by side, with the bigger one marked. */
function sideBySide(d: Draw, a: number, b: number): void {
  d.line([160, 30], [160, 170], { role: 'grid', stroke: 1.5, at: 0.1 });
  halfTrays(d, a, 82, 0.2);
  halfTrays(d, b, 238, 1.4);
  d.text([82, 150], String(a), { size: 22, role: a > b ? 'primary' : 'ink', at: 2.6 });
  d.text([238, 150], String(b), { size: 22, role: b > a ? 'primary' : 'ink', at: 2.6 });
  d.text([a > b ? 82 : 238, 178], cap('more', 'अधिक'), { size: 16, role: 'primary', at: 3 });
  d.text([160, 222], `${Math.max(a, b)} > ${Math.min(a, b)}`, { size: 18, at: 3.2 });
}

// ---------------------------------------------------------------------------------------------------
// Biggest and smallest two-digit numbers.

const SWAP = [3, 5] as const;

const biggestSmallest: Lesson = {
  id: 'c2-maths-ch1-biggest-smallest',
  section: SECTION.compare,
  title: cap('Biggest and smallest', 'सबसे बड़ी और सबसे छोटी'),
  steps: [
    step(
      'swap',
      cap(`Swap the cards: ${make(SWAP[0], SWAP[1])} becomes ${make(SWAP[1], SWAP[0])}. ${make(SWAP[1], SWAP[0])} is bigger. It has ${SWAP[1]} tens.`, `कार्ड बदलो: ${make(SWAP[0], SWAP[1])} से ${make(SWAP[1], SWAP[0])} बना। ${make(SWAP[1], SWAP[0])} बड़ी है, इसमें ${SWAP[1]} दहाई हैं।`),
      d => {
        toTable(d, 108, 40, 52, null, null, { at: 0.1 });
        card(d, [134, 113], 36, String(SWAP[0]), { at: 0.4, size: 24, h: 40, move: { at: 1.6, dur: 1, translate: [52, 0] } });
        card(d, [186, 113], 36, String(SWAP[1]), { at: 0.6, size: 24, h: 40, role: 'primary', move: { at: 1.6, dur: 1, translate: [-52, 0] } });
        d.text([160, 175], `${make(SWAP[0], SWAP[1])} → ${make(SWAP[1], SWAP[0])}`, { size: 20, at: 2.8 });
      },
    ),
    step(
      'largest',
      cap(`The biggest two-digit number is ${WHO_AM_I.largest}. The smallest is ${WHO_AM_I.smallest}.`, `दो अंकों की सबसे बड़ी संख्या ${WHO_AM_I.largest} है। सबसे छोटी ${WHO_AM_I.smallest} है।`),
      d => {
        card(d, [100, 90], 70, String(WHO_AM_I.largest), { at: 0.2, size: 30, h: 50, role: 'primary' });
        card(d, [220, 90], 70, String(WHO_AM_I.smallest), { at: 0.8, size: 30, h: 50 });
        d.text([100, 145], cap('biggest', 'सबसे बड़ी'), { size: 16, role: 'primary', at: 0.6 });
        d.text([220, 145], cap('smallest', 'सबसे छोटी'), { size: 16, at: 1.2 });
      },
      [],
      numPick(cap('The biggest two-digit number with different digits?', 'अलग-अलग अंकों वाली सबसे बड़ी दो अंकों की संख्या?'), WHO_AM_I.largestNoRepeat, [WHO_AM_I.largest, 89], cap('99 repeats 9. 98 is the biggest with two different digits.', '99 में 9 दोहराया है। अलग अंकों वाली सबसे बड़ी 98 है।'), 1),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Numbers around us: the boat race, a calendar, numbers as names.

/** A snake boat: a long low hull with a flag carrying its letter. */
function boat(d: Draw, x: number, y: number, name: string, at: number): void {
  d.path([[x - 4, y - 10], [x + 4, y + 4], [x + 50, y + 4], [x + 62, y - 6]], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  [10, 22, 34, 46].forEach(k => d.circle([x + k, y - 3], 3, { role: 'ink', stroke: 1.5, at: at + 0.2, dur: 0.1 }));
  d.line([x + 28, y - 3], [x + 28, y - 26], { role: 'ink', stroke: 1.5, at: at + 0.2, dur: 0.2 });
  d.poly([[x + 28, y - 26], [x + 44, y - 21], [x + 28, y - 16]], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.4, at: at + 0.3, dur: 0.2 });
  d.text([x + 17, y - 14], name, { size: 13, at: at + 0.4, dur: 0.2 });
}

const FINISH_X = 36;
const boatY = (i: number): number => 54 + i * 32;
const boatX = (gap: number): number => FINISH_X + 6 + gap * 0.75;

function race(d: Draw, at: number): void {
  d.line([FINISH_X, 26], [FINISH_X, 196], { role: 'primary', stroke: 3, dash: true, at, dur: 0.4 });
  d.text([FINISH_X + 4, 214], cap('Finish', 'समाप्ति रेखा'), { size: 13, anchor: 'start', role: 'primary', at, dur: 0.3 });
  BOATS.forEach((b, i) => boat(d, boatX(b.gap), boatY(i), b.name, at + 0.3 + i * 0.2));
}

const boatRace: Lesson = {
  id: 'c2-maths-ch1-boat-race',
  section: SECTION.around,
  title: cap('Who comes first?', 'पहले कौन आएगा?'),
  steps: [
    step(
      'race',
      cap(`A boat race in Kerala. Boat ${raceOrder()[0]} is nearest the finish line. It comes first.`, `केरल में नाव दौड़। नाव ${raceOrder()[0]} समाप्ति रेखा के सबसे पास है। वह पहले आएगी।`),
      d => {
        race(d, 0.1);
      },
      ['boat', 'first'],
    ),
    step(
      'places',
      cap('Look at each boat. 1st, 2nd, 3rd, 4th, 5th.', 'हर नाव देखो। पहला, दूसरा, तीसरा, चौथा, पाँचवाँ।'),
      d => {
        race(d, 0);
        const order = raceOrder();
        BOATS.forEach((b, i) => {
          const place = order.indexOf(b.name);
          d.text([boatX(b.gap) + 68, boatY(i) - 2], ORDINALS[place] ?? cap('', ''), { size: 14, anchor: 'start', role: 'primary', at: 1.6 + place * 0.5 });
        });
      },
      ['first', 'second', 'third'],
      pick(
        cap('Which boat comes third?', 'कौन-सी नाव तीसरी आएगी?'),
        both(raceOrder()[2] ?? ''),
        [both(raceOrder()[1] ?? ''), both(raceOrder()[3] ?? '')],
        cap(`Boats ${raceOrder()[0]} and ${raceOrder()[1]} are nearer the line. ${raceOrder()[2]} is next.`, `नाव ${raceOrder()[0]} और ${raceOrder()[1]} रेखा के अधिक पास हैं। फिर ${raceOrder()[2]}।`),
        2,
      ),
    ),
  ],
};

/** The August 2023 calendar grid; the given days are ringed. */
function calendar(d: Draw, ringed: readonly number[], at: number): (day: number) => Pt {
  const x0 = 34;
  const w = 36;
  const y0 = 44;
  const h = 26;
  const first = weekdayOf(1);
  DAY_HEAD.forEach((t, i) => d.text([x0 + i * w + w / 2, y0 - 8], t, { size: 12, role: i === 0 ? 'accent' : 'ink', at, dur: 0.2 }));
  const pos = (day: number): Pt => {
    const k = first + day - 1;
    return [x0 + (k % 7) * w + w / 2, y0 + Math.floor(k / 7) * h + h / 2];
  };
  const rows = Math.ceil((first + AUGUST.days) / 7);
  d.rect([x0, y0], [x0 + 7 * w, y0 + rows * h], { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  for (let r = 1; r < rows; r++) {
    d.line([x0, y0 + r * h], [x0 + 7 * w, y0 + r * h], { role: 'grid', stroke: 1, at, dur: 0.2 });
  }
  for (let day = 1; day <= AUGUST.days; day++) {
    const [x, y] = pos(day);
    d.text([x, y + 5], String(day), { size: 13, at: at + 0.2 + day * 0.02, dur: 0.1 });
  }
  ringed.forEach((day, i) => d.circle(pos(day), 12, { role: 'primary', stroke: 2.5, at: at + 1 + i * 0.5, dur: 0.3 }));
  return pos;
}

const calendarLesson: Lesson = {
  id: 'c2-maths-ch1-calendar',
  section: SECTION.around,
  title: cap('Read a calendar', 'कैलेंडर पढ़ो'),
  steps: [
    step(
      'independence',
      cap(`This is August 2023. Independence Day is on ${FESTIVALS.independence} August, a ${dayName(weekdayOf(FESTIVALS.independence)).en}.`, `यह अगस्त 2023 है। स्वतंत्रता दिवस ${FESTIVALS.independence} अगस्त, ${dayName(weekdayOf(FESTIVALS.independence)).hi} को है।`),
      d => {
        calendar(d, [FESTIVALS.independence], 0.1);
        d.text([160, 222], cap('August 2023', 'अगस्त 2023'), { size: 18, at: 0.1 });
      },
      ['calendar', 'month'],
    ),
    step(
      'onam',
      cap(`Onam is on ${FESTIVALS.onam} August. Raksha Bandhan is the next day, ${FESTIVALS.rakhi} August.`, `ओणम ${FESTIVALS.onam} अगस्त को है। रक्षाबंधन अगले दिन, ${FESTIVALS.rakhi} अगस्त को है।`),
      d => {
        calendar(d, [FESTIVALS.onam, FESTIVALS.rakhi], 0.1);
        d.text([160, 222], cap('August 2023', 'अगस्त 2023'), { size: 18, at: 0.1 });
      },
      ['calendar', 'festival'],
      pick(
        cap(`Raksha Bandhan is on ${FESTIVALS.rakhi} August. Which day is it?`, `रक्षाबंधन ${FESTIVALS.rakhi} अगस्त को है। उस दिन कौन-सा वार है?`),
        dayName(weekdayOf(FESTIVALS.rakhi)),
        [dayName(weekdayOf(FESTIVALS.onam)), dayName((weekdayOf(FESTIVALS.rakhi) + 1) % 7)],
        cap('Look at the top of its column.', 'उसके स्तंभ के ऊपर देखो।'),
        0,
      ),
    ),
    step(
      'jersey',
      cap('Numbers can also be names. Arya plays in jersey number 17.', 'संख्याएँ नाम भी होती हैं। आर्य जर्सी नंबर 17 पहनकर खेलता है।'),
      d => {
        front(d, { at: [130, 200], pose: 'wave', height: 150, start: 0.1 });
        d.poly([[110, 96], [150, 96], [146, 140], [114, 140]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.6 });
        d.text([130, 126], '17', { size: 20, role: 'primary', at: 0.8 });
        thing(d, 'ball', { at: [220, 184], size: 14, start: 1 });
      },
      ['number', 'football'],
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 1,
  topicId: 'class2.maths.1',
  title: chapterTitle(2, 'maths', 1),
  sections: [
    { id: SECTION.groups, title: cap('Counting in groups', 'समूह में गिनना'), ref: '1' },
    { id: SECTION.tens, title: cap('Tens and ones', 'दहाई और इकाई'), ref: '1' },
    { id: SECTION.compare, title: cap('More or less', 'अधिक या कम'), ref: '1' },
    { id: SECTION.around, title: cap('Numbers around us', 'हमारे आसपास संख्याएँ'), ref: '1' },
  ],
  lessons: [countInGroups, chikooTrays, blockSticks, make100, tensOnesLesson, makeNumbers, compare, biggestSmallest, boatRace, calendarLesson],
};

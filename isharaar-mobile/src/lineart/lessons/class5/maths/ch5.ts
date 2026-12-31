/**
 * Picture lessons for Class 5 Maths, chapter 5: Far and Near (दूर और पास). Book: Maths Mela, eemm105.pdf /
 * ehmm105.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch5-`.
 * Test: __tests__/lineart/class5/maths/chapter5.test.ts.
 *
 * Hindi words are the Hindi book's: मि.मी., से.मी., मी., कि.मी., दोहरी संख्या-रेखा, जल-केंद्र, प्रतिमा, पैमाना, तार,
 * अंतर, इंच, फुट. Every length is kept as a whole number of its smaller unit and written out ("8 km 100 m") by code,
 * so each conversion, sum and difference is computed, never typed.
 */
import type { Draw } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { numberLine } from '@/lineart/gen/numberline';
import { person } from '@/lineart/gen/figures';
import { arrow, askAt, askNum, bi, box, bracket, columnWork, g, gs } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const T = bi;

// ---------------------------------------------------------------------------------------------------
// Writing lengths.

export type Unit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft';
export const UNIT: Record<Unit, Bi> = {
  mm: T('mm', 'मि.मी.'),
  cm: T('cm', 'से.मी.'),
  m: T('m', 'मी.'),
  km: T('km', 'कि.मी.'),
  in: T('in', 'इंच'),
  ft: T('ft', 'फुट'),
};
const join = (parts: ReadonlyArray<readonly [number, Unit]>): Bi => ({
  en: parts.map(([v, u]) => `${g(v)} ${UNIT[u].en}`).join(' '),
  hi: parts.map(([v, u]) => `${g(v)} ${UNIT[u].hi}`).join(' '),
});
/** One length in one unit: 42 m. */
export const len = (n: number, u: Unit): Bi => join([[n, u]]);
/** A length counted in `small` units written as big and small: 8,100 m → 8 km 100 m (`per` small units make 1 big). */
export function two(n: number, big: Unit, small: Unit, per: number): Bi {
  const a = Math.floor(n / per);
  const b = n % per;
  return join(a === 0 ? [[b, small]] : b === 0 ? [[a, big]] : [[a, big], [b, small]]);
}
export const kmM = (m: number): Bi => two(m, 'km', 'm', 1000);
export const mCm = (cm: number): Bi => two(cm, 'm', 'cm', 100);
export const cmMm = (mm: number): Bi => two(mm, 'cm', 'mm', 10);
export const ftIn = (inches: number): Bi => two(inches, 'ft', 'in', 12);

/** Fills each `{}` of an English and a Hindi pattern with the same values, each in its own language. */
export function fmt(en: string, hi: string, ...vals: ReadonlyArray<Bi | number>): Bi {
  const pick = (v: Bi | number | undefined, k: 'en' | 'hi'): string => (v === undefined ? '' : typeof v === 'number' ? g(v) : v[k]);
  let i = 0;
  let j = 0;
  return { en: en.replace(/\{\}/g, () => pick(vals[i++], 'en')), hi: hi.replace(/\{\}/g, () => pick(vals[j++], 'hi')) };
}

// ---------------------------------------------------------------------------------------------------
// Small drawings used by several lessons.

/**
 * A double number line: the same amounts in two units, one line above the other, joined by dashed rungs. The tick
 * labels are bare numbers; each line's unit is written once at its left end. `factor` sits on an arrow from the
 * bottom line up to the top one.
 */
export function doubleLine(
  d: Draw,
  top: readonly string[],
  bottom: readonly string[],
  o: { at: number; topUnit: Bi; bottomUnit?: Bi; factor?: string; y1?: number; y2?: number; hot?: number },
): void {
  const y1 = o.y1 ?? 80;
  const y2 = o.y2 ?? 150;
  const x0 = 88;
  const x1 = 306;
  const n = top.length;
  const xs = top.map((_, i) => x0 + ((x1 - x0) * (i + 0.5)) / n);
  d.line([x0, y1], [x1, y1], { role: 'ink', stroke: 2.5, at: o.at, dur: 0.4 });
  d.line([x0, y2], [x1, y2], { role: 'ink', stroke: 2.5, at: o.at, dur: 0.4 });
  d.text([10, y1 + 5], o.topUnit, { size: 14, role: 'primary', anchor: 'start', at: o.at });
  if (o.bottomUnit) d.text([10, y2 + 5], o.bottomUnit, { size: 14, anchor: 'start', at: o.at });
  xs.forEach((x, i) => {
    const t = o.at + 0.4 + i * 0.35;
    const hot = o.hot === i;
    d.line([x, y1 - 5], [x, y1 + 5], { role: 'ink', stroke: 2, at: t, dur: 0.1 });
    d.line([x, y2 - 5], [x, y2 + 5], { role: 'ink', stroke: 2, at: t, dur: 0.1 });
    d.line([x, y1 + 8], [x, y2 - 8], { role: hot ? 'accent' : 'ink', stroke: hot ? 2.5 : 1, dash: true, at: t + 0.1, dur: 0.2 });
    d.text([x, y1 - 12], top[i] ?? '', { size: 13, role: hot ? 'accent' : 'primary', at: t, dur: 0.2 });
    d.text([x, y2 + 24], bottom[i] ?? '', { size: 13, role: hot ? 'accent' : 'ink', at: t + 0.15, dur: 0.2 });
  });
  if (o.factor) {
    arrow(d, [30, y2 - 14], [30, y1 + 14], { role: 'accent', stroke: 2, at: o.at + 0.3 });
    d.text([36, (y1 + y2) / 2 + 5], o.factor, { size: 13, role: 'accent', anchor: 'start', at: o.at + 0.5 });
  }
}

/** A total split into two parts, and the parts rewritten below: 540 cm → 500 cm + 40 cm → 5 m 40 cm. */
export function splitTree(d: Draw, total: Bi, a: Bi, b: Bi, aNew: Bi, result: Bi, at: number): void {
  box(d, 100, 24, 120, 34, total, { at, size: 16 });
  arrow(d, [140, 60], [92, 92], { at: at + 0.5 });
  arrow(d, [180, 60], [228, 92], { at: at + 0.5 });
  box(d, 30, 96, 120, 32, a, { at: at + 0.9, size: 15 });
  box(d, 170, 96, 120, 32, b, { at: at + 1.1, size: 15 });
  arrow(d, [90, 130], [90, 150], { at: at + 1.6 });
  d.text([90, 170], aNew, { size: 15, role: 'primary', at: at + 1.9 });
  d.text([230, 170], b, { size: 15, role: 'primary', at: at + 1.9 });
  equation(d, fmt('= {}', '= {}', result), at + 2.6, { role: 'accent' });
}

/** A ruler from `from` cm to `to` cm, `unit` scene units per cm, with a short mark for every millimetre. */
function mmRuler(d: Draw, x0: number, y: number, from: number, to: number, unit: number, at: number): (cm: number) => number {
  const xOf = (cm: number): number => x0 + (cm - from) * unit;
  d.rect([xOf(from) - 8, y], [xOf(to) + 8, y + 36], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at, dur: 0.3 });
  for (let k = from * 10; k <= to * 10; k++) {
    const x = xOf(k / 10);
    const h = k % 10 === 0 ? 14 : k % 5 === 0 ? 9 : 5;
    d.line([x, y], [x, y + h], { role: 'ink', stroke: k % 10 === 0 ? 1.5 : 1, at: at + 0.2 + (k - from * 10) * 0.01, dur: 0.05 });
    if (k % 10 === 0) d.text([x, y + 30], String(k / 10), { size: 13, at: at + 0.3 + (k - from * 10) * 0.01, dur: 0.1 });
  }
  return xOf;
}

// ---------------------------------------------------------------------------------------------------
// Metre or centimetre (p. 57).

export const UNIT_ITEMS: ReadonlyArray<{ what: Bi; n: number; u: Unit }> = [
  { what: T('India Gate', 'इंडिया गेट'), n: 42, u: 'm' },
  { what: T('elephant’s trunk', 'हाथी की सूँड'), n: 2, u: 'm' },
  { what: T('handkerchief', 'रुमाल'), n: 40, u: 'cm' },
  { what: T('mobile phone', 'मोबाइल फोन'), n: 13, u: 'cm' },
];

const units: Lesson = {
  id: 'c5-maths-ch5-units',
  section: 'units',
  title: T('Metre or centimetre?', 'मीटर या सेंटीमीटर?'),
  steps: [
    step(
      'stick',
      T('A metre stick has 100 centimetres on it. So 1 m = 100 cm. Long things are measured in metres, short things in centimetres.', 'मीटर के डंडे पर 100 सेंटीमीटर होते हैं। तो 1 मी. = 100 से.मी.। लंबी चीज़ें मीटर में और छोटी चीज़ें सेंटीमीटर में मापते हैं।'),
      d => {
        const x0 = 30;
        const w = 260;
        const y = 80;
        d.rect([x0 - 10, y], [x0 + w + 12, y + 34], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.2, dur: 0.4 });
        for (let c = 0; c <= 100; c += 10) {
          const x = x0 + (w * c) / 100;
          d.line([x, y], [x, y + 12], { role: 'ink', stroke: 1.5, at: 0.5 + c * 0.015, dur: 0.1 });
          d.text([x, y + 28], String(c), { size: 12, at: 0.6 + c * 0.015, dur: 0.1 });
        }
        bracket(d, x0, x0 + w, y - 14, T('1 metre', '1 मीटर'), { at: 2.4, up: true, role: 'primary', size: 15 });
        bracket(d, x0, x0 + w / 10, y + 48, T('10 cm', '10 से.मी.'), { at: 3.2, role: 'accent', size: 13 });
        equation(d, T('1 m = 100 cm', '1 मी. = 100 से.मी.'), 4);
      },
      ['metre', 'centimetre', 'length'],
    ),
    step(
      'which',
      fmt('India Gate is {} tall and an elephant’s trunk about {} long. A handkerchief is {} and a phone {}.', 'इंडिया गेट {} ऊँचा है और हाथी की सूँड लगभग {} लंबी। रुमाल {} और फोन {} का है।', ...UNIT_ITEMS.map(it => len(it.n, it.u))),
      d => {
        box(d, 16, 30, 136, 34, T('metre (m)', 'मीटर (मी.)'), { at: 0.2, size: 15, fill: 'primary', fillOpacity: 0.2 });
        box(d, 168, 30, 136, 34, T('centimetre (cm)', 'सेंटीमीटर (से.मी.)'), { at: 0.4, size: 15, fill: 'accent', fillOpacity: 0.2 });
        UNIT_ITEMS.forEach((it, i) => {
          const col = it.u === 'm' ? 0 : 1;
          const row = UNIT_ITEMS.filter((o, k) => k < i && o.u === it.u).length;
          const x = 84 + col * 152;
          d.text([x, 100 + row * 50], it.what, { size: 14, at: 0.8 + i * 0.7 });
          d.text([x, 122 + row * 50], len(it.n, it.u), { size: 16, role: col === 0 ? 'primary' : 'accent', at: 1 + i * 0.7 });
        });
      },
      ['height', 'length', 'measure'],
      askAt(T('Two buttons on a shirt are 5 ___ apart. Which unit?', 'कमीज़ के दो बटन 5 ___ दूर हैं। कौन-सी इकाई?'), UNIT.cm, [UNIT.m, UNIT.km], 0, T('A button gap is shorter than your hand, so centimetres: 5 cm.', 'बटनों की दूरी हथेली से छोटी है, तो सेंटीमीटर: 5 से.मी.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Same length, different units; comparing rods (p. 57-58).

/** Shikha and Sonu's saris and stoles: the length in cm, then the same length as m and cm. */
export const SARIS: ReadonlyArray<readonly [number, number, number]> = [
  [204, 2, 4],
  [540, 5, 40],
  [750, 6, 150],
  [240, 2, 40],
  [404, 2, 204],
];
/** Ritika's rods: each side as [m, cm]; compared after changing both to cm. */
export const RODS: ReadonlyArray<readonly [readonly [number, number], readonly [number, number]]> = [
  [
    [0, 456],
    [5, 0],
  ],
  [
    [0, 55 + 200],
    [0, 200 + 54],
  ],
  [
    [6, 5],
    [6, 50],
  ],
  [
    [2, 150],
    [3, 50],
  ],
  [
    [0, 238],
    [1, 138],
  ],
];
export const toCm = ([m, cm]: readonly [number, number]): number => m * 100 + cm;
export const sign = (a: number, b: number): '<' | '=' | '>' => (a < b ? '<' : a > b ? '>' : '=');

const sameLen: Lesson = {
  id: 'c5-maths-ch5-same-length',
  section: 'units',
  title: T('Different units, same length', 'विभिन्न इकाइयाँ, एक ही माप'),
  steps: [
    step(
      'double-line',
      T('A double number line: centimetres on top, metres below. Every metre is 100 cm, so 2 m = 200 cm and 5 m = 500 cm.', 'दोहरी संख्या-रेखा: ऊपर सेंटीमीटर, नीचे मीटर। हर मीटर 100 से.मी. है, तो 2 मी. = 200 से.मी. और 5 मी. = 500 से.मी.।'),
      d => {
        const ms = [1, 2, 3, 4, 5];
        doubleLine(
          d,
          ms.map(m => g(m * 100)),
          ms.map(m => g(m)),
          { at: 0.2, topUnit: UNIT.cm, bottomUnit: UNIT.m, factor: '×100', hot: 4 },
        );
      },
      ['metre', 'centimetre', 'number line'],
    ),
    step(
      'saris',
      fmt('Shikha and Sonu measure saris. {} is {} and {} more, that is {}.', 'शिखा और सोनू साड़ियाँ मापते हैं। {} में {} और {} हैं, यानी {}।', len(540, 'cm'), len(500, 'cm'), len(40, 'cm'), mCm(540)),
      d => splitTree(d, len(540, 'cm'), len(500, 'cm'), len(40, 'cm'), len(5, 'm'), mCm(540), 0.2),
      ['sari', 'metre', 'centimetre'],
      askAt(T('Which is the same as 750 cm?', '750 से.मी. किसके बराबर है?'), T('6 m 150 cm', '6 मी. 150 से.मी.'), [T('7 m 5 cm', '7 मी. 5 से.मी.'), T('75 m', '75 मी.')], 0, T('6 m = 600 cm, and 600 cm + 150 cm = 750 cm.', '6 मी. = 600 से.मी., और 600 + 150 = 750 से.मी.।')),
    ),
    step(
      'rods',
      T('Ritika compares rods. Change both to cm first: 2 m 150 cm = 350 cm and 3 m 50 cm = 350 cm. They are equal.', 'रितिका छड़ों की तुलना करती है। पहले दोनों को से.मी. में बदलो: 2 मी. 150 से.मी. = 350 से.मी. और 3 मी. 50 से.मी. = 350 से.मी.। दोनों बराबर।'),
      d => {
        const [a, b] = RODS[3] ?? [
          [0, 0],
          [0, 0],
        ];
        const scale = 250 / toCm(a);
        [a, b].forEach(([m, cm], r) => {
          const y = 40 + r * 70;
          const wm = m * 100 * scale;
          const t = 0.3 + r * 1.2;
          box(d, 35, y, wm, 30, len(m, 'm'), { at: t, size: 14, fill: 'primary', fillOpacity: 0.25 });
          box(d, 35 + wm, y, cm * scale, 30, '', { at: t + 0.4, fill: 'accent', fillOpacity: 0.3 });
          d.text([35 + wm + (cm * scale) / 2, y + 48], len(cm, 'cm'), { size: 13, role: 'accent', at: t + 0.6 });
        });
        bracket(d, 35, 285, 188, fmt('both {}', 'दोनों {}', len(toCm(a), 'cm')), { at: 3.2, size: 15 });
      },
      ['compare', 'equal', 'length'],
      askAt(T('Compare: 456 cm ___ 5 m', 'तुलना करो: 456 से.मी. ___ 5 मी.'), T('456 cm < 5 m', '456 से.मी. < 5 मी.'), [T('456 cm > 5 m', '456 से.मी. > 5 मी.'), T('456 cm = 5 m', '456 से.मी. = 5 मी.')], 1, T('5 m = 500 cm, and 456 is less than 500.', '5 मी. = 500 से.मी., और 456, 500 से कम है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tallest statues (p. 58). Heights are read from the book's picture.

export const STATUES: ReadonlyArray<{ name: Bi; m: number }> = [
  { name: T('Statue of Unity', 'स्टैच्यू ऑफ यूनिटी'), m: 182 },
  { name: T('Spring Temple Buddha', 'स्प्रिंग टेंपल बुद्ध'), m: 128 },
  { name: T('Guanyin of Nanshan', 'गुआनिन ऑफ नानशान'), m: 108 },
  { name: T('Statue of Liberty', 'स्टैच्यू ऑफ लिबर्टी'), m: 93 },
  { name: T('The Motherland Calls', 'दी मदरलैंड काल्स'), m: 91 },
  { name: T('Christ the Redeemer', 'क्राइस्ट दा रिडीमर'), m: 38 },
];
const statue = (i: number) => STATUES[i] ?? { name: T('', ''), m: 0 };
/** The two statues whose heights are closest (or farthest apart). */
export function statuePair(closest: boolean): readonly [number, number] {
  let best: readonly [number, number] = [0, 1];
  let bestGap = closest ? Infinity : -1;
  STATUES.forEach((a, i) =>
    STATUES.forEach((b, j) => {
      const gap = Math.abs(a.m - b.m);
      if (j > i && (closest ? gap < bestGap : gap > bestGap)) {
        best = [i, j];
        bestGap = gap;
      }
    }),
  );
  return best;
}
export const doubledToUnity = STATUES.findIndex(s => s.m * 2 === statue(0).m);

function statueBars(d: Draw, at: number, hot: readonly number[], rowH = 30): void {
  const scale = 130 / statue(0).m;
  STATUES.forEach((s, i) => {
    const y = 18 + i * rowH;
    const w = s.m * scale;
    const isHot = hot.includes(i);
    d.text([134, y + 15], s.name, { size: 12, anchor: 'end', at: at + i * 0.3 });
    d.rect([140, y], [140 + w, y + 20], { role: 'ink', stroke: isHot ? 2.5 : 1.5, fill: isHot ? 'accent' : 'primary', fillOpacity: 0.45, at: at + i * 0.3, dur: 0.3 });
    d.text([144 + w, y + 15], len(s.m, 'm'), { size: 12, anchor: 'start', role: isHot ? 'accent' : 'ink', at: at + 0.2 + i * 0.3 });
  });
}

const statues: Lesson = {
  id: 'c5-maths-ch5-statues',
  section: 'units',
  title: T('The world’s tallest statues', 'विश्व की सबसे ऊँची प्रतिमाएँ'),
  steps: [
    step(
      'heights',
      fmt('Some of the tallest statues in the world. The tallest is the Statue of Unity in India, {} high.', 'विश्व की कुछ सबसे ऊँची प्रतिमाएँ। सबसे ऊँची भारत की स्टैच्यू ऑफ यूनिटी है, {} ऊँची।', len(statue(0).m, 'm')),
      d => statueBars(d, 0.2, [0]),
      ['height', 'metre', 'compare'],
    ),
    step(
      'differences',
      fmt('Unity minus Liberty: {} − {} = {}. The closest pair is Liberty and The Motherland Calls, only {} apart.', 'यूनिटी में से लिबर्टी: {} − {} = {}। सबसे पास की जोड़ी लिबर्टी और दी मदरलैंड काल्स, केवल {} का अंतर।', statue(0).m, statue(3).m, len(statue(0).m - statue(3).m, 'm'), len(statue(3).m - statue(4).m, 'm')),
      d => {
        const [i, j] = statuePair(true);
        statueBars(d, 0.2, [i, j], 27);
        d.text([160, 196], `${statue(0).m} − ${statue(3).m} = ${statue(0).m - statue(3).m}`, { size: 16, at: 2.4 });
        d.text([160, 222], `${statue(i).m} − ${statue(j).m} = ${statue(i).m - statue(j).m}`, { size: 16, role: 'accent', at: 3.2 });
      },
      ['height', 'subtraction', 'compare'],
      askAt(T('Which statue, if doubled, is as tall as the Statue of Unity?', 'किस प्रतिमा की ऊँचाई दोगुनी करने पर स्टैच्यू ऑफ यूनिटी जितनी होगी?'), statue(doubledToUnity).name, [statue(3).name, statue(2).name], 2, fmt('{} × 2 = {}, the height of the Statue of Unity.', '{} × 2 = {}, स्टैच्यू ऑफ यूनिटी की ऊँचाई।', len(statue(doubledToUnity).m, 'm'), len(statue(0).m, 'm'))),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The kilometre and the ropes (p. 59-60).

export const ROPES = [500, 250, 200, 100] as const;
export const ropesFor = (m: number): number => 1000 / m;

const kilometre: Lesson = {
  id: 'c5-maths-ch5-kilometre',
  section: 'km',
  title: T('The kilometre', 'किलोमीटर'),
  steps: [
    step(
      'thousand',
      T('Long distances are measured in kilometres. When we walk 1,000 m we have walked 1 km. Kilo means thousand.', 'लंबी दूरी किलोमीटर में मापते हैं। 1,000 मी. चलने पर हम 1 कि.मी. चलते हैं। किलो का अर्थ है हजार।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 1000, step: 100, x0: 30, x1: 290, y: 130, labelEvery: 2, size: 12, label: v => g(v), at: 0.2 });
        person(d, { at: [nl.at(0)[0] + 6, 116], pose: 'walk', height: 60, start: 1 });
        arrow(d, [60, 100], [280, 100], { role: 'primary', stroke: 2.5, at: 1.6, dur: 1.2 });
        d.text([270, 80], T('1 km', '1 कि.मी.'), { size: 16, role: 'primary', at: 2.8 });
        equation(d, T('1,000 m = 1 km', '1,000 मी. = 1 कि.मी.'), 3.4);
      },
      ['kilometre', 'metre', 'distance'],
    ),
    step(
      'ropes',
      T('How many ropes make 1 km? Two ropes of 500 m, four of 250 m, five of 200 m, or ten of 100 m.', '1 कि.मी. के लिए कितनी रस्सियाँ? 500 मी. की दो, 250 मी. की चार, 200 मी. की पाँच, या 100 मी. की दस।'),
      d => {
        ROPES.forEach((m, i) => {
          const y = 34 + i * 46;
          const n = ropesFor(m);
          const w = 200 / n;
          const t = 0.3 + i * 1.3;
          d.text([64, y + 17], len(m, 'm'), { size: 13, anchor: 'end', at: t });
          for (let k = 0; k < n; k++) {
            d.rect([72 + k * w, y], [72 + (k + 1) * w, y + 24], { role: 'ink', stroke: 1.5, fill: k % 2 ? 'accent' : 'primary', fillOpacity: 0.3, at: t + 0.1 + k * 0.08, dur: 0.15 });
          }
          d.text([280, y + 17], `× ${n}`, { size: 15, role: 'primary', anchor: 'start', at: t + 0.9 });
        });
        d.text([172, 222], T('each row = 1 km', 'हर पंक्ति = 1 कि.मी.'), { size: 15, role: 'accent', at: 5.8 });
      },
      ['kilometre', 'length', 'measure'],
      askNum(T('How many 10 m ropes make 1 km?', '1 कि.मी. बनाने के लिए 10 मी. की कितनी रस्सियाँ?'), ropesFor(10), [10, 1000], 1, T('1 km = 1,000 m, and 1,000 ÷ 10 = 100.', '1 कि.मी. = 1,000 मी., और 1,000 ÷ 10 = 100।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A 3 km race (p. 60). Stations, children and flags stand at every mark after the start, up to the finish.

export const RACE = { m: 3000, water: 500, child: 300, flag: 50 } as const;
/** Positions from the start: every `gap` metres after the start, up to and including the finish. */
export const marks = (gap: number): number[] => Array.from({ length: Math.floor(RACE.m / gap) }, (_, i) => (i + 1) * gap);

const race: Lesson = {
  id: 'c5-maths-ch5-race',
  section: 'km',
  title: T('Planning a 3 km race', '3 कि.मी. की दौड़ की योजना'),
  steps: [
    step(
      'water',
      fmt('Sheena and Jennifer plan a 3 km race. A water station stands at every 500 m mark up to the finish: {} stations.', 'शीना और जेनिफर 3 कि.मी. की दौड़ की योजना बनाती हैं। फिनिश तक हर 500 मी. पर जल-केंद्र: {} जल-केंद्र।', marks(RACE.water).length),
      d => {
        const nl = numberLine(d, { min: 0, max: RACE.m, step: RACE.water, x0: 30, x1: 290, y: 140, size: 12, label: v => g(v), at: 0.2 });
        d.text([30, 112], T('start', 'शुरू'), { size: 13, at: 0.4 });
        marks(RACE.water).forEach((m, i) => {
          const [x] = nl.at(m);
          const t = 1 + i * 0.5;
          d.poly([[x - 7, 100], [x + 7, 100], [x + 5, 124], [x - 5, 124]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: t, dur: 0.2 });
          d.text([x, 92], String(i + 1), { size: 12, role: 'primary', at: t + 0.1 });
        });
        d.text([290, 70], T('finish', 'फिनिश'), { size: 13, at: 3.8 });
        equation(d, `${g(RACE.m)} ÷ ${RACE.water} = ${marks(RACE.water).length}`, 4.4);
      },
      ['race', 'kilometre', 'metre'],
    ),
    step(
      'children',
      fmt('Children show the way every 300 m: at 300 m, 600 m, 900 m and so on to the finish. That needs {} children.', 'हर 300 मी. पर बच्चे रास्ता दिखाते हैं: 300 मी., 600 मी., 900 मी. ... फिनिश तक। {} बच्चे चाहिए।', marks(RACE.child).length),
      d => {
        const nl = numberLine(d, { min: 0, max: RACE.m, step: RACE.child, x0: 30, x1: 290, y: 150, labelEvery: 2, size: 12, label: v => g(v), at: 0.2 });
        marks(RACE.child).forEach((m, i) => {
          const [x] = nl.at(m);
          const t = 1 + i * 0.3;
          d.circle([x, 112], 5, { role: 'ink', stroke: 1.5, at: t, dur: 0.1 });
          d.line([x, 117], [x, 136], { role: 'ink', stroke: 2, at: t + 0.05, dur: 0.1 });
          d.text([x, 100], String(i + 1), { size: 12, role: 'primary', at: t + 0.1 });
        });
        equation(d, `${g(RACE.m)} ÷ ${RACE.child} = ${marks(RACE.child).length}`, 4.6);
      },
      ['race', 'child', 'distance'],
      askAt(T('Where does the 4th child stand?', 'चौथा बच्चा कहाँ खड़ा होगा?'), len(4 * RACE.child, 'm'), [len(5 * RACE.child, 'm'), len(3 * RACE.child, 'm')], 1, T('4 × 300 m = 1,200 m from the start.', '4 × 300 मी. = शुरू से 1,200 मी.।')),
    ),
    step(
      'flags',
      fmt('Red and blue flags take turns every 50 m up to the finish. 3,000 ÷ 50 = {} flags: {} red and {} blue.', 'हर 50 मी. पर लाल और नीले झंडे बारी-बारी से, फिनिश तक। 3,000 ÷ 50 = {} झंडे: {} लाल और {} नीले।', marks(RACE.flag).length, marks(RACE.flag).filter((_, i) => i % 2 === 0).length, marks(RACE.flag).filter((_, i) => i % 2 === 1).length),
      d => {
        const nl = numberLine(d, { min: 0, max: 300, step: RACE.flag, x0: 40, x1: 280, y: 160, size: 12, at: 0.2 });
        marks(RACE.flag)
          .filter(m => m <= 300)
          .forEach((m, i) => {
            const [x] = nl.at(m);
            const red = i % 2 === 0;
            const t = 1 + i * 0.5;
            d.line([x, 156], [x, 96], { role: 'ink', stroke: 2, at: t, dur: 0.15 });
            d.poly(red ? [[x, 96], [x + 22, 104], [x, 112]] : [[x, 96], [x + 20, 96], [x + 20, 112], [x, 112]], { role: red ? 'accent' : 'primary', stroke: 2, fill: red ? 'accent' : 'primary', fillOpacity: 0.6, at: t + 0.1, dur: 0.2 });
            d.text([x + 6, 86], red ? T('red', 'लाल') : T('blue', 'नीला'), { size: 12, role: red ? 'accent' : 'primary', at: t + 0.2 });
          });
        d.text([160, 52], T('the first 300 m', 'पहले 300 मी.'), { size: 14, at: 0.6 });
        equation(d, `${g(RACE.m)} ÷ ${RACE.flag} = ${marks(RACE.flag).length}`, 4.4);
      },
      ['flag', 'race', 'metre'],
      askNum(T('Flags stand every 50 m up to the 3 km finish. How many flags?', '3 कि.मी. फिनिश तक हर 50 मी. पर झंडा। कितने झंडे?'), marks(RACE.flag).length, [30, 6], 2, T('3 km = 3,000 m, and 3,000 ÷ 50 = 60.', '3 कि.मी. = 3,000 मी., और 3,000 ÷ 50 = 60।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Vivek Express (p. 61).

export const STATIONS: ReadonlyArray<{ name: Bi; km: number }> = [
  { name: T('Dibrugarh', 'डिब्रूगढ़'), km: 0 },
  { name: T('Dimapur', 'दीमापुर'), km: 306 },
  { name: T('Guwahati', 'गुवाहाटी'), km: 556 },
  { name: T('Jalpaiguri Road', 'जलपाईगुड़ी रोड'), km: 983 },
  { name: T('Bhubaneswar', 'भुवनेश्वर'), km: 2007 },
  { name: T('Visakhapatnam', 'विशाखापट्टनम'), km: 2450 },
  { name: T('Vijayawada JN', 'विजयवाड़ा जंक्शन'), km: 2800 },
  { name: T('Coimbatore JN', 'कोयंबटूर जंक्शन'), km: 3675 },
  { name: T('Kanniyakumari', 'कन्याकुमारी'), km: 4187 },
];
const st = (name: string) => STATIONS.find(s => s.name.en === name) ?? { name: T(name, name), km: 0 };
export const between = (a: string, b: string): number => Math.abs(st(a).km - st(b).km);

/** The route to scale on one line, two stations marked and the gap between them bracketed. */
function routeGap(d: Draw, a: string, b: string, y: number, at: number, role: 'primary' | 'accent'): void {
  const x = (km: number): number => 20 + (km / 4187) * 280;
  [a, b].forEach((n, i) => {
    const s = st(n);
    d.circle([x(s.km), y], 5, { role, fill: role, fillOpacity: 1, stroke: 1, at: at + i * 0.3, dur: 0.2 });
    d.text([x(s.km), y - 12 - i * 16], s.name, { size: 12, role, at: at + i * 0.3 });
  });
  bracket(d, x(st(a).km), x(st(b).km), y + 14, len(between(a, b), 'km'), { at: at + 0.8, role, size: 14 });
}

const train: Lesson = {
  id: 'c5-maths-ch5-train',
  section: 'km',
  title: T('The longest train journey', 'सबसे लंबी रेल यात्रा'),
  steps: [
    step(
      'route',
      fmt('India’s longest train trip: the Vivek Express covers {}, Assam to Tamil Nadu. Each number counts from Dibrugarh.', 'विवेक एक्सप्रेस असम के डिब्रूगढ़ से तमिलनाडु के कन्याकुमारी तक {} चलती है। हर संख्या डिब्रूगढ़ से दूरी है।', len(st('Kanniyakumari').km, 'km')),
      d => {
        d.line([166, 20], [166, 216], { role: 'ink', stroke: 3, at: 0.2, dur: 0.8 });
        STATIONS.forEach((s, i) => {
          const y = 20 + i * 24.5;
          const t = 0.5 + i * 0.4;
          d.circle([166, y], 4.5, { role: 'primary', fill: 'primary', fillOpacity: 1, stroke: 1, at: t, dur: 0.1 });
          d.text([156, y + 5], s.name, { size: 12, anchor: 'end', at: t });
          d.text([178, y + 5], len(s.km, 'km'), { size: 12, anchor: 'start', role: 'primary', at: t + 0.1 });
        });
      },
      ['train', 'station', 'journey'],
    ),
    step(
      'between',
      fmt('To find the distance between two stations, subtract. Vijayawada to Jalpaiguri Road: 2,800 − 983 = {}.', 'दो स्टेशनों के बीच की दूरी के लिए घटाओ। विजयवाड़ा से जलपाईगुड़ी रोड: 2,800 − 983 = {}।', len(between('Vijayawada JN', 'Jalpaiguri Road'), 'km')),
      d => {
        d.line([20, 120], [300, 120], { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.5 });
        d.text([20, 150], '0', { size: 12, at: 0.3 });
        d.text([300, 150], g(4187), { size: 12, at: 0.3 });
        routeGap(d, 'Jalpaiguri Road', 'Vijayawada JN', 120, 0.8, 'accent');
        equation(d, `${g(2800)} − ${g(983)} = ${g(between('Vijayawada JN', 'Jalpaiguri Road'))}`, 2.4);
      },
      ['distance', 'subtraction', 'station'],
      askAt(T('How far is Guwahati (556 km) from Coimbatore JN (3,675 km)?', 'गुवाहाटी (556 कि.मी.) से कोयंबटूर जंक्शन (3,675 कि.मी.) कितनी दूर?'), len(between('Guwahati', 'Coimbatore JN'), 'km'), [len(556 + 3675, 'km'), len(between('Guwahati', 'Coimbatore JN') + 100, 'km')], 0, T('3,675 − 556 = 3,119 km.', '3,675 − 556 = 3,119 कि.मी.।')),
    ),
    step(
      'farther',
      fmt('Which pair is farther apart? Guwahati and Dimapur: {}. Bhubaneswar and Jalpaiguri Road: {}. The second pair.', 'कौन-सी जोड़ी अधिक दूर है? गुवाहाटी और दीमापुर: {}। भुवनेश्वर और जलपाईगुड़ी रोड: {}। दूसरी जोड़ी।', len(between('Guwahati', 'Dimapur'), 'km'), len(between('Bhubaneswar', 'Jalpaiguri Road'), 'km')),
      d => {
        d.line([20, 90], [300, 90], { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.5 });
        routeGap(d, 'Dimapur', 'Guwahati', 90, 0.6, 'primary');
        d.line([20, 180], [300, 180], { role: 'ink', stroke: 2.5, at: 1.8, dur: 0.5 });
        routeGap(d, 'Jalpaiguri Road', 'Bhubaneswar', 180, 2.2, 'accent');
      },
      ['distance', 'compare', 'train'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Millimetres (p. 62-63).

export const LINES_MM = [55, 36, 83, 36, 67] as const;

const millimetre: Lesson = {
  id: 'c5-maths-ch5-millimetre',
  section: 'mm',
  title: T('Millimetres', 'मिलीमीटर'),
  steps: [
    step(
      'zoom',
      T('Look closely between 1 cm and 2 cm on a scale. Small marks cut it into 10 equal parts. Each part is 1 millimetre (mm).', 'पैमाने पर 1 से.मी. और 2 से.मी. के बीच ध्यान से देखो। छोटे चिह्न इसे 10 समान भागों में बाँटते हैं। हर भाग 1 मिलीमीटर (मि.मी.) है।'),
      d => {
        const xOf = mmRuler(d, 40, 100, 0, 3, 80, 0.2);
        bracket(d, xOf(1), xOf(2), 88, T('10 mm', '10 मि.मी.'), { at: 1.6, up: true, role: 'accent', size: 15 });
        bracket(d, xOf(2), xOf(2.1), 150, T('1 mm', '1 मि.मी.'), { at: 2.4, role: 'primary', size: 13 });
        equation(d, T('1 cm = 10 mm', '1 से.मी. = 10 मि.मी.'), 3);
      },
      ['centimetre', 'scale', 'measure'],
    ),
    step(
      'draw',
      fmt('To draw a line of {}, go to 3 cm and then 6 small marks more. It is {} long.', '{} की रेखा खींचने के लिए 3 से.मी. तक जाओ, फिर 6 छोटे चिह्न और। यह {} लंबी है।', cmMm(36), len(36, 'mm')),
      d => {
        const xOf = mmRuler(d, 32, 110, 0, 8, 32, 0.2);
        d.line([xOf(0), 96], [xOf(3.6), 96], { role: 'accent', stroke: 4, at: 1.6, dur: 1 });
        d.text([xOf(3.6) + 6, 101], fmt('{} = {}', '{} = {}', cmMm(36), len(36, 'mm')), { size: 14, role: 'accent', anchor: 'start', at: 2.6 });
        equation(d, '3 × 10 + 6 = 36', 3.2);
      },
      ['scale', 'length', 'measure'],
      askAt(T('67 mm is the same as …', '67 मि.मी. बराबर है …'), cmMm(67), [len(67, 'cm'), T('6 m 7 cm', '6 मी. 7 से.मी.')], 2, T('67 mm = 60 mm + 7 mm = 6 cm 7 mm.', '67 मि.मी. = 60 मि.मी. + 7 मि.मी. = 6 से.मी. 7 मि.मी.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Changing units (p. 63-64).

export const PER: ReadonlyArray<readonly [Unit, Unit, number]> = [
  ['km', 'm', 1000],
  ['m', 'cm', 100],
  ['cm', 'mm', 10],
];
export const KM_LINE = [1, 9, 25, 41] as const;

const convert: Lesson = {
  id: 'c5-maths-ch5-convert',
  section: 'mm',
  title: T('Changing units', 'इकाइयाँ बदलना'),
  steps: [
    step(
      'chain',
      T('1 km = 1,000 m, 1 m = 100 cm and 1 cm = 10 mm. To change to a smaller unit, multiply. To a bigger unit, divide.', '1 कि.मी. = 1,000 मी., 1 मी. = 100 से.मी. और 1 से.मी. = 10 मि.मी.। छोटी इकाई में बदलने के लिए गुणा करो, बड़ी में भाग।'),
      d => {
        const xs = [16, 96, 176, 256];
        (['km', 'm', 'cm', 'mm'] as const).forEach((u, i) => box(d, xs[i] ?? 0, 90, 48, 40, UNIT[u], { at: 0.2 + i * 0.3, size: 16 }));
        PER.forEach(([, , n], i) => {
          const x = (xs[i] ?? 0) + 48;
          arrow(d, [x + 4, 100], [x + 28, 100], { role: 'primary', at: 1.6 + i * 0.6 });
          d.text([x + 16, 82], `×${g(n)}`, { size: 13, role: 'primary', at: 1.8 + i * 0.6 });
          arrow(d, [x + 28, 120], [x + 4, 120], { role: 'accent', at: 3.6 + i * 0.6 });
          d.text([x + 16, 148], `÷${g(n)}`, { size: 13, role: 'accent', at: 3.8 + i * 0.6 });
        });
        d.text([160, 196], T('smaller unit: multiply', 'छोटी इकाई: गुणा'), { size: 14, role: 'primary', at: 2.8 });
        d.text([160, 220], T('bigger unit: divide', 'बड़ी इकाई: भाग'), { size: 14, role: 'accent', at: 5.2 });
      },
      ['kilometre', 'metre', 'centimetre'],
    ),
    step(
      'km-line',
      T('Each km is 1,000 m, so 9 km = 9,000 m and 41 km = 41,000 m. Read the double number line up or down.', 'हर कि.मी. 1,000 मी. है, तो 9 कि.मी. = 9,000 मी. और 41 कि.मी. = 41,000 मी.। दोहरी संख्या-रेखा ऊपर या नीचे पढ़ो।'),
      d =>
        doubleLine(
          d,
          KM_LINE.map(k => g(k * 1000)),
          KM_LINE.map(k => g(k)),
          { at: 0.2, topUnit: UNIT.m, bottomUnit: UNIT.km, factor: '×1,000', hot: 3 },
        ),
      ['kilometre', 'metre', 'number line'],
      askAt(T('6 m 34 cm = ___ cm', '6 मी. 34 से.मी. = ___ से.मी.'), gs(6 * 100 + 34), [gs(6034), gs(6340)], 0, T('6 m = 600 cm, and 600 + 34 = 634 cm.', '6 मी. = 600 से.मी., और 600 + 34 = 634 से.मी.।')),
    ),
    step(
      'split',
      fmt('Split a big number: {} = {} + {}, that is {}.', 'बड़ी संख्या को बाँटो: {} = {} + {}, यानी {}।', len(5792, 'cm'), len(5700, 'cm'), len(92, 'cm'), mCm(5792)),
      d => splitTree(d, len(5792, 'cm'), len(5700, 'cm'), len(92, 'cm'), len(57, 'm'), mCm(5792), 0.2),
      ['metre', 'centimetre', 'length'],
      askAt(T('10,552 m is the same as …', '10,552 मी. बराबर है …'), kmM(10552), [T('105 km 52 m', '105 कि.मी. 52 मी.'), T('1 km 552 m', '1 कि.मी. 552 मी.')], 1, T('10,552 m = 10,000 m + 552 m = 10 km 552 m.', '10,552 मी. = 10,000 मी. + 552 मी. = 10 कि.मी. 552 मी.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Adding and subtracting lengths (p. 64-66).

export const SAJI = [3450, 4650] as const;
export const CABLE = { have: 6300, used: 1675 } as const;
export const SANCHI = { far: 48700, fall: 17900 } as const;

/** Regroup-free "bigger digit minus smaller digit", the usual slip. */
function noBorrow(a: number, b: number): number {
  let out = 0;
  for (let p = 1; p <= a; p *= 10) out += Math.abs((Math.floor(a / p) % 10) - (Math.floor(b / p) % 10)) * p;
  return out;
}

const addSub: Lesson = {
  id: 'c5-maths-ch5-add-subtract',
  section: 'ops',
  title: T('Adding and subtracting lengths', 'लंबाइयों का योग और अंतर'),
  steps: [
    step(
      'saji',
      fmt('Saji walked {}, then {}. In metres: 3,450 + 4,650 = 8,100 m, that is {}.', 'साजी {} चला, फिर {}। मीटर में: 3,450 + 4,650 = 8,100 मी., यानी {}।', kmM(SAJI[0]), kmM(SAJI[1]), kmM(SAJI[0] + SAJI[1])),
      d => {
        d.text([150, 34], UNIT.m, { size: 15, role: 'primary', at: 0.1 });
        columnWork(d, 190, 72, SAJI[0], SAJI[1], '+', { at: 0.3, cw: 24 });
        equation(d, fmt('= {}', '= {}', kmM(SAJI[0] + SAJI[1])), 4, { role: 'accent' });
      },
      ['kilometre', 'addition', 'distance'],
    ),
    step(
      'cable',
      fmt('Electricians had 63 m of cable and used {}. In cm: 6,300 − 1,675 = 4,625 cm. So {} is left.', 'विद्युतकर्मियों के पास 63 मी. तार था, {} लगा। से.मी. में: 6,300 − 1,675 = 4,625 से.मी.। तो {} बचा।', mCm(CABLE.used), mCm(CABLE.have - CABLE.used)),
      d => {
        d.text([150, 34], UNIT.cm, { size: 15, role: 'primary', at: 0.1 });
        columnWork(d, 190, 72, CABLE.have, CABLE.used, '−', { at: 0.3, cw: 24 });
        equation(d, fmt('= {}', '= {}', mCm(CABLE.have - CABLE.used)), 4.4, { role: 'accent' });
      },
      ['metre', 'subtraction', 'length'],
      askAt(T('Sanchi is 48 km 700 m away, a waterfall 17 km 900 m. How far apart?', 'साँची 48 कि.मी. 700 मी. दूर है, जल प्रपात 17 कि.मी. 900 मी.। दोनों में कितनी दूरी?'), kmM(SANCHI.far - SANCHI.fall), [kmM(noBorrow(SANCHI.far, SANCHI.fall)), kmM(SANCHI.far + SANCHI.fall)], 2, T('48,700 m − 17,900 m = 30,800 m = 30 km 800 m.', '48,700 मी. − 17,900 मी. = 30,800 मी. = 30 कि.मी. 800 मी.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Multiplying and dividing lengths (p. 66-67).

export const SHIRT = { cm: 180, children: 20 } as const;
export const CLOTH = { m: 5, rupees: 100 } as const;
export const CLOTH_LINE = [5, 10, 20, 40, 100] as const;
export const ROAD = { m: 12600, days: 6 } as const;
export const ANITA = { borderCm: 50, threadCm: 100, sariCm: 500, perMetre: 50 } as const;
export const anitaThreadCm = (ANITA.sariCm / ANITA.borderCm) * ANITA.threadCm;

const mulDiv: Lesson = {
  id: 'c5-maths-ch5-multiply-divide',
  section: 'ops',
  title: T('Multiplying and dividing lengths', 'लंबाइयों का गुणा और भाग'),
  steps: [
    step(
      'shirts',
      fmt('One shirt needs {} of cloth. For 20 shirts: 20 × 1 m = 20 m and 20 × 80 cm = 16 m. In all, {}.', 'एक शर्ट के लिए {} कपड़ा चाहिए। 20 शर्ट: 20 × 1 मी. = 20 मी. और 20 × 80 से.मी. = 16 मी.। कुल {}।', mCm(SHIRT.cm), mCm(SHIRT.cm * SHIRT.children)),
      d => {
        box(d, 90, 22, 140, 34, mCm(SHIRT.cm), { at: 0.2, size: 16 });
        d.text([60, 100], T('20 × 1 m', '20 × 1 मी.'), { size: 16, anchor: 'start', at: 0.8 });
        d.text([200, 100], fmt('= {}', '= {}', len(20, 'm')), { size: 16, anchor: 'start', role: 'primary', at: 1.2 });
        d.text([60, 140], T('20 × 80 cm', '20 × 80 से.मी.'), { size: 16, anchor: 'start', at: 1.8 });
        d.text([200, 140], fmt('= {}', '= {}', len(1600, 'cm')), { size: 16, anchor: 'start', role: 'primary', at: 2.2 });
        d.text([200, 166], fmt('= {}', '= {}', len(16, 'm')), { size: 16, anchor: 'start', role: 'primary', at: 2.8 });
        equation(d, fmt('20 m + 16 m = {}', '20 मी. + 16 मी. = {}', mCm(SHIRT.cm * SHIRT.children)), 3.6, { role: 'accent' });
      },
      ['cloth', 'multiplication', 'metre'],
    ),
    step(
      'cloth',
      fmt('Cloth costs ₹100 for 5 m, so 1 m costs 100 ÷ 5 = ₹{}. Double the length and the cost doubles too.', '5 मी. कपड़ा ₹100 का है, तो 1 मी. का मूल्य 100 ÷ 5 = ₹{}। लंबाई दोगुनी तो मूल्य भी दोगुना।', CLOTH.rupees / CLOTH.m),
      d =>
        doubleLine(
          d,
          CLOTH_LINE.map(m => g(m)),
          CLOTH_LINE.map(m => `₹${g((m * CLOTH.rupees) / CLOTH.m)}`),
          { at: 0.2, topUnit: UNIT.m, hot: 4 },
        ),
      ['cloth', 'metre', 'number line'],
      askNum(T('How many metres of this cloth can you buy for ₹2,000?', '₹2,000 में यह कपड़ा कितने मीटर मिलेगा?'), (2000 / CLOTH.rupees) * CLOTH.m, [400, 20], 0, T('₹2,000 is 20 × ₹100, so 20 × 5 m = 100 m.', '₹2,000 = 20 × ₹100, तो 20 × 5 मी. = 100 मी.।')),
    ),
    step(
      'road',
      fmt('A road of {} is laid in 6 equal days. 12 km ÷ 6 = 2 km and 600 m ÷ 6 = 100 m: {} a day.', '{} लंबी सड़क 6 दिनों में बराबर-बराबर बनती है। 12 कि.मी. ÷ 6 = 2 कि.मी. और 600 मी. ÷ 6 = 100 मी.: रोज़ {}।', kmM(ROAD.m), kmM(ROAD.m / ROAD.days)),
      d => {
        d.text([160, 50], kmM(ROAD.m), { size: 16, at: 0.2 });
        const w = 264 / ROAD.days;
        for (let k = 0; k < ROAD.days; k++) {
          box(d, 28 + k * w, 70, w, 40, '', { at: 0.6 + k * 0.4, fill: k % 2 ? 'accent' : 'primary', fillOpacity: 0.25 });
          d.text([28 + k * w + w / 2, 132], fmt('day {}', 'दिन {}', k + 1), { size: 12, at: 0.8 + k * 0.4 });
        }
        equation(d, fmt('{} ÷ 6 = {}', '{} ÷ 6 = {}', kmM(ROAD.m), kmM(ROAD.m / ROAD.days)), 3.6, { role: 'accent' });
      },
      ['road', 'kilometre', 'length'],
      askAt(T('1 m of thread covers 50 cm of border. How much thread for 5 m?', '50 से.मी. किनारे के लिए 1 मी. धागा। 5 मी. के लिए कितना धागा?'), mCm(anitaThreadCm), [len(5, 'm'), mCm(250)], 1, T('5 m = 500 cm is ten times 50 cm, so ten times 1 m: 10 m.', '5 मी. = 500 से.मी., यानी 50 से.मी. का दस गुना, तो धागा भी दस गुना: 10 मी.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Inches and feet (p. 68). The book rounds 1 inch to 2 cm 5 mm (it is 2.54 cm).

export const INCH_MM = 25;
export const FOOT_IN = 12;
export const footCm = (INCH_MM * FOOT_IN) / 10;
export const HEIGHT_IN = 4 * FOOT_IN + 6;

const inch: Lesson = {
  id: 'c5-maths-ch5-inch',
  section: 'other',
  title: T('Inches and feet', 'इंच और फुट'),
  steps: [
    step(
      'inch',
      fmt('Many rulers also show inches. 1 inch is about {}. 1 foot = 12 inches, about {}.', 'कई पैमानों पर इंच भी होते हैं। 1 इंच लगभग {} है। 1 फुट = 12 इंच, लगभग {}।', cmMm(INCH_MM), len(footCm, 'cm')),
      d => {
        const unit = 26;
        const x0 = 30;
        d.rect([x0 - 8, 60], [x0 + 10 * unit + 8, 160], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at: 0.2, dur: 0.3 });
        for (let c = 0; c <= 10; c++) {
          d.line([x0 + c * unit, 60], [x0 + c * unit, 72], { role: 'ink', stroke: 1.5, at: 0.4 + c * 0.05, dur: 0.05 });
          d.text([x0 + c * unit, 88], String(c), { size: 12, at: 0.5 + c * 0.05, dur: 0.1 });
        }
        d.text([x0 + 10 * unit + 8, 50], UNIT.cm, { size: 13, anchor: 'end', at: 0.5 });
        const inchW = 2.54 * unit;
        for (let k = 0; k <= 3; k++) {
          d.line([x0 + k * inchW, 160], [x0 + k * inchW, 146], { role: 'primary', stroke: 2, at: 1.4 + k * 0.2, dur: 0.05 });
          d.text([x0 + k * inchW, 138], String(k), { size: 13, role: 'primary', at: 1.5 + k * 0.2, dur: 0.1 });
        }
        d.text([x0 + 10 * unit + 8, 180], T('inches', 'इंच'), { size: 13, anchor: 'end', role: 'primary', at: 1.5 });
        bracket(d, x0, x0 + inchW, 174, T('1 inch', '1 इंच'), { at: 2.4, role: 'accent', size: 13 });
        equation(d, fmt('1 inch ≈ {}', '1 इंच ≈ {}', cmMm(INCH_MM)), 3);
      },
      ['inch', 'centimetre', 'scale'],
    ),
    step(
      'height',
      fmt('Heights are often said in feet and inches. A child of {} is 4 × 12 + 6 = {} inches tall.', 'ऊँचाई प्रायः फुट और इंच में बताते हैं। {} का बच्चा 4 × 12 + 6 = {} इंच लंबा है।', ftIn(HEIGHT_IN), HEIGHT_IN),
      d => {
        const foot = 34;
        const base = 206;
        d.line([200, base], [200, base - 5.5 * foot], { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.5 });
        for (let f = 0; f <= 5; f++) {
          d.line([200, base - f * foot], [214, base - f * foot], { role: 'ink', stroke: 2, at: 0.4 + f * 0.15, dur: 0.05 });
          d.text([220, base - f * foot + 5], len(f, 'ft'), { size: 12, anchor: 'start', at: 0.5 + f * 0.15 });
        }
        const top = base - (HEIGHT_IN / FOOT_IN) * foot;
        person(d, { at: [160, base], height: base - top, start: 1.4 });
        d.line([140, top], [206, top], { role: 'accent', stroke: 2.5, dash: true, at: 2.4, dur: 0.3 });
        d.text([266, top + 5], ftIn(HEIGHT_IN), { size: 13, role: 'accent', anchor: 'start', at: 2.6 });
        d.line([20, base], [300, base], { role: 'ink', stroke: 2, at: 0.2, dur: 0.4 });
      },
      ['height', 'inch', 'tall'],
      askNum(T('How many inches tall is a child of 4 ft 2 in?', '4 फुट 2 इंच का बच्चा कितने इंच लंबा है?'), 4 * FOOT_IN + 2, [42, 62], 1, T('4 feet = 4 × 12 = 48 inches, and 2 more: 50 inches.', '4 फुट = 4 × 12 = 48 इंच, और 2 और: 50 इंच।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'units', title: T('Metres and centimetres', 'मीटर और सेंटीमीटर'), ref: '5' },
  { id: 'km', title: T('Long distances', 'लंबी दूरियाँ'), ref: '5' },
  { id: 'mm', title: T('Small lengths', 'छोटी लंबाइयाँ'), ref: '5' },
  { id: 'ops', title: T('Working with lengths', 'लंबाइयों के साथ गणना'), ref: '5' },
  { id: 'other', title: T('Inches and feet', 'इंच और फुट'), ref: '5' },
];

export const CHAPTER_5: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 5,
  topicId: 'class5.maths.5',
  title: chapterTitle(5, 'maths', 5),
  sections: SECTIONS,
  lessons: [units, sameLen, statues, kilometre, race, train, millimetre, convert, addSub, mulDiv, inch],
};

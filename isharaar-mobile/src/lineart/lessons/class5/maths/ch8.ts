/**
 * Picture lessons for Class 5 Maths, chapter 8: Weight and Capacity (भार और धारिता). Book: Maths Mela, eemm108.pdf /
 * ehmm108.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch8-`.
 * Test: __tests__/lineart/class5/maths/chapter8.test.ts.
 *
 * Hindi words are the Hindi book's: भार, धारिता, तुला, किलोग्राम (कि.ग्रा.), ग्राम, मिलीग्राम (मि.ग्रा.), क्विंटल, टन,
 * लीटर, मिलीलीटर (मि.ली.), दोहरी संख्या-रेखा. Weights are counted in grams (or mg) and volumes in ml, then written out
 * by `kgG`, `gMg` and `lMl`, so every amount on screen is computed, never typed.
 */
import type { Draw } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, askNum, bi, box, bracket, columnWork, ellipse, g } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { doubleLine, fmt, sign, splitTree } from '@/lineart/lessons/class5/maths/ch5';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = bi;

// ---------------------------------------------------------------------------------------------------
// Writing weights and volumes.

export type WUnit = 'mg' | 'g' | 'kg' | 'q' | 't' | 'ml' | 'l';
export const W_UNIT: Record<WUnit, Bi> = {
  mg: T('mg', 'मि.ग्रा.'),
  g: T('g', 'ग्राम'),
  kg: T('kg', 'कि.ग्रा.'),
  q: T('quintal', 'क्विंटल'),
  t: T('tonne', 'टन'),
  ml: T('ml', 'मि.ली.'),
  l: T('l', 'लीटर'),
};
const unitEn = (n: number, u: WUnit): string => ((u === 'q' || u === 't') && n !== 1 ? `${W_UNIT[u].en}s` : W_UNIT[u].en);
const join = (parts: ReadonlyArray<readonly [number, WUnit]>): Bi => ({
  en: parts.map(([v, u]) => `${g(v)} ${unitEn(v, u)}`).join(' '),
  hi: parts.map(([v, u]) => `${g(v)} ${W_UNIT[u].hi}`).join(' '),
});
/** One amount in one unit: 650 g. */
export const amt = (n: number, u: WUnit): Bi => join([[n, u]]);
/** An amount counted in `small` units written as big and small: 4,250 g → 4 kg 250 g. */
export function two(n: number, big: WUnit, small: WUnit, per = 1000): Bi {
  const a = Math.floor(n / per);
  const b = n % per;
  return join(a === 0 ? [[b, small]] : b === 0 ? [[a, big]] : [[a, big], [b, small]]);
}
export const kgG = (grams: number): Bi => two(grams, 'kg', 'g');
export const gMg = (mg: number): Bi => two(mg, 'g', 'mg');
export const lMl = (ml: number): Bi => two(ml, 'l', 'ml');
export const rs = (n: number): Bi => ({ en: `₹${g(n)}`, hi: `₹${g(n)}` });
/** kg and g as grams: toG(3, 500) = 3,500. The same works for g and mg. */
export const toG = (big: number, small = 0): number => big * 1000 + small;
/** l and ml as ml: toMl(2, 500) = 2,500. */
export const toMl = (l: number, small = 0): number => l * 1000 + small;

// ---------------------------------------------------------------------------------------------------
// The book's numbers.

/** Anu's list (p. 104), in grams. `ok` is our reading of which weights look right; the book leaves it to the learner. */
export const ANU: ReadonlyArray<{ item: Bi; g: number; ok: boolean }> = [
  { item: T('Iron almirah', 'लोहे की अलमारी'), g: 40, ok: false },
  { item: T('Bed', 'पलंग'), g: toG(60), ok: true },
  { item: T('Rice bag', 'चावल की थैली'), g: toG(5), ok: true },
  { item: T('Sofa', 'सोफा'), g: 30, ok: false },
  { item: T('Bucket', 'बाल्टी'), g: toG(1, 800), ok: true },
  { item: T('Water bottle', 'पानी की बोतल'), g: 650, ok: true },
  { item: T('Refrigerator', 'फ्रिज'), g: 50, ok: false },
];
/** kg on the double number line (p. 105), cut to four marks so the gram labels fit. */
export const KG_LINE = [1, 3, 8, 15] as const;
export const SHRENU = toG(3, 500);
export const SHRENU_2 = toG(2, 250);
/** Sugar of 5 kg 50 g (p. 106): the right gram count and the slip 5,500 g. */
export const SUGAR = { right: toG(5, 50), slip: toG(5, 500) };
export const BACK = 10760;
/** Harpreet's picnic fruit (p. 107), in grams. */
export const FRUITS: ReadonlyArray<{ name: Bi; g: number }> = [
  { name: T('Watermelon', 'तरबूज'), g: toG(3) },
  { name: T('Pineapple', 'अनानास'), g: toG(1, 750) },
  { name: T('Apples', 'सेब'), g: toG(1, 250) },
  { name: T('Mangoes', 'आम'), g: toG(2) },
];
export const heaviestFirst = (): Array<{ name: Bi; g: number }> => [...FRUITS].sort((a, b) => b.g - a.g);
export const ANT_MG = [1, 5] as const;
export const MG_LINE = [1, 5, 12, 20] as const;
export const ORNAMENT = toG(4, 100);
export const GOLDSMITH = toG(10, 500);
/** From tiny to big (p. 110): how many of each unit make one of the next. */
export const LADDER: ReadonlyArray<readonly [WUnit, number, WUnit]> = [
  ['mg', 1000, 'g'],
  ['g', 1000, 'kg'],
  ['kg', 100, 'q'],
  ['q', 10, 't'],
];
export const KG_PER_QUINTAL = 100;
export const KG_PER_TONNE = 1000;
/** The king gives away wheat 10 times his weight (p. 109). */
export const KING = { times: 10, now: 800, last: 780 };
export const kingWeight = (wheat: number): number => wheat / KING.times;
/** Rathna's rice (p. 110), in grams. */
export const RATHNA = { daily: toG(2, 500), pongal: toG(1, 750) };
export const SAND = { sack: toG(10), used: toG(4, 500) };
export const SACKS = { n: 4, each: toG(10, 500) };
export const NUTS = { total: toG(4, 800), boxes: 4 };
export const RICE_MEAL = { people: 4, g: 500, more: 8 };
export const TOMATO = { kg: 5, rupees: 73, more: 10 };
/** Water bottles (p. 113), in ml. */
export const RAMIZ = { bottle: 500, n: 2 };
export const MUSKAAN = { day: toMl(3), bottle: 500 };
export const RIYA = { small: 500, n: 4 };
export const MILK_LINE = [2, 6, 8, 14] as const;
export const DEV = { daily: toMl(1), sunday: 500 };
/** Kiran's petrol pump (p. 116): vehicles and litres each. */
export const PUMP: ReadonlyArray<{ name: Bi; n: number; each: number }> = [
  { name: T('Truck', 'ट्रक'), n: 3, each: 500 },
  { name: T('Bus', 'बस'), n: 6, each: 300 },
  { name: T('Car', 'कार'), n: 10, each: 50 },
  { name: T('Auto rickshaw', 'ऑटो रिक्शा'), n: 12, each: 8 },
  { name: T('Two-wheeler', 'दोपहिया'), n: 25, each: 5 },
];
export const pumpTotal = (): number => PUMP.reduce((s, v) => s + v.n * v.each, 0);
/** Tina and Sam's petrol (p. 116-117), in ml. */
export const SAM = { tina: toMl(2, 500), more: toMl(2, 800), gauge: toMl(9) };

// ---------------------------------------------------------------------------------------------------
// Small drawings.

const tick = (d: Draw, x: number, y: number, at: number): void => {
  d.path([[x - 7, y], [x - 2, y + 6], [x + 8, y - 7]], { role: 'primary', stroke: 3, at, dur: 0.2 });
};
const cross = (d: Draw, x: number, y: number, at: number): void => {
  d.line([x - 6, y - 6], [x + 6, y + 6], { role: 'accent', stroke: 3, at, dur: 0.1 });
  d.line([x + 6, y - 6], [x - 6, y + 6], { role: 'accent', stroke: 3, at: at + 0.1, dur: 0.1 });
};

/**
 * A round dial scale: 0 at the top, values growing clockwise up to `max` (which sits on 0 again). Long marks every
 * `major`, short marks every `minor`, a label on each long mark, and the needle at `value`.
 */
function dial(
  d: Draw,
  c: Pt,
  r: number,
  s: { max: number; major: number; minor: number; value: number; label: (v: number) => string | Bi; at: number },
): void {
  const pt = (v: number, rr: number): Pt => {
    const a = (-90 + (360 * v) / s.max) * (Math.PI / 180);
    return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)];
  };
  d.circle(c, r, { role: 'ink', stroke: 3, at: s.at, dur: 0.4 });
  for (let v = 0; v < s.max; v += s.minor) {
    const big = v % s.major === 0;
    d.line(pt(v, r - (big ? 13 : 7)), pt(v, r - 1), { role: 'ink', stroke: big ? 2.5 : 1.5, at: s.at + 0.3, dur: 0.3 });
  }
  // Labels sit outside the ring, pushed out by half their width at the sides, so no needle or mark crosses them.
  for (let v = 0; v < s.max; v += s.major) {
    const label = s.label(v);
    const half = typeof label === 'string' ? label.length * 3.4 : Math.max(label.en.length * 3.4, label.hi.length * 2.9);
    const a = (-90 + (360 * v) / s.max) * (Math.PI / 180);
    const p = pt(v, r + 8 + half * Math.abs(Math.cos(a)) + 7 * Math.abs(Math.sin(a)));
    d.text([p[0], p[1] + 5], label, { size: 12, at: s.at + 0.5 });
  }
  d.line(c, pt(s.value, r - 10), { role: 'accent', stroke: 3.5, at: s.at + 1.2, dur: 0.5 });
  d.circle(c, 4, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: s.at + 1.2, dur: 0.1 });
}
const kgLabel = (v: number): string | Bi => (v === 0 ? '0' : kgG(v));

/** A jug seen from the side, marked every `step` ml, with labels at `labels`, filled to `fill` ml. */
function jug(
  d: Draw,
  x: number,
  bottom: number,
  s: { w: number; h: number; cap: number; step: number; labels: readonly number[]; fill: number; label: (v: number) => string | Bi; at: number },
): void {
  const y = (v: number): number => bottom - (s.h * v) / s.cap;
  d.rect([x, y(s.fill)], [x + s.w, bottom], { role: 'tint', fill: 'primary', fillOpacity: 0.3, stroke: 0, at: s.at + 1, dur: 0.6 });
  d.path([[x - 4, y(s.cap) - 10], [x, y(s.cap) - 4], [x, bottom], [x + s.w, bottom], [x + s.w, y(s.cap) - 10]], { role: 'ink', stroke: 3, at: s.at, dur: 0.5 });
  for (let v = s.step; v <= s.cap; v += s.step) {
    const big = s.labels.includes(v);
    d.line([x + s.w - (big ? 16 : 9), y(v)], [x + s.w, y(v)], { role: 'ink', stroke: big ? 2.5 : 1.5, at: s.at + 0.4, dur: 0.2 });
    if (big) d.text([x + s.w + 8, y(v) + 5], s.label(v), { size: 13, anchor: 'start', at: s.at + 0.6 });
  }
}

/** A sack with a tied neck, `w` wide, standing on `bottom`. */
function sack(d: Draw, x: number, bottom: number, w: number, h: number, at: number): void {
  const top = bottom - h;
  d.poly(
    [
      [x + w * 0.3, top + 10],
      [x + w * 0.38, top],
      [x + w * 0.62, top],
      [x + w * 0.7, top + 10],
      [x + w, top + h * 0.45],
      [x + w * 0.92, bottom],
      [x + w * 0.08, bottom],
      [x, top + h * 0.45],
    ],
    { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.25, at, dur: 0.3 },
  );
  d.line([x + w * 0.3, top + 12], [x + w * 0.7, top + 12], { role: 'ink', stroke: 2, at, dur: 0.2 });
}

/** A bottle `h` tall standing on `bottom`. */
function bottle(d: Draw, x: number, bottom: number, h: number, at: number): void {
  const w = 22;
  d.poly(
    [
      [x + 8, bottom - h],
      [x + 14, bottom - h],
      [x + 14, bottom - h + 8],
      [x + w, bottom - h + 18],
      [x + w, bottom],
      [x, bottom],
      [x, bottom - h + 18],
      [x + 8, bottom - h + 8],
    ],
    { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.25, at, dur: 0.3 },
  );
}

/** An ant from above: three body parts, six legs and two feelers. */
function ant(d: Draw, c: Pt, k: number, at: number): void {
  const [cx, cy] = c;
  // Legs and feelers first, so the body parts drawn after them cover where they join.
  [-1, 1].forEach(sgn => {
    [-7, 0, 7].forEach((dx, i) => {
      d.path([[cx + dx * k, cy], [cx + (dx * 1.6 - 4 + i * 4) * k, cy + sgn * 12 * k], [cx + (dx * 2.2 - 8 + i * 8) * k, cy + sgn * 20 * k]], { role: 'ink', stroke: 1.5, at, dur: 0.2 });
    });
    d.path([[cx - 29 * k, cy + sgn * 3 * k], [cx - 38 * k, cy + sgn * 10 * k], [cx - 44 * k, cy + sgn * 8 * k]], { role: 'ink', stroke: 1.5, at, dur: 0.2 });
  });
  d.poly(ellipse([cx - 22 * k, cy], 9 * k, 7 * k), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.3, dur: 0.2 });
  d.poly(ellipse([cx, cy], 8 * k, 5 * k), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.4, dur: 0.2 });
  d.poly(ellipse([cx + 24 * k, cy], 13 * k, 9 * k), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.5, dur: 0.2 });
}

/** Two amounts compared after writing both in the same small unit. */
function compareRows(d: Draw, a: Bi, b: Bi, aSmall: Bi, bSmall: Bi, s: string, at: number): void {
  box(d, 20, 40, 120, 36, a, { at, size: 15 });
  d.text([160, 64], '?', { size: 20, role: 'accent', at: at + 0.2 });
  box(d, 180, 40, 120, 36, b, { at: at + 0.3, size: 15 });
  arrow(d, [80, 80], [80, 112], { at: at + 0.8 });
  arrow(d, [240, 80], [240, 112], { at: at + 0.8 });
  box(d, 20, 118, 120, 36, aSmall, { at: at + 1.1, size: 15, hot: true });
  d.text([160, 144], s, { size: 24, role: 'accent', at: at + 1.8 });
  box(d, 180, 118, 120, 36, bSmall, { at: at + 1.3, size: 15, hot: true });
}

// ---------------------------------------------------------------------------------------------------
// Does it look right? (p. 104)

const check: Lesson = {
  id: 'c5-maths-ch8-check',
  section: 'weight',
  title: T('Does the weight look right?', 'क्या भार ठीक लगता है?'),
  steps: [
    step(
      'list',
      T('Anu wrote down how heavy things at home are. A sofa of 30 g is lighter than an apple! The sofa, almirah and fridge need kg.', 'अनु ने घर की चीज़ों का भार लिखा। 30 ग्राम का सोफा तो एक सेब से भी हल्का है! सोफा, अलमारी और फ्रिज के लिए कि.ग्रा. चाहिए।'),
      d => {
        ANU.forEach((a, i) => {
          const y = 30 + i * 25;
          const t = 0.2 + i * 0.35;
          d.text([24, y], a.item, { size: 14, anchor: 'start', at: t });
          d.text([240, y], kgG(a.g), { size: 14, role: 'primary', anchor: 'end', at: t + 0.1 });
          if (a.ok) tick(d, 272, y - 5, 3 + i * 0.3);
          else cross(d, 272, y - 5, 3 + i * 0.3);
        });
        tick(d, 40, 214, 5.3);
        d.text([54, 219], T('looks right', 'ठीक लगता है'), { size: 13, anchor: 'start', at: 5.3 });
        cross(d, 180, 214, 5.5);
        d.text([194, 219], T('wrong unit', 'इकाई गलत'), { size: 13, anchor: 'start', at: 5.5 });
      },
      ['heavy', 'light', 'gram'],
      askAt(
        T('Which weight in Anu’s list cannot be right?', 'अनु की सूची में कौन-सा भार ठीक नहीं हो सकता?'),
        T('Refrigerator: 50 g', 'फ्रिज: 50 ग्राम'),
        [T('Bed: 60 kg', 'पलंग: 60 कि.ग्रा.'), T('Rice bag: 5 kg', 'चावल की थैली: 5 कि.ग्रा.')],
        2,
        T('50 g is lighter than an apple. A refrigerator is far heavier, so it needs kg.', '50 ग्राम तो एक सेब से भी हल्का है। फ्रिज बहुत भारी है, उसके लिए कि.ग्रा. चाहिए।'),
      ),
    ),
    step(
      'units',
      T('Very light things, like an ant, are weighed in milligrams (mg). Light things in grams (g). Heavy things in kilograms (kg).', 'बहुत हल्की चीज़ें, जैसे चींटी, मिलीग्राम (मि.ग्रा.) में तौली जाती हैं। हल्की चीज़ें ग्राम में। भारी चीज़ें किलोग्राम (कि.ग्रा.) में।'),
      d => {
        const cols: ReadonlyArray<readonly [WUnit, ReadonlyArray<readonly [Bi, Bi]>]> = [
          ['mg', [[T('ant', 'चींटी'), T('1 to 5 mg', '1 से 5 मि.ग्रा.')]]],
          ['g', [[T('sugar sachet', 'चीनी की थैली'), amt(5, 'g')], [T('water bottle', 'पानी की बोतल'), amt(650, 'g')]]],
          ['kg', [[T('rice bag', 'चावल की थैली'), amt(5, 'kg')], [T('bed', 'पलंग'), amt(60, 'kg')]]],
        ];
        cols.forEach(([u, items], i) => {
          const x = 58 + i * 102;
          const t = 0.2 + i * 1.2;
          box(d, x - 44, 24, 88, 36, W_UNIT[u], { at: t, size: 18, hot: true });
          items.forEach(([what, how], j) => {
            d.text([x, 96 + j * 64], what, { size: 13, at: t + 0.4 + j * 0.3 });
            d.text([x, 118 + j * 64], how, { size: 14, role: 'primary', at: t + 0.5 + j * 0.3 });
          });
        });
        arrow(d, [30, 214], [290, 214], { role: 'accent', at: 4 });
        d.text([160, 234], T('lighter ... heavier', 'हल्का ... भारी'), { size: 13, role: 'accent', at: 4.2 });
      },
      ['ant', 'gram', 'kilogram'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Reading a scale (p. 104).

const dialLesson: Lesson = {
  id: 'c5-maths-ch8-dial',
  section: 'weight',
  title: T('Reading a weighing scale', 'तुला पढ़ना'),
  steps: [
    step(
      'kg',
      T('On this scale 0 is at the top. Each long mark is 1 kg and each short step is 250 g. The needle points at 3 kg.', 'इस तुला पर 0 सबसे ऊपर है। हर लंबा निशान 1 कि.ग्रा. और हर छोटा कदम 250 ग्राम है। सुई 3 कि.ग्रा. पर है।'),
      d => {
        dial(d, [128, 120], 64, { max: toG(4), major: 1000, minor: 250, value: toG(3), label: kgLabel, at: 0.2 });
        d.text([226, 36], T('long mark:', 'लंबा निशान:'), { size: 13, anchor: 'start', at: 2 });
        d.text([226, 56], amt(1, 'kg'), { size: 14, role: 'primary', anchor: 'start', at: 2 });
        d.text([226, 168], T('short step:', 'छोटा कदम:'), { size: 13, anchor: 'start', at: 2.4 });
        d.text([226, 188], amt(250, 'g'), { size: 14, role: 'primary', anchor: 'start', at: 2.4 });
        d.text([270, 228], amt(3, 'kg'), { size: 20, role: 'accent', at: 2.8 });
      },
      ['scale', 'kilogram', 'gram'],
    ),
    step(
      'small',
      T('A kitchen scale goes up to 1 kg, with a short step for every 50 g. The needle is 3 steps past 500 g: 650 g.', 'रसोई की तुला 1 कि.ग्रा. तक है, हर 50 ग्राम पर एक छोटा कदम। सुई 500 ग्राम से 3 कदम आगे है: 650 ग्राम।'),
      d => {
        dial(d, [128, 120], 64, { max: toG(1), major: 250, minor: 50, value: 650, label: v => (v === 0 ? '0' : amt(v, 'g')), at: 0.2 });
        d.text([226, 36], T('short step:', 'छोटा कदम:'), { size: 13, anchor: 'start', at: 2 });
        d.text([226, 56], amt(50, 'g'), { size: 14, role: 'primary', anchor: 'start', at: 2 });
        d.text([270, 228], amt(650, 'g'), { size: 20, role: 'accent', at: 2.8 });
      },
      ['scale', 'gram', 'kitchen'],
    ),
    step(
      'read',
      T('Your turn: find the long mark just before the needle, then count the short steps after it.', 'अब तुम पढ़ो: सुई से ठीक पहले वाला लंबा निशान ढूँढो, फिर उसके बाद के छोटे कदम गिनो।'),
      d => {
        dial(d, [128, 120], 64, { max: toG(4), major: 1000, minor: 250, value: toG(2, 750), label: kgLabel, at: 0.2 });
        d.text([270, 210], '?', { size: 30, role: 'accent', at: 2 });
      },
      ['scale', 'kilogram', 'gram'],
      askAt(
        T('What weight does this scale show?', 'यह तुला कितना भार दिखा रही है?'),
        kgG(toG(2, 750)),
        [kgG(toG(3, 750)), kgG(toG(2, 250))],
        0,
        T('The needle is 3 short steps of 250 g past 2 kg: 2 kg 750 g.', 'सुई 2 कि.ग्रा. से 250 ग्राम के 3 छोटे कदम आगे है: 2 कि.ग्रा. 750 ग्राम।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kilograms and grams (p. 105-106).

const kgGrams: Lesson = {
  id: 'c5-maths-ch8-kg-g',
  section: 'units',
  title: T('Kilograms and grams', 'किलोग्राम और ग्राम'),
  steps: [
    step(
      'line',
      T('1 kg = 1,000 g. To change kg into g, multiply by 1,000: 3 kg = 3,000 g and 15 kg = 15,000 g.', '1 कि.ग्रा. = 1,000 ग्राम। कि.ग्रा. को ग्राम में बदलने के लिए 1,000 से गुणा करो: 3 कि.ग्रा. = 3,000 ग्राम, 15 कि.ग्रा. = 15,000 ग्राम।'),
      d =>
        doubleLine(
          d,
          KG_LINE.map(k => g(k * 1000)),
          KG_LINE.map(k => g(k)),
          { at: 0.2, topUnit: W_UNIT.g, bottomUnit: W_UNIT.kg, factor: '×1,000', hot: 1 },
        ),
      ['kilogram', 'gram', 'number line'],
    ),
    step(
      'shrenu',
      fmt('Shrenu needs {} of flour, but her scale shows grams only. 3 kg = 3,000 g, so it must show {}.', 'श्रेणु को {} आटा चाहिए, पर उसकी तुला केवल ग्राम दिखाती है। 3 कि.ग्रा. = 3,000 ग्राम, तो तुला {} दिखाए।', kgG(SHRENU), amt(SHRENU, 'g')),
      d => splitTree(d, kgG(SHRENU), amt(3, 'kg'), amt(500, 'g'), amt(3000, 'g'), amt(SHRENU, 'g'), 0.2),
      ['flour', 'gram', 'kilogram'],
    ),
    step(
      'slip',
      fmt('Sugar weighs {}. One friend says {}, the other says {}. 5 kg is 5,000 g, and 5,000 + 50 = 5,050.', 'चीनी का भार {} है। एक दोस्त कहता है {}, दूसरा {}। 5 कि.ग्रा. = 5,000 ग्राम, और 5,000 + 50 = 5,050।', kgG(SUGAR.right), amt(SUGAR.right, 'g'), amt(SUGAR.slip, 'g')),
      d => {
        box(d, 20, 30, 130, 40, amt(SUGAR.right, 'g'), { at: 0.2, size: 17 });
        box(d, 170, 30, 130, 40, amt(SUGAR.slip, 'g'), { at: 0.5, size: 17 });
        d.text([85, 104], '=', { size: 18, at: 1 });
        d.text([235, 104], '=', { size: 18, at: 1.2 });
        d.text([85, 136], kgG(SUGAR.right), { size: 15, role: 'primary', at: 1.1 });
        d.text([235, 136], kgG(SUGAR.slip), { size: 15, role: 'primary', at: 1.3 });
        tick(d, 85, 176, 2.2);
        cross(d, 235, 176, 2.4);
      },
      ['sugar', 'gram', 'same'],
      askNum(T('How many grams is 7 kg 67 g?', '7 कि.ग्रा. 67 ग्राम कितने ग्राम हैं?'), toG(7, 67), [toG(7, 670), 767], 1, T('7 kg = 7,000 g, and 7,000 + 67 = 7,067 g.', '7 कि.ग्रा. = 7,000 ग्राम, और 7,000 + 67 = 7,067 ग्राम।')),
    ),
    step(
      'back',
      fmt('Going back: {} is 10,000 g and 760 g. 10,000 g = 10 kg, so {} = {}.', 'उलटा: {} = 10,000 ग्राम और 760 ग्राम। 10,000 ग्राम = 10 कि.ग्रा., तो {} = {}।', amt(BACK, 'g'), amt(BACK, 'g'), kgG(BACK)),
      d => splitTree(d, amt(BACK, 'g'), amt(10000, 'g'), amt(760, 'g'), amt(10, 'kg'), kgG(BACK), 0.2),
      ['gram', 'kilogram', 'change'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Heavier or lighter? (p. 107)

const compare: Lesson = {
  id: 'c5-maths-ch8-compare',
  section: 'units',
  title: T('Heavier or lighter?', 'भारी या हल्का?'),
  steps: [
    step(
      'fruits',
      T('Harpreet’s family took fruit on a picnic. Write all in grams to compare: the longest bar is the heaviest fruit.', 'हरप्रीत का परिवार भ्रमण पर फल ले गया। तुलना के लिए सबको ग्राम में लिखो: सबसे लंबी पट्टी सबसे भारी फल है।'),
      d => {
        FRUITS.forEach((f, i) => {
          const y = 34 + i * 46;
          const t = 0.2 + i * 0.6;
          const w = (150 * f.g) / toG(3);
          d.text([10, y + 17], f.name, { size: 13, anchor: 'start', at: t });
          d.rect([96, y], [96 + w, y + 26], { role: 'ink', stroke: 2, fill: i % 2 ? 'accent' : 'primary', fillOpacity: 0.3, at: t, dur: 0.4 });
          d.text([102 + w, y + 18], kgG(f.g), { size: 13, anchor: 'start', role: 'primary', at: t + 0.3 });
        });
        const top = heaviestFirst()[0];
        if (top) d.text([160, 226], fmt('heaviest: {}', 'सबसे भारी: {}', top.name), { size: 15, role: 'accent', at: 3.2 });
      },
      ['watermelon', 'pineapple', 'heavy'],
      askAt(
        T('Which fruit was the lightest?', 'कौन-सा फल सबसे हल्का था?'),
        T('Apples', 'सेब'),
        [T('Pineapple', 'अनानास'), T('Mangoes', 'आम')],
        0,
        T('Apples: 1,250 g, less than 1,750 g, 2,000 g and 3,000 g.', 'सेब: 1,250 ग्राम, जो 1,750, 2,000 और 3,000 ग्राम से कम है।'),
      ),
    ),
    step(
      'same-unit',
      fmt('To compare {} and 1,700 g, write both in grams: 1,600 g is less than 1,700 g. So {} < 1,700 g.', '{} को ग्राम में लिखो: 1,600 ग्राम। यह 1,700 ग्राम से कम है, तो {} < 1,700 ग्राम।', kgG(1600), kgG(1600)),
      d => compareRows(d, kgG(1600), amt(1700, 'g'), amt(1600, 'g'), amt(1700, 'g'), sign(1600, 1700), 0.2),
      ['compare', 'gram', 'more'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Milligrams (p. 108).

const mg: Lesson = {
  id: 'c5-maths-ch8-mg',
  section: 'units',
  title: T('Milligrams', 'मिलीग्राम'),
  steps: [
    step(
      'ant',
      T('An ant weighs only 1 to 5 milligrams, yet it can carry much more than its own weight. 1 g = 1,000 mg.', 'एक चींटी का भार केवल 1 से 5 मिलीग्राम होता है, फिर भी वह अपने भार से कहीं अधिक उठा लेती है। 1 ग्राम = 1,000 मि.ग्रा.।'),
      d => {
        ant(d, [150, 90], 2, 0.2);
        d.text([160, 168], fmt('{} to {}', '{} से {}', amt(ANT_MG[0], 'mg'), amt(ANT_MG[1], 'mg')), { size: 18, role: 'primary', at: 1.4 });
        equation(d, fmt('{} = {}', '{} = {}', amt(1, 'g'), amt(1000, 'mg')), 2.4, { role: 'accent' });
      },
      ['ant', 'gram', 'small'],
    ),
    step(
      'line',
      T('Changing g into mg is like changing kg into g: multiply by 1,000. A 5 g sugar sachet weighs 5,000 mg.', 'ग्राम को मि.ग्रा. में बदलना, कि.ग्रा. को ग्राम में बदलने जैसा है: 1,000 से गुणा करो। 5 ग्राम की चीनी की थैली = 5,000 मि.ग्रा.।'),
      d =>
        doubleLine(
          d,
          MG_LINE.map(x => g(x * 1000)),
          MG_LINE.map(x => g(x)),
          { at: 0.2, topUnit: W_UNIT.mg, bottomUnit: W_UNIT.g, factor: '×1,000', hot: 1 },
        ),
      ['sugar', 'gram', 'number line'],
    ),
    step(
      'ornament',
      fmt('An ornament weighs {}. 4 g = 4,000 mg, so it weighs {}.', 'एक आभूषण का भार {} है। 4 ग्राम = 4,000 मि.ग्रा., तो भार {} है।', gMg(ORNAMENT), amt(ORNAMENT, 'mg')),
      d => splitTree(d, gMg(ORNAMENT), amt(4, 'g'), amt(100, 'mg'), amt(4000, 'mg'), amt(ORNAMENT, 'mg'), 0.2),
      ['gold', 'gram', 'change'],
      askNum(
        T('A goldsmith’s ornament weighs 10 g 500 mg. How many mg is that?', 'सुनार के आभूषण का भार 10 ग्राम 500 मि.ग्रा. है। यह कितने मि.ग्रा. है?'),
        GOLDSMITH,
        [toG(10, 50), 1500],
        2,
        T('10 g = 10,000 mg, and 10,000 + 500 = 10,500 mg.', '10 ग्राम = 10,000 मि.ग्रा., और 10,000 + 500 = 10,500 मि.ग्रा.।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Quintals, tonnes and the king's wheat (p. 109-110).

const big: Lesson = {
  id: 'c5-maths-ch8-big',
  section: 'units',
  title: T('Quintals and tonnes', 'क्विंटल और टन'),
  steps: [
    step(
      'ladder',
      T('From tiny to big: 1,000 mg make 1 g, 1,000 g make 1 kg, 100 kg make 1 quintal, and 10 quintals make 1 tonne.', 'छोटे से बड़े तक: 1,000 मि.ग्रा. = 1 ग्राम, 1,000 ग्राम = 1 कि.ग्रा., 100 कि.ग्रा. = 1 क्विंटल, और 10 क्विंटल = 1 टन।'),
      d => {
        LADDER.forEach(([small, n, bigU], i) => {
          const y = 22 + i * 50;
          const t = 0.2 + i * 1;
          box(d, 30, y, 120, 32, amt(n, small), { at: t, size: 15 });
          d.text([170, y + 22], '=', { size: 18, at: t + 0.3 });
          box(d, 190, y, 110, 32, amt(1, bigU), { at: t + 0.4, size: 15, hot: true });
          if (i < LADDER.length - 1) d.line([245, y + 34], [92, y + 48], { role: 'accent', stroke: 1.5, dash: true, at: t + 0.7, dur: 0.3 });
        });
      },
      ['kilogram', 'gram', 'big'],
    ),
    step(
      'tonne',
      fmt('1 tonne = 1,000 kg. 5,000 kg = {}, because 5,000 ÷ 100 = 50. And 50 quintals = {}.', '1 टन = 1,000 कि.ग्रा.। 5,000 कि.ग्रा. = {}, क्योंकि 5,000 ÷ 100 = 50। और 50 क्विंटल = {}।', amt(5000 / KG_PER_QUINTAL, 'q'), amt(5000 / KG_PER_TONNE, 't')),
      d => {
        box(d, 6, 50, 88, 40, amt(5000, 'kg'), { at: 0.2, size: 14 });
        d.text([104, 76], '=', { size: 18, at: 0.6 });
        box(d, 114, 50, 112, 40, amt(5000 / KG_PER_QUINTAL, 'q'), { at: 0.8, size: 14 });
        d.text([236, 76], '=', { size: 18, at: 1.2 });
        box(d, 246, 50, 70, 40, amt(5000 / KG_PER_TONNE, 't'), { at: 1.4, size: 14, hot: true });
        d.text([160, 140], fmt('{} = {}', '{} = {}', amt(9000, 'kg'), amt(9000 / KG_PER_QUINTAL, 'q')), { size: 16, role: 'primary', at: 2.2 });
      },
      ['big', 'heavy', 'truck'],
      askNum(T('How many kg make 8 tonnes?', '8 टन में कितने कि.ग्रा. होते हैं?'), 8 * KG_PER_TONNE, [800, 80000], 1, T('Each tonne is 1,000 kg: 8 × 1,000 = 8,000 kg.', 'हर टन 1,000 कि.ग्रा.: 8 × 1,000 = 8,000 कि.ग्रा.।')),
    ),
    step(
      'king',
      fmt('A king gives away wheat 10 times his weight. 800 kg this year: he weighs {}. Last year 780 kg: {}. He gained {}.', 'राजा अपने भार का 10 गुना गेहूँ दान करता है। इस वर्ष 800 कि.ग्रा., तो भार {}। पिछले वर्ष 780, तो {}। {} बढ़ा।', amt(kingWeight(KING.now), 'kg'), amt(kingWeight(KING.last), 'kg'), amt(kingWeight(KING.now) - kingWeight(KING.last), 'kg')),
      d => {
        for (let i = 0; i < KING.times; i++) sack(d, 12 + i * 30, 100, 26, 40, 0.2 + i * 0.15);
        bracket(d, 12, 310, 108, fmt('{} of wheat', '{} गेहूँ', amt(KING.now, 'kg')), { at: 2 });
        d.text([25, 52], amt(kingWeight(KING.now), 'kg'), { size: 13, role: 'accent', at: 2.4 });
        d.text([160, 160], fmt('this year: 800 ÷ 10 = {}', 'इस वर्ष: 800 ÷ 10 = {}', amt(kingWeight(KING.now), 'kg')), { size: 16, role: 'primary', at: 3 });
        d.text([160, 188], fmt('last year: 780 ÷ 10 = {}', 'पिछले वर्ष: 780 ÷ 10 = {}', amt(kingWeight(KING.last), 'kg')), { size: 16, at: 3.6 });
        equation(d, fmt('80 − 78 = {}', '80 − 78 = {}', amt(kingWeight(KING.now) - kingWeight(KING.last), 'kg')), 4.4, { role: 'accent' });
      },
      ['king', 'grain', 'divide'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Adding and subtracting weights (p. 110-111).

const addSub: Lesson = {
  id: 'c5-maths-ch8-add-subtract',
  section: 'ops',
  title: T('Adding and subtracting weights', 'भार का योग और अंतर'),
  steps: [
    step(
      'add',
      fmt('Rathna bought {} of rice for daily use and {} for Pongal. In grams: 2,500 + 1,750 = 4,250 g = {}.', 'रत्ना ने रोज़ के लिए {}, पोंगल के लिए {} चावल लिया। ग्राम में: 2,500 + 1,750 = {}।', kgG(RATHNA.daily), kgG(RATHNA.pongal), kgG(RATHNA.daily + RATHNA.pongal)),
      d => {
        d.text([150, 34], W_UNIT.g, { size: 15, role: 'primary', at: 0.1 });
        columnWork(d, 190, 72, RATHNA.daily, RATHNA.pongal, '+', { at: 0.3, cw: 24 });
        equation(d, fmt('= {}', '= {}', kgG(RATHNA.daily + RATHNA.pongal)), 4, { role: 'accent' });
      },
      ['rice', 'add', 'festival'],
    ),
    step(
      'subtract',
      fmt('How much more rice for daily use than for Pongal? In grams: 2,500 − 1,750 = {}.', 'पोंगल की तुलना में रोज़ के लिए कितना अधिक चावल? ग्राम में: 2,500 − 1,750 = {}।', amt(RATHNA.daily - RATHNA.pongal, 'g')),
      d => {
        d.text([150, 34], W_UNIT.g, { size: 15, role: 'primary', at: 0.1 });
        columnWork(d, 190, 72, RATHNA.daily, RATHNA.pongal, '−', { at: 0.3, cw: 24 });
        equation(d, fmt('= {}', '= {}', kgG(RATHNA.daily - RATHNA.pongal)), 4.4, { role: 'accent' });
      },
      ['rice', 'subtract', 'more'],
      askAt(
        T('A 10 kg sack of sand: 4 kg 500 g is used. How much is left?', '10 कि.ग्रा. रेत की बोरी से 4 कि.ग्रा. 500 ग्राम लगी। कितनी बची?'),
        kgG(SAND.sack - SAND.used),
        [kgG(SAND.sack - SAND.used + 1000), kgG(SAND.sack + SAND.used)],
        1,
        T('10,000 g − 4,500 g = 5,500 g, that is 5 kg 500 g.', '10,000 ग्राम − 4,500 ग्राम = 5,500 ग्राम, यानी 5 कि.ग्रा. 500 ग्राम।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Multiplying and dividing weights (p. 112-113).

const times: Lesson = {
  id: 'c5-maths-ch8-times',
  section: 'ops',
  title: T('Multiplying and dividing weights', 'भार का गुणा और भाग'),
  steps: [
    step(
      'sacks',
      T('A farmer has 4 sacks of 10 kg 500 g each. Multiply kg and g apart: 40 kg and 2,000 g. 2,000 g = 2 kg, so 42 kg in all.', 'किसान की 4 बोरियाँ, हर एक 10 कि.ग्रा. 500 ग्राम। अलग-अलग गुणा: 40 कि.ग्रा. और 2,000 ग्राम। 2,000 ग्राम = 2 कि.ग्रा., कुल 42 कि.ग्रा.।'),
      d => {
        for (let i = 0; i < SACKS.n; i++) {
          const x = 22 + i * 76;
          sack(d, x, 96, 56, 70, 0.2 + i * 0.3);
          d.text([x + 28, 114], amt(Math.floor(SACKS.each / 1000), 'kg'), { size: 13, at: 1.4 });
          d.text([x + 28, 131], amt(SACKS.each % 1000, 'g'), { size: 13, at: 1.4 });
        }
        d.text([160, 162], fmt('4 × 10 kg = {}', '4 × 10 कि.ग्रा. = {}', amt(40, 'kg')), { size: 15, role: 'primary', at: 2.2 });
        d.text([160, 188], fmt('4 × 500 g = {} = {}', '4 × 500 ग्राम = {} = {}', amt(2000, 'g'), amt(2, 'kg')), { size: 15, role: 'primary', at: 2.6 });
        equation(d, fmt('= {}', '= {}', kgG(SACKS.n * SACKS.each)), 3.2, { role: 'accent' });
      },
      ['multiply', 'kilogram', 'bag'],
    ),
    step(
      'nuts',
      fmt('{} of nuts shared into 4 boxes: 4 kg ÷ 4 = 1 kg and 800 g ÷ 4 = 200 g. Each box holds {}.', '{} मेवे 4 डिब्बों में बाँटे: 4 कि.ग्रा. ÷ 4 = 1 कि.ग्रा., 800 ग्राम ÷ 4 = 200 ग्राम। हर डिब्बे में {}।', kgG(NUTS.total), kgG(NUTS.total / NUTS.boxes)),
      d => {
        box(d, 100, 24, 120, 38, kgG(NUTS.total), { at: 0.2, size: 15 });
        const each = NUTS.total / NUTS.boxes;
        for (let i = 0; i < NUTS.boxes; i++) {
          const x = 14 + i * 76;
          arrow(d, [160, 64], [x + 33, 108], { at: 0.8 });
          d.rect([x, 112], [x + 66, 168], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.2, at: 1.2 + i * 0.2, dur: 0.3 });
          d.text([x + 33, 136], amt(Math.floor(each / 1000), 'kg'), { size: 13, role: 'primary', at: 2 });
          d.text([x + 33, 156], amt(each % 1000, 'g'), { size: 13, role: 'primary', at: 2 });
        }
        equation(d, fmt('4,800 ÷ 4 = {}', '4,800 ÷ 4 = {}', amt(each, 'g')), 2.8, { role: 'accent' });
      },
      ['divide', 'same', 'container'],
    ),
    step(
      'rice',
      T('4 people eat 500 g of rice. 8 people are 2 times as many, so they need 2 × 500 g = 1,000 g, that is 1 kg.', '4 लोग 500 ग्राम चावल खाते हैं। 8 लोग दोगुने हैं, तो उन्हें 2 × 500 ग्राम = 1,000 ग्राम, यानी 1 कि.ग्रा. चाहिए।'),
      d => {
        doubleLine(d, [String(RICE_MEAL.people), String(RICE_MEAL.more)], [g(RICE_MEAL.g), g(RICE_MEAL.g * (RICE_MEAL.more / RICE_MEAL.people))], { at: 0.2, topUnit: T('people', 'लोग'), bottomUnit: W_UNIT.g, hot: 1 });
        arrow(d, [160, 46], [232, 46], { role: 'accent', at: 1.6 });
        d.text([196, 38], '×2', { size: 14, role: 'accent', at: 1.6 });
        arrow(d, [160, 196], [232, 196], { role: 'accent', at: 1.9 });
        d.text([196, 216], '×2', { size: 14, role: 'accent', at: 1.9 });
      },
      ['rice', 'people', 'double'],
      askAt(
        T('5 kg of tomatoes cost ₹73. What do 10 kg cost?', '5 कि.ग्रा. टमाटर ₹73 के हैं। 10 कि.ग्रा. कितने के होंगे?'),
        rs(TOMATO.rupees * (TOMATO.more / TOMATO.kg)),
        [rs(TOMATO.rupees + 5), rs(TOMATO.rupees * TOMATO.kg)],
        2,
        T('10 kg is 2 × 5 kg, so the cost is 2 × ₹73 = ₹146.', '10 कि.ग्रा. = 2 × 5 कि.ग्रा., तो मूल्य 2 × ₹73 = ₹146।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Litres and millilitres (p. 113-115).

const litre: Lesson = {
  id: 'c5-maths-ch8-litre',
  section: 'capacity',
  title: T('Litres and millilitres', 'लीटर और मिलीलीटर'),
  steps: [
    step(
      'jug',
      T('Liquids are measured in litres (l) and millilitres (ml). 1 l = 1,000 ml. A bucket holds litres of water, not 20 ml.', 'द्रवों को लीटर और मिलीलीटर (मि.ली.) में मापते हैं। 1 लीटर = 1,000 मि.ली.। बाल्टी में लीटरों पानी आता है, 20 मि.ली. नहीं।'),
      d => {
        jug(d, 50, 210, { w: 80, h: 170, cap: 1000, step: 100, labels: [500, 1000], fill: 1000, label: v => (v === 1000 ? T('1,000 ml = 1 l', '1,000 मि.ली. = 1 लीटर') : amt(v, 'ml')), at: 0.2 });
      },
      ['litre', 'millilitre', 'capacity'],
    ),
    step(
      'bottles',
      fmt('Ramiz drinks 2 bottles of 500 ml: {}. Muskaan drinks 3 l a day: that is {}, or {} bottles of 500 ml.', 'रमीज 500 मि.ली. की 2 बोतलें पीता है: {}। मुस्कान दिन में 3 लीटर पीती है: यानी {}, या 500 मि.ली. की {} बोतलें।', lMl(RAMIZ.bottle * RAMIZ.n), amt(MUSKAAN.day, 'ml'), MUSKAAN.day / MUSKAAN.bottle),
      d => {
        const n = MUSKAAN.day / MUSKAAN.bottle;
        for (let i = 0; i < n; i++) {
          const x = 24 + i * 46 + Math.floor(i / 2) * 12;
          bottle(d, x, 140, 80, 0.2 + i * 0.3);
        }
        d.text([160, 34], fmt('each bottle: {}', 'हर बोतल: {}', amt(MUSKAAN.bottle, 'ml')), { size: 14, role: 'primary', at: 0.4 });
        for (let p = 0; p < n / 2; p++) {
          const x0 = 24 + p * 104;
          bracket(d, x0, x0 + 68, 150, lMl(MUSKAAN.bottle * 2), { at: 2.4 + p * 0.3 });
        }
        equation(d, fmt('{} = {}', '{} = {}', lMl(MUSKAAN.day), amt(MUSKAAN.day, 'ml')), 3.6, { role: 'accent' });
      },
      ['bottle', 'water', 'litre'],
      askAt(
        T('Riya fills four 500 ml bottles. How much water is that?', 'रिया 500 मि.ली. की चार बोतलें भरती है। कुल कितना पानी?'),
        lMl(RIYA.small * RIYA.n),
        [lMl(4000), lMl(RIYA.small + RIYA.n)],
        0,
        T('4 × 500 ml = 2,000 ml, that is 2 l.', '4 × 500 मि.ली. = 2,000 मि.ली., यानी 2 लीटर।'),
      ),
    ),
    step(
      'milk',
      T('Khayal chacha brings the Bhalerao family 2 l of milk a day. Their pot is marked in ml only: the 2 l mark reads 2,000 ml.', 'खयाल चाचा भालेराव परिवार को रोज़ 2 लीटर दूध देते हैं। उनके बर्तन पर केवल मि.ली. लिखा है: 2 लीटर का निशान 2,000 मि.ली. है।'),
      d =>
        doubleLine(
          d,
          MILK_LINE.map(x => g(x * 1000)),
          MILK_LINE.map(x => g(x)),
          { at: 0.2, topUnit: W_UNIT.ml, bottomUnit: W_UNIT.l, factor: '×1,000', hot: 0 },
        ),
      ['milk', 'litre', 'millilitre'],
    ),
    step(
      'dev',
      fmt('Dev’s family needs 1 l of milk a day and 500 ml more on Sunday: 1,000 ml + 500 ml = {}, that is {}.', 'देव के परिवार को रोज़ 1 लीटर दूध और रविवार को 500 मि.ली. अधिक चाहिए: 1,000 मि.ली. + 500 मि.ली. = {}, यानी {}।', amt(DEV.daily + DEV.sunday, 'ml'), lMl(DEV.daily + DEV.sunday)),
      d => {
        jug(d, 50, 210, { w: 80, h: 170, cap: 2000, step: 250, labels: [500, 1000, 1500, 2000], fill: DEV.daily + DEV.sunday, label: v => amt(v, 'ml'), at: 0.2 });
        d.text([254, 196], T('Sunday', 'रविवार'), { size: 14, at: 1.6 });
        d.text([254, 220], lMl(DEV.daily + DEV.sunday), { size: 15, role: 'accent', at: 1.8 });
      },
      ['milk', 'add', 'day'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// At the petrol pump (p. 115-117).

const fuel: Lesson = {
  id: 'c5-maths-ch8-fuel',
  section: 'capacity',
  title: T('At the petrol pump', 'पेट्रोल पंप पर'),
  steps: [
    step(
      'table',
      fmt('Kiran’s pump: multiply the vehicles by the litres each took. Buses took {} and trucks {}: {} more for buses.', 'किरण का पंप: वाहनों की संख्या को हर एक के लीटर से गुणा करो। बसों ने {} और ट्रकों ने {} लिया: बसों ने {} अधिक।', amt(1800, 'l'), amt(1500, 'l'), amt(300, 'l')),
      d => {
        const xs = [12, 132, 200, 276];
        const head = [T('vehicle', 'वाहन'), T('number', 'संख्या'), T('l each', 'हर एक (लीटर)'), T('l in all', 'कुल (लीटर)')];
        head.forEach((h, i) => d.text([xs[i] ?? 0, 30], h, { size: 12, role: 'primary', anchor: i === 0 ? 'start' : 'middle', at: 0.2 }));
        d.line([8, 40], [312, 40], { role: 'ink', stroke: 1.5, at: 0.2, dur: 0.3 });
        PUMP.forEach((v, r) => {
          const y = 66 + r * 30;
          const t = 0.6 + r * 0.6;
          d.text([xs[0] ?? 0, y], v.name, { size: 13, anchor: 'start', at: t });
          d.text([xs[1] ?? 0, y], String(v.n), { size: 14, at: t + 0.1 });
          d.text([xs[2] ?? 0, y], String(v.each), { size: 14, at: t + 0.2 });
          d.text([xs[3] ?? 0, y], g(v.n * v.each), { size: 14, role: 'accent', at: t + 0.3 });
        });
      },
      ['truck', 'bus', 'car'],
      askNum(T('How many litres did the pump sell that day in all?', 'उस दिन पंप ने कुल कितने लीटर बेचे?'), pumpTotal(), [4000, pumpTotal() - 100], 0, fmt('1,500 + 1,800 + 500 + 96 + 125 = {} l.', '1,500 + 1,800 + 500 + 96 + 125 = {} लीटर।', pumpTotal())),
    ),
    step(
      'sam',
      fmt('Tina bought {} of petrol. Sam bought {} more than her. In ml: 2,500 + 2,800 = 5,300 ml = {}.', 'टीना ने {} पेट्रोल लिया, सैम ने {} अधिक। मि.ली. में: 2,500 + 2,800 = 5,300 मि.ली. = {}।', lMl(SAM.tina), lMl(SAM.more), lMl(SAM.tina + SAM.more)),
      d => {
        d.text([150, 34], W_UNIT.ml, { size: 15, role: 'primary', at: 0.1 });
        columnWork(d, 190, 72, SAM.tina, SAM.more, '+', { at: 0.3, cw: 24 });
        equation(d, fmt('= {}', '= {}', lMl(SAM.tina + SAM.more)), 4, { role: 'accent' });
      },
      ['oil', 'add', 'litre'],
    ),
    step(
      'before',
      fmt('After filling, Sam’s tank shows 9 l. Before filling: 9,000 ml − 5,300 ml = 3,700 ml, that is {}.', 'भरवाने के बाद सैम की टंकी 9 लीटर दिखाती है। पहले: 9,000 मि.ली. − 5,300 मि.ली. = 3,700 मि.ली., यानी {}।', lMl(SAM.gauge - SAM.tina - SAM.more)),
      d => {
        d.text([150, 34], W_UNIT.ml, { size: 15, role: 'primary', at: 0.1 });
        columnWork(d, 190, 72, SAM.gauge, SAM.tina + SAM.more, '−', { at: 0.3, cw: 24 });
        equation(d, fmt('= {}', '= {}', lMl(SAM.gauge - SAM.tina - SAM.more)), 4.4, { role: 'accent' });
      },
      ['oil', 'subtract', 'left'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'weight', title: T('Weighing things', 'चीज़ें तौलना'), ref: '8' },
  { id: 'units', title: T('Units of weight', 'भार की इकाइयाँ'), ref: '8' },
  { id: 'ops', title: T('Working with weights', 'भार पर संक्रियाएँ'), ref: '8' },
  { id: 'capacity', title: T('Capacity', 'धारिता'), ref: '8' },
];

export const CHAPTER_8: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 8,
  topicId: 'class5.maths.8',
  title: chapterTitle(5, 'maths', 8),
  sections: SECTIONS,
  lessons: [check, dialLesson, kgGrams, compare, mg, big, addSub, times, litre, fuel],
};

/**
 * Picture lessons for Class 5 Maths, chapter 13: Animal Jumps (जानवरों की छलाँग). Book: Maths Mela, eemm113.pdf / ehmm113.pdf.
 * Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch13-`.
 * Test: __tests__/lineart/class5/maths/chapter13.test.ts.
 *
 * Hindi words are the Hindi book's: गुणनखंड, गुणज, उभयनिष्ठ गुणनखंड, उभयनिष्ठ गुणज, अभाज्य संख्या, गुणक, छलाँग,
 * संख्या-रेखा, विभाज्य. Names: रॉबी (खरगोश), डीकू (हिरणी), मोगली, शेरखान, बघीरा, बालु, का, अकेला.
 * Every factor and multiple is computed with the prime-time kit, never typed.
 */
import type { Draw } from '@/lineart/draw';
import { T, arcHop, ask, tag } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { commonFactors, dotArray, factorsOf, firstCommonMultiple, multiplesUpTo } from '@/lineart/gen/primetime';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Book numbers.

/** Numbers that came out of the hidden box (p. 164). */
export const BOX_OUT = [28, 36, 48, 72] as const;
export const boxMultipliers = commonFactors(...BOX_OUT);
/** Arrays (p. 164-165). */
export const ARRAY_NUMBERS = [15, 12] as const;
export const PRIMES_SHOWN = [13, 37] as const;
/** Animal jumps (p. 165-166). */
export const RABBIT = 4;
export const FROG = 3;
export const SPIDER = 3;
export const HOPPER = 6;
export const commonMultiplesUpTo = (a: number, b: number, max: number): number[] => multiplesUpTo(a, max).filter(m => m % b === 0);
/** Robby (4) and Deeku (6) and the food at 64 (p. 167, from the picture). */
export const FOOD = 64;
export const ROBBY = 4;
export const DEEKU = 6;
/** Mowgli's trail, 0 to 59 (p. 167). */
export const TRAIL_END = 59;
export const FRIENDS_2 = [4, 12, 14, 50] as const;
export const FRIENDS_3 = [9, 21, 39, 57] as const;
export const SHER_KHAN = 25;
export const BALOO = 30;
export const KAA = 21;
export const AKELA = 35;
export const jumpsToBaloo = factorsOf(BALOO).filter(j => SHER_KHAN % j !== 0);
export const jumpsKaaAkela = commonFactors(KAA, AKELA);
/** Hunting days (p. 169): every 3rd and every 5th day. */
export const HUNT = [3, 5] as const;
/** 24 and 36 (p. 168), 12 and 13, and which numbers jumps of 4 reach. */
export const PAIR = [24, 36] as const;
export const REACH_4 = [10, 16, 27, 36, 48] as const;
/** The numbers to sort by divisibility (p. 170). */
export const SORT_NUMBERS = [90, 22, 38, 30, 75, 45, 66, 78, 62, 40, 84, 56, 25, 95, 55] as const;
export type DivBin = 'two' | 'five' | 'ten' | 'all';
export function divBin(n: number): DivBin | 'none' {
  const by2 = n % 2 === 0;
  const by5 = n % 5 === 0;
  const by10 = n % 10 === 0;
  if (by2 && by5 && by10) return 'all';
  if (by10) return 'ten';
  if (by2) return 'two';
  if (by5) return 'five';
  return 'none';
}
/** The true-or-false statements (p. 169), with an example that shows why. */
export const STATEMENTS: ReadonlyArray<{ s: Bi; ok: boolean; why: Bi; short?: Bi }> = [
  { s: T('Factors of even numbers must be even.', 'सम संख्याओं के गुणनखंड सम ही होने चाहिए।'), ok: factorsOf(6).every(f => f % 2 === 0), why: T('6 has the odd factors 1 and 3.', '6 के विषम गुणनखंड 1 और 3 हैं।') },
  { s: T('Multiples of odd numbers cannot be even.', 'विषम संख्याओं के गुणज सम नहीं हो सकते।'), ok: multiplesUpTo(3, 12).every(m => m % 2 === 1), why: T('3 × 2 = 6 is even.', '3 × 2 = 6 सम है।') },
  { s: T('Factors of odd numbers cannot be even.', 'विषम संख्याओं के गुणनखंड सम नहीं हो सकते।'), ok: [9, 15, 21, 25, 45].every(n => factorsOf(n).every(f => f % 2 === 1)), why: T('Even × any number is even, never odd.', 'सम × कोई भी संख्या = सम, कभी विषम नहीं।') },
  { s: T('The product of two numbers next to each other is a common multiple of them.', 'दो क्रमागत संख्याओं का गुणनफल उनका एक उभयनिष्ठ गुणज है।'), ok: [4, 5].every(k => 20 % k === 0), why: T('4 × 5 = 20, a multiple of 4 and of 5.', '4 × 5 = 20, जो 4 और 5 दोनों का गुणज है।'), short: T('n × (n + 1) is a common multiple.', 'n × (n + 1) उभयनिष्ठ गुणज है।') },
  { s: T('The only common factor of two numbers next to each other is 1.', 'दो क्रमागत संख्याओं का एकमात्र उभयनिष्ठ गुणनखंड 1 है।'), ok: commonFactors(12, 13).length === 1, why: T('12 and 13 have only 1 in common.', '12 और 13 में केवल 1 उभयनिष्ठ है।'), short: T('n and n + 1 share only the factor 1.', 'n और n + 1 का उभयनिष्ठ गुणनखंड केवल 1') },
  { s: T('0 cannot be a factor of any number.', '0 किसी भी संख्या का गुणनखंड नहीं हो सकता।'), ok: true, why: T('0 times any number is 0, never 12 or 15.', '0 को किसी भी संख्या से गुणा करो, 0 ही आता है।') },
];

// ---------------------------------------------------------------------------------------------------
// Drawing.

/** A number line from 0 to max between x0 and x1; labels every `every`. Returns the x of a number. */
function numberLine(d: Draw, y: number, max: number, o: { at?: number; x0?: number; x1?: number; every?: number; size?: number } = {}): (n: number) => number {
  const at = o.at ?? d.t;
  const x0 = o.x0 ?? 24;
  const x1 = o.x1 ?? 296;
  const X = (n: number) => x0 + (n / max) * (x1 - x0);
  d.line([x0 - 6, y], [x1 + 6, y], { role: 'ink', stroke: 2, at, dur: 0.4 });
  for (let n = 0; n <= max; n++) {
    const big = n % (o.every ?? 1) === 0;
    d.line([X(n), y - (big ? 5 : 3)], [X(n), y + (big ? 5 : 3)], { role: big ? 'ink' : 'grid', stroke: 1.2, at });
    if (big) d.text([X(n), y + 18], String(n), { size: o.size ?? 12, at });
  }
  return X;
}

/** Equal jumps of `k` from 0 up to `max` along a line. */
function jumps(d: Draw, X: (n: number) => number, y: number, k: number, max: number, at: number, every = 0.3, height = 18): number {
  let i = 0;
  for (let n = 0; n + k <= max; n += k, i++) arcHop(d, [X(n), y], [X(n + k), y], { at: at + i * every, height, size: 12 });
  return at + i * every;
}

const list = (ns: readonly number[]): string => ns.join(', ');

// ---------------------------------------------------------------------------------------------------
// Lessons.

const boxLesson: Lesson = {
  id: 'c5-maths-ch13-hidden-box',
  section: 'factors',
  title: T('The hidden number box', 'छुपी हुई संख्याओं का बक्सा'),
  steps: [
    step(
      'box',
      T(`Numbers go into a box, get multiplied by one number and come out as ${list(BOX_OUT)}. What could the multiplier be?`, `संख्याएँ बक्से में जाती हैं, एक संख्या से गुणा होकर ${list(BOX_OUT)} बनकर निकलती हैं। गुणक क्या हो सकता है?`),
      d => {
        d.rect([110, 60], [210, 140], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 3, at: 0.2 });
        d.text([160, 108], '× ?', { size: 24, role: 'accent', at: 0.4 });
        ['?', '?', '?', '?'].forEach((q, i) => {
          tag(d, 30, 44 + i * 30, 44, 24, q, { at: 0.6 + i * 0.2, size: 14 });
          d.line([76, 56 + i * 30], [108, 100], { role: 'grid', stroke: 1.5, at: 0.6 + i * 0.2 });
        });
        BOX_OUT.forEach((n, i) => {
          d.line([212, 100], [244, 56 + i * 30], { role: 'grid', stroke: 1.5, at: 1.6 + i * 0.3 });
          tag(d, 246, 44 + i * 30, 50, 24, String(n), { at: 1.6 + i * 0.3, size: 14, hot: true });
        });
      },
      ['multiple', 'factor'],
    ),
    step(
      'multipliers',
      T(`The multiplier must divide every output. Only ${list(boxMultipliers)} divide all of ${list(BOX_OUT)}: they are the common factors.`, `गुणक हर निकली संख्या को पूरा विभाजित करे। केवल ${list(boxMultipliers)} सभी ${list(BOX_OUT)} को विभाजित करते हैं: ये उभयनिष्ठ गुणनखंड हैं।`),
      d => {
        d.text([40, 40], T('× k', '× k'), { size: 13, at: 0.1 });
        BOX_OUT.forEach((n, i) => d.text([110 + i * 52, 40], String(n), { size: 14, role: 'accent', at: 0.1 }));
        boxMultipliers.forEach((k, r) => {
          const y = 76 + r * 38;
          d.text([40, y], `× ${k}`, { size: 15, at: 0.4 + r * 0.6 });
          BOX_OUT.forEach((n, i) => d.text([110 + i * 52, y], String(n / k), { size: 14, at: 0.5 + r * 0.6 + i * 0.1 }));
        });
        d.text([160, 200], T('in: 28 ÷ 4 = 7, 36 ÷ 4 = 9, ...', 'अंदर: 28 ÷ 4 = 7, 36 ÷ 4 = 9, ...'), { size: 13, at: 2.4 });
      },
      ['common factor', 'factors'],
      ask(T('Which of these could be the multiplier?', 'इनमें से कौन-सा गुणक हो सकता है?'), T('4', '4'), [T('3', '3'), T('8', '8')], 2, T('4 divides 28, 36, 48 and 72. 3 does not divide 28, and 8 does not divide 28 or 36.', '4 सभी 28, 36, 48, 72 को विभाजित करता है। 3, 28 को नहीं; 8, 28 और 36 को नहीं।')),
    ),
  ],
};

const arraysLesson: Lesson = {
  id: 'c5-maths-ch13-arrays',
  section: 'factors',
  title: T('Arrays show factors', 'सारणियाँ गुणनखंड दिखाती हैं'),
  steps: [
    step(
      'fifteen',
      T(`Arrange 15 dots in rows: 1 × 15 and 3 × 5. The factors of 15 are ${list(factorsOf(15))}. 15 is a multiple of each.`, `15 बिंदुओं को पंक्तियों में रखो: 1 × 15 और 3 × 5। 15 के गुणनखंड ${list(factorsOf(15))} हैं। 15 इन सबका गुणज है।`),
      d => {
        dotArray(d, 22, 50, 15, 1, 18.5, { at: 0.2 });
        d.text([160, 80], '1 × 15 = 15', { size: 14, at: 0.8 });
        dotArray(d, 120, 110, 5, 3, 20, { at: 1.2 });
        d.text([160, 196], '3 × 5 = 15', { size: 14, at: 1.8 });
      },
      ['factor', 'multiple'],
    ),
    step(
      'twelve',
      T(`12 makes three arrays: 1 × 12, 2 × 6 and 3 × 4. So ${list(factorsOf(12))} are all factors of 12.`, `12 की तीन सारणियाँ बनती हैं: 1 × 12, 2 × 6 और 3 × 4। अतः ${list(factorsOf(12))} सभी 12 के गुणनखंड हैं।`),
      d => {
        dotArray(d, 24, 44, 12, 1, 22, { at: 0.2 });
        d.text([284, 70], '1 × 12', { size: 13, anchor: 'end', at: 0.6 });
        dotArray(d, 30, 110, 6, 2, 20, { at: 0.9 });
        d.text([90, 170], '2 × 6', { size: 13, at: 1.3 });
        dotArray(d, 200, 100, 4, 3, 20, { at: 1.6 });
        d.text([230, 170], '3 × 4', { size: 13, at: 2 });
        d.text([160, 210], T(`factors: ${list(factorsOf(12))}`, `गुणनखंड: ${list(factorsOf(12))}`), { size: 14, role: 'accent', at: 2.4 });
      },
      ['factors', 'multiple'],
    ),
    step(
      'prime',
      T(`13 and 37 make only one array each: 1 × 13 and 1 × 37. A number with only two factors, 1 and itself, is a prime number.`, `13 और 37 की केवल एक-एक सारणी बनती है: 1 × 13 और 1 × 37। जिस संख्या के केवल दो गुणनखंड, 1 और स्वयं, हों वह अभाज्य संख्या है।`),
      d => {
        dotArray(d, 24, 70, 13, 1, 20, { at: 0.2 });
        d.text([160, 100], T(`13: ${list(factorsOf(13))}`, `13: ${list(factorsOf(13))}`), { size: 14, at: 0.8 });
        d.text([160, 150], T(`37: ${list(factorsOf(37))}`, `37: ${list(factorsOf(37))}`), { size: 14, at: 1.2 });
        tag(d, 100, 176, 120, 28, T('prime numbers', 'अभाज्य संख्याएँ'), { at: 1.6, hot: true, size: 14 });
      },
      ['prime number', 'factor'],
      ask(T('Which of these is a prime number?', 'इनमें से कौन-सी अभाज्य संख्या है?'), T('13', '13'), [T('15', '15'), T('12', '12')], 1, T(`13 has only 2 factors. 15 has ${factorsOf(15).length} and 12 has ${factorsOf(12).length}.`, `13 के केवल 2 गुणनखंड हैं। 15 के ${factorsOf(15).length} और 12 के ${factorsOf(12).length} हैं।`)),
    ),
  ],
};

const jumpsLesson: Lesson = {
  id: 'c5-maths-ch13-common-multiples',
  section: 'multiples',
  title: T('Where do both animals land?', 'दोनों जानवर कहाँ पहुँचते हैं?'),
  steps: [
    step(
      'rabbit-frog',
      T(`A rabbit jumps 4 at a time and a frog jumps 3. Both start at 0. They both touch ${list(commonMultiplesUpTo(RABBIT, FROG, 24))}: common multiples of 3 and 4.`, `खरगोश 4 की और मेंढक 3 की छलाँग लगाता है। दोनों 0 से चलते हैं। दोनों ${list(commonMultiplesUpTo(RABBIT, FROG, 24))} पर पहुँचते हैं: 3 व 4 के उभयनिष्ठ गुणज।`),
      d => {
        const X1 = numberLine(d, 90, 24, { at: 0.1, every: 4 });
        const X2 = numberLine(d, 170, 24, { at: 0.1, every: 3 });
        d.text([24, 50], T('rabbit: 4', 'खरगोश: 4'), { size: 13, anchor: 'start', at: 0.2 });
        d.text([24, 130], T('frog: 3', 'मेंढक: 3'), { size: 13, anchor: 'start', at: 0.2 });
        jumps(d, X1, 90, RABBIT, 24, 0.4);
        jumps(d, X2, 170, FROG, 24, 0.4, 0.22);
        commonMultiplesUpTo(RABBIT, FROG, 24).forEach(m => {
          d.line([X1(m), 96], [X2(m), 164], { role: 'accent', stroke: 2.5, dash: true, at: 2.4 });
          d.circle([X1(m), 90], 6, { role: 'accent', stroke: 2.5, at: 2.4 });
          d.circle([X2(m), 170], 6, { role: 'accent', stroke: 2.5, at: 2.4 });
        });
      },
      ['jump', 'common multiple', 'frog'],
    ),
    step(
      'spider',
      T(`A spider jumps 3 and a grasshopper jumps 6. They meet at ${list(commonMultiplesUpTo(HOPPER, SPIDER, 24))}: every multiple of 6 is also a multiple of 3.`, `मकड़ी 3 की और टिड्डा 6 की छलाँग लगाता है। वे ${list(commonMultiplesUpTo(HOPPER, SPIDER, 24))} पर मिलते हैं: 6 का हर गुणज 3 का भी गुणज है।`),
      d => {
        const X1 = numberLine(d, 90, 24, { at: 0.1, every: 3 });
        const X2 = numberLine(d, 170, 24, { at: 0.1, every: 6 });
        d.text([24, 50], T('spider: 3', 'मकड़ी: 3'), { size: 13, anchor: 'start', at: 0.2 });
        d.text([24, 130], T('grasshopper: 6', 'टिड्डा: 6'), { size: 13, anchor: 'start', at: 0.2 });
        jumps(d, X1, 90, SPIDER, 24, 0.4, 0.22);
        jumps(d, X2, 170, HOPPER, 24, 0.4, 0.4);
        commonMultiplesUpTo(HOPPER, SPIDER, 24).forEach(m => d.line([X1(m), 96], [X2(m), 164], { role: 'accent', stroke: 2.5, dash: true, at: 2.4 }));
      },
      ['jump', 'common multiple'],
    ),
    step(
      'lists',
      T(`Or list the multiples. 4: 4, 8, 12, 16, 20, 24. 6: 6, 12, 18, 24. The common ones are 12 and 24; the first is ${firstCommonMultiple(4, 6)}.`, `या गुणजों की सूची बनाओ। 4: 4, 8, 12, 16, 20, 24। 6: 6, 12, 18, 24। उभयनिष्ठ 12 और 24 हैं; पहला ${firstCommonMultiple(4, 6)} है।`),
      d => {
        const row = (k: number, y: number, at: number) => {
          d.text([30, y + 6], `${k}:`, { size: 15, anchor: 'start', at });
          multiplesUpTo(k, 24).forEach((m, i) => {
            const common = m % 4 === 0 && m % 6 === 0;
            tag(d, 64 + i * 40, y - 12, 34, 26, String(m), { at: at + i * 0.15, hot: common, size: 14 });
          });
        };
        row(4, 80, 0.2);
        row(6, 140, 1.2);
        d.text([160, 200], T('common multiples: 12, 24', 'उभयनिष्ठ गुणज: 12, 24'), { size: 15, role: 'accent', at: 2.2 });
      },
      ['multiple', 'common multiple'],
      ask(T('What is the first common multiple of 3 and 4?', '3 व 4 का पहला उभयनिष्ठ गुणज क्या है?'), T(String(firstCommonMultiple(3, 4)), String(firstCommonMultiple(3, 4))), [T('7', '7'), T('24', '24')], 1, T('Multiples of 4: 4, 8, 12. 12 is also 3 × 4.', '4 के गुणज: 4, 8, 12। 12 = 3 × 4 भी है।')),
    ),
  ],
};

const robbyLands = multiplesUpTo(ROBBY, FOOD).includes(FOOD);
const deekuLands = multiplesUpTo(DEEKU, FOOD).includes(FOOD);

const foodLesson: Lesson = {
  id: 'c5-maths-ch13-food',
  section: 'multiples',
  title: T('Who reaches the food?', 'भोजन तक कौन पहुँचता है?'),
  steps: [
    step(
      'food',
      T(`The food is at ${FOOD}. Robby jumps 4: 64 = 16 × 4, so he lands on it. Deeku jumps 6: she lands on 60, then jumps past to 66.`, `भोजन ${FOOD} पर है। रॉबी 4 की छलाँग लगाता है: 64 = 16 × 4, वह वहाँ पहुँचता है। डीकू 6 की: 60 के बाद सीधे 66 पर।`),
      d => {
        const X = (n: number) => 20 + (n / 68) * 280;
        [
          [ROBBY, 90],
          [DEEKU, 170],
        ].forEach(([k, y], r) => {
          d.line([16, y ?? 0], [304, y ?? 0], { role: 'ink', stroke: 2, at: 0.1 });
          for (let n = 0; n <= 68; n += 4) d.text([X(n), (y ?? 0) + 18], String(n), { size: 12, at: 0.1, role: n % 8 ? 'grid' : 'ink' });
          let i = 0;
          for (let n = 0; n + (k ?? 1) <= 68; n += k ?? 1, i++) arcHop(d, [X(n), y ?? 0], [X(n + (k ?? 1)), y ?? 0], { at: 0.4 + r * 0.4 + i * 0.12, height: 14 });
        });
        d.line([X(FOOD), 60], [X(FOOD), 196], { role: 'accent', stroke: 2.5, dash: true, at: 2.6 });
        tag(d, X(FOOD) - 30, 34, 60, 24, T('food', 'भोजन'), { at: 2.6, hot: true, size: 13 });
        d.text([20, 60], T(`Robby: 4 ${robbyLands ? 'reaches' : 'misses'}`, `रॉबी: 4 ${robbyLands ? 'पहुँचता है' : 'चूकता है'}`), { size: 13, anchor: 'start', at: 0.3 });
        d.text([20, 140], T(`Deeku: 6 ${deekuLands ? 'reaches' : 'misses'}`, `डीकू: 6 ${deekuLands ? 'पहुँचती है' : 'चूकती है'}`), { size: 13, anchor: 'start', at: 0.7 });
      },
      ['jump', 'multiple', 'reach'],
    ),
    step(
      'hunting',
      T(`Sher Khan hunts every 3rd day and Bagheera every 5th day. They hunt together on days ${list(commonMultiplesUpTo(HUNT[0], HUNT[1], 45))}: the common multiples of 3 and 5.`, `शेरखान हर तीसरे दिन और बघीरा हर पाँचवें दिन शिकार करता है। वे ${list(commonMultiplesUpTo(HUNT[0], HUNT[1], 45))} वें दिन साथ शिकार करते हैं: 3 व 5 के उभयनिष्ठ गुणज।`),
      d => {
        for (let day = 1; day <= 30; day++) {
          const c = (day - 1) % 10;
          const r = Math.floor((day - 1) / 10);
          const x = 20 + c * 28;
          const y = 40 + r * 50;
          const by3 = day % HUNT[0] === 0;
          const by5 = day % HUNT[1] === 0;
          d.rect([x, y], [x + 26, y + 40], { role: by3 && by5 ? 'accent' : 'grid', fill: by3 && by5 ? 'accent' : undefined, fillOpacity: 0.3, stroke: by3 && by5 ? 2.5 : 1, at: 0.1 + day * 0.03 });
          d.text([x + 13, y + 16], String(day), { size: 12, at: 0.1 + day * 0.03 });
          if (by3) d.text([x + 7, y + 34], 'S', { size: 12, role: 'primary', at: 1.2 });
          if (by5) d.text([x + 19, y + 34], 'B', { size: 12, role: 'accent', at: 1.6 });
        }
        d.text([160, 210], T('S = Sher Khan, B = Bagheera', 'S = शेरखान, B = बघीरा'), { size: 13, at: 2 });
      },
      ['common multiple', 'meet'],
      ask(T('Robby jumps 4 and Deeku jumps 6. Who lands on 64?', 'रॉबी 4 की, डीकू 6 की छलाँग लगाती है। 64 पर कौन पहुँचता है?'), T('only Robby', 'केवल रॉबी'), [T('only Deeku', 'केवल डीकू'), T('both of them', 'दोनों')], 0, T('64 is a multiple of 4 (16 × 4) but not of 6.', '64, 4 का गुणज (16 × 4) है, पर 6 का नहीं।')),
    ),
  ],
};

const trailLesson: Lesson = {
  id: 'c5-maths-ch13-trail',
  section: 'common-factors',
  title: T("Mowgli's trail", 'मोगली की पगडंडी'),
  steps: [
    step(
      'twos',
      T(`Jumping 2 at a time, Mowgli meets the friends at ${list(FRIENDS_2)}. Jumping 3, he meets those at ${list(FRIENDS_3)}. 2 and 3 are common factors.`, `2-2 की छलाँग से मोगली ${list(FRIENDS_2)} वाले मित्रों से मिलता है। 3-3 से ${list(FRIENDS_3)} वालों से। 2 और 3 उभयनिष्ठ गुणनखंड हैं।`),
      d => {
        const X1 = numberLine(d, 90, TRAIL_END, { at: 0.1, every: 10, x0: 20, x1: 300 });
        FRIENDS_2.forEach((n, i) => tag(d, X1(n) - 12, 52 - (i % 2) * 24, 24, 20, String(n), { at: 0.5 + i * 0.2, hot: true, size: 12 }));
        d.text([170, 44], T('jumps of 2', '2 की छलाँग'), { size: 13, at: 0.2 });
        const X2 = numberLine(d, 180, TRAIL_END, { at: 1.4, every: 10, x0: 20, x1: 300 });
        FRIENDS_3.forEach((n, i) => tag(d, X2(n) - 12, 142, 24, 20, String(n), { at: 1.8 + i * 0.2, size: 12 }));
        d.text([170, 130], T('jumps of 3', '3 की छलाँग'), { size: 13, at: 1.5 });
        FRIENDS_2.forEach(n => d.circle([X1(n), 90], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1 }));
        FRIENDS_3.forEach(n => d.circle([X2(n), 180], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2.4 }));
      },
      ['common factor', 'jump', 'trail'],
    ),
    step(
      'baloo',
      T(`To reach Baloo at 30 but miss Sher Khan at 25, a jump must divide 30 but not 25: ${list(jumpsToBaloo)} steps.`, `बालु (30) तक पहुँचने पर शेरखान (25) से बचने के लिए छलाँग 30 को विभाजित करे पर 25 को नहीं: ${list(jumpsToBaloo)} कदम।`),
      d => {
        factorsOf(BALOO).forEach((f, i) => {
          const ok = SHER_KHAN % f !== 0;
          tag(d, 22 + i * 36, 60, 32, 30, String(f), { at: 0.2 + i * 0.2, hot: ok, size: 15 });
          d.text([38 + i * 36, 112], ok ? T('yes', 'हाँ') : T('no', 'नहीं'), { size: 12, role: ok ? 'primary' : 'accent', at: 1.4 + i * 0.1 });
        });
        d.text([160, 40], T('factors of 30', '30 के गुणनखंड'), { size: 13, at: 0.1 });
        d.text([160, 150], T('1 and 5 also land on 25', '1 और 5, 25 पर भी पहुँचते हैं'), { size: 13, role: 'accent', at: 2.2 });
        d.text([160, 196], T(`Kaa (21) and Akela (35): jumps of ${list(jumpsKaaAkela)}`, `का (21) और अकेला (35): ${list(jumpsKaaAkela)} की छलाँग`), { size: 13, at: 2.8 });
      },
      ['common factor', 'jump'],
      ask(T('Mowgli wants to meet both Kaa at 21 and Akela at 35. Which jump works?', 'मोगली 21 पर का और 35 पर अकेला दोनों से मिलना चाहता है। कौन-सी छलाँग ठीक है?'), T('7 steps', '7 कदम'), [T('5 steps', '5 कदम'), T('3 steps', '3 कदम')], 2, T('7 divides both 21 and 35. 5 misses 21 and 3 misses 35.', '7, 21 और 35 दोनों को विभाजित करता है। 5, 21 पर नहीं और 3, 35 पर नहीं पहुँचता।')),
    ),
  ],
};

const commonLesson: Lesson = {
  id: 'c5-maths-ch13-common-factors',
  section: 'common-factors',
  title: T('Common factors of 24 and 36', '24 और 36 के उभयनिष्ठ गुणनखंड'),
  steps: [
    step(
      'pair',
      T(`Which jumps from 0 reach both 24 and 36? ${list(commonFactors(...PAIR))}. These are the common factors of 24 and 36.`, `0 से कौन-सी छलाँगें 24 और 36 दोनों पर पहुँचती हैं? ${list(commonFactors(...PAIR))}। ये 24 और 36 के उभयनिष्ठ गुणनखंड हैं।`),
      d => {
        d.text([60, 40], T('jump', 'छलाँग'), { size: 13, at: 0.1 });
        d.text([150, 40], '24', { size: 14, at: 0.1 });
        d.text([230, 40], '36', { size: 14, at: 0.1 });
        [2, 3, 4, 5, 6, 12].forEach((k, i) => {
          const y = 66 + i * 24;
          const both = PAIR.every(n => n % k === 0);
          d.text([60, y], String(k), { size: 14, role: both ? 'accent' : 'ink', at: 0.3 + i * 0.3 });
          PAIR.forEach((n, j) => d.text([150 + j * 80, y], n % k === 0 ? T('yes', 'हाँ') : T('no', 'नहीं'), { size: 13, role: n % k === 0 ? 'primary' : 'accent', at: 0.4 + i * 0.3 + j * 0.1 }));
        });
        d.text([160, 222], T(`common factors: ${list(commonFactors(...PAIR))}`, `उभयनिष्ठ गुणनखंड: ${list(commonFactors(...PAIR))}`), { size: 13, role: 'accent', at: 2.4 });
      },
      ['common factor', 'factors'],
    ),
    step(
      'fours',
      T(`Jumps of 4 from 0 reach ${list(REACH_4.filter(n => n % 4 === 0))} but not ${list(REACH_4.filter(n => n % 4 !== 0))}. And 12 and 13 share only the factor ${list(commonFactors(12, 13))}.`, `0 से 4 की छलाँगें ${list(REACH_4.filter(n => n % 4 === 0))} पर पहुँचती हैं, ${list(REACH_4.filter(n => n % 4 !== 0))} पर नहीं। और 12 व 13 का केवल ${list(commonFactors(12, 13))} उभयनिष्ठ गुणनखंड है।`),
      d => {
        const X = numberLine(d, 120, 48, { at: 0.1, every: 4, x0: 20, x1: 300 });
        jumps(d, X, 120, 4, 48, 0.4, 0.15, 14);
        REACH_4.forEach((n, i) => {
          const ok = n % 4 === 0;
          tag(d, X(n) - 13, 62, 26, 22, String(n), { at: 2.4 + i * 0.2, hot: ok, size: 12 });
          d.line([X(n), 86], [X(n), 112], { role: ok ? 'accent' : 'grid', stroke: 1.5, dash: !ok, at: 2.4 + i * 0.2 });
        });
      },
      ['jump', 'common factor'],
      ask(T('Which number can jumps of 4 from 0 reach?', '0 से 4 की छलाँगें किस संख्या पर पहुँच सकती हैं?'), T('36', '36'), [T('27', '27'), T('10', '10')], 0, T('36 = 9 × 4. 27 and 10 are not multiples of 4.', '36 = 9 × 4। 27 और 10, 4 के गुणज नहीं हैं।')),
    ),
  ],
};

const BIN_NAMES: Record<DivBin, Bi> = {
  two: T('by 2 only', 'केवल 2 से'),
  five: T('by 5 only', 'केवल 5 से'),
  ten: T('by 10 only', 'केवल 10 से'),
  all: T('by 2, 5 and 10', '2, 5 और 10 से'),
};

const divLesson: Lesson = {
  id: 'c5-maths-ch13-divisible',
  section: 'divisible',
  title: T('Divisible by 2, 5 or 10', '2, 5 या 10 से विभाज्य'),
  steps: [
    step(
      'sort',
      T('Sort the numbers. Even numbers divide by 2. Numbers ending in 0 or 5 divide by 5. Numbers ending in 0 divide by 2, 5 and 10.', 'संख्याएँ छाँटो। सम संख्याएँ 2 से विभाज्य हैं। 0 या 5 पर समाप्त होने वाली 5 से। 0 पर समाप्त होने वाली 2, 5 और 10 से।'),
      d => {
        (['two', 'five', 'all'] as const).forEach((b, i) => {
          const x = 10 + i * 102;
          tag(d, x, 30, 96, 26, BIN_NAMES[b], { at: 0.2 + i * 0.2, size: 12, hot: b === 'all' });
          SORT_NUMBERS.filter(n => divBin(n) === b).forEach((n, j) => d.text([x + 24 + (j % 2) * 48, 84 + Math.floor(j / 2) * 28], String(n), { size: 15, at: 0.8 + i * 0.6 + j * 0.08 }));
        });
      },
      ['divisible', 'even number'],
    ),
    step(
      'ten',
      T('No number goes in "by 10 only". A number ending in 0 is always even and always ends in 0 or 5, so it divides by 2 and 5 too.', '"केवल 10 से" में कोई संख्या नहीं जाती। 0 पर समाप्त संख्या सदा सम भी है और 0 या 5 पर समाप्त भी, अतः 2 और 5 से भी विभाज्य है।'),
      d => {
        tag(d, 100, 40, 120, 28, BIN_NAMES.ten, { at: 0.2, size: 13 });
        d.rect([100, 76], [220, 120], { role: 'grid', stroke: 1.5, dash: true, at: 0.4 });
        d.text([160, 104], T('empty', 'खाली'), { size: 14, role: 'accent', at: 0.6 });
        SORT_NUMBERS.filter(n => divBin(n) === 'all').forEach((n, i) => d.text([80 + i * 80, 160], `${n} = 10 × ${n / 10}`, { size: 14, at: 1 + i * 0.3 }));
        d.text([160, 200], T('10 = 2 × 5', '10 = 2 × 5'), { size: 16, role: 'accent', at: 2 });
      },
      ['divisible'],
      ask(T('75 is divisible by which of these?', '75 इनमें से किससे विभाज्य है?'), T('5 only', 'केवल 5'), [T('2 only', 'केवल 2'), T('2, 5 and 10', '2, 5 और 10')], 0, T('75 ends in 5 and is odd: it divides by 5 but not by 2 or 10.', '75 का अंत 5 पर है और विषम है: 5 से विभाज्य, 2 या 10 से नहीं।')),
    ),
  ],
};

const tfLesson: Lesson = {
  id: 'c5-maths-ch13-statements',
  section: 'divisible',
  title: T('True or false?', 'सही या गलत?'),
  steps: [0, 1].map(part =>
    step(
      part === 0 ? 'first' : 'second',
      part === 0 ? T('Test each statement with an example. One example that does not fit is enough to show a statement is false.', 'हर कथन को एक उदाहरण से जाँचो। कथन गलत दिखाने के लिए एक ऐसा उदाहरण काफ़ी है जो मेल न खाए।') : T('Numbers next to each other, like 12 and 13, share only the factor 1, and their product is a common multiple.', '12 और 13 जैसी क्रमागत संख्याओं का केवल 1 उभयनिष्ठ गुणनखंड है, और उनका गुणनफल उभयनिष्ठ गुणज है।'),
      d => {
        STATEMENTS.slice(part * 3, part * 3 + 3).forEach((st, i) => {
          const y = 34 + i * 62;
          tag(d, 8, y, 58, 26, st.ok ? T('True', 'सही') : T('False', 'गलत'), { at: 0.4 + i * 0.8, hot: st.ok, size: 13 });
          d.text([72, y + 12], st.short ?? st.s, { size: 12, anchor: 'start', at: 0.2 + i * 0.8 });
          d.text([72, y + 34], st.why, { size: 12, anchor: 'start', role: 'accent', at: 0.6 + i * 0.8 });
        });
      },
      ['true', 'false', 'factor'],
      part === 1 ? ask(T('Is 0 a factor of any number?', 'क्या 0 किसी संख्या का गुणनखंड है?'), T('No', 'नहीं'), [T('Yes, of every number', 'हाँ, हर संख्या का'), T('Yes, of 10', 'हाँ, 10 का')], 1, T('0 times anything is 0, so 0 never divides a number exactly.', '0 को किसी से गुणा करो, 0 ही आता है।')) : undefined,
    ),
  ),
};

const sections: Section[] = [
  { id: 'factors', title: T('Factors', 'गुणनखंड'), ref: '13' },
  { id: 'multiples', title: T('Common multiples', 'उभयनिष्ठ गुणज'), ref: '13' },
  { id: 'common-factors', title: T('Common factors', 'उभयनिष्ठ गुणनखंड'), ref: '13' },
  { id: 'divisible', title: T('Divisibility', 'विभाज्यता'), ref: '13' },
];

export const CHAPTER_13: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 13,
  topicId: 'class5.maths.13',
  title: chapterTitle(5, 'maths', 13),
  sections,
  lessons: [boxLesson, arraysLesson, jumpsLesson, foodLesson, trailLesson, commonLesson, divLesson, tfLesson],
};

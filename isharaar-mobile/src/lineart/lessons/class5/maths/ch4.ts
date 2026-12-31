/**
 * Picture lessons for Class 5 Maths, chapter 4: We the Travellers — II (हम हैं यात्री – 2). Book: Maths Mela,
 * eemm104.pdf / ehmm104.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch4-`. Test: __tests__/lineart/class5/maths/chapter4.test.ts.
 *
 * Hindi words are the Hindi book's: योगफल, ईंधन, क्रमागत संख्याएँ, सम / विषम संख्या, विलोमपद (पैलिंड्रोम), उत्तर-दक्षिण
 * गलियारा, बंदरगाह, प्रमाण-पत्र, समूहीकरण. Where the books differ (the 28 + 75 litre tank is a lorry in English and a
 * bus in Hindi) both languages use the Hindi book's bus. Every sum and difference is computed in code.
 */
import type { Draw } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { askAt, askNum, bi, box, columnWork, g, same } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = bi;
const sum = (xs: readonly number[]): number => xs.reduce((s, x) => s + x, 0);

// ---------------------------------------------------------------------------------------------------
// Making sums equal (p. 42).

export const GROUPS: ReadonlyArray<readonly [readonly number[], readonly number[]]> = [
  [
    [1, 2, 7, 9],
    [3, 4, 5, 9],
  ],
  [
    [5, 7, 12, 15],
    [9, 11, 13, 14],
  ],
  [
    [11, 15, 19, 23],
    [13, 17, 21, 25],
  ],
  [
    [77, 78, 79, 80],
    [81, 82, 83, 84],
  ],
];
export type Swap = readonly [number, number];
/** The fewest swaps (one number from each group) that make the two sums equal, found by trying them all. */
export function fewestSwaps(a: readonly number[], b: readonly number[], max = 3): Swap[] | null {
  const go = (x: number[], y: number[], left: number): Swap[] | null => {
    if (sum(x) === sum(y)) return [];
    if (left === 0) return null;
    let best: Swap[] | null = null;
    for (let i = 0; i < x.length; i++)
      for (let j = 0; j < y.length; j++) {
        if (x[i] === y[j]) continue;
        const nx = [...x];
        const ny = [...y];
        [nx[i], ny[j]] = [y[j] as number, x[i] as number];
        const rest = go(nx, ny, left - 1);
        if (rest && (!best || rest.length + 1 < best.length)) best = [[x[i] as number, y[j] as number], ...rest];
      }
    return best;
  };
  for (let k = 0; k <= max; k++) {
    const r = go([...a], [...b], k);
    if (r) return r;
  }
  return null;
}
export const swapped = (a: readonly number[], b: readonly number[], s: Swap): [number[], number[]] => [a.map(v => (v === s[0] ? s[1] : v)), b.map(v => (v === s[1] ? s[0] : v))];

/** Two groups side by side as columns with their sums; `hot` numbers are ringed. */
function groupsPic(d: Draw, a: readonly number[], b: readonly number[], at: number, hot: readonly number[] = []): void {
  [a, b].forEach((list, k) => {
    const x = 90 + k * 140;
    list.forEach((v, i) => {
      d.text([x, 46 + i * 28], String(v), { size: 18, role: hot.includes(v) ? 'accent' : 'ink', at: at + k * 0.3 + i * 0.1 });
      if (hot.includes(v)) d.circle([x, 40 + i * 28], 14, { role: 'accent', stroke: 2, at: at + 0.8 });
    });
    d.line([x - 26, 150], [x + 26, 150], { role: 'ink', stroke: 2, at: at + 0.5 });
    d.text([x, 176], String(sum(list)), { size: 20, role: 'primary', at: at + 0.7 });
  });
}

const sums: Lesson = {
  id: 'c5-maths-ch4-equal-sums',
  section: 'sums',
  title: T('Making sums equal', 'योगफल को समान बनाना'),
  steps: [
    step(
      'one-swap',
      T('The groups add up to 19 and 21. Swap 2 and 3: one group gains 1 and the other loses 1. Now both add up to 20.', 'दोनों समूहों का योगफल 19 और 21 है। 2 और 3 को बदलो: एक समूह में 1 बढ़ता है, दूसरे में 1 घटता है। अब दोनों का योगफल 20।'),
      d => {
        const [a, b] = GROUPS[0] ?? [[], []];
        const s = fewestSwaps(a, b)?.[0] ?? [0, 0];
        const [na, nb] = swapped(a, b, s);
        groupsPic(d, a, b, 0.2, s);
        d.text([160, 214], T(`after the swap: ${sum(na)} and ${sum(nb)}`, `बदलने के बाद: ${sum(na)} और ${sum(nb)}`), { size: 15, role: 'accent', at: 2 });
      },
      ['sum', 'equal', 'pair'],
    ),
    step(
      'two-swaps',
      T('Here the sums are 68 and 76. No single swap works, but two do: swap 11 and 13, then 15 and 17. Both become 72.', 'यहाँ योगफल 68 और 76 हैं। एक बदलाव से काम नहीं बनता, दो से बनता है: 11 और 13, फिर 15 और 17। दोनों 72 हो जाते हैं।'),
      d => {
        const [a, b] = GROUPS[2] ?? [[], []];
        groupsPic(d, a, b, 0.2, [11, 13, 15, 17]);
        d.text([160, 214], T(`half of ${sum(a) + sum(b)} is ${(sum(a) + sum(b)) / 2}`, `${sum(a) + sum(b)} का आधा ${(sum(a) + sum(b)) / 2}`), { size: 15, role: 'accent', at: 2 });
      },
      ['sum', 'group'],
      askAt(T('Groups 5, 7, 12, 15 and 9, 11, 13, 14. Which swap makes the sums equal?', 'समूह 5, 7, 12, 15 और 9, 11, 13, 14। कौन-सा बदलाव योगफल समान करेगा?'), T('5 and 9', '5 और 9'), [T('5 and 11', '5 और 11'), T('12 and 13', '12 और 13')], 0, T('9 − 5 = 4: one group gains 4 and the other loses 4, so 39 and 47 both become 43.', '9 − 5 = 4: एक समूह 4 बढ़ता है, दूसरा 4 घटता है; 39 और 47 दोनों 43।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Fuel arithmetic (p. 43-44).

export const FUEL = { have: 28, added: 75 } as const;
export const MINIBUS = { left: 18, after: 65 } as const;

const fuel: Lesson = {
  id: 'c5-maths-ch4-fuel',
  section: 'add',
  title: T('Fuel arithmetic', 'ईंधन का अंकगणित'),
  steps: [
    step(
      'tanks',
      T('Vehicles need different amounts of fuel: a motorbike 5 to 15 litres, a car 15 to 50, a bus or truck 150 to 500, a train 5,000.', 'वाहनों को अलग-अलग ईंधन चाहिए: मोटर बाइक 5 से 15 लीटर, कार 15 से 50, बस या ट्रक 150 से 500, रेलगाड़ी 5,000।'),
      d => {
        const rows: ReadonlyArray<readonly [Bi, string]> = [
          [T('motorbike', 'मोटर बाइक'), '5 – 15'],
          [T('car', 'कार'), '15 – 50'],
          [T('bus, truck', 'बस, ट्रक'), '150 – 500'],
          [T('train', 'रेलगाड़ी'), g(5000)],
        ];
        rows.forEach(([name, l], i) => {
          const y = 50 + i * 40;
          box(d, 30, y - 20, 120, 30, name, { at: 0.2 + i * 0.5, size: 14 });
          d.text([240, y], T(`${l} litres`, `${l} लीटर`), { size: 16, role: 'primary', at: 0.4 + i * 0.5 });
        });
      },
      ['fuel', 'litre', 'bus'],
    ),
    step(
      'add',
      T(`A bus has 28 litres in its tank and 75 more are filled. Add ones: 8 + 5 = 13, so carry 1 ten. The total is ${FUEL.have + FUEL.added} litres.`, `एक बस की टंकी में 28 लीटर है और 75 लीटर और भरा गया। इकाई: 8 + 5 = 13, तो 1 दहाई आगे। कुल ${FUEL.have + FUEL.added} लीटर।`),
      d => {
        d.text([124, 34], T('H    T    O', 'सै.   द.   इ.'), { size: 13, at: 0.1 });
        columnWork(d, 150, 80, FUEL.have, FUEL.added, '+', { at: 0.3, cw: 26 });
        d.text([250, 90], T('10 ones', '10 इकाई'), { size: 13, at: 2 });
        d.text([250, 110], T('= 1 ten', '= 1 दहाई'), { size: 13, role: 'accent', at: 2.2 });
      },
      ['add', 'litre', 'place value'],
      askNum(T('Find 49 + 89.', '49 + 89 ज्ञात करो।'), 49 + 89, [128, 1318], 1, T('9 + 9 = 18: write 8, carry 1. 4 + 8 + 1 = 13.', '9 + 9 = 18: 8 लिखो, 1 आगे। 4 + 8 + 1 = 13।')),
    ),
    step(
      'easier',
      T('An easier way: 99 is 1 less than 100. So 46 + 99 = 46 + 100 − 1 = 145.', 'आसान तरीका: 99, 100 से 1 कम है। तो 46 + 99 = 46 + 100 − 1 = 145।'),
      d => {
        box(d, 40, 50, 60, 40, '46', { at: 0.2, size: 18 });
        d.text([120, 78], '+', { size: 20, at: 0.4 });
        box(d, 140, 50, 70, 40, '99', { at: 0.4, size: 18, hot: true });
        d.text([175, 120], '= 100 − 1', { size: 16, role: 'accent', at: 1 });
        equation(d, `46 + 100 − 1 = ${46 + 99}`, 1.8);
      },
      ['add', 'number'],
      askNum(T('Find 5 + 89 the easy way.', '5 + 89 आसान तरीके से ज्ञात करो।'), 5 + 89, [84, 95], 2, T('89 + 1 = 90, and 4 more is 94.', '89 + 1 = 90, और 4 और यानी 94।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Addition and subtraction go together (p. 44-45).

export const FAMILY = { a: 46, b: 21 } as const;

/** A bar of the whole split into two parts, with the three facts it gives. */
function barModel(d: Draw, a: number, b: number, at: number): void {
  const w = 240;
  const wa = (w * a) / (a + b);
  box(d, 40, 40, w, 34, String(a + b), { at, size: 18 });
  box(d, 40, 90, wa, 34, String(a), { at: at + 0.6, size: 18, fill: 'primary', fillOpacity: 0.3 });
  box(d, 40 + wa, 90, w - wa, 34, String(b), { at: at + 0.9, size: 18, fill: 'accent', fillOpacity: 0.3 });
  d.text([160, 160], `${a} + ${b} = ${a + b}`, { size: 16, at: at + 1.4 });
  d.text([160, 184], `${a + b} − ${b} = ${a}`, { size: 16, role: 'primary', at: at + 1.8 });
  d.text([160, 208], `${a + b} − ${a} = ${b}`, { size: 16, role: 'accent', at: at + 2.2 });
}

const related: Lesson = {
  id: 'c5-maths-ch4-related',
  section: 'add',
  title: T('Addition and subtraction go together', 'जोड़ और घटाव का संबंध'),
  steps: [
    step(
      'family',
      T('46 and 21 make 67. Take 21 away from 67 and 46 is left. Take 46 away and 21 is left. One fact gives two more.', '46 और 21 मिलकर 67। 67 में से 21 हटाओ तो 46 बचते हैं। 46 हटाओ तो 21। एक तथ्य से दो और मिलते हैं।'),
      d => barModel(d, FAMILY.a, FAMILY.b, 0.2),
      ['addition', 'subtraction', 'total'],
      askNum(T('If 462 + 839 = 1,301, then 1,301 − 839 = ?', 'यदि 462 + 839 = 1,301, तो 1,301 − 839 = ?'), 1301 - 839, [839, 562], 0, T('Taking one part from the whole leaves the other part.', 'पूर्ण में से एक भाग हटाने पर दूसरा भाग बचता है।')),
    ),
    step(
      'minibus',
      T(`A minibus had 18 litres and the meter now shows 65. Fuel filled = 65 − 18. Regroup 1 ten as 10 ones: ${MINIBUS.after - MINIBUS.left} litres.`, `मिनीबस में 18 लीटर था, अब मीटर 65 दिखाता है। भरा ईंधन = 65 − 18। 1 दहाई = 10 इकाई करके: ${MINIBUS.after - MINIBUS.left} लीटर।`),
      d => {
        columnWork(d, 130, 80, MINIBUS.after, MINIBUS.left, '−', { at: 0.3, cw: 26 });
        d.text([240, 100], T('check:', 'जाँच:'), { size: 14, at: 2.2 });
        d.text([240, 124], `${MINIBUS.left} + ${MINIBUS.after - MINIBUS.left} = ${MINIBUS.after}`, { size: 16, role: 'accent', at: 2.4 });
      },
      ['subtraction', 'fuel', 'bus'],
      askNum(T('What is 82 − 37?', '82 − 37 कितना है?'), 82 - 37, [55, 54], 2, T('Check: 37 + 45 = 82.', 'जाँच: 37 + 45 = 82।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sums of consecutive numbers (p. 45-46).

export const run = (start: number, count: number): number[] => Array.from({ length: count }, (_, i) => start + i);
/** The book's shortcut: an odd count is count × middle; an even count is (first + last) × count / 2. */
export const quickSum = (start: number, count: number): number => ((start + start + count - 1) * count) / 2;
export const CONSEC_ASKS: ReadonlyArray<readonly [number, number]> = [
  [67, 3],
  [24, 4],
  [48, 5],
  [237, 6],
];

const consecutive: Lesson = {
  id: 'c5-maths-ch4-consecutive',
  section: 'patterns',
  title: T('Sums of consecutive numbers', 'क्रमागत संख्याओं का योगफल'),
  steps: [
    step(
      'table',
      T('Consecutive numbers come one after another. Sums of 2 are always odd and grow by 2. Sums of 3 grow by 3, sums of 4 by 4.', 'क्रमागत संख्याएँ एक के बाद एक आती हैं। 2 का योगफल हमेशा विषम और 2-2 बढ़ता है। 3 का योगफल 3-3, 4 का 4-4 बढ़ता है।'),
      d => {
        [2, 3, 4].forEach((count, c) => {
          const x = 56 + c * 104;
          d.text([x, 30], T(`${count} numbers`, `${count} संख्याएँ`), { size: 13, role: 'primary', at: 0.2 + c * 1.2 });
          [1, 2, 3, 4].forEach((start, r) => {
            d.text([x, 60 + r * 30], `${run(start, count).join('+')}=${quickSum(start, count)}`, { size: 13, at: 0.4 + c * 1.2 + r * 0.2 });
          });
          d.text([x, 196], `+${count}`, { size: 16, role: 'accent', at: 1 + c * 1.2 });
        });
      },
      ['odd number', 'sum', 'pattern'],
    ),
    step(
      'middle',
      T('For 3 or 5 numbers, the sum is the count times the middle one: 67 + 68 + 69 = 3 × 68 = 204.', '3 या 5 संख्याओं का योगफल = गिनती × बीच वाली संख्या: 67 + 68 + 69 = 3 × 68 = 204।'),
      d => {
        run(67, 3).forEach((v, i) => box(d, 60 + i * 74, 50, 56, 40, String(v), { at: 0.2 + i * 0.3, size: 18, hot: i === 1 }));
        d.text([160, 130], '3 × 68', { size: 20, role: 'accent', at: 1.2 });
        equation(d, `67 + 68 + 69 = ${quickSum(67, 3)}`, 1.8);
      },
      ['sum', 'number'],
      askNum(T('48 + 49 + 50 + 51 + 52 = ?', '48 + 49 + 50 + 51 + 52 = ?'), quickSum(48, 5), [200, 150], 1, T('5 × 50 = 250.', '5 × 50 = 250।')),
    ),
    step(
      'pairs',
      T('For 4 or 6 numbers, pair the first with the last: 24 + 27 = 51, 25 + 26 = 51. Two pairs: 2 × 51 = 102.', '4 या 6 संख्याओं में पहली और आखिरी की जोड़ी बनाओ: 24 + 27 = 51, 25 + 26 = 51। दो जोड़ियाँ: 2 × 51 = 102।'),
      d => {
        run(24, 4).forEach((v, i) => box(d, 40 + i * 64, 60, 50, 36, String(v), { at: 0.2 + i * 0.2, size: 17 }));
        d.path([[65, 100], [65, 120], [257, 120], [257, 100]], { role: 'primary', stroke: 2, at: 1 });
        d.path([[129, 100], [129, 110], [193, 110], [193, 100]], { role: 'accent', stroke: 2, at: 1.4 });
        d.text([160, 150], '51 + 51', { size: 18, at: 1.8 });
        equation(d, `24 + 25 + 26 + 27 = ${quickSum(24, 4)}`, 2.4);
      },
      ['pair', 'sum'],
      askNum(T('237 + 238 + 239 + 240 + 241 + 242 = ?', '237 + 238 + 239 + 240 + 241 + 242 = ?'), quickSum(237, 6), [1427, 1447], 2, T('3 pairs, each 237 + 242 = 479: 3 × 479 = 1,437.', '3 जोड़ियाँ, हर एक 237 + 242 = 479: 3 × 479 = 1,437।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Adding large numbers (p. 46-48).

export const CORRIDOR = { fromSrinagar: 1855, fromKanniyakumari: 1862 } as const;
export const MAHESH = { fuelToll: 21880, other: 38900 } as const;
/** Nazrana's trip (p. 48 map): Delhi, Mumbai, Goa, Hyderabad, Puri. Distances are read from the book's map. */
export const TRIP: ReadonlyArray<{ from: Bi; to: Bi; km: number }> = [
  { from: T('Delhi', 'दिल्ली'), to: T('Mumbai', 'मुंबई'), km: 1600 },
  { from: T('Mumbai', 'मुंबई'), to: T('Goa', 'गोवा'), km: 590 },
  { from: T('Goa', 'गोवा'), to: T('Hyderabad', 'हैदराबाद'), km: 670 },
  { from: T('Hyderabad', 'हैदराबाद'), to: T('Puri', 'पुरी'), km: 1055 },
];
export const tripTotal = sum(TRIP.map(t => t.km));

const large: Lesson = {
  id: 'c5-maths-ch4-large-sums',
  section: 'large',
  title: T('Adding large numbers', 'बड़ी संख्याओं का जोड़'),
  steps: [
    step(
      'corridor',
      T(`The 2019 North–South Corridor: a place on it was 1,855 km from Srinagar and 1,862 km from Kanniyakumari. Length: ${g(CORRIDOR.fromSrinagar + CORRIDOR.fromKanniyakumari)} km.`, `2019 का उत्तर-दक्षिण गलियारा: उस पर एक स्थान श्रीनगर से 1,855 और कन्याकुमारी से 1,862 कि.मी. था। लंबाई ${g(CORRIDOR.fromSrinagar + CORRIDOR.fromKanniyakumari)} कि.मी.।`),
      d => {
        d.line([40, 40], [40, 200], { role: 'primary', stroke: 3, at: 0.2 });
        d.circle([40, 116], 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 });
        d.text([50, 36], T('Srinagar', 'श्रीनगर'), { size: 12, anchor: 'start', at: 0.2 });
        d.text([50, 214], T('Kanniyakumari', 'कन्याकुमारी'), { size: 12, anchor: 'start', at: 0.2 });
        d.text([52, 80], '1,855', { size: 13, anchor: 'start', role: 'primary', at: 0.6 });
        d.text([52, 160], '1,862', { size: 13, anchor: 'start', role: 'primary', at: 0.6 });
        columnWork(d, 270, 80, CORRIDOR.fromSrinagar, CORRIDOR.fromKanniyakumari, '+', { at: 1 });
      },
      ['road', 'distance', 'kilometre'],
    ),
    step(
      'mahesh',
      T(`Mahesh spends ₹21,880 on fuel and toll and ₹38,900 on other things. Keep ones under ones, tens under tens: ₹${g(MAHESH.fuelToll + MAHESH.other)}.`, `महेश ईंधन और टोल पर ₹21,880 और बाकी पर ₹38,900 खर्च करता है। अंक सही स्तंभ में रखकर जोड़ो: ₹${g(MAHESH.fuelToll + MAHESH.other)}।`),
      d => {
        columnWork(d, 220, 70, MAHESH.fuelToll, MAHESH.other, '+', { at: 0.3 });
        d.text([160, 196], T(`total ₹${g(MAHESH.fuelToll + MAHESH.other)}`, `कुल ₹${g(MAHESH.fuelToll + MAHESH.other)}`), { size: 15, role: 'accent', at: 2.8 });
      },
      ['add', 'journey', 'total'],
      askNum(T('Find 1,234 + 12,345.', '1,234 + 12,345 ज्ञात करो।'), 1234 + 12345, [2469, 13479], 1, T('Line up the ones: 4 + 5 = 9, 3 + 4 = 7, 2 + 3 = 5, 1 + 2 = 3, and 1.', 'इकाई मिलाकर लिखो: 4 + 5 = 9, 3 + 4 = 7, 2 + 3 = 5, 1 + 2 = 3, और 1।')),
    ),
    step(
      'trip',
      T(`Nazrana drives Delhi, Mumbai, Goa, Hyderabad, Puri. Add the four parts of the trip: ${g(tripTotal)} km.`, `नजराना दिल्ली, मुंबई, गोवा, हैदराबाद, पुरी तक जाती है। यात्रा के चारों भाग जोड़ो: ${g(tripTotal)} कि.मी.।`),
      d => {
        const pts: Pt[] = [
          [110, 30],
          [50, 110],
          [60, 160],
          [150, 140],
          [250, 100],
        ];
        d.path(pts, { role: 'primary', stroke: 3, at: 0.2, dur: 1.2 });
        const names = [TRIP[0]?.from, ...TRIP.map(t => t.to)];
        pts.forEach((p, i) => {
          d.circle(p, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 + i * 0.3 });
          const nm = names[i];
          const left = i === 1 || i === 2 || i === 3;
          if (nm) d.text([p[0] + (left ? -8 : 8), p[1] - 8], nm, { size: 12, anchor: left ? 'end' : 'start', at: 0.3 + i * 0.3 });
        });
        const spots: Pt[] = [
          [92, 78],
          [64, 140],
          [104, 174],
          [206, 140],
        ];
        TRIP.forEach((t, i) => d.text(spots[i] ?? [0, 0], g(t.km), { size: 12, anchor: 'start', role: 'accent', at: 1.6 + i * 0.3 }));
        equation(d, `${TRIP.map(t => g(t.km)).join(' + ')} = ${g(tripTotal)}`, 3);
      },
      ['travel', 'map', 'kilometre'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Subtracting large numbers (p. 49-50).

export const SEA = { total: 2700, toCochin: 1083 } as const;
export const ROADS = { talonSagres: 15150, cairoCape: 10228 } as const;

const sea: Lesson = {
  id: 'c5-maths-ch4-sea-route',
  section: 'large',
  title: T('Subtracting large numbers', 'बड़ी संख्याओं का घटाव'),
  steps: [
    step(
      'ship',
      T(`By sea, Mumbai port to Chennai port is 2,700 km. A ship reaches Cochin port after 1,083 km. It still has ${g(SEA.total - SEA.toCochin)} km to go.`, `समुद्र से मुंबई बंदरगाह से चेन्नई बंदरगाह 2,700 कि.मी. है। जहाज़ 1,083 कि.मी. बाद कोचीन पहुँचता है। अभी ${g(SEA.total - SEA.toCochin)} कि.मी. बाकी है।`),
      d => {
        columnWork(d, 200, 80, SEA.total, SEA.toCochin, '−', { at: 0.3 });
        d.text([270, 196], T('km left', 'कि.मी. बाकी'), { size: 13, role: 'primary', at: 2.6 });
      },
      ['ship', 'port', 'subtraction'],
      askNum(T(`Check: 1,083 + ${g(SEA.total - SEA.toCochin)} = ?`, `जाँच: 1,083 + ${g(SEA.total - SEA.toCochin)} = ?`), SEA.total, [2600, 2790], 2, T('Adding back the part gives the whole.', 'भाग वापस जोड़ने पर पूर्ण मिलता है।')),
    ),
    step(
      'roads',
      T(`The longest land route, Talon to Sagres, is 15,150 km. Africa’s longest highway is 10,228 km. The difference is ${g(ROADS.talonSagres - ROADS.cairoCape)} km.`, `सबसे लंबा थल मार्ग, टैलन से सागरेस, 15,150 कि.मी. है। अफ्रीका का सबसे लंबा राजमार्ग 10,228 कि.मी.। अंतर ${g(ROADS.talonSagres - ROADS.cairoCape)} कि.मी.।`),
      d => {
        columnWork(d, 220, 80, ROADS.talonSagres, ROADS.cairoCape, '−', { at: 0.3 });
      },
      ['road', 'distance', 'subtraction'],
      askNum(T('Find 15,324 − 11,780.', '15,324 − 11,780 ज्ञात करो।'), 15324 - 11780, [4456, 3644], 0, T('Regroup where the top digit is smaller. Check: 11,780 + 3,544 = 15,324.', 'जहाँ ऊपर का अंक छोटा हो वहाँ समूहीकरण करो। जाँच: 11,780 + 3,544 = 15,324।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Money and loads (p. 50-51).

export const MARY: ReadonlyArray<{ what: Bi; change: number }> = [
  { what: T('starts with', 'शुरू में'), change: 12540 },
  { what: T('food and other costs', 'भोजन और अन्य खर्च'), change: -3275 },
  { what: T('gift from uncle', 'चाचा से उपहार'), change: 4900 },
  { what: T('train ticket', 'रेल टिकट'), change: -2645 },
  { what: T('souvenirs', 'स्मृति चिह्न'), change: -1275 },
];
export const maryLeft = sum(MARY.map(m => m.change));
export const COUNCIL = { raised: 70500, costs: [39785, 9545, 19548] } as const;
export const councilSpend = sum(COUNCIL.costs);
export const TRUCK = { capacity: 8250, loads: [3675, 2850] } as const;
export const truckLoaded = sum(TRUCK.loads);

const money: Lesson = {
  id: 'c5-maths-ch4-money',
  section: 'large',
  title: T('Money on a journey', 'यात्रा में पैसे'),
  steps: [
    step(
      'mary',
      T(`Mary starts with ₹12,540. Take away what she spends and add the gift, one step at a time. She is left with ₹${g(maryLeft)}.`, `मैरी के पास ₹12,540 हैं। खर्च घटाओ और उपहार जोड़ो, एक-एक करके। उसके पास ₹${g(maryLeft)} बचते हैं।`),
      d => {
        let purse = 0;
        MARY.forEach((m, i) => {
          purse += m.change;
          const y = 34 + i * 34;
          d.text([20, y], m.what, { size: 13, anchor: 'start', at: 0.2 + i * 0.6 });
          d.text([210, y], i === 0 ? `₹${g(m.change)}` : `${m.change > 0 ? '+' : '−'} ${g(Math.abs(m.change))}`, { size: 14, anchor: 'end', role: m.change > 0 ? 'primary' : 'accent', at: 0.3 + i * 0.6 });
          d.text([300, y], `₹${g(purse)}`, { size: 14, anchor: 'end', at: 0.5 + i * 0.6 });
        });
        d.line([230, 196], [304, 196], { role: 'ink', stroke: 2, at: 3.2 });
        d.text([300, 216], `₹${g(maryLeft)}`, { size: 16, anchor: 'end', role: 'primary', at: 3.4 });
      },
      ['journey', 'train', 'gift'],
      askNum(T('How much money is Mary left with?', 'मैरी के पास कितने रुपये बचे?'), maryLeft, [maryLeft + 2 * 4900, maryLeft - 1000], 1, T('12,540 − 3,275 + 4,900 − 2,645 − 1,275 = 10,245.', '12,540 − 3,275 + 4,900 − 2,645 − 1,275 = 10,245।')),
    ),
    step(
      'council',
      T(`A school council has ₹70,500. Things cost about 40,000 + 10,000 + 20,000 = 70,000. Exactly ₹${g(councilSpend)}: enough, with ₹${g(COUNCIL.raised - councilSpend)} left.`, `विद्यालय परिषद के पास ₹70,500 हैं। खर्च लगभग 40,000 + 10,000 + 20,000 = 70,000। ठीक ₹${g(councilSpend)}: पर्याप्त, ₹${g(COUNCIL.raised - councilSpend)} बचते हैं।`),
      d => {
        const labels: Bi[] = [T('Maths Lab', 'गणित प्रयोगशाला'), T('books', 'पुस्तकें'), T('sports', 'खेल-उपकरण')];
        COUNCIL.costs.forEach((c, i) => {
          const y = 40 + i * 36;
          d.text([30, y], labels[i] ?? same(''), { size: 13, anchor: 'start', at: 0.2 + i * 0.4 });
          d.text([200, y], `₹${g(c)}`, { size: 14, anchor: 'end', at: 0.3 + i * 0.4 });
          d.text([290, y], `≈ ${g(Math.round(c / 10000) * 10000)}`, { size: 13, anchor: 'end', at: 1.6 + i * 0.3 });
        });
        d.line([110, 140], [210, 140], { role: 'ink', stroke: 2, at: 2.4 });
        d.text([200, 164], `₹${g(councilSpend)}`, { size: 16, anchor: 'end', role: 'primary', at: 2.6 });
        d.text([200, 196], T(`raised ₹${g(COUNCIL.raised)}`, `एकत्रित ₹${g(COUNCIL.raised)}`), { size: 14, anchor: 'end', role: 'accent', at: 3 });
      },
      ['school', 'total', 'subtraction'],
    ),
    step(
      'truck',
      T(`A truck can carry 8,250 kg. It has 3,675 kg of cement and 2,850 kg of steel: ${g(truckLoaded)} kg. It can take ${g(TRUCK.capacity - truckLoaded)} kg more.`, `एक ट्रक 8,250 कि.ग्रा. ले जा सकता है। उसमें 3,675 कि.ग्रा. सीमेंट और 2,850 कि.ग्रा. स्टील है: ${g(truckLoaded)} कि.ग्रा.। अभी ${g(TRUCK.capacity - truckLoaded)} कि.ग्रा. और।`),
      d => {
        const w = 260;
        const x0 = 30;
        d.rect([x0, 70], [x0 + w, 120], { role: 'ink', stroke: 2.5, at: 0.2 });
        const a = (w * (TRUCK.loads[0] ?? 0)) / TRUCK.capacity;
        const b = (w * (TRUCK.loads[1] ?? 0)) / TRUCK.capacity;
        d.rect([x0, 70], [x0 + a, 120], { role: 'ink', stroke: 1.5, fill: 'primary', fillOpacity: 0.4, at: 0.6 });
        d.rect([x0 + a, 70], [x0 + a + b, 120], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.4, at: 1 });
        d.text([x0 + a / 2, 100], g(TRUCK.loads[0] ?? 0), { size: 13, at: 0.7 });
        d.text([x0 + a + b / 2, 100], g(TRUCK.loads[1] ?? 0), { size: 13, at: 1.1 });
        d.text([x0 + a + b + (w - a - b) / 2, 100], g(TRUCK.capacity - truckLoaded), { size: 13, role: 'primary', at: 2 });
        d.text([160, 54], T(`can carry ${g(TRUCK.capacity)} kg`, `क्षमता ${g(TRUCK.capacity)} कि.ग्रा.`), { size: 13, at: 0.2 });
        d.text([x0 + a / 2, 140], T('cement', 'सीमेंट'), { size: 12, at: 0.8 });
        d.text([x0 + a + b / 2, 140], T('steel', 'स्टील'), { size: 12, at: 1.2 });
        d.text([x0 + a + b + (w - a - b) / 2, 140], T('space left', 'खाली'), { size: 12, at: 2 });
      },
      ['truck', 'total', 'factory'],
      askNum(T('How much more can the truck carry?', 'ट्रक और कितना भार ले जा सकता है?'), TRUCK.capacity - truckLoaded, [truckLoaded, 2725], 2, T('8,250 − 6,525 = 1,725 kg.', '8,250 − 6,525 = 1,725 कि.ग्रा.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Quick sums and differences (p. 51-52).

export const complement = (n: number, target: number): number => target - n;
/** Piku's way: make each digit up to 9 (the last digit up to 10 instead, unless it is 0). */
export function pikuWay(n: number, target: number): number {
  const digits = String(target).length - 1;
  const nines = 10 ** digits - 1;
  return nines - n + 1;
}

const quick: Lesson = {
  id: 'c5-maths-ch4-quick',
  section: 'quick',
  title: T('Quick sums and differences', 'तुरंत जोड़ और घटाव'),
  steps: [
    step(
      'piku',
      T('What makes 32 up to 100? Piku makes each digit up to 9: 32 + 67 = 99. Then 1 more: 32 + 68 = 100.', '32 में क्या जोड़ें कि 100 बने? पिकू हर अंक को 9 तक ले जाता है: 32 + 67 = 99। फिर 1 और: 32 + 68 = 100।'),
      d => {
        box(d, 40, 50, 60, 40, '32', { at: 0.2, size: 18 });
        d.text([120, 78], '+', { size: 18, at: 0.3 });
        box(d, 140, 50, 60, 40, '67', { at: 0.6, size: 18, fill: 'primary', fillOpacity: 0.3 });
        d.text([250, 78], '= 99', { size: 18, at: 0.9 });
        d.text([160, 130], T('3 + 6 = 9, 2 + 7 = 9', '3 + 6 = 9, 2 + 7 = 9'), { size: 14, role: 'primary', at: 1.2 });
        equation(d, `32 + ${pikuWay(32, 100)} = 100`, 2);
      },
      ['add', 'number'],
      askNum(T('877 + ? = 1,000', '877 + ? = 1,000'), complement(877, 1000), [133, 223], 0, T('877 + 122 = 999, and 1 more: 123.', '877 + 122 = 999, और 1 और: 123।')),
    ),
    step(
      'nine',
      T('Namita takes away 9 quickly: take away 10, then give 1 back. 67 − 9 = 67 − 10 + 1 = 58. For 99, take 100 and give 1 back.', 'नमिता 9 जल्दी घटाती है: 10 घटाओ, फिर 1 वापस जोड़ो। 67 − 9 = 67 − 10 + 1 = 58। 99 के लिए 100 घटाओ और 1 जोड़ो।'),
      d => {
        d.text([160, 60], `67 − 10 = 57`, { size: 18, at: 0.3 });
        d.text([160, 96], `57 + 1 = ${67 - 9}`, { size: 18, role: 'primary', at: 1 });
        d.text([160, 150], `247 − 100 + 1 = ${247 - 99}`, { size: 18, role: 'accent', at: 1.8 });
      },
      ['subtraction', 'number'],
      askNum(T('763 − 99 = ?', '763 − 99 = ?'), 763 - 99, [674, 654], 1, T('763 − 100 = 663, then + 1 = 664.', '763 − 100 = 663, फिर + 1 = 664।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Palindromes, even and odd, coins (p. 53-55).

export const isPal = (n: number): boolean => String(n) === String(n).split('').reverse().join('');
export const palsBetween = (lo: number, hi: number): number[] => run(lo + 1, hi - lo - 1).filter(isPal);
export const EVEN_LIST = [297, 498, 724, 100, 199, 789, 49, 6893, 846, 111, 222, 1023] as const;
export const torchOn = (presses: number): boolean => presses % 2 === 1;
export const JINCY = { ones: 8, twos: 9, fives: 5, pay: 38 } as const;
/** Every way to pay exactly with Jincy's coins: [₹5 coins, ₹2 coins, ₹1 coins]. */
export function coinWays(): Array<readonly [number, number, number]> {
  const out: Array<readonly [number, number, number]> = [];
  for (let f = 0; f <= JINCY.fives; f++)
    for (let t = 0; t <= JINCY.twos; t++) {
      const o = JINCY.pay - 5 * f - 2 * t;
      if (o >= 0 && o <= JINCY.ones) out.push([f, t, o]);
    }
  return out;
}

/** Dots in pairs: two rows, an odd number leaves one dot alone. */
function pairsPic(d: Draw, n: number, x0: number, y: number, at: number): void {
  for (let i = 0; i < n; i++) {
    const col = Math.floor(i / 2);
    const row = i % 2;
    const alone = n % 2 === 1 && i === n - 1;
    d.circle([x0 + col * 14, y + row * 16], 5, { role: 'ink', fill: alone ? 'accent' : 'primary', fillOpacity: 0.85, stroke: 1, at: at + i * 0.04, dur: 0.1 });
  }
}

const think: Lesson = {
  id: 'c5-maths-ch4-even-odd',
  section: 'think',
  title: T('Even, odd and palindromes', 'सम, विषम और विलोमपद'),
  steps: [
    step(
      'pairs',
      T('Put dots in pairs. 18 makes 9 pairs: even. 23 makes 11 pairs and one dot is left alone: odd. Adding 2 just adds one more pair.', 'बिंदुओं की जोड़ियाँ बनाओ। 18 से 9 जोड़ियाँ: सम। 23 से 11 जोड़ियाँ और एक बिंदु अकेला: विषम। 2 जोड़ने से बस एक जोड़ी बढ़ती है।'),
      d => {
        pairsPic(d, 18, 40, 60, 0.2);
        d.text([280, 72], T('18 even', '18 सम'), { size: 14, anchor: 'end', role: 'primary', at: 1 });
        pairsPic(d, 23, 40, 130, 1.4);
        d.text([280, 142], T('23 odd', '23 विषम'), { size: 14, anchor: 'end', role: 'accent', at: 2.4 });
        d.text([160, 210], T('even + even = even, odd + odd = even, odd + even = odd', 'सम + सम = सम, विषम + विषम = सम, विषम + सम = विषम'), { size: 12, at: 3 });
      },
      ['even number', 'odd number', 'pair'],
      askAt(T('Is 6,893 even or odd?', '6,893 सम है या विषम?'), T('odd', 'विषम'), [T('even', 'सम')], 1, T('Look at the ones digit: 3 is odd.', 'इकाई का अंक देखो: 3 विषम है।')),
    ),
    step(
      'torch',
      T('Raghu presses a torch switch: ON, OFF, ON, OFF… After an odd number of presses it is ON. After 23 presses it is ON.', 'रघु टॉर्च का बटन दबाता है: चालू, बंद, चालू, बंद… विषम बार दबाने पर टॉर्च चालू रहती है। 23 बार के बाद चालू।'),
      d => {
        for (let k = 1; k <= 8; k++) {
          const x = 24 + (k - 1) * 38;
          const on = torchOn(k);
          d.circle([x, 90], 14, { role: 'ink', stroke: 2, fill: on ? 'glow' : undefined, fillOpacity: on ? 0.9 : undefined, at: 0.2 + k * 0.3 });
          d.text([x, 130], String(k), { size: 13, at: 0.2 + k * 0.3 });
          d.text([x, 60], on ? T('ON', 'चालू') : T('OFF', 'बंद'), { size: 12, role: on ? 'primary' : 'grid', at: 0.3 + k * 0.3 });
        }
        equation(d, T(`23 is odd: ${torchOn(23) ? 'ON' : 'OFF'}`, `23 विषम है: ${torchOn(23) ? 'चालू' : 'बंद'}`), 3);
      },
      ['torch', 'odd number', 'even number'],
    ),
    step(
      'palindromes',
      T('A palindrome reads the same both ways, like 363 or 8,558. Between 100 and 200 there are ten: 101, 111, 121, … 191.', 'विलोमपद संख्या दोनों ओर से एक जैसी पढ़ी जाती है, जैसे 363 या 8,558। 100 और 200 के बीच दस हैं: 101, 111, 121, … 191।'),
      d => {
        palsBetween(100, 200).forEach((n, i) => box(d, 20 + (i % 5) * 58, 50 + Math.floor(i / 5) * 50, 50, 34, String(n), { at: 0.2 + i * 0.2, size: 15 }));
        d.text([160, 190], T(`900 to 1,200: ${palsBetween(900, 1200).length} palindromes`, `900 से 1,200 तक: ${palsBetween(900, 1200).length} विलोमपद`), { size: 14, role: 'accent', at: 2.6 });
      },
      ['palindrome', 'number'],
      askNum(T('How many palindromes are there between 25,000 and 27,000?', '25,000 और 27,000 के बीच कितनी विलोमपद संख्याएँ हैं?'), palsBetween(25000, 27000).length, [10, 200], 0, T('25□52 and 26□62, each with 10 middle digits: 20.', '25□52 और 26□62, हर एक में बीच के 10 अंक: 20।')),
    ),
    step(
      'coins',
      T(`Jincy has 8 coins of ₹1, 9 of ₹2 and 5 of ₹5. To pay ₹38 she can give 5 fives, 6 twos and 1 one. There are ${coinWays().length} ways in all.`, `जिंसी के पास ₹1 के 8, ₹2 के 9 और ₹5 के 5 सिक्के हैं। ₹38 देने के लिए 5 पाँच, 6 दो और 1 एक दे सकती है। कुल ${coinWays().length} तरीके हैं।`),
      d => {
        const way = [5, 6, 1];
        const vals = [5, 2, 1];
        let x = 8;
        vals.forEach((v, k) => {
          for (let i = 0; i < (way[k] ?? 0); i++) {
            d.circle([x + 12, 90], v === 5 ? 13 : v === 2 ? 11 : 9, { role: 'ink', stroke: 1.5, fill: k === 0 ? 'accent' : k === 1 ? 'primary' : 'tint', fillOpacity: 0.5, at: 0.2 + (x - 20) * 0.01 });
            d.text([x + 12, 95], String(v), { size: 12, at: 0.2 + (x - 20) * 0.01 });
            x += v === 5 ? 27 : v === 2 ? 23 : 20;
          }
        });
        equation(d, '5 × 5 + 6 × 2 + 1 × 1 = 38', 2.6);
      },
      ['coin', 'total', 'add'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tables: mountains and certificates (p. 55-56).

export const PEAKS: ReadonlyArray<{ name: Bi; m: number; year: number }> = [
  { name: T('Kanchenjunga', 'कंचनजंगा'), m: 8586, year: 2022 },
  { name: T('Everest', 'एवरेस्ट'), m: 8848, year: 2013 },
  { name: T('Makalu', 'मकालू'), m: 8485, year: 2019 },
  { name: T('Lhotse', 'ल्होत्से'), m: 8516, year: 2018 },
  { name: T('Kilimanjaro', 'किलिमंजारो'), m: 5895, year: 2016 },
  { name: T('Elbrus', 'एल्ब्रस'), m: 5642, year: 2017 },
  { name: T('Annapurna I', 'अन्नपूर्णा I'), m: 8091, year: 2021 },
];
export const highest = PEAKS.reduce((a, b) => (b.m > a.m ? b : a));
export const lowest = PEAKS.reduce((a, b) => (b.m < a.m ? b : a));
export const CERTS: ReadonlyArray<{ district: Bi; printed: number; came: number }> = [
  { district: T('Chittoor', 'चित्तूर'), printed: 18225, came: 18104 },
  { district: T('Jaunpur', 'जौनपुर'), printed: 19043, came: 19265 },
  { district: T('Raigad', 'रायगढ़'), printed: 20863, came: 19974 },
];

const tables: Lesson = {
  id: 'c5-maths-ch4-tables',
  section: 'tables',
  title: T('Reading tables', 'तालिका पढ़ना'),
  steps: [
    step(
      'peaks',
      T(`Priyanka Mohite climbed these peaks. The highest is Everest, ${g(highest.m)} m; the lowest is Elbrus, ${g(lowest.m)} m. The difference is ${g(highest.m - lowest.m)} m.`, `प्रियंका मोहिते इन चोटियों पर चढ़ीं। सबसे ऊँची एवरेस्ट, ${g(highest.m)} मी.; सबसे नीची एल्ब्रस, ${g(lowest.m)} मी.। अंतर ${g(highest.m - lowest.m)} मी.।`),
      d => {
        const scale = 150 / 9000;
        PEAKS.forEach((p, i) => {
          const y = 22 + i * 28;
          const w = p.m * scale;
          const hot = p === highest || p === lowest;
          d.text([100, y + 15], p.name, { size: 12, anchor: 'end', at: 0.2 + i * 0.25 });
          d.rect([106, y], [106 + w, y + 20], { role: 'ink', stroke: 1.5, fill: hot ? 'accent' : 'primary', fillOpacity: 0.45, at: 0.2 + i * 0.25 });
          d.text([110 + w, y + 15], g(p.m), { size: 12, anchor: 'start', role: hot ? 'accent' : 'ink', at: 0.4 + i * 0.25 });
        });
      },
      ['mountain', 'height', 'metre'],
      askAt(T('Everest, 2013: her age then was 20. What is her birth year?', 'एवरेस्ट, 2013: तब उनकी आयु 20 वर्ष थी। उनके जन्म का वर्ष क्या है?'), same(2013 - 20), [same(2033), same(1983)], 0, T('2013 − 20 = 1993.', '2013 − 20 = 1993।')),
    ),
    step(
      'certificates',
      T('Were there enough certificates? Compare printed with students. Chittoor and Raigad had extra; Jaunpur fell short.', 'क्या प्रमाण-पत्र पर्याप्त थे? मुद्रित और आए विद्यार्थियों की तुलना करो। चित्तूर और रायगढ़ में अधिक थे; जौनपुर में कम पड़े।'),
      d => {
        const head: Bi[] = [T('district', 'जिला'), T('printed', 'मुद्रित'), T('came', 'आए'), T('result', 'परिणाम')];
        const xs = [50, 130, 205, 280];
        head.forEach((h, i) => d.text([xs[i] ?? 0, 40], h, { size: 13, role: 'primary', at: 0.2 }));
        d.line([10, 50], [312, 50], { role: 'ink', stroke: 1.5, at: 0.2 });
        CERTS.forEach((c, r) => {
          const y = 80 + r * 40;
          const diff = c.printed - c.came;
          d.text([xs[0] ?? 0, y], c.district, { size: 13, at: 0.4 + r * 0.6 });
          d.text([xs[1] ?? 0, y], g(c.printed), { size: 13, at: 0.5 + r * 0.6 });
          d.text([xs[2] ?? 0, y], g(c.came), { size: 13, at: 0.6 + r * 0.6 });
          d.text([xs[3] ?? 0, y], diff >= 0 ? T(`${g(diff)} extra`, `${g(diff)} अधिक`) : T(`${g(-diff)} short`, `${g(-diff)} कम`), { size: 13, role: diff >= 0 ? 'primary' : 'accent', at: 0.9 + r * 0.6 });
        });
      },
      ['certificate', 'subtraction', 'number'],
      askNum(T('How many certificates did Jaunpur fall short?', 'जौनपुर में कितने प्रमाण-पत्र कम पड़े?'), 19265 - 19043, [122, 232], 1, T('19,265 − 19,043 = 222.', '19,265 − 19,043 = 222।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'sums', title: T('Making sums equal', 'योगफल को समान बनाना'), ref: '4' },
  { id: 'add', title: T('Adding and subtracting', 'जोड़ और घटाव'), ref: '4' },
  { id: 'patterns', title: T('Consecutive numbers', 'क्रमागत संख्याएँ'), ref: '4' },
  { id: 'large', title: T('Large numbers', 'बड़ी संख्याएँ'), ref: '4' },
  { id: 'quick', title: T('Quick sums', 'तुरंत जोड़'), ref: '4' },
  { id: 'think', title: T('Think and solve', 'सोचो और हल करो'), ref: '4' },
  { id: 'tables', title: T('Tables', 'तालिकाएँ'), ref: '4' },
];

export const CHAPTER_4: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 4,
  topicId: 'class5.maths.4',
  title: chapterTitle(5, 'maths', 4),
  sections: SECTIONS,
  lessons: [sums, fuel, related, consecutive, large, sea, money, quick, think, tables],
};

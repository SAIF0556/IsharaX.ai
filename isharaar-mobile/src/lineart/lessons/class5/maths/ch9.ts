/**
 * Picture lessons for Class 5 Maths, chapter 9: Coconut Farm (नारियल का खेत). Book: Maths Mela, eemm109.pdf /
 * ehmm109.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch9-`.
 * Test: __tests__/lineart/class5/maths/chapter9.test.ts.
 *
 * Hindi words are the Hindi book's: आव्यूह, गुणन तथ्य, विभाजन तथ्य, भाज्य (N), भाजक (D), भागफल (Q), शेषफल (R),
 * स्थानीय मान, सैकड़ा / दहाई / इकाई, पुनः समूहित, थैला, कच्चे नारियल, नारियल के रेशे, गणितीय कथन, सत्य / असत्य,
 * सदैव सत्य / कभी-कभी सत्य / कभी सत्य नहीं. Every number is the book's and every answer is worked out in code.
 */
import type { Draw } from '@/lineart/draw';
import { table } from '@/lineart/gen/datahandling';
import { person } from '@/lineart/gen/figures';
import {
  S,
  T,
  ask,
  askN,
  brace,
  coconut,
  coconutArray,
  divmod,
  n,
  plate,
  pvToken,
  rupeeNote,
  sideBrace,
  tag,
  takeAway,
  takeAwayWork,
} from '@/lineart/gen/class5/maths/ch9to15-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The book's numbers.

/** The first coconut array (p. 119): 5 rows of 7. The second (to fill in): 4 rows of 8. */
export const ARRAY = { rows: 5, cols: 7 } as const;
export const ARRAY2 = { rows: 4, cols: 8 } as const;

/** Divisions by 10, 100 and the number itself (p. 121). */
export const TENS_ROWS: ReadonlyArray<readonly [number, number]> = [
  [440, 44],
  [630, 63],
  [3700, 37],
  [2000, 20],
  [4000, 40],
];
/** The place-value chart rows (p. 121): the quotient gains a 0 each time the dividend does. */
export const PV_ROWS: ReadonlyArray<readonly [number, number]> = [
  [40, 10],
  [400, 10],
  [4000, 10],
];

/** Let Us Do (p. 122). */
export const SABINA = { km: 160, days: 20 } as const;
export const SEEMA = { rupees: 4200, note: 100 } as const;
export const GIFT = { rupees: 5500, few: 5, many: 10 } as const;

/** Mental strategies (p. 123). */
export const SPLIT = { n: 1248, d: 6, big: 1200 } as const;
export const SHORT = { n: 1992, d: 4, round: 2000 } as const;
export const HALVE = { n: 128, d: 4 } as const;

/** Susie's farm (p. 124-125). */
export const HARVEST = 1117;
export const SOLD = { coconuts: 582, customers: 6 } as const;
export const SUSIE_PARTS = [20, 20, 20, 20, 10, 7] as const;
export const SUNITHA_PARTS = [90, 7] as const;
export const BAG = 25;
/** Partial quotients for the remaining coconuts, and for 726 ÷ 4 and 902 ÷ 16 (p. 125). */
export const BAG_PARTS = [20, 1] as const;
export const REM_EXAMPLES: ReadonlyArray<{ n: number; d: number; parts: readonly number[] }> = [
  { n: 726, d: 4, parts: [100, 80, 1] },
  { n: 902, d: 16, parts: [50, 6] },
];

/** Let Us Solve (p. 126). */
export const STUDENTS = { n: 342, perBus: 41 } as const;
export const PICNIC = [157, 124, 136] as const;
export const SAMOSA = { guests: 250, packs: [6, 8] } as const;
export const SOFIA = { total: 520, notes: [50, 20] } as const;

/** Kalpavruksha Coconut Oil (p. 126-128). */
export const OIL = { coconuts: 4376, perLitre: 8, parts: [500, 40, 7], price: 175 } as const;
export const HUSK = { rupees: 9913, perKg: 23, parts: [400, 30, 1] } as const;
export const TENDER = { rupees: 8890, sell: 35, buy: 20, parts: [200, 50, 4] } as const;

/** Division using place value (p. 128-129): Sunitha's mother's 62 sweets, and the other examples. */
export const PV_DIVS: ReadonlyArray<readonly [number, number]> = [
  [62, 5],
  [75, 8],
  [324, 3],
  [136, 6],
];
/** Let Us Divide (p. 130-131). */
export const BIG_DIVS: ReadonlyArray<readonly [number, number]> = [
  [7032, 6],
  [3005, 5],
  [2874, 14],
  [9805, 32],
];
export const RIDDLE = { div: 5, q: 42, mul: 2, product: 420 } as const;

/** Let Us Solve (p. 132-133). */
export const THEATRE = { seats: 45, people: 475, perDay: 2 } as const;
export const NAINA = { grams: 5000, left: 400, friends: 23 } as const;
export const MEGHA = { packets: 15, each: 8, people: 6, days: 4 } as const;
/** The rally map (p. 133): Mumbai to Ratnagiri and Ratnagiri to Goa, read from the book's picture. */
export const RALLY = { km: 576, days: 12, toRatnagiri: 344, toGoa: 232, lastDays: 4 } as const;
export const SHELF: ReadonlyArray<{ name: Bi; need: number; stock: number }> = [
  { name: T('long panels', 'लंबे पटरे'), need: 4, stock: 264 },
  { name: T('short panels', 'छोटे पटरे'), need: 8, stock: 306 },
  { name: T('small clips', 'छोटी क्लिप'), need: 16, stock: 2400 },
  { name: T('large clips', 'बड़ी क्लिप'), need: 4, stock: 120 },
  { name: T('screws', 'पेंच'), need: 32, stock: 2800 },
];

/** Munshi Lal's record (p. 134): rate per kg, kg, amount; `null` is a number his grandson rubbed out. */
export const MANDI: ReadonlyArray<{ veg: Bi; rate: number | null; kg: number | null; amount: number | null }> = [
  { veg: T('Radish', 'मूली'), rate: 26, kg: 78, amount: null },
  { veg: T('Potato', 'आलू'), rate: 20, kg: null, amount: 2240 },
  { veg: T('Cabbage', 'गोभी'), rate: 32, kg: 56, amount: null },
  { veg: T('Green peas', 'हरी मटर'), rate: null, kg: 125, amount: 3125 },
];

/** Mathematical statements (p. 135): left and right sides. */
export const STATEMENTS: ReadonlyArray<{ text: string; left: number; right: number }> = [
  { text: '8 × 9 = 70 + 2', left: 8 * 9, right: 70 + 2 },
  { text: '20 − 6 = 7 × 3', left: 20 - 6, right: 7 * 3 },
  { text: '48 ÷ 3 = 4 × 4', left: 48 / 3, right: 4 * 4 },
  { text: '89 − 9 = 90 + 0', left: 89 - 9, right: 90 + 0 },
  { text: '25 + 10 = 45 − 10', left: 25 + 10, right: 45 - 10 },
];

// ---------------------------------------------------------------------------------------------------
// Worked answers.

/** Bags needed for `count` things, `per` to a bag: a part-full bag still counts. */
export const bagsFor = (count: number, per: number): number => Math.ceil(count / per);
/** The rows of a division by taking away, and the quotient and remainder. */
export const work = (dividend: number, divisor: number, parts: readonly number[]) => takeAway(dividend, divisor, parts);
/** Munshi Lal's table with every blank filled. */
export const mandiFilled = MANDI.map(r => {
  const rate = r.rate ?? (r.amount ?? 0) / (r.kg ?? 1);
  const kg = r.kg ?? (r.amount ?? 0) / rate;
  return { veg: r.veg, rate, kg, amount: r.amount ?? rate * kg };
});
export const mandiTotal = mandiFilled.reduce((s, r) => s + r.amount, 0);
/** How many bookshelves the stock makes: the smallest number of sets any one part allows. */
export const shelvesEach = SHELF.map(s => Math.floor(s.stock / s.need));
export const shelves = Math.min(...shelvesEach);
/** Ways to pay `total` with two kinds of notes: [count of the first, count of the second]. */
export function noteWays(total: number, [a, b]: readonly number[]): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const big = a ?? 1;
  const small = b ?? 1;
  for (let k = 0; k * big <= total; k++) if ((total - k * big) % small === 0) out.push([k, (total - k * big) / small]);
  return out;
}

// ---------------------------------------------------------------------------------------------------
// Pictures.

/** One line of working, centred. */
const line = (d: Draw, y: number, text: string | Bi, at: number, role: 'ink' | 'primary' | 'accent' = 'ink', size = 15): void => {
  d.text([160, y], text, { size, role, at, dur: 0.3 });
};

/** A bag of coconuts with a count written on it. */
function bag(d: Draw, x: number, y: number, label: string, o: { at: number; full?: boolean; hot?: boolean; k?: number }): void {
  const k = o.k ?? 1;
  d.path(
    [
      [x - 16 * k, y - 22],
      [x - 20 * k, y + 16],
      [x + 20 * k, y + 16],
      [x + 16 * k, y - 22],
    ],
    { role: o.hot ? 'accent' : 'ink', stroke: o.hot ? 3 : 2, fill: 'tint', fillOpacity: o.full === false ? 0.2 : 0.6, at: o.at, dur: 0.3 },
  );
  d.line([x - 18 * k, y - 22], [x + 18 * k, y - 22], { role: 'ink', stroke: 2.5, at: o.at, dur: 0.2 });
  if (label !== '') d.text([x, y + 4], label, { size: 12, at: o.at + 0.1, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const T35 = ARRAY.rows * ARRAY.cols;
const T32 = ARRAY2.rows * ARRAY2.cols;

const arrayLesson: Lesson = {
  id: 'c5-maths-ch9-array',
  section: 'facts',
  title: T('One array, three facts', 'एक आव्यूह, तीन तथ्य'),
  steps: [
    step(
      'array',
      T(`Look at the coconuts: ${ARRAY.rows} rows of ${ARRAY.cols}. So ${ARRAY.rows} × ${ARRAY.cols} = ${T35}.`, `नारियल देखो: ${ARRAY.cols}-${ARRAY.cols} की ${ARRAY.rows} पंक्तियाँ। अतः ${ARRAY.rows} × ${ARRAY.cols} = ${T35}।`),
      d => {
        coconutArray(d, [170, 114], ARRAY.rows, ARRAY.cols, 26, { at: 0.2 });
        brace(d, 170 - 3 * 26 - 10, 170 + 3 * 26 + 10, 44, String(ARRAY.cols), { up: true, at: 1.2, size: 15 });
        sideBrace(d, 170 - 3 * 26 - 18, 60, 168, String(ARRAY.rows), { at: 1.4, size: 15 });
        line(d, 206, `${ARRAY.rows} × ${ARRAY.cols} = ${T35}`, 1.8, 'accent', 18);
      },
      ['coconut', 'multiplication'],
    ),
    step(
      'by7',
      T(`Put each column in a group. ${T35} split into ${ARRAY.cols} groups has ${ARRAY.rows} in each group.`, `हर स्तंभ एक समूह है। ${T35} को ${ARRAY.cols} समूहों में बाँटने पर हर समूह में ${ARRAY.rows}।`),
      d => {
        coconutArray(d, [160, 96], ARRAY.rows, ARRAY.cols, 26, { at: 0.2, every: 0 });
        for (let k = 0; k < ARRAY.cols; k++) {
          const x = 160 + (k - 3) * 26;
          d.rect([x - 11, 36], [x + 11, 156], { role: 'primary', stroke: 2, r: 6, at: 0.8 + k * 0.2, dur: 0.3 });
        }
        line(d, 192, `${T35} ÷ ${ARRAY.cols} = ${T35 / ARRAY.cols}`, 2.4, 'accent', 18);
      },
      ['divide', 'equal'],
    ),
    step(
      'by5',
      T(`Now put each row in a group. ${T35} split into ${ARRAY.rows} groups has ${ARRAY.cols} in each group.`, `अब हर पंक्ति एक समूह है। ${T35} को ${ARRAY.rows} समूहों में बाँटने पर हर समूह में ${ARRAY.cols}।`),
      d => {
        coconutArray(d, [160, 96], ARRAY.rows, ARRAY.cols, 26, { at: 0.2, every: 0 });
        for (let r = 0; r < ARRAY.rows; r++) {
          const y = 96 + (r - 2) * 26;
          d.rect([160 - 92, y - 11], [160 + 92, y + 11], { role: 'primary', stroke: 2, at: 0.8 + r * 0.2, dur: 0.3 });
        }
        line(d, 192, `${T35} ÷ ${ARRAY.rows} = ${T35 / ARRAY.rows}`, 2.2, 'accent', 18);
      },
      ['divide', 'equal'],
    ),
    step(
      'names',
      T('In a division, the number we split is the dividend (N). We split it by the divisor (D). The answer is the quotient (Q).', 'विभाजन में जिस संख्या को बाँटते हैं वह भाज्य (N) है। जिससे बाँटते हैं वह भाजक (D) है। उत्तर भागफल (Q) है।'),
      d => {
        tag(d, 40, 40, 64, 40, String(T35), { at: 0.2, size: 20 });
        d.text([124, 68], '÷', { size: 22, at: 0.4 });
        tag(d, 144, 40, 40, 40, String(ARRAY.cols), { at: 0.5, size: 20 });
        d.text([204, 68], '=', { size: 22, at: 0.7 });
        tag(d, 224, 40, 40, 40, String(T35 / ARRAY.cols), { at: 0.8, size: 20, hot: true });
        d.text([72, 102], T('dividend (N)', 'भाज्य (N)'), { size: 13, role: 'primary', at: 1.2 });
        d.text([164, 102], T('divisor (D)', 'भाजक (D)'), { size: 13, role: 'primary', at: 1.4 });
        d.text([244, 102], T('quotient (Q)', 'भागफल (Q)'), { size: 13, role: 'accent', at: 1.6 });
        line(d, 150, T('N = D × Q', 'भाज्य = भाजक × भागफल'), 2.2, 'ink', 17);
        line(d, 180, `${T35} = ${ARRAY.cols} × ${T35 / ARRAY.cols}`, 2.6, 'accent', 18);
      },
      ['dividend', 'divisor', 'quotient'],
    ),
    step(
      'try',
      T(`This array has ${ARRAY2.rows} rows of ${ARRAY2.cols}. Write its multiplication fact and its two division facts.`, `इस आव्यूह में ${ARRAY2.cols}-${ARRAY2.cols} की ${ARRAY2.rows} पंक्तियाँ हैं। इसका गुणन तथ्य और दो विभाजन तथ्य लिखो।`),
      d => {
        coconutArray(d, [160, 76], ARRAY2.rows, ARRAY2.cols, 24, { at: 0.2 });
        line(d, 150, `${ARRAY2.rows} × ${ARRAY2.cols} = ${T32}`, 1.4, 'accent', 17);
        line(d, 176, `${T32} ÷ ${ARRAY2.cols} = ${ARRAY2.rows}`, 1.8, 'ink', 16);
        line(d, 200, `${T32} ÷ ${ARRAY2.rows} = ${ARRAY2.cols}`, 2.2, 'ink', 16);
      },
      ['fact', 'division'],
      askN(T(`${T32} coconuts are split into ${ARRAY2.rows} equal groups. How many are in each group?`, `${T32} नारियल ${ARRAY2.rows} बराबर समूहों में बाँटे। हर समूह में कितने?`), ARRAY2.cols, [ARRAY2.rows, T32 - ARRAY2.rows], 1, T(`${ARRAY2.rows} × ${ARRAY2.cols} = ${T32}, so ${T32} ÷ ${ARRAY2.rows} = ${ARRAY2.cols}.`, `${ARRAY2.rows} × ${ARRAY2.cols} = ${T32}, अतः ${T32} ÷ ${ARRAY2.rows} = ${ARRAY2.cols}।`)),
    ),
  ],
};

const zerosLesson: Lesson = {
  id: 'c5-maths-ch9-zeros',
  section: 'patterns',
  title: T('Patterns with 10 and 100', '10 और 100 के साथ प्रतिरूप'),
  steps: [
    step(
      'itself',
      T('440 is 44 tens, so 440 ÷ 44 = 10. 3,700 is 37 hundreds, so 3,700 ÷ 37 = 100.', '440 में 44 दहाई हैं, अतः 440 ÷ 44 = 10। 3,700 में 37 सैकड़े हैं, अतः 3,700 ÷ 37 = 100।'),
      d => {
        TENS_ROWS.forEach(([a, b], i) => {
          const y = 44 + i * 32;
          d.text([124, y], `${n(a)} ÷ ${n(b)} =`, { size: 17, anchor: 'end', at: 0.3 + i * 0.6 });
          d.text([134, y], n(a / b), { size: 18, role: 'accent', anchor: 'start', at: 0.6 + i * 0.6 });
          d.text([180, y], `(${n(b)} × ${n(a / b)} = ${n(a)})`, { size: 13, role: 'primary', anchor: 'start', at: 0.7 + i * 0.6 });
        });
      },
      ['divide', 'pattern'],
    ),
    step(
      'chart',
      T('Look at the chart. Add a 0 to the dividend, and the quotient also gets a 0. Its digits move one place to the left.', 'तालिका देखो। भाज्य में एक 0 जोड़ो तो भागफल में भी 0 जुड़ता है। उसके अंक एक स्थान बाईं ओर खिसकते हैं।'),
      d => {
        const cols = [T('Problem', 'समस्या'), T('H', 'सैकड़ा'), T('T', 'दहाई'), T('O', 'इकाई')];
        const rows = PV_ROWS.map(([a, b]) => {
          const q = String(a / b).padStart(3, ' ');
          return [S(`${n(a)} ÷ ${b}`), S(q[0]?.trim() ?? ''), S(q[1]?.trim() ?? ''), S(q[2] ?? '')];
        });
        table(d, { x: 30, y: 34, cols: [120, 56, 56, 56], rowH: 36, rows: [cols, ...rows], at: 0.2, every: 0.8, size: 17 });
        d.text([160, 200], T('The quotient: 4, 40, 400', 'भागफल: 4, 40, 400'), { size: 15, role: 'accent', at: 3 });
      },
      ['place value', 'hundreds', 'tens'],
      askN(T('What is 3,700 ÷ 37?', '3,700 ÷ 37 कितना है?'), 3700 / 37, [10, 1000], 0, T('37 × 100 = 3,700.', '37 × 100 = 3,700।')),
    ),
  ],
};

const storiesLesson: Lesson = {
  id: 'c5-maths-ch9-stories',
  section: 'patterns',
  title: T('Sharing equally in stories', 'कहानियों में बराबर बाँटना'),
  steps: [
    step(
      'sabina',
      T(`Sabina cycles ${SABINA.km} km in ${SABINA.days} days, the same each day. ${SABINA.km} ÷ ${SABINA.days} = ${SABINA.km / SABINA.days} km a day.`, `सबीना ${SABINA.days} दिनों में ${SABINA.km} किमी साइकिल चलाती है। ${SABINA.km} ÷ ${SABINA.days} = ${SABINA.km / SABINA.days} किमी प्रतिदिन।`),
      d => {
        d.line([30, 120], [290, 120], { role: 'ink', stroke: 2, at: 0.2 });
        for (let k = 0; k <= SABINA.days; k++) {
          const x = 30 + (k * 260) / SABINA.days;
          d.line([x, 114], [x, 126], { role: 'grid', stroke: 1.5, at: 0.3 + k * 0.05 });
        }
        d.text([30, 146], '0', { size: 13, at: 0.4 });
        d.text([290, 146], `${SABINA.km} km`, { size: 13, at: 0.4, anchor: 'end' });
        d.text([43, 102], `${SABINA.km / SABINA.days} km`, { size: 12, role: 'accent', at: 1.4 });
        d.line([30, 110], [43, 110], { role: 'accent', stroke: 3, at: 1.2 });
        brace(d, 30, 290, 164, T(`${SABINA.days} days`, `${SABINA.days} दिन`), { at: 1.6 });
        line(d, 214, `${SABINA.km} ÷ ${SABINA.days} = ${SABINA.km / SABINA.days}`, 2, 'accent', 18);
      },
      ['divide', 'equal'],
    ),
    step(
      'seema',
      T(`Seema buys coconuts worth ₹${n(SEEMA.rupees)}. She needs ${n(SEEMA.rupees)} ÷ ${SEEMA.note} = ${SEEMA.rupees / SEEMA.note} notes of ₹${SEEMA.note}.`, `सीमा ₹${n(SEEMA.rupees)} के नारियल लेती है। उसे ₹${SEEMA.note} के ${n(SEEMA.rupees)} ÷ ${SEEMA.note} = ${SEEMA.rupees / SEEMA.note} नोट चाहिए।`),
      d => {
        for (let k = 0; k < 10; k++) rupeeNote(d, 30 + (k % 5) * 54, 40 + Math.floor(k / 5) * 34, SEEMA.note, { at: 0.2 + k * 0.1, w: 48 });
        d.text([160, 128], T(`10 notes = ₹1,000`, `10 नोट = ₹1,000`), { size: 14, role: 'primary', at: 1.4 });
        line(d, 168, `${n(SEEMA.rupees - (SEEMA.rupees % 1000))} ÷ ${SEEMA.note} = ${(SEEMA.rupees - (SEEMA.rupees % 1000)) / SEEMA.note};  ${SEEMA.rupees % 1000} ÷ ${SEEMA.note} = ${(SEEMA.rupees % 1000) / SEEMA.note}`, 1.8, 'ink', 14);
        line(d, 200, `${n(SEEMA.rupees)} ÷ ${SEEMA.note} = ${SEEMA.rupees / SEEMA.note}`, 2.2, 'accent', 18);
      },
      ['divide', 'amount'],
    ),
    step(
      'gift',
      T(`A shop owner shares ₹${n(GIFT.rupees)} among ${GIFT.few} workers: ₹${n(GIFT.rupees / GIFT.few)} each. Among ${GIFT.many}, each gets less: ₹${n(GIFT.rupees / GIFT.many)}.`, `दुकान का स्वामी ₹${n(GIFT.rupees)} को ${GIFT.few} कर्मचारियों में बाँटता है: हर एक को ₹${n(GIFT.rupees / GIFT.few)}। ${GIFT.many} में बाँटे तो कम: ₹${n(GIFT.rupees / GIFT.many)}।`),
      d => {
        for (let k = 0; k < GIFT.few; k++) person(d, { at: [44 + k * 58, 108], height: 62, look: k % 2 ? 'woman' : 'adult', start: 0.2 });
        line(d, 130, `${n(GIFT.rupees)} ÷ ${GIFT.few} = ${n(GIFT.rupees / GIFT.few)}`, 0.8, 'accent', 17);
        line(d, 162, `${n(GIFT.rupees)} ÷ ${GIFT.many} = ${n(GIFT.rupees / GIFT.many)}`, 1.4, 'primary', 17);
        line(d, 196, T(`To give ₹${n(GIFT.rupees / GIFT.few)} to ${GIFT.many}: ${GIFT.many} × ${n(GIFT.rupees / GIFT.few)} = ₹${n((GIFT.rupees / GIFT.few) * GIFT.many)}`, `${GIFT.many} को ₹${n(GIFT.rupees / GIFT.few)}: ${GIFT.many} × ${n(GIFT.rupees / GIFT.few)} = ₹${n((GIFT.rupees / GIFT.few) * GIFT.many)}`), 2, 'ink', 13);
      },
      ['divide', 'amount', 'equal'],
      askN(T(`₹${n(GIFT.rupees)} shared among ${GIFT.many} workers. How much does each get?`, `₹${n(GIFT.rupees)} को ${GIFT.many} कर्मचारियों में बाँटा। हर एक को कितना?`), GIFT.rupees / GIFT.many, [GIFT.rupees / GIFT.few, GIFT.rupees / 100], 2, T('More people share the same money, so each gets less.', 'उतनी ही राशि अधिक लोगों में बँटे तो हर एक को कम मिलता है।')),
    ),
  ],
};

const mentalLesson: Lesson = {
  id: 'c5-maths-ch9-mental',
  section: 'mental',
  title: T('Divide in your head', 'मन में भाग दो'),
  steps: [
    step(
      'split',
      T(`Split ${n(SPLIT.n)} into easy parts: ${n(SPLIT.big)} + ${SPLIT.n - SPLIT.big}. Divide each part by ${SPLIT.d}, then add.`, `${n(SPLIT.n)} को आसान भागों में बाँटो: ${n(SPLIT.big)} + ${SPLIT.n - SPLIT.big}। हर भाग को ${SPLIT.d} से भाग दो, फिर जोड़ो।`),
      d => {
        tag(d, 120, 30, 80, 34, n(SPLIT.n), { at: 0.2, size: 18 });
        d.line([140, 64], [90, 96], { role: 'ink', stroke: 2, at: 0.5 });
        d.line([180, 64], [230, 96], { role: 'ink', stroke: 2, at: 0.5 });
        tag(d, 50, 96, 80, 32, n(SPLIT.big), { at: 0.7, size: 17 });
        tag(d, 196, 96, 68, 32, String(SPLIT.n - SPLIT.big), { at: 0.7, size: 17 });
        d.text([90, 150], `÷ ${SPLIT.d} = ${SPLIT.big / SPLIT.d}`, { size: 16, role: 'primary', at: 1.2 });
        d.text([230, 150], `÷ ${SPLIT.d} = ${(SPLIT.n - SPLIT.big) / SPLIT.d}`, { size: 16, role: 'primary', at: 1.5 });
        line(d, 196, `${n(SPLIT.n)} ÷ ${SPLIT.d} = ${SPLIT.big / SPLIT.d} + ${(SPLIT.n - SPLIT.big) / SPLIT.d} = ${SPLIT.n / SPLIT.d}`, 2, 'accent', 17);
      },
      ['divide', 'separated'],
    ),
    step(
      'take',
      T(`${n(SHORT.n)} is ${n(SHORT.round)} − ${SHORT.round - SHORT.n}. Divide both by ${SHORT.d}, then take away.`, `${n(SHORT.n)} = ${n(SHORT.round)} − ${SHORT.round - SHORT.n}। दोनों को ${SHORT.d} से भाग दो, फिर घटाओ।`),
      d => {
        line(d, 50, `${n(SHORT.n)} = ${n(SHORT.round)} − ${SHORT.round - SHORT.n}`, 0.2, 'ink', 18);
        line(d, 92, `${n(SHORT.round)} ÷ ${SHORT.d} = ${SHORT.round / SHORT.d}`, 0.8, 'primary', 17);
        line(d, 124, `${SHORT.round - SHORT.n} ÷ ${SHORT.d} = ${(SHORT.round - SHORT.n) / SHORT.d}`, 1.3, 'primary', 17);
        line(d, 176, `${n(SHORT.n)} ÷ ${SHORT.d} = ${SHORT.round / SHORT.d} − ${(SHORT.round - SHORT.n) / SHORT.d} = ${SHORT.n / SHORT.d}`, 1.9, 'accent', 18);
      },
      ['divide'],
    ),
    step(
      'halve',
      T(`Dividing by 4 is the same as halving two times: ${HALVE.n} → ${HALVE.n / 2} → ${HALVE.n / 4}.`, `4 से भाग देना दो बार आधा करने जैसा है: ${HALVE.n} → ${HALVE.n / 2} → ${HALVE.n / 4}।`),
      d => {
        tag(d, 30, 70, 70, 40, String(HALVE.n), { at: 0.2, size: 20 });
        tag(d, 130, 70, 60, 40, String(HALVE.n / 2), { at: 1, size: 20 });
        tag(d, 220, 70, 60, 40, String(HALVE.n / 4), { at: 1.8, size: 20, hot: true });
        [0, 1].forEach(k => {
          const x0 = k ? 190 : 100;
          d.line([x0 + 4, 90], [x0 + 26, 90], { role: 'primary', stroke: 2.5, at: 0.6 + k * 0.8 });
          d.path([[x0 + 20, 84], [x0 + 26, 90], [x0 + 20, 96]], { role: 'primary', stroke: 2.5, at: 0.7 + k * 0.8 });
          d.text([x0 + 15, 132], T('half', 'आधा'), { size: 13, role: 'primary', at: 0.7 + k * 0.8 });
        });
        line(d, 190, `${HALVE.n} ÷ ${HALVE.d} = ${HALVE.n / HALVE.d}`, 2.2, 'accent', 18);
      },
      ['half', 'divide'],
      askN(T('Halve twice: what is 144 ÷ 4?', 'दो बार आधा करो: 144 ÷ 4 कितना है?'), 144 / 4, [72, 18], 1, T('Half of 144 is 72. Half of 72 is 36.', '144 का आधा 72, और 72 का आधा 36।')),
    ),
  ],
};

const soldQ = SOLD.coconuts / SOLD.customers;
const left = HARVEST - SOLD.coconuts;
const bagWork = work(left, BAG, BAG_PARTS);

const partialLesson: Lesson = {
  id: 'c5-maths-ch9-partial',
  section: 'susie',
  title: T('Susie and Sunitha divide', 'सूसी और सुनिथा का भाग'),
  steps: [
    step(
      'susie',
      T(`${SOLD.coconuts} coconuts go to ${SOLD.customers} customers equally. Susie takes away ${SOLD.customers} × 20 again and again.`, `${SOLD.coconuts} नारियल ${SOLD.customers} ग्राहकों में बराबर बाँटने हैं। सूसी बार-बार ${SOLD.customers} × 20 घटाती है।`),
      d => {
        takeAwayWork(d, 170, 30, SOLD.coconuts, SOLD.customers, SUSIE_PARTS, { at: 0.2, every: 0.8, rh: 22 });
      },
      ['divide', 'customer', 'coconut'],
    ),
    step(
      'sunitha',
      T(`Sunitha guesses first: less than 100 each. She takes ${SOLD.customers} × 90 at once. Two steps give the same answer, ${soldQ}.`, `सुनिथा पहले अनुमान लगाती है: हर एक को 100 से कम। वह एक बार में ${SOLD.customers} × 90 घटाती है। दो चरणों में वही उत्तर, ${soldQ}।`),
      d => {
        takeAwayWork(d, 170, 50, SOLD.coconuts, SOLD.customers, SUNITHA_PARTS, { at: 0.2, every: 1, rh: 30, size: 16 });
        d.text([160, 196], T(`Each customer gets ${soldQ} coconuts.`, `हर ग्राहक को ${soldQ} नारियल।`), { size: 14, role: 'primary', at: 2.8 });
      },
      ['divide', 'estimate'],
    ),
    step(
      'bags',
      T(`A bag holds ${BAG}. ${bagsFor(soldQ, BAG) - 1} bags hold ${(bagsFor(soldQ, BAG) - 1) * BAG}. The last ${soldQ - (bagsFor(soldQ, BAG) - 1) * BAG} need one more bag: ${bagsFor(soldQ, BAG)} bags each.`, `एक थैले में ${BAG} आते हैं। ${bagsFor(soldQ, BAG) - 1} थैलों में ${(bagsFor(soldQ, BAG) - 1) * BAG}। बचे ${soldQ - (bagsFor(soldQ, BAG) - 1) * BAG} के लिए एक और: कुल ${bagsFor(soldQ, BAG)} थैले।`),
      d => {
        const k = bagsFor(soldQ, BAG);
        for (let i = 0; i < k; i++) {
          const full = i < k - 1;
          bag(d, 60 + i * 66, 90, String(full ? BAG : soldQ - (k - 1) * BAG), { at: 0.3 + i * 0.5, full, hot: !full });
        }
        line(d, 150, `${(k - 1)} × ${BAG} = ${(k - 1) * BAG}`, 2.4, 'ink', 16);
        line(d, 178, `${soldQ} − ${(k - 1) * BAG} = ${soldQ - (k - 1) * BAG}`, 2.8, 'ink', 16);
        line(d, 210, T(`Bags: ${k}`, `थैले: ${k}`), 3.2, 'accent', 17);
      },
      ['coconut', 'how many'],
      askN(T(`How many bags of ${BAG} are needed for ${soldQ} coconuts?`, `${soldQ} नारियलों के लिए ${BAG} वाले कितने थैले चाहिए?`), bagsFor(soldQ, BAG), [Math.floor(soldQ / BAG), bagsFor(soldQ, BAG) + 1], 0, T('3 full bags, and 1 more bag for the last 22.', '3 भरे थैले, और बचे 22 के लिए 1 थैला और।')),
    ),
  ],
};

const remainderLesson: Lesson = {
  id: 'c5-maths-ch9-remainder',
  section: 'susie',
  title: T('What is left over: the remainder', 'जो बचता है: शेषफल'),
  steps: [
    step(
      'left',
      T(`${n(HARVEST)} − ${SOLD.coconuts} = ${left} coconuts are left to dry. Bags of ${BAG}: ${left} ÷ ${BAG}.`, `${n(HARVEST)} − ${SOLD.coconuts} = ${left} नारियल सुखाने के लिए बचे। ${BAG} वाले थैले: ${left} ÷ ${BAG}।`),
      d => {
        takeAwayWork(d, 170, 40, left, BAG, BAG_PARTS, { at: 0.2, every: 1, rh: 30, size: 16 });
      },
      ['remainder', 'divide'],
    ),
    step(
      'bags',
      T(`${bagWork.q} full bags, and ${bagWork.r} coconuts are left over. The ${bagWork.r} need one more bag: ${bagsFor(left, BAG)} bags in all.`, `${bagWork.q} भरे थैले, और ${bagWork.r} नारियल बचे। इन ${bagWork.r} के लिए एक थैला और: कुल ${bagsFor(left, BAG)} थैले।`),
      d => {
        for (let i = 0; i < 7; i++) bag(d, 34 + i * 30, 70, '', { at: 0.2 + i * 0.08, k: 0.62 });
        d.text([140, 112], T(`… ${bagWork.q} bags of ${BAG}`, `… ${BAG} वाले ${bagWork.q} थैले`), { size: 14, at: 0.9 });
        bag(d, 268, 70, String(bagWork.r), { at: 1.4, full: false, hot: true });
        d.text([268, 112], T('remainder', 'शेषफल'), { size: 13, role: 'accent', at: 1.6 });
        line(d, 156, `${left} = ${BAG} × ${bagWork.q} + ${bagWork.r}`, 2, 'ink', 18);
        line(d, 196, T(`Bags needed: ${bagWork.q} + 1 = ${bagsFor(left, BAG)}`, `आवश्यक थैले: ${bagWork.q} + 1 = ${bagsFor(left, BAG)}`), 2.4, 'accent', 16);
      },
      ['remainder', 'how many'],
    ),
    step(
      'rule',
      T('Check every division: dividend = divisor × quotient + remainder. The remainder is always less than the divisor.', 'हर भाग की जाँच करो: भाज्य = भाजक × भागफल + शेषफल। शेषफल सदा भाजक से छोटा होता है।'),
      d => {
        line(d, 40, T('N = D × Q + R', 'भाज्य = भाजक × भागफल + शेषफल'), 0.2, 'primary', 16);
        REM_EXAMPLES.forEach((ex, i) => {
          const w = work(ex.n, ex.d, ex.parts);
          const y = 84 + i * 62;
          d.text([160, y], `${ex.n} ÷ ${ex.d}: Q = ${w.q}, R = ${w.r}`, { size: 15, at: 0.8 + i * 1.2 });
          d.text([160, y + 26], `${ex.n} = ${ex.d} × ${w.q} + ${w.r}`, { size: 17, role: 'accent', at: 1.3 + i * 1.2 });
        });
      },
      ['dividend', 'divisor', 'remainder'],
      ask(T('726 = 4 × 181 + ?', '726 = 4 × 181 + ?'), S(String(work(726, 4, [100, 80, 1]).r)), [S('0'), S('6')], 1, T('4 × 181 = 724, and 726 − 724 = 2.', '4 × 181 = 724, और 726 − 724 = 2।')),
    ),
  ],
};

const picnicTotal = PICNIC.reduce((s, x) => s + x, 0);
const busW = divmod(STUDENTS.n, STUDENTS.perBus);

const partyLesson: Lesson = {
  id: 'c5-maths-ch9-party',
  section: 'susie',
  title: T('Buses, picnics and notes', 'बसें, पिकनिक और नोट'),
  steps: [
    step(
      'bus',
      T(`${STUDENTS.n} students, ${STUDENTS.perBus} to a bus. ${busW.q} buses carry ${busW.q * STUDENTS.perBus}. The other ${busW.r} need one more bus: ${busW.q + 1} buses.`, `${STUDENTS.n} विद्यार्थी, एक बस में ${STUDENTS.perBus}। ${busW.q} बसों में ${busW.q * STUDENTS.perBus}। बचे ${busW.r} के लिए एक और बस: ${busW.q + 1} बसें।`),
      d => {
        for (let i = 0; i <= busW.q; i++) {
          const x = 24 + (i % 5) * 56;
          const y = 40 + Math.floor(i / 5) * 56;
          const last = i === busW.q;
          d.rect([x, y], [x + 46, y + 28], { role: last ? 'accent' : 'ink', stroke: last ? 3 : 2, fill: last ? 'glow' : 'tint', fillOpacity: 0.4, at: 0.2 + i * 0.15, dur: 0.3 });
          d.circle([x + 10, y + 30], 4, { role: 'ink', stroke: 1.5, at: 0.2 + i * 0.15 });
          d.circle([x + 36, y + 30], 4, { role: 'ink', stroke: 1.5, at: 0.2 + i * 0.15 });
          d.text([x + 23, y + 19], String(last ? busW.r : STUDENTS.perBus), { size: 12, at: 0.3 + i * 0.15 });
        }
        line(d, 172, `${STUDENTS.n} = ${STUDENTS.perBus} × ${busW.q} + ${busW.r}`, 2, 'ink', 17);
        line(d, 204, T(`Buses: ${busW.q + 1}`, `बसें: ${busW.q + 1}`), 2.4, 'accent', 17);
      },
      ['remainder', 'how many'],
      askN(T(`How many buses of ${STUDENTS.perBus} are needed for ${STUDENTS.n} students?`, `${STUDENTS.n} विद्यार्थियों के लिए ${STUDENTS.perBus} वाली कितनी बसें?`), busW.q + 1, [busW.q, busW.r], 1, T(`${busW.q} buses leave ${busW.r} students behind. They need one more bus.`, `${busW.q} बसों के बाद ${busW.r} विद्यार्थी बचते हैं। उन्हें एक बस और चाहिए।`)),
    ),
    step(
      'picnic',
      T(`Three friends spend ₹${PICNIC.join(', ₹')}. Total ₹${picnicTotal}. Each pays ${picnicTotal} ÷ 3 = ₹${picnicTotal / 3}.`, `तीन मित्र ₹${PICNIC.join(', ₹')} खर्च करते हैं। कुल ₹${picnicTotal}। हर एक देगा ${picnicTotal} ÷ 3 = ₹${picnicTotal / 3}।`),
      d => {
        const items = [T('snacks, sweets', 'अल्पाहार, मिठाई'), T('juice, fruits', 'जूस, फल'), T('pulav, paratha', 'पुलाव, पराठा')];
        PICNIC.forEach((v, i) => {
          tag(d, 10 + i * 102, 40, 96, 50, '', { at: 0.2 + i * 0.3 });
          d.text([58 + i * 102, 60], items[i] ?? '', { size: 12, at: 0.3 + i * 0.3 });
          d.text([58 + i * 102, 82], `₹${v}`, { size: 16, role: 'primary', at: 0.4 + i * 0.3 });
        });
        line(d, 128, `${PICNIC.join(' + ')} = ${picnicTotal}`, 1.4, 'ink', 17);
        line(d, 166, `${picnicTotal} ÷ 3 = ${picnicTotal / 3}`, 2, 'accent', 18);
        for (let k = 0; k < 3; k++) person(d, { at: [250 + (k - 1) * 22, 230], height: 40, look: k === 1 ? 'girl' : 'boy', start: 2.2 });
      },
      ['equal', 'amount'],
    ),
    step(
      'sofia',
      T(`Sofia pays ₹${SOFIA.total} with ₹50 and ₹20 notes. There are ${noteWays(SOFIA.total, SOFIA.notes).length} ways. Here are three.`, `सोफ़िया ₹50 और ₹20 के नोटों से ₹${SOFIA.total} देती है। इसके ${noteWays(SOFIA.total, SOFIA.notes).length} तरीके हैं। तीन यहाँ हैं।`),
      d => {
        const ways = noteWays(SOFIA.total, SOFIA.notes);
        [ways[1], ways[3], ways[5]].forEach((w, i) => {
          if (!w) return;
          const y = 50 + i * 52;
          rupeeNote(d, 24, y - 14, 50, { at: 0.3 + i * 0.8, w: 50 });
          d.text([96, y + 4], `× ${w[0]}`, { size: 16, at: 0.4 + i * 0.8 });
          rupeeNote(d, 132, y - 14, 20, { at: 0.5 + i * 0.8, w: 50 });
          d.text([204, y + 4], `× ${w[1]}`, { size: 16, at: 0.6 + i * 0.8 });
          d.text([280, y + 4], `₹${w[0] * 50 + w[1] * 20}`, { size: 14, role: 'accent', at: 0.7 + i * 0.8 });
        });
      },
      ['amount'],
    ),
  ],
};

const oilW = work(OIL.coconuts, OIL.perLitre, OIL.parts);
const huskW = work(HUSK.rupees, HUSK.perKg, HUSK.parts);
const tenderW = work(TENDER.rupees, TENDER.sell, TENDER.parts);

const oilLesson: Lesson = {
  id: 'c5-maths-ch9-oil',
  section: 'oil',
  title: T('Coconut oil, husk and tender coconuts', 'नारियल तेल, रेशे और कच्चे नारियल'),
  steps: [
    step(
      'oil',
      T(`${OIL.perLitre} coconuts give 1 litre of oil. ${n(OIL.coconuts)} coconuts give ${n(OIL.coconuts)} ÷ ${OIL.perLitre} = ${oilW.q} litres.`, `${OIL.perLitre} नारियल से 1 लीटर तेल निकलता है। ${n(OIL.coconuts)} नारियल से ${n(OIL.coconuts)} ÷ ${OIL.perLitre} = ${oilW.q} लीटर।`),
      d => {
        takeAwayWork(d, 180, 40, OIL.coconuts, OIL.perLitre, OIL.parts, { at: 0.2, every: 0.9, rh: 28, size: 15, qLabel: T('Litres', 'लीटर') });
      },
      ['coconut', 'divide'],
    ),
    step(
      'earn',
      T(`They sell 1 litre for ₹${OIL.price}. They earn ${oilW.q} × ${OIL.price} = ₹${n(oilW.q * OIL.price)}.`, `वे 1 लीटर ₹${OIL.price} में बेचती हैं। कमाई ${oilW.q} × ${OIL.price} = ₹${n(oilW.q * OIL.price)}।`),
      d => {
        const parts = [100, 70, 5];
        parts.forEach((p, i) => {
          line(d, 44 + i * 32, `${oilW.q} × ${p} = ${n(oilW.q * p)}`, 0.3 + i * 0.7, 'ink', 17);
        });
        d.line([80, 136], [240, 136], { role: 'ink', stroke: 2, at: 2.4 });
        line(d, 164, `${oilW.q} × ${OIL.price} = ${n(oilW.q * OIL.price)}`, 2.6, 'accent', 18);
        d.text([160, 200], T(`${parts.join(' + ')} = ${OIL.price}`, `${parts.join(' + ')} = ${OIL.price}`), { size: 13, role: 'primary', at: 2.8 });
      },
      ['multiplication', 'amount'],
    ),
    step(
      'husk',
      T(`Husk sells at ₹${HUSK.perKg} a kg. ₹${n(HUSK.rupees)} came from husk in May. ${n(HUSK.rupees)} ÷ ${HUSK.perKg} = ${huskW.q} kg.`, `नारियल के रेशे ₹${HUSK.perKg} प्रति किग्रा बिकते हैं। मई में रेशों से ₹${n(HUSK.rupees)} मिले। ${n(HUSK.rupees)} ÷ ${HUSK.perKg} = ${huskW.q} किग्रा।`),
      d => {
        takeAwayWork(d, 180, 40, HUSK.rupees, HUSK.perKg, HUSK.parts, { at: 0.2, every: 0.9, rh: 28, size: 15, qLabel: T('kg', 'किग्रा') });
      },
      ['divide', 'measurement'],
    ),
    step(
      'tender',
      T(`Ibrahim sells tender coconuts at ₹${TENDER.sell} and earns ₹${n(TENDER.rupees)}: ${tenderW.q} coconuts. He paid ₹${TENDER.buy} each, so he gains ₹${n(TENDER.rupees - tenderW.q * TENDER.buy)}.`, `इब्राहिम ₹${TENDER.sell} में कच्चे नारियल बेचकर ₹${n(TENDER.rupees)} कमाता है: ${tenderW.q} नारियल। ₹${TENDER.buy} में खरीदे थे, अतः ₹${n(TENDER.rupees - tenderW.q * TENDER.buy)} अधिक।`),
      d => {
        line(d, 40, `${n(TENDER.rupees)} ÷ ${TENDER.sell} = ${TENDER.parts.join(' + ')} = ${tenderW.q}`, 0.2, 'ink', 15);
        line(d, 84, T(`Cost: ${tenderW.q} × ₹${TENDER.buy} = ₹${n(tenderW.q * TENDER.buy)}`, `लागत: ${tenderW.q} × ₹${TENDER.buy} = ₹${n(tenderW.q * TENDER.buy)}`), 1, 'ink', 15);
        line(d, 128, T(`Sale: ₹${n(TENDER.rupees)}`, `बिक्री: ₹${n(TENDER.rupees)}`), 1.6, 'ink', 15);
        line(d, 176, T(`Extra: ₹${n(TENDER.rupees)} − ₹${n(tenderW.q * TENDER.buy)} = ₹${n(TENDER.rupees - tenderW.q * TENDER.buy)}`, `अतिरिक्त: ₹${n(TENDER.rupees)} − ₹${n(tenderW.q * TENDER.buy)} = ₹${n(TENDER.rupees - tenderW.q * TENDER.buy)}`), 2.2, 'accent', 15);
        coconut(d, [40, 214], 10, { at: 2.6 });
        coconut(d, [280, 214], 10, { at: 2.6 });
      },
      ['coconut', 'extra', 'amount'],
      askN(T(`How many tender coconuts did Ibrahim sell for ₹${n(TENDER.rupees)}?`, `इब्राहिम ने ₹${n(TENDER.rupees)} में कितने कच्चे नारियल बेचे?`), tenderW.q, [250, 245], 2, T(`35 × 254 = 8,890.`, `35 × 254 = 8,890।`)),
    ),
  ],
};

/** Shares `value` into `k` plates using tokens: returns how many hundreds, tens and ones each plate gets. */
export function shareByPlace(value: number, k: number): { each: number; left: number } {
  return { each: Math.floor(value / k), left: value % k };
}

const placeLesson: Lesson = {
  id: 'c5-maths-ch9-place-value',
  section: 'place-value',
  title: T('Divide using place value', 'स्थानीय मान से भाग'),
  steps: [
    step(
      'tens',
      T('62 sweets for 5 children. First share the 6 tens: 1 ten each, 1 ten left over.', '5 बच्चों के लिए 62 लड्डू। पहले 6 दहाई बाँटो: हर एक को 1 दहाई, 1 दहाई बची।'),
      d => {
        for (let k = 0; k < 5; k++) {
          plate(d, 22 + k * 56, 150, 46, undefined, { at: 0.2 });
          pvToken(d, 40 + k * 56, 118, 10, { at: 0.6 + k * 0.2 });
        }
        d.text([160, 34], T('62 = 6 tens + 2 ones', '62 = 6 दहाई + 2 इकाई'), { size: 14, at: 0.2 });
        pvToken(d, 120, 52, 10, { at: 1.6, hot: true });
        d.text([136, 70], T('1 ten left', '1 दहाई बची'), { size: 13, role: 'accent', at: 1.7, anchor: 'start' });
        pvToken(d, 232, 60, 1, { at: 0.3 });
        pvToken(d, 246, 60, 1, { at: 0.3 });
        d.text([239, 90], T('2 ones', '2 इकाई'), { size: 12, at: 0.4 });
        line(d, 204, T('6 tens ÷ 5 = 1 ten each, 1 ten left', '6 दहाई ÷ 5 = हर एक को 1 दहाई, 1 दहाई बची'), 1.8, 'ink', 13);
      },
      ['tens', 'divide'],
    ),
    step(
      'ones',
      T('Change the ten left into 10 ones. Now 10 + 2 = 12 ones: 2 each, 2 left over. Each child gets 12; the remainder is 2.', 'बची दहाई को 10 इकाई में बदलो। 10 + 2 = 12 इकाई: हर एक को 2, 2 बचीं। हर बच्चे को 12, शेषफल 2।'),
      d => {
        for (let k = 0; k < 5; k++) {
          plate(d, 22 + k * 56, 150, 46, undefined, { at: 0.2 });
          pvToken(d, 30 + k * 56, 118, 10, { at: 0.2 });
          pvToken(d, 46 + k * 56, 134, 1, { at: 1 + k * 0.2 });
          pvToken(d, 58 + k * 56, 134, 1, { at: 1 + k * 0.2 });
        }
        pvToken(d, 140, 50, 1, { at: 2.4, hot: true });
        pvToken(d, 156, 50, 1, { at: 2.4, hot: true });
        d.text([176, 60], T('2 left', '2 बचीं'), { size: 13, role: 'accent', anchor: 'start', at: 2.6 });
        line(d, 204, `62 = 5 × 12 + 2`, 2.8, 'accent', 18);
      },
      ['ones', 'remainder'],
    ),
    step(
      'zero',
      T('324 ÷ 3: 3 hundreds give 1 hundred each. 2 tens cannot go to 3, so each gets 0 tens. 24 ones give 8 each: 108.', '324 ÷ 3: 3 सैकड़े, हर एक को 1 सैकड़ा। 2 दहाई 3 में नहीं बँटतीं, अतः 0 दहाई। 24 इकाई, हर एक को 8: 108।'),
      d => {
        for (let k = 0; k < 3; k++) {
          const x = 30 + k * 96;
          plate(d, x, 150, 80, undefined, { at: 0.2 });
          pvToken(d, x + 4, 116, 100, { at: 0.5 + k * 0.2 });
          for (let j = 0; j < 8; j++) pvToken(d, x + 34 + (j % 4) * 11, 118 + Math.floor(j / 4) * 12, 1, { at: 1.8 + k * 0.2 });
        }
        d.text([160, 50], T('2 tens: 20 ones + 4 ones = 24 ones', '2 दहाई: 20 इकाई + 4 इकाई = 24 इकाई'), { size: 13, role: 'primary', at: 1.2 });
        line(d, 82, T('H 1, T 0, O 8', 'सैकड़ा 1, दहाई 0, इकाई 8'), 2.4, 'ink', 14);
        line(d, 204, `324 ÷ 3 = ${324 / 3}`, 2.8, 'accent', 18);
      },
      ['hundreds', 'place value'],
      ask(T('Why is there a 0 in 108?', '108 में 0 क्यों है?'), T('No tens for each part', 'हर भाग को दहाई नहीं मिली'), [T('324 has a 0', '324 में 0 है'), T('3 is odd', '3 विषम है')], 0, T('2 tens cannot be shared into 3, so each part gets 0 tens.', '2 दहाई 3 भागों में नहीं बँटतीं, इसलिए हर भाग को 0 दहाई।')),
    ),
    step(
      'regroup',
      T('136 ÷ 6: 1 hundred cannot go to 6. Change it into 10 tens: 13 tens. 13 tens give 2 tens each, and so on.', '136 ÷ 6: 1 सैकड़ा 6 में नहीं बँटता। उसे 10 दहाई में बदलो: 13 दहाई। हर एक को 2 दहाई, और आगे भी ऐसे ही।'),
      d => {
        const w = divmod(136, 6);
        line(d, 44, T('1 hundred → 10 tens; 10 + 3 = 13 tens', '1 सैकड़ा → 10 दहाई; 10 + 3 = 13 दहाई'), 0.2, 'ink', 14);
        line(d, 80, T('13 tens ÷ 6 = 2 tens each, 1 ten left', '13 दहाई ÷ 6 = 2 दहाई, 1 दहाई बची'), 0.8, 'ink', 14);
        line(d, 116, T('1 ten + 6 ones = 16 ones', '1 दहाई + 6 इकाई = 16 इकाई'), 1.4, 'ink', 14);
        line(d, 152, T('16 ones ÷ 6 = 2 ones each, 4 left', '16 इकाई ÷ 6 = 2 इकाई, 4 बचीं'), 2, 'ink', 14);
        line(d, 196, `136 = 6 × ${w.q} + ${w.r}`, 2.6, 'accent', 18);
      },
      ['regroup', 'remainder'],
    ),
  ],
};

/** The quotient's digits in the Th H T O columns, with a leading blank and the zeros kept. */
export const quotientCols = (q: number): string[] => String(q).padStart(4, ' ').split('');

const bigLesson: Lesson = {
  id: 'c5-maths-ch9-zeros-in-quotient',
  section: 'place-value',
  title: T('Big divisions and zeros in the quotient', 'बड़े भाग और भागफल में शून्य'),
  steps: [
    step(
      'thousands',
      T('7,032 ÷ 6: take away thousands first, then hundreds, tens and ones. The parts add up to the quotient.', '7,032 ÷ 6: पहले हजार घटाओ, फिर सैकड़े, दहाई और इकाई। भागों को जोड़कर भागफल मिलता है।'),
      d => {
        takeAwayWork(d, 180, 40, 7032, 6, [1000, 100, 70, 2], { at: 0.2, every: 0.8, rh: 26, size: 15 });
      },
      ['thousand', 'divide'],
    ),
    step(
      'zero',
      T('3,005 ÷ 5: 30 hundreds give 6 hundreds each. There are no tens to share, so write 0 tens. 5 ones give 1: 601.', '3,005 ÷ 5: 30 सैकड़े, हर एक को 6 सैकड़े। बाँटने को दहाई नहीं, अतः 0 दहाई लिखो। 5 इकाई से 1: 601।'),
      d => {
        const q = 3005 / 5;
        const cols = [T('Th', 'हजार'), T('H', 'सैकड़ा'), T('T', 'दहाई'), T('O', 'इकाई')];
        const digits = quotientCols(q);
        table(d, { x: 60, y: 40, cols: [50, 50, 50, 50], rowH: 34, rows: [cols, digits.map(c => S(c.trim()))], at: 0.2, every: 0.8, size: 20 });
        d.rect([162, 76], [208, 106], { role: 'accent', stroke: 3, at: 1.6, dur: 0.3 });
        d.text([185, 128], T('0 tens', '0 दहाई'), { size: 13, role: 'accent', at: 1.8 });
        line(d, 166, `3,005 = 5 × ${q}`, 2.2, 'accent', 18);
        line(d, 200, T('Put 0 in the right place.', 'सही स्थान पर 0 लिखो।'), 2.6, 'primary', 14);
      },
      ['place value', 'divide'],
      ask(T('What is 3,005 ÷ 5?', '3,005 ÷ 5 कितना है?'), S('601'), [S('61'), S('610')], 2, T('5 × 601 = 3,005. Without the 0, 5 × 61 is only 305.', '5 × 601 = 3,005। 0 के बिना 5 × 61 केवल 305 है।')),
    ),
    step(
      'more',
      T('Two more: 2,874 ÷ 14 and 9,805 ÷ 32. Each quotient has a 0 in the tens. Check with N = D × Q + R.', 'दो और: 2,874 ÷ 14 और 9,805 ÷ 32। दोनों भागफलों में दहाई पर 0 है। भाज्य = भाजक × भागफल + शेषफल से जाँचो।'),
      d => {
        BIG_DIVS.slice(2).forEach(([a, b], i) => {
          const w = divmod(a, b);
          const y = 50 + i * 76;
          d.text([160, y], `${n(a)} ÷ ${b}: Q = ${w.q}, R = ${w.r}`, { size: 16, at: 0.3 + i * 1.2 });
          d.text([160, y + 30], `${n(a)} = ${b} × ${w.q} + ${w.r}`, { size: 17, role: 'accent', at: 0.8 + i * 1.2 });
        });
      },
      ['quotient', 'remainder'],
    ),
    step(
      'riddle',
      T(`I am a 3-digit number. Divide me by ${RIDDLE.div}: you get ${RIDDLE.q}. Multiply me by ${RIDDLE.mul}: you get ${RIDDLE.product}. I am ${RIDDLE.div * RIDDLE.q}.`, `मैं 3 अंकों की संख्या हूँ। मुझे ${RIDDLE.div} से भाग दो: ${RIDDLE.q}। मुझे ${RIDDLE.mul} से गुणा करो: ${RIDDLE.product}। मैं ${RIDDLE.div * RIDDLE.q} हूँ।`),
      d => {
        tag(d, 120, 30, 80, 44, '?', { at: 0.2, size: 24 });
        line(d, 110, `? ÷ ${RIDDLE.div} = ${RIDDLE.q}  →  ? = ${RIDDLE.div} × ${RIDDLE.q} = ${RIDDLE.div * RIDDLE.q}`, 0.8, 'ink', 15);
        line(d, 150, `${RIDDLE.div * RIDDLE.q} × ${RIDDLE.mul} = ${RIDDLE.div * RIDDLE.q * RIDDLE.mul}`, 1.6, 'primary', 17);
        tag(d, 120, 176, 80, 40, String(RIDDLE.div * RIDDLE.q), { at: 2.2, size: 22, hot: true });
      },
      ['multiplication', 'division'],
    ),
  ],
};

const theatre = divmod(THEATRE.people, THEATRE.seats);
const shows = bagsFor(THEATRE.people, THEATRE.seats);
const nainaEach = (NAINA.grams - NAINA.left) / NAINA.friends;
const meghaEach = (MEGHA.packets * MEGHA.each) / MEGHA.people / MEGHA.days;

const wordLesson: Lesson = {
  id: 'c5-maths-ch9-word',
  section: 'solve',
  title: T('Shows, ice cream, biscuits and a rally', 'खेल, आइसक्रीम, बिस्कुट और रैली'),
  steps: [
    step(
      'theatre',
      T(`${THEATRE.people} people, ${THEATRE.seats} seats a show. ${theatre.q} shows leave ${theatre.r} people, so ${shows} shows. At ${THEATRE.perDay} a day: ${bagsFor(shows, THEATRE.perDay)} days.`, `${THEATRE.people} लोग, एक बार में ${THEATRE.seats} सीटें। ${theatre.q} बार के बाद ${theatre.r} बचे, अतः ${shows} बार। दिन में ${THEATRE.perDay} बार: ${bagsFor(shows, THEATRE.perDay)} दिन।`),
      d => {
        line(d, 44, `${THEATRE.people} = ${THEATRE.seats} × ${theatre.q} + ${theatre.r}`, 0.2, 'ink', 17);
        line(d, 84, T(`Shows: ${theatre.q} + 1 = ${shows}`, `प्रस्तुतियाँ: ${theatre.q} + 1 = ${shows}`), 0.9, 'primary', 16);
        for (let k = 0; k < bagsFor(shows, THEATRE.perDay); k++) {
          const x = 24 + k * 47;
          d.rect([x, 116], [x + 40, 160], { role: 'ink', stroke: 1.5, at: 1.4 + k * 0.2 });
          d.text([x + 20, 132], T(`day ${k + 1}`, `दिन ${k + 1}`), { size: 12, at: 1.5 + k * 0.2 });
          const inDay = Math.min(THEATRE.perDay, shows - k * THEATRE.perDay);
          for (let s = 0; s < inDay; s++) d.circle([x + 12 + s * 16, 148], 5, { role: 'accent', fill: 'accent', fillOpacity: 0.6, at: 1.6 + k * 0.2 });
        }
        line(d, 196, T(`Days: ${bagsFor(shows, THEATRE.perDay)}`, `दिन: ${bagsFor(shows, THEATRE.perDay)}`), 2.8, 'accent', 17);
      },
      ['remainder', 'how many'],
    ),
    step(
      'naina',
      T(`Naina has ${NAINA.grams / 1000} kg = ${n(NAINA.grams)} g of ice cream. ${NAINA.left} g is left. ${n(NAINA.grams - NAINA.left)} g shared by ${NAINA.friends} friends: ${nainaEach} g each.`, `नैना के पास ${NAINA.grams / 1000} किग्रा = ${n(NAINA.grams)} ग्राम आइसक्रीम है। ${NAINA.left} ग्राम बची। ${n(NAINA.grams - NAINA.left)} ग्राम ${NAINA.friends} मित्रों में: हर एक को ${nainaEach} ग्राम।`),
      d => {
        line(d, 50, `${n(NAINA.grams)} − ${NAINA.left} = ${n(NAINA.grams - NAINA.left)}`, 0.2, 'ink', 18);
        line(d, 100, `${n(NAINA.grams - NAINA.left)} ÷ ${NAINA.friends} = ${nainaEach}`, 0.9, 'accent', 18);
        line(d, 140, `(${NAINA.friends} × 200 = ${n(NAINA.friends * 200)})`, 1.4, 'primary', 14);
        d.path([[30, 168], [36, 210], [84, 210], [90, 168]], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 1.6 });
        d.text([60, 194], `${NAINA.grams / 1000} kg`, { size: 13, at: 1.7 });
        for (let k = 0; k < 6; k++) d.path([[140 + k * 26, 186], [143 + k * 26, 206], [157 + k * 26, 206], [160 + k * 26, 186]], { role: 'primary', stroke: 1.5, at: 1.9 + k * 0.1 });
        d.text([150 + 6 * 26, 202], '…', { size: 16, at: 2.5, anchor: 'start' });
      },
      ['ice cream', 'divide'],
    ),
    step(
      'megha',
      T(`Megha packs ${MEGHA.packets} packets of ${MEGHA.each} biscuits: ${MEGHA.packets * MEGHA.each}. ${MEGHA.people} people share them over ${MEGHA.days} days: ${meghaEach} biscuits each a day.`, `मेघा ${MEGHA.each}-${MEGHA.each} बिस्कुट के ${MEGHA.packets} पैकेट रखती है: ${MEGHA.packets * MEGHA.each}। ${MEGHA.people} लोग ${MEGHA.days} दिन बाँटें: हर एक को प्रतिदिन ${meghaEach}।`),
      d => {
        line(d, 50, `${MEGHA.packets} × ${MEGHA.each} = ${MEGHA.packets * MEGHA.each}`, 0.2, 'ink', 18);
        line(d, 96, T(`${MEGHA.packets * MEGHA.each} ÷ ${MEGHA.people} = ${(MEGHA.packets * MEGHA.each) / MEGHA.people} for each person`, `${MEGHA.packets * MEGHA.each} ÷ ${MEGHA.people} = हर व्यक्ति को ${(MEGHA.packets * MEGHA.each) / MEGHA.people}`), 0.9, 'ink', 15);
        line(d, 142, T(`${(MEGHA.packets * MEGHA.each) / MEGHA.people} ÷ ${MEGHA.days} days = ${meghaEach} a day`, `${(MEGHA.packets * MEGHA.each) / MEGHA.people} ÷ ${MEGHA.days} दिन = प्रतिदिन ${meghaEach}`), 1.6, 'accent', 16);
        for (let k = 0; k < meghaEach; k++) d.circle([108 + k * 26, 192], 10, { role: 'ink', fill: 'tint', fillOpacity: 0.6, stroke: 1.5, at: 2.2 + k * 0.1 });
      },
      ['divide', 'equal'],
      askN(T(`${MEGHA.packets * MEGHA.each} biscuits, ${MEGHA.people} people, ${MEGHA.days} days. How many for one person each day?`, `${MEGHA.packets * MEGHA.each} बिस्कुट, ${MEGHA.people} लोग, ${MEGHA.days} दिन। एक व्यक्ति को प्रतिदिन कितने?`), meghaEach, [(MEGHA.packets * MEGHA.each) / MEGHA.people, (MEGHA.packets * MEGHA.each) / MEGHA.days], 0, T('120 ÷ 6 = 20 for each person. 20 ÷ 4 days = 5 a day.', '120 ÷ 6 = हर व्यक्ति को 20। 20 ÷ 4 दिन = प्रतिदिन 5।')),
    ),
    step(
      'rally',
      T(`A rally rides ${RALLY.km} km in ${RALLY.days} days: ${RALLY.km / RALLY.days} km a day. From Ratnagiri, ${RALLY.toGoa} km in ${RALLY.lastDays} days: ${RALLY.toGoa / RALLY.lastDays} km a day.`, `रैली ${RALLY.days} दिनों में ${RALLY.km} किमी: प्रतिदिन ${RALLY.km / RALLY.days} किमी। रत्नागिरी से गोवा ${RALLY.toGoa} किमी, ${RALLY.lastDays} दिन: प्रतिदिन ${RALLY.toGoa / RALLY.lastDays} किमी।`),
      d => {
        const A: Pt = [60, 40];
        const B: Pt = [90, 112];
        const C: Pt = [120, 190];
        d.path([A, B, C], { role: 'primary', stroke: 3, at: 0.2, dur: 0.8 });
        [A, B, C].forEach((p, i) => d.circle(p, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.3 + i * 0.3 }));
        d.text([52, 44], T('Mumbai', 'मुंबई'), { size: 13, anchor: 'end', at: 0.4 });
        d.text([82, 116], T('Ratnagiri', 'रत्नागिरी'), { size: 13, anchor: 'end', at: 0.7 });
        d.text([112, 196], T('Goa', 'गोवा'), { size: 13, anchor: 'end', at: 1 });
        d.text([84, 76], `${RALLY.toRatnagiri} km`, { size: 12, role: 'primary', anchor: 'start', at: 1.1 });
        d.text([114, 150], `${RALLY.toGoa} km`, { size: 12, role: 'primary', anchor: 'start', at: 1.2 });
        d.text([230, 70], `${RALLY.km} ÷ ${RALLY.days} = ${RALLY.km / RALLY.days}`, { size: 16, at: 1.6 });
        d.text([230, 140], `${RALLY.toGoa} ÷ ${RALLY.lastDays} = ${RALLY.toGoa / RALLY.lastDays}`, { size: 16, role: 'accent', at: 2.2 });
      },
      ['divide', 'equal'],
    ),
  ],
};

const shelfLesson: Lesson = {
  id: 'c5-maths-ch9-bookshelf',
  section: 'solve',
  title: T('How many bookshelves?', 'कितनी किताबों की अलमारियाँ?'),
  steps: [
    step(
      'stock',
      T('One shelf needs 4 long panels, 8 short panels, 16 small clips, 4 large clips and 32 screws. Divide each stock by what one shelf needs.', 'एक अलमारी में 4 लंबे पटरे, 8 छोटे पटरे, 16 छोटी क्लिप, 4 बड़ी क्लिप और 32 पेंच लगते हैं। हर भंडार को इससे भाग दो।'),
      d => {
        const rows = SHELF.map((s, i) => [s.name, S(String(s.need)), S(n(s.stock)), S(String(shelvesEach[i] ?? 0))]);
        table(d, {
          x: 14,
          y: 22,
          cols: [104, 56, 64, 68],
          rowH: 30,
          rows: [[T('part', 'सामान'), T('need', 'चाहिए'), T('stock', 'भंडार'), T('shelves', 'अलमारियाँ')], ...rows],
          at: 0.2,
          every: 0.5,
          size: 13,
        });
      },
      ['carpenter', 'divide'],
    ),
    step(
      'least',
      T(`The large clips run out first: only ${shelves} shelves. The other parts have some left over.`, `बड़ी क्लिप सबसे पहले खत्म होती हैं: केवल ${shelves} अलमारियाँ। बाकी सामान बच जाता है।`),
      d => {
        const max = Math.max(...shelvesEach);
        SHELF.forEach((s, i) => {
          const y = 34 + i * 30;
          const v = shelvesEach[i] ?? 0;
          d.text([100, y + 14], s.name, { size: 12, anchor: 'end', at: 0.2 + i * 0.2 });
          const hot = v === shelves;
          d.rect([108, y], [108 + (v / max) * 150, y + 20], { role: hot ? 'accent' : 'primary', stroke: hot ? 3 : 1.5, fill: hot ? 'glow' : 'primary', fillOpacity: 0.3, at: 0.3 + i * 0.2 });
          d.text([114 + (v / max) * 150, y + 15], String(v), { size: 13, anchor: 'start', at: 0.5 + i * 0.2 });
        });
        line(d, 204, T(`Shelves: ${shelves}`, `अलमारियाँ: ${shelves}`), 1.8, 'accent', 17);
      },
      ['carpenter', 'how many'],
      askN(T('How many bookshelves can the carpenter make?', 'बढ़ई कितनी अलमारियाँ बना सकता है?'), shelves, [Math.max(...shelvesEach), 87], 1, T('120 large clips ÷ 4 = 30. A shelf cannot be made without its clips.', '120 बड़ी क्लिप ÷ 4 = 30। क्लिप के बिना अलमारी नहीं बनती।')),
    ),
  ],
};

const marketLesson: Lesson = {
  id: 'c5-maths-ch9-market',
  section: 'market',
  title: T("Munshi Lal's record book", 'मुंशीलाल की लेखा पुस्तिका'),
  steps: [
    step(
      'table',
      T("Munshi Lal's grandson rubbed out some numbers. Rate × kg = amount. So amount ÷ rate = kg, and amount ÷ kg = rate.", 'मुंशीलाल के पोते ने कुछ संख्याएँ मिटा दीं। मूल्य × किग्रा = राशि। अतः राशि ÷ मूल्य = किग्रा, और राशि ÷ किग्रा = मूल्य।'),
      d => {
        const cell = (v: number | null, money: boolean): Bi => S(v === null ? '?' : money ? `₹${n(v)}` : n(v));
        table(d, {
          x: 20,
          y: 30,
          cols: [86, 62, 58, 74],
          rowH: 30,
          rows: [[T('vegetable', 'सब्ज़ी'), T('1 kg', '1 किग्रा'), T('kg', 'किग्रा'), T('amount', 'राशि')], ...MANDI.map(r => [r.veg, cell(r.rate, true), cell(r.kg, false), cell(r.amount, true)])],
          at: 0.2,
          every: 0.4,
          size: 14,
        });
      },
      ['bill', 'amount'],
    ),
    step(
      'filled',
      T(`Fill each gap: multiply or divide. The total for the day is ₹${n(mandiTotal)}.`, `हर खाली जगह भरो: गुणा या भाग करो। उस दिन की कुल राशि ₹${n(mandiTotal)} है।`),
      d => {
        const t = table(d, {
          x: 20,
          y: 22,
          cols: [86, 62, 58, 74],
          rowH: 28,
          rows: [[T('vegetable', 'सब्ज़ी'), T('1 kg', '1 किग्रा'), T('kg', 'किग्रा'), T('amount', 'राशि')], ...mandiFilled.map(r => [r.veg, S(''), S(''), S('')])],
          at: 0.2,
          every: 0.1,
          size: 14,
        });
        mandiFilled.forEach((r, i) => {
          const was = MANDI[i];
          const vals: Array<[number, string, boolean]> = [
            [1, `₹${r.rate}`, was?.rate === null],
            [2, n(r.kg), was?.kg === null],
            [3, `₹${n(r.amount)}`, was?.amount === null],
          ];
          vals.forEach(([c, text, filled]) => {
            const [cx, cy] = t.cell(i + 1, c);
            d.text([cx, cy + 5], text, { size: 14, role: filled ? 'accent' : 'ink', at: filled ? 1 + i * 0.5 : 0.4 });
            if (filled) d.rect([cx - 28, cy - 11], [cx + 28, cy + 11], { role: 'accent', stroke: 2, at: 1 + i * 0.5 });
          });
        });
        line(d, 186, T(`Total: ₹${n(mandiTotal)}`, `कुल: ₹${n(mandiTotal)}`), 3.4, 'accent', 17);
      },
      ['amount', 'total'],
      askN(T('Potatoes: ₹20 a kg, ₹2,240 in all. How many kg?', 'आलू: ₹20 प्रति किग्रा, कुल ₹2,240। कितने किग्रा?'), 2240 / 20, [2240 - 20, 1120], 2, T('₹2,240 ÷ ₹20 = 112 kg.', '₹2,240 ÷ ₹20 = 112 किग्रा।')),
    ),
  ],
};

const statementsLesson: Lesson = {
  id: 'c5-maths-ch9-statements',
  section: 'statements',
  title: T('True and false number sentences', 'सत्य और असत्य गणितीय कथन'),
  steps: [
    step(
      'sides',
      T("A number sentence is true when both sides of '=' have the same value. Work out each side.", "गणितीय कथन तब सत्य है जब '=' के दोनों पक्षों का मान समान हो। हर पक्ष का मान निकालो।"),
      d => {
        STATEMENTS.forEach((s, i) => {
          const y = 36 + i * 34;
          const ok = s.left === s.right;
          d.text([20, y], s.text, { size: 15, anchor: 'start', at: 0.2 + i * 0.5 });
          d.text([180, y], `${s.left} ${ok ? '=' : '≠'} ${s.right}`, { size: 14, role: 'primary', anchor: 'start', at: 0.4 + i * 0.5 });
          d.text([300, y], ok ? T('true', 'सत्य') : T('false', 'असत्य'), { size: 13, role: ok ? 'primary' : 'accent', anchor: 'end', at: 0.5 + i * 0.5 });
        });
      },
      ['statement', 'true'],
      ask(T('Is 20 − 6 = 7 × 3 true?', 'क्या 20 − 6 = 7 × 3 सत्य है?'), T('No, 14 is not 21', 'नहीं, 14 और 21 अलग हैं'), [T('Yes, both are 14', 'हाँ, दोनों 14 हैं')], 0, T('20 − 6 = 14 but 7 × 3 = 21.', '20 − 6 = 14 पर 7 × 3 = 21।')),
    ),
    step(
      'always',
      T('Some sentences are always true, some are sometimes true, some are never true. Test them with examples.', 'कुछ कथन सदैव सत्य होते हैं, कुछ कभी-कभी, कुछ कभी सत्य नहीं। उदाहरण लेकर जाँचो।'),
      d => {
        const rows: Array<[Bi, string, Bi]> = [
          [T('odd + odd is even', 'विषम + विषम = सम'), '3 + 5 = 8, 7 + 9 = 16', T('always', 'सदैव')],
          [T('2 × a number is odd', '2 × संख्या = विषम'), '2 × 3 = 6, 2 × 4 = 8', T('never', 'कभी नहीं')],
          [T('half a number is even', 'संख्या का आधा = सम'), '8 → 4, 6 → 3', T('sometimes', 'कभी-कभी')],
        ];
        rows.forEach(([a, ex, verdict], i) => {
          const y = 44 + i * 58;
          d.text([20, y], a, { size: 14, anchor: 'start', at: 0.2 + i * 0.9 });
          d.text([20, y + 22], ex, { size: 13, role: 'primary', anchor: 'start', at: 0.5 + i * 0.9 });
          tag(d, 218, y - 14, 88, 30, verdict, { at: 0.8 + i * 0.9, size: 13, hot: i === 2 });
        });
      },
      ['true', 'odd number', 'even number'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'facts', title: T('Multiplication and division facts', 'गुणन और विभाजन तथ्य'), ref: '9' },
  { id: 'patterns', title: T('Patterns in division', 'विभाजन में प्रतिरूप'), ref: '9' },
  { id: 'mental', title: T('Mental strategies', 'विभाजन की बौद्धिक विधियाँ'), ref: '9' },
  { id: 'susie', title: T("Susie's farm in Kerala", 'केरल में सूसी का खेत'), ref: '9' },
  { id: 'oil', title: T('Kalpavruksha Coconut Oil', 'कल्पवृक्ष नारियल तेल'), ref: '9' },
  { id: 'place-value', title: T('Division using place value', 'स्थानीय मान से विभाजन'), ref: '9' },
  { id: 'solve', title: T('Let us solve', 'आइए हल करें'), ref: '9' },
  { id: 'market', title: T('Vegetable market', 'सब्ज़ी मंडी'), ref: '9' },
  { id: 'statements', title: T('Mathematical statements', 'गणितीय कथन'), ref: '9' },
];

export const CHAPTER_9: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 9,
  topicId: 'class5.maths.9',
  title: chapterTitle(5, 'maths', 9),
  sections,
  lessons: [arrayLesson, zerosLesson, storiesLesson, mentalLesson, partialLesson, remainderLesson, partyLesson, oilLesson, placeLesson, bigLesson, wordLesson, shelfLesson, marketLesson, statementsLesson],
};

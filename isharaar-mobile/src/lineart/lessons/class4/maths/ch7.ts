/**
 * Picture lessons for Class 4 Maths, chapter 7: The Cleanest Village (स्वच्छतम गाँव). Book: Maths Mela,
 * demm107.pdf / dhmm107.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c4-maths-ch7-`. Test: __tests__/lineart/class4/maths/chapter7.test.ts.
 *
 * Hindi words are the Hindi book's: मूल्य, भुगतान राशि, शेष राशि, पुनर्समूहन, अनुमान, सीताफल, सेम, मूली, प्याज,
 * आलू, रतालू, चीकू, पपीता, केला, पुसाव. Names: डेजी, लाऊ, सपन दादा, उदया दीदी.
 */
import type { Draw } from '@/lineart/draw';
import { askAt, bi, box, same } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

export const rs = (n: number): string => `₹${n}`;

// ---------------------------------------------------------------------------------------------------
// Sapan Dada's price list (p. 96): rupees for 1 kg.

export const PRICES = {
  custardApple: { name: bi('custard apple', 'सीताफल'), rs: 45 },
  beans: { name: bi('beans', 'सेम'), rs: 95 },
  radish: { name: bi('radish', 'मूली'), rs: 23 },
  onion: { name: bi('onion', 'प्याज'), rs: 32 },
  potato: { name: bi('potato', 'आलू'), rs: 37 },
  yam: { name: bi('yam', 'रतालू'), rs: 45 },
  sapota: { name: bi('sapota', 'चीकू'), rs: 70 },
  papaya: { name: bi('papaya', 'पपीता'), rs: 65 },
  banana: { name: bi('banana', 'केला'), rs: 55 },
} as const;
export type Item = keyof typeof PRICES;
/** A basket: kilograms of each item. */
export type Basket = ReadonlyArray<readonly [Item, number]>;
export const costOf = (b: Basket): number => b.reduce((s, [item, kg]) => s + PRICES[item].rs * kg, 0);

/** The book's six baskets (p. 97). */
export const BASKETS: Basket[] = [
  [['beans', 2]],
  [
    ['custardApple', 1],
    ['sapota', 1],
  ],
  [
    ['onion', 1],
    ['potato', 1],
  ],
  [
    ['radish', 1],
    ['yam', 1],
  ],
  [
    ['radish', 2],
    ['papaya', 2],
  ],
  [
    ['onion', 2],
    ['potato', 2],
  ],
];

export const basketText = (b: Basket): Bi =>
  bi(b.map(([i, kg]) => `${kg} kg ${PRICES[i].name.en}`).join(' + '), b.map(([i, kg]) => `${kg} किलो ${PRICES[i].name.hi}`).join(' + '));

function priceBoard(d: Draw, at: number, hot: Item[] = []): void {
  d.rect([20, 14], [300, 226], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.25, at });
  d.text([160, 36], bi('Price for 1 kg', '1 किलो का मूल्य'), { size: 15, role: 'accent', at: at + 0.1 });
  (Object.keys(PRICES) as Item[]).forEach((k, i) => {
    const y = 60 + i * 19;
    const on = hot.includes(k);
    d.text([40, y + 4], PRICES[k].name, { size: 13, anchor: 'start', role: on ? 'accent' : 'ink', at: at + 0.2 + i * 0.08 });
    d.text([280, y + 4], rs(PRICES[k].rs), { size: 13, anchor: 'end', role: on ? 'accent' : 'ink', at: at + 0.2 + i * 0.08 });
    if (on) d.rect([32, y - 10], [288, y + 8], { role: 'accent', stroke: 2, at: at + 0.9 });
  });
}

const prices: Lesson = {
  id: 'c4-maths-ch7-prices',
  section: 'shopping',
  title: bi('Sapan Dada’s cart', 'सपन दादा की गाड़ी'),
  steps: [
    step(
      'board',
      bi('Daisy and Lou shop for their school trip. Sapan Dada’s board shows what 1 kg of each fruit or vegetable costs.', 'डेजी और लाऊ स्कूल भ्रमण के लिए खरीदारी करते हैं। सपन दादा के बोर्ड पर हर फल या सब्जी के 1 किलो का मूल्य लिखा है।'),
      d => priceBoard(d, 0.1),
      ['price', 'kilogram', 'market'],
    ),
    step(
      'baskets',
      bi(`2 kg beans: ${rs(95)} + ${rs(95)} = ${rs(costOf(BASKETS[0] ?? []))}. 1 kg custard apple and 1 kg sapota: ${rs(45)} + ${rs(70)} = ${rs(costOf(BASKETS[1] ?? []))}.`, `2 किलो सेम: ${rs(95)} + ${rs(95)} = ${rs(costOf(BASKETS[0] ?? []))}। 1 किलो सीताफल और 1 किलो चीकू: ${rs(45)} + ${rs(70)} = ${rs(costOf(BASKETS[1] ?? []))}।`),
      d => priceBoard(d, 0.1, ['beans', 'custardApple', 'sapota']),
      ['cost', 'add', 'custard apple'],
      askAt(
        bi('What do 1 kg radish and 1 kg yam cost?', '1 किलो मूली और 1 किलो रतालू का मूल्य क्या है?'),
        same(rs(costOf(BASKETS[3] ?? []))),
        [same(rs(58)), same(rs(78))],
        1,
        bi('23 + 45 = 68.', '23 + 45 = 68।'),
      ),
    ),
    step(
      'double',
      bi(`1 kg onion and 1 kg potato cost ${rs(costOf(BASKETS[2] ?? []))}. Take 2 kg of each and the cost doubles: ${rs(costOf(BASKETS[5] ?? []))}.`, `1 किलो प्याज और 1 किलो आलू: ${rs(costOf(BASKETS[2] ?? []))}। दोनों 2-2 किलो लो तो मूल्य दुगुना: ${rs(costOf(BASKETS[5] ?? []))}।`),
      d => {
        box(d, 14, 40, 196, 44, basketText(BASKETS[2] ?? []), { at: 0.1, size: 13 });
        box(d, 14, 110, 196, 44, basketText(BASKETS[5] ?? []), { at: 0.4, size: 13, hot: true });
        d.text([264, 70], rs(costOf(BASKETS[2] ?? [])), { size: 24, at: 0.8 });
        d.text([264, 140], rs(costOf(BASKETS[5] ?? [])), { size: 24, role: 'accent', at: 1.1 });
        d.text([160, 190], `${costOf(BASKETS[2] ?? [])} + ${costOf(BASKETS[2] ?? [])} = ${costOf(BASKETS[5] ?? [])}`, { size: 18, role: 'accent', at: 1.4 });
      },
      ['onion', 'potato', 'total'],
      askAt(
        bi('What do 2 kg radish and 2 kg papaya cost?', '2 किलो मूली और 2 किलो पपीते का मूल्य क्या है?'),
        same(rs(costOf(BASKETS[4] ?? []))),
        [same(rs(88)), same(rs(186))],
        2,
        bi('46 + 130 = 176.', '46 + 130 = 176।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Udaya Didi's balances (p. 98).

export const BILLS = [
  { cost: 113, paid: 150 },
  { cost: 185, paid: 200 },
  { cost: 200, paid: 200 },
  { cost: 435, paid: 500 },
  { cost: 149, paid: 500 },
  { cost: 125, paid: 200 },
  { cost: 580, paid: 700 },
] as const;
export const balanceOf = (b: { cost: number; paid: number }): number => b.paid - b.cost;
/** Counting up from the cost to the next ten, then to the amount paid. */
export function countUp(cost: number, paid: number): number[] {
  const out = [cost];
  const ten = Math.ceil(cost / 10) * 10;
  if (ten > cost && ten < paid) out.push(ten);
  const hundred = Math.ceil(ten / 100) * 100;
  if (hundred > ten && hundred < paid) out.push(hundred);
  out.push(paid);
  return out;
}

function hops(d: Draw, stops: number[], at: number): void {
  const x0 = 30;
  const x1 = 290;
  const lo = stops[0] ?? 0;
  const hi = stops[stops.length - 1] ?? 1;
  const xs = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  const y = 196;
  d.line([x0 - 10, y], [x1 + 10, y], { role: 'ink', stroke: 2.5, at });
  stops.forEach((v, i) => {
    const prev = stops[i - 1];
    const close = prev !== undefined && xs(v) - xs(prev) < 34;
    d.line([xs(v), y - 8], [xs(v), y + 8], { role: 'ink', stroke: 2, at: at + 0.1 });
    d.text([xs(v) + (close ? 14 : 0), y + (close ? 38 : 22)], String(v), { size: 14, at: at + 0.1 + i * 0.1 });
    const next = stops[i + 1];
    if (next !== undefined) {
      const a: Pt = [xs(v), y - 10];
      const b: Pt = [xs(next), y - 10];
      const mid: Pt = [(a[0] + b[0]) / 2, y - 10 - Math.min(110, (b[0] - a[0]) * 0.6)];
      const pts: Pt[] = [];
      for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        pts.push([(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * mid[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * mid[1] + t * t * b[1]]);
      }
      d.path(pts, { role: 'accent', stroke: 2.5, at: at + 0.5 + i * 0.4 });
      d.text([mid[0], (a[1] + mid[1]) / 2 - 8], `+${next - v}`, { size: 14, role: 'accent', at: at + 0.7 + i * 0.4 });
    }
  });
}

function bill(d: Draw, cost: number | string, paid: number | string, balance: number | string, at: number): void {
  const rows: Array<[Bi, string]> = [
    [bi('Cost', 'मूल्य'), typeof cost === 'number' ? rs(cost) : cost],
    [bi('Paid', 'भुगतान राशि'), typeof paid === 'number' ? rs(paid) : paid],
    [bi('Balance', 'शेष राशि'), typeof balance === 'number' ? rs(balance) : balance],
  ];
  rows.forEach(([k, v], i) => {
    d.rect([60, 20 + i * 30], [260, 48 + i * 30], { role: 'ink', stroke: 1.8, fill: i === 2 ? 'accent' : 'tint', fillOpacity: i === 2 ? 0.3 : 0.2, at: at + i * 0.1 });
    d.text([70, 40 + i * 30], k, { size: 14, anchor: 'start', at: at + 0.1 + i * 0.1 });
    d.text([250, 40 + i * 30], v, { size: 15, anchor: 'end', role: i === 2 ? 'accent' : 'ink', at: at + 0.2 + i * 0.1 });
  });
}

const balance: Lesson = {
  id: 'c4-maths-ch7-balance',
  section: 'shopping',
  title: bi('Giving back the balance', 'शेष राशि लौटाना'),
  steps: [
    step(
      'count-up',
      bi('Udaya Didi sells for ₹113 and gets ₹150. Count up from 113: 7 more makes 120, then 30 more makes 150. The balance is ₹37.', 'उदया दीदी ₹113 का सामान देती हैं और ₹150 लेती हैं। 113 से आगे गिनो: 7 और से 120, फिर 30 और से 150। शेष राशि ₹37।'),
      d => {
        const b = BILLS[0];
        bill(d, b.cost, b.paid, balanceOf(b), 0.1);
        hops(d, countUp(b.cost, b.paid), 0.6);
      },
      ['balance', 'change', 'shop'],
    ),
    step(
      'to-500',
      bi('Cost ₹435, paid ₹500. Count up: 5 to reach 440, then 60 to reach 500. Balance: 5 + 60 = ₹65.', 'मूल्य ₹435, भुगतान ₹500। आगे गिनो: 440 तक 5, फिर 500 तक 60। शेष: 5 + 60 = ₹65।'),
      d => {
        const b = BILLS[3];
        bill(d, b.cost, b.paid, balanceOf(b), 0.1);
        hops(d, countUp(b.cost, b.paid), 0.6);
      },
      ['balance', 'add'],
      askAt(
        bi('Cost ₹149, paid ₹500. What is the balance?', 'मूल्य ₹149, भुगतान ₹500। शेष राशि क्या है?'),
        same(rs(balanceOf(BILLS[4]))),
        [same(rs(451)), same(rs(361))],
        0,
        bi('149 → 150 is 1, 150 → 500 is 350: 351.', '149 से 150 तक 1, 150 से 500 तक 350: 351।'),
      ),
    ),
    step(
      'missing-cost',
      bi('Paid ₹200, balance ₹75. The cost is what is left: 200 − 75 = ₹125. Check: 125 + 75 = 200.', 'भुगतान ₹200, शेष ₹75। मूल्य = 200 − 75 = ₹125। जाँचो: 125 + 75 = 200।'),
      d => {
        const b = BILLS[5];
        bill(d, '?', b.paid, balanceOf(b), 0.1);
        d.rect([40, 130], [40 + (b.cost / b.paid) * 240, 160], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.35, at: 0.7 });
        d.rect([40 + (b.cost / b.paid) * 240, 130], [280, 160], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.4, at: 0.9 });
        d.text([40 + (b.cost / b.paid) * 120, 150], rs(b.cost), { size: 14, at: 1.4 });
        d.text([(40 + (b.cost / b.paid) * 240 + 280) / 2, 150], rs(balanceOf(b)), { size: 14, at: 1.1 });
        d.text([160, 194], bi(`cost + balance = paid: ${rs(b.paid)}`, `मूल्य + शेष = भुगतान: ${rs(b.paid)}`), { size: 15, role: 'accent', at: 1.6 });
      },
      ['cost', 'balance', 'subtract'],
      askAt(
        bi('Cost ₹580, balance ₹120. How much was paid?', 'मूल्य ₹580, शेष ₹120। कितना भुगतान हुआ?'),
        same(rs(BILLS[6].paid)),
        [same(rs(460)), same(rs(600))],
        1,
        bi('Paid = cost + balance = 580 + 120 = 700.', 'भुगतान = मूल्य + शेष = 580 + 120 = 700।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The orange puzzle (p. 99).

export const ORANGE_RS = 21;
export const ORANGES_EACH = 2;
export const KIDS = [
  { who: bi('Krishna', 'कृष्णा'), note: 50 },
  { who: bi('Sudama', 'सुदामा'), note: 100 },
  { who: bi('Mala', 'माला'), note: 200 },
  { who: bi('Neela', 'नीला'), note: 500 },
] as const;
export const EACH_PAYS = ORANGE_RS * ORANGES_EACH;

const oranges: Lesson = {
  id: 'c4-maths-ch7-oranges',
  section: 'shopping',
  title: bi('The orange puzzle', 'संतरों की पहेली'),
  steps: [
    step(
      'price',
      bi(`Four children each buy 2 oranges from a farmer. One orange is ₹${ORANGE_RS}, so each child pays ${rs(ORANGE_RS)} + ${rs(ORANGE_RS)} = ${rs(EACH_PAYS)}.`, `चार बच्चे किसान से 2-2 संतरे लेते हैं। एक संतरा ₹${ORANGE_RS} का है, इसलिए हर बच्चा ${rs(ORANGE_RS)} + ${rs(ORANGE_RS)} = ${rs(EACH_PAYS)} देता है।`),
      d => {
        [100, 220].forEach((x, i) => {
          d.circle([x, 100], 40, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.45, at: 0.1 + i * 0.3 });
          d.line([x, 60], [x + 6, 48], { role: 'primary', stroke: 3, at: 0.2 + i * 0.3 });
          d.text([x, 106], rs(ORANGE_RS), { size: 18, at: 0.4 + i * 0.3 });
        });
        d.text([160, 106], '+', { size: 24, at: 0.9 });
        d.text([160, 190], `${rs(ORANGE_RS)} + ${rs(ORANGE_RS)} = ${rs(EACH_PAYS)}`, { size: 20, role: 'accent', at: 1.2 });
      },
      ['orange', 'farmer', 'price'],
    ),
    step(
      'notes',
      bi('Each child pays with a different note, so each gets a different balance back.', 'हर बच्चा अलग नोट देता है, इसलिए हर एक को अलग शेष राशि मिलती है।'),
      d => {
        KIDS.forEach((k, i) => {
          const y = 30 + i * 48;
          d.text([30, y + 22], k.who, { size: 15, anchor: 'start', at: 0.1 + i * 0.3 });
          d.rect([110, y + 4], [180, y + 34], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.2 + i * 0.3 });
          d.text([145, y + 24], rs(k.note), { size: 14, at: 0.25 + i * 0.3 });
          d.text([196, y + 24], '−42 =', { size: 14, anchor: 'start', at: 0.35 + i * 0.3 });
          d.text([300, y + 24], rs(k.note - EACH_PAYS), { size: 16, anchor: 'end', role: 'accent', at: 0.5 + i * 0.3 });
        });
      },
      ['balance', 'subtract'],
      askAt(
        bi('Mala pays with a ₹200 note. What balance does she get?', 'माला ₹200 का नोट देती है। उसे कितनी शेष राशि मिलेगी?'),
        same(rs(200 - EACH_PAYS)),
        [same(rs(168)), same(rs(179))],
        2,
        bi('200 − 42 = 158.', '200 − 42 = 158।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Adding with regrouping (pp. 100-102).

export const digits = (n: number, places: number): number[] =>
  Array.from({ length: places }, (_, i) => Math.floor(n / 10 ** (places - 1 - i)) % 10);

/** A column sum or difference in boxes, with small regrouping marks above. */
function columns(d: Draw, a: number, b: number, op: '+' | '−', places: number, at: number, marks: string[] = []): void {
  const heads = places === 3 ? bi('H T O', 'सै द इ') : bi('T O', 'द इ');
  const result = op === '+' ? a + b : a - b;
  const w = 40;
  const x0 = 160 - (places * w) / 2;
  d.text([160, 30], heads, { size: 14, role: 'accent', at });
  marks.forEach((m, i) => {
    if (m) d.text([x0 + i * w + w / 2, 52], m, { size: 12, role: 'accent', at: at + 1.2 });
  });
  [a, b].forEach((n, r) =>
    digits(n, places).forEach((g, i) => box(d, x0 + i * w, 60 + r * 40, w, 36, String(g), { at: at + 0.1 + r * 0.2, size: 20 })),
  );
  d.text([x0 - 20, 128], op, { size: 22, at: at + 0.4 });
  d.line([x0 - 30, 142], [x0 + places * w + 6, 142], { role: 'ink', stroke: 2.5, at: at + 0.5 });
  digits(result, places).forEach((g, i) => box(d, x0 + i * w, 148, w, 36, String(g), { at: at + 1.4 + (places - i) * 0.2, size: 20, hot: true }));
}

export const SUMS = [
  { a: 24, b: 28, places: 2 },
  { a: 438, b: 476, places: 3 },
  { a: 38, b: 16, places: 2 },
  { a: 185, b: 125, places: 3 },
] as const;

const add: Lesson = {
  id: 'c4-maths-ch7-add',
  section: 'add',
  title: bi('Adding for the trip', 'भ्रमण का जोड़'),
  steps: [
    step(
      'teachers',
      bi('24 teachers from one school and 28 from another. Ones: 4 + 8 = 12, so 10 ones become 1 ten. Tens: 2 + 2 + 1 = 5. Total 52.', 'एक स्कूल से 24 और दूसरे से 28 शिक्षक। इकाई: 4 + 8 = 12, 10 इकाई का 1 दहाई बनता है। दहाई: 2 + 2 + 1 = 5। कुल 52।'),
      d => columns(d, 24, 28, '+', 2, 0.1, ['1', '']),
      ['teacher', 'add', 'total'],
    ),
    step(
      'children',
      bi('438 + 476 children. Ones 14: regroup 1 ten. Tens 3 + 7 + 1 = 11: regroup 1 hundred. Hundreds 4 + 4 + 1 = 9. Total 914.', '438 + 476 बच्चे। इकाई 14: 1 दहाई का पुनर्समूहन। दहाई 3 + 7 + 1 = 11: 1 सैकड़े का पुनर्समूहन। सैकड़े 4 + 4 + 1 = 9। कुल 914।'),
      d => columns(d, 438, 476, '+', 3, 0.1, ['1', '1', '']),
      ['add', 'school', 'bus'],
      askAt(
        bi('Pusaw costs ₹38 for a big piece and ₹16 for a small one. What is the total?', 'पुसाव का बड़ा टुकड़ा ₹38 और छोटा ₹16। कुल कितना?'),
        same(rs(38 + 16)),
        [same(rs(44)), same(rs(64))],
        1,
        bi('8 + 6 = 14: 1 ten and 4 ones. 3 + 1 + 1 = 5 tens. 54.', '8 + 6 = 14: 1 दहाई 4 इकाई। 3 + 1 + 1 = 5 दहाई। 54।'),
      ),
    ),
    step(
      'piggy',
      bi('The piggy bank has ₹185 and Mother adds ₹125. Ones 10, tens 10: both regroup. They take ₹310 on the trip.', 'गुल्लक में ₹185 हैं और माँ ₹125 और देती हैं। इकाई 10, दहाई 10: दोनों का पुनर्समूहन। वे भ्रमण पर ₹310 ले जाते हैं।'),
      d => columns(d, 185, 125, '+', 3, 0.1, ['1', '1', '']),
      ['add', 'coin', 'total'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Subtracting with regrouping (pp. 103-104).

export const DIFFS = [
  { a: 83, b: 46, places: 2 },
  { a: 438, b: 215, places: 3 },
  { a: 310, b: 179, places: 3 },
] as const;
export const MANGOES = { lastYear: 264, thisYear: 527 } as const;
export const DOLLS = { made: 639, sold: 531 } as const;

const subtract: Lesson = {
  id: 'c4-maths-ch7-subtract',
  section: 'subtract',
  title: bi('Taking away', 'घटाना'),
  steps: [
    step(
      'pusaw',
      bi('83 children buy pusaw and 46 buy fruit. 3 ones are too few to take 6, so 1 ten becomes 10 ones: 13 − 6 = 7, 7 − 4 = 3. 37 more.', '83 बच्चे पुसाव और 46 फल लेते हैं। 3 इकाई में से 6 नहीं घटते, इसलिए 1 दहाई = 10 इकाई: 13 − 6 = 7, 7 − 4 = 3। 37 अधिक।'),
      d => columns(d, 83, 46, '−', 2, 0.1, ['7', '13']),
      ['subtract', 'school'],
    ),
    step(
      'bridge',
      bi('438 children, and 215 go to the root bridge first. No regrouping is needed: 438 − 215 = 223 are waiting.', '438 बच्चे, और 215 पहले जड़ों के पुल पर जाते हैं। पुनर्समूहन की जरूरत नहीं: 438 − 215 = 223 प्रतीक्षा में।'),
      d => columns(d, 438, 215, '−', 3, 0.1),
      ['subtract', 'village'],
    ),
    step(
      'spent',
      bi('They had ₹310 and ₹179 is left. Regroup a ten into ones, then a hundred into tens: 310 − 179 = ₹131 spent.', 'उनके पास ₹310 थे और ₹179 बचे। एक दहाई को इकाइयों में, फिर एक सैकड़े को दहाइयों में बदलो: 310 − 179 = ₹131 खर्च।'),
      d => columns(d, 310, 179, '−', 3, 0.1, ['2', '10', '10']),
      ['subtract', 'balance'],
      askAt(
        bi(`Ram Chacha got ${MANGOES.lastYear} mangoes last year and ${MANGOES.thisYear} this year. How many more this year?`, `राम चाचा को पिछले साल ${MANGOES.lastYear} और इस साल ${MANGOES.thisYear} आम मिले। इस साल कितने अधिक?`),
        same(MANGOES.thisYear - MANGOES.lastYear),
        [same(363), same(273)],
        0,
        bi('527 − 264: regroup 1 hundred into 10 tens. 263.', '527 − 264: 1 सैकड़े को 10 दहाई में बदलो। 263।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The village library (p. 105).

export const BOOKS = [
  { name: bi('Swami and Friends', 'स्वामी और उसके दोस्त'), pages: 179 },
  { name: bi('Panchatantra Tales', 'पंचतंत्र की कहानियाँ'), pages: 236 },
  { name: bi('Karadi Tales', 'करडी कहानियाँ'), pages: 30 },
  { name: bi('Akbar Birbal', 'अकबर बीरबल'), pages: 96 },
  { name: bi('Blue Umbrella', 'नीली छतरी'), pages: 90 },
  { name: bi('Adventures of Feluda', 'फेलूदा के कारनामे'), pages: 128 },
] as const;
export const pagesOf = (...idx: number[]): number => idx.reduce((s, i) => s + (BOOKS[i]?.pages ?? 0), 0);
export const RAMI = pagesOf(1);
export const KESU = pagesOf(3, 2, 4);

const library: Lesson = {
  id: 'c4-maths-ch7-library',
  section: 'solve',
  title: bi('The village library', 'गाँव का पुस्तकालय'),
  steps: [
    step(
      'books',
      bi(`Rami reads one book of ${RAMI} pages. Kesu reads three: 96 + 30 + 90 = ${KESU} pages. Rami reads ${RAMI - KESU} pages more.`, `रामी ${RAMI} पृष्ठों की एक पुस्तक पढ़ती है। केसु तीन पढ़ता है: 96 + 30 + 90 = ${KESU} पृष्ठ। रामी ${RAMI - KESU} पृष्ठ अधिक पढ़ती है।`),
      d => {
        BOOKS.forEach((b, i) => {
          const y = 22 + i * 32;
          const hot = i === 1 ? 'accent' : [2, 3, 4].includes(i) ? 'primary' : 'tint';
          d.rect([20, y], [300, y + 28], { role: 'ink', stroke: 1.5, fill: hot, fillOpacity: hot === 'tint' ? 0.15 : 0.35, at: 0.1 + i * 0.12 });
          d.text([30, y + 19], b.name, { size: 13, anchor: 'start', at: 0.15 + i * 0.12 });
          d.text([290, y + 19], String(b.pages), { size: 14, anchor: 'end', at: 0.2 + i * 0.12 });
        });
        d.text([160, 228], bi(`Rami ${RAMI}, Kesu ${KESU}`, `रामी ${RAMI}, केसु ${KESU}`), { size: 15, role: 'accent', at: 1.2 });
      },
      ['library', 'book', 'subtract'],
      askAt(
        bi(`Sumi has read 23 of the ${BOOKS[5].pages} pages of Feluda. How many are left?`, `सुमी ने फेलूदा के ${BOOKS[5].pages} में से 23 पृष्ठ पढ़े। कितने बाकी हैं?`),
        same(BOOKS[5].pages - 23),
        [same(115), same(151)],
        1,
        bi('128 − 23 = 105.', '128 − 23 = 105।'),
      ),
    ),
    step(
      'all',
      bi(`All six books have ${pagesOf(0, 1, 2, 3, 4, 5)} pages. Jaggu has read ${pagesOf(0, 3)} + 50 = ${pagesOf(0, 3) + 50}, so ${pagesOf(0, 1, 2, 3, 4, 5) - pagesOf(0, 3) - 50} pages are left.`, `छहों पुस्तकों में ${pagesOf(0, 1, 2, 3, 4, 5)} पृष्ठ हैं। जग्गू ने ${pagesOf(0, 3)} + 50 = ${pagesOf(0, 3) + 50} पढ़े, इसलिए ${pagesOf(0, 1, 2, 3, 4, 5) - pagesOf(0, 3) - 50} पृष्ठ बाकी हैं।`),
      d => {
        const total = pagesOf(0, 1, 2, 3, 4, 5);
        const read = pagesOf(0, 3) + 50;
        d.rect([20, 90], [20 + (read / total) * 280, 130], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.4, at: 0.3 });
        d.rect([20 + (read / total) * 280, 90], [300, 130], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.3, at: 0.6 });
        d.text([20 + (read / total) * 140, 116], String(read), { size: 15, at: 0.8 });
        d.text([(20 + (read / total) * 280 + 300) / 2, 116], String(total - read), { size: 15, role: 'accent', at: 1 });
        d.text([160, 70], bi(`all books: ${total} pages`, `सभी पुस्तकें: ${total} पृष्ठ`), { size: 15, at: 0.2 });
        d.text([160, 170], bi('read + left = all', 'पढ़े + बाकी = सभी'), { size: 15, role: 'accent', at: 1.3 });
      },
      ['book', 'total'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Quick ways (p. 107).

export const QUICK = [
  { q: '410 − 12', via: '410 − 10 − 2', answer: 398 },
  { q: '811 + 99', via: '811 + 100 − 1', answer: 910 },
  { q: '945 − 19', via: '945 − 20 + 1', answer: 926 },
  { q: '675 + 5', via: '675 + 5', answer: 680 },
  { q: '326 + 25', via: '326 + 24 + 1', answer: 351 },
  { q: '204 − 10', via: '204 − 10', answer: 194 },
] as const;

const quick: Lesson = {
  id: 'c4-maths-ch7-quick',
  section: 'solve',
  title: bi('Quick ways', 'जल्दी के तरीके'),
  steps: [
    step(
      'near-ten',
      bi('410 − 12: take 10 to reach 400, then 2 more to reach 398. 811 + 99: add 100 to get 911, then take 1 back: 910.', '410 − 12: 10 घटाकर 400, फिर 2 और घटाकर 398। 811 + 99: 100 जोड़कर 911, फिर 1 वापस घटाओ: 910।'),
      d => {
        QUICK.slice(0, 2).forEach((r, i) => {
          const y = 40 + i * 90;
          box(d, 20, y, 110, 40, r.q, { at: 0.1 + i * 0.8, size: 18 });
          d.text([180, y + 26], r.via, { size: 15, at: 0.4 + i * 0.8 });
          box(d, 240, y, 64, 40, String(r.answer), { at: 0.7 + i * 0.8, size: 18, hot: true });
        });
      },
      ['subtract', 'add'],
      askAt(
        bi('945 − 19 = ? (Take 20, then add 1 back.)', '945 − 19 = ? (20 घटाओ, फिर 1 वापस जोड़ो।)'),
        same(QUICK[2].answer),
        [same(924), same(936)],
        2,
        bi('945 − 20 = 925, and 925 + 1 = 926.', '945 − 20 = 925, और 925 + 1 = 926।'),
      ),
    ),
    step(
      'friendly',
      bi('326 + 25: first add 24 to reach the round number 350, then 1 more: 351. 675 + 5 lands on 680.', '326 + 25: पहले 24 जोड़कर पूर्ण संख्या 350, फिर 1 और: 351। 675 + 5 सीधे 680 पर।'),
      d => {
        [QUICK[4], QUICK[3]].forEach((r, i) => {
          const y = 40 + i * 90;
          box(d, 20, y, 110, 40, r.q, { at: 0.1 + i * 0.8, size: 18 });
          d.text([180, y + 26], r.via, { size: 15, at: 0.4 + i * 0.8 });
          box(d, 240, y, 64, 40, String(r.answer), { at: 0.7 + i * 0.8, size: 18, hot: true });
        });
      },
      ['add'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let Us Play: 1 to 6 round a triangle (p. 99).

/** Corners a, b, c and the middles of the sides a-b, b-c, c-a, so that every side adds to `sum`. */
export function triangleFor(sum: number): number[] | undefined {
  const nums = [1, 2, 3, 4, 5, 6];
  for (const a of nums)
    for (const b of nums)
      for (const c of nums) {
        if (new Set([a, b, c]).size < 3 || a > b || b > c) continue;
        const mids = [sum - a - b, sum - b - c, sum - c - a];
        const all = [a, b, c, ...mids];
        if (all.every(n => nums.includes(n)) && new Set(all).size === 6) return all;
      }
  return undefined;
}

function triangle(d: Draw, t: number[], sum: number, at: number): void {
  const P: Pt[] = [
    [160, 30],
    [270, 200],
    [50, 200],
  ];
  const [a, b, c] = P as [Pt, Pt, Pt];
  const mids: Pt[] = [
    [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2],
    [(c[0] + a[0]) / 2, (c[1] + a[1]) / 2],
  ];
  // Each side is drawn in two pieces that stop short of the boxes.
  const gap = (p: Pt, q: Pt): [Pt, Pt] => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const u: Pt = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
    return [
      [p[0] + u[0] * 22, p[1] + u[1] * 22],
      [q[0] - u[0] * 22, q[1] - u[1] * 22],
    ];
  };
  [
    [a, mids[0], b],
    [b, mids[1], c],
    [c, mids[2], a],
  ].forEach(([p, m, q]) => {
    if (!p || !m || !q) return;
    d.line(...gap(p, m), { role: 'ink', stroke: 2.5, at });
    d.line(...gap(m, q), { role: 'ink', stroke: 2.5, at });
  });
  [...P, ...mids].forEach((p, i) => box(d, p[0] - 16, p[1] - 16, 32, 32, String(t[i] ?? ''), { at: at + 0.3 + i * 0.15, size: 18, hot: i < 3 }));
  d.text([160, 150], bi(`each side = ${sum}`, `हर भुजा = ${sum}`), { size: 15, role: 'accent', at: at + 1.4 });
}

const play: Lesson = {
  id: 'c4-maths-ch7-triangle',
  section: 'solve',
  title: bi('Numbers round a triangle', 'त्रिभुज पर संख्याएँ'),
  steps: [9, 12].map((sum, i) =>
    step(
      `sum-${sum}`,
      i === 0
        ? bi('Put 1 to 6 once each in the boxes so every side adds to 9. Here the corners are 1, 2 and 3.', '1 से 6 तक हर संख्या एक बार खानों में रखो ताकि हर भुजा का जोड़ 9 हो। यहाँ कोनों पर 1, 2 और 3 हैं।')
        : bi('Big numbers at the corners give a bigger side sum. Corners 4, 5 and 6 make every side 12.', 'कोनों पर बड़ी संख्याएँ, तो भुजा का जोड़ बड़ा। कोनों पर 4, 5 और 6 से हर भुजा 12।'),
      d => triangle(d, triangleFor(sum) ?? [], sum, 0.1),
      ['triangle', 'add'],
      i === 1
        ? askAt(
            bi('Corners 4, 5 and 6, side sum 12. What goes between 4 and 5?', 'कोने 4, 5 और 6, भुजा का जोड़ 12। 4 और 5 के बीच क्या आएगा?'),
            same(3),
            [same(1), same(2)],
            0,
            bi('4 + 3 + 5 = 12.', '4 + 3 + 5 = 12।'),
          )
        : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'shopping', title: bi('Shopping and balance', 'खरीदारी और शेष राशि'), ref: '7' },
  { id: 'add', title: bi('Adding with regrouping', 'पुनर्समूहन के साथ जोड़'), ref: '7' },
  { id: 'subtract', title: bi('Subtracting with regrouping', 'पुनर्समूहन के साथ घटाना'), ref: '7' },
  { id: 'solve', title: bi('Let us solve and play', 'आइए हल करें और खेलें'), ref: '7' },
];

export const CHAPTER_7: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 7,
  topicId: 'class4.maths.7',
  title: chapterTitle(4, 'maths', 7),
  sections,
  lessons: [prices, balance, oranges, add, subtract, library, quick, play],
};

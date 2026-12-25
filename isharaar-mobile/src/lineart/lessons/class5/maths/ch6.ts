/**
 * Picture lessons for Class 5 Maths, chapter 6: The Dairy Farm (दुग्धशाला (डेयरी फार्म)). Book: Maths Mela,
 * eemm106.pdf / ehmm106.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch6-`. Test: __tests__/lineart/class5/maths/chapter6.test.ts.
 *
 * Hindi words are the Hindi book's: गुणनफल, गुणज, निकटतम गुणज, दोगुना करना और आधा करना, मक्खन की थैलियाँ, जैविक खाद,
 * सहकारी दुग्धशाला, गिर गाय, घी, सोने के सिक्के. Every product is computed in code; the tests check the book's printed
 * answers (420, 3,600, 1,072, 5,889, 71,750, 704 and so on).
 */
import type { Draw } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, askNum, bi, box, bracket, g, gs } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Role } from '@/lineart/scene';

const T = bi;
const sum = (xs: readonly number[]): number => xs.reduce((s, x) => s + x, 0);

/** A number split into its place parts: 268 → [200, 60, 8] (zeros left out). */
export const parts = (n: number): number[] =>
  String(n)
    .split('')
    .map((c, i, all) => Number(c) * 10 ** (all.length - 1 - i))
    .filter(v => v > 0);

/** The partial products of a × b, one row for each place part of b (smallest part first, as the book writes them). */
export const rows = (a: number, b: number): number[] => [...parts(b)].reverse().map(p => p * a);

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** Butter packets in a tray: `rows` rows of `cols` small boxes, `s` scene units apart. Returns the tray's width. */
function packets(d: Draw, x: number, y: number, nRows: number, cols: number, s: number, o: { at: number; role?: Role; hotFrom?: number; dashFrom?: number }): number {
  for (let r = 0; r < nRows; r++) {
    for (let c = 0; c < cols; c++) {
      const hot = o.hotFrom !== undefined && c >= o.hotFrom;
      const dash = o.dashFrom !== undefined && c >= o.dashFrom;
      d.rect([x + c * s, y + r * s], [x + c * s + s - 2, y + r * s + s - 2], {
        role: dash ? 'accent' : 'ink',
        stroke: 1,
        dash,
        fill: dash ? undefined : hot ? 'accent' : (o.role ?? 'primary'),
        fillOpacity: dash ? 0 : 0.45,
        at: o.at + r * 0.12,
        dur: 0.15,
      });
    }
  }
  return cols * s;
}

/**
 * An area grid: `cols` split along the top, `rowsP` down the side, each cell holding its product. Cells are not to
 * scale (the bigger part gets the wider strip) so every product can be read.
 */
function areaGrid(d: Draw, colsP: readonly number[], rowsP: readonly number[], at: number, o: { x?: number; y?: number; w?: number; h?: number; total?: boolean } = {}): void {
  const x0 = o.x ?? 70;
  const y0 = o.y ?? 46;
  const W = o.w ?? 220;
  const H = o.h ?? 120;
  const share = (n: number): number[] => (n === 1 ? [1] : n === 2 ? [0.66, 0.34] : [0.46, 0.32, 0.22]);
  const cw = share(colsP.length).map(f => f * W);
  const rh = share(rowsP.length).map(f => f * H);
  const cx = (i: number): number => x0 + sum(cw.slice(0, i));
  const ry = (j: number): number => y0 + sum(rh.slice(0, j));
  colsP.forEach((c, i) => d.text([cx(i) + (cw[i] ?? 0) / 2, y0 - 10], g(c), { size: 15, role: 'primary', at: at + i * 0.2 }));
  rowsP.forEach((r, j) => d.text([x0 - 10, ry(j) + (rh[j] ?? 0) / 2 + 5], g(r), { size: 15, role: 'primary', anchor: 'end', at: at + 0.3 + j * 0.2 }));
  rowsP.forEach((r, j) =>
    colsP.forEach((c, i) => {
      const t = at + 0.8 + (j * colsP.length + i) * 0.45;
      box(d, cx(i), ry(j), cw[i] ?? 0, rh[j] ?? 0, g(r * c), { at: t, size: 14, fill: (i + j) % 2 ? 'accent' : 'primary', fillOpacity: 0.2 });
    }),
  );
  if (o.total !== false) {
    const total = sum(rowsP) * sum(colsP);
    equation(d, `${g(sum(rowsP))} × ${g(sum(colsP))} = ${g(total)}`, at + 1 + rowsP.length * colsP.length * 0.45, { role: 'accent' });
  }
}

/** Lines of working, one under another, the last one in the accent role. */
function working(d: Draw, lines: ReadonlyArray<string>, at: number, o: { x?: number; y?: number; gap?: number; size?: number } = {}): void {
  const x = o.x ?? 160;
  const y = o.y ?? 50;
  lines.forEach((l, i) => d.text([x, y + i * (o.gap ?? 34)], l, { size: o.size ?? 17, role: i === lines.length - 1 ? 'accent' : 'ink', at: at + i * 0.7 }));
}

// ---------------------------------------------------------------------------------------------------
// The order of numbers (p. 74).

export const SWAPS: ReadonlyArray<readonly [number, number]> = [
  [3, 2],
  [8, 5],
  [10, 5],
  [8, 20],
  [12, 9],
  [6, 13],
];

const order: Lesson = {
  id: 'c5-maths-ch6-order',
  section: 'ways',
  title: T('Order does not change the product', 'क्रम बदलने पर गुणनफल वही'),
  steps: [
    step(
      'turn',
      T('Daljeet Kaur arranges butter packets: 3 rows of 2, or 2 rows of 3. Both trays hold 6. Turning a tray keeps the total.', 'दलजीत कौर मक्खन की थैलियाँ रखती हैं: 2-2 की 3 पंक्तियाँ, या 3-3 की 2 पंक्तियाँ। दोनों में 6 थैलियाँ। ट्रे घुमाने से कुल वही रहता है।'),
      d => {
        packets(d, 60, 60, 3, 2, 26, { at: 0.2 });
        d.text([86, 160], '3 × 2', { size: 18, at: 0.8 });
        arrow(d, [130, 98], [176, 98], { role: 'accent', at: 1.4 });
        packets(d, 200, 72, 2, 3, 26, { at: 1.8, role: 'accent' });
        d.text([238, 160], '2 × 3', { size: 18, at: 2.4 });
        equation(d, `3 × 2 = 2 × 3 = ${3 * 2}`, 3);
      },
      ['butter', 'multiplication', 'same'],
    ),
    step(
      'big',
      T(`6 groups of 13, or 13 groups of 6. Swap the numbers and the product stays: 6 × 13 = 13 × 6 = ${6 * 13}.`, `13-13 के 6 समूह, या 6-6 के 13 समूह। संख्याएँ बदलो, गुणनफल वही: 6 × 13 = 13 × 6 = ${6 * 13}।`),
      d => {
        const w = packets(d, 74, 50, 6, 13, 16, { at: 0.2 });
        bracket(d, 74, 74 + w - 2, 44, T('13 in a group', 'एक समूह में 13'), { at: 1.2, up: true, size: 13 });
        d.text([66, 102], T('6 groups', '6 समूह'), { size: 13, anchor: 'end', role: 'primary', at: 1.4 });
        equation(d, `6 × 13 = 13 × 6 = ${6 * 13}`, 2);
      },
      ['group', 'product', 'number'],
      askNum(T('12 × 9 = 108. What is 9 × 12?', '12 × 9 = 108। तो 9 × 12 कितना?'), 9 * 12, [98, 118], 2, T('Swapping the numbers does not change the product.', 'संख्याएँ बदलने से गुणनफल नहीं बदलता।')),
    ),
    step(
      'zero',
      T('What is 9 × 0? Nine plates with nothing on them: 0. And 0 × 9, no plates at all, is 0 too.', '9 × 0 कितना? नौ खाली प्लेटें: 0। और 0 × 9, एक भी प्लेट नहीं, वह भी 0।'),
      d => {
        for (let i = 0; i < 9; i++) d.circle([40 + i * 30, 100], 12, { role: 'ink', stroke: 2, at: 0.2 + i * 0.15, dur: 0.2 });
        d.text([160, 150], T('9 plates, 0 on each', '9 प्लेटें, हर एक पर 0'), { size: 15, at: 1.8 });
        equation(d, '9 × 0 = 0 × 9 = 0', 2.4);
      },
      ['multiplication', 'number', 'same'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Multiplying by 10, 100 and 1,000 (p. 75-76).

const tens: Lesson = {
  id: 'c5-maths-ch6-tens',
  section: 'ways',
  title: T('Multiplying by 10, 100 and 1,000', '10, 100 और 1,000 से गुणा'),
  steps: [
    step(
      'shift',
      T('Multiply by 10 and each digit moves one place to the left. Multiply by 100 and it moves two places. Zeros fill the empty places.', '10 से गुणा करने पर हर अंक एक स्थान बाईं ओर जाता है। 100 से गुणा करने पर दो स्थान। खाली स्थानों में शून्य आते हैं।'),
      d => {
        const head = [T('Th', 'ह.'), T('H', 'सै.'), T('T', 'द.'), T('O', 'इ.')];
        const xs = [150, 190, 230, 270];
        head.forEach((h, i) => d.text([xs[i] ?? 0, 40], h, { size: 14, role: 'primary', at: 0.2 }));
        d.line([130, 50], [290, 50], { role: 'ink', stroke: 1.5, at: 0.2, dur: 0.3 });
        const lines: ReadonlyArray<readonly [string, number]> = [
          ['45', 45],
          ['45 × 10', 450],
          ['45 × 100', 4500],
        ];
        lines.forEach(([label, v], r) => {
          const y = 84 + r * 46;
          const t = 0.6 + r * 1.3;
          d.text([110, y], label, { size: 15, anchor: 'end', at: t });
          String(v)
            .padStart(4, ' ')
            .split('')
            .forEach((c, i) => {
              if (c !== ' ') d.text([xs[i] ?? 0, y], c, { size: 18, role: r === 0 ? 'ink' : 'accent', at: t + 0.3 });
            });
        });
        arrow(d, [262, 100], [238, 118], { role: 'accent', at: 2 });
        arrow(d, [222, 146], [198, 164], { role: 'accent', at: 3.3 });
      },
      ['multiply', 'place value', 'number'],
    ),
    step(
      'zeros',
      T(`30 × 20 = 3 × 10 × 2 × 10 = 6 × 100 = ${30 * 20}. Multiply the digits, then write the zeros back.`, `30 × 20 = 3 × 10 × 2 × 10 = 6 × 100 = ${30 * 20}। अंकों का गुणा करो, फिर शून्य वापस लिखो।`),
      d => working(d, ['30 × 20', '= 3 × 10 × 2 × 10', '= 3 × 2 × 100', `= 6 × 100 = ${g(30 * 20)}`], 0.2, { y: 52, gap: 40 }),
      ['multiply', 'product', 'number'],
      askNum(T('60 × 300 = ?', '60 × 300 = ?'), 60 * 300, [1800, 180000], 1, T('6 × 3 = 18, then three zeros: 18,000.', '6 × 3 = 18, फिर तीन शून्य: 18,000।')),
    ),
    step(
      'thousand',
      T(`5 × 1,000 is 5 thousands = 5,000. So 3 × 5,000 = 15 thousands = ${g(3 * 5000)}.`, `5 × 1,000 यानी 5 हजार = 5,000। तो 3 × 5,000 = 15 हजार = ${g(3 * 5000)}।`),
      d => {
        for (let i = 0; i < 5; i++) box(d, 22 + i * 56, 50, 50, 30, '1,000', { at: 0.2 + i * 0.25, size: 13, fill: 'primary', fillOpacity: 0.25 });
        d.text([160, 110], '5 × 1,000 = 5,000', { size: 17, at: 1.6 });
        d.text([160, 160], `3 × 5,000 = 15 × 1,000 = ${g(3 * 5000)}`, { size: 17, role: 'accent', at: 2.4 });
      },
      ['multiply', 'number', 'product'],
      askNum(T('8 × 3,000 = ?', '8 × 3,000 = ?'), 8 * 3000, [2400, 240000], 0, T('8 × 3 = 24 thousands = 24,000.', '8 × 3 = 24 हजार = 24,000।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Halving and doubling (p. 77-78).

export const HALVE_DOUBLE: ReadonlyArray<readonly [number, number, number, number]> = [
  [3, 18, 6, 9],
  [22, 5, 11, 10],
  [25, 12, 50, 6],
  [16, 45, 8, 90],
];

const halve: Lesson = {
  id: 'c5-maths-ch6-halve-double',
  section: 'ways',
  title: T('Halving and doubling', 'आधा करना और दोगुना करना'),
  steps: [
    step(
      'tray',
      T(`A tray of 3 × 18 packets. Cut it in half and put one half under the other: now it is 6 × 9. Both are ${3 * 18}.`, `3 × 18 थैलियों की ट्रे। इसे आधा काटो और एक आधा दूसरे के नीचे रखो: अब 6 × 9। दोनों ${3 * 18}।`),
      d => {
        packets(d, 52, 34, 3, 18, 12, { at: 0.2, hotFrom: 9 });
        d.line([160, 28], [160, 74], { role: 'accent', stroke: 2.5, dash: true, at: 1, dur: 0.3 });
        d.text([30, 58], '3', { size: 15, role: 'primary', at: 0.4 });
        arrow(d, [160, 84], [160, 108], { role: 'accent', at: 1.6 });
        packets(d, 106, 116, 3, 9, 12, { at: 2 });
        packets(d, 106, 152, 3, 9, 12, { at: 2.6, hotFrom: 0 });
        d.text([84, 156], '6', { size: 15, role: 'primary', at: 3 });
        equation(d, `3 × 18 = 6 × 9 = ${6 * 9}`, 3.4);
      },
      ['half', 'double', 'butter'],
    ),
    step(
      'five',
      T(`Halving and doubling makes 5 and 25 easy. 22 × 5 = 11 × 10 = ${22 * 5}, and 25 × 12 = 50 × 6 = ${25 * 12}.`, `आधा और दोगुना करने से 5 और 25 से गुणा आसान। 22 × 5 = 11 × 10 = ${22 * 5}, और 25 × 12 = 50 × 6 = ${25 * 12}।`),
      d => {
        HALVE_DOUBLE.slice(1, 3).forEach(([a, b, c, e], r) => {
          const y = 50 + r * 80;
          const t = 0.2 + r * 1.6;
          box(d, 20, y, 90, 36, `${a} × ${b}`, { at: t, size: 16 });
          arrow(d, [114, y + 18], [150, y + 18], { role: 'accent', at: t + 0.4 });
          box(d, 154, y, 90, 36, `${c} × ${e}`, { at: t + 0.7, size: 16, fill: 'primary', fillOpacity: 0.2 });
          d.text([284, y + 24], `= ${a * b}`, { size: 16, role: 'accent', at: t + 1.1 });
          d.text([132, y - 6], a > c ? T('half, double', 'आधा, दोगुना') : T('double, half', 'दोगुना, आधा'), { size: 12, role: 'accent', at: t + 0.4 });
        });
      },
      ['half', 'double', 'multiplication'],
      askNum(T('Find 16 × 45 by halving and doubling.', '16 × 45 आधा और दोगुना करके ज्ञात करो।'), 16 * 45, [640, 730], 1, T('Half of 16 is 8, double 45 is 90: 8 × 90 = 720.', '16 का आधा 8, 45 का दोगुना 90: 8 × 90 = 720।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The nearest multiple (p. 78-79).

const nearest: Lesson = {
  id: 'c5-maths-ch6-nearest',
  section: 'ways',
  title: T('Use the nearest multiple', 'निकटतम गुणज का उपयोग'),
  steps: [
    step(
      'subtract',
      T(`4 × 19 is 4 × 20 with one column of 4 taken away: 80 − 4 = ${4 * 19}.`, `4 × 19 यानी 4 × 20 में से 4 का एक स्तंभ हटाओ: 80 − 4 = ${4 * 19}।`),
      d => {
        packets(d, 30, 60, 4, 20, 13, { at: 0.2, dashFrom: 19 });
        bracket(d, 30, 288, 54, '20', { at: 1.2, up: true, size: 14 });
        d.text([284, 130], T('− 4', '− 4'), { size: 16, role: 'accent', at: 1.8 });
        equation(d, `4 × 20 − 4 = 80 − 4 = ${4 * 19}`, 2.4);
      },
      ['multiplication', 'subtraction', 'group'],
    ),
    step(
      'add',
      T(`14 × 21 is 14 × 20 and one more column of 14: 280 + 14 = ${14 * 21}.`, `14 × 21 यानी 14 × 20 और 14 का एक स्तंभ और: 280 + 14 = ${14 * 21}।`),
      d => {
        box(d, 40, 40, 200, 140, `14 × 20 = ${14 * 20}`, { at: 0.2, size: 16, fill: 'primary', fillOpacity: 0.2 });
        box(d, 240, 40, 22, 140, '', { at: 1, hot: true });
        d.text([251, 196], '14', { size: 14, role: 'accent', at: 1.2 });
        d.text([30, 116], '14', { size: 15, anchor: 'end', role: 'primary', at: 0.4 });
        equation(d, `280 + 14 = ${14 * 21}`, 1.8);
      },
      ['multiplication', 'addition', 'product'],
      askNum(T('99 × 15 = ?', '99 × 15 = ?'), 99 * 15, [1500, 1515], 0, T('100 × 15 = 1,500, then take away one 15: 1,485.', '100 × 15 = 1,500, फिर एक 15 घटाओ: 1,485।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Splitting numbers: waste and compost (p. 80-81), and two more (p. 82).

export const WASTE = { kgMonth: 35, months: 12 } as const;
export const COMPOST = { kg: 150, rupees: 24 } as const;

const split: Lesson = {
  id: 'c5-maths-ch6-split',
  section: 'split',
  title: T('Split the numbers, then multiply', 'संख्याएँ बाँटो, फिर गुणा करो'),
  steps: [
    step(
      'waste',
      T(`A family makes 35 kg of kitchen waste a month. For a year, 12 × 35: split 12 = 10 + 2 and 35 = 30 + 5. Total ${WASTE.kgMonth * WASTE.months} kg.`, `एक परिवार हर माह 35 कि.ग्रा. रसोई अपशिष्ट बनाता है। 1 वर्ष में 12 × 35: 12 = 10 + 2 और 35 = 30 + 5। कुल ${WASTE.kgMonth * WASTE.months} कि.ग्रा.।`),
      d => areaGrid(d, parts(WASTE.kgMonth), parts(WASTE.months), 0.2),
      ['month', 'year', 'multiplication'],
    ),
    step(
      'rows',
      T(`Or work in two rows: 2 × 35 = 70 and 10 × 35 = 350. Then add: 70 + 350 = ${70 + 350}.`, `या दो पंक्तियों में: 2 × 35 = 70 और 10 × 35 = 350। फिर जोड़ो: 70 + 350 = ${70 + 350}।`),
      d => {
        const [r1, r2] = rows(WASTE.kgMonth, WASTE.months);
        working(d, ['35 × 12', `2 × 35 = ${r1}`, `10 × 35 = ${r2}`, `${r1} + ${r2} = ${WASTE.kgMonth * WASTE.months}`], 0.2, { y: 52, gap: 42 });
      },
      ['multiplication', 'addition', 'total'],
      askNum(T('32 × 8 = ?', '32 × 8 = ?'), 32 * 8, [246, 2416], 2, T('8 × 30 = 240 and 8 × 2 = 16: 240 + 16 = 256.', '8 × 30 = 240 और 8 × 2 = 16: 240 + 16 = 256।')),
    ),
    step(
      'compost',
      T(`They make 150 kg of compost a year, and 1 kg sells for ₹24. Money saved: 150 × 24 = ₹${g(COMPOST.kg * COMPOST.rupees)}.`, `वे हर वर्ष 150 कि.ग्रा. जैविक खाद बनाते हैं, 1 कि.ग्रा. ₹24 की। बचत: 150 × 24 = ₹${g(COMPOST.kg * COMPOST.rupees)}।`),
      d => areaGrid(d, parts(COMPOST.kg), parts(COMPOST.rupees), 0.2),
      ['kilogram', 'multiplication', 'total'],
      askNum(T('69 × 45 = ?', '69 × 45 = ?'), 69 * 45, [3005, 2405], 1, T('5 × 69 = 345 and 40 × 69 = 2,760: 345 + 2,760 = 3,105.', '5 × 69 = 345 और 40 × 69 = 2,760: 345 + 2,760 = 3,105।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The dairy cooperative (p. 83-85).

export const COOP = { villagers: 268, cows: 4, gir: 453, litres: 13, gheeRs: 574, gheeKg: 125 } as const;

const coop: Lesson = {
  id: 'c5-maths-ch6-cooperative',
  section: 'split',
  title: T('The dairy cooperative', 'सहकारी दुग्धशाला'),
  steps: [
    step(
      'cows',
      T(`268 villagers each have at least 4 cows. 4 × 268 = 800 + 240 + 32 = ${g(COOP.villagers * COOP.cows)} cows at least.`, `268 ग्रामीणों में हर एक के पास कम से कम 4 गायें। 4 × 268 = 800 + 240 + 32 = कम से कम ${g(COOP.villagers * COOP.cows)} गायें।`),
      d => {
        const ps = parts(COOP.villagers);
        const lines = ps.map(p => `4 × ${p} = ${g(4 * p)}`);
        working(d, [...lines, `${ps.map(p => g(4 * p)).join(' + ')} = ${g(COOP.villagers * COOP.cows)}`], 0.2, { y: 50, gap: 42 });
      },
      ['cooperative', 'cow', 'multiplication'],
    ),
    step(
      'gir',
      T(`453 Gir cows give 13 litres each a day. 3 × 453 = 1,359 and 10 × 453 = 4,530. Total ${g(COOP.gir * COOP.litres)} litres.`, `453 गिर गायें हर दिन 13-13 लीटर दूध देती हैं। 3 × 453 = 1,359 और 10 × 453 = 4,530। कुल ${g(COOP.gir * COOP.litres)} लीटर।`),
      d => {
        const [r1, r2] = rows(COOP.gir, COOP.litres);
        working(d, ['453 × 13', `3 × 453 = ${g(r1 ?? 0)}`, `10 × 453 = ${g(r2 ?? 0)}`, `${g(r1 ?? 0)} + ${g(r2 ?? 0)} = ${g(COOP.gir * COOP.litres)}`], 0.2, { y: 52, gap: 42 });
      },
      ['milk', 'litre', 'cow'],
      askNum(T('548 × 6 = ?', '548 × 6 = ?'), 548 * 6, [3048, 3280], 0, T('6 × 500 = 3,000, 6 × 40 = 240, 6 × 8 = 48: 3,288.', '6 × 500 = 3,000, 6 × 40 = 240, 6 × 8 = 48: 3,288।')),
    ),
    step(
      'ghee',
      T(`1 kg of ghee sells for ₹574. For 125 kg, multiply by 5, by 20 and by 100, then add: ₹${g(COOP.gheeRs * COOP.gheeKg)}.`, `1 कि.ग्रा. घी ₹574 का। 125 कि.ग्रा. के लिए 5, 20 और 100 से गुणा करो, फिर जोड़ो: ₹${g(COOP.gheeRs * COOP.gheeKg)}।`),
      d => {
        const rs = rows(COOP.gheeRs, COOP.gheeKg);
        const ps = [...parts(COOP.gheeKg)].reverse();
        working(d, [...rs.map((r, i) => `${ps[i]} × 574 = ${g(r)}`), `= ${g(sum(rs))}`], 0.2, { y: 56, gap: 44 });
      },
      ['multiplication', 'kilogram', 'total'],
      askNum(T('574 × 10 = ?', '574 × 10 = ?'), 574 * 10, [574 * 100, 5704], 1, T('Times 10: each digit moves one place left: 5,740.', '10 से गुणा: हर अंक एक स्थान बाईं ओर: 5,740।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Using a product you know (p. 87, 92).

export const KNOWN = { a: 17, b: 23 } as const;

const related: Lesson = {
  id: 'c5-maths-ch6-related',
  section: 'patterns',
  title: T('Use a product you know', 'ज्ञात गुणनफल का उपयोग'),
  steps: [
    step(
      'one-more',
      T(`17 × 23 = 391. One more 17 gives 17 × 24 = 391 + 17 = ${17 * 24}. One more 23 gives 18 × 23 = 391 + 23 = ${18 * 23}.`, `17 × 23 = 391। एक 17 और: 17 × 24 = 391 + 17 = ${17 * 24}। एक 23 और: 18 × 23 = 391 + 23 = ${18 * 23}।`),
      d => {
        box(d, 50, 40, 180, 120, `17 × 23 = ${KNOWN.a * KNOWN.b}`, { at: 0.2, size: 16, fill: 'primary', fillOpacity: 0.2 });
        d.text([40, 106], '17', { size: 15, anchor: 'end', role: 'primary', at: 0.4 });
        d.text([140, 32], '23', { size: 15, role: 'primary', at: 0.4 });
        box(d, 230, 40, 20, 120, '', { at: 1.2, hot: true });
        d.text([258, 106], '+ 17', { size: 14, anchor: 'start', role: 'accent', at: 1.4 });
        box(d, 50, 160, 180, 18, '', { at: 2.2, fill: 'accent', fillOpacity: 0.4 });
        d.text([140, 200], T('+ 23 (one more row)', '+ 23 (एक पंक्ति और)'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['multiplication', 'addition', 'product'],
    ),
    step(
      'near',
      T(`67 × 67 = 4,489, so 67 × 68 = 4,489 + 67 = ${g(67 * 68)}. And 99 × 100 = 9,900, so 99 × 99 = 9,900 − 99 = ${g(99 * 99)}.`, `67 × 67 = 4,489, तो 67 × 68 = 4,489 + 67 = ${g(67 * 68)}। और 99 × 100 = 9,900, तो 99 × 99 = 9,900 − 99 = ${g(99 * 99)}।`),
      d => working(d, ['67 × 67 = 4,489', `67 × 68 = 4,489 + 67 = ${g(67 * 68)}`, '99 × 100 = 9,900', `99 × 99 = 9,900 − 99 = ${g(99 * 99)}`], 0.2, { y: 56, gap: 44, size: 16 }),
      ['product', 'number', 'multiplication'],
      askNum(T('17 × 23 = 391. What is 17 × 22?', '17 × 23 = 391। तो 17 × 22 कितना?'), 17 * 22, [368, 408], 2, T('One 17 fewer: 391 − 17 = 374.', 'एक 17 कम: 391 − 17 = 374।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The king's reward (p. 89). Each count is multiplied once a day for 7 days.

export const REWARD: ReadonlyArray<{ start: number; times: number }> = [
  { start: 5, times: 2 },
  { start: 3, times: 3 },
  { start: 1, times: 5 },
];
export const DAYS = 7;
export const coinsOn = (r: { start: number; times: number }, day: number): number => r.start * r.times ** day;
export const richest = REWARD.reduce((best, r, i) => (coinsOn(r, DAYS) > coinsOn(REWARD[best] ?? r, DAYS) ? i : best), 0);

const reward: Lesson = {
  id: 'c5-maths-ch6-reward',
  section: 'patterns',
  title: T('The king’s reward', 'राजा का पुरस्कार'),
  steps: [
    step(
      'choices',
      T('A king offers three ministers gold. Start with 5 coins and double daily, or 3 and triple daily, or 1 and multiply by 5. Each for 7 days.', 'राजा तीन मंत्रियों को सोना देता है। 5 सिक्के लो और रोज़ दोगुने करो, या 3 लो और तीन गुने, या 1 लो और पाँच गुना। 7 दिनों तक।'),
      d => {
        REWARD.forEach((r, i) => {
          const x = 20 + i * 100;
          const t = 0.2 + i * 0.8;
          box(d, x, 50, 80, 40, T(`minister ${i + 1}`, `मंत्री ${i + 1}`), { at: t, size: 13 });
          d.circle([x + 40, 124], 16, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.3, at: t + 0.3, dur: 0.2 });
          d.text([x + 40, 130], String(r.start), { size: 16, at: t + 0.4 });
          d.text([x + 40, 176], `× ${r.times}`, { size: 18, role: 'primary', at: t + 0.6 });
        });
        equation(d, T('every day for 7 days', '7 दिनों तक हर दिन'), 2.8);
      },
      ['coin', 'double', 'multiply'],
    ),
    step(
      'grow',
      T(`After 7 days: ${g(coinsOn(REWARD[0] ?? { start: 0, times: 0 }, DAYS))}, ${g(coinsOn(REWARD[1] ?? { start: 0, times: 0 }, DAYS))} and ${g(coinsOn(REWARD[2] ?? { start: 0, times: 0 }, DAYS))} coins. The one who started with 1 coin gets the most!`, `7 दिनों बाद: ${g(coinsOn(REWARD[0] ?? { start: 0, times: 0 }, DAYS))}, ${g(coinsOn(REWARD[1] ?? { start: 0, times: 0 }, DAYS))} और ${g(coinsOn(REWARD[2] ?? { start: 0, times: 0 }, DAYS))} सिक्के। 1 सिक्के से शुरू करने वाले को सबसे अधिक!`),
      d => {
        const xs = [40, 120, 200, 280];
        [T('day', 'दिन'), T('×2', '×2'), T('×3', '×3'), T('×5', '×5')].forEach((h, i) => d.text([xs[i] ?? 0, 24], h, { size: 13, role: 'primary', at: 0.2 }));
        d.line([14, 32], [306, 32], { role: 'ink', stroke: 1.5, at: 0.2, dur: 0.3 });
        for (let day = 0; day <= DAYS; day++) {
          const y = 50 + day * 22;
          const t = 0.5 + day * 0.5;
          d.text([xs[0] ?? 0, y], String(day), { size: 12, at: t });
          REWARD.forEach((r, i) => d.text([xs[i + 1] ?? 0, y], g(coinsOn(r, day)), { size: 12, role: day === DAYS ? 'accent' : 'ink', at: t + 0.1 }));
        }
      },
      ['coin', 'multiplication', 'pattern'],
      askAt(T('Who gets the most gold after 7 days?', '7 दिनों बाद सबसे अधिक सोना किसे?'), T(`minister ${richest + 1}`, `मंत्री ${richest + 1}`), [T('minister 1', 'मंत्री 1'), T('minister 2', 'मंत्री 2')], 2, T('1 × 5 seven times is 78,125: far more than 640 or 6,561.', '1 को सात बार 5 से गुणा: 78,125, जो 640 और 6,561 से बहुत अधिक।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Multiplication patterns (p. 90).

export const elevens = (n: number): number => 11 * n;
export const fives = [15, 25, 35, 45, 55] as const;

const patterns: Lesson = {
  id: 'c5-maths-ch6-patterns',
  section: 'patterns',
  title: T('Multiplication patterns', 'गुणन के प्रतिरूप'),
  steps: [
    step(
      'halve-both',
      T(`16 × 44 = 704. Halve one number and double the other: 8 × 88 = 704 still. Halve both: 8 × 22 = ${8 * 22}, a quarter.`, `16 × 44 = 704। एक को आधा, दूसरे को दोगुना: 8 × 88 = 704 ही। दोनों आधे: 8 × 22 = ${8 * 22}, एक चौथाई।`),
      d => {
        box(d, 100, 30, 120, 36, `16 × 44 = ${16 * 44}`, { at: 0.2, size: 16 });
        arrow(d, [130, 70], [80, 112], { role: 'primary', at: 0.8 });
        arrow(d, [190, 70], [240, 112], { role: 'accent', at: 1.8 });
        box(d, 20, 116, 120, 36, `8 × 88 = ${8 * 88}`, { at: 1.2, size: 16, fill: 'primary', fillOpacity: 0.2 });
        box(d, 180, 116, 120, 36, `8 × 22 = ${8 * 22}`, { at: 2.2, size: 16, fill: 'accent', fillOpacity: 0.2 });
        d.text([80, 176], T('same', 'वही'), { size: 14, role: 'primary', at: 1.5 });
        d.text([240, 176], T('704 ÷ 4', '704 ÷ 4'), { size: 14, role: 'accent', at: 2.5 });
      },
      ['half', 'double', 'pattern'],
    ),
    step(
      'elevens',
      T(`To multiply a 2-digit number by 11, keep its digits apart and put their sum between them: 11 × 34 = 3, 3 + 4, 4 = ${elevens(34)}.`, `2 अंकों की संख्या को 11 से गुणा करने के लिए उसके अंक अलग रखो और बीच में उनका योग: 11 × 34 = 3, 3 + 4, 4 = ${elevens(34)}।`),
      d => {
        d.text([160, 40], '11 × 34', { size: 18, at: 0.2 });
        box(d, 70, 70, 56, 44, '3', { at: 0.8, size: 20 });
        box(d, 132, 70, 56, 44, '3 + 4', { at: 1.2, size: 16, hot: true });
        box(d, 194, 70, 56, 44, '4', { at: 0.8, size: 20 });
        equation(d, `11 × 34 = ${elevens(34)}`, 2);
      },
      ['pattern', 'multiplication', 'number'],
      askNum(T('11 × 54 = ?', '11 × 54 = ?'), elevens(54), [549, 5094], 0, T('5, then 5 + 4 = 9, then 4: 594.', '5, फिर 5 + 4 = 9, फिर 4: 594।')),
    ),
    step(
      'fives',
      T('15 × 15 = 225, 25 × 25 = 625, 35 × 35 = 1,225. Multiply the tens digit by the next number, then write 25.', '15 × 15 = 225, 25 × 25 = 625, 35 × 35 = 1,225। दहाई के अंक को अगली संख्या से गुणा करो, फिर 25 लिखो।'),
      d => {
        fives.slice(0, 3).forEach((n, i) => {
          const t = Math.floor(n / 10);
          d.text([30, 60 + i * 50], `${n} × ${n}`, { size: 17, anchor: 'start', at: 0.2 + i * 0.8 });
          d.text([140, 60 + i * 50], `${t} × ${t + 1} = ${t * (t + 1)}`, { size: 15, anchor: 'start', role: 'primary', at: 0.5 + i * 0.8 });
          d.text([290, 60 + i * 50], g(n * n), { size: 17, anchor: 'end', role: 'accent', at: 0.7 + i * 0.8 });
        });
      },
      ['pattern', 'product', 'multiplication'],
      askAt(T('45 × 45 = ?', '45 × 45 = ?'), gs(45 * 45), [gs(1625), gs(2125)], 1, T('4 × 5 = 20, then 25: 2,025.', '4 × 5 = 20, फिर 25: 2,025।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'ways', title: T('Ways to multiply', 'गुणा करने के तरीके'), ref: '6' },
  { id: 'split', title: T('Splitting numbers', 'संख्याओं को बाँटना'), ref: '6' },
  { id: 'patterns', title: T('Patterns and puzzles', 'प्रतिरूप और पहेलियाँ'), ref: '6' },
];

export const CHAPTER_6: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 6,
  topicId: 'class5.maths.6',
  title: chapterTitle(5, 'maths', 6),
  sections: SECTIONS,
  lessons: [order, tens, halve, nearest, split, coop, related, reward, patterns],
};

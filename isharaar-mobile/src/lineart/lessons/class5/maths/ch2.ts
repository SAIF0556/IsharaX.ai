/**
 * Picture lessons for Class 5 Maths, chapter 2: Fractions (भिन्न). Book: Maths Mela, eemm102.pdf / ehmm102.pdf.
 * Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch2-`.
 * Test: __tests__/lineart/class5/maths/chapter2.test.ts.
 *
 * Hindi words are the Hindi book's: भिन्न (feminine, as the book uses it), तुल्य भिन्न, अंश, हर, छायांकित, पूर्ण, भिन्न
 * किट, आधा, चौथाई, एक-तिहाई, पराठा, चिक्की, पिज्जा, संख्या-रेखा, "1 से बड़ी भिन्नें", समान हर, समान अंश. Where the two books
 * name a family member differently (English "Baba", Hindi पिताजी), each language keeps its own book's name.
 * Fractions in pictures and captions are written n/d; every value is computed with the shared Frac helpers.
 */
import type { Draw } from '@/lineart/draw';
import { fractionCircle, fractionLabel } from '@/lineart/gen/fractions';
import { cmpF, fr, fs, ms, sameF, type Frac } from '@/lineart/gen/fractionStrips';
import { numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import { askAt, bi, hop, same } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const T = bi;
const F = (f: Frac): Bi => same(fs(f));

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for fractions.

/** A bar cut into `parts` equal parts, the first `shaded` filled (shading may go past one bar into the next). */
export function bar(d: Draw, x: number, y: number, w: number, h: number, parts: number, shaded: number, o: { at?: number; role?: Role; every?: number; fill?: Role } = {}): void {
  const at = o.at ?? d.t;
  const pw = w / parts;
  for (let i = 0; i < parts; i++) {
    const on = i < shaded;
    d.rect([x + i * pw, y], [x + (i + 1) * pw, y + h], {
      role: o.role ?? 'ink',
      stroke: 2,
      fill: on ? (o.fill ?? 'primary') : undefined,
      fillOpacity: on ? 0.5 : undefined,
      at: at + (on ? 0.2 + i * (o.every ?? 0.15) : 0),
      dur: 0.25,
    });
  }
}

/** A stacked fraction label (n over d). */
function frac(d: Draw, f: Frac, x: number, y: number, o: { at?: number; size?: number; role?: Role } = {}): void {
  fractionLabel(d, f.n, f.d, x, y, { size: o.size ?? 16, role: o.role, at: o.at ?? d.t });
}

/** A number line from 0 to `max` with a tick every 1/den; wholes written below, fractions stacked above. Returns x of a value. */
export function fracLine(d: Draw, den: number, max: number, y: number, at: number, o: { x0?: number; x1?: number; above?: boolean; size?: number } = {}): (v: number) => Pt {
  const nl = numberLine(d, { min: 0, max, step: 1 / den, y, at, x0: o.x0, x1: o.x1, labelEvery: den, label: v => String(Math.round(v)), size: 14 });
  if (o.above !== false) {
    for (let k = 1; k <= max * den; k++) {
      const [x] = nl.at(k / den);
      fractionLabel(d, k, den, x, y - 30, { size: o.size ?? 12, at: at + 0.4 + k * 0.03 });
    }
  }
  return v => nl.at(v);
}

/** A round paratha / pizza: a circle cut into `parts`, the first `shaded` parts filled. */
function roti(d: Draw, c: Pt, r: number, parts: number, shaded: number, at: number, fill: 'primary' | 'accent' | 'glow' | 'tint' = 'accent'): void {
  fractionCircle(d, { cx: c[0], cy: c[1], r, parts, shaded, at, every: 0.2, fill });
}

// ---------------------------------------------------------------------------------------------------
// The same whole (p. 17).

export const CHOC = { big: 240, small: 120 } as const;

const sameWhole: Lesson = {
  id: 'c5-maths-ch2-same-whole',
  section: 'whole',
  title: T('Fractions of the same whole', 'एक ही पूर्ण की भिन्नें'),
  steps: [
    step(
      'chocolates',
      T('Tamanna has a big chocolate and a small one. 1/3 of the big one is more than 1/2 of the small one. Compare the shaded parts.', 'तमन्ना के पास एक बड़ी और एक छोटी चॉकलेट है। बड़ी का 1/3 भाग छोटी के 1/2 भाग से अधिक है। छायांकित भाग देखो।'),
      d => {
        bar(d, 40, 50, CHOC.big, 40, 3, 1, { at: 0.2 });
        bar(d, 40, 130, CHOC.small, 40, 2, 1, { at: 1.2 });
        d.text([286, 76], '1/3', { size: 15, anchor: 'start', at: 0.8, role: 'primary' });
        d.text([180, 156], '1/2', { size: 15, at: 1.8, role: 'primary' });
        d.line([40 + CHOC.big / 3, 94], [40 + CHOC.big / 3, 180], { role: 'accent', stroke: 2, dash: true, at: 2.4 });
        d.text([160, 204], T('big chocolate: 1/3 is longer', 'बड़ी चॉकलेट का 1/3 लंबा है'), { size: 14, role: 'accent', at: 2.8 });
      },
      ['chocolate', 'fraction', 'compare'],
    ),
    step(
      'same',
      T('Now take the same chocolate. 1/2 of it is more than 1/3 of it. To compare fractions, the wholes must be the same.', 'अब एक ही चॉकलेट लो। इसका 1/2 भाग इसके 1/3 भाग से अधिक है। भिन्नों की तुलना के लिए पूर्ण एक जैसे होने चाहिए।'),
      d => {
        bar(d, 40, 50, CHOC.big, 40, 2, 1, { at: 0.2 });
        bar(d, 40, 120, CHOC.big, 40, 3, 1, { at: 1 });
        d.text([286, 76], '1/2', { size: 15, anchor: 'start', at: 0.6, role: 'primary' });
        d.text([286, 146], '1/3', { size: 15, anchor: 'start', at: 1.4, role: 'primary' });
        equation(d, '1/2 > 1/3', 2.2);
      },
      ['fraction', 'greater than', 'equal'],
      askAt(T('To compare two fractions, the wholes must be …', 'दो भिन्नों की तुलना के लिए पूर्ण … होने चाहिए।'), T('the same', 'एक जैसे'), [T('different', 'अलग-अलग'), T('big', 'बड़े')], 0, T('Half of a small thing can be less than a third of a big thing.', 'छोटी चीज़ का आधा, बड़ी चीज़ के एक-तिहाई से कम हो सकता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Playing with a grid (p. 17-18).

export const GRIDS = [
  { name: 'A', cols: 4, rows: 2 },
  { name: 'B', cols: 3, rows: 2 },
  { name: 'C', cols: 4, rows: 3 },
] as const;

const grids: Lesson = {
  id: 'c5-maths-ch2-grid',
  section: 'equivalent',
  title: T('Playing with a grid', 'ग्रिड के साथ खेल'),
  steps: [
    step(
      'shade',
      T('Grid A has 8 squares, B has 6 and C has 12. Shading one square shows 1/8, 1/6 and 1/12.', 'ग्रिड A में 8 वर्ग हैं, B में 6 और C में 12। एक-एक वर्ग छायांकित करने पर 1/8, 1/6 और 1/12 बनते हैं।'),
      d => {
        const cell = 22;
        const xs = [16, 124, 210];
        GRIDS.forEach((gr, k) => {
          const x0 = xs[k] ?? 0;
          d.text([x0 + (gr.cols * cell) / 2, 36], gr.name, { size: 16, at: 0.2 + k * 0.6 });
          for (let r = 0; r < gr.rows; r++)
            for (let c = 0; c < gr.cols; c++) {
              const on = r === 0 && c === 0;
              d.rect([x0 + c * cell, 50 + r * cell], [x0 + (c + 1) * cell, 50 + (r + 1) * cell], { role: 'ink', stroke: 1.5, fill: on ? 'primary' : undefined, fillOpacity: 0.55, at: 0.3 + k * 0.6 + (on ? 0.4 : 0) });
            }
          frac(d, fr(1, gr.cols * gr.rows), x0 + (gr.cols * cell) / 2, 150, { at: 0.9 + k * 0.6 });
        });
      },
      ['grid', 'fraction'],
    ),
    step(
      'third',
      T('Is 1/3 the same as 2/6? Shade 1 of 3 equal parts, and 2 of 6 equal parts of the same strip. They cover the same part.', 'क्या 1/3 और 2/6 बराबर हैं? एक ही पट्टी के 3 में से 1 भाग, और 6 में से 2 भाग छायांकित करो। दोनों बराबर भाग ढकते हैं।'),
      d => {
        bar(d, 40, 50, 240, 36, 3, 1, { at: 0.2 });
        bar(d, 40, 110, 240, 36, 6, 2, { at: 1 });
        d.text([30, 74], '1/3', { size: 15, anchor: 'end', at: 0.6, role: 'primary' });
        d.text([30, 134], '2/6', { size: 15, anchor: 'end', at: 1.4, role: 'primary' });
        d.line([120, 44], [120, 152], { role: 'accent', stroke: 2.5, dash: true, at: 2 });
        equation(d, T('1/3 = 2/6: equivalent fractions', '1/3 = 2/6: तुल्य भिन्न'), 2.4);
      },
      ['equivalent fraction', 'equal'],
      askAt(T('1/3 = ?/6', '1/3 = ?/6'), same(2), [same(1), same(3)], 1, T('Each third is cut into 2 sixths.', 'हर तिहाई के 2 छठे भाग बनते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Fun with the fraction kit (p. 18-19).

export const WALL = [2, 4, 6, 8, 12] as const;
/** Ways to make one whole from kit pieces (p. 19): each entry is a list of [count, denominator]. */
export const WHOLES: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [
    [1, 2],
    [2, 4],
  ],
  [
    [4, 6],
    [4, 12],
  ],
  [
    [1, 2],
    [1, 4],
    [3, 12],
  ],
];
export const totalOf = (w: ReadonlyArray<readonly [number, number]>): Frac => {
  const den = w.reduce((l, [, dd]) => (l % dd === 0 ? l : l * dd), 1);
  return { n: w.reduce((s, [k, dd]) => s + k * (den / dd), 0), d: den };
};
/** How many 1/small pieces fit in 1/big. */
export const fits = (small: number, big: number): number => small / big;

const kit: Lesson = {
  id: 'c5-maths-ch2-kit',
  section: 'equivalent',
  title: T('The fraction kit', 'भिन्न किट'),
  steps: [
    step(
      'circle',
      T('Gurpreet makes a whole with one 1/2 piece and two 1/4 pieces. A 1/2 piece broken into 2 equal parts gives two 1/4 pieces.', 'गुरप्रीत एक 1/2 टुकड़े और दो 1/4 टुकड़ों से एक पूर्ण बनाता है। 1/2 टुकड़े को 2 बराबर भागों में तोड़ने पर दो 1/4 टुकड़े बनते हैं।'),
      d => {
        const c: Pt = [100, 110];
        d.circle(c, 64, { role: 'ink', stroke: 2.5, at: 0.2 });
        d.line([c[0], c[1] - 64], [c[0], c[1] + 64], { role: 'ink', stroke: 2.5, at: 0.6 });
        d.line(c, [c[0] + 64, c[1]], { role: 'ink', stroke: 2.5, at: 1 });
        d.text([c[0] - 32, c[1] + 6], '1/2', { size: 16, role: 'primary', at: 0.8 });
        d.text([c[0] + 32, c[1] - 22], '1/4', { size: 15, role: 'accent', at: 1.2 });
        d.text([c[0] + 32, c[1] + 34], '1/4', { size: 15, role: 'accent', at: 1.4 });
        d.text([240, 90], '1/2 = 2/4', { size: 22, at: 2 });
        d.text([240, 130], T('2 pieces of 1/4', '1/4 के 2 टुकड़े'), { size: 14, role: 'accent', at: 2.4 });
        d.text([240, 150], T('make 1/2', 'मिलकर 1/2'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['fraction', 'half', 'one fourth'],
    ),
    step(
      'wall',
      T('Line up the kit strips. The shaded part is the same in each row: 1/2 = 2/4 = 3/6 = 4/8 = 6/12.', 'किट की पट्टियाँ एक के नीचे एक रखो। हर पंक्ति में छायांकित भाग बराबर है: 1/2 = 2/4 = 3/6 = 4/8 = 6/12।'),
      d => {
        WALL.forEach((den, i) => {
          const y = 26 + i * 32;
          bar(d, 30, y, 220, 24, den, den / 2, { at: 0.2 + i * 0.7, every: 0.05 });
          d.text([262, y + 18], `${den / 2}/${den}`, { size: 15, anchor: 'start', role: 'primary', at: 0.6 + i * 0.7 });
        });
        d.line([140, 20], [140, 184], { role: 'accent', stroke: 2.5, dash: true, at: 4 });
      },
      ['equivalent fractions', 'half'],
      askAt(T('How many 1/12 pieces make 1/3?', '1/3 बनाने में 1/12 के कितने टुकड़े लगेंगे?'), same(fits(12, 3)), [same(3), same(6)], 1, T('12 ÷ 3 = 4, so four 1/12 pieces fill 1/3.', '12 ÷ 3 = 4, तो 1/12 के चार टुकड़े 1/3 को भरते हैं।')),
    ),
    step(
      'wholes',
      T('More ways to make a whole: four 1/6 and four 1/12 pieces. Or 1/2, 1/4 and three 1/12 pieces.', 'पूर्ण बनाने के और तरीके: 1/6 के चार और 1/12 के चार टुकड़े। या 1/2, 1/4 और 1/12 के तीन टुकड़े।'),
      d => {
        const rows = WHOLES.slice(1);
        const W = 236;
        rows.forEach((w, r) => {
          const y = 40 + r * 80;
          let x = 24;
          w.forEach(([k, den], j) => {
            const pw = W / den;
            const start = x;
            for (let i = 0; i < k; i++) {
              d.rect([x, y], [x + pw, y + 34], { role: 'ink', stroke: 2, fill: j % 2 ? 'accent' : 'primary', fillOpacity: 0.45, at: 0.3 + r * 2 + j * 0.6 + i * 0.12, dur: 0.2 });
              x += pw;
            }
            d.text([(start + x) / 2, y + 54], k > 1 ? `${k} × 1/${den}` : `1/${den}`, { size: 13, at: 0.5 + r * 2 + j * 0.6 });
          });
          d.text([266, y + 23], '= 1', { size: 16, anchor: 'start', role: 'accent', at: 1.6 + r * 2 });
        });
      },
      ['fraction', 'piece'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Making equivalent fractions (p. 20-21).

export const THIRDS = [1, 2, 3, 4].map(k => fr(k, 3 * k));
export const TWO_FIFTHS = [1, 2, 10, 20].map(k => fr(2 * k, 5 * k));
export const PAIRS: ReadonlyArray<readonly [Frac, Frac]> = [
  [fr(2, 3), fr(3, 4)],
  [fr(3, 5), fr(6, 10)],
  [fr(4, 12), fr(2, 6)],
  [fr(6, 9), fr(1, 3)],
];
export const BOXES: ReadonlyArray<{ a: Frac; b: Frac; missing: 'n' | 'd' }> = [
  { a: fr(2, 5), b: fr(4, 10), missing: 'n' },
  { a: fr(3, 4), b: fr(12, 16), missing: 'n' },
  { a: fr(4, 7), b: fr(8, 14), missing: 'd' },
  { a: fr(5, 9), b: fr(25, 45), missing: 'd' },
];

/** A rectangle cut into `cols` columns and `rows` rows; the first `shadeCols` columns shaded. */
function cutRect(d: Draw, x: number, y: number, w: number, h: number, cols: number, rows: number, shadeCols: number, at: number): void {
  d.rect([x, y], [x + (w * shadeCols) / cols, y + h], { role: 'ink', stroke: 0.1, fill: 'primary', fillOpacity: 0.45, noStroke: true, at, dur: 0.3 });
  d.rect([x, y], [x + w, y + h], { role: 'ink', stroke: 2, at, dur: 0.3 });
  for (let c = 1; c < cols; c++) d.line([x + (w * c) / cols, y], [x + (w * c) / cols, y + h], { role: 'ink', stroke: 1.5, at, dur: 0.2 });
  for (let r = 1; r < rows; r++) d.line([x, y + (h * r) / rows], [x + w, y + (h * r) / rows], { role: 'accent', stroke: 1.2, at: at + 0.5, dur: 0.2 });
}

const making: Lesson = {
  id: 'c5-maths-ch2-making',
  section: 'equivalent',
  title: T('Making equivalent fractions', 'तुल्य भिन्न बनाना'),
  steps: [
    step(
      'thirds',
      T('Sameer shades 1/3. Then he draws lines across to cut more equal parts. The shaded part stays the same: 1/3 = 2/6 = 3/9 = 4/12.', 'समीर 1/3 भाग छायांकित करता है। फिर आड़ी रेखाएँ खींचकर और बराबर भाग बनाता है। छायांकित भाग वही रहता है: 1/3 = 2/6 = 3/9 = 4/12।'),
      d => {
        THIRDS.forEach((f, k) => {
          const x = 16 + k * 76;
          cutRect(d, x, 40, 60, 90, 3, k + 1, 1, 0.3 + k * 0.8);
          frac(d, f, x + 30, 160, { at: 0.8 + k * 0.8 });
        });
      },
      ['equivalent fractions', 'fraction'],
    ),
    step(
      'pattern',
      T('See the pattern: multiply the top and the bottom by the same number. 2/5 = 4/10 = 20/50 = 40/100.', 'प्रतिरूप देखो: अंश और हर दोनों को एक ही संख्या से गुणा करो। 2/5 = 4/10 = 20/50 = 40/100।'),
      d => {
        TWO_FIFTHS.slice(0, 3).forEach((f, k) => {
          const x = 24 + k * 100;
          cutRect(d, x, 34, 75, 90, 5, f.d / 5, 2, 0.3 + k * 0.9);
          frac(d, f, x + 37, 152, { at: 0.8 + k * 0.9 });
        });
        equation(d, `2/5 = ${TWO_FIFTHS.map(fs).slice(1).join(' = ')}`, 3.2);
      },
      ['numerator', 'denominator', 'pattern'],
      askAt(T('Which fraction is equivalent to 1/3?', 'कौन-सी भिन्न 1/3 के तुल्य है?'), F(fr(5, 15)), [F(fr(5, 13)), F(fr(3, 10))], 2, T('1 × 5 = 5 and 3 × 5 = 15.', '1 × 5 = 5 और 3 × 5 = 15।')),
    ),
    step(
      'pairs',
      T('Which pairs are equivalent? Compare the strips. 3/5 = 6/10 and 4/12 = 2/6. But 2/3 is not 3/4, and 6/9 is not 1/3.', 'कौन-से जोड़े तुल्य हैं? पट्टियाँ मिलाओ। 3/5 = 6/10 और 4/12 = 2/6। पर 2/3 और 3/4 बराबर नहीं, 6/9 और 1/3 भी नहीं।'),
      d => {
        PAIRS.forEach(([a, b], k) => {
          const x = 14 + (k % 2) * 154;
          const y = 30 + Math.floor(k / 2) * 86;
          bar(d, x + 30, y, 110, 16, a.d, a.n, { at: 0.3 + k * 0.8, every: 0.03 });
          bar(d, x + 30, y + 24, 110, 16, b.d, b.n, { at: 0.5 + k * 0.8, every: 0.03 });
          d.text([x + 26, y + 13], fs(a), { size: 12, anchor: 'end', at: 0.3 + k * 0.8 });
          d.text([x + 26, y + 37], fs(b), { size: 12, anchor: 'end', at: 0.5 + k * 0.8 });
          d.text([x + 85, y + 64], sameF(a, b) ? T('equal', 'बराबर') : T('not equal', 'बराबर नहीं'), { size: 13, role: sameF(a, b) ? 'accent' : 'ink', at: 1 + k * 0.8 });
        });
      },
      ['equivalent fraction', 'compare'],
      askAt(
        T(`${fs(BOXES[2]?.a ?? fr(4, 7))} = 8/?`, `${fs(BOXES[2]?.a ?? fr(4, 7))} = 8/?`),
        same(BOXES[2]?.b.d ?? 14),
        [same(11), same(28)],
        0,
        T('4 × 2 = 8, so 7 × 2 = 14.', '4 × 2 = 8, तो 7 × 2 = 14।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Comparing: same denominator, same numerator (p. 22-23).

export const CHIKKI = { sevi: fr(1, 3), shami: fr(2, 3) } as const;
export const PARATHA_EATEN = { sevi: fr(4, 6), shami: fr(4, 5) } as const;

const compare: Lesson = {
  id: 'c5-maths-ch2-compare',
  section: 'compare',
  title: T('Who ate more?', 'किसने अधिक खाया?'),
  steps: [
    step(
      'same-den',
      T('Sevi and Shami share a chikki. Sevi eats 1/3 and Shami eats 2/3. 2 pieces of 1/3 are more than 1 piece, so Shami ate more.', 'सेवी और शमी एक चिक्की बाँटते हैं। सेवी 1/3 खाती है और शमी 2/3। 1/3 के 2 टुकड़े 1 टुकड़े से अधिक हैं, तो शमी ने अधिक खाया।'),
      d => {
        bar(d, 40, 60, 240, 50, 3, 0, { at: 0.2 });
        d.rect([40, 60], [120, 110], { role: 'primary', stroke: 3.5, fill: 'primary', fillOpacity: 0.5, at: 0.8 });
        d.rect([120, 60], [280, 110], { role: 'accent', stroke: 3.5, dash: true, fill: 'accent', fillOpacity: 0.4, at: 1.4 });
        d.text([80, 134], T('Sevi 1/3', 'सेवी 1/3'), { size: 15, role: 'primary', at: 0.9 });
        d.text([200, 134], T('Shami 2/3', 'शमी 2/3'), { size: 15, role: 'accent', at: 1.5 });
        equation(d, `${fs(CHIKKI.shami)} > ${fs(CHIKKI.sevi)}`, 2.2);
      },
      ['fraction', 'compare', 'greater than'],
      askAt(T('Which is bigger: 3/8 or 7/8?', 'कौन-सी बड़ी है: 3/8 या 7/8?'), same('7/8'), [same('3/8')], 1, T('Same size pieces: 7 pieces are more than 3.', 'टुकड़े एक जैसे हैं: 7 टुकड़े 3 से अधिक हैं।')),
    ),
    step(
      'same-num',
      T('Sevi ate 4/6 of a paratha and Shami ate 4/5. Both ate 4 pieces. A 1/6 piece is smaller than a 1/5 piece, so 4/6 < 4/5.', 'सेवी ने 4/6 पराठा खाया और शमी ने 4/5। दोनों ने 4 टुकड़े खाए। 1/6 का टुकड़ा 1/5 के टुकड़े से छोटा है, तो 4/6 < 4/5।'),
      d => {
        roti(d, [90, 96], 56, 6, 4, 0.2);
        roti(d, [230, 96], 56, 5, 4, 1.4);
        d.text([90, 176], T('Sevi 4/6', 'सेवी 4/6'), { size: 15, at: 1.2 });
        d.text([230, 176], T('Shami 4/5', 'शमी 4/5'), { size: 15, at: 2.4 });
        equation(d, `${fs(PARATHA_EATEN.sevi)} < ${fs(PARATHA_EATEN.shami)}`, 3);
      },
      ['paratha', 'less than', 'piece'],
      askAt(T('Which is bigger: 3/8 or 3/7?', 'कौन-सी बड़ी है: 3/8 या 3/7?'), same('3/7'), [same('3/8')], 0, T('A 1/7 piece is bigger than a 1/8 piece.', '1/7 का टुकड़ा 1/8 के टुकड़े से बड़ा है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Fractions greater than 1: parathas in halves and fourths (p. 24-27).

export const HALVES: ReadonlyArray<{ who: Bi; pieces: number }> = [
  { who: T('Maa', 'माँ'), pieces: 5 },
  { who: T('Radhika', 'राधिका'), pieces: 6 },
  { who: T('Dadiji', 'दादीजी'), pieces: 7 },
];
export const HALVES_2: ReadonlyArray<{ who: Bi; pieces: number }> = [
  { who: T('Raman', 'रमन'), pieces: 6 },
  { who: T('Dadaji', 'दादाजी'), pieces: 7 },
  { who: T('Baba', 'पिताजी'), pieces: 5 },
];
export const DADAJI_FOURTHS = 9;
export const FOURTHS: ReadonlyArray<{ who: Bi; pieces: number }> = [
  { who: T('Raman', 'रमन'), pieces: 7 },
  { who: T('Radhika', 'राधिका'), pieces: 6 },
  { who: T('Maa', 'माँ'), pieces: 8 },
  { who: T('Dadiji', 'दादीजी'), pieces: 10 },
  { who: T('Baba', 'पिताजी'), pieces: 12 },
];
/** Parathas made on the "fourths" day: Dadaji's 9 pieces and the five plates after it. */
export const fourthsDayTotal = fr(DADAJI_FOURTHS + FOURTHS.reduce((s, p) => s + p.pieces, 0), 4);

/** Whole parathas for `pieces` pieces of 1/den: full circles first, then one part-circle. */
function parathas(d: Draw, pieces: number, den: number, y: number, at: number, r = 30): void {
  const n = Math.ceil(pieces / den);
  const gap = Math.min(80, 300 / n);
  const x0 = 160 - ((n - 1) * gap) / 2;
  for (let i = 0; i < n; i++) roti(d, [x0 + i * gap, y], r, den, Math.min(den, pieces - i * den), at + i * 0.8);
}

const halves: Lesson = {
  id: 'c5-maths-ch2-halves',
  section: 'greater',
  title: T('Parathas cut in halves', 'आधे-आधे कटे पराठे'),
  steps: [
    step(
      'maa',
      T(`Maa takes 5 pieces of 1/2 paratha. 2 halves make 1 paratha. So 5 halves make 2 parathas and 1/2 more: ${ms(fr(5, 2))} parathas.`, `माँ 1/2 पराठे के 5 टुकड़े लेती हैं। 2 आधे मिलकर 1 पराठा। तो 5 आधे यानी 2 पराठे और 1/2: ${ms(fr(5, 2))} पराठे।`),
      d => {
        parathas(d, 5, 2, 80, 0.2, 34);
        d.text([160, 150], '1/2 + 1/2 + 1/2 + 1/2 + 1/2', { size: 16, at: 2.8 });
        equation(d, T(`5/2 = 2 + 1/2 = ${ms(fr(5, 2))} parathas`, `5/2 = 2 + 1/2 = ${ms(fr(5, 2))} पराठे`), 3.4);
      },
      ['paratha', 'half', 'mixed fraction'],
    ),
    step(
      'line',
      T('On a number line, cut each 1 into 2 equal parts. Five jumps of 1/2 reach 5/2, which is 2 1/2.', 'संख्या-रेखा पर हर 1 को 2 बराबर भागों में बाँटो। 1/2 की पाँच छलाँगें 5/2 तक पहुँचती हैं, यानी 2 1/2।'),
      d => {
        const at = fracLine(d, 2, 3, 150, 0.2);
        for (let k = 0; k < 5; k++) hop(d, at(k / 2), at((k + 1) / 2), { at: 1.2 + k * 0.5, height: 16 });
        d.circle(at(5 / 2), 7, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 4, dur: 0.2 });
        d.text([at(5 / 2)[0], 96], '2 1/2', { size: 16, role: 'accent', at: 4.2 });
      },
      ['number line', 'half'],
    ),
    step(
      'family',
      T('Count halves for each person. 6 halves make 3 parathas. 7 halves make 3 1/2.', 'हर व्यक्ति के आधे गिनो। 6 आधे मिलकर 3 पराठे। 7 आधे मिलकर 3 1/2।'),
      d => {
        [...HALVES, ...HALVES_2].forEach((p, i) => {
          const y = 30 + i * 28;
          d.text([30, y + 5], p.who, { size: 14, anchor: 'start', at: 0.3 + i * 0.6 });
          d.text([170, y + 5], T(`${p.pieces} halves`, `${p.pieces} आधे`), { size: 14, at: 0.4 + i * 0.6 });
          d.text([260, y + 5], T(`${ms(fr(p.pieces, 2))}`, `${ms(fr(p.pieces, 2))}`), { size: 16, role: 'accent', at: 0.6 + i * 0.6 });
        });
        d.text([260, 204], T('parathas', 'पराठे'), { size: 13, role: 'accent', at: 4 });
      },
      ['family', 'paratha', 'half'],
      askAt(T('Dadiji ate 7 pieces of 1/2 paratha. How many parathas?', 'दादीजी ने 1/2 पराठे के 7 टुकड़े खाए। कितने पराठे?'), same(ms(fr(7, 2))), [same('7'), same('2 1/2')], 2, T('6 halves make 3, and 1 half is left.', '6 आधे मिलकर 3, और 1 आधा बचा।')),
    ),
  ],
};

const fourths: Lesson = {
  id: 'c5-maths-ch2-fourths',
  section: 'greater',
  title: T('Parathas cut in fourths', 'चौथाई में कटे पराठे'),
  steps: [
    step(
      'dadaji',
      T(`Another day each paratha is cut into 4. Dadaji eats 9 pieces of 1/4. 4 fourths make 1, so 9/4 = 2 + 1/4 = ${ms(fr(DADAJI_FOURTHS, 4))}.`, `अगले दिन हर पराठा 4 भागों में कटा। दादाजी 1/4 के 9 टुकड़े खाते हैं। 4 चौथाई मिलकर 1, तो 9/4 = 2 + 1/4 = ${ms(fr(DADAJI_FOURTHS, 4))}।`),
      d => {
        parathas(d, DADAJI_FOURTHS, 4, 70, 0.2, 32);
        const at = fracLine(d, 4, 3, 172, 2.6, { above: false });
        hop(d, at(0), at(DADAJI_FOURTHS / 4), { at: 3.6, height: 26, label: '9/4', size: 14 });
        d.text([at(DADAJI_FOURTHS / 4)[0], 206], `${ms(fr(DADAJI_FOURTHS, 4))}`, { size: 15, role: 'accent', at: 4.2 });
      },
      ['quarter', 'paratha', 'mixed fraction'],
    ),
    step(
      'table',
      T(`Everyone’s pieces of 1/4, as parathas. With Dadaji’s 9, that day they ate ${fourthsDayTotal.n} fourths: ${ms(fourthsDayTotal)} parathas.`, `सबके 1/4 वाले टुकड़े, पराठों में। दादाजी के 9 मिलाकर, उस दिन ${fourthsDayTotal.n} चौथाई खाए गए: ${ms(fourthsDayTotal)} पराठे।`),
      d => {
        FOURTHS.forEach((p, i) => {
          const y = 34 + i * 30;
          d.text([30, y + 5], p.who, { size: 14, anchor: 'start', at: 0.3 + i * 0.6 });
          d.text([160, y + 5], `${p.pieces}/4`, { size: 15, at: 0.4 + i * 0.6 });
          d.text([250, y + 5], ms(fr(p.pieces, 4)), { size: 16, role: 'accent', at: 0.6 + i * 0.6 });
        });
        equation(d, T(`9 + 7 + 6 + 8 + 10 + 12 = ${fourthsDayTotal.n} fourths`, `9 + 7 + 6 + 8 + 10 + 12 = ${fourthsDayTotal.n} चौथाई`), 3.6);
      },
      ['quarter', 'family'],
      askAt(T('Maa ate 8 pieces of 1/4. How many parathas?', 'माँ ने 1/4 के 8 टुकड़े खाए। कितने पराठे?'), same(ms(fr(8, 4))), [same('8'), same('4')], 0, T('4 fourths make 1, so 8 fourths make 2.', '4 चौथाई मिलकर 1, तो 8 चौथाई मिलकर 2।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pizza slices (p. 27-28).

export const PIZZA = { pizzas: 2, slices: 3 } as const;
export const ramanShare = fr(3, PIZZA.slices);
export const radhikaAfter = fr(4, PIZZA.slices);
export const ramanAfter = fr(2, PIZZA.slices);

const pizza: Lesson = {
  id: 'c5-maths-ch2-pizza',
  section: 'greater',
  title: T('Sharing pizza slices', 'पिज्जा के भाग बाँटना'),
  steps: [
    step(
      'share',
      T('6 family members share 2 pizzas cut into 3 slices each. Dadiji and Dadaji give their slices to Raman. Raman has 3/3 = 1 pizza.', 'परिवार के 6 सदस्य 2 पिज्जा बाँटते हैं, हर एक के 3 भाग। दादीजी और दादाजी अपने भाग रमन को देते हैं। रमन के पास 3/3 = 1 पिज्जा।'),
      d => {
        roti(d, [90, 90], 56, 3, 3, 0.2, 'primary');
        roti(d, [230, 90], 56, 3, 3, 1, 'accent');
        d.text([90, 166], T('Raman', 'रमन'), { size: 14, role: 'primary', at: 1.8 });
        d.text([90, 186], '1/3 + 1/3 + 1/3', { size: 13, at: 1.9 });
        d.text([230, 166], T('Radhika', 'राधिका'), { size: 14, role: 'accent', at: 2.2 });
        d.text([230, 186], '1/3 + 1/3 + 1/3', { size: 13, at: 2.3 });
        equation(d, T('3/3 = 1 pizza each', 'हर एक को 3/3 = 1 पिज्जा'), 2.8);
      },
      ['pizza', 'slice', 'family'],
    ),
    step(
      'give',
      T(`Raman eats only 2 slices and gives 1 to Radhika. Radhika now has 4/3 = ${ms(radhikaAfter)} pizza. Raman ate ${fs(ramanAfter)}.`, `रमन केवल 2 भाग खा पाता है और 1 भाग राधिका को देता है। अब राधिका के पास 4/3 = ${ms(radhikaAfter)} पिज्जा। रमन ने ${fs(ramanAfter)} खाया।`),
      d => {
        const at = fracLine(d, 3, 2, 150, 0.2);
        for (let k = 0; k < radhikaAfter.n; k++) hop(d, at(k / 3), at((k + 1) / 3), { at: 1.2 + k * 0.5, height: 16, role: k === 3 ? 'accent' : 'primary' });
        d.circle(at(4 / 3), 7, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 3.4, dur: 0.2 });
        d.text([at(4 / 3)[0], 96], `4/3 = ${ms(radhikaAfter)}`, { size: 16, role: 'accent', at: 3.6 });
        d.text([160, 204], T('Radhika’s pizza', 'राधिका का पिज्जा'), { size: 14, at: 3.8 });
      },
      ['pizza', 'number line', 'sister'],
      askAt(T('How much pizza does Radhika have now?', 'अब राधिका के पास कितना पिज्जा है?'), same(ms(radhikaAfter)), [same('1'), same(fs(ramanAfter))], 1, T('3 slices make 1 pizza, and 1 more slice is 1/3.', '3 भाग मिलकर 1 पिज्जा, और 1 भाग और यानी 1/3।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Comparing with 1 and with 1/2 (p. 28-30).

export const MORE_THAN_ONE = [fr(9, 4), fr(11, 4), fr(7, 5), fr(13, 12)] as const;
export const LESS_THAN_ONE = [fr(7, 9), fr(3, 4), fr(2, 5), fr(5, 12)] as const;
export const ONE_REF = { sevi: fr(7, 8), shami: fr(8, 6) } as const;
export const HALF_REF = { sevi: fr(5, 8), shami: fr(3, 6) } as const;
export const isHalf = (f: Frac): boolean => sameF(f, fr(1, 2));

const withOne: Lesson = {
  id: 'c5-maths-ch2-with-one',
  section: 'reference',
  title: T('Comparing with 1', '1 से तुलना'),
  steps: [
    step(
      'paratha',
      T('Sevi ate 7/8 of a paratha and Shami ate 8/6. 7/8 is less than 1 whole. 8/6 is more than 1 whole. So 7/8 < 8/6.', 'सेवी ने 7/8 पराठा खाया और शमी ने 8/6। 7/8, 1 पूर्ण से कम है। 8/6, 1 पूर्ण से अधिक है। तो 7/8 < 8/6।'),
      d => {
        bar(d, 30, 44, 130, 30, 8, 7, { at: 0.2, every: 0.08 });
        d.text([174, 66], T('Sevi 7/8', 'सेवी 7/8'), { size: 15, anchor: 'start', at: 1 });
        bar(d, 30, 112, 130, 30, 6, 6, { at: 1.4, every: 0.08 });
        bar(d, 170, 112, 130, 30, 6, 2, { at: 2.2, every: 0.08 });
        d.text([165, 170], T('Shami 8/6 = 1 + 2/6', 'शमी 8/6 = 1 + 2/6'), { size: 15, at: 2.8 });
        d.line([165, 34], [165, 150], { role: 'accent', stroke: 2.5, dash: true, at: 3 });
        d.text([165, 28], T('1 whole', '1 पूर्ण'), { size: 12, role: 'accent', at: 3 });
        equation(d, `${fs(ONE_REF.sevi)} < 1 < ${fs(ONE_REF.shami)}`, 3.4);
      },
      ['paratha', 'compare', 'less than'],
    ),
    step(
      'rule',
      T('When the top number is bigger than the bottom number, the fraction is more than 1. When it is smaller, the fraction is less than 1.', 'जब अंश हर से बड़ा हो, तो भिन्न 1 से बड़ी होती है। जब अंश हर से छोटा हो, तो भिन्न 1 से छोटी होती है।'),
      d => {
        d.text([80, 34], T('less than 1', '1 से छोटी'), { size: 15, role: 'primary', at: 0.2 });
        d.text([240, 34], T('more than 1', '1 से बड़ी'), { size: 15, role: 'accent', at: 0.2 });
        d.line([160, 20], [160, 196], { role: 'grid', stroke: 1.5, at: 0.2 });
        LESS_THAN_ONE.forEach((f, i) => frac(d, f, 50 + (i % 2) * 60, 74 + Math.floor(i / 2) * 64, { at: 0.6 + i * 0.4, role: 'primary' }));
        MORE_THAN_ONE.forEach((f, i) => frac(d, f, 210 + (i % 2) * 60, 74 + Math.floor(i / 2) * 64, { at: 2.4 + i * 0.4, role: 'accent' }));
      },
      ['fraction', 'numerator', 'denominator'],
      askAt(T('Which is bigger: 8/7 or 9/15?', 'कौन-सी बड़ी है: 8/7 या 9/15?'), same('8/7'), [same('9/15')], 1, T('8/7 is more than 1. 9/15 is less than 1.', '8/7, 1 से बड़ी है। 9/15, 1 से छोटी है।')),
    ),
  ],
};

const withHalf: Lesson = {
  id: 'c5-maths-ch2-with-half',
  section: 'reference',
  title: T('Comparing with 1/2', '1/2 से तुलना'),
  steps: [
    step(
      'half',
      T('Half of 8 parts is 4 parts, so 4/8 = 1/2. Half of 6 parts is 3 parts, so 3/6 = 1/2.', '8 भागों का आधा 4 भाग, तो 4/8 = 1/2। 6 भागों का आधा 3 भाग, तो 3/6 = 1/2।'),
      d => {
        bar(d, 50, 50, 220, 34, 8, 4, { at: 0.2, every: 0.1 });
        bar(d, 50, 120, 220, 34, 6, 3, { at: 1.2, every: 0.1 });
        d.text([40, 73], '4/8', { size: 15, anchor: 'end', at: 0.8 });
        d.text([40, 143], '3/6', { size: 15, anchor: 'end', at: 1.8 });
        d.line([160, 40], [160, 166], { role: 'accent', stroke: 2.5, dash: true, at: 2.2 });
        equation(d, '4/8 = 1/2 = 3/6', 2.6);
      },
      ['half', 'equal'],
    ),
    step(
      'compare',
      T('Sevi ate 5/8 and Shami ate 3/6. 3/6 is exactly half. 5/8 is more than half. So 5/8 > 3/6.', 'सेवी ने 5/8 खाया और शमी ने 3/6। 3/6 ठीक आधा है। 5/8 आधे से अधिक है। तो 5/8 > 3/6।'),
      d => {
        bar(d, 50, 50, 220, 34, 8, 5, { at: 0.2, every: 0.1 });
        bar(d, 50, 120, 220, 34, 6, 3, { at: 1.2, every: 0.1 });
        d.text([40, 73], T('Sevi', 'सेवी'), { size: 14, anchor: 'end', at: 0.8 });
        d.text([40, 143], T('Shami', 'शमी'), { size: 14, anchor: 'end', at: 1.8 });
        d.line([160, 40], [160, 166], { role: 'accent', stroke: 2.5, dash: true, at: 2.2 });
        d.text([160, 184], T('half', 'आधा'), { size: 13, role: 'accent', at: 2.2 });
        equation(d, `${fs(HALF_REF.sevi)} > ${fs(HALF_REF.shami)}`, 2.8);
      },
      ['half', 'greater than', 'compare'],
      askAt(T('Is 7/12 less than, equal to or more than 1/2?', '7/12, 1/2 से छोटी है, बराबर है या बड़ी?'), T('More than 1/2', '1/2 से बड़ी'), [T('Less than 1/2', '1/2 से छोटी'), T('Equal to 1/2', '1/2 के बराबर')], 2, T('Half of 12 is 6, and 7 is more than 6.', '12 का आधा 6 है, और 7, 6 से अधिक है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Try this: 16 ants of 1/4 cm (p. 31).

export const ANTS = { count: 16, length: fr(1, 4) } as const;
export const antsLength = fr(ANTS.count * ANTS.length.n, ANTS.length.d);

function ant(d: Draw, x: number, y: number, w: number, at: number): void {
  d.circle([x + w * 0.2, y], w * 0.14, { role: 'ink', fill: 'ink', fillOpacity: 0.8, stroke: 1, at, dur: 0.1 });
  d.circle([x + w * 0.45, y], w * 0.12, { role: 'ink', fill: 'ink', fillOpacity: 0.8, stroke: 1, at, dur: 0.1 });
  d.circle([x + w * 0.72, y], w * 0.18, { role: 'ink', fill: 'ink', fillOpacity: 0.8, stroke: 1, at, dur: 0.1 });
}

const ants: Lesson = {
  id: 'c5-maths-ch2-ants',
  section: 'try',
  title: T('Ants in a line', 'एक रेखा में चींटियाँ'),
  steps: [
    step(
      'one',
      T('One ant is 1/4 cm long. On a ruler line, 4 ants fill 1 cm.', 'एक चींटी 1/4 से.मी. लंबी है। रेखा पर 4 चींटियाँ मिलकर 1 से.मी. भरती हैं।'),
      d => {
        const at = fracLine(d, 4, 1, 150, 0.2, { x0: 60, x1: 260, above: false });
        for (let k = 0; k < 4; k++) {
          ant(d, at(k / 4)[0], 134, 50, 1 + k * 0.4);
          fractionLabel(d, 1, 4, at(k / 4)[0] + 25, 96, { size: 12, at: 1.1 + k * 0.4 });
        }
        d.text([160, 62], T('each ant: 1/4 cm', 'हर चींटी: 1/4 से.मी.'), { size: 14, at: 0.6 });
        d.text([160, 194], T('1 cm', '1 से.मी.'), { size: 15, role: 'accent', at: 2.8 });
      },
      ['ant', 'length', 'centimetre'],
    ),
    step(
      'sixteen',
      T(`16 ants walk in a line. 16 quarters of a cm make ${antsLength.n}/4 = ${ms(antsLength)} cm.`, `16 चींटियाँ एक रेखा में चलती हैं। एक से.मी. के 16 चौथाई यानी ${antsLength.n}/4 = ${ms(antsLength)} से.मी.।`),
      d => {
        const at = fracLine(d, 4, 4, 150, 0.2, { above: false });
        for (let k = 0; k < ANTS.count; k++) ant(d, at(k / 4)[0], 140, 16.5, 0.8 + k * 0.15);
        d.text([160, 194], T('cm', 'से.मी.'), { size: 13, role: 'primary', at: 0.6 });
        equation(d, T(`16 × 1/4 = 16/4 = ${ms(antsLength)} cm`, `16 × 1/4 = 16/4 = ${ms(antsLength)} से.मी.`), 3.6);
      },
      ['ant', 'length'],
      askAt(T('How long is the line of 16 ants?', '16 चींटियों की पंक्ति कितनी लंबी है?'), T(`${ms(antsLength)} cm`, `${ms(antsLength)} से.मी.`), [T('16 cm', '16 से.मी.'), T('2 cm', '2 से.मी.')], 2, T('4 ants make 1 cm, and 16 = 4 × 4.', '4 चींटियाँ = 1 से.मी., और 16 = 4 × 4।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'whole', title: T('The same whole', 'एक ही पूर्ण'), ref: '2' },
  { id: 'equivalent', title: T('Equivalent fractions', 'तुल्य भिन्न'), ref: '2' },
  { id: 'compare', title: T('Comparing fractions', 'भिन्नों की तुलना'), ref: '2' },
  { id: 'greater', title: T('Fractions greater than 1', '1 से बड़ी भिन्नें'), ref: '2' },
  { id: 'reference', title: T('Comparing with 1 and 1/2', '1 और 1/2 से तुलना'), ref: '2' },
  { id: 'try', title: T('Try this', 'प्रयास करें'), ref: '2' },
];

/** Sorted list helper for the test: the comparisons the lessons show. */
export const COMPARISONS = {
  chikki: cmpF(CHIKKI.shami, CHIKKI.sevi),
  paratha: cmpF(PARATHA_EATEN.sevi, PARATHA_EATEN.shami),
  one: cmpF(ONE_REF.sevi, ONE_REF.shami),
  half: cmpF(HALF_REF.sevi, HALF_REF.shami),
};

export const CHAPTER_2: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 2,
  topicId: 'class5.maths.2',
  title: chapterTitle(5, 'maths', 2),
  sections: SECTIONS,
  lessons: [sameWhole, grids, kit, making, compare, halves, fourths, pizza, withOne, withHalf, ants],
};

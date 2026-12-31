/**
 * Picture lessons for Class 4 Maths, chapter 6: Measuring Length (लंबाई मापन). Book: Maths Mela, demm106.pdf /
 * dhmm106.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c4-maths-ch6-`.
 * Test: __tests__/lineart/class4/maths/chapter6.test.ts.
 *
 * Hindi words are the Hindi book's: लंबाई, ऊँचाई, चौड़ाई, गहराई, मीटर (मी.), सेंटीमीटर (से.मी.), मापक (स्केल),
 * मापन फीता, परिमाप, सीमा. Names: अश्विन, रामू, शामू, पिंकी, सोनू, भोला.
 * The book's animal and bus lengths (whale about 30 m = 2 buses, crocodile about 6 m = 6 bats, ostrich 3 m) are read
 * from its picture. The dot-grid shapes are my own, except the 10 cm example whose sides the book labels.
 */
import type { Draw } from '@/lineart/draw';
import { front } from '@/lineart/gen/figures';
import { arrow, askAt, bi, same } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

export const CM_PER_M = 100;
export const toCm = (m: number, cm = 0): number => m * CM_PER_M + cm;
export const mAndCm = (cm: number): readonly [number, number] => [Math.floor(cm / CM_PER_M), cm % CM_PER_M];
/** A length with its unit, in each language's own short form. */
export const mT = (x: number | string): Bi => bi(`${x} m`, `${x} मी.`);
export const cmT = (x: number | string): Bi => bi(`${x} cm`, `${x} से.मी.`);
export const mCmText = (cm: number): Bi => {
  const [m, c] = mAndCm(cm);
  return bi(`${m} m ${c} cm`, `${m} मी. ${c} से.मी.`);
};

/** A two-headed measuring arrow from a to b with a label beside its middle. */
export function span(d: Draw, a: Pt, b: Pt, label: string | Bi, at: number, o: { role?: 'ink' | 'accent' | 'primary'; dx?: number; dy?: number; size?: number } = {}): void {
  const role = o.role ?? 'accent';
  arrow(d, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], a, { at, role, stroke: 2 });
  arrow(d, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b, { at, role, stroke: 2 });
  d.text([(a[0] + b[0]) / 2 + (o.dx ?? 0), (a[1] + b[1]) / 2 + (o.dy ?? -8)], label, { size: o.size ?? 14, role, at: at + 0.3 });
}

/**
 * A scale lying along x from `x0`, `px` pixels per cm, numbered from `from` to `to`. `reversed` numbers it right to
 * left (a scale turned round). Returns where a reading sits.
 */
export function scale(d: Draw, x0: number, y: number, px: number, from: number, to: number, at: number, reversed = false): (v: number) => number {
  const n = to - from;
  const xs = (v: number) => (reversed ? x0 + (to - v) * px : x0 + (v - from) * px);
  d.rect([x0 - 6, y], [x0 + n * px + 6, y + 30], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.25, at });
  for (let v = from; v <= to; v++) {
    d.line([xs(v), y], [xs(v), y + 12], { role: 'ink', stroke: 1.5, at: at + 0.1 });
    d.text([xs(v), y + 26], String(v), { size: 12, at: at + 0.2 });
    if (v < to) d.line([xs(v + 0.5), y], [xs(v + 0.5), y + 6], { role: 'ink', stroke: 1, at: at + 0.1 });
  }
  return xs;
}

// ---------------------------------------------------------------------------------------------------
// Words for length (p. 80).

const words: Lesson = {
  id: 'c4-maths-ch6-words',
  section: 'metre',
  title: bi('Height, breadth and depth', 'ऊँचाई, चौड़ाई और गहराई'),
  steps: [
    step(
      'door',
      bi('A door’s height tells how tall it is. Its breadth tells how wide it is. Both are lengths.', 'दरवाजे की ऊँचाई बताती है कि वह कितना ऊँचा है। चौड़ाई बताती है कि वह कितना चौड़ा है। दोनों लंबाइयाँ हैं।'),
      d => {
        d.rect([110, 30], [200, 200], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.3, at: 0.1 });
        d.circle([188, 120], 4, { role: 'ink', stroke: 2, at: 0.3 });
        span(d, [90, 30], [90, 200], bi('height', 'ऊँचाई'), 0.6, { dx: -34, dy: 4 });
        span(d, [110, 216], [200, 216], bi('breadth', 'चौड़ाई'), 1.2, { dy: 18 });
      },
      ['height', 'wide', 'length'],
    ),
    step(
      'well',
      bi('How far down a well goes is its depth. Depth is a length too.', 'कुआँ नीचे कितनी दूर तक जाता है, यह उसकी गहराई है। गहराई भी एक लंबाई है।'),
      d => {
        d.line([20, 60], [120, 60], { role: 'ink', stroke: 2.5, at: 0.1 });
        d.line([200, 60], [300, 60], { role: 'ink', stroke: 2.5, at: 0.1 });
        d.path(
          [
            [120, 60],
            [120, 210],
            [200, 210],
            [200, 60],
          ],
          { role: 'ink', stroke: 3, at: 0.3 },
        );
        d.rect([122, 170], [198, 208], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.3, at: 0.6 });
        d.rect([112, 40], [208, 60], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.3, at: 0.5 });
        span(d, [240, 60], [240, 210], bi('depth', 'गहराई'), 0.9, { dx: 30, dy: 4 });
      },
      ['depth', 'well'],
      askAt(
        bi('The sarpanch asks how far down a well goes. Which word fits?', 'सरपंच पूछते हैं कि कुआँ कितना नीचे तक है। कौन-सा शब्द ठीक है?'),
        bi('depth', 'गहराई'),
        [bi('breadth', 'चौड़ाई'), bi('height', 'ऊँचाई')],
        0,
        bi('Going down is depth.', 'नीचे की ओर दूरी गहराई है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Metre ropes (p. 81).

function rope(d: Draw, x: number, y: number, w: number, parts: number, label: Bi, at: number): void {
  for (let k = 0; k < parts; k++) {
    const a = x + (k * w) / parts;
    d.rect([a + 2, y], [a + w / parts - 2, y + 22], { role: 'ink', stroke: 2, fill: k % 2 ? 'primary' : 'accent', fillOpacity: 0.35, at: at + k * 0.15 });
    d.text([a + w / parts / 2, y + 16], label, { size: 12, at: at + 0.1 + k * 0.15 });
  }
}

const ropes: Lesson = {
  id: 'c4-maths-ch6-ropes',
  section: 'metre',
  title: bi('Metre ropes', 'मीटर की रस्सियाँ'),
  steps: [
    step(
      'parts',
      bi('Make a 1 m rope, two 1/2 m ropes and four 1/4 m ropes. Laid end to end, each row is as long as 1 m.', '1 मी. की एक रस्सी, 1/2 मी. की दो और 1/4 मी. की चार रस्सियाँ बनाओ। सिरे से सिरा मिलाने पर हर पंक्ति 1 मी. लंबी है।'),
      d => {
        rope(d, 30, 50, 260, 1, mT(1), 0.1);
        rope(d, 30, 100, 260, 2, mT('1/2'), 0.5);
        rope(d, 30, 150, 260, 4, mT('1/4'), 1);
        d.line([30, 40], [30, 184], { role: 'grid', stroke: 1.5, dash: true, at: 1.6 });
        d.line([290, 40], [290, 184], { role: 'grid', stroke: 1.5, dash: true, at: 1.6 });
        d.text([160, 214], '1 = 1/2 + 1/2 = 1/4 + 1/4 + 1/4 + 1/4', { size: 12, role: 'accent', at: 1.8 });
      },
      ['metre', 'half', 'quarter'],
      askAt(
        bi('How many 1/4 m ropes make 1/2 m?', '1/4 मी. की कितनी रस्सियाँ 1/2 मी. बनाती हैं?'),
        same(2),
        [same(4), same(1)],
        0,
        bi('1/2 m = 1/4 m + 1/4 m.', '1/2 मी. = 1/4 मी. + 1/4 मी.।'),
      ),
    ),
    step(
      'lines',
      bi('To draw a 5 m line on the ground, lay the 1 m rope 5 times, end after end. For 10 m, lay it 10 times.', 'जमीन पर 5 मी. की रेखा के लिए 1 मी. की रस्सी 5 बार, एक के बाद एक रखो। 10 मी. के लिए 10 बार।'),
      d => {
        d.line([20, 170], [300, 170], { role: 'ink', stroke: 2.5, at: 0.1 });
        for (let k = 0; k <= 10; k++) d.line([20 + k * 28, 162], [20 + k * 28, 178], { role: 'ink', stroke: 1.5, at: 0.2 + k * 0.05 });
        for (let k = 0; k < 5; k++) d.rect([22 + k * 28, 150], [46 + k * 28, 160], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.5, at: 0.6 + k * 0.2 });
        d.text([90, 200], mT(5), { size: 16, role: 'accent', at: 1.6 });
        d.text([300, 200], mT(10), { size: 16, anchor: 'end', at: 1.7 });
        front(d, { at: [110, 140], pose: 'stand', height: 90, look: 'girl', start: 1.2 });
      },
      ['metre', 'measure'],
      askAt(
        bi('How many times do you lay a 1 m rope to mark 10 m?', '10 मी. के लिए 1 मी. की रस्सी कितनी बार रखोगे?'),
        same(10),
        [same(5), same(100)],
        1,
        bi('10 m is 10 lots of 1 m.', '10 मी. = 1 मी. के 10 बार।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Guess the length (p. 83). Lengths in metres, read from the book's picture.

export const WHALE = 30;
export const BUSES_IN_WHALE = 2;
export const BUS = WHALE / BUSES_IN_WHALE;
export const CROCODILE = 6;
export const BATS_IN_CROCODILE = 6;
export const BAT = CROCODILE / BATS_IN_CROCODILE;
export const OSTRICH = 3;

function bus(d: Draw, x: number, y: number, w: number, at: number): void {
  d.rect([x, y], [x + w, y + 40], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at });
  for (let k = 0; k < 5; k++) d.rect([x + 8 + k * ((w - 16) / 5), y + 6], [x + 4 + (k + 1) * ((w - 16) / 5), y + 20], { role: 'ink', stroke: 1.5, at: at + 0.1 });
  d.circle([x + 22, y + 42], 8, { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 0.2, at: at + 0.2 });
  d.circle([x + w - 22, y + 42], 8, { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 0.2, at: at + 0.2 });
}

function whale(d: Draw, x0: number, x1: number, y: number, at: number): void {
  const w = x1 - x0;
  d.path(
    [
      [x0, y - 14],
      [x0 + 10, y - 2],
      [x0 + 26, y - 4],
      [x0 + w * 0.3, y - 16],
      [x0 + w * 0.7, y - 24],
      [x1 - 8, y - 14],
      [x1, y],
      [x1 - 12, y + 10],
      [x0 + w * 0.6, y + 14],
      [x0 + w * 0.3, y + 8],
      [x0 + 26, y + 4],
      [x0 + 10, y + 2],
      [x0, y + 14],
    ],
    { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at },
  );
  d.circle([x1 - 28, y - 4], 2.5, { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.3 });
}

function crocodile(d: Draw, x0: number, x1: number, y: number, at: number): void {
  const w = x1 - x0;
  d.path(
    [
      [x0, y],
      [x0 + w * 0.3, y - 10],
      [x0 + w * 0.75, y - 14],
      [x1 - 10, y - 8],
      [x1, y - 4],
      [x1 - 10, y],
      [x0 + w * 0.75, y + 2],
      [x0 + w * 0.3, y + 2],
      [x0, y],
    ],
    { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.35, at },
  );
  [0.4, 0.7].forEach(f => {
    d.line([x0 + w * f, y + 2], [x0 + w * f - 6, y + 12], { role: 'ink', stroke: 2.5, at: at + 0.2 });
    d.line([x0 + w * f + 12, y + 2], [x0 + w * f + 18, y + 12], { role: 'ink', stroke: 2.5, at: at + 0.2 });
  });
  d.circle([x1 - 22, y - 10], 2, { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.3 });
}

function bat(d: Draw, x0: number, x1: number, y: number, at: number): void {
  const h = x0 + (x1 - x0) * 0.3;
  d.line([x0 + 1, y], [h, y], { role: 'ink', stroke: 3, at });
  d.rect([h, y - 5], [x1 - 1, y + 5], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.5, at });
}

function ostrich(d: Draw, x: number, foot: number, top: number, at: number): void {
  const h = foot - top;
  const body: Pt = [x, foot - h * 0.5];
  d.circle([x + 10, top + 6], 6, { role: 'ink', stroke: 2, at });
  d.line([x + 8, top + 12], [x + 4, body[1] - 10], { role: 'ink', stroke: 2.5, at });
  d.poly(
    [
      [x - 22, body[1] - 4],
      [x + 6, body[1] - 12],
      [x + 14, body[1]],
      [x - 6, body[1] + 12],
      [x - 24, body[1] + 6],
    ],
    { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.35, at },
  );
  d.line([x - 4, body[1] + 10], [x - 8, foot], { role: 'ink', stroke: 2.5, at });
  d.line([x + 4, body[1] + 8], [x + 6, foot], { role: 'ink', stroke: 2.5, at });
}

const guess: Lesson = {
  id: 'c4-maths-ch6-guess',
  section: 'metre',
  title: bi('Guess the length', 'लंबाई का अनुमान'),
  steps: [
    step(
      'whale',
      bi(`A blue whale is about ${WHALE} m long, as long as ${BUSES_IN_WHALE} buses. So one bus is about ${BUS} m.`, `एक नीली व्हेल लगभग ${WHALE} मी. लंबी है, ${BUSES_IN_WHALE} बसों जितनी। इसलिए एक बस लगभग ${BUS} मी. की है।`),
      d => {
        whale(d, 20, 300, 60, 0.1);
        bus(d, 20, 120, 138, 0.6);
        bus(d, 162, 120, 138, 0.9);
        span(d, [20, 196], [300, 196], mT(WHALE), 1.3, { dy: 22 });
        span(d, [20, 104], [158, 104], mT(BUS), 1.7);
      },
      ['whale', 'bus', 'length'],
      askAt(
        bi('How many buses are as long as 2 blue whales?', 'कितनी बसें 2 नीली व्हेलों जितनी लंबी हैं?'),
        same(2 * BUSES_IN_WHALE),
        [same(2), same(3)],
        2,
        bi('One whale is 2 buses, so 2 whales are 4 buses.', 'एक व्हेल = 2 बसें, इसलिए 2 व्हेल = 4 बसें।'),
      ),
    ),
    step(
      'crocodile',
      bi(`A crocodile is about ${CROCODILE} m long. ${BATS_IN_CROCODILE} cricket bats fit along it, so one bat is about ${BAT} m.`, `एक मगरमच्छ लगभग ${CROCODILE} मी. लंबा है। उसकी लंबाई में ${BATS_IN_CROCODILE} क्रिकेट बल्ले आते हैं, इसलिए एक बल्ला लगभग ${BAT} मी. का है।`),
      d => {
        crocodile(d, 30, 290, 90, 0.1);
        for (let k = 0; k < BATS_IN_CROCODILE; k++) {
          const w = 260 / BATS_IN_CROCODILE;
          bat(d, 30 + k * w + 3, 30 + (k + 1) * w - 3, 140, 0.6 + k * 0.15);
        }
        span(d, [30, 176], [290, 176], mT(CROCODILE), 1.6, { dy: 22 });
      },
      ['crocodile', 'bat', 'metre'],
    ),
    step(
      'ostrich',
      bi(`An ostrich is about ${OSTRICH} m tall. Two ostriches, one on the other, would be ${2 * OSTRICH} m: a crocodile’s length.`, `एक शुतुरमुर्ग लगभग ${OSTRICH} मी. ऊँचा है। दो शुतुरमुर्ग, एक के ऊपर एक, ${2 * OSTRICH} मी. होंगे: मगरमच्छ की लंबाई जितने।`),
      d => {
        ostrich(d, 70, 210, 130, 0.1);
        ostrich(d, 70, 130, 50, 0.4);
        span(d, [116, 210], [116, 130], mT(OSTRICH), 0.8, { dx: 26, dy: 4 });
        span(d, [116, 130], [116, 50], mT(OSTRICH), 1, { dx: 26, dy: 4 });
        crocodile(d, 170, 300, 200, 1.3);
        d.text([235, 228], mT(CROCODILE), { size: 14, at: 1.6 });
      },
      ['ostrich', 'height', 'crocodile'],
      askAt(
        bi('How many crocodiles are as long as one blue whale?', 'कितने मगरमच्छ एक नीली व्हेल जितने लंबे हैं?'),
        same(WHALE / CROCODILE),
        [same(6), same(3)],
        1,
        bi('30 m = 6 m + 6 m + 6 m + 6 m + 6 m.', '30 मी. = 6 + 6 + 6 + 6 + 6 मी.।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The centimetre (pp. 84-85).

export const QUARTERS_OF_M = [0, 1, 2, 3, 4].map(q => ({ part: q, cm: (q * CM_PER_M) / 4 }));

const centimetre: Lesson = {
  id: 'c4-maths-ch6-centimetre',
  section: 'cm',
  title: bi('The centimetre', 'सेंटीमीटर'),
  steps: [
    step(
      'metre-scale',
      bi('A metre scale is cut into 100 equal parts. Each part is 1 centimetre (cm). So 1 m = 100 cm.', 'मीटर मापक 100 बराबर भागों में बँटा है। हर भाग 1 सेंटीमीटर (से.मी.) है। इसलिए 1 मी. = 100 से.मी.।'),
      d => {
        d.rect([10, 90], [310, 130], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.25, at: 0.1 });
        for (let k = 0; k <= CM_PER_M; k++) {
          const x = 10 + k * 3;
          d.line([x, 90], [x, 90 + (k % 10 === 0 ? 18 : k % 5 === 0 ? 11 : 6)], { role: 'ink', stroke: k % 10 === 0 ? 1.5 : 0.8, at: 0.2 + k * 0.01 });
        }
        for (let k = 0; k <= 10; k++) d.text([10 + k * 30, 126], String(k * 10), { size: 12, at: 1.4 });
        span(d, [10, 160], [310, 160], bi('1 m = 100 cm', '1 मी. = 100 से.मी.'), 1.7, { dy: 26, size: 16 });
      },
      ['metre', 'centimetre', 'scale'],
    ),
    step(
      'ten',
      bi('Here each bar is 1 cm. Ten bars make 10 cm. A hundred bars would make 1 m.', 'यहाँ हर पट्टी 1 से.मी. है। दस पट्टियाँ 10 से.मी. बनाती हैं। सौ पट्टियाँ 1 मी. बनाएँगी।'),
      d => {
        for (let k = 0; k < 10; k++) d.rect([20 + k * 28, 80], [48 + k * 28, 100], { role: 'ink', stroke: 1.5, fill: k % 2 ? 'tint' : 'accent', fillOpacity: k % 2 ? 0.2 : 0.6, at: 0.1 + k * 0.1 });
        scale(d, 20, 104, 28, 0, 10, 1.2);
        d.text([34, 70], cmT(1), { size: 12, role: 'accent', at: 1.5 });
        span(d, [20, 170], [300, 170], cmT(10), 1.8, { dy: 24 });
      },
      ['centimetre', 'ruler'],
    ),
    step(
      'quarters',
      bi('On a line from 0 to 100 cm: 1/4 m is 25 cm, 1/2 m is 50 cm and 3/4 m is 75 cm.', '0 से 100 से.मी. की रेखा पर: 1/4 मी. = 25 से.मी., 1/2 मी. = 50 से.मी. और 3/4 मी. = 75 से.मी.।'),
      d => {
        d.line([40, 120], [280, 120], { role: 'ink', stroke: 2.5, at: 0.1 });
        QUARTERS_OF_M.forEach(({ part, cm }, i) => {
          const x = 40 + (cm / CM_PER_M) * 240;
          d.line([x, 110], [x, 130], { role: 'ink', stroke: 2, at: 0.3 + i * 0.2 });
          d.text([x, 100], cmT(cm), { size: 12, role: 'accent', at: 0.4 + i * 0.2 });
          d.text([x, 154], mT(part === 0 ? 0 : part === 4 ? 1 : part === 2 ? '1/2' : `${part}/4`), { size: 12, at: 0.5 + i * 0.2 });
        });
      },
      ['centimetre', 'metre', 'quarter'],
      askAt(
        bi('1/2 m is how many centimetres?', '1/2 मी. कितने से.मी. है?'),
        same(toCm(0.5)),
        [same(25), same(20)],
        2,
        bi('Half of 100 cm is 50 cm.', '100 से.मी. का आधा 50 से.मी.।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Ashwin's broken scale (p. 88). The readings are taken from the book's picture.

export const BROKEN = [
  { from: 8, to: 14, scaleFrom: 7, scaleTo: 15, reversed: false },
  { from: 12, to: 16, scaleFrom: 10, scaleTo: 17, reversed: true },
] as const;
export const lengthOn = (from: number, to: number): number => Math.abs(to - from);

function card(d: Draw, x0: number, x1: number, y: number, at: number): void {
  d.rect([x0, y], [x1, y + 60], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.35, at });
}

const broken: Lesson = {
  id: 'c4-maths-ch6-broken-scale',
  section: 'cm',
  title: bi('Ashwin’s broken scale', 'अश्विन का टूटा मापक'),
  steps: BROKEN.map((b, i) =>
    step(
      `card-${i + 1}`,
      i === 0
        ? bi(`Ashwin’s scale is broken, so it does not begin at 0. The card runs from ${b.from} to ${b.to}: ${b.to} − ${b.from} = ${lengthOn(b.from, b.to)} cm.`, `अश्विन का मापक टूटा है, इसलिए वह 0 से शुरू नहीं होता। कार्ड ${b.from} से ${b.to} तक है: ${b.to} − ${b.from} = ${lengthOn(b.from, b.to)} से.मी.।`)
        : bi(`Here the broken scale is turned round, so the numbers go down. The card runs from ${b.to} to ${b.from}: ${lengthOn(b.from, b.to)} cm.`, `यहाँ टूटा मापक उल्टा रखा है, इसलिए संख्याएँ घटती हैं। कार्ड ${b.to} से ${b.from} तक है: ${lengthOn(b.from, b.to)} से.मी.।`),
      d => {
        const px = 300 / (b.scaleTo - b.scaleFrom + 1);
        const xs = scale(d, 16, 40, px, b.scaleFrom, b.scaleTo, 0.1, b.reversed);
        const [a, c] = [xs(b.from), xs(b.to)].sort((p, q) => p - q) as [number, number];
        card(d, a, c, 90, 0.8);
        d.line([a, 72], [a, 160], { role: 'accent', stroke: 1.5, dash: true, at: 1.2 });
        d.line([c, 72], [c, 160], { role: 'accent', stroke: 1.5, dash: true, at: 1.2 });
        span(d, [a, 180], [c, 180], cmT(lengthOn(b.from, b.to)), 1.5, { dy: 26, size: 16 });
      },
      ['ruler', 'centimetre', 'measure'],
      i === BROKEN.length - 1
        ? askAt(
            bi('A pencil lies from 3 to 10 on a scale. How long is it?', 'एक पेंसिल मापक पर 3 से 10 तक है। वह कितनी लंबी है?'),
            cmT(7),
            [cmT(10), cmT(13)],
            0,
            bi('Take the start from the end: 10 − 3 = 7.', 'अंत में से शुरुआत घटाओ: 10 − 3 = 7।'),
          )
        : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Metres and centimetres (pp. 89-90).

export const RAMU_CM = 120;
export const WELLS = [
  [1, 40],
  [4, 60],
  [2, 30],
  [5, 50],
] as const;
export const BOARD_M = 2;
export const STICKER_CM = 20;
export const stickersFor = (m: number, piece: number): number => toCm(m) / piece;

const mAndCmLesson: Lesson = {
  id: 'c4-maths-ch6-m-and-cm',
  section: 'm-cm',
  title: bi('Metres and centimetres', 'मीटर और सेंटीमीटर'),
  steps: [
    step(
      'ramu',
      bi(`For Ramu’s height on the tape, Ramu writes ${RAMU_CM} cm while Shamu writes 1 m 20 cm. Pinki’s drawing of 100 cm and 20 cm proves they match.`, `रामू की ऊँचाई: रामू ${RAMU_CM} से.मी. लिखता है, शामू 1 मी. 20 से.मी.। पिंकी का चित्र (100 से.मी. और 20 से.मी.) बताता है कि दोनों एक हैं।`),
      d => {
        front(d, { at: [70, 210], pose: 'stand', height: 168, look: 'boy', start: 0.1 });
        d.rect([140, 70], [176, 210], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at: 0.6 });
        d.rect([140, 42], [176, 70], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.45, at: 0.9 });
        d.text([186, 144], bi('100 cm = 1 m', '100 से.मी. = 1 मी.'), { size: 13, anchor: 'start', at: 0.8 });
        d.text([186, 60], cmT(20), { size: 13, anchor: 'start', at: 1.1 });
        d.text([230, 26], bi(`${RAMU_CM} cm = 1 m 20 cm`, `${RAMU_CM} से.मी. = 1 मी. 20 से.मी.`), { size: 14, role: 'accent', at: 1.5 });
      },
      ['height', 'centimetre', 'metre'],
    ),
    step(
      'wells',
      bi('Two people wrote the depths of the same wells in different ways. Each pair below is the same depth.', 'दो लोगों ने उन्हीं कुओं की गहराई अलग ढंग से लिखी। नीचे हर जोड़ी की गहराई बराबर है।'),
      d => {
        WELLS.forEach(([m, cm], i) => {
          const y = 40 + i * 46;
          d.rect([30, y], [140, y + 32], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.3, at: 0.1 + i * 0.3 });
          d.text([85, y + 22], mCmText(toCm(m, cm)), { size: 14, at: 0.2 + i * 0.3 });
          d.text([160, y + 22], '=', { size: 18, role: 'accent', at: 0.3 + i * 0.3 });
          d.rect([180, y], [290, y + 32], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.25, at: 0.3 + i * 0.3 });
          d.text([235, y + 22], bi(`${toCm(m, cm)} cm`, `${toCm(m, cm)} से.मी.`), { size: 14, at: 0.4 + i * 0.3 });
        });
      },
      ['well', 'depth', 'centimetre'],
      askAt(
        bi('6 m is how many centimetres?', '6 मी. कितने से.मी. है?'),
        same(toCm(6)),
        [same(60), same(6000)],
        1,
        bi('Each metre is 100 cm: 6 × 100 = 600.', 'हर मीटर 100 से.मी.: 6 × 100 = 600।'),
      ),
    ),
    step(
      'stickers',
      bi(`Sonu’s board is ${BOARD_M} m long. Each border sticker is ${STICKER_CM} cm. He needs ${stickersFor(BOARD_M, STICKER_CM)} stickers to cover it.`, `सोनू का बोर्ड ${BOARD_M} मी. लंबा है। हर किनारी स्टिकर ${STICKER_CM} से.मी. का है। उसे ढकने के लिए ${stickersFor(BOARD_M, STICKER_CM)} स्टिकर चाहिए।`),
      d => {
        d.rect([20, 70], [300, 150], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.3, at: 0.1 });
        const n = stickersFor(BOARD_M, STICKER_CM);
        for (let k = 0; k < n; k++) d.rect([20 + k * 28, 56], [48 + k * 28, 70], { role: 'ink', stroke: 1.5, fill: k % 2 ? 'primary' : 'accent', fillOpacity: 0.5, at: 0.5 + k * 0.12 });
        [0, 1, 2].map(mT).forEach((t, i) => d.text([20 + i * 140, 174], t, { size: 13, at: 1.8 }));
        d.text([34, 48], cmT(20), { size: 12, at: 0.6 });
      },
      ['board', 'metre', 'centimetre'],
      askAt(
        bi('How many 20 cm stickers cover 1 m?', '20 से.मी. के कितने स्टिकर 1 मी. ढकते हैं?'),
        same(stickersFor(1, STICKER_CM)),
        [same(10), same(20)],
        0,
        bi('100 cm = 20 + 20 + 20 + 20 + 20.', '100 से.मी. = 20 + 20 + 20 + 20 + 20।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Perimeter (pp. 91-94). Shapes are corner lists on a 1 cm dot grid.

export type GridShape = ReadonlyArray<readonly [number, number]>;
/** The length all the way round a shape made of straight grid lines. */
export const perimeterOf = (s: GridShape): number =>
  s.reduce((sum, p, i) => {
    const q = s[(i + 1) % s.length] ?? p;
    return sum + Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]);
  }, 0);
export const rectShape = (w: number, h: number): GridShape => [
  [0, 0],
  [w, 0],
  [w, h],
  [0, h],
];
/** The book's worked example: its ten 1 cm sides are labelled. */
export const BOOK_EXAMPLE: GridShape = [
  [0, 0],
  [2, 0],
  [2, 1],
  [3, 1],
  [3, 2],
  [0, 2],
];
export const COMPARE = [rectShape(2, 2), rectShape(4, 1), BOOK_EXAMPLE, rectShape(4, 2)] as const;
export const TWENTY = [rectShape(5, 5), rectShape(6, 4), rectShape(9, 1)] as const;

export function dotGrid(d: Draw, x0: number, y0: number, cols: number, rows: number, s: number, at: number): void {
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) d.circle([x0 + c * s, y0 + r * s], 1.6, { role: 'ink', stroke: 1, fill: 'ink', fillOpacity: 0.6, at });
}

export function gridShape(d: Draw, shape: GridShape, x0: number, y0: number, s: number, at: number, role: 'accent' | 'primary' = 'primary'): void {
  d.poly(
    shape.map(([c, r]) => [x0 + c * s, y0 + r * s] as Pt),
    { role, stroke: 3, fill: role, fillOpacity: 0.25, at },
  );
}

const perimeter: Lesson = {
  id: 'c4-maths-ch6-perimeter',
  section: 'perimeter',
  title: bi('Perimeter', 'परिमाप'),
  steps: [
    step(
      'bricks',
      bi('Bhola puts bricks along the edge of his vegetable bed. The length all the way round a shape is its perimeter.', 'भोला अपनी सब्जी की क्यारी के किनारे-किनारे ईंटें लगाता है। किसी आकृति की सीमा की पूरी लंबाई उसका परिमाप है।'),
      d => {
        const [cols, rows, w, h] = [9, 6, 28, 22];
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            const edge = r === 0 || c === 0 || r === rows - 1 || c === cols - 1;
            if (edge) d.rect([34 + c * w, 40 + r * h], [34 + (c + 1) * w, 40 + (r + 1) * h], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.55, at: 0.1 + (r + c) * 0.04 });
          }
        d.rect([34 + w, 40 + h], [34 + (cols - 1) * w, 40 + (rows - 1) * h], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.25, at: 0.9 });
        for (let k = 0; k < 6; k++) d.line([80 + k * 30, 80], [80 + k * 30, 140], { role: 'primary', stroke: 2, dash: true, at: 1.1 });
        d.text([160, 196], bi('perimeter = all the way round', 'परिमाप = चारों ओर की पूरी लंबाई'), { size: 14, role: 'accent', at: 1.6 });
      },
      ['perimeter', 'brick', 'fence'],
    ),
    step(
      'dots',
      bi(`On a 1 cm dot grid, count every side going round. This shape has ten 1 cm sides: its perimeter is ${perimeterOf(BOOK_EXAMPLE)} cm.`, `1 से.मी. के बिंदु ग्रिड पर घूमते हुए हर भुजा गिनो। इस आकृति की दस भुजाएँ 1-1 से.मी. की हैं: परिमाप ${perimeterOf(BOOK_EXAMPLE)} से.मी.।`),
      d => {
        const [x0, y0, s] = [90, 60, 46];
        dotGrid(d, x0 - s, y0 - s, 5, 4, s, 0.1);
        gridShape(d, BOOK_EXAMPLE, x0, y0, s, 0.4);
        let n = 0;
        BOOK_EXAMPLE.forEach((p, i) => {
          const q = BOOK_EXAMPLE[(i + 1) % BOOK_EXAMPLE.length] ?? p;
          const steps = Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]);
          for (let k = 0; k < steps; k++) {
            const f = (k + 0.5) / steps;
            const c: Pt = [x0 + (p[0] + (q[0] - p[0]) * f) * s, y0 + (p[1] + (q[1] - p[1]) * f) * s];
            n += 1;
            d.circle(c, 9, { role: 'accent', stroke: 1.5, fill: 'tint', fillOpacity: 1, at: 0.8 + n * 0.12 });
            d.text([c[0], c[1] + 4], String(n), { size: 12, role: 'accent', at: 0.8 + n * 0.12 });
          }
        });
        d.text([160, 226], cmT(perimeterOf(BOOK_EXAMPLE)), { size: 16, role: 'accent', at: 2.2 });
      },
      ['perimeter', 'dot', 'centimetre'],
    ),
    step(
      'compare',
      bi(`Count round each shape: ${COMPARE.map(perimeterOf).join(' cm, ')} cm. The 4 by 2 rectangle has the longest boundary.`, `हर आकृति के चारों ओर गिनो: ${COMPARE.map(perimeterOf).join(' से.मी., ')} से.मी.। 4 × 2 वाले आयत की सीमा सबसे लंबी है।`),
      d => {
        const s = 22;
        // Grid cells (column, row) where each shape's top-left corner goes.
        const at: Array<[number, number]> = [
          [1, 1],
          [5, 1],
          [10, 1],
          [5, 5],
        ];
        dotGrid(d, 6, 26, 13, 8, s, 0.1);
        COMPARE.forEach((sh, i) => {
          const [col, row] = at[i] ?? [0, 0];
          const x = 6 + col * s;
          const y = 26 + row * s;
          gridShape(d, sh, x, y, s, 0.4 + i * 0.4, i === COMPARE.length - 1 ? 'accent' : 'primary');
          d.text([x + (Math.max(...sh.map(p => p[0])) * s) / 2, y + Math.max(...sh.map(p => p[1])) * s + 18], cmT(perimeterOf(sh)), { size: 13, at: 0.6 + i * 0.4 });
        });
      },
      ['perimeter', 'grid'],
      askAt(
        bi('Which has the shortest boundary?', 'किसकी सीमा सबसे छोटी है?'),
        bi('the 2 cm by 2 cm square', '2 से.मी. × 2 से.मी. का वर्ग'),
        [bi('the 4 cm by 1 cm strip', '4 से.मी. × 1 से.मी. की पट्टी'), bi('the 4 cm by 2 cm box', '4 से.मी. × 2 से.मी. का आयत')],
        0,
        bi('The square is 8 cm round; the others are 10 cm and more.', 'वर्ग का परिमाप 8 से.मी. है; बाकी 10 से.मी. या अधिक।'),
      ),
    ),
  ],
};

const samePerimeter: Lesson = {
  id: 'c4-maths-ch6-same-perimeter',
  section: 'perimeter',
  title: bi('Same perimeter, new shape', 'वही परिमाप, नई आकृति'),
  steps: [
    step(
      'ten',
      bi(`A long strip and the book’s L shape look different, but both are ${perimeterOf(BOOK_EXAMPLE)} cm round.`, `एक लंबी पट्टी और किताब की L आकृति अलग दिखती हैं, पर दोनों का परिमाप ${perimeterOf(BOOK_EXAMPLE)} से.मी. है।`),
      d => {
        const s = 30;
        dotGrid(d, 10, 40, 10, 5, s, 0.1);
        gridShape(d, rectShape(4, 1), 10 + s, 40 + s, s, 0.4);
        gridShape(d, BOOK_EXAMPLE, 10 + 6 * s, 40 + s, s, 0.8, 'accent');
        d.text([10 + 3 * s, 40 + 5 * s + 24], cmT(perimeterOf(rectShape(4, 1))), { size: 14, at: 0.6 });
        d.text([10 + 7.5 * s, 40 + 5 * s + 24], cmT(perimeterOf(BOOK_EXAMPLE)), { size: 14, at: 1 });
      },
      ['perimeter', 'equal'],
    ),
    step(
      'twenty',
      bi(`Three rectangles that are each ${perimeterOf(TWENTY[0])} cm round: 5 by 5, 6 by 4 and 9 by 1.`, `तीन आयत जिनमें हर एक का परिमाप ${perimeterOf(TWENTY[0])} से.मी. है: 5 × 5, 6 × 4 और 9 × 1।`),
      d => {
        const s = 14;
        dotGrid(d, 10, 30, 21, 10, s, 0.1);
        gridShape(d, TWENTY[0], 10 + s, 30 + s, s, 0.4);
        gridShape(d, TWENTY[1], 10 + 8 * s, 30 + s, s, 0.8, 'accent');
        gridShape(d, TWENTY[2], 10 + 8 * s, 30 + 7 * s, s, 1.2);
        d.text([160, 214], '5 + 5 + 5 + 5 = 6 + 4 + 6 + 4 = 9 + 1 + 9 + 1 = 20', { size: 12, role: 'accent', at: 1.6 });
      },
      ['perimeter', 'centimetre'],
      askAt(
        bi('A rectangle is 4 cm long and 1 cm wide. What is its perimeter?', 'एक आयत 4 से.मी. लंबा और 1 से.मी. चौड़ा है। उसका परिमाप क्या है?'),
        cmT(10),
        [cmT(5), cmT(4)],
        2,
        bi('4 + 1 + 4 + 1 = 10.', '4 + 1 + 4 + 1 = 10।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'metre', title: bi('Metres', 'मीटर'), ref: '6' },
  { id: 'cm', title: bi('Centimetres', 'सेंटीमीटर'), ref: '6' },
  { id: 'm-cm', title: bi('Metres and centimetres', 'मीटर और सेंटीमीटर'), ref: '6' },
  { id: 'perimeter', title: bi('Perimeter', 'परिमाप'), ref: '6' },
];

export const CHAPTER_6: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 6,
  topicId: 'class4.maths.6',
  title: chapterTitle(4, 'maths', 6),
  sections,
  lessons: [words, ropes, guess, centimetre, broken, mAndCmLesson, perimeter, samePerimeter],
};

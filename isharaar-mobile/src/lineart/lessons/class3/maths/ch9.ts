/**
 * Picture lessons for Class 3 Maths, chapter 9: House of Hundreds – II (सैकड़ों का घर-2). Book: Maths Mela, cemm109.pdf /
 * chmm109.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch9-`.
 * Test: __tests__/lineart/class3/maths/chapter9.test.ts.
 *
 * Hindi words are the Hindi book's: अकबर, बीरबल, कौवे, पुरस्कार, चावल की बोरियाँ, टाइल्स, चालक, संख्या-रेखा, समीपवर्ती
 * सौ / पचास / दस, सारस, कीड़ा, मछली, कदम, तंबोला, संकेत, सैकड़े, दहाई, इकाई, संख्या-वाक्य, संख्या जासूस, जुड़वाँ अंक,
 * त्रिक अंक, पर्चियाँ, भूत-संख्या, शब्द संख्यांक, सात स्वर, हथेली, त्रिकाल, दिशाएँ, आँखें, ज्ञानेंद्रियाँ, षड्भुज.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, person, thing } from '@/lineart/gen/figures';
import { numberLine, type NumberLine } from '@/lineart/gen/numberline';
import { equation, regularPolygon } from '@/lineart/gen/shapes';
import { arrow, askAt, bi, box, ellipse, placeValues, same, tilesFor } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Small drawings and number helpers used across the chapter.

/** "6 hundreds, 3 tens and 2 ones" / "6 सैकड़े, 3 दहाई और 2 इकाई". */
export const hto = (n: number): Bi => {
  const { h, t, o } = placeValues(n);
  return bi(`${h} hundreds, ${t} tens and ${o} ones`, `${h} सैकड़े, ${t} दहाई और ${o} इकाई`);
};
/** "600 + 30 + 2" (parts that are 0 are left out). */
export const expanded = (n: number): string => {
  const { h, t, o } = placeValues(n);
  return [h * 100, t * 10, o].filter(v => v > 0).join(' + ');
};

/** An arc hop from a to b above (or below) a line, with a label. */
function hop(d: Draw, a: Pt, b: Pt, label: string, at: number, o: { below?: boolean; role?: Role; height?: number } = {}): void {
  const dir = o.below ? -1 : 1;
  const h = o.height ?? Math.min(30, Math.max(12, Math.abs(b[0] - a[0]) * 0.4));
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - dir * h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at, dur: 0.5 });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: at + 0.4, dur: 0.1 });
  d.text([(a[0] + b[0]) / 2, o.below ? a[1] + h + 16 : a[1] - h - 6], label, { size: 13, role, at: at + 0.5, dur: 0.2 });
}

/** A dot on a number line with its number written above it (`lift` raises the label to dodge a neighbour). */
function pin(d: Draw, nl: NumberLine, v: number, at: number, lift = 0, role: Role = 'accent'): void {
  const [x, y] = nl.at(v);
  d.circle([x, y], 4.5, { role, fill: role, fillOpacity: 1, at, dur: 0.2 });
  if (lift > 0) {
    d.line([x, y - 6], [x, y - 10 - lift], { role, stroke: 1, at, dur: 0.2 });
  }
  d.text([x, y - 14 - lift], String(v), { size: 13, role, at: at + 0.1, dur: 0.2 });
}

/** A flying bird seen from far away: an "m" of two wings, `s` wide on each side of `c`. */
function crow(d: Draw, c: Pt, s: number, at: number): void {
  const pts: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [c[0] - s + 2 * s * t, c[1] - s * 0.5 * Math.abs(Math.sin(2 * Math.PI * t))] as Pt;
  });
  d.path(pts, { role: 'ink', stroke: 2.5, at, dur: 0.3 });
}

/** A point on the number line moved down below its labels, where hops can run without covering them. */
const low = (nl: NumberLine, v: number): Pt => [nl.at(v)[0], nl.at(v)[1] + 24];

// ---------------------------------------------------------------------------------------------------
// Akbar, Birbal and the crows (p. 117).

export const CROWS = 963;

const crows: Lesson = {
  id: 'c3-maths-ch9-crows',
  section: 'big',
  title: bi('How many crows?', 'कितने कौवे?'),
  steps: [
    step(
      'ask',
      bi(
        'Akbar and Birbal walk in a garden. Many crows fly in the sky. Akbar asks: how many crows are there?',
        'अकबर और बीरबल उद्यान में घूम रहे हैं। आकाश में बहुत कौवे उड़ रहे हैं। अकबर पूछते हैं: कितने कौवे हैं?',
      ),
      d => {
        person(d, { at: [56, 200], pose: 'point', look: 'adult', height: 110, start: 0.1 });
        person(d, { at: [150, 200], pose: 'stand', look: 'adult', height: 110, facing: 'left', start: 0.2 });
        d.text([56, 222], bi('Akbar', 'अकबर'), { size: 13, at: 0.2 });
        d.text([150, 222], bi('Birbal', 'बीरबल'), { size: 13, at: 0.3 });
        thing(d, 'tree', { at: [270, 200], size: 34, start: 0.2 });
        const sky: Pt[] = [
          [110, 30],
          [150, 50],
          [196, 26],
          [236, 60],
          [190, 84],
          [284, 34],
          [250, 100],
          [100, 64],
          [210, 124],
        ];
        sky.forEach((c, i) => crow(d, c, 10, 0.6 + i * 0.12));
        d.text([226, 160], '?', { size: 26, role: 'accent', at: 1.8 });
      },
      ['akbar', 'garden'],
    ),
    step(
      'answer',
      bi(
        `Birbal thinks for a day. He says: there are exactly ${CROWS} crows in our city. That is ${expanded(CROWS)}.`,
        `बीरबल एक दिन सोचते हैं। वे कहते हैं: हमारे शहर में पूरे ${CROWS} कौवे हैं। यानी ${expanded(CROWS)}।`,
      ),
      d => {
        d.text([160, 40], bi(`${CROWS}: nine hundred sixty-three`, `${CROWS}: नौ सौ तिरसठ`), { size: 17, at: 0.1 });
        tilesFor(d, CROWS, 40, 64, { s: 26, at: 0.4, every: 0.08 });
        const { h, t, o } = placeValues(CROWS);
        d.text([98, 150], bi(`${h} hundreds`, `${h} सैकड़े`), { size: 14, at: 1.4 });
        d.text([226, 150], bi(`${t} tens`, `${t} दहाई`), { size: 14, at: 1.8 });
        d.text([286, 150], bi(`${o} ones`, `${o} इकाई`), { size: 14, at: 2 });
        equation(d, same(`${expanded(CROWS)} = ${CROWS}`), 2.4);
      },
      ['hundreds', 'number'],
      askAt(
        bi(`How many hundreds are in ${CROWS}?`, `${CROWS} में कितने सैकड़े हैं?`),
        same(placeValues(CROWS).h),
        [same(placeValues(CROWS).t), same(placeValues(CROWS).o)],
        0,
        bi(`${CROWS} = ${expanded(CROWS)}. 900 is 9 hundreds.`, `${CROWS} = ${expanded(CROWS)}। 900 मतलब 9 सैकड़े।`),
      ),
    ),
    step(
      'clever',
      bi(
        `Akbar asks: what if there are fewer? Birbal says: some crows went on holiday. More? Some came to visit!`,
        `अकबर पूछते हैं: कम हुए तो? बीरबल कहते हैं: कुछ कौवे छुट्टी पर गए। अधिक हुए तो? कुछ घूमने आए!`,
      ),
      d => {
        const nl = numberLine(d, { min: 955, max: 971, step: 1, x0: 40, x1: 280, y: 120, labelEvery: 2, size: 12, at: 0.1 });
        pin(d, nl, CROWS, 0.6);
        arrow(d, [nl.at(CROWS)[0] - 14, 166], [44, 166], { role: 'primary', stroke: 2.5, at: 1 });
        arrow(d, [nl.at(CROWS)[0] + 14, 166], [276, 166], { role: 'primary', stroke: 2.5, at: 1.6 });
        d.text([100, 188], bi('fewer: on holiday', 'कम: छुट्टी पर'), { size: 13, role: 'primary', at: 1.2 });
        d.text([224, 188], bi('more: visitors', 'अधिक: मेहमान'), { size: 13, role: 'primary', at: 1.8 });
        crow(d, [44, 70], 12, 1.3);
        crow(d, [276, 70], 12, 1.9);
      },
      ['holiday', 'less than'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tiles for numbers (p. 118).

/** The driver's tiles, counted from the book's picture: 6 hundreds, 3 tens, 2 ones. */
export const RICE_SACKS = 632;
export const TILE_NUMBERS = [832, 947, 726, 504, 620, 700] as const;

/** A small truck with sacks, its front facing right; (x, y) is the bottom-left of its body. */
function truck(d: Draw, x: number, y: number, at: number): void {
  d.rect([x, y - 50], [x + 80, y], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at });
  d.poly(
    [
      [x + 80, y],
      [x + 80, y - 36],
      [x + 100, y - 36],
      [x + 112, y - 18],
      [x + 112, y],
    ],
    { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at },
  );
  [x + 20, x + 92].forEach(cx => d.circle([cx, y + 4], 9, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.1 }));
  for (let i = 0; i < 6; i++) {
    d.poly(ellipse([x + 14 + (i % 3) * 26, y - 38 + Math.floor(i / 3) * 22], 11, 9, 12), {
      role: 'accent',
      stroke: 1.5,
      fill: 'glow',
      fillOpacity: 0.6,
      at: at + 0.2 + i * 0.05,
    });
  }
}

/** Tiles for `n` with "h hundreds, t tens, o ones" under them. */
function tileStep(d: Draw, n: number, x: number, s: number, at: number): void {
  tilesFor(d, n, x, 52, { s, at, every: 0.07 });
  d.text([160, 176], hto(n), { size: 14, at: at + 1.2 });
}

const tiles: Lesson = {
  id: 'c3-maths-ch9-tiles',
  section: 'tiles',
  title: bi('Numbers with tiles', 'टाइल्स से संख्याएँ'),
  steps: [
    step(
      'driver',
      bi(
        `A driver carries rice. He shows the sacks with tiles: ${hto(RICE_SACKS).en}. That is ${RICE_SACKS} sacks.`,
        `एक चालक चावल ले जा रहा है। वह बोरियाँ टाइल्स से दिखाता है: ${hto(RICE_SACKS).hi}। यानी ${RICE_SACKS} बोरियाँ।`,
      ),
      d => {
        truck(d, 196, 184, 0.1);
        tilesFor(d, RICE_SACKS, 20, 60, { s: 24, perRow: 3, at: 0.6 });
        d.text([90, 138], bi('big square = 100', 'बड़ा वर्ग = 100'), { size: 13, at: 1.6 });
        d.text([90, 156], bi('strip = 10, small = 1', 'पट्टी = 10, छोटा = 1'), { size: 13, at: 1.8 });
        equation(d, same(`${expanded(RICE_SACKS)} = ${RICE_SACKS}`), 2.4);
      },
      ['rice', 'truck', 'driver'],
      askAt(
        bi('6 hundreds, 3 tens and 2 ones. How many sacks?', '6 सैकड़े, 3 दहाई और 2 इकाई। कितनी बोरियाँ?'),
        same(RICE_SACKS),
        [same(623), same(362)],
        0,
        bi(`600 + 30 + 2 = ${RICE_SACKS}.`, `600 + 30 + 2 = ${RICE_SACKS}।`),
      ),
    ),
    step(
      'big',
      bi(`Now make ${TILE_NUMBERS[1]} with tiles: ${hto(TILE_NUMBERS[1]).en}.`, `अब टाइल्स से ${TILE_NUMBERS[1]} बनाओ: ${hto(TILE_NUMBERS[1]).hi}।`),
      d => {
        d.text([160, 34], same(TILE_NUMBERS[1]), { size: 20, at: 0.1 });
        tileStep(d, TILE_NUMBERS[1], 20, 24, 0.3);
        equation(d, same(`${expanded(TILE_NUMBERS[1])} = ${TILE_NUMBERS[1]}`), 2.2);
      },
      ['number', 'tens'],
    ),
    step(
      'zero',
      bi(
        `${TILE_NUMBERS[3]} has 0 tens, so there are no strips. ${TILE_NUMBERS[4]} has 0 ones. ${TILE_NUMBERS[5]} has only hundreds.`,
        `${TILE_NUMBERS[3]} में 0 दहाई है, इसलिए कोई पट्टी नहीं। ${TILE_NUMBERS[4]} में 0 इकाई है। ${TILE_NUMBERS[5]} में केवल सैकड़े हैं।`,
      ),
      d => {
        [TILE_NUMBERS[3], TILE_NUMBERS[4], TILE_NUMBERS[5]].forEach((n, i) => {
          const y = 30 + i * 62;
          d.text([40, y + 30], same(n), { size: 18, at: 0.2 + i * 0.8 });
          tilesFor(d, n, 80, y + 8, { s: 20, perRow: 7, at: 0.3 + i * 0.8, every: 0.05 });
        });
      },
      ['zero', 'number'],
      askAt(
        bi('5 big squares and 4 small squares. No strips. Which number is it?', '5 बड़े वर्ग और 4 छोटे वर्ग। कोई पट्टी नहीं। यह कौन-सी संख्या है?'),
        same(TILE_NUMBERS[3]),
        [same(540), same(54)],
        2,
        bi('5 hundreds, 0 tens and 4 ones make 504.', '5 सैकड़े, 0 दहाई और 4 इकाई मिलकर 504।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Numbers on the number line (p. 118).

export const LINE_A = { min: 500, max: 700, numbers: [530, 540, 590, 628, 696] } as const;
export const LINE_B = { min: 695, max: 895, numbers: [703, 721, 759, 810, 855, 887] } as const;
/** The two marks (every 20) a number lies between on a line that starts at `min`. */
export const marksAround = (v: number, min: number, gap = 20): [number, number] => {
  const lo = min + Math.floor((v - min) / gap) * gap;
  return [lo, lo + gap];
};

function lineStep(d: Draw, line: { min: number; max: number; numbers: readonly number[] }): void {
  const nl = numberLine(d, { min: line.min, max: line.max, step: 10, x0: 22, x1: 298, y: 130, labelEvery: 2, size: 12, at: 0.1 });
  line.numbers.forEach((v, i) => pin(d, nl, v, 0.8 + i * 0.4, i % 2 === 1 ? 24 : 0));
}

const numberLineLesson: Lesson = {
  id: 'c3-maths-ch9-number-line',
  section: 'line',
  title: bi('Find the numbers on the line', 'संख्या-रेखा पर संख्याएँ खोजो'),
  steps: [
    step(
      'to-700',
      bi(
        `This line goes from ${LINE_A.min} to ${LINE_A.max}. Each small mark is 10 more. Find ${LINE_A.numbers.join(', ')}.`,
        `यह रेखा ${LINE_A.min} से ${LINE_A.max} तक है। हर छोटा निशान 10 अधिक है। ${LINE_A.numbers.join(', ')} खोजो।`,
      ),
      d => lineStep(d, LINE_A),
      ['number line'],
      askAt(
        bi(`${LINE_A.numbers[0]} is between which two numbers on the line?`, `${LINE_A.numbers[0]} रेखा पर किन दो संख्याओं के बीच है?`),
        bi(marksAround(LINE_A.numbers[0], LINE_A.min).join(' and '), marksAround(LINE_A.numbers[0], LINE_A.min).join(' और ')),
        [bi('500 and 520', '500 और 520'), bi('540 and 560', '540 और 560')],
        1,
        bi(`${LINE_A.numbers[0]} is 10 more than 520 and 10 less than 540.`, `${LINE_A.numbers[0]}, 520 से 10 अधिक और 540 से 10 कम है।`),
      ),
    ),
    step(
      'to-895',
      bi(
        `This line starts at ${LINE_B.min}. Find ${LINE_B.numbers.join(', ')}. Bigger numbers are further right.`,
        `यह रेखा ${LINE_B.min} से शुरू होती है। ${LINE_B.numbers.join(', ')} खोजो। बड़ी संख्याएँ दाईं ओर आगे हैं।`,
      ),
      d => lineStep(d, LINE_B),
      ['number line', 'numbers'],
      askAt(
        bi('Which number is between 795 and 815?', '795 और 815 के बीच कौन-सी संख्या है?'),
        same(LINE_B.numbers.find(v => v > 795 && v < 815) ?? 0),
        [same(855), same(759)],
        2,
        bi('810 is more than 795 and less than 815.', '810, 795 से अधिक और 815 से कम है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Neighbouring hundreds, fifties and tens (p. 119).

export const NEIGHBOUR_NUMBERS = [468, 183, 345, 693, 734, 899] as const;
export const neighbours = (n: number, size: number): [number, number] => {
  const lo = Math.floor(n / size) * size;
  return [lo, lo + size];
};
const NEIGHBOUR_KINDS: ReadonlyArray<{ size: number; name: Bi }> = [
  { size: 100, name: bi('hundreds', 'सौ') },
  { size: 50, name: bi('fifties', 'पचास') },
  { size: 10, name: bi('tens', 'दस') },
];

function neighbourStep(n: number, kind: (typeof NEIGHBOUR_KINDS)[number], id: string, withCheck: boolean) {
  const [lo, hi] = neighbours(n, kind.size);
  const base = Math.floor(n / 100) * 100;
  return step(
    id,
    bi(
      `${n} is between ${lo} and ${hi}. These are its neighbouring ${kind.name.en}.`,
      `${n}, ${lo} और ${hi} के बीच है। ये इसके समीपवर्ती ${kind.name.hi} हैं।`,
    ),
    d => {
      const nl = numberLine(d, { min: base, max: base + 100, step: 10, x0: 22, x1: 298, y: 120, labelEvery: 1, size: 12, at: 0.1 });
      const a = nl.at(lo);
      const b = nl.at(hi);
      d.rect([a[0], 98], [b[0], 120], { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.15, dash: true, at: 0.8 });
      pin(d, nl, n, 0.5, 22);
      d.text([(a[0] + b[0]) / 2, 172], bi(`${lo} and ${hi}`, `${lo} और ${hi}`), { size: 16, role: 'primary', at: 1.2 });
      equation(d, bi(`neighbouring ${kind.name.en}`, `समीपवर्ती ${kind.name.hi}`), 1.4, { size: 16 });
    },
    ['number line', 'range'],
    withCheck
      ? askAt(
          bi(`Between which tens does ${NEIGHBOUR_NUMBERS[3]} lie?`, `${NEIGHBOUR_NUMBERS[3]} किन दहाइयों (दस) के बीच है?`),
          bi(neighbours(NEIGHBOUR_NUMBERS[3], 10).join(' and '), neighbours(NEIGHBOUR_NUMBERS[3], 10).join(' और ')),
          [
            bi(neighbours(NEIGHBOUR_NUMBERS[3], 100).join(' and '), neighbours(NEIGHBOUR_NUMBERS[3], 100).join(' और ')),
            bi(neighbours(NEIGHBOUR_NUMBERS[3], 50).join(' and '), neighbours(NEIGHBOUR_NUMBERS[3], 50).join(' और ')),
          ],
          0,
          bi(`${NEIGHBOUR_NUMBERS[3]} is 3 more than 690 and 7 less than 700.`, `${NEIGHBOUR_NUMBERS[3]}, 690 से 3 अधिक और 700 से 7 कम है।`),
        )
      : undefined,
  );
}

const neighbourLesson: Lesson = {
  id: 'c3-maths-ch9-neighbours',
  section: 'line',
  title: bi('Neighbouring numbers', 'समीपवर्ती संख्याएँ'),
  steps: [
    ...NEIGHBOUR_KINDS.map((k, i) => neighbourStep(NEIGHBOUR_NUMBERS[0], k, `n-${k.size}`, i === NEIGHBOUR_KINDS.length - 1)),
    step(
      'table',
      bi(
        'Do the same for other numbers. Find the hundreds, fifties and tens on each side.',
        'दूसरी संख्याओं के लिए भी ऐसा करो। दोनों ओर के सौ, पचास और दस खोजो।',
      ),
      d => {
        const cols = [bi('Number', 'संख्या'), ...NEIGHBOUR_KINDS.map(k => k.name)];
        cols.forEach((c, i) => d.text([46 + i * 76, 34], c, { size: 13, role: i === 0 ? 'ink' : 'primary', at: 0.1 }));
        NEIGHBOUR_NUMBERS.slice(1, 5).forEach((n, r) => {
          const y = 46 + r * 40;
          box(d, 14, y, 64, 32, String(n), { at: 0.3 + r * 0.5, size: 15 });
          NEIGHBOUR_KINDS.forEach((k, i) => box(d, 84 + i * 76, y, 70, 32, neighbours(n, k.size).join('–'), { at: 0.5 + r * 0.5 + i * 0.1, size: 13 }));
        });
      },
      ['number', 'range'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Help the cranes (p. 119).

/** The cranes stand at 667 (printed) and 772 (read from the picture); the worm and the fish are at the ends. */
export const CRANES = [
  { at: 667, worm: 650, fish: 700 },
  { at: 772, worm: 750, fish: 800 },
] as const;

/** A crane standing in water: long legs, long neck, beak to the right. (x, y) is where its feet are. */
function crane(d: Draw, x: number, y: number, at: number): void {
  const body: Pt = [x, y - 46];
  d.line([x - 4, y], [x - 2, y - 38], { role: 'ink', stroke: 2, at, dur: 0.3 });
  d.line([x + 4, y], [x + 2, y - 38], { role: 'ink', stroke: 2, at, dur: 0.3 });
  d.poly(ellipse(body, 16, 9, 14), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.path(
    [
      [x + 10, y - 50],
      [x + 14, y - 66],
      [x + 10, y - 78],
    ],
    { role: 'ink', stroke: 2.5, at, dur: 0.3 },
  );
  d.circle([x + 12, y - 82], 5, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.path(
    [
      [x + 16, y - 84],
      [x + 30, y - 80],
      [x + 16, y - 80],
    ],
    { role: 'accent', stroke: 2, at, dur: 0.3 },
  );
}

/** A worm: a wavy line. */
function worm(d: Draw, c: Pt, at: number): void {
  const pts: Pt[] = Array.from({ length: 9 }, (_, i) => [c[0] - 10 + i * 2.5, c[1] + Math.sin(i * 1.2) * 3] as Pt);
  d.path(pts, { role: 'accent', stroke: 3, at, dur: 0.3 });
}

function craneLine(d: Draw, c: (typeof CRANES)[number]): NumberLine {
  const nl = numberLine(d, { min: c.worm, max: c.fish, step: 1, x0: 24, x1: 296, y: 140, labelEvery: 5, size: 12, at: 0.1 });
  const [cx] = nl.at(c.at);
  crane(d, cx, 134, 0.3);
  worm(d, [nl.at(c.worm)[0] + 8, 128], 0.4);
  animal(d, 'fish', { at: [nl.at(c.fish)[0] - 12, 132], scale: 0.4, facing: 'left', start: 0.4 });
  d.circle([cx, 140], 4.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.5, dur: 0.2 });
  d.text([cx + 30, 36], same(c.at), { size: 16, at: 0.5 });
  return nl;
}

const cranes: Lesson = {
  id: 'c3-maths-ch9-cranes',
  section: 'line',
  title: bi('Help the crane reach its food', 'सारस को भोजन तक पहुँचाओ'),
  steps: [
    step(
      'worm',
      bi(
        `The crane is at ${CRANES[0].at}. The worm is at ${CRANES[0].worm}. ${CRANES[0].at} − ${CRANES[0].at - CRANES[0].worm} = ${
          CRANES[0].worm
        }. Or jump back 7, then 10.`,
        `सारस ${CRANES[0].at} पर है। कीड़ा ${CRANES[0].worm} पर है। ${CRANES[0].at} − ${CRANES[0].at - CRANES[0].worm} = ${
          CRANES[0].worm
        }। या 7 पीछे, फिर 10 पीछे।`,
      ),
      d => {
        const nl = craneLine(d, CRANES[0]);
        const mid = CRANES[0].at - 7;
        hop(d, low(nl, CRANES[0].at), low(nl, mid), '−7', 1.2, { below: true, height: 14 });
        hop(d, low(nl, mid), low(nl, CRANES[0].worm), '−10', 1.8, { below: true, height: 14 });
        equation(d, same(`${CRANES[0].at} − 7 − 10 = ${CRANES[0].worm}`), 2.4);
      },
      ['crane', 'step'],
    ),
    step(
      'fish',
      bi(
        `The fish is at ${CRANES[0].fish}. The crane jumps 3 to 670, then 30 to 700. ${CRANES[0].at} + ${CRANES[0].fish - CRANES[0].at} = ${CRANES[0].fish}.`,
        `मछली ${CRANES[0].fish} पर है। सारस 3 कूदकर 670, फिर 30 कूदकर 700 पहुँचता है। ${CRANES[0].at} + ${CRANES[0].fish - CRANES[0].at} = ${CRANES[0].fish}।`,
      ),
      d => {
        const nl = craneLine(d, CRANES[0]);
        const mid = Math.ceil(CRANES[0].at / 10) * 10;
        hop(d, low(nl, CRANES[0].at), low(nl, mid), `+${mid - CRANES[0].at}`, 1.2, { below: true, height: 10 });
        hop(d, low(nl, mid), low(nl, CRANES[0].fish), `+${CRANES[0].fish - mid}`, 1.8, { below: true, height: 16 });
        equation(d, same(`${CRANES[0].at} + ${CRANES[0].fish - CRANES[0].at} = ${CRANES[0].fish}`), 2.4);
      },
      ['crane', 'fish'],
      askAt(
        bi(`The crane is at ${CRANES[0].at}. ${CRANES[0].at} + ? = ${CRANES[0].fish}`, `सारस ${CRANES[0].at} पर है। ${CRANES[0].at} + ? = ${CRANES[0].fish}`),
        same(CRANES[0].fish - CRANES[0].at),
        [same(43), same(37)],
        1,
        bi('3 takes the crane to 670. 30 more takes it to 700. 3 + 30 = 33.', '3 से सारस 670 पर, 30 और से 700 पर। 3 + 30 = 33।'),
      ),
    ),
    step(
      'second',
      bi(
        `Another crane is at ${CRANES[1].at}. To the worm: ${CRANES[1].at} − ${CRANES[1].at - CRANES[1].worm} = ${CRANES[1].worm}. To the fish: ${
          CRANES[1].at
        } + ${CRANES[1].fish - CRANES[1].at} = ${CRANES[1].fish}.`,
        `दूसरा सारस ${CRANES[1].at} पर है। कीड़े तक: ${CRANES[1].at} − ${CRANES[1].at - CRANES[1].worm} = ${CRANES[1].worm}। मछली तक: ${CRANES[1].at} + ${
          CRANES[1].fish - CRANES[1].at
        } = ${CRANES[1].fish}।`,
      ),
      d => {
        const nl = craneLine(d, CRANES[1]);
        hop(d, low(nl, CRANES[1].at), low(nl, CRANES[1].worm), `−${CRANES[1].at - CRANES[1].worm}`, 1.2, { below: true, height: 16 });
        hop(d, low(nl, CRANES[1].at), low(nl, CRANES[1].fish), `+${CRANES[1].fish - CRANES[1].at}`, 1.8, { below: true, height: 16 });
      },
      ['crane', 'step'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tambola (p. 120).

/** The book's example grid (numbers between 570 and 630). */
export const TAMBOLA: ReadonlyArray<readonly number[]> = [
  [572, 628, 579, 599],
  [597, 574, 581, 600],
  [623, 573, 570, 602],
  [609, 616, 614, 626],
];
const tensDigit = (n: number) => Math.floor((n % 100) / 10);
/** The clues of p. 120, as tests on a number. */
export const TAMBOLA_CLUES: ReadonlyArray<{ text: Bi; test: (n: number) => boolean }> = [
  { text: bi('597', '597'), test: n => n === 597 },
  { text: bi('A number with 4', 'जिसमें 4 हो'), test: n => String(n).includes('4') },
  { text: bi('Between 595 and 605', '595 और 605 के बीच'), test: n => n > 595 && n < 605 },
  { text: bi('1 as the tens digit', 'दहाई का अंक 1'), test: n => tensDigit(n) === 1 },
  { text: bi('Two more than 610', '610 से दो अधिक'), test: n => n === 610 + 2 },
  { text: bi('5 less than 625', '625 से 5 कम'), test: n => n === 625 - 5 },
];
export const struckBy = (clue: number): number[] => TAMBOLA.flat().filter(n => TAMBOLA_CLUES[clue]?.test(n));

function tambolaGrid(d: Draw, struck: readonly number[], newly: readonly number[], at: number): void {
  TAMBOLA.forEach((row, r) =>
    row.forEach((n, c) => {
      const x = 76 + c * 44;
      const y = 40 + r * 36;
      const hot = newly.includes(n);
      box(d, x, y, 44, 36, String(n), { at: 0.1, size: 14, hot });
      if (struck.includes(n) || hot) {
        d.line([x + 6, y + 30], [x + 38, y + 6], { role: 'accent', stroke: 3, at: hot ? at : 0.2, dur: 0.3 });
      }
    }),
  );
}

const tambola: Lesson = {
  id: 'c3-maths-ch9-tambola',
  section: 'tambola',
  title: bi('Tambola', 'तंबोला'),
  steps: [
    step(
      'grid',
      bi(
        'Tambola: a grid of numbers between 570 and 630. Read a clue. Strike out every number that fits it.',
        'तंबोला: 570 और 630 के बीच की संख्याओं का जाल। एक संकेत पढ़ो। जो भी संख्या उसमें ठीक बैठे, उसे काट दो।',
      ),
      d => {
        tambolaGrid(d, [], struckBy(0), 1);
        d.text([160, 206], bi('Clue: 597', 'संकेत: 597'), { size: 16, at: 0.8 });
      },
      ['strike', 'number'],
    ),
    step(
      'four',
      bi(`Clue: a number with 4. Strike out ${struckBy(1).join(' and ')}.`, `संकेत: जिसमें 4 हो। ${struckBy(1).join(' और ')} काटो।`),
      d => {
        tambolaGrid(d, struckBy(0), struckBy(1), 1);
        d.text([160, 206], TAMBOLA_CLUES[1]?.text ?? same(''), { size: 16, at: 0.8 });
      },
      ['number', 'digit'],
    ),
    step(
      'between',
      bi(`Clue: between 595 and 605. Strike out ${struckBy(2).join(', ')}.`, `संकेत: 595 और 605 के बीच। ${struckBy(2).join(', ')} काटो।`),
      d => {
        tambolaGrid(d, [...struckBy(0), ...struckBy(1)], struckBy(2), 1);
        d.text([160, 206], TAMBOLA_CLUES[2]?.text ?? same(''), { size: 16, at: 0.8 });
      },
      ['number', 'range'],
    ),
    step(
      'tens',
      bi(
        `Clue: 1 as the tens digit. Strike out ${struckBy(3).join(' and ')}. In 614, 1 is in the tens place.`,
        `संकेत: दहाई का अंक 1। ${struckBy(3).join(' और ')} काटो। 614 में 1 दहाई के स्थान पर है।`,
      ),
      d => {
        tambolaGrid(d, [...struckBy(0), ...struckBy(1), ...struckBy(2)], struckBy(3), 1);
        d.text([160, 206], TAMBOLA_CLUES[3]?.text ?? same(''), { size: 16, at: 0.8 });
      },
      ['tens', 'digit'],
      askAt(
        bi('Which number has 1 as its tens digit?', 'किस संख्या में दहाई का अंक 1 है?'),
        same(616),
        [same(661), same(166)],
        0,
        bi('616 is 6 hundreds, 1 ten and 6 ones.', '616 मतलब 6 सैकड़े, 1 दहाई और 6 इकाई।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Ways of making a number, number sentences (p. 120, 122).

export const WAYS_368 = { number: 368, moreThan: 300, lessThan: 400 } as const;
export const WEBS: ReadonlyArray<{ centre: number; sentences: ReadonlyArray<readonly [number, '+' | '−', number]> }> = [
  {
    centre: 400,
    sentences: [
      [290, '+', 110],
      [200, '+', 200],
      [500, '−', 100],
      [350, '+', 50],
    ],
  },
  {
    centre: 775,
    sentences: [
      [750, '+', 25],
      [700, '+', 75],
      [800, '−', 25],
      [770, '+', 5],
    ],
  },
];
export const solve = ([a, op, b]: readonly [number, '+' | '−', number]): number => (op === '+' ? a + b : a - b);

function web(d: Draw, cx: number, w: (typeof WEBS)[number], at: number): void {
  d.circle([cx, 112], 24, { role: 'primary', stroke: 3, dash: true, at });
  d.text([cx, 118], same(w.centre), { size: 17, at });
  const spots: Pt[] = [
    [cx - 40, 52],
    [cx + 40, 52],
    [cx - 40, 172],
    [cx + 40, 172],
  ];
  w.sentences.forEach((s, i) => {
    const p = spots[i] ?? [cx, 52];
    d.line([cx + (p[0] - cx) * 0.3, 112 + (p[1] - 112) * 0.3], [p[0], p[1] + (p[1] < 112 ? 14 : -14)], { role: 'grid', stroke: 1.5, at: at + 0.3 + i * 0.4 });
    box(d, p[0] - 36, p[1] - 14, 72, 28, `${s[0]} ${s[1]} ${s[2]}`, { at: at + 0.4 + i * 0.4, size: 13 });
  });
}

const ways: Lesson = {
  id: 'c3-maths-ch9-ways',
  section: 'ways',
  title: bi('Many ways to make a number', 'संख्या बनाने के कई तरीके'),
  steps: [
    step(
      'parts',
      bi(
        `${WAYS_368.number} is ${hto(WAYS_368.number).en}. So ${WAYS_368.number} = ${expanded(WAYS_368.number)}.`,
        `${WAYS_368.number} में ${hto(WAYS_368.number).hi} हैं। तो ${WAYS_368.number} = ${expanded(WAYS_368.number)}।`,
      ),
      d => {
        tilesFor(d, WAYS_368.number, 40, 60, { s: 30, at: 0.2 });
        d.text([160, 160], hto(WAYS_368.number), { size: 14, at: 1.6 });
        equation(d, same(`${expanded(WAYS_368.number)} = ${WAYS_368.number}`), 2);
      },
      ['hundreds', 'tens'],
    ),
    step(
      'more-less',
      bi(
        `${WAYS_368.number} is ${WAYS_368.number - WAYS_368.moreThan} more than ${WAYS_368.moreThan}. It is also ${
          WAYS_368.lessThan - WAYS_368.number
        } less than ${WAYS_368.lessThan}.`,
        `${WAYS_368.number}, ${WAYS_368.moreThan} से ${WAYS_368.number - WAYS_368.moreThan} अधिक है। यह ${WAYS_368.lessThan} से ${
          WAYS_368.lessThan - WAYS_368.number
        } कम भी है।`,
      ),
      d => {
        const nl = numberLine(d, { min: 300, max: 400, step: 10, x0: 30, x1: 290, y: 120, labelEvery: 2, size: 12, at: 0.1 });
        pin(d, nl, WAYS_368.number, 0.5, 40);
        hop(d, nl.at(WAYS_368.moreThan), nl.at(WAYS_368.number), `+${WAYS_368.number - WAYS_368.moreThan}`, 1, { height: 26 });
        hop(d, nl.at(WAYS_368.lessThan), nl.at(WAYS_368.number), `−${WAYS_368.lessThan - WAYS_368.number}`, 1.8, { height: 26 });
        equation(
          d,
          same(
            `${WAYS_368.moreThan} + ${WAYS_368.number - WAYS_368.moreThan} = ${WAYS_368.lessThan} − ${WAYS_368.lessThan - WAYS_368.number} = ${
              WAYS_368.number
            }`,
          ),
          2.4,
          { size: 16 },
        );
      },
      ['more', 'less than'],
      askAt(
        bi(`${WAYS_368.lessThan} − ${WAYS_368.lessThan - WAYS_368.number} = ?`, `${WAYS_368.lessThan} − ${WAYS_368.lessThan - WAYS_368.number} = ?`),
        same(WAYS_368.number),
        [same(378), same(432)],
        1,
        bi(
          `From ${WAYS_368.lessThan}, go back ${WAYS_368.lessThan - WAYS_368.number} to reach ${WAYS_368.number}.`,
          `${WAYS_368.lessThan} से ${WAYS_368.lessThan - WAYS_368.number} पीछे जाओ, ${WAYS_368.number} पर पहुँचोगे।`,
        ),
      ),
    ),
    step(
      'sentences',
      bi(
        'Each box is a number sentence for the number in the middle: 290 + 110 = 400 and 750 + 25 = 775.',
        'हर खाने में बीच वाली संख्या का संख्या-वाक्य है: 290 + 110 = 400 और 750 + 25 = 775।',
      ),
      d => WEBS.forEach((w, i) => web(d, 80 + i * 160, w, 0.2 + i * 1.8)),
      ['number', 'add'],
      askAt(
        bi('Which sentence makes 775?', 'कौन-सा संख्या-वाक्य 775 बनाता है?'),
        same('700 + 75'),
        [same('700 + 57'), same('800 − 75')],
        2,
        bi('700 + 75 = 775. The others make 757 and 725.', '700 + 75 = 775। बाकी से 757 और 725 बनते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Skip and solve (p. 121).

export const SKIPS: ReadonlyArray<{ start: number; by: number; count: number; blanks: readonly number[] }> = [
  { start: 450, by: 100, count: 6, blanks: [2, 5] },
  { start: 880, by: 25, count: 5, blanks: [3] },
  { start: 830, by: 30, count: 6, blanks: [2, 3, 4] },
  { start: 845, by: 15, count: 6, blanks: [3, 4] },
];
export const skipRow = (s: (typeof SKIPS)[number]): number[] => Array.from({ length: s.count }, (_, i) => s.start + i * s.by);

function skipStrip(d: Draw, s: (typeof SKIPS)[number], y: number, at: number): void {
  const row = skipRow(s);
  const w = Math.min(48, (288 - (row.length - 1) * 10) / row.length);
  const gap = (288 - row.length * w) / Math.max(1, row.length - 1);
  row.forEach((v, i) => {
    const x = 16 + i * (w + gap);
    const blank = s.blanks.includes(i);
    box(d, x, y, w, 28, blank ? '' : String(v), { at: at + i * 0.1, size: 14, dash: blank });
    if (blank) {
      d.text([x + w / 2, y + 19], String(v), { size: 14, role: 'accent', at: at + 1.4 + i * 0.2 });
    }
    if (i > 0) {
      d.text([x - gap / 2, y - 4], `+${s.by}`, { size: 12, role: 'primary', at: at + 0.6 });
    }
  });
}

const skip: Lesson = {
  id: 'c3-maths-ch9-skip',
  section: 'skip',
  title: bi('Skip and solve', 'कूदो और बताओ'),
  steps: [
    step(
      'hundred',
      bi(
        `Each box is ${SKIPS[0]?.by ?? 0} more than the one before. The empty boxes are ${
          SKIPS[0]?.blanks.map(i => skipRow(SKIPS[0] ?? SKIPS[1]!)[i]).join(' and ') ?? ''
        }.`,
        `हर खाना पिछले से ${SKIPS[0]?.by ?? 0} अधिक है। खाली खाने ${SKIPS[0]?.blanks.map(i => skipRow(SKIPS[0] ?? SKIPS[1]!)[i]).join(' और ') ?? ''} हैं।`,
      ),
      d => {
        if (SKIPS[0]) {
          skipStrip(d, SKIPS[0], 90, 0.2);
        }
      },
      ['step', 'number'],
    ),
    step(
      'twenty-five',
      bi(
        'Count on by 25 in the top row, and by 30 in the bottom row. Fill the empty boxes.',
        'ऊपर की पंक्ति में 25-25 और नीचे की पंक्ति में 30-30 आगे गिनो। खाली खाने भरो।',
      ),
      d => {
        if (SKIPS[1] && SKIPS[2]) {
          skipStrip(d, SKIPS[1], 64, 0.2);
          skipStrip(d, SKIPS[2], 140, 1.8);
        }
      },
      ['step', 'number'],
      askAt(
        bi('880, 905, 930, ___ ? The numbers go up by 25.', '880, 905, 930, ___ ? संख्याएँ 25-25 बढ़ती हैं।'),
        same(930 + 25),
        [same(940), same(960)],
        0,
        bi('930 + 25 = 955.', '930 + 25 = 955।'),
      ),
    ),
    step(
      'fifteen',
      bi(
        'Here the numbers go up by 15. 845 + 15 = 860. 860 + 15 = 875. Find the next ones.',
        'यहाँ संख्याएँ 15-15 बढ़ती हैं। 845 + 15 = 860। 860 + 15 = 875। अगली संख्याएँ खोजो।',
      ),
      d => {
        if (SKIPS[3]) {
          skipStrip(d, SKIPS[3], 100, 0.2);
        }
      },
      ['step', 'number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The number detective (p. 123-124).

const zeros = (n: number) => [...String(n)].filter(c => c === '0').length;
const digits = (n: number) => [...String(n)].map(Number);
/** The clues of p. 123, Q5, as tests on a number. */
export const DETECTIVE: ReadonlyArray<{ clue: Bi; short: Bi; answer: number }> = [
  { clue: bi('2 zeros, very close to 99', '2 शून्य, 99 के बहुत समीप'), short: bi('two 0s, next to 99', 'दो 0, 99 के पास'), answer: 100 },
  {
    clue: bi('3 hundreds, 6 tens and 7 ones', '3 सैकड़े, 6 दहाई, 7 इकाई'),
    short: bi('3 hundreds, 6 tens, 7 ones', '3 सैकड़े, 6 दहाई, 7 इकाई'),
    answer: 300 + 60 + 7,
  },
  { clue: bi('zero tens and zero ones', 'शून्य दहाई और शून्य इकाई'), short: bi('0 tens, 0 ones', '0 दहाई, 0 इकाई'), answer: 400 },
  { clue: bi('a century and a half century', 'एक सैकड़ा और आधा सैकड़ा'), short: bi('100 + half of 100', '100 + 100 का आधा'), answer: 100 + 100 / 2 },
  { clue: bi('between 400 and 450, with a 5', '400 और 450 के बीच, एक अंक 5'), short: bi('400 to 450, has 5', '400–450, अंक 5'), answer: 425 },
];
export const DETECTIVE_NUMBERS = [150, 425, 367, 400, 100] as const;
/** Each clue as a test, to check that the book's answers fit (zeros, place values, ranges). */
export const detectiveFits = [
  (n: number) => zeros(n) === 2 && Math.abs(n - 99) === 1,
  (n: number) => n === 367,
  (n: number) => n % 100 === 0,
  (n: number) => n === 150,
  (n: number) => n > 400 && n < 450 && digits(n).includes(5),
] as const;

export const isRun = (n: number) => {
  const ds = digits(n);
  return ds.length === 3 && ((ds[1] === (ds[0] ?? 0) + 1 && ds[2] === (ds[1] ?? 0) + 1) || (ds[1] === (ds[0] ?? 0) - 1 && ds[2] === (ds[1] ?? 0) - 1));
};
export const isSameBothWays = (n: number) => String(n) === [...String(n)].reverse().join('');
export const isTriplet = (n: number) => /^(\d)\1\1$/.test(String(n));

const detective: Lesson = {
  id: 'c3-maths-ch9-detective',
  section: 'detective',
  title: bi('The number detective', 'संख्या जासूस'),
  steps: [
    step(
      'clues',
      bi(
        'Read each clue and find its number. 100 has two zeros and comes right after 99.',
        'हर संकेत पढ़ो और उसकी संख्या खोजो। 100 में दो शून्य हैं और यह 99 के ठीक बाद आता है।',
      ),
      d => {
        DETECTIVE.forEach((c, i) => {
          const y = 28 + i * 38;
          box(d, 8, y, 200, 30, c.short, { at: 0.2 + i * 0.5, size: 13 });
          box(d, 252, y, 60, 30, String(c.answer), { at: 0.4 + i * 0.5, size: 15, hot: true });
          arrow(d, [212, y + 15], [248, y + 15], { role: 'primary', at: 0.5 + i * 0.5 });
        });
      },
      ['detective', 'century'],
      askAt(
        bi('I am a century and a half century. Who am I?', 'मैं एक सैकड़ा और आधा सैकड़ा हूँ। मैं कौन हूँ?'),
        same(100 + 100 / 2),
        [same(105), same(50)],
        0,
        bi('A century is 100. Half a century is 50. 100 + 50 = 150.', 'एक सैकड़ा 100 है। आधा सैकड़ा 50 है। 100 + 50 = 150।'),
      ),
    ),
    step(
      'runs',
      bi(
        'Some numbers have digits in a row: 123, 345, 789 go up by 1. 876 and 321 go down. 111 and 222 have triplet digits.',
        'कुछ संख्याओं के अंक क्रम में हैं: 123, 345, 789 में 1-1 बढ़ते हैं। 876 और 321 में घटते हैं। 111 और 222 में त्रिक अंक हैं।',
      ),
      d => {
        [123, 345, 789].forEach((n, i) => box(d, 24 + i * 96, 40, 80, 34, String(n), { at: 0.2 + i * 0.3, size: 18 }));
        d.text([160, 96], bi('up by 1', '1-1 बढ़ते'), { size: 14, role: 'primary', at: 1 });
        [876, 321].forEach((n, i) => box(d, 72 + i * 96, 108, 80, 34, String(n), { at: 1.2 + i * 0.3, size: 18 }));
        d.text([160, 162], bi('down by 1', '1-1 घटते'), { size: 14, role: 'primary', at: 1.8 });
        [111, 222, 333].forEach((n, i) => box(d, 24 + i * 96, 170, 80, 30, String(n), { at: 2 + i * 0.2, size: 16, dash: true }));
        d.text([160, 222], bi('triplet digits', 'त्रिक अंक'), { size: 14, role: 'primary', at: 2.6 });
      },
      ['digit', 'pattern'],
    ),
    step(
      'both-ways',
      bi(
        '353 and 868 read the same from left to right and from right to left. 210, 404 and 800 have zeros.',
        '353 और 868 बाएँ से दाएँ और दाएँ से बाएँ एक जैसी पढ़ी जाती हैं। 210, 404 और 800 में शून्य हैं।',
      ),
      d => {
        [353, 868].forEach((n, i) => {
          const x = 40 + i * 130;
          box(d, x, 50, 100, 40, String(n), { at: 0.2 + i * 0.6, size: 22 });
          arrow(d, [x + 10, 104], [x + 90, 104], { role: 'primary', at: 0.6 + i * 0.6 });
          arrow(d, [x + 90, 116], [x + 10, 116], { role: 'accent', at: 0.9 + i * 0.6 });
        });
        [210, 404, 800].forEach((n, i) => box(d, 30 + i * 92, 150, 76, 34, String(n), { at: 2 + i * 0.2, size: 18 }));
      },
      ['same', 'zero'],
      askAt(
        bi('Which number reads the same from both sides?', 'कौन-सी संख्या दोनों ओर से एक जैसी पढ़ी जाती है?'),
        same(353),
        [same(335), same(533)],
        1,
        bi('353 backwards is 353 again. 335 backwards is 533.', '353 उल्टा पढ़ो तो फिर 353। 335 उल्टा 533 है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Six paper slips (p. 125).

export const SLIPS = 6;
/** A number can be made with the 6 slips of 100, 10 or 1 when its digits add up to 6. */
export const canMakeWithSlips = (n: number) => {
  const { h, t, o } = placeValues(n);
  return n < 1000 && h + t + o === SLIPS;
};
export const slipsFor = (n: number): number[] => {
  const { h, t, o } = placeValues(n);
  return [...Array<number>(h).fill(100), ...Array<number>(t).fill(10), ...Array<number>(o).fill(1)];
};

function slipRow(d: Draw, n: number, y: number, at: number): void {
  slipsFor(n).forEach((v, i) =>
    box(d, 18 + i * 42, y, 38, 30, String(v), { at: at + i * 0.15, size: 14, role: v === 100 ? 'primary' : v === 10 ? 'accent' : 'ink' }),
  );
  d.text([292, y + 21], same(`= ${n}`), { size: 17, at: at + 1 });
}

const slips: Lesson = {
  id: 'c3-maths-ch9-slips',
  section: 'making',
  title: bi('Six paper slips', 'छह पर्चियाँ'),
  steps: [
    step(
      'six',
      bi(
        `Write 100, 10 or 1 on each of ${SLIPS} slips. Six slips of 100 make 600. Four of 100 and two of 10 make 420.`,
        `${SLIPS} पर्चियों में से हर एक पर 100, 10 या 1 लिखो। 100 वाली छह पर्चियाँ = 600। 100 की चार और 10 की दो = 420।`,
      ),
      d => {
        slipRow(d, 600, 60, 0.2);
        slipRow(d, 420, 130, 1.6);
      },
      ['slip', 'paper'],
    ),
    step(
      'make',
      bi(
        'To make 231, write 100 on 2 slips, 10 on 3 slips and 1 on 1 slip. For 123: 1, 2 and 3 slips.',
        '231 बनाने के लिए 2 पर्चियों पर 100, 3 पर 10 और 1 पर 1 लिखो। 123 के लिए: 1, 2 और 3 पर्चियाँ।',
      ),
      d => {
        slipRow(d, 231, 60, 0.2);
        slipRow(d, 123, 130, 1.6);
      },
      ['slip', 'number'],
    ),
    step(
      'rule',
      bi(
        `The digits must add up to ${SLIPS}: 2 + 3 + 1 = 6. The largest number is 600. The smallest is 6.`,
        `अंकों का जोड़ ${SLIPS} होना चाहिए: 2 + 3 + 1 = 6। सबसे बड़ी संख्या 600 है। सबसे छोटी 6 है।`,
      ),
      d => {
        slipRow(d, 6, 60, 0.2);
        d.text([160, 140], bi('largest: 600, smallest: 6', 'सबसे बड़ी: 600, सबसे छोटी: 6'), { size: 16, at: 1.4 });
        d.text([160, 170], bi('500 uses only 5 slips, not 6', '500 में केवल 5 पर्चियाँ लगती हैं, 6 नहीं'), { size: 14, role: 'accent', at: 1.8 });
      },
      ['smallest', 'slip'],
      askAt(
        bi('Which number can be made with the 6 slips?', 'इन 6 पर्चियों से कौन-सी संख्या बन सकती है?'),
        same(231),
        [same(500), same(432)],
        0,
        bi('2 + 3 + 1 = 6 slips. 500 needs 5 slips and 432 needs 9.', '2 + 3 + 1 = 6 पर्चियाँ। 500 के लिए 5 और 432 के लिए 9 चाहिए।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// My numbers: 3 and 8 (p. 126).

export const MY_DIGITS = [3, 8] as const;
export const numbersFrom = (ds: readonly number[], len: number): number[] => {
  let out = [0];
  for (let i = 0; i < len; i++) {
    out = out.flatMap(v => ds.map(dg => v * 10 + dg));
  }
  return [...new Set(out)].sort((a, b) => a - b);
};

const myNumbers: Lesson = {
  id: 'c3-maths-ch9-my-numbers',
  section: 'making',
  title: bi('Numbers from 3 and 8', '3 और 8 से संख्याएँ'),
  steps: [
    step(
      'two',
      bi(
        `Use only 3 and 8. You may use a digit twice. Two-digit numbers: ${numbersFrom(MY_DIGITS, 2).join(', ')}.`,
        `केवल 3 और 8 लो। एक अंक दो बार भी ले सकते हो। 2 अंकों की संख्याएँ: ${numbersFrom(MY_DIGITS, 2).join(', ')}।`,
      ),
      d => {
        numbersFrom(MY_DIGITS, 2).forEach((n, i) => box(d, 30 + i * 68, 80, 56, 40, String(n), { at: 0.2 + i * 0.3, size: 20 }));
        d.text([160, 160], bi('smaller to greater →', 'छोटी से बड़ी →'), { size: 14, role: 'primary', at: 1.6 });
      },
      ['number', 'digit'],
    ),
    step(
      'three',
      bi(
        `Three-digit numbers: ${numbersFrom(MY_DIGITS, 3).length} of them. The smallest is ${numbersFrom(MY_DIGITS, 3)[0] ?? 0}. The largest is ${
          numbersFrom(MY_DIGITS, 3).slice(-1)[0] ?? 0
        }.`,
        `3 अंकों की संख्याएँ: ${numbersFrom(MY_DIGITS, 3).length}। सबसे छोटी ${numbersFrom(MY_DIGITS, 3)[0] ?? 0} है। सबसे बड़ी ${
          numbersFrom(MY_DIGITS, 3).slice(-1)[0] ?? 0
        } है।`,
      ),
      d => {
        numbersFrom(MY_DIGITS, 3).forEach((n, i) =>
          box(d, 22 + (i % 4) * 72, 54 + Math.floor(i / 4) * 56, 62, 40, String(n), { at: 0.2 + i * 0.2, size: 18, hot: i === 7 }),
        );
        d.text([160, 194], bi('smaller to greater →', 'छोटी से बड़ी →'), { size: 14, role: 'primary', at: 2 });
      },
      ['smallest', 'digit'],
      askAt(
        bi('Which is the largest number you can make with 3 and 8?', '3 और 8 से सबसे बड़ी कौन-सी संख्या बनती है?'),
        same(numbersFrom(MY_DIGITS, 3).slice(-1)[0] ?? 0),
        [same(883), same(838)],
        2,
        bi('888 has 8 hundreds, 8 tens and 8 ones: the most.', '888 में 8 सैकड़े, 8 दहाई और 8 इकाई हैं: सबसे अधिक।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word numbers, Bhutasankhya (p. 126-127).

export type WordCard = { word: Bi; value: number; icon: (d: Draw, c: Pt, at: number) => void };

const twinsIcon = (d: Draw, c: Pt, at: number) => {
  front(d, { at: [c[0] - 12, c[1] + 22], pose: 'stand', height: 44, start: at });
  front(d, { at: [c[0] + 12, c[1] + 22], pose: 'stand', height: 44, start: at });
};
const towerIcon = (n: number) => (d: Draw, c: Pt, at: number) => {
  const xs = n === 1 ? [0] : [-24, -8, 8, 24];
  if (n > 1) {
    d.rect([c[0] - 20, c[1] - 2], [c[0] + 20, c[1] + 22], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at });
  }
  xs.forEach(dx => {
    const top = n === 1 ? c[1] - 26 : c[1] - 18;
    d.poly(
      [
        [c[0] + dx - (n === 1 ? 8 : 3), c[1] + 22],
        [c[0] + dx - (n === 1 ? 4 : 2), top],
        [c[0] + dx + (n === 1 ? 4 : 2), top],
        [c[0] + dx + (n === 1 ? 8 : 3), c[1] + 22],
      ],
      { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.5, at },
    );
  });
};
const wordsIcon = (en: string[], hi: string[]) => (d: Draw, c: Pt, at: number) => {
  const top = c[1] - ((en.length - 1) * 13) / 2 + 4;
  en.forEach((_, i) => d.text([c[0], top + i * 13], bi(en[i] ?? '', hi[i] ?? ''), { size: 12, at }));
};
const palmIcon = (d: Draw, c: Pt, at: number) => {
  d.poly(ellipse([c[0], c[1] + 10], 12, 13, 14), { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at });
  [-9, -4, 1, 6].forEach((dx, i) => d.line([c[0] + dx, c[1]], [c[0] + dx, c[1] - 14 - (i === 1 || i === 2 ? 4 : 0)], { role: 'ink', stroke: 3, at }));
  d.line([c[0] + 11, c[1] + 8], [c[0] + 20, c[1] - 2], { role: 'ink', stroke: 3, at });
};
const compassIcon = (d: Draw, c: Pt, at: number) => {
  d.line([c[0], c[1] - 13], [c[0], c[1] + 13], { role: 'ink', stroke: 2, at });
  d.line([c[0] - 13, c[1]], [c[0] + 13, c[1]], { role: 'ink', stroke: 2, at });
  (
    [
      [0, -18, 'N', 'उ'],
      [21, 4, 'E', 'पू'],
      [0, 26, 'S', 'द'],
      [-21, 4, 'W', 'प'],
    ] as const
  ).forEach(([dx, dy, en, hi]) => d.text([c[0] + dx, c[1] + dy], bi(en, hi), { size: 12, at }));
};
const eyesIcon = (d: Draw, c: Pt, at: number) => {
  [-14, 14].forEach(dx => {
    d.poly(ellipse([c[0] + dx, c[1]], 11, 6, 14), { role: 'ink', stroke: 2, at });
    d.circle([c[0] + dx, c[1]], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  });
};
const hexIcon = (d: Draw, c: Pt, at: number) => {
  d.poly(regularPolygon(6, 16, c[0], c[1]), { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.5, at });
};

export const WORD_CARDS = {
  moon: { word: bi('Moon', 'चंद्रमा'), value: 1, icon: (d: Draw, c: Pt, at: number) => thing(d, 'moon', { at: c, size: 16, start: at }) },
  twins: { word: bi('Twins', 'जुड़वाँ'), value: 2, icon: twinsIcon },
  qutub: { word: bi('Qutub Minar', 'कुतुब मीनार'), value: 1, icon: towerIcon(1) },
  charminar: { word: bi('Char Minar', 'चार मीनार'), value: 4, icon: towerIcon(4) },
  swaras: { word: bi('Seven notes', 'सात स्वर'), value: 7, icon: wordsIcon(['Sa Re Ga', 'Ma Pa', 'Dha Ni'], ['सा रे गा', 'मा पा', 'धा नी']) },
  palm: { word: bi('Palm', 'हथेली'), value: 5, icon: palmIcon },
  trikala: { word: bi('Three times', 'त्रिकाल'), value: 3, icon: wordsIcon(['past', 'present', 'future'], ['भूत', 'वर्तमान', 'भविष्य']) },
  directions: { word: bi('Directions', 'दिशाएँ'), value: 4, icon: compassIcon },
  eyes: { word: bi('Eyes', 'आँखें'), value: 2, icon: eyesIcon },
  senses: { word: bi('Senses', 'ज्ञानेंद्रियाँ'), value: 5, icon: wordsIcon(['eye', 'ear, nose', 'tongue', 'skin'], ['आँख', 'कान, नाक', 'जीभ', 'त्वचा']) },
  hexagon: { word: bi('Hexagon', 'षड्भुज'), value: 6, icon: hexIcon },
} satisfies Record<string, WordCard>;
export type WordCardName = keyof typeof WORD_CARDS;

/** The book's word numbers: the cards are read left to right, one digit each. */
export const WORD_NUMBERS: ReadonlyArray<readonly [WordCardName, WordCardName]> = [
  ['moon', 'twins'],
  ['qutub', 'charminar'],
  ['swaras', 'moon'],
  ['palm', 'trikala'],
  ['directions', 'eyes'],
  ['senses', 'hexagon'],
];
export const wordNumber = (pair: readonly WordCardName[]): number => Number(pair.map(n => WORD_CARDS[n].value).join(''));

function wordCard(d: Draw, x: number, name: WordCardName, at: number): void {
  const card = WORD_CARDS[name];
  d.rect([x, 34], [x + 64, 122], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.4, at });
  card.icon(d, [x + 32, 72], at + 0.2);
  d.text([x + 32, 140], card.word, { size: 12, at: at + 0.3 });
  d.text([x + 32, 170], same(card.value), { size: 20, role: 'primary', at: at + 1 });
}

function wordPair(d: Draw, left: number, pair: readonly [WordCardName, WordCardName], at: number): void {
  wordCard(d, left, pair[0], at);
  wordCard(d, left + 70, pair[1], at + 0.4);
  d.text([left + 67, 206], same(`= ${wordNumber(pair)}`), { size: 18, at: at + 1.8 });
}

const wordNumbers: Lesson = {
  id: 'c3-maths-ch9-word-numbers',
  section: 'words',
  title: bi('Numbers in words: Bhutasankhya', 'शब्दों से संख्याएँ: भूत-संख्या'),
  steps: [
    step(
      'moon-twins',
      bi(
        `There is 1 moon, so Moon means 1. Twins means 2. Moon, Twins is ${wordNumber(
          WORD_NUMBERS[0] ?? ['moon', 'twins'],
        )}. Qutub Minar, Char Minar is ${wordNumber(WORD_NUMBERS[1] ?? ['moon', 'twins'])}.`,
        `चंद्रमा 1 है, जुड़वाँ 2। चंद्रमा, जुड़वाँ = ${wordNumber(WORD_NUMBERS[0] ?? ['moon', 'twins'])}। कुतुब मीनार, चार मीनार = ${wordNumber(
          WORD_NUMBERS[1] ?? ['moon', 'twins'],
        )}।`,
      ),
      d => {
        wordPair(d, 12, WORD_NUMBERS[0] ?? ['moon', 'twins'], 0.2);
        wordPair(d, 174, WORD_NUMBERS[1] ?? ['moon', 'twins'], 2);
      },
      ['moon', 'twin'],
    ),
    step(
      'notes-palm',
      bi(
        `Seven notes means 7. A palm has 5 fingers. Three times (past, present, future) means 3. So ${wordNumber(
          WORD_NUMBERS[2] ?? ['moon', 'twins'],
        )} and ${wordNumber(WORD_NUMBERS[3] ?? ['moon', 'twins'])}.`,
        `सात स्वर = 7। हथेली में 5 उँगलियाँ। त्रिकाल (भूत, वर्तमान, भविष्य) = 3। तो ${wordNumber(WORD_NUMBERS[2] ?? ['moon', 'twins'])} और ${wordNumber(
          WORD_NUMBERS[3] ?? ['moon', 'twins'],
        )}।`,
      ),
      d => {
        wordPair(d, 12, WORD_NUMBERS[2] ?? ['moon', 'twins'], 0.2);
        wordPair(d, 174, WORD_NUMBERS[3] ?? ['moon', 'twins'], 2);
      },
      ['palm', 'number'],
    ),
    step(
      'try',
      bi(
        `There are 4 directions and 2 eyes: ${wordNumber(WORD_NUMBERS[4] ?? ['moon', 'twins'])}. 5 senses and a hexagon's 6 sides: ${wordNumber(
          WORD_NUMBERS[5] ?? ['moon', 'twins'],
        )}.`,
        `4 दिशाएँ और 2 आँखें: ${wordNumber(WORD_NUMBERS[4] ?? ['moon', 'twins'])}। 5 ज्ञानेंद्रियाँ और षड्भुज की 6 भुजाएँ: ${wordNumber(
          WORD_NUMBERS[5] ?? ['moon', 'twins'],
        )}।`,
      ),
      d => {
        wordPair(d, 12, WORD_NUMBERS[4] ?? ['moon', 'twins'], 0.2);
        wordPair(d, 174, WORD_NUMBERS[5] ?? ['moon', 'twins'], 2);
      },
      ['eye', 'hexagon'],
      askAt(
        bi('Directions, then Eyes. Which number is it?', 'दिशाएँ, फिर आँखें। यह कौन-सी संख्या है?'),
        same(wordNumber(WORD_NUMBERS[4] ?? ['moon', 'twins'])),
        [same(24), same(4 + 2)],
        0,
        bi('4 directions, then 2 eyes: 4 tens and 2 ones, 42.', '4 दिशाएँ, फिर 2 आँखें: 4 दहाई और 2 इकाई, 42।'),
      ),
    ),
  ],
};

const sections: Section[] = [
  { id: 'big', title: bi('Big numbers', 'बड़ी संख्याएँ'), ref: '9' },
  { id: 'tiles', title: bi('Tiles for numbers', 'टाइल्स से संख्याएँ'), ref: '9' },
  { id: 'line', title: bi('The number line', 'संख्या-रेखा'), ref: '9' },
  { id: 'tambola', title: bi('Tambola', 'तंबोला'), ref: '9' },
  { id: 'ways', title: bi('Ways to make a number', 'संख्या बनाने के तरीके'), ref: '9' },
  { id: 'skip', title: bi('Skip and solve', 'कूदो और बताओ'), ref: '9' },
  { id: 'detective', title: bi('The number detective', 'संख्या जासूस'), ref: '9' },
  { id: 'making', title: bi('Making numbers', 'संख्याएँ बनाना'), ref: '9' },
  { id: 'words', title: bi('Word numbers', 'शब्द संख्यांक'), ref: '9' },
];

export const CHAPTER_9: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 9,
  topicId: 'class3.maths.9',
  title: chapterTitle(3, 'maths', 9),
  sections,
  lessons: [crows, tiles, numberLineLesson, neighbourLesson, cranes, tambola, ways, skip, detective, slips, myNumbers, wordNumbers],
};

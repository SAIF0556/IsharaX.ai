/**
 * Picture lessons for Class 3 Maths, chapter 14: The Surajkund Fair (सूरजकुंड मेला). Book: Maths Mela, cemm114.pdf /
 * chmm114.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch14-`.
 * Test: __tests__/lineart/class3/maths/chapter14.test.ts.
 *
 * Symmetry at the fair (malas, rangoli and kolam, masks, the painter's trick, the mirror game), tiling without gaps
 * or overlaps, and reading the fair's map. The book's loudspeaker announcement is shown as a notice board, so no
 * step depends on sound.
 *
 * Hindi words are the Hindi book's: माला, मोती, सममित, रंगोली, कोलम, मुखौटा, चित्रकार, दर्पण, गोटियाँ, टाइल,
 * मानचित्र, निकास, प्रवेश, चौपाल, तालाब, पार्किंग, विशाल झूला, दादाजी, दादीजी.
 */
import type { Draw } from '@/lineart/draw';
import { equation, regularPolygon } from '@/lineart/gen/shapes';
import { arrow, askAt, bi, cross, ellipse, same, tag, tick } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, worked out.

/** A mala as a string of bead kinds, top to bottom: 'o' a round bead, 'x' a square bead. */
export type Mala = string;
/** A mala is symmetrical when its two halves match: it reads the same from both ends. */
export const isSymmetric = (m: Mala) => m === [...m].reverse().join('');
/** Every mala of `a` round and `b` square beads. */
export function allMalas(a: number, b: number): Mala[] {
  const out: Mala[] = [];
  const grow = (s: string, ra: number, rb: number): void => {
    if (ra === 0 && rb === 0) {
      out.push(s);
      return;
    }
    if (ra > 0) grow(`${s}o`, ra - 1, rb);
    if (rb > 0) grow(`${s}x`, ra, rb - 1);
  };
  grow('', a, b);
  return out;
}
export const symmetricMalas = (a: number, b: number) => allMalas(a, b).filter(isSymmetric);
/** The book's malas: 8 beads, 4 of one kind and 4 of another (p. 178); then 6 and 2 (p. 179). */
export const BEADS = { a: 4, b: 4 } as const;
export const BEADS_6_2 = { a: 6, b: 2 } as const;
/** Malas we show for "tick the symmetrical ones" (our own, each 4 + 4). */
export const MALAS_TO_CHECK: readonly Mala[] = ['ooxxxxoo', 'oxoxoxox', 'xooxxoox', 'ooooxxxx', 'xoxooxox'];

/** The mirror game (p. 184): 4 x 4 holes on each side of the line. A counter is [row, column], columns 0 to 3 from the left. */
export type Counter = readonly [number, number];
export const COLS = 4;
/** Soni's counters, on the left board. */
export const SONI: readonly Counter[] = [
  [0, 1],
  [1, 3],
  [2, 0],
  [3, 2],
];
/** The mirror image on the right board keeps the row and the distance from the line, so the column flips. */
export const mirrorOf = (c: Counter): Counter => [c[0], COLS - 1 - c[1]];
/** Which hole from the line (1 = right next to it) a counter on the left board sits in. */
export const holeFromLine = (c: Counter) => COLS - c[1];
const sameHole = (a: Counter, b: Counter) => a[0] === b[0] && a[1] === b[1];
/** Avi's first try on the right board: the bottom counter is one hole too far from the line. */
export const AVI_TRY: readonly Counter[] = SONI.map((c, i) => (i === SONI.length - 1 ? ([c[0], COLS - c[1]] as Counter) : mirrorOf(c)));
export const wrongCounters = (mine: readonly Counter[], theirs: readonly Counter[]) => theirs.filter(t => !mine.some(m => sameHole(mirrorOf(m), t)));
const LAST = SONI[SONI.length - 1] ?? [0, 0];
const nth = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;

/** The painter's charge in "Tit for Tat" (p. 183). */
export const PAINTER_FEE = 200;

/** How many of each piece fill the hexagon without gaps or overlaps (p. 185). */
export const HEXAGON_FILL = { triangle: 6, rhombus: 3, trapezium: 2 } as const;
/** Shapes that cover a path with no gaps (copies of one shape). */
export const TILES = [
  { name: bi('Square', 'वर्ग'), fits: true },
  { name: bi('Triangle', 'त्रिभुज'), fits: true },
  { name: bi('Hexagon', 'षट्भुज'), fits: true },
  { name: bi('Circle', 'वृत्त'), fits: false },
] as const;

/** The fair map (ours, drawn for this lesson): its places and its two exits, as on the book's map (p. 189). */
export const EXITS = 2;
export const PLACES = {
  entry: { name: bi('Entry', 'प्रवेश'), at: [160, 226] as Pt },
  exitTop: { name: bi('Exit', 'निकास'), at: [160, 22] as Pt },
  exitRight: { name: bi('Exit', 'निकास'), at: [298, 124] as Pt },
  chaupal: { name: bi('Chaupal', 'चौपाल'), at: [40, 124] as Pt },
  atm: { name: bi('ATM', 'एटीएम'), at: [100, 62] as Pt },
  parking: { name: bi('Parking', 'पार्किंग'), at: [228, 62] as Pt },
  pond: { name: bi('Pond', 'तालाब'), at: [228, 180] as Pt },
  wheel: { name: bi('Giant wheel', 'विशाल झूला'), at: [92, 180] as Pt },
} as const;
/** The walk from the entry to the chaupal: up the middle lane, left at the crossing, to the end. */
export const TO_CHAUPAL: readonly Pt[] = [
  [160, 214],
  [160, 124],
  [62, 124],
];
export const TURN_TO_CHAUPAL = bi('Left', 'बाएँ');

// ---------------------------------------------------------------------------------------------------
// Drawings.

/** A hanging mala: beads top to bottom from (x, y), round beads filled, square beads open, so kinds differ without colour. */
export function drawMala(d: Draw, m: Mala, x: number, y: number, at: number, gap = 18, fold = false): void {
  d.line([x, y - 10], [x, y + (m.length - 1) * gap + 10], { role: 'ink', stroke: 1.2, at, dur: 0.2 });
  [...m].forEach((k, i) => {
    const c: Pt = [x, y + i * gap];
    if (k === 'o') d.circle(c, 6.5, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.8, at: at + 0.05 * i });
    else d.rect([c[0] - 6, c[1] - 6], [c[0] + 6, c[1] + 6], { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: at + 0.05 * i });
  });
  if (fold) {
    const mid = y + ((m.length - 1) * gap) / 2;
    d.line([x - 16, mid], [x + 16, mid], { role: 'ink', stroke: 1.5, dash: true, at: at + 0.5 });
  }
}

/** A rangoli: a round centre, petals and dots, with four lines of symmetry. */
function rangoli(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r * 0.22, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at });
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    const big = k % 2 === 0;
    const pc: Pt = [c[0] + r * (big ? 0.5 : 0.44) * Math.cos(a), c[1] + r * (big ? 0.5 : 0.44) * Math.sin(a)];
    const pts = ellipse([0, 0], r * (big ? 0.26 : 0.17), r * (big ? 0.12 : 0.09), 14).map(
      ([px, py]) => [pc[0] + px * Math.cos(a) - py * Math.sin(a), pc[1] + px * Math.sin(a) + py * Math.cos(a)] as Pt,
    );
    d.poly(pts, { role: big ? 'primary' : 'accent', stroke: 2, fill: big ? 'primary' : 'tint', fillOpacity: 0.4, at: at + 0.1 + k * 0.08 });
    d.circle([c[0] + r * 0.92 * Math.cos(a), c[1] + r * 0.92 * Math.sin(a)], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.8 });
  }
}

/** A cat mask; `even` puts the eye holes at mirror places, otherwise one eye sits off. */
function catMask(d: Draw, c: Pt, s: number, at: number, even = true): void {
  d.poly(
    [
      [c[0] - s, c[1] - s * 0.2],
      [c[0] - s * 0.85, c[1] - s * 1.1],
      [c[0] - s * 0.4, c[1] - s * 0.7],
      [c[0] + s * 0.4, c[1] - s * 0.7],
      [c[0] + s * 0.85, c[1] - s * 1.1],
      [c[0] + s, c[1] - s * 0.2],
      [c[0] + s * 0.7, c[1] + s * 0.7],
      [c[0], c[1] + s * 0.95],
      [c[0] - s * 0.7, c[1] + s * 0.7],
    ],
    { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at, dur: 0.3 },
  );
  d.poly(ellipse([c[0] - s * 0.4, c[1] - s * 0.15], s * 0.2, s * 0.13, 14), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.15, at: at + 0.3 });
  const right: Pt = even ? [c[0] + s * 0.4, c[1] - s * 0.15] : [c[0] + s * 0.62, c[1] + s * 0.25];
  d.poly(ellipse(right, s * 0.2, s * 0.13, 14), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.15, at: at + 0.4 });
  d.poly(
    [
      [c[0] - s * 0.1, c[1] + s * 0.2],
      [c[0] + s * 0.1, c[1] + s * 0.2],
      [c[0], c[1] + s * 0.32],
    ],
    { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.5 },
  );
}

/** One half of a face, to the left of x (mirrored to the right when `flip`). */
function halfFace(d: Draw, x: number, y: number, at: number, flip = false, dash = false): void {
  const f = flip ? -1 : 1;
  const outline: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = Math.PI / 2 + (Math.PI * i) / 12;
    return [x + f * 46 * Math.cos(a), y - 56 * Math.sin(a)] as Pt;
  });
  d.path(outline, { role: 'ink', stroke: 2.5, at, dur: 0.4, dash });
  d.circle([x - f * 18, y - 12], 5, { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.3 });
  d.path(
    [
      [x - f * 20, y - 26],
      [x - f * 12, y - 30],
      [x - f * 4, y - 28],
    ],
    { role: 'ink', stroke: 2, at: at + 0.3, dash },
  );
  d.path(
    [
      [x, y + 26],
      [x - f * 10, y + 24],
      [x - f * 18, y + 18],
    ],
    { role: 'accent', stroke: 2.5, at: at + 0.4, dash },
  );
  d.path(
    [
      [x, y - 4],
      [x - f * 4, y + 10],
      [x, y + 12],
    ],
    { role: 'ink', stroke: 1.8, at: at + 0.35, dash },
  );
}

/** A teapot: spout on one side, handle on the other, so it has no line of symmetry. */
function teapot(d: Draw, c: Pt, at: number): void {
  d.poly(ellipse(c, 30, 22, 24), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.path(
    [
      [c[0] + 26, c[1] + 4],
      [c[0] + 44, c[1] - 8],
      [c[0] + 50, c[1] - 20],
    ],
    { role: 'ink', stroke: 4, at: at + 0.2 },
  );
  d.path(
    [
      [c[0] - 28, c[1] - 10],
      [c[0] - 42, c[1] - 8],
      [c[0] - 42, c[1] + 8],
      [c[0] - 28, c[1] + 10],
    ],
    { role: 'ink', stroke: 3, at: at + 0.3 },
  );
  d.line([c[0] - 10, c[1] - 24], [c[0] + 10, c[1] - 24], { role: 'ink', stroke: 3, at: at + 0.4 });
}

/** A butterfly: two matching wings about a body line. */
function butterfly(d: Draw, c: Pt, at: number): void {
  for (const f of [-1, 1]) {
    d.poly(ellipse([c[0] + f * 16, c[1] - 10], 15, 12, 16), { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: at + 0.1 });
    d.poly(ellipse([c[0] + f * 12, c[1] + 12], 10, 9, 14), { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: at + 0.2 });
  }
  d.line([c[0], c[1] - 22], [c[0], c[1] + 22], { role: 'ink', stroke: 3.5, at });
}

/** The mirror game boards: Soni's side on the right of the mirror line, the other side on the left. */
function boards(d: Draw, at: number): { soni: (c: Counter) => Pt; other: (c: Counter) => Pt } {
  const cell = 26;
  const top = 70;
  const line = 160;
  const soni = (c: Counter): Pt => [line - 14 - COLS * cell + (c[1] + 0.5) * cell, top + (c[0] + 0.5) * cell];
  const other = (c: Counter): Pt => [line + 14 + (c[1] + 0.5) * cell, top + (c[0] + 0.5) * cell];
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 4; k++) {
      d.circle(soni([r, k]), 8, { role: 'grid', stroke: 1.2, at: at + 0.02 * (r * 4 + k) });
      d.circle(other([r, k]), 8, { role: 'grid', stroke: 1.2, at: at + 0.02 * (r * 4 + k) });
    }
  }
  d.line([line, top - 14], [line, top + 4 * cell + 6], { role: 'ink', stroke: 4, at: at + 0.4 });
  d.text([line - 14 - 2 * cell, top - 22], bi("Soni's side", 'सोनी की ओर'), { size: 13, at: at + 0.2 });
  d.text([line + 14 + 2 * cell, top - 22], bi("Avi's side", 'अवि की ओर'), { size: 13, at: at + 0.2 });
  return { soni, other };
}

function counter(d: Draw, c: Pt, at: number, ring = false): void {
  if (ring) d.circle(c, 8, { role: 'accent', stroke: 3.5, at });
  else d.circle(c, 8, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.9, at });
}

// ---------------------------------------------------------------------------------------------------
// Malas (p. 178-179).

const [MALA_YES = '', MALA_NO = ''] = MALAS_TO_CHECK;
export const letter = (i: number) => String.fromCharCode(65 + i);
/** The malas offered in the check: one symmetrical, two not. */
export const MALA_CHOICES = [1, 2, 3] as const;

const malas: Lesson = {
  id: 'c3-maths-ch14-malas',
  section: 'symmetry',
  title: bi('Symmetrical malas', 'सममित मालाएँ'),
  steps: [
    step(
      'halves',
      bi(
        `Soni and Avi make malas with ${BEADS.a + BEADS.b} beads, ${BEADS.a} of each kind. If both halves match, the mala is symmetrical.`,
        `सोनी और अवि ${BEADS.a + BEADS.b} मोतियों की माला बनाते हैं, हर तरह के ${BEADS.a}। दोनों आधे भाग मिलें तो माला सममित है।`,
      ),
      d => {
        drawMala(d, MALA_YES, 90, 40, 0.1, 18, true);
        drawMala(d, MALA_NO, 230, 40, 0.8, 18, true);
        tick(d, [90, 200], 12, { at: 1.6 });
        cross(d, [230, 200], 10, { at: 1.8 });
        d.text([90, 226], bi('symmetrical', 'सममित'), { size: 13, at: 1.6 });
        d.text([230, 226], bi('not symmetrical', 'सममित नहीं'), { size: 13, at: 1.8 });
      },
      ['necklace', 'symmetry'],
    ),
    step(
      'check',
      bi(
        'Fold each mala at the middle in your mind. Do the two halves land on each other bead by bead?',
        'हर माला को मन में बीच से मोड़ो। क्या दोनों आधे भाग मोती-मोती मिलते हैं?',
      ),
      d => {
        MALAS_TO_CHECK.forEach((m, i) => {
          const x = 40 + i * 60;
          drawMala(d, m, x, 30, 0.1 + i * 0.4, 18, true);
          if (isSymmetric(m)) tick(d, [x, 196], 10, { at: 0.5 + i * 0.4 });
          else cross(d, [x, 196], 8, { at: 0.5 + i * 0.4 });
          d.text([x, 222], same(letter(i)), { size: 14, at: 0.3 + i * 0.4 });
        });
      },
      ['same', 'half'],
      askAt(
        bi('Which mala is symmetrical?', 'कौन-सी माला सममित है?'),
        same(letter(MALA_CHOICES.find(i => isSymmetric(MALAS_TO_CHECK[i] ?? '')) ?? 0)),
        MALA_CHOICES.filter(i => !isSymmetric(MALAS_TO_CHECK[i] ?? '')).map(i => same(letter(i))),
        1,
        bi('Its top half and bottom half are mirror images of each other.', 'इसका ऊपरी आधा और निचला आधा एक-दूसरे का दर्पण प्रतिबिंब हैं।'),
      ),
    ),
    step(
      'how-many',
      bi(
        `With ${BEADS.a} round and ${BEADS.b} square beads there are ${symmetricMalas(BEADS.a, BEADS.b).length} symmetrical malas. With 6 and 2 there are ${
          symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).length
        }.`,
        `${BEADS.a} गोल और ${BEADS.b} चौकोर मोतियों से ${symmetricMalas(BEADS.a, BEADS.b).length} सममित मालाएँ बनती हैं। 6 और 2 से ${
          symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).length
        }।`,
      ),
      d => {
        symmetricMalas(BEADS.a, BEADS.b).forEach((m, i) => drawMala(d, m, 24 + i * 28, 30, 0.1 + i * 0.2, 14));
        symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).forEach((m, i) => drawMala(d, m, 206 + i * 28, 30, 1.5 + i * 0.2, 14));
        d.text([94, 160], same(`${BEADS.a} + ${BEADS.b}`), { size: 14, at: 1.2 });
        d.text([248, 160], same(`${BEADS_6_2.a} + ${BEADS_6_2.b}`), { size: 14, at: 2.4 });
        d.line([180, 20], [180, 170], { role: 'grid', stroke: 1, at: 1.4 });
        equation(d, bi('The top half decides the bottom half.', 'ऊपरी आधा, निचला आधा तय करता है।'), 2.8);
      },
      ['necklace', 'symmetry'],
      askAt(
        bi('How many symmetrical malas can you make with 6 round and 2 square beads?', '6 गोल और 2 चौकोर मोतियों से कितनी सममित मालाएँ बनेंगी?'),
        same(symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).length),
        [same(2), same(6)],
        2,
        bi('The top 4 beads hold 3 round and 1 square: the square can sit in 4 places.', 'ऊपर के 4 मोतियों में 3 गोल और 1 चौकोर: चौकोर 4 जगह आ सकता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Rangoli and kolam (p. 179-181).

const rangoliLesson: Lesson = {
  id: 'c3-maths-ch14-rangoli',
  section: 'symmetry',
  title: bi('Rangoli halves', 'रंगोली के आधे भाग'),
  steps: [
    step(
      'line',
      bi(
        'At the Tamil Nadu stall, Amma draws a kolam. A line through the middle cuts it into two halves that match exactly.',
        'तमिलनाडु की दुकान पर अम्मा कोलम बनाती हैं। बीच से जाती एक रेखा इसे दो बिलकुल समान आधे भागों में बाँटती है।',
      ),
      d => {
        rangoli(d, [160, 112], 84, 0.1);
        d.line([160, 18], [160, 206], { role: 'ink', stroke: 2, dash: true, at: 1.4 });
      },
      ['line', 'symmetry'],
    ),
    step(
      'lines',
      bi(
        'This rangoli has more than one such line: up and down, across, and two slanting lines. Fold along any of them and the halves match.',
        'इस रंगोली में ऐसी एक से अधिक रेखाएँ हैं: ऊपर-नीचे, आड़ी, और दो तिरछी। किसी पर भी मोड़ो, आधे भाग मिलते हैं।',
      ),
      d => {
        rangoli(d, [160, 112], 84, 0.1);
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 4;
          d.line([160 - 96 * Math.cos(a), 112 - 96 * Math.sin(a)], [160 + 96 * Math.cos(a), 112 + 96 * Math.sin(a)], {
            role: 'ink',
            stroke: 1.8,
            dash: true,
            at: 1.2 + k * 0.3,
          });
        }
      },
      ['line', 'symmetry'],
      askAt(
        bi('How many lines of symmetry does this rangoli have?', 'इस रंगोली में सममिति की कितनी रेखाएँ हैं?'),
        same(4),
        [same(1), same(2)],
        2,
        bi('Up-down, across and the two slanting lines: 4 in all.', 'ऊपर-नीचे, आड़ी और दो तिरछी: कुल 4।'),
      ),
    ),
    step(
      'complete',
      bi(
        'To complete a symmetrical rangoli, copy each dot and curve to the same place on the other side of the line.',
        'सममित रंगोली पूरी करने के लिए हर बिंदु और वक्र को रेखा के दूसरी ओर उसी जगह बनाओ।',
      ),
      d => {
        const half: Pt[] = [
          [160, 40],
          [120, 60],
          [100, 100],
          [130, 120],
          [104, 160],
          [160, 190],
        ];
        for (let r = 0; r < 5; r++) {
          for (let k = 0; k < 7; k++) {
            d.circle([88 + k * 24, 50 + r * 34], 2, { role: 'grid', fill: 'grid', fillOpacity: 1, at: 0.1 });
          }
        }
        d.line([160, 24], [160, 206], { role: 'ink', stroke: 2, dash: true, at: 0.3 });
        d.path(half, { role: 'primary', stroke: 3, at: 0.5, dur: 0.8 });
        d.path(
          half.map(([x, y]) => [320 - x, y] as Pt),
          { role: 'accent', stroke: 3, at: 1.6, dur: 0.8 },
        );
        arrow(d, [112, 100], [204, 100], { role: 'ink', at: 1.4 });
      },
      ['line', 'same'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Masks and the painter (p. 182-183).

const masks: Lesson = {
  id: 'c3-maths-ch14-masks',
  section: 'symmetry',
  title: bi('Masks and a clever painter', 'मुखौटे और एक चतुर चित्रकार'),
  steps: [
    step(
      'make',
      bi(
        'To make a cat mask, fold the paper in half, draw half a cat at the fold, cut it out and open it.',
        'बिल्ली का मुखौटा बनाने के लिए कागज़ आधा मोड़ो, मोड़ पर आधी बिल्ली बनाओ, काटो और खोलो।',
      ),
      d => {
        d.rect([20, 50], [80, 150], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.1 });
        d.line([80, 50], [80, 150], { role: 'ink', stroke: 2, dash: true, at: 0.2 });
        d.path(
          [
            [80, 70],
            [56, 64],
            [50, 96],
            [60, 130],
            [80, 140],
          ],
          { role: 'primary', stroke: 2.5, at: 0.6 },
        );
        d.text([50, 176], bi('fold, draw half', 'मोड़ो, आधा बनाओ'), { size: 12, at: 0.7 });
        arrow(d, [96, 100], [128, 100], { role: 'primary', at: 1 });
        catMask(d, [220, 104], 60, 1.2);
        d.line([220, 34], [220, 170], { role: 'ink', stroke: 1.5, dash: true, at: 1.8 });
        d.text([220, 200], bi('open: a symmetrical mask', 'खोलो: सममित मुखौटा'), { size: 13, at: 2 });
      },
      ['mask', 'cut'],
    ),
    step(
      'avi',
      bi(
        "Soni's mask is symmetrical, so she sees through both eyes. Avi's eye holes do not match, so he sees with one eye only.",
        'सोनी का मुखौटा सममित है, वह दोनों आँखों से देखती है। अवि के आँख वाले छेद मेल नहीं खाते, वह एक ही आँख से देखता है।',
      ),
      d => {
        catMask(d, [84, 100], 54, 0.1, true);
        catMask(d, [236, 100], 54, 0.8, false);
        d.text([84, 186], bi("Soni's mask", 'सोनी का मुखौटा'), { size: 13, at: 0.5 });
        d.text([236, 186], bi("Avi's mask", 'अवि का मुखौटा'), { size: 13, at: 1.2 });
        tick(d, [84, 214], 10, { at: 1.4 });
        cross(d, [236, 214], 8, { at: 1.6 });
      },
      ['mask', 'eye'],
      askAt(
        bi('Why can Avi see with only one eye?', 'अवि केवल एक आँख से क्यों देख पाता है?'),
        bi('His mask is not symmetrical', 'उसका मुखौटा सममित नहीं है'),
        [bi('His mask is too big', 'उसका मुखौटा बहुत बड़ा है'), bi('He closed one eye', 'उसने एक आँख बंद की')],
        0,
        bi('One eye hole is not at the mirror place of the other.', 'एक आँख का छेद दूसरे के दर्पण वाली जगह पर नहीं है।'),
      ),
    ),
    step(
      'painter',
      bi(
        `A painter takes ₹${PAINTER_FEE} but paints just half of Soni's face, and says a mirror shows the rest. Soni hands him half a note!`,
        `चित्रकार ₹${PAINTER_FEE} लेकर सोनी का केवल आधा चेहरा रँगता है, और कहता है बाकी दर्पण दिखा देगा। सोनी उसे आधा नोट देती है!`,
      ),
      d => {
        halfFace(d, 110, 100, 0.1);
        d.line([110, 30], [110, 170], { role: 'accent', stroke: 3, at: 0.8 });
        halfFace(d, 110, 100, 1.2, true, true);
        d.text([110, 196], bi('mirror', 'दर्पण'), { size: 13, role: 'accent', at: 1 });
        d.rect([210, 76], [252, 124], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.7, at: 1.8 });
        d.text([231, 105], `₹${PAINTER_FEE}`, { size: 12, at: 1.9 });
        d.line([252, 70], [252, 130], { role: 'accent', stroke: 3, at: 2 });
        d.rect([252, 76], [294, 124], { role: 'ink', stroke: 1.5, dash: true, at: 2.1 });
        d.text([252, 156], bi('half a note!', 'आधा नोट!'), { size: 13, at: 2.2 });
      },
      ['mirror', 'face'],
    ),
    step(
      'no-trick',
      bi(
        'The trick only works for symmetrical things. A teapot has its spout on one side, so a mirror cannot finish it.',
        'यह चालाकी केवल सममित चीज़ों पर चलती है। चायदानी की टोंटी एक ओर है, इसलिए दर्पण उसे पूरा नहीं कर सकता।',
      ),
      d => {
        butterfly(d, [80, 100], 0.1);
        d.line([80, 60], [80, 140], { role: 'ink', stroke: 1.5, dash: true, at: 0.6 });
        tick(d, [80, 170], 10, { at: 0.8 });
        teapot(d, [230, 104], 1);
        cross(d, [230, 170], 8, { at: 1.6 });
        d.text([80, 200], bi('butterfly', 'तितली'), { size: 13, at: 0.8 });
        d.text([230, 200], bi('teapot', 'चायदानी'), { size: 13, at: 1.6 });
      },
      ['teapot', 'butterfly'],
      askAt(
        bi('Which one can the painter NOT finish with a mirror?', 'चित्रकार किसे दर्पण से पूरा नहीं कर सकता?'),
        bi('A teapot', 'चायदानी'),
        [bi('A butterfly', 'तितली'), bi('A kite', 'पतंग')],
        0,
        bi('A teapot has no line that cuts it into two matching halves.', 'चायदानी में कोई रेखा नहीं जो उसे दो समान आधे भागों में बाँटे।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The mirror game (p. 184).

const mirrorGame: Lesson = {
  id: 'c3-maths-ch14-mirror-game',
  section: 'mirror',
  title: bi('The mirror game', 'दर्पण का खेल'),
  steps: [
    step(
      'place',
      bi(
        'Soni puts four counters on her side. Avi must put his so that they look like her side seen in a mirror on the line.',
        'सोनी अपनी ओर चार गोटियाँ रखती है। अवि को अपनी गोटियाँ ऐसे रखनी हैं जैसे रेखा पर रखे दर्पण में सोनी की ओर दिखे।',
      ),
      d => {
        const b = boards(d, 0.1);
        SONI.forEach((c, i) => counter(d, b.soni(c), 0.8 + i * 0.2));
        SONI.forEach((c, i) => counter(d, b.other(mirrorOf(c)), 1.8 + i * 0.25));
        d.text([160, 218], bi('same row, same distance from the line', 'वही पंक्ति, रेखा से उतनी ही दूर'), { size: 13, at: 2.8 });
      },
      ['mirror', 'same'],
    ),
    step(
      'wrong',
      bi(
        `One of Avi's counters is in the wrong hole. In the bottom row Soni used the ${nth(holeFromLine(LAST))} hole from the line, so Avi must too.`,
        `अवि की एक गोटी गलत छेद में है। नीचे की पंक्ति में सोनी की गोटी रेखा से ${holeFromLine(LAST)}वें छेद में है, तो अवि की भी वहीं होनी चाहिए।`,
      ),
      d => {
        const b = boards(d, 0.1);
        SONI.forEach((c, i) => counter(d, b.soni(c), 0.6 + i * 0.1));
        AVI_TRY.forEach((c, i) => counter(d, b.other(c), 1 + i * 0.1));
        wrongCounters(SONI, AVI_TRY).forEach(c => {
          const [x, y] = b.other(c);
          cross(d, [x, y + 20], 6, { at: 1.8 });
          const mine = SONI.find(m => m[0] === c[0]) ?? LAST;
          d.circle(b.other(mirrorOf(mine)), 11, { role: 'accent', stroke: 2.5, dash: true, at: 2.2 });
        });
      },
      ['mirror', 'different'],
      askAt(
        bi("Soni's counter is right next to the line. Where does Avi put his?", 'सोनी की गोटी रेखा के ठीक पास है। अवि अपनी कहाँ रखेगा?'),
        bi('Right next to the line', 'रेखा के ठीक पास'),
        [bi('At the far edge', 'दूर वाले किनारे पर'), bi('In the top row', 'सबसे ऊपर की पंक्ति में')],
        0,
        bi('A mirror image is just as far from the mirror as the thing itself.', 'दर्पण प्रतिबिंब दर्पण से उतना ही दूर होता है जितनी वस्तु।'),
      ),
    ),
    step(
      'two-kinds',
      bi(
        'Now use two kinds of counters, filled and ringed. The mirror image keeps each kind in its matching hole.',
        'अब दो तरह की गोटियाँ लो, भरी और घेरे वाली। दर्पण प्रतिबिंब में हर तरह की गोटी अपने मिलते छेद में रहती है।',
      ),
      d => {
        const b = boards(d, 0.1);
        SONI.forEach((c, i) => counter(d, b.soni(c), 0.6 + i * 0.2, i % 2 === 1));
        SONI.forEach((c, i) => counter(d, b.other(mirrorOf(c)), 1.6 + i * 0.25, i % 2 === 1));
      },
      ['mirror', 'same'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tiling the paths (p. 185-187).

const tiling: Lesson = {
  id: 'c3-maths-ch14-tiling',
  section: 'tiling',
  title: bi('Tiles with no gaps', 'बिना जगह छोड़े टाइलें'),
  steps: [
    step(
      'gaps',
      bi(
        "Dada ji's foot got stuck in a gap between round tiles. Square tiles fit with no gaps and no overlaps.",
        'दादाजी का पैर गोल टाइलों के बीच की जगह में फँस गया। चौकोर टाइलें बिना जगह छोड़े और बिना चढ़े बैठती हैं।',
      ),
      d => {
        for (let r = 0; r < 2; r++) {
          for (let k = 0; k < 5; k++) {
            d.circle([40 + k * 40, 50 + r * 40], 20, { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.5, at: 0.1 + (r * 5 + k) * 0.03 });
          }
        }
        for (let k = 0; k < 4; k++) {
          const g: Pt = [60 + k * 40, 70];
          d.poly(
            [
              [g[0] - 6, g[1]],
              [g[0], g[1] - 6],
              [g[0] + 6, g[1]],
              [g[0], g[1] + 6],
            ],
            { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.9, at: 0.8 + k * 0.05 },
          );
        }
        tag(d, [268, 50], bi('gaps', 'खाली जगह'), { at: 0.9, size: 12 });
        cross(d, [268, 86], 8, { at: 1 });
        for (let r = 0; r < 2; r++) {
          for (let k = 0; k < 5; k++) {
            d.rect([20 + k * 40, 140 + r * 34], [60 + k * 40, 174 + r * 34], {
              role: 'ink',
              stroke: 2,
              fill: 'tint',
              fillOpacity: 1,
              at: 1.2 + (r * 5 + k) * 0.03,
            });
          }
        }
        tag(d, [268, 158], bi('no gaps', 'कोई जगह नहीं'), { at: 1.7, size: 12 });
        tick(d, [268, 194], 10, { at: 1.8 });
      },
      ['square', 'circle'],
      askAt(
        bi('Which tiles leave gaps between them?', 'कौन-सी टाइलें बीच में जगह छोड़ती हैं?'),
        bi('Circles', 'वृत्त'),
        [bi('Squares', 'वर्ग'), bi('Triangles', 'त्रिभुज')],
        0,
        bi('Round edges cannot meet all the way along, so spaces are left.', 'गोल किनारे पूरी तरह नहीं मिलते, इसलिए जगह बच जाती है।'),
      ),
    ),
    step(
      'hexagon',
      bi(
        `Fill the hexagon with no gaps: ${HEXAGON_FILL.triangle} triangles, or ${HEXAGON_FILL.rhombus} rhombuses, or ${HEXAGON_FILL.trapezium} trapeziums.`,
        `षट्भुज को बिना जगह छोड़े भरो: ${HEXAGON_FILL.triangle} त्रिभुज, या ${HEXAGON_FILL.rhombus} समचतुर्भुज, या ${HEXAGON_FILL.trapezium} समलंब।`,
      ),
      d => {
        const centres: Pt[] = [
          [60, 96],
          [160, 96],
          [260, 96],
        ];
        centres.forEach((c, k) => {
          const hex = regularPolygon(6, 40, c[0], c[1]);
          d.poly(hex, { role: 'ink', stroke: 2.5, fill: 'glow', fillOpacity: 0.4, at: 0.1 + k * 0.8 });
          const cuts = k === 0 ? hex.map((_, i) => i) : k === 1 ? [0, 2, 4] : [];
          cuts.forEach(i => d.line(c, hex[i] ?? c, { role: 'primary', stroke: 2, at: 0.4 + k * 0.8 + i * 0.05 }));
          if (k === 2) {
            const left = hex.reduce((a, p) => (p[0] < a[0] ? p : a), c);
            const right = hex.reduce((a, p) => (p[0] > a[0] ? p : a), c);
            d.line(left, right, { role: 'primary', stroke: 2, at: 0.4 + k * 0.8 });
          }
        });
        d.text([60, 166], bi(`${HEXAGON_FILL.triangle} triangles`, `${HEXAGON_FILL.triangle} त्रिभुज`), { size: 13, at: 0.6 });
        d.text([160, 166], bi(`${HEXAGON_FILL.rhombus} rhombuses`, `${HEXAGON_FILL.rhombus} समचतुर्भुज`), { size: 13, at: 1.4 });
        d.text([260, 166], bi(`${HEXAGON_FILL.trapezium} trapeziums`, `${HEXAGON_FILL.trapezium} समलंब`), { size: 13, at: 2.2 });
      },
      ['hexagon', 'triangle'],
      askAt(
        bi('How many triangles fill the hexagon?', 'षट्भुज को कितने त्रिभुज भरते हैं?'),
        same(HEXAGON_FILL.triangle),
        [same(4), same(3)],
        1,
        bi('Lines from the centre to each corner make 6 equal triangles.', 'केंद्र से हर कोने तक रेखाएँ 6 बराबर त्रिभुज बनाती हैं।'),
      ),
    ),
    step(
      'path',
      bi(
        'Soni paves her own path: a row of triangles turned up and down, then a row of squares. No gaps, no overlaps.',
        'सोनी अपना रास्ता बनाती है: ऊपर-नीचे मुड़े त्रिभुजों की एक पंक्ति, फिर वर्गों की एक पंक्ति। न खाली जगह, न एक-दूसरे पर चढ़ी टाइलें।',
      ),
      d => {
        for (let k = 0; k < 7; k++) {
          const x = 20 + k * 40;
          d.poly(
            [
              [x, 120],
              [x + 40, 120],
              [x + 20, 84],
            ],
            { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, at: 0.2 + k * 0.15 },
          );
          if (k < 6) {
            d.poly(
              [
                [x + 20, 84],
                [x + 60, 84],
                [x + 40, 120],
              ],
              { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.28 + k * 0.15 },
            );
          }
          d.rect([x, 120], [x + 40, 160], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.4, at: 1.4 + k * 0.1 });
        }
        d.text([40, 66], bi('start', 'शुरू'), { size: 13, at: 0.1 });
        d.text([280, 184], bi('end', 'अंत'), { size: 13, at: 2.2 });
      },
      ['path', 'square'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The fair's map (p. 189-191).

function fairMap(d: Draw, at: number): void {
  d.rect([14, 14], [306, 236], { role: 'ink', stroke: 2, at, dur: 0.3 });
  const lane = { role: 'grid' as const, stroke: 9, at: at + 0.2 };
  d.line([160, 236], [160, 14], lane);
  d.line([24, 124], [306, 124], lane);
  d.line([60, 42], [280, 42], lane);
  for (const p of Object.values(PLACES)) {
    tag(d, p.at, p.name, { at: at + 0.5, size: 12 });
  }
}

const map: Lesson = {
  id: 'c3-maths-ch14-map',
  section: 'map',
  title: bi('Find the way at the fair', 'मेले में रास्ता खोजो'),
  steps: [
    step(
      'notice',
      bi(
        "Soni and Avi lose Dada and Dadi. The fair's notice board says: Dada and Dadi are waiting at the chaupal.",
        'सोनी और अवि दादाजी-दादीजी से बिछड़ जाते हैं। मेले के सूचना-पट पर लिखा है: दादाजी-दादीजी चौपाल में इंतज़ार कर रहे हैं।',
      ),
      d => {
        d.rect([40, 40], [280, 140], { role: 'ink', stroke: 3, fill: 'glow', fillOpacity: 0.5, at: 0.1 });
        d.line([100, 140], [100, 200], { role: 'ink', stroke: 4, at: 0.1 });
        d.line([220, 140], [220, 200], { role: 'ink', stroke: 4, at: 0.1 });
        d.text([160, 76], bi('Soni and Avi:', 'सोनी और अवि:'), { size: 15, at: 0.5 });
        d.text([160, 104], bi('Dada and Dadi are', 'दादाजी-दादीजी'), { size: 15, at: 0.8 });
        d.text([160, 126], bi('at the chaupal', 'चौपाल में हैं'), { size: 15, role: 'accent', at: 1.1 });
      },
      ['grandfather', 'grandmother'],
    ),
    step(
      'exits',
      bi(
        `The map shows each place with its name. Count the exits: there are ${EXITS}, one at the top and one on the right.`,
        `मानचित्र पर हर जगह का नाम लिखा है। निकास गिनो: ${EXITS} हैं, एक ऊपर और एक दाईं ओर।`,
      ),
      d => {
        fairMap(d, 0.1);
        d.poly(ellipse(PLACES.exitTop.at, 30, 14, 18), { role: 'accent', stroke: 2.5, at: 1.2 });
        d.poly(ellipse(PLACES.exitRight.at, 22, 16, 18), { role: 'accent', stroke: 2.5, at: 1.5 });
      },
      ['map', 'exit'],
      askAt(
        bi('How many exits does the fair have?', 'मेले में कितने निकास हैं?'),
        same(EXITS),
        [same(1), same(3)],
        1,
        bi('One exit is at the top of the map and one on the right side.', 'एक निकास मानचित्र में ऊपर है और एक दाईं ओर।'),
      ),
    ),
    step(
      'walk',
      bi(
        'From the entry, walk up the middle lane. At the crossing, turn left and go to the end: the chaupal!',
        'प्रवेश से बीच वाले रास्ते पर ऊपर चलो। चौराहे पर बाएँ मुड़ो और अंत तक जाओ: चौपाल!',
      ),
      d => {
        fairMap(d, 0.1);
        d.path(TO_CHAUPAL, { role: 'primary', stroke: 4, at: 1, dur: 1.4 });
        arrow(d, [84, 124], [64, 124], { role: 'primary', at: 2.3 });
        d.circle(TO_CHAUPAL[1] ?? [160, 124], 7, { role: 'accent', stroke: 2.5, at: 1.8 });
      },
      ['left', 'path'],
      askAt(
        bi('At the crossing, which way to the chaupal?', 'चौराहे पर चौपाल के लिए किधर मुड़ें?'),
        TURN_TO_CHAUPAL,
        [bi('Right', 'दाएँ'), bi('Straight on', 'सीधे')],
        0,
        bi('The chaupal is at the left end of the crossing lane.', 'चौपाल आड़े रास्ते के बाएँ छोर पर है।'),
      ),
    ),
  ],
};

const sections: Section[] = [
  { id: 'symmetry', title: bi('Symmetry at the fair', 'मेले में सममिति'), ref: '14' },
  { id: 'mirror', title: bi('The mirror game', 'दर्पण का खेल'), ref: '14' },
  { id: 'tiling', title: bi('Tiling the paths', 'पथ पर टाइल लगाना'), ref: '14' },
  { id: 'map', title: bi('Reading the map', 'मानचित्र पढ़ना'), ref: '14' },
];

export const CHAPTER_14: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 14,
  topicId: 'class3.maths.14',
  title: chapterTitle(3, 'maths', 14),
  sections,
  lessons: [malas, rangoliLesson, masks, mirrorGame, tiling, map],
};

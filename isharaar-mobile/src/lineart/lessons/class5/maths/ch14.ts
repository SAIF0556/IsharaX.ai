/**
 * Picture lessons for Class 5 Maths, chapter 14: Maps and Locations (मानचित्र और अवस्थितियाँ). Book: Maths Mela,
 * eemm114.pdf / ehmm114.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch14-`. Test: __tests__/lineart/class5/maths/chapter14.test.ts.
 *
 * Hindi words are the Hindi book's: उत्तर, दक्षिण, पूर्व, पश्चिम, मानचित्र, तंबू, झील, सड़क, स्तंभ, पंक्ति, जाल,
 * चींटी, लड्डू, शक्कर, ब्रेड, सेब, पांडा, कछुआ. Name: मनु.
 * The camp, the room and the street map are our own drawings built to fit the book's clues; the anthill moves and
 * the zoo positions are read from the book's pictures. Every direction, distance and position is computed.
 */
import type { Draw } from '@/lineart/draw';
import { T, arrowTo, ask, tag } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Directions.

export type Dir = 'north' | 'east' | 'south' | 'west';
export const DIRS: readonly Dir[] = ['north', 'east', 'south', 'west'];
export const DIR_NAME: Record<Dir, Bi> = {
  north: T('north', 'उत्तर'),
  east: T('east', 'पूर्व'),
  south: T('south', 'दक्षिण'),
  west: T('west', 'पश्चिम'),
};
const turn = (d: Dir, quarter: number): Dir => DIRS[(DIRS.indexOf(d) + quarter + 4) % 4] ?? d;
export const leftOf = (facing: Dir): Dir => turn(facing, -1);
export const rightOf = (facing: Dir): Dir => turn(facing, 1);
export const behind = (facing: Dir): Dir => turn(facing, 2);
/** The Sun rises in the east. */
export const SUNRISE: Dir = 'east';
/** A unit step on a map (x to the east, y to the north). */
export const STEP: Record<Dir, readonly [number, number]> = { north: [0, 1], east: [1, 0], south: [0, -1], west: [-1, 0] };
/** The direction from a to b when they lie on one line (else null). */
export function dirFrom(a: readonly [number, number], b: readonly [number, number]): Dir | null {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  if (dx === 0 && dy > 0) return 'north';
  if (dx === 0 && dy < 0) return 'south';
  if (dy === 0 && dx > 0) return 'east';
  if (dy === 0 && dx < 0) return 'west';
  return null;
}

// ---------------------------------------------------------------------------------------------------
// The anthill (p. 177): moves read from the book's grid, in cm.

export type Move = readonly [Dir, number];
export const ANT_ROUTES: Record<'laddoos' | 'sugar' | 'bread' | 'apple', readonly Move[]> = {
  laddoos: [['east', 2]],
  sugar: [['north', 3]],
  bread: [
    ['west', 3],
    ['south', 2],
  ],
  apple: [
    ['south', 5],
    ['east', 3],
    ['north', 2],
  ],
};
export function walk(moves: readonly Move[], from: readonly [number, number] = [0, 0]): [number, number] {
  return moves.reduce<[number, number]>((p, [d, k]) => [p[0] + STEP[d][0] * k, p[1] + STEP[d][1] * k], [from[0], from[1]]);
}
export const routeLength = (moves: readonly Move[]): number => moves.reduce((s, [, k]) => s + k, 0);
/** The shortest grid route to a point is its east-west distance plus its north-south distance. */
export const shortest = (p: readonly [number, number]): number => Math.abs(p[0]) + Math.abs(p[1]);

// ---------------------------------------------------------------------------------------------------
// The zoo grid (p. 178): (column, row), read from the book's map.

export const ZOO: ReadonlyArray<{ name: Bi; at: readonly [number, number] }> = [
  { name: T('panda', 'पांडा'), at: [1, 1] },
  { name: T('tortoise', 'कछुआ'), at: [4, 1] },
  { name: T('snake', 'साँप'), at: [1, 4] },
  { name: T('lion', 'शेर'), at: [3, 3] },
  { name: T('elephant', 'हाथी'), at: [6, 4] },
  { name: T('tiger', 'बाघ'), at: [2, 6] },
  { name: T('deer', 'हिरण'), at: [10, 6] },
  { name: T('flamingo', 'राजहंस'), at: [3, 10] },
  { name: T('zebra', 'ज़ेबरा'), at: [10, 9] },
];
export const pos = (p: readonly [number, number]): string => `(${p[0]}, ${p[1]})`;
export const animalAt = (p: readonly [number, number]): Bi | undefined => ZOO.find(a => a.at[0] === p[0] && a.at[1] === p[1])?.name;

// ---------------------------------------------------------------------------------------------------
// Our camp, room and street map, built to fit the book's clues.

/** Camp (p. 172) on a small grid: the road runs north-south at x = 3; the lake is at (6, 4). */
export const CAMP = {
  roadX: 3,
  lake: [6, 4] as const,
  tents: [
    { colour: T('blue', 'नीला'), at: [1, 4] as const },
    { colour: T('green', 'हरा'), at: [6, 6] as const },
    { colour: T('purple', 'बैंगनी'), at: [6, 8] as const },
    { colour: T('yellow', 'पीला'), at: [6, 1] as const },
  ],
  newTent: [9, 4] as const,
};
export const tentWestOfRoad = CAMP.tents.filter(t => t.at[0] < CAMP.roadX);
export const tentNearestLake = [...CAMP.tents].sort((a, b) => shortest([a.at[0] - CAMP.lake[0], a.at[1] - CAMP.lake[1]]) - shortest([b.at[0] - CAMP.lake[0], b.at[1] - CAMP.lake[1]]))[0];

/** Room (p. 172): things placed around a girl standing at the centre. */
export const ROOM: ReadonlyArray<{ name: Bi; dir: Dir }> = [
  { name: T('window', 'खिड़की'), dir: 'north' },
  { name: T('bed', 'पलंग'), dir: 'east' },
  { name: T('bedside table', 'पलंग के पास की मेज'), dir: 'south' },
  { name: T('cupboard', 'अलमारी'), dir: 'west' },
];

/** Bus route (p. 174): parking, north to Hospital Road, right (east) to Stop 1, right onto Park Road (south) to Stop 2. */
export const BUS = { legs: ['north', 'east', 'south'] as const };
/** "Right" or "left" for a change of heading. */
export const turnName = (from: Dir, to: Dir): 'right' | 'left' | 'straight' | 'back' => (rightOf(from) === to ? 'right' : leftOf(from) === to ? 'left' : from === to ? 'straight' : 'back');

// ---------------------------------------------------------------------------------------------------
// Drawing.

/** A compass rose with N, E, S, W. */
export function compass(d: Draw, c: Pt, r: number, at: number, letters = true): void {
  d.line([c[0], c[1] - r], [c[0], c[1] + r], { role: 'ink', stroke: 1.5, at });
  d.line([c[0] - r, c[1]], [c[0] + r, c[1]], { role: 'ink', stroke: 1.5, at });
  d.poly([[c[0], c[1] - r - 6], [c[0] - 4, c[1] - r + 2], [c[0] + 4, c[1] - r + 2]], { role: 'accent', fill: 'accent', fillOpacity: 1, noStroke: true, at });
  if (!letters) return;
  d.text([c[0], c[1] - r - 9], T('N', 'उ.'), { size: 12, role: 'accent', at });
  d.text([c[0] + r + 9, c[1] + 4], T('E', 'पू.'), { size: 12, at });
  d.text([c[0], c[1] + r + 15], T('S', 'द.'), { size: 12, at });
  d.text([c[0] - r - 9, c[1] + 4], T('W', 'प.'), { size: 12, at });
}

/** A simple child seen from above, facing `facing`, arms out. */
export function child(d: Draw, c: Pt, facing: Dir, at: number): void {
  const [fx, fy] = STEP[facing];
  d.circle(c, 9, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at });
  d.circle([c[0] + fx * 7, c[1] - fy * 7], 2.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  arrowTo(d, [c[0] + fx * 13, c[1] - fy * 13], [c[0] + fx * 34, c[1] - fy * 34], { role: 'accent', stroke: 2.5, at: at + 0.4 });
  const [lx, ly] = STEP[leftOf(facing)];
  d.line([c[0] + lx * 10, c[1] - ly * 10], [c[0] + lx * 30, c[1] - ly * 30], { role: 'ink', stroke: 3, at: at + 0.2 });
  d.line([c[0] - lx * 10, c[1] + ly * 10], [c[0] - lx * 30, c[1] + ly * 30], { role: 'ink', stroke: 3, at: at + 0.2 });
}

const sun = (d: Draw, c: Pt, at: number): void => {
  d.circle(c, 13, { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2, at });
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    d.line([c[0] + 17 * Math.cos(a), c[1] + 17 * Math.sin(a)], [c[0] + 23 * Math.cos(a), c[1] + 23 * Math.sin(a)], { role: 'accent', stroke: 2, at });
  }
};

/** Grid paper: cols x rows cells of size s from (x, y) at the top-left; returns a mapper from (east, north) to the page. */
function mapGrid(d: Draw, x: number, y: number, cols: number, rows: number, s: number, at: number, labels = false): (p: readonly [number, number]) => Pt {
  for (let c = 0; c <= cols; c++) d.line([x + c * s, y], [x + c * s, y + rows * s], { role: 'grid', stroke: 1, at });
  for (let r = 0; r <= rows; r++) d.line([x, y + r * s], [x + cols * s, y + r * s], { role: 'grid', stroke: 1, at });
  if (labels) {
    for (let c = 0; c <= cols; c += 1) d.text([x + c * s, y + rows * s + 13], String(c), { size: 12, at });
    for (let r = 1; r <= rows; r += 1) d.text([x - 8, y + (rows - r) * s + 4], String(r), { size: 12, at });
  }
  return p => [x + p[0] * s, y + (rows - p[1]) * s];
}

const tent = (d: Draw, c: Pt, label: Bi, at: number, hot = false, below = false): void => {
  d.poly([[c[0] - 11, c[1] + 8], [c[0], c[1] - 10], [c[0] + 11, c[1] + 8]], { role: hot ? 'accent' : 'primary', fill: hot ? 'accent' : 'primary', fillOpacity: 0.35, stroke: 2, at });
  if (below) d.text([c[0], c[1] + 22], label, { size: 12, at: at + 0.1 });
  else d.text([c[0] + 14, c[1] + 6], label, { size: 12, anchor: 'start', at: at + 0.1 });
};

// ---------------------------------------------------------------------------------------------------
// Lessons.

const directionsLesson: Lesson = {
  id: 'c5-maths-ch14-directions',
  section: 'directions',
  title: T('Directions from the rising Sun', 'उगते सूर्य से दिशाएँ'),
  steps: [
    step(
      'face',
      T(`Manu faces the rising Sun: that is ${DIR_NAME[SUNRISE].en}. His left hand points ${DIR_NAME[leftOf(SUNRISE)].en} and his right hand points ${DIR_NAME[rightOf(SUNRISE)].en}.`, `मनु उगते सूर्य की ओर मुख करके खड़ा है: वह ${DIR_NAME[SUNRISE].hi} है। उसका बायाँ हाथ ${DIR_NAME[leftOf(SUNRISE)].hi} और दायाँ हाथ ${DIR_NAME[rightOf(SUNRISE)].hi} की ओर है।`),
      d => {
        const c: Pt = [150, 120];
        child(d, c, SUNRISE, 0.2);
        sun(d, [280, 120], 0.1);
        tag(d, 196, 108, 52, 24, DIR_NAME[SUNRISE], { at: 0.8, hot: true, size: 13 });
        tag(d, 124, 52, 52, 24, DIR_NAME[leftOf(SUNRISE)], { at: 1.2, size: 13 });
        tag(d, 124, 166, 52, 24, DIR_NAME[rightOf(SUNRISE)], { at: 1.6, size: 13 });
        tag(d, 40, 108, 60, 24, DIR_NAME[behind(SUNRISE)], { at: 2, size: 13 });
        d.text([150, 34], T('left hand', 'बायाँ हाथ'), { size: 12, at: 1.2 });
        d.text([150, 210], T('right hand', 'दायाँ हाथ'), { size: 12, at: 1.6 });
      },
      ['east', 'north', 'south'],
    ),
    step(
      'rose',
      T('West is behind him. On a map, north is usually at the top, east on the right, south at the bottom and west on the left.', 'पश्चिम उसके पीछे है। मानचित्र में प्रायः उत्तर ऊपर, पूर्व दाईं ओर, दक्षिण नीचे और पश्चिम बाईं ओर होता है।'),
      d => {
        compass(d, [160, 116], 60, 0.2, false);
        DIRS.forEach((dir, i) => {
          const [dx, dy] = STEP[dir];
          tag(d, 160 + dx * 100 - 32, 116 - dy * 86 - 12, 64, 24, DIR_NAME[dir], { at: 0.6 + i * 0.3, size: 13, hot: dir === 'north' });
        });
      },
      ['north', 'east', 'south', 'west'],
      ask(T('Manu faces the rising Sun. Which way is behind him?', 'मनु उगते सूर्य की ओर मुख किए है। उसके पीछे कौन-सी दिशा है?'), DIR_NAME[behind(SUNRISE)], [DIR_NAME.north, DIR_NAME.east], 0, T('He faces east, so west is behind him.', 'वह पूर्व की ओर है, अतः पश्चिम उसके पीछे है।')),
    ),
  ],
};

const campLesson: Lesson = {
  id: 'c5-maths-ch14-camp',
  section: 'directions',
  title: T('Tents at the bird camp', 'पक्षी शिविर के तंबू'),
  steps: [
    step(
      'clues',
      T(`Read the clues. The tent west of the road is ${tentWestOfRoad[0]?.colour.en}. The tent closest to the lake is ${tentNearestLake?.colour.en}.`, `संकेत पढ़ो। सड़क के पश्चिम वाला तंबू ${tentWestOfRoad[0]?.colour.hi} है। झील के सबसे पास वाला तंबू ${tentNearestLake?.colour.hi} है।`),
      d => {
        const P = mapGrid(d, 40, 26, 10, 9, 20, 0.1);
        d.rect(P([CAMP.roadX - 0.4, 9]), P([CAMP.roadX + 0.4, 0]), { role: 'ink', fill: 'ink', fillOpacity: 0.15, stroke: 1.5, at: 0.2 });
        d.text(P([CAMP.roadX, -0.8]), T('road', 'सड़क'), { size: 12, at: 0.3 });
        d.circle(P(CAMP.lake), 18, { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, at: 0.3 });
        d.text([P(CAMP.lake)[0], P(CAMP.lake)[1] + 5], T('lake', 'झील'), { size: 12, at: 0.4 });
        CAMP.tents.forEach((t, i) => tent(d, P(t.at), t.colour, 0.6 + i * 0.5, t === tentWestOfRoad[0] || t === tentNearestLake, t.at[0] < CAMP.roadX));
        compass(d, [290, 60], 14, 0.1);
      },
      ['tent', 'west', 'road'],
    ),
    step(
      'more',
      T('Purple sits north of green; yellow sits south of the lake. Then add one more tent, east of the lake.', 'बैंगनी, हरे के उत्तर में है; पीला, झील के दक्षिण में। फिर झील के पूर्व में एक और तंबू जोड़ो।'),
      d => {
        const P = mapGrid(d, 40, 26, 10, 9, 20, 0.1);
        d.rect(P([CAMP.roadX - 0.4, 9]), P([CAMP.roadX + 0.4, 0]), { role: 'ink', fill: 'ink', fillOpacity: 0.15, stroke: 1.5, at: 0.1 });
        d.circle(P(CAMP.lake), 18, { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, at: 0.1 });
        d.text([P(CAMP.lake)[0], P(CAMP.lake)[1] + 5], T('lake', 'झील'), { size: 12, at: 0.1 });
        CAMP.tents.forEach(t => tent(d, P(t.at), t.colour, 0.2, false, t.at[0] < CAMP.roadX));
        const g = CAMP.tents[1];
        const pu = CAMP.tents[2];
        if (g && pu) arrowTo(d, [P(g.at)[0] - 16, P(g.at)[1] - 4], [P(pu.at)[0] - 16, P(pu.at)[1] + 6], { at: 0.8, role: 'accent' });
        tent(d, P(CAMP.newTent), T('new', 'नया'), 1.6, true);
        arrowTo(d, [P(CAMP.lake)[0] + 26, P(CAMP.lake)[1]], [P(CAMP.newTent)[0] - 14, P(CAMP.newTent)[1]], { at: 1.4, role: 'accent' });
        compass(d, [290, 60], 14, 0.1);
      },
      ['tent', 'north', 'east'],
      ask(T('Which tent is north of the green tent?', 'हरे तंबू के उत्तर में कौन-सा तंबू है?'), CAMP.tents[2]?.colour ?? T('', ''), [CAMP.tents[3]?.colour ?? T('', ''), CAMP.tents[0]?.colour ?? T('', '')], 1, T('Go up the map from the green tent: the purple tent is there.', 'मानचित्र में हरे तंबू से ऊपर जाओ: वहाँ बैंगनी तंबू है।')),
    ),
  ],
};

const roomLesson: Lesson = {
  id: 'c5-maths-ch14-room',
  section: 'maps',
  title: T('Map of a room', 'एक कक्ष का मानचित्र'),
  steps: [
    step(
      'room',
      T(`A map of a room seen from above, with a girl in the middle. The window is to her ${ROOM[0]?.dir}, the bed to her ${ROOM[1]?.dir}.`, `ऊपर से देखे गए कक्ष का मानचित्र, बीच में एक बालिका। खिड़की उसके ${DIR_NAME[ROOM[0]?.dir ?? 'north'].hi} में, पलंग ${DIR_NAME[ROOM[1]?.dir ?? 'east'].hi} में है।`),
      d => {
        d.rect([70, 30], [250, 200], { role: 'ink', stroke: 3, at: 0.1 });
        child(d, [160, 115], 'north', 0.3);
        const spot: Record<Dir, [Pt, Pt]> = {
          north: [[120, 30], [200, 40]],
          east: [[204, 70], [246, 160]],
          south: [[136, 168], [184, 196]],
          west: [[74, 80], [102, 150]],
        };
        ROOM.forEach((t, i) => {
          const [a, b] = spot[t.dir];
          d.rect(a, b, { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2, at: 0.6 + i * 0.4 });
        });
        d.text([160, 22], ROOM[0]?.name ?? '', { size: 12, at: 0.7 });
        d.text([284, 118], ROOM[1]?.name ?? '', { size: 12, at: 1.1 });
        d.text([160, 218], ROOM[2]?.name ?? '', { size: 12, at: 1.5 });
        d.text([38, 118], ROOM[3]?.name ?? '', { size: 12, at: 1.9 });
        compass(d, [290, 40], 12, 0.1);
      },
      ['room', 'location'],
    ),
    step(
      'list',
      T('Write each thing with its direction from the girl. Make the same kind of map for your own room, with a direction arrow.', 'हर वस्तु की दिशा बालिका से लिखो। अपने कक्ष का भी ऐसा मानचित्र बनाओ, दिशा का तीर लगाकर।'),
      d => {
        ROOM.forEach((t, i) => {
          tag(d, 40, 40 + i * 40, 110, 28, t.name, { at: 0.2 + i * 0.4, size: 13 });
          d.line([156, 54 + i * 40], [180, 54 + i * 40], { role: 'grid', stroke: 1.5, at: 0.3 + i * 0.4 });
          tag(d, 186, 40 + i * 40, 90, 28, DIR_NAME[t.dir], { at: 0.4 + i * 0.4, size: 13, hot: true });
        });
      },
      ['room', 'symbol'],
      ask(T('In this room, where is the cupboard from the girl?', 'इस कक्ष में अलमारी बालिका से किस दिशा में है?'), DIR_NAME[ROOM[3]?.dir ?? 'west'], [DIR_NAME.east, DIR_NAME.north], 2, T('The cupboard is on the left side of the map: west.', 'अलमारी मानचित्र के बाईं ओर है: पश्चिम।')),
    ),
  ],
};

const busLesson: Lesson = {
  id: 'c5-maths-ch14-bus-route',
  section: 'maps',
  title: T('The school bus route', 'विद्यालय बस का मार्ग'),
  steps: [
    step(
      'stop1',
      T(`The bus leaves the parking and goes ${BUS.legs[0]}. It turns ${turnName(BUS.legs[0], BUS.legs[1])} onto Hospital Road, driving ${BUS.legs[1]} to Stop 1.`, `बस पार्किंग से चलकर ${DIR_NAME[BUS.legs[0]].hi} की ओर जाती है। फिर दाईं ओर मुड़कर अस्पताल रोड पर ${DIR_NAME[BUS.legs[1]].hi} की ओर स्टॉप 1 तक जाती है।`),
      d => {
        d.rect([60, 50], [76, 200], { role: 'ink', fill: 'ink', fillOpacity: 0.12, stroke: 1.5, at: 0.1 });
        d.rect([60, 50], [270, 66], { role: 'ink', fill: 'ink', fillOpacity: 0.12, stroke: 1.5, at: 0.1 });
        d.rect([254, 50], [270, 200], { role: 'ink', fill: 'ink', fillOpacity: 0.12, stroke: 1.5, at: 0.1 });
        d.text([165, 44], T('Hospital Road', 'अस्पताल रोड'), { size: 12, at: 0.2 });
        d.text([262, 216], T('Park Road', 'पार्क रोड'), { size: 12, at: 0.2 });
        tag(d, 36, 200, 64, 22, T('parking', 'पार्किंग'), { at: 0.2, size: 12 });
        d.path([[68, 196], [68, 58], [190, 58]], { role: 'accent', stroke: 3, dash: true, at: 0.6, dur: 1.4 });
        arrowTo(d, [176, 58], [196, 58], { at: 1.9, role: 'accent' });
        tag(d, 190, 70, 40, 22, T('S1', 'S1'), { at: 2, hot: true, size: 12 });
        compass(d, [150, 150], 16, 0.1);
      },
      ['route', 'north', 'east'],
    ),
    step(
      'stop2',
      T(`From Stop 1 the bus turns ${turnName(BUS.legs[1], BUS.legs[2])} onto Park Road and drives ${BUS.legs[2]} to Stop 2.`, `स्टॉप 1 से बस दाईं ओर मुड़कर पार्क रोड पर ${DIR_NAME[BUS.legs[2]].hi} की ओर स्टॉप 2 तक जाती है।`),
      d => {
        d.rect([60, 50], [76, 200], { role: 'ink', fill: 'ink', fillOpacity: 0.12, stroke: 1.5, at: 0.1 });
        d.rect([60, 50], [270, 66], { role: 'ink', fill: 'ink', fillOpacity: 0.12, stroke: 1.5, at: 0.1 });
        d.rect([254, 50], [270, 200], { role: 'ink', fill: 'ink', fillOpacity: 0.12, stroke: 1.5, at: 0.1 });
        d.text([165, 44], T('Hospital Road', 'अस्पताल रोड'), { size: 12, at: 0.1 });
        d.text([262, 216], T('Park Road', 'पार्क रोड'), { size: 12, at: 0.1 });
        d.path([[68, 196], [68, 58], [262, 58], [262, 170]], { role: 'accent', stroke: 3, dash: true, at: 0.3, dur: 1.6 });
        arrowTo(d, [262, 156], [262, 176], { at: 1.9, role: 'accent' });
        tag(d, 190, 70, 40, 22, 'S1', { at: 0.2, size: 12 });
        tag(d, 204, 168, 40, 22, 'S2', { at: 2, hot: true, size: 12 });
        compass(d, [150, 150], 16, 0.1);
      },
      ['route', 'south', 'stop'],
      ask(T('Driving east, the bus turns onto a road going south. Which way does it turn?', 'पूर्व की ओर जाती बस दक्षिण जाने वाली सड़क पर मुड़ती है। किस ओर मुड़ती है?'), T(turnName('east', 'south'), turnName('east', 'south') === 'right' ? 'दाईं ओर' : 'बाईं ओर'), [T('left', 'बाईं ओर'), T('straight on', 'सीधी')], 0, T('Facing east, south is on your right.', 'पूर्व की ओर मुख हो तो दक्षिण दाईं ओर होता है।')),
    ),
  ],
};

const FOOD_NAME: Record<keyof typeof ANT_ROUTES, Bi> = {
  laddoos: T('laddoos', 'लड्डू'),
  sugar: T('sugar', 'शक्कर'),
  bread: T('bread', 'ब्रेड'),
  apple: T('apple', 'सेब'),
};
const moveText = (moves: readonly Move[]): Bi => ({
  en: moves.map(([d, k]) => `${k} cm ${d}`).join(', '),
  hi: moves.map(([d, k]) => `${DIR_NAME[d].hi} ${k} से.मी.`).join(', '),
});
/** Which side of the food its name goes, clear of the route. */
const TAG_SIDE: Record<keyof typeof ANT_ROUTES, Dir> = { laddoos: 'east', sugar: 'north', bread: 'south', apple: 'east' };
const ANT_S = 22;
const ANT_O: Pt = [150, 96];
const antP = (p: readonly [number, number]): Pt => [ANT_O[0] + p[0] * ANT_S, ANT_O[1] - p[1] * ANT_S];

function antGrid(d: Draw, at: number): void {
  for (let x = -5; x <= 6; x++) d.line(antP([x, 4]), antP([x, -6]), { role: 'grid', stroke: 1, at });
  for (let y = -6; y <= 4; y++) d.line(antP([-5, y]), antP([6, y]), { role: 'grid', stroke: 1, at });
  d.circle(ANT_O, 6, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  d.text([ANT_O[0] - 4, ANT_O[1] - 10], T('ant', 'चींटी'), { size: 12, anchor: 'end', at });
  compass(d, [42, 40], 12, at);
}
function antRoute(d: Draw, key: keyof typeof ANT_ROUTES, at: number, hot = true): void {
  const moves = ANT_ROUTES[key];
  let p: [number, number] = [0, 0];
  moves.forEach(([dir, k], i) => {
    const q = walk([[dir, k]], p);
    d.line(antP(p), antP(q), { role: hot ? 'accent' : 'primary', stroke: 3, dash: true, at: at + i * 0.5, dur: 0.5 });
    p = q;
  });
  const end = antP(walk(moves));
  const [sx, sy] = STEP[TAG_SIDE[key]];
  d.circle(end, 4, { role: hot ? 'accent' : 'primary', fill: hot ? 'accent' : 'primary', fillOpacity: 1, at: at + moves.length * 0.5 });
  tag(d, end[0] + sx * 36 - 26, end[1] - sy * 18 - 11, 52, 22, FOOD_NAME[key], { at: at + moves.length * 0.5, size: 12, hot });
}

const appleAt = walk(ANT_ROUTES.apple);

const antLesson: Lesson = {
  id: 'c5-maths-ch14-anthill',
  section: 'grid',
  title: T('The ant collects food', 'चींटी भोजन इकट्ठा करती है'),
  steps: [
    step(
      'near',
      T(`The ant crawls only along grid lines. To the laddoos: ${moveText(ANT_ROUTES.laddoos).en}. To the sugar: ${moveText(ANT_ROUTES.sugar).en}.`, `चींटी केवल जाल की रेखाओं पर चलती है। लड्डू तक: ${moveText(ANT_ROUTES.laddoos).hi}। शक्कर तक: ${moveText(ANT_ROUTES.sugar).hi}।`),
      d => {
        antGrid(d, 0.1);
        antRoute(d, 'laddoos', 0.4);
        antRoute(d, 'sugar', 1.4);
      },
      ['crawl', 'east', 'north'],
    ),
    step(
      'bread',
      T(`To the bread: ${moveText(ANT_ROUTES.bread).en}. Each square side is 1 cm, so count the sides.`, `ब्रेड तक: ${moveText(ANT_ROUTES.bread).hi}। हर वर्ग की भुजा 1 से.मी. है, अतः भुजाएँ गिनो।`),
      d => {
        antGrid(d, 0.1);
        antRoute(d, 'bread', 0.4);
      },
      ['crawl', 'west', 'south'],
    ),
    step(
      'apple',
      T(`To the apple: ${moveText(ANT_ROUTES.apple).en}, ${routeLength(ANT_ROUTES.apple)} cm in all. A shorter way: 3 cm east, then 3 cm south, only ${shortest(appleAt)} cm.`, `सेब तक: ${moveText(ANT_ROUTES.apple).hi}, कुल ${routeLength(ANT_ROUTES.apple)} से.मी.। छोटा मार्ग: पूर्व 3, फिर दक्षिण 3, केवल ${shortest(appleAt)} से.मी.।`),
      d => {
        antGrid(d, 0.1);
        antRoute(d, 'apple', 0.4, false);
        d.path([ANT_O, antP([appleAt[0], 0]), antP(appleAt)], { role: 'accent', stroke: 3.5, at: 2.4, dur: 0.8 });
        d.text([250, 228], T(`${routeLength(ANT_ROUTES.apple)} cm or ${shortest(appleAt)} cm`, `${routeLength(ANT_ROUTES.apple)} या ${shortest(appleAt)} से.मी.`), { size: 13, role: 'accent', at: 3 });
      },
      ['crawl', 'route', 'apple'],
      ask(T('What is the shortest way from the ant to the apple?', 'चींटी से सेब तक सबसे छोटा मार्ग कितना है?'), T(`${shortest(appleAt)} cm`, `${shortest(appleAt)} से.मी.`), [T(`${routeLength(ANT_ROUTES.apple)} cm`, `${routeLength(ANT_ROUTES.apple)} से.मी.`), T('5 cm', '5 से.मी.')], 1, T('The apple is 3 cm east and 3 cm south: 3 + 3 = 6 cm.', 'सेब 3 से.मी. पूर्व और 3 से.मी. दक्षिण है: 3 + 3 = 6 से.मी.।')),
    ),
  ],
};

const ZS = 15;
export function zooGrid(d: Draw, at: number): (p: readonly [number, number]) => Pt {
  const P = mapGrid(d, 70, 20, 12, 12, ZS, at, false);
  for (let c = 0; c <= 12; c += 2) d.text([70 + c * ZS, 20 + 12 * ZS + 13], String(c), { size: 12, at });
  for (let r = 2; r <= 12; r += 2) d.text([62, 20 + (12 - r) * ZS + 4], String(r), { size: 12, anchor: 'end', at });
  return P;
}

const zooLesson: Lesson = {
  id: 'c5-maths-ch14-zoo-grid',
  section: 'grid',
  title: T('Finding animals on a grid', 'जाल पर जानवर ढूँढना'),
  steps: [
    step(
      'panda',
      T('Start at 0. Move 1 step east to column 1, then 1 step north to row 1: the panda is at (1, 1). The tortoise is at (4, 1).', '0 से चलो। 1 कदम पूर्व में स्तंभ 1 तक, फिर 1 कदम उत्तर में पंक्ति 1 तक: पांडा (1, 1) पर है। कछुआ (4, 1) पर है।'),
      d => {
        const P = zooGrid(d, 0.1);
        const [panda, tortoise] = ZOO;
        if (panda && tortoise) {
          d.path([P([0, 0]), P([1, 0]), P(panda.at)], { role: 'accent', stroke: 3, at: 0.4, dur: 0.8 });
          d.circle(P(panda.at), 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.2 });
          d.text([P(panda.at)[0] + 8, P(panda.at)[1] - 6], panda.name, { size: 12, anchor: 'start', at: 1.2 });
          d.path([P([0, 0]), P([4, 0]), P(tortoise.at)], { role: 'primary', stroke: 3, at: 1.8, dur: 0.8 });
          d.circle(P(tortoise.at), 5, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 2.6 });
          d.text([P(tortoise.at)[0] + 8, P(tortoise.at)[1] - 6], tortoise.name, { size: 12, anchor: 'start', at: 2.6 });
        }
        d.text([280, 60], T('east first,', 'पहले पूर्व,'), { size: 12, at: 2.8 });
        d.text([280, 76], T('then north', 'फिर उत्तर'), { size: 12, at: 2.8 });
      },
      ['location', 'east', 'north'],
    ),
    step(
      'animals',
      T('Each animal has a position (column, row). The order matters: the snake is at (1, 4) but the tortoise is at (4, 1).', 'हर जानवर की एक स्थिति (स्तंभ, पंक्ति) है। क्रम ज़रूरी है: साँप (1, 4) पर है पर कछुआ (4, 1) पर।'),
      d => {
        const P = zooGrid(d, 0.1);
        ZOO.forEach((a, i) => {
          d.circle(P(a.at), 4.5, { role: i < 3 ? 'accent' : 'primary', fill: i < 3 ? 'accent' : 'primary', fillOpacity: 1, at: 0.3 + i * 0.25 });
          d.text([P(a.at)[0] + 7, P(a.at)[1] - 5], a.name, { size: 12, anchor: a.at[0] > 8 ? 'end' : 'start', at: 0.3 + i * 0.25 });
        });
      },
      ['location', 'symbol'],
      ask(T('Where is the elephant on this map?', 'इस मानचित्र में हाथी कहाँ है?'), T(pos([6, 4]), pos([6, 4])), [T(pos([4, 6]), pos([4, 6])), T(pos([6, 6]), pos([6, 6]))], 0, T('Count 6 columns east, then 4 rows north: (6, 4).', '6 स्तंभ पूर्व, फिर 4 पंक्ति उत्तर गिनो: (6, 4)।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'directions', title: T('Finding directions', 'दिशाएँ ढूँढना'), ref: '14' },
  { id: 'maps', title: T('Maps', 'मानचित्र'), ref: '14' },
  { id: 'grid', title: T('Grids', 'जाल'), ref: '14' },
];

export const CHAPTER_14: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 14,
  topicId: 'class5.maths.14',
  title: chapterTitle(5, 'maths', 14),
  sections,
  lessons: [directionsLesson, campLesson, roomLesson, busLesson, antLesson, zooLesson],
};

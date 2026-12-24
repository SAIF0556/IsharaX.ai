/**
 * Picture lessons for Class 2 Maths, chapter 4: Shadow Story (Togalu). Book: Joyful Mathematics, bejm104.pdf /
 * bhjm104.pdf. Lesson ids start with `c2-maths-ch4-`.
 * Shadow sizes come from straight light lines (similar triangles); corners, edges and patterns are computed from
 * the lists the pictures draw. __tests__/lineart/class2/maths/chapter4.test.ts checks them against the book.
 */
import type { Draw } from '@/lineart/draw';
import { person, thing } from '@/lineart/gen/figures';
import { box, clock, cylinder, numPick, pick } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// The facts of the chapter.

/** Half the height of a ball's shadow on a wall: light goes in straight lines from the torch past the ball. */
export const shadowHalf = (torchX: number, ballX: number, wallX: number, r: number): number => (r * (wallX - torchX)) / (ballX - torchX);

/** A shadow's length on the ground for something `height` tall, the sun `sunDeg` degrees above the ground. */
export const shadowLength = (height: number, sunDeg: number): number => height / Math.tan((sunDeg * Math.PI) / 180);
export const SUN = { morning: 25, noon: 75 } as const;

export type Flat = 'circle' | 'rectangle' | 'triangle' | 'square';
export const FLAT_NAME: Record<Flat, Bi> = {
  circle: cap('circle', 'वृत्त'),
  rectangle: cap('rectangle', 'आयत'),
  triangle: cap('triangle', 'त्रिभुज'),
  square: cap('square', 'वर्ग'),
};
/** Corners (and straight edges) of each flat shape; a circle has one curved edge and no corners. */
export const FLAT_CORNERS: Record<Flat, number> = { circle: 0, rectangle: 4, triangle: 3, square: 4 };

/** The things each shape hides in (Hide and Seek: the book's, then our own). */
export const HIDE_IN: Record<Flat, Bi[]> = {
  circle: [cap('clock', 'घड़ी'), cap('ball', 'गेंद'), cap('bangle', 'चूड़ी')],
  rectangle: [cap('shoe box', 'जूते का डिब्बा'), cap('photo frame', 'फ़ोटो फ़्रेम'), cap('TV', 'टीवी')],
  triangle: [cap('tent', 'तंबू'), cap('flag', 'झंडी')],
  square: [cap('carrom board', 'कैरम बोर्ड'), cap('window', 'खिड़की')],
};

/** Catch the Corner: where each friend stands round the table, as a fraction of the way round it. */
export const FRIENDS = [
  { name: cap('Paramjeet', 'परमजीत'), at: 0 },
  { name: cap('Wasim', 'वसीम'), at: 0.125 },
  { name: cap('Naysa', 'नायसा'), at: 0.25 },
  { name: cap('Seema', 'सीमा'), at: 0.5 },
  { name: cap('Udit', 'उदित'), at: 0.75 },
] as const;
/** The table's corners are at 0, 1/4, 1/2 and 3/4 of the way round. */
export const atCorner = (f: number): boolean => [0, 0.25, 0.5, 0.75].some(c => Math.abs(c - f) < 1e-9);
export const outFriend = (): Bi | undefined => FRIENDS.find(f => !atCorner(f.at))?.name;

/** Origami: a square's corners, then the triangle you get by folding it corner to corner. */
export const SQUARE_PAPER: Pt[] = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];
/** Folding along the diagonal from corner 0 to corner 2 lays corner 3 on corner 1: three corners are left. */
export const foldedCorners = (pts: readonly Pt[]): Pt[] => pts.filter((_, i) => i !== 3);

/** Kikku rabbit's and his mother's jumps on the tiles (first numbers of the pattern, up to `upto`). */
export const tileJumps = (start: number, by: number, upto: number): number[] => Array.from({ length: Math.floor((upto - start) / by) + 1 }, (_, i) => start + i * by);
export const KIKKU = { start: 1, by: 3 } as const;
export const MOTHER = { start: 1, by: 5 } as const;
export const TILES = 30;

/** Letter patterns: AB BC CD ... and AA BB CC ... */
export const letterPairs = (kind: 'next' | 'double', count: number): string[] =>
  Array.from({ length: count }, (_, i) => {
    const a = String.fromCharCode(65 + i);
    return kind === 'double' ? a + a : a + String.fromCharCode(66 + i);
  });

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

function torch(d: Draw, c: Pt, at: number): void {
  d.rect([c[0] - 30, c[1] - 7], [c[0], c[1] + 7], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.poly(
    [
      [c[0], c[1] - 7],
      [c[0] + 12, c[1] - 13],
      [c[0] + 12, c[1] + 13],
      [c[0], c[1] + 7],
    ],
    { role: 'ink', stroke: 2.5, fill: 'glow', fillOpacity: 1, at, dur: 0.3 },
  );
}

/** A torch shining past a ball onto a wall: rays from the torch touch the ball's top and bottom. */
function torchScene(d: Draw, torchX: number, ballX: number, wallX: number, y: number, r: number, at: number): void {
  const half = shadowHalf(torchX, ballX, wallX, r);
  d.line([wallX, 24], [wallX, 200], { role: 'ink', stroke: 3, at, dur: 0.3 });
  torch(d, [torchX - 12, y], at);
  d.circle([ballX, y], r, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at: at + 0.2 });
  d.poly(
    [
      [torchX, y],
      [wallX, y - half],
      [wallX, y + half],
    ],
    { role: 'glow', noStroke: true, fill: 'glow', fillOpacity: 0.25, at: at + 0.5, dur: 0.4 },
  );
  d.line([torchX, y], [wallX, y - half], { role: 'grid', stroke: 1.5, dash: true, at: at + 0.6, dur: 0.4 });
  d.line([torchX, y], [wallX, y + half], { role: 'grid', stroke: 1.5, dash: true, at: at + 0.6, dur: 0.4 });
  d.rect([wallX - 8, y - half], [wallX, y + half], { role: 'ink', noStroke: true, fill: 'ink', fillOpacity: 0.8, at: at + 1, dur: 0.3 });
}

/** A child, the sun and the child's shadow on the ground; the sun's ray just passes the head to the shadow's tip. */
function sunShadow(d: Draw, x: number, sunDeg: number, sunGap: number, at: number): void {
  const h = 60;
  const len = shadowLength(h, sunDeg);
  const head: Pt = [x, 196 - h];
  const tip: Pt = [x + len, 196];
  const dir: Pt = [(head[0] - tip[0]) / Math.hypot(len, h), (head[1] - tip[1]) / Math.hypot(len, h)];
  const sun: Pt = [head[0] + dir[0] * sunGap, head[1] + dir[1] * sunGap];
  person(d, { at: [x, 196], height: h, start: at });
  thing(d, 'sun', { at: sun, size: 13, start: at + 0.3 });
  d.line(sun, tip, { role: 'grid', stroke: 1.2, dash: true, at: at + 0.6, dur: 0.4 });
  d.poly(
    [
      [x - 3, 196],
      [tip[0], 193],
      [tip[0], 199],
    ],
    { role: 'ink', noStroke: true, fill: 'ink', fillOpacity: 0.55, at: at + 0.9, dur: 0.4 },
  );
}

/** A flat shape, about `size` across, centred on c. */
export function flat(d: Draw, kind: Flat, c: Pt, size: number, o: { at?: number; role?: Role; fill?: Role; dash?: boolean } = {}): void {
  const s = size / 2;
  const style = { role: o.role ?? 'ink', stroke: 2.5, fill: o.fill ?? 'tint', fillOpacity: 0.5, dash: o.dash ?? false, at: o.at ?? d.t, dur: 0.4 } as const;
  if (kind === 'circle') {
    d.circle(c, s, style);
  } else if (kind === 'rectangle') {
    d.rect([c[0] - s, c[1] - s * 0.6], [c[0] + s, c[1] + s * 0.6], style);
  } else if (kind === 'square') {
    d.rect([c[0] - s * 0.8, c[1] - s * 0.8], [c[0] + s * 0.8, c[1] + s * 0.8], style);
  } else {
    d.poly(
      [
        [c[0], c[1] - s * 0.85],
        [c[0] + s, c[1] + s * 0.75],
        [c[0] - s, c[1] + s * 0.75],
      ],
      style,
    );
  }
}

/** Things for Hide and Seek, about 56 across. */
function hideThing(d: Draw, kind: Flat, i: number, c: Pt, at: number): void {
  if (kind === 'circle') {
    if (i === 0) {
      clock(d, c, 26, 3, { at });
    } else if (i === 1) {
      thing(d, 'ball', { at: c, size: 24, start: at });
    } else {
      d.circle(c, 24, { role: 'accent', stroke: 5, at });
    }
  } else if (kind === 'rectangle') {
    if (i === 0) {
      box(d, c, 56, 26, 22, { at });
    } else if (i === 1) {
      d.rect([c[0] - 22, c[1] - 28], [c[0] + 22, c[1] + 28], { role: 'ink', stroke: 4, at });
      d.circle([c[0], c[1] - 6], 8, { role: 'ink', stroke: 1.5, at: at + 0.3 });
      d.path([[c[0] - 14, c[1] + 22], [c[0], c[1] + 4], [c[0] + 14, c[1] + 22]], { role: 'ink', stroke: 1.5, at: at + 0.3 });
    } else {
      d.rect([c[0] - 30, c[1] - 20], [c[0] + 30, c[1] + 18], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at });
      d.line([c[0] - 10, c[1] + 18], [c[0] - 16, c[1] + 28], { role: 'ink', stroke: 2.5, at });
      d.line([c[0] + 10, c[1] + 18], [c[0] + 16, c[1] + 28], { role: 'ink', stroke: 2.5, at });
    }
  } else if (kind === 'triangle') {
    if (i === 0) {
      d.poly([[c[0], c[1] - 30], [c[0] + 32, c[1] + 26], [c[0] - 32, c[1] + 26]], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at });
      d.poly([[c[0], c[1] - 2], [c[0] + 9, c[1] + 26], [c[0] - 9, c[1] + 26]], { role: 'ink', stroke: 2, at: at + 0.3 });
    } else {
      d.line([c[0] - 22, c[1] - 28], [c[0] - 22, c[1] + 30], { role: 'ink', stroke: 3, at });
      d.poly([[c[0] - 22, c[1] - 28], [c[0] + 26, c[1] - 14], [c[0] - 22, c[1]]], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.4, at: at + 0.2 });
    }
  } else if (i === 0) {
    d.rect([c[0] - 28, c[1] - 28], [c[0] + 28, c[1] + 28], { role: 'ink', stroke: 4, fill: 'tint', fillOpacity: 1, at });
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([dx, dy]) => d.circle([c[0] + (dx ?? 0) * 22, c[1] + (dy ?? 0) * 22], 4, { role: 'ink', stroke: 1.5, at: at + 0.3 }));
    d.circle(c, 6, { role: 'accent', stroke: 1.5, at: at + 0.3 });
  } else {
    d.rect([c[0] - 26, c[1] - 26], [c[0] + 26, c[1] + 26], { role: 'ink', stroke: 3, at });
    d.line([c[0], c[1] - 26], [c[0], c[1] + 26], { role: 'ink', stroke: 2, at: at + 0.2 });
    d.line([c[0] - 26, c[1]], [c[0] + 26, c[1]], { role: 'ink', stroke: 2, at: at + 0.2 });
  }
}

const SECTION = { shadows: 'shadows', shapes: 'flat-shapes', patterns: 'patterns' } as const;

// ---------------------------------------------------------------------------------------------------
// Shadows.

const TORCH = { far: 52, near: 110, ball: 160, wall: 280, r: 16, y: 112 } as const;

const shadowLesson: Lesson = {
  id: 'c2-maths-ch4-shadows',
  section: SECTION.shadows,
  title: cap('How a shadow forms', 'परछाई कैसे बनती है'),
  steps: [
    step(
      'blocked',
      cap('Torch light goes in straight lines. The ball blocks some, so a shadow falls on the wall.', 'टॉर्च की रोशनी सीधी चलती है। गेंद कुछ रोशनी रोकती है, तो दीवार पर परछाई बनती है।'),
      d => torchScene(d, TORCH.far, TORCH.ball, TORCH.wall, TORCH.y, TORCH.r, 0.1),
      ['torch', 'ball'],
    ),
    step(
      'closer',
      cap('Bring the torch closer to the ball. The shadow on the wall grows bigger.', 'टॉर्च को गेंद के पास लाओ। दीवार पर परछाई बड़ी हो जाती है।'),
      d => torchScene(d, TORCH.near, TORCH.ball, TORCH.wall, TORCH.y, TORCH.r, 0.1),
      ['torch'],
      pick(cap('The torch comes closer. The shadow gets...', 'टॉर्च पास आती है। परछाई...'), cap('bigger', 'बड़ी होती है'), [cap('smaller', 'छोटी होती है'), cap('the same', 'वैसी ही रहती है')], cap('Closer, the ball blocks more of the light going to the wall.', 'पास होने पर गेंद दीवार तक जाने वाली अधिक रोशनी रोकती है।'), 1),
    ),
    step(
      'sun',
      cap('In the morning the sun is low and your shadow is long. At noon the sun is high and it is shortest.', 'सुबह सूरज नीचे होता है, परछाई लंबी होती है। दोपहर में सूरज ऊपर होता है, परछाई सबसे छोटी।'),
      d => {
        d.line([10, 196], [310, 196], { role: 'grid', stroke: 1.5, at: 0.1, dur: 0.3 });
        sunShadow(d, 40, SUN.morning, 26, 0.2);
        sunShadow(d, 250, SUN.noon, 80, 1.6);
        d.line([200, 60], [200, 210], { role: 'grid', stroke: 1, dash: true, at: 1.4 });
        d.text([100, 224], cap('morning', 'सुबह'), { size: 14, at: 1.2 });
        d.text([250, 224], cap('noon', 'दोपहर'), { size: 14, at: 2.6 });
      },
      ['sun', 'morning', 'afternoon', 'long', 'short'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tracing round things.

const traceLesson: Lesson = {
  id: 'c2-maths-ch4-trace',
  section: SECTION.shapes,
  title: cap('Trace round things', 'चीज़ों के चारों ओर घेरा बनाओ'),
  steps: [
    step(
      'cap-eraser',
      cap('Put a bottle cap on paper and draw round it: a circle. Do it with an eraser: a rectangle.', 'बोतल का ढक्कन काग़ज़ पर रखकर घेरा बनाओ: वृत्त। रबड़ से: आयत।'),
      d => {
        cylinder(d, [80, 86], 52, 22, { at: 0.1 });
        d.text([80, 130], cap('bottle cap', 'बोतल का ढक्कन'), { size: 13, at: 0.5 });
        flat(d, 'circle', [80, 176], 52, { at: 1, role: 'primary', fill: 'primary' });
        d.text([80, 222], FLAT_NAME.circle, { size: 15, role: 'primary', at: 1.4 });
        box(d, [235, 86], 80, 22, 28, { at: 1.6 });
        d.text([235, 130], cap('eraser', 'रबड़'), { size: 13, at: 2 });
        d.rect([195, 162], [275, 190], { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.5, at: 2.4, dur: 0.4 });
        d.text([235, 222], FLAT_NAME.rectangle, { size: 15, role: 'primary', at: 2.8 });
      },
      ['circle', 'rectangle', 'shape'],
      pick(cap('A coin traces like a bottle cap. Its shape?', 'सिक्के का घेरा ढक्कन जैसा है। आकृति?'), FLAT_NAME.circle, [FLAT_NAME.rectangle, FLAT_NAME.triangle], cap('A coin is round, so its trace is a circle.', 'सिक्का गोल है, इसलिए घेरा वृत्त बनता है।'), 0),
    ),
    step(
      'four-shapes',
      cap('Four flat shapes: circle, rectangle, triangle and square.', 'चार सपाट आकृतियाँ: वृत्त, आयत, त्रिभुज और वर्ग।'),
      d => {
        (['circle', 'rectangle', 'triangle', 'square'] as const).forEach((k, i) => {
          flat(d, k, [46 + i * 76, 110], 60, { at: 0.1 + i * 0.5 });
          d.text([46 + i * 76, 168], FLAT_NAME[k], { size: 14, role: 'primary', at: 0.4 + i * 0.5 });
        });
      },
      ['circle', 'rectangle', 'triangle', 'square'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hide and seek.

function hideStep(d: Draw, kinds: readonly Flat[]): void {
  const rows = kinds.length;
  kinds.forEach((k, r) => {
    const y = rows === 1 ? 110 : 70 + r * 96;
    flat(d, k, [40, y], 44, { at: 0.1 + r * 1.5, role: 'primary', fill: 'primary' });
    d.text([40, y + 38], FLAT_NAME[k], { size: 13, role: 'primary', at: 0.3 + r * 1.5 });
    HIDE_IN[k].forEach((t, i) => {
      const x = 120 + i * 80;
      hideThing(d, k, i, [x, y - 4], 0.5 + r * 1.5 + i * 0.3);
      d.text([x, y + 38], t, { size: 12, at: 0.7 + r * 1.5 + i * 0.3 });
    });
  });
}

const hideLesson: Lesson = {
  id: 'c2-maths-ch4-hide-and-seek',
  section: SECTION.shapes,
  title: cap('Shapes play hide and seek', 'आकृतियों की लुका-छिपी'),
  steps: [
    step('circle', cap('Circle can hide in a clock, a ball or a bangle.', 'वृत्त घड़ी, गेंद या चूड़ी में छिप सकता है।'), d => hideStep(d, ['circle']), ['circle', 'clock', 'ball', 'bangle']),
    step('rectangle', cap('Rectangle hides behind the face of a shoe box, a photo frame or a TV.', 'आयत जूते के डिब्बे की सतह, फ़ोटो फ़्रेम या टीवी के पीछे छिप सकता है।'), d => hideStep(d, ['rectangle']), ['rectangle', 'box']),
    step(
      'triangle-square',
      cap('Triangle can hide in a tent or a flag. Square can hide in a carrom board or a window.', 'त्रिभुज तंबू या झंडी में छिप सकता है। वर्ग कैरम बोर्ड या खिड़की में।'),
      d => hideStep(d, ['triangle', 'square']),
      ['triangle', 'square'],
      pick(cap('Where can Square hide?', 'वर्ग कहाँ छिप सकता है?'), cap('carrom board', 'कैरम बोर्ड'), [cap('ball', 'गेंद'), cap('tent', 'तंबू')], cap('A carrom board has 4 equal sides, like a square.', 'कैरम बोर्ड की 4 बराबर भुजाएँ हैं, वर्ग जैसी।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Catch the corner.

const TABLE = { x0: 100, y0: 80, x1: 240, y1: 150 } as const;

/** The point a fraction f of the way round the table, starting top-left and going clockwise. */
function roundTable(f: number): Pt {
  const { x0, y0, x1, y1 } = TABLE;
  const w = x1 - x0;
  const h = y1 - y0;
  // Equal quarters per side, so the corners sit at 0, 1/4, 1/2, 3/4.
  const q = (f % 1) * 4;
  const side = Math.floor(q);
  const t = q - side;
  return side === 0 ? [x0 + t * w, y0] : side === 1 ? [x1, y0 + t * h] : side === 2 ? [x1 - t * w, y1] : [x0, y1 - t * h];
}

function catchCorner(d: Draw, showOut: boolean): void {
  d.rect([TABLE.x0, TABLE.y0], [TABLE.x1, TABLE.y1], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.7, at: 0.1 });
  FRIENDS.forEach((f, i) => {
    const p = roundTable(f.at);
    const corner = atCorner(f.at);
    const out: Pt = [p[0] + (p[0] < 170 ? -16 : 16) * (corner || p[1] !== TABLE.y0 ? 1 : 0), p[1] + (p[1] <= TABLE.y0 ? -16 : 16)];
    d.circle(out, 9, { role: showOut && !corner ? 'accent' : 'ink', stroke: 2.5, fill: showOut && !corner ? 'accent' : 'primary', fillOpacity: 0.5, at: 0.5 + i * 0.3 });
    d.text([out[0], out[1] + (out[1] < TABLE.y0 ? -14 : 24)], f.name, { size: 13, role: showOut && !corner ? 'accent' : 'ink', at: 0.6 + i * 0.3 });
  });
  d.line([314, 70], [314, 160], { role: 'ink', stroke: 3, at: 2 });
  d.circle([298, 110], 9, { role: 'ink', stroke: 2.5, at: 2 });
  d.text([292, 138], cap('Naveen', 'नवीन'), { size: 13, at: 2 });
}

const cornerLesson: Lesson = {
  id: 'c2-maths-ch4-catch-the-corner',
  section: SECTION.shapes,
  title: cap('Catch the corner', 'कोने पर खड़े हों!'),
  steps: [
    step(
      'stop',
      cap('Naveen stops clapping. Paramjeet, Naysa, Seema and Udit are at the 4 corners of the table.', 'नवीन ताली रोकता है। परमजीत, नायसा, सीमा और उदित मेज के 4 कोनों पर हैं।'),
      d => catchCorner(d, false),
      ['corner', 'rectangle'],
    ),
    step(
      'out',
      cap(`${outFriend()?.en ?? ''} is in the middle of a side, not at a corner. He is out, so he claps next.`, `${outFriend()?.hi ?? ''} एक किनारे के बीच में है, कोने पर नहीं। वह बाहर है, अगली ताली वही बजाएगा।`),
      d => catchCorner(d, true),
      ['corner'],
      pick(cap('Who will clap next?', 'अगली बार ताली कौन बजाएगा?'), outFriend() ?? cap('', ''), [cap('Udit', 'उदित'), cap('Seema', 'सीमा')], cap('Wasim was not at a corner when the clapping stopped.', 'ताली रुकने पर वसीम कोने पर नहीं था।'), 2),
    ),
    step(
      'round-table',
      cap('A round table has a curved edge and no corners, so this game cannot be played round it.', 'गोल मेज़ का किनारा घुमावदार है और कोई कोना नहीं, इसलिए यह खेल उसके चारों ओर नहीं हो सकता।'),
      d => {
        d.circle([160, 115], 58, { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.7, at: 0.1 });
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
          d.circle([160 + Math.cos(a) * 76, 115 + Math.sin(a) * 76], 9, { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.5, at: 0.6 + i * 0.2 });
        }
        d.text([160, 222], cap('0 corners', '0 कोने'), { size: 16, role: 'accent', at: 1.8 });
      },
      ['circle', 'corner'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Straight and curved edges.

const edgesLesson: Lesson = {
  id: 'c2-maths-ch4-straight-curved',
  section: SECTION.shapes,
  title: cap('Straight and curved edges', 'सीधे और घुमावदार किनारे'),
  steps: [
    step(
      'two-kinds',
      cap('A book has straight edges. A clock face has a curved edge.', 'किताब के किनारे सीधे हैं। घड़ी का किनारा घुमावदार है।'),
      d => {
        d.rect([40, 60], [130, 160], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.1 });
        d.line([50, 60], [50, 160], { role: 'ink', stroke: 1.5, at: 0.3 });
        [[40, 60, 130, 60], [130, 60, 130, 160], [130, 160, 40, 160], [40, 160, 40, 60]].forEach(([a, b, c, e], i) =>
          d.line([a ?? 0, b ?? 0], [c ?? 0, e ?? 0], { role: 'primary', stroke: 4, at: 0.8 + i * 0.3, dur: 0.3 }),
        );
        clock(d, [230, 110], 50, 9, { at: 1.2 });
        d.circle([230, 110], 50, { role: 'accent', stroke: 4, at: 2.4, dur: 0.6 });
        d.text([85, 196], cap('straight', 'सीधे'), { size: 15, role: 'primary', at: 2 });
        d.text([230, 196], cap('curved', 'घुमावदार'), { size: 15, role: 'accent', at: 3 });
      },
      ['straight', 'curve', 'edge'],
    ),
    step(
      'no-corners',
      cap('A ball, a clock and a watermelon have only curved edges. They have no corners.', 'गेंद, घड़ी और तरबूज़ के किनारे घुमावदार हैं। इनमें कोई कोना नहीं।'),
      d => {
        thing(d, 'ball', { at: [60, 110], size: 30, start: 0.1 });
        clock(d, [160, 110], 34, 3, { at: 0.5 });
        d.path(Array.from({ length: 33 }, (_, i) => [260 + 44 * Math.cos((i / 32) * Math.PI * 2), 110 + 32 * Math.sin((i / 32) * Math.PI * 2)] as Pt), { role: 'ink', stroke: 2.5, at: 0.9 });
        [-24, -8, 8, 24].forEach((dx, i) => d.path([[260 + dx, 80], [260 + dx * 1.2, 110], [260 + dx, 140]], { role: 'primary', stroke: 2, at: 1.1 + i * 0.1 }));
        d.text([160, 196], cap('0 corners', '0 कोने'), { size: 16, role: 'accent', at: 1.6 });
      },
      ['curve', 'corner', 'ball', 'clock', 'watermelon'],
      numPick(cap('How many corners does a round clock have?', 'गोल घड़ी में कितने कोने होते हैं?'), FLAT_CORNERS.circle, [1, 4], cap('A curved edge has no corner.', 'घुमावदार किनारे में कोई कोना नहीं होता।'), 0),
    ),
    step(
      'both',
      cap('Half a roti has both: one straight edge and one curved edge.', 'आधी रोटी में दोनों हैं: एक सीधा किनारा और एक घुमावदार किनारा।'),
      d => {
        const pts: Pt[] = Array.from({ length: 25 }, (_, i) => [160 + 80 * Math.cos(Math.PI + (i / 24) * Math.PI), 150 + 80 * Math.sin(Math.PI + (i / 24) * Math.PI)]);
        d.poly(pts, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 0.1 });
        d.line([80, 150], [240, 150], { role: 'primary', stroke: 4, at: 0.8 });
        d.path(pts, { role: 'accent', stroke: 4, at: 1.3, dur: 0.6 });
        d.text([160, 176], cap('straight', 'सीधा'), { size: 15, role: 'primary', at: 1 });
        d.text([160, 56], cap('curved', 'घुमावदार'), { size: 15, role: 'accent', at: 1.8 });
      },
      ['straight', 'curve', 'half'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Origami: a square folds into a triangle.

const PAPER = { x: 110, y: 50, s: 100 } as const;
const onPaper = (p: Pt): Pt => [PAPER.x + p[0] * PAPER.s, PAPER.y + p[1] * PAPER.s];

function cornerDots(d: Draw, pts: readonly Pt[], at: number): void {
  pts.forEach((p, i) => d.circle(onPaper(p), 5.5, { role: 'accent', fill: 'accent', at: at + i * 0.3 }));
}

const origamiLesson: Lesson = {
  id: 'c2-maths-ch4-origami',
  section: SECTION.shapes,
  title: cap('Origami: square to triangle', 'ओरिगेमी: वर्ग से त्रिभुज'),
  steps: [
    step(
      'square',
      cap(`A square sheet of paper has ${SQUARE_PAPER.length} corners and ${SQUARE_PAPER.length} edges.`, `वर्गाकार काग़ज़ के ${SQUARE_PAPER.length} कोने और ${SQUARE_PAPER.length} किनारे होते हैं।`),
      d => {
        d.poly(SQUARE_PAPER.map(onPaper), { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.1 });
        cornerDots(d, SQUARE_PAPER, 0.6);
        d.text([160, 196], cap(`${SQUARE_PAPER.length} corners, ${SQUARE_PAPER.length} edges`, `${SQUARE_PAPER.length} कोने, ${SQUARE_PAPER.length} किनारे`), { size: 16, at: 2 });
      },
      ['square', 'corner', 'edge'],
    ),
    step(
      'fold',
      cap(`Fold it in half, corner to corner. Now it is a triangle: ${foldedCorners(SQUARE_PAPER).length} corners, ${foldedCorners(SQUARE_PAPER).length} edges.`, `इसे कोने से कोना मिलाकर आधा मोड़ो। अब त्रिभुज: ${foldedCorners(SQUARE_PAPER).length} कोने, ${foldedCorners(SQUARE_PAPER).length} किनारे।`),
      d => {
        d.poly(SQUARE_PAPER.map(onPaper), { role: 'grid', stroke: 1.5, dash: true, at: 0.1 });
        // The bottom-left half folds over the diagonal onto the top-right half.
        d.poly([SQUARE_PAPER[0], SQUARE_PAPER[2], SQUARE_PAPER[3]].map(p => onPaper(p ?? [0, 0])), {
          role: 'ink',
          stroke: 2,
          fill: 'tint',
          fillOpacity: 1,
          at: 0.2,
          hideAt: 1.4,
        });
        d.poly(foldedCorners(SQUARE_PAPER).map(onPaper), { role: 'ink', stroke: 3, fill: 'primary', fillOpacity: 0.3, at: 1.4 });
        cornerDots(d, foldedCorners(SQUARE_PAPER), 2);
        d.text([160, 196], cap(`${foldedCorners(SQUARE_PAPER).length} corners, ${foldedCorners(SQUARE_PAPER).length} edges`, `${foldedCorners(SQUARE_PAPER).length} कोने, ${foldedCorners(SQUARE_PAPER).length} किनारे`), { size: 16, at: 3 });
      },
      ['triangle', 'corner', 'edge'],
      pick(cap('Fold a square corner to corner. You get a...', 'वर्ग को कोने से कोना मोड़ो। बनता है...'), FLAT_NAME.triangle, [FLAT_NAME.circle, FLAT_NAME.square], cap('Two corners meet, so 3 corners are left: a triangle.', 'दो कोने मिल जाते हैं, 3 कोने बचते हैं: त्रिभुज।'), 1),
    ),
    step(
      'dog',
      cap('Fold two corners down for ears and add eyes and a nose: a paper dog!', 'दो कोने नीचे मोड़कर कान बनाओ, आँखें और नाक लगाओ: काग़ज़ का कुत्ता!'),
      d => {
        const top: Pt[] = [
          [100, 70],
          [220, 70],
          [160, 170],
        ];
        d.poly(top, { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.1 });
        d.poly([[100, 70], [126, 70], [112, 124]], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at: 0.6 });
        d.poly([[220, 70], [194, 70], [208, 124]], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at: 0.9 });
        d.circle([145, 100], 4, { role: 'ink', fill: 'ink', at: 1.3 });
        d.circle([175, 100], 4, { role: 'ink', fill: 'ink', at: 1.4 });
        d.circle([160, 140], 6, { role: 'ink', fill: 'ink', at: 1.6 });
      },
      ['triangle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Patterns.

function arrow(d: Draw, c: Pt, up: boolean, at: number, dash = false): void {
  const k = up ? -1 : 1;
  d.line([c[0], c[1] - 22 * k], [c[0], c[1] + 22 * k], { role: dash ? 'accent' : 'ink', stroke: 5, dash, at, dur: 0.2 });
  d.poly(
    [
      [c[0] - 12, c[1] + 10 * k],
      [c[0], c[1] + 26 * k],
      [c[0] + 12, c[1] + 10 * k],
    ],
    { role: dash ? 'accent' : 'ink', stroke: 2, fill: dash ? 'accent' : 'ink', fillOpacity: dash ? 0.3 : 1, dash, at: at + 0.1 },
  );
}

const ARROWS = [true, false, true, false, true] as const;

const patternLesson: Lesson = {
  id: 'c2-maths-ch4-patterns',
  section: SECTION.patterns,
  title: cap('Extend the pattern', 'पैटर्न आगे बढ़ाओ'),
  steps: [
    step(
      'arrows',
      cap('Up, down, up, down ... The arrows take turns. Next comes up.', 'ऊपर, नीचे, ऊपर, नीचे ... तीर बारी-बारी आते हैं। अगला ऊपर।'),
      d => {
        ARROWS.forEach((up, i) => arrow(d, [50 + i * 55, 110], up, 0.1 + i * 0.5, i === ARROWS.length - 1));
        d.text([270, 160], '?', { size: 18, role: 'accent', at: 2.2 });
      },
      ['pattern'],
      pick(cap('Up, down, up, down. What comes next?', 'ऊपर, नीचे, ऊपर, नीचे। आगे क्या?'), ARROWS[4] ? cap('up', 'ऊपर') : cap('down', 'नीचे'), [ARROWS[4] ? cap('down', 'नीचे') : cap('up', 'ऊपर')], cap('The arrows take turns: up, down, up, down, up.', 'तीर बारी-बारी: ऊपर, नीचे, ऊपर, नीचे, ऊपर।'), 0),
    ),
    step(
      'letters',
      cap(`${letterPairs('next', 3).join(' ')} → ${letterPairs('next', 4)[3]}. ${letterPairs('double', 3).join(' ')} → ${letterPairs('double', 4)[3]}.`, `${letterPairs('next', 3).join(' ')} → ${letterPairs('next', 4)[3]}। ${letterPairs('double', 3).join(' ')} → ${letterPairs('double', 4)[3]}।`),
      d => {
        letterPairs('next', 4).forEach((p, i) => d.text([50 + i * 70, 90], p, { size: 26, role: i === 3 ? 'accent' : 'ink', at: 0.2 + i * 0.5 }));
        letterPairs('double', 4).forEach((p, i) => d.text([50 + i * 70, 160], p, { size: 26, role: i === 3 ? 'accent' : 'ink', at: 2.4 + i * 0.5 }));
      },
      ['pattern'],
    ),
    step(
      'shapes',
      cap('Circle, triangle, circle, triangle ... Shapes can make patterns too.', 'वृत्त, त्रिभुज, वृत्त, त्रिभुज ... आकृतियों से भी पैटर्न बनते हैं।'),
      d => {
        for (let i = 0; i < 6; i++) {
          flat(d, i % 2 ? 'triangle' : 'circle', [40 + i * 48, 110], 38, { at: 0.1 + i * 0.4, dash: i === 5, role: i === 5 ? 'accent' : 'ink' });
        }
      },
      ['pattern', 'circle', 'triangle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kikku rabbit's tiles.

/** Tile n's centre: three rows of ten, the middle row running back (a snake path). */
const tile = (n: number): Pt => {
  const row = Math.floor((n - 1) / 10);
  const col = (n - 1) % 10;
  return [28 + (row % 2 ? 9 - col : col) * 29, 60 + row * 50];
};

function tiles(d: Draw, at: number): void {
  for (let n = 1; n <= TILES; n++) {
    const c = tile(n);
    d.rect([c[0] - 13, c[1] - 13], [c[0] + 13, c[1] + 13], { role: 'grid', stroke: 1.5, at: at + n * 0.02, dur: 0.15 });
    d.text([c[0], c[1] + 4.5], String(n), { size: 12, at: at + n * 0.02 + 0.05, dur: 0.1 });
  }
}

const kikkuLesson: Lesson = {
  id: 'c2-maths-ch4-kikku',
  section: SECTION.patterns,
  title: cap("Kikku rabbit's jumps", 'किक्कू खरगोश की कूद'),
  steps: [
    step(
      'kikku',
      cap(`Kikku jumps 3 tiles each time: ${tileJumps(KIKKU.start, KIKKU.by, TILES).slice(0, 8).join(', ')}.`, `किक्कू हर बार 3 टाइल कूदता है: ${tileJumps(KIKKU.start, KIKKU.by, TILES).slice(0, 8).join(', ')}।`),
      d => {
        tiles(d, 0.1);
        tileJumps(KIKKU.start, KIKKU.by, TILES).forEach((n, i) => d.circle(tile(n), 12, { role: 'primary', stroke: 3, at: 1 + i * 0.3 }));
      },
      ['pattern', 'number'],
    ),
    step(
      'mother',
      cap(`His mother jumps 5 tiles each time: ${tileJumps(MOTHER.start, MOTHER.by, TILES).join(', ')}.`, `उसकी मम्मी हर बार 5 टाइल कूदती हैं: ${tileJumps(MOTHER.start, MOTHER.by, TILES).join(', ')}।`),
      d => {
        tiles(d, 0.1);
        tileJumps(MOTHER.start, MOTHER.by, TILES).forEach((n, i) => {
          // A shaded tile with a small cross in its corner, so the number stays readable.
          const c = tile(n);
          d.rect([c[0] - 13, c[1] - 13], [c[0] + 13, c[1] + 13], { role: 'accent', noStroke: true, fill: 'accent', fillOpacity: 0.35, at: 1 + i * 0.35, dur: 0.15 });
          d.line([c[0] + 6, c[1] - 12], [c[0] + 12, c[1] - 6], { role: 'accent', stroke: 2.5, at: 1.05 + i * 0.35, dur: 0.1 });
          d.line([c[0] + 12, c[1] - 12], [c[0] + 6, c[1] - 6], { role: 'accent', stroke: 2.5, at: 1.1 + i * 0.35, dur: 0.1 });
        });
      },
      ['pattern', 'number'],
      numPick(cap('1, 6, 11. Where does she jump next?', '1, 6, 11. वह आगे कहाँ कूदेंगी?'), tileJumps(MOTHER.start, MOTHER.by, TILES)[3] ?? 16, [12, 15], cap('Each jump is 5 tiles: 11 + 5 = 16.', 'हर कूद 5 टाइल की है: 11 + 5 = 16।'), 2),
    ),
    step(
      'number-patterns',
      cap('5, 10, 15 adds 5 each time. 7, 14, 21 adds 7. 1, 7, 13 adds 6.', '5, 10, 15 में हर बार 5 जुड़ता है। 7, 14, 21 में 7। 1, 7, 13 में 6।'),
      d => {
        (
          [
            [5, 5],
            [7, 7],
            [1, 6],
          ] as const
        ).forEach(([start, by], r) => {
          tileJumps(start, by, start + by * 4).forEach((n, i) => {
            d.text([40 + i * 62, 64 + r * 60], String(n), { size: 18, role: i < 3 ? 'ink' : 'accent', at: 0.2 + r * 1.2 + i * 0.2 });
            if (i > 0) {
              d.text([9 + i * 62, 48 + r * 60], `+${by}`, { size: 12, role: 'primary', at: 0.25 + r * 1.2 + i * 0.2 });
            }
          });
        });
      },
      ['pattern', 'number'],
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 4,
  topicId: 'class2.maths.4',
  title: chapterTitle(2, 'maths', 4),
  sections: [
    { id: SECTION.shadows, title: cap('Shadows', 'परछाइयाँ'), ref: '4' },
    { id: SECTION.shapes, title: cap('Flat shapes, edges and corners', 'सपाट आकृतियाँ, किनारे और कोने'), ref: '4' },
    { id: SECTION.patterns, title: cap('Patterns', 'पैटर्न'), ref: '4' },
  ],
  lessons: [shadowLesson, traceLesson, hideLesson, cornerLesson, edgesLesson, origamiLesson, patternLesson, kikkuLesson],
};

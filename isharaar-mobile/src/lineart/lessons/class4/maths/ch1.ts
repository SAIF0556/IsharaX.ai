/**
 * Picture lessons for Class 4 Maths, chapter 1: Shapes Around Us (हमारे आस-पास की आकृतियाँ). Book: Maths Mela,
 * demm101.pdf / dhmm101.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c4-maths-ch1-`. Test: __tests__/lineart/class4/maths/chapter1.test.ts.
 *
 * Hindi words are the Hindi book's: प्रतिरूप (model), नेट (जाल), फलक, कोना, किनारा, सपाट / वक्रीय फलक, प्रिज्म,
 * पिरामिड, त्रिभुजाकार, वर्गाकार, पंचभुजाकार, षट्भुजाकार, पासा, विपरीत फलक, कोण, समकोण, न्यून कोण, अधिक कोण,
 * भुजा, पंचभुज, वृत्त, केंद्र, त्रिज्या, व्यास, परकार, नलिका (स्ट्रॉ), तीलियाँ; घन, घनाभ, बेलन, शंकु, गोला
 * (as in the Class 3 Hindi book). Point A is बिंदु 'क' in the Hindi book.
 */
import type { Draw } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import { polar, rightAngleMark } from '@/lineart/gen/angles';
import {
  arrow,
  askAt,
  bi,
  box,
  boxCorners,
  boxParts,
  cone,
  cube,
  cuboid,
  cylinder,
  dieFace,
  matchstick,
  prism,
  prismCounts,
  pyramid,
  pyramidCounts,
  same,
  sphere,
} from '@/lineart/gen/class4/maths/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Names and counts.

export const SOLID = {
  cube: bi('cube', 'घन'),
  cuboid: bi('cuboid', 'घनाभ'),
  cylinder: bi('cylinder', 'बेलन'),
  cone: bi('cone', 'शंकु'),
  sphere: bi('sphere', 'गोला'),
  triPrism: bi('triangular prism', 'त्रिभुजाकार प्रिज्म'),
  sqPrism: bi('square prism', 'वर्गाकार प्रिज्म'),
  hexPrism: bi('hexagonal prism', 'षट्भुजाकार प्रिज्म'),
  triPyramid: bi('triangular pyramid', 'त्रिभुजाकार पिरामिड'),
  sqPyramid: bi('square pyramid', 'वर्गाकार पिरामिड'),
  pentPyramid: bi('pentagonal pyramid', 'पंचभुजाकार पिरामिड'),
} as const;
export type SolidName = keyof typeof SOLID;

/** Faces, corners (V) and edges of each solid, and how many of its faces are flat (p. 4). */
export interface Counts {
  faces: number;
  corners: number;
  edges: number;
  flat: number;
  curved: number;
}
const flatOnly = (c: { faces: number; corners: number; edges: number }): Counts => ({ ...c, flat: c.faces, curved: 0 });
export const COUNTS: Record<SolidName, Counts> = {
  cube: flatOnly(prismCounts(4)),
  cuboid: flatOnly(prismCounts(4)),
  cylinder: { faces: 3, corners: 0, edges: 2, flat: 2, curved: 1 },
  cone: { faces: 2, corners: 0, edges: 1, flat: 1, curved: 1 },
  sphere: { faces: 1, corners: 0, edges: 0, flat: 0, curved: 1 },
  triPrism: flatOnly(prismCounts(3)),
  sqPrism: flatOnly(prismCounts(4)),
  hexPrism: flatOnly(prismCounts(6)),
  triPyramid: flatOnly(pyramidCounts(3)),
  sqPyramid: flatOnly(pyramidCounts(4)),
  pentPyramid: flatOnly(pyramidCounts(5)),
};

/** The shapes of the book's F, V, E table (p. 4), in its order. */
export const FVE_TABLE: readonly SolidName[] = ['cube', 'cuboid', 'triPyramid', 'sqPyramid', 'triPrism'];
export const fvRule = (s: SolidName): number => COUNTS[s].faces + COUNTS[s].corners - COUNTS[s].edges;

/** Draws a small picture of a solid standing on (cx, y). `s` is about half its width. */
export function drawSolid(d: Draw, name: SolidName, cx: number, y: number, s: number, at: number, role: Role = 'ink'): void {
  const o = { at, role };
  switch (name) {
    case 'cube':
      cube(d, cx - s * 0.75, y, s * 1.3, o);
      break;
    case 'cuboid':
      cuboid(d, cx - s, y, s * 1.6, s * 1.1, s * 0.9, o);
      break;
    case 'cylinder':
      cylinder(d, cx, y, s * 0.8, s * 1.8, { ...o, hidden: true });
      break;
    case 'cone':
      cone(d, cx, y, s * 0.9, s * 1.9, o);
      break;
    case 'sphere':
      sphere(d, [cx, y - s], s, o);
      break;
    case 'triPrism':
      prism(d, 3, cx, y, s, s * 1.5, { ...o, turn: 0 });
      break;
    case 'sqPrism':
      prism(d, 4, cx, y, s, s * 1.6, { ...o, turn: 20 });
      break;
    case 'hexPrism':
      prism(d, 6, cx, y, s, s * 1.3, { ...o, turn: 0 });
      break;
    case 'triPyramid':
      pyramid(d, 3, cx, y, s, s * 1.8, { ...o, turn: 0 });
      break;
    case 'sqPyramid':
      pyramid(d, 4, cx, y, s, s * 1.7, { ...o, turn: 20 });
      break;
    case 'pentPyramid':
      pyramid(d, 5, cx, y, s, s * 1.7, { ...o, turn: 180 });
      break;
  }
}

/** The kind of an angle of `deg` degrees, as the book names them. */
export type AngleKind = 'acute' | 'right' | 'obtuse';
export const angleKind = (deg: number): AngleKind => (Math.abs(deg - 90) < 0.5 ? 'right' : deg < 90 ? 'acute' : 'obtuse');
export const ANGLE_NAME: Record<AngleKind, Bi> = {
  acute: bi('acute angle', 'न्यून कोण'),
  right: bi('right angle', 'समकोण'),
  obtuse: bi('obtuse angle', 'अधिक कोण'),
};

/** The inside angle (degrees) at corner `i` of a polygon. */
export function cornerAngle(pts: readonly Pt[], i: number): number {
  const n = pts.length;
  const p = pts[i] as Pt;
  const a = pts[(i + n - 1) % n] as Pt;
  const b = pts[(i + 1) % n] as Pt;
  const u: Pt = [a[0] - p[0], a[1] - p[1]];
  const v: Pt = [b[0] - p[0], b[1] - p[1]];
  const cos = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]));
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
}
export const angleKinds = (pts: readonly Pt[]): AngleKind[] => pts.map((_, i) => angleKind(cornerAngle(pts, i)));
export const countKind = (pts: readonly Pt[], k: AngleKind): number => angleKinds(pts).filter(x => x === k).length;

const dirDeg = (from: Pt, to: Pt): number => (Math.atan2(from[1] - to[1], to[0] - from[0]) * 180) / Math.PI;

/** Marks the inside angle at corner `i`: a small square for a right angle, an arc otherwise. */
function markCorner(d: Draw, pts: readonly Pt[], i: number, at: number, r = 14): void {
  const n = pts.length;
  const p = pts[i] as Pt;
  let a0 = dirDeg(p, pts[(i + n - 1) % n] as Pt);
  let a1 = dirDeg(p, pts[(i + 1) % n] as Pt);
  if (angleKind(cornerAngle(pts, i)) === 'right') {
    rightAngleMark(d, p, a0, a1, r * 0.75, { at });
  } else {
    let span = (((a1 - a0) % 360) + 360) % 360;
    if (span > 180) {
      [a0, a1] = [a1, a0];
      span = 360 - span;
    }
    d.path(arc(p, r, -a0, -(a0 + span), 12), { role: 'accent', stroke: 3, at, dur: 0.3 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Models of buildings (pp. 1-2).

export const QUTUB = { storeys: 5, stairs: 379 } as const;
export const INDIA_GATE = { pillars: 2, top: 1 } as const;

const models: Lesson = {
  id: 'c4-maths-ch1-models',
  section: 'models',
  title: bi('Models of buildings', 'भवनों के प्रतिरूप'),
  steps: [
    step(
      'blocks',
      bi('Diksha has wooden blocks of many shapes: a cube, a cuboid, a cylinder and a cone.', 'दीक्षा के पास लकड़ी के कई आकार के ब्लॉक हैं: घन, घनाभ, बेलन और शंकु।'),
      d => {
        const names: SolidName[] = ['cube', 'cuboid', 'cylinder', 'cone'];
        names.forEach((n, i) => {
          const x = 48 + i * 75;
          drawSolid(d, n, x, 150, 22, 0.2 + i * 0.5);
          d.text([x, 182], SOLID[n], { size: 14, at: 0.4 + i * 0.5 });
        });
      },
      ['cube', 'cuboid', 'cylinder', 'cone'],
    ),
    step(
      'india-gate',
      bi(
        `She makes India Gate. ${INDIA_GATE.pillars} tall cuboids are the pillars. ${INDIA_GATE.top} long cuboid lies on top.`,
        `वह इंडिया गेट बनाती है। ${INDIA_GATE.pillars} ऊँचे घनाभ स्तंभ हैं। ${INDIA_GATE.top} लंबा घनाभ ऊपर रखा है।`,
      ),
      d => {
        cuboid(d, 90, 190, 34, 110, 24, { at: 0.2 });
        cuboid(d, 196, 190, 34, 110, 24, { at: 0.6 });
        cuboid(d, 78, 80, 164, 34, 24, { at: 1.2, fill: 'primary' });
        d.text([160, 160], bi('pillar', 'स्तंभ'), { size: 14, at: 1.6 });
        d.text([150, 70], bi('top block', 'ऊपर का ब्लॉक'), { size: 14, at: 1.8 });
        d.text([160, 214], bi(`${INDIA_GATE.pillars + INDIA_GATE.top} cuboids`, `${INDIA_GATE.pillars + INDIA_GATE.top} घनाभ`), { size: 16, at: 2.2 });
      },
      ['india gate', 'pillar', 'model'],
    ),
    step(
      'qutub',
      bi(
        `The Qutub Minar has ${QUTUB.storeys} storeys and ${QUTUB.stairs} stairs. A model can use ${QUTUB.storeys} cylinders, one on another.`,
        `कुतुब मीनार में ${QUTUB.storeys} मंजिलें और ${QUTUB.stairs} सीढ़ियाँ हैं। उसके प्रतिरूप में ${QUTUB.storeys} बेलन एक के ऊपर एक रखे जा सकते हैं।`,
      ),
      d => {
        let y = 196;
        for (let i = 0; i < QUTUB.storeys; i++) {
          const r = 34 - i * 5;
          const h = 34 - i * 2;
          cylinder(d, 130, y, r, h, { at: 0.3 + i * 0.4 });
          d.text([200, y - h / 2 + 5], String(i + 1), { size: 16, role: 'accent', at: 0.5 + i * 0.4 });
          y -= h;
        }
        d.text([250, 110], bi('storeys', 'मंजिलें'), { size: 15, role: 'accent', at: 2.4 });
      },
      ['qutub minar', 'cylinder', 'stairs'],
      askAt(
        bi('How many cylinders show the storeys?', 'मंजिलें दिखाने के लिए कितने बेलन लगे?'),
        same(QUTUB.storeys),
        [same(QUTUB.storeys - 1), same(QUTUB.stairs)],
        1,
        bi(`One cylinder for each storey: ${QUTUB.storeys}.`, `हर मंजिल का एक बेलन: ${QUTUB.storeys}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The net of a box (p. 3).

/** The net of a box, in units: the four faces round the box in a strip and the two ends on the sides. */
export const BOX = { l: 3, b: 2, h: 1.5 } as const;
export function boxNet(u: number, x: number, y: number): Array<[Pt, Pt]> {
  const { l, b, h } = BOX;
  const col = (n: number) => x + n * u;
  const rows = [h, b, h, b].reduce<number[]>((acc, v) => [...acc, (acc.at(-1) ?? 0) + v], [0]);
  const strip: Array<[Pt, Pt]> = rows.slice(0, 4).map((r, i) => [
    [col(b), y + r * u],
    [col(b + l), y + (rows[i + 1] ?? 0) * u],
  ]);
  const ends: Array<[Pt, Pt]> = [
    [
      [col(0), y + h * u],
      [col(b), y + (h + b) * u],
    ],
    [
      [col(b + l), y + h * u],
      [col(2 * b + l), y + (h + b) * u],
    ],
  ];
  return [...strip, ...ends];
}

const net: Lesson = {
  id: 'c4-maths-ch1-net',
  section: 'models',
  title: bi('The net of a box', 'बक्से का नेट'),
  steps: [
    step(
      'open',
      bi('Diksha opens a box and lays it flat. This flat shape is called the net of the box.', 'दीक्षा एक बक्सा खोलकर समतल कर देती है। इस समतल आकृति को बक्से का नेट कहते हैं।'),
      d => {
        cuboid(d, 20, 130, 60, 45, 34, { at: 0.2 });
        arrow(d, [104, 110], [140, 110], { at: 0.9, stroke: 2.5 });
        boxNet(22, 150, 32).forEach(([a, b], i) => d.rect(a, b, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.4, dash: false, at: 1.2 + i * 0.2 }));
        d.text([60, 170], bi('box', 'बक्सा'), { size: 15, at: 0.5 });
        d.text([230, 222], bi('net', 'नेट'), { size: 15, role: 'primary', at: 2.6 });
      },
      ['box', 'net'],
    ),
    step(
      'faces',
      bi('Count the faces of the net: 6. Fold it on the lines and you get the box back.', 'नेट के फलक गिनो: 6। इसे रेखाओं पर मोड़ो तो बक्सा फिर से बन जाता है।'),
      d => {
        const faces = boxNet(26, 70, 20);
        faces.forEach(([a, b], i) => {
          d.rect(a, b, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.4, at: 0.1 });
          d.text([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6], String(i + 1), { size: 17, role: 'accent', at: 0.6 + i * 0.4 });
        });
        equation(d, bi(`${faces.length} faces`, `${faces.length} फलक`), 3.2);
      },
      ['net', 'face', 'box'],
      askAt(
        bi('How many faces does the net of a box have?', 'बक्से के नेट में कितने फलक हैं?'),
        same(boxNet(1, 0, 0).length),
        [same(4), same(8)],
        2,
        bi('A box has 6 faces, so its net has 6 too.', 'बक्से के 6 फलक होते हैं, तो नेट में भी 6।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Prisms and pyramids (p. 3).

const PRISMS: Array<{ name: SolidName; n: number }> = [
  { name: 'triPrism', n: 3 },
  { name: 'sqPrism', n: 4 },
  { name: 'hexPrism', n: 6 },
];
const PYRAMIDS: Array<{ name: SolidName; n: number }> = [
  { name: 'triPyramid', n: 3 },
  { name: 'sqPyramid', n: 4 },
  { name: 'pentPyramid', n: 5 },
];
const shortName = (name: SolidName): Bi => {
  const [en] = SOLID[name].en.split(' ');
  const [hi] = SOLID[name].hi.split(' ');
  return bi(en ?? '', hi ?? '');
};

const prisms: Lesson = {
  id: 'c4-maths-ch1-prisms',
  section: 'solids',
  title: bi('Prisms', 'प्रिज्म'),
  steps: [
    step(
      'three',
      bi('These are prisms. Each one has 2 same faces at its two ends: triangles, squares or hexagons.', 'ये प्रिज्म हैं। हर प्रिज्म के दोनों सिरों पर 2 एक जैसे फलक हैं: त्रिभुज, वर्ग या षट्भुज।'),
      d => {
        PRISMS.forEach((p, i) => {
          const x = 60 + i * 100;
          drawSolid(d, p.name, x, 150, 32, 0.2 + i * 0.6);
          d.text([x, 186], shortName(p.name), { size: 14, at: 0.5 + i * 0.6 });
          d.text([x, 204], bi('prism', 'प्रिज्म'), { size: 14, at: 0.5 + i * 0.6 });
        });
      },
      ['prism', 'triangle', 'square', 'hexagon'],
    ),
    step(
      'sides',
      bi('The other faces of a prism are rectangles. Count them: 3, 4 and 6. As many as the sides of the end face.', 'प्रिज्म के बाकी फलक आयत हैं। गिनो: 3, 4 और 6। जितनी सिरे वाले फलक की भुजाएँ, उतने आयत।'),
      d => {
        PRISMS.forEach((p, i) => {
          const x = 60 + i * 100;
          drawSolid(d, p.name, x, 150, 32, 0.1);
          d.text([x, 192], bi(`${p.n} rectangles`, `${p.n} आयत`), { size: 15, role: 'primary', at: 0.8 + i * 0.6 });
        });
      },
      ['rectangle', 'face', 'prism'],
    ),
    step(
      'cube',
      bi('A cube is a prism too. Its two end faces are squares, and its 4 other faces are squares as well.', 'घन भी एक प्रिज्म है। उसके दोनों सिरों के फलक वर्ग हैं, और बाकी 4 फलक भी वर्ग हैं।'),
      d => {
        const b = cube(d, 110, 180, 90, { at: 0.2 });
        d.poly(b.top, { role: 'accent', stroke: 3.5, fill: 'glow', fillOpacity: 0.4, at: 0.8 });
        d.text([68, 74], bi('end face', 'सिरे का फलक'), { size: 14, role: 'accent', at: 1 });
        d.text([155, 200], bi(`${COUNTS.cube.faces} square faces`, `${COUNTS.cube.faces} वर्गाकार फलक`), { size: 15, at: 1.4 });
      },
      ['cube', 'prism', 'square'],
      askAt(
        bi('How many rectangle faces does a hexagonal prism have?', 'षट्भुजाकार प्रिज्म में कितने आयताकार फलक हैं?'),
        same(6),
        [same(COUNTS.hexPrism.faces), same(2)],
        0,
        bi('A hexagon has 6 sides, so there are 6 rectangles round it.', 'षट्भुज की 6 भुजाएँ हैं, तो उसके चारों ओर 6 आयत।'),
      ),
    ),
  ],
};

const pyramids: Lesson = {
  id: 'c4-maths-ch1-pyramids',
  section: 'solids',
  title: bi('Pyramids', 'पिरामिड'),
  steps: [
    step(
      'three',
      bi('These are pyramids. The bottom face is a triangle, a square or a pentagon.', 'ये पिरामिड हैं। नीचे का फलक त्रिभुज, वर्ग या पंचभुज है।'),
      d => {
        PYRAMIDS.forEach((p, i) => {
          const x = 60 + i * 100;
          drawSolid(d, p.name, x, 160, 34, 0.2 + i * 0.6);
          d.text([x, 196], shortName(p.name), { size: 14, at: 0.5 + i * 0.6 });
          d.text([x, 214], bi('pyramid', 'पिरामिड'), { size: 14, at: 0.5 + i * 0.6 });
        });
      },
      ['pyramid', 'triangle', 'square', 'pentagon'],
    ),
    step(
      'point',
      bi('All the triangle faces of a pyramid meet at one point on top. Count them: 3, 4 and 5.', 'पिरामिड के सभी त्रिभुजाकार फलक ऊपर एक बिंदु पर मिलते हैं। गिनो: 3, 4 और 5।'),
      d => {
        PYRAMIDS.forEach((p, i) => {
          const x = 60 + i * 100;
          drawSolid(d, p.name, x, 160, 34, 0.1);
          d.circle([x, 160 - 34 * 1.7], 7, { role: 'accent', stroke: 3, at: 0.8 + i * 0.4 });
          d.text([x, 200], bi(`${p.n} triangles`, `${p.n} त्रिभुज`), { size: 15, role: 'primary', at: 1 + i * 0.4 });
        });
        d.text([160, 30], bi('they meet at a point', 'वे एक बिंदु पर मिलते हैं'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['pyramid', 'triangle', 'point'],
    ),
    step(
      'differ',
      bi('A prism has 2 end faces. A pyramid has 1 bottom face and a point on top.', 'प्रिज्म के 2 सिरे वाले फलक होते हैं। पिरामिड का 1 नीचे वाला फलक और ऊपर एक बिंदु होता है।'),
      d => {
        drawSolid(d, 'sqPrism', 90, 160, 40, 0.2);
        drawSolid(d, 'sqPyramid', 230, 160, 40, 0.8);
        d.text([90, 200], SOLID.sqPrism, { size: 14, at: 0.5 });
        d.text([230, 200], SOLID.sqPyramid, { size: 14, at: 1.1 });
      },
      ['prism', 'pyramid'],
      askAt(
        bi('How many triangle faces does a square pyramid have?', 'वर्गाकार पिरामिड में कितने त्रिभुजाकार फलक हैं?'),
        same(4),
        [same(COUNTS.sqPyramid.faces), same(3)],
        1,
        bi('A square has 4 sides, so 4 triangles meet at the top.', 'वर्ग की 4 भुजाएँ हैं, तो 4 त्रिभुज ऊपर मिलते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Faces, corners and edges (p. 4).

const fve: Lesson = {
  id: 'c4-maths-ch1-fve',
  section: 'solids',
  title: bi('Faces, corners and edges', 'फलक, कोने और किनारे'),
  steps: [
    step(
      'parts',
      bi('A face is a flat side. An edge is where two faces meet. A corner is where edges meet.', 'फलक एक सपाट भाग है। किनारा वहाँ है जहाँ दो फलक मिलते हैं। कोना वहाँ है जहाँ किनारे मिलते हैं।'),
      d => {
        const b = cube(d, 60, 180, 100, { at: 0.2 });
        const parts = boxParts(b);
        d.poly(b.front, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 0.8 });
        d.text([110, 136], bi('face (F)', 'फलक (F)'), { size: 15, role: 'primary', at: 1 });
        const [ea, eb] = parts.edges[6] ?? [b.top[1], b.top[2]];
        d.line(ea, eb, { role: 'accent', stroke: 6, at: 1.6 });
        d.text([260, 110], bi('edge (E)', 'किनारा (E)'), { size: 15, role: 'accent', at: 1.8 });
        d.circle(b.top[0], 7, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2.4 });
        d.text([b.top[0][0] - 6, b.top[0][1] - 14], bi('corner (V)', 'कोना (V)'), { size: 15, role: 'accent', at: 2.6 });
      },
      ['face', 'edge', 'corner'],
    ),
    step(
      'table',
      bi('Count the faces, corners and edges of each shape. The table shows them.', 'हर आकृति के फलक, कोने और किनारे गिनो। सारणी में ये दिए हैं।'),
      d => {
        const x0 = 14;
        const cols = [x0, x0 + 160, x0 + 208, x0 + 256, x0 + 300];
        const rowH = 30;
        const y0 = 22;
        const head = [bi('shape', 'आकृति'), same('F'), same('V'), same('E')];
        head.forEach((h, i) => d.text([((cols[i] ?? 0) + (cols[i + 1] ?? 0)) / 2, y0 + 20], h, { size: 14, role: 'primary', at: 0.1 }));
        FVE_TABLE.forEach((s, r) => {
          const y = y0 + (r + 1) * rowH;
          const c = COUNTS[s];
          d.line([x0, y], [cols[4] ?? 0, y], { role: 'grid', stroke: 1.5, at: 0.1 });
          d.text([x0 + 4, y + 20], SOLID[s], { size: 13, anchor: 'start', at: 0.4 + r * 0.5 });
          [c.faces, c.corners, c.edges].forEach((v, k) => d.text([((cols[k + 1] ?? 0) + (cols[k + 2] ?? 0)) / 2, y + 20], String(v), { size: 15, at: 0.6 + r * 0.5 }));
        });
        cols.slice(1, 4).forEach(x => d.line([x, y0], [x, y0 + 6 * rowH], { role: 'grid', stroke: 1.5, at: 0.1 }));
      },
      ['face', 'corner', 'edge'],
    ),
    step(
      'rule',
      bi('Now work out F + V − E for each shape. The answer is always 2!', 'अब हर आकृति के लिए F + V − E निकालो। उत्तर हमेशा 2 आता है!'),
      d => {
        FVE_TABLE.forEach((s, r) => {
          const c = COUNTS[s];
          const y = 40 + r * 34;
          d.text([18, y], SOLID[s], { size: 13, anchor: 'start', at: 0.2 + r * 0.6 });
          d.text([300, y], `${c.faces} + ${c.corners} − ${c.edges} = ${fvRule(s)}`, { size: 15, anchor: 'end', role: 'primary', at: 0.4 + r * 0.6 });
        });
        equation(d, 'F + V − E = 2', 3.4);
      },
      ['face', 'corner', 'edge'],
      askAt(
        bi(`A square pyramid has ${COUNTS.sqPyramid.faces} faces and ${COUNTS.sqPyramid.corners} corners. How many edges?`, `वर्गाकार पिरामिड के ${COUNTS.sqPyramid.faces} फलक और ${COUNTS.sqPyramid.corners} कोने हैं। किनारे कितने?`),
        same(COUNTS.sqPyramid.edges),
        [same(COUNTS.sqPyramid.faces + COUNTS.sqPyramid.corners), same(COUNTS.sqPyramid.faces)],
        2,
        bi(`${COUNTS.sqPyramid.faces} + ${COUNTS.sqPyramid.corners} − ${COUNTS.sqPyramid.edges} = 2.`, `${COUNTS.sqPyramid.faces} + ${COUNTS.sqPyramid.corners} − ${COUNTS.sqPyramid.edges} = 2।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sorting solids (pp. 4, 6-7).

/** The book's flat-face columns (p. 4) with one solid drawn for each. */
export const BY_FLAT_FACES: ReadonlyArray<{ flat: number; solid: SolidName }> = [
  { flat: 1, solid: 'cone' },
  { flat: 2, solid: 'cylinder' },
  { flat: 4, solid: 'triPyramid' },
  { flat: 5, solid: 'sqPyramid' },
  { flat: 6, solid: 'cube' },
  { flat: 8, solid: 'hexPrism' },
];

/** Which faces a solid has: rectangles (squares count), triangles, both. */
export function faceKinds(s: SolidName): { rect: boolean; tri: boolean } {
  const rect = ['cube', 'cuboid', 'sqPrism', 'hexPrism', 'triPrism', 'sqPyramid'].includes(s);
  const tri = ['triPrism', 'triPyramid', 'sqPyramid', 'pentPyramid'].includes(s);
  return { rect, tri };
}

const sortSolids: Lesson = {
  id: 'c4-maths-ch1-sort-solids',
  section: 'solids',
  title: bi('Sorting solids', 'ठोस आकृतियों को छाँटना'),
  steps: [
    step(
      'flat-faces',
      bi('Sort the solids by their flat faces. A cone has 1. A cylinder has 2. A hexagonal prism has 8.', 'ठोस आकृतियों को सपाट फलकों से छाँटो। शंकु का 1, बेलन के 2, षट्भुजाकार प्रिज्म के 8।'),
      d => {
        BY_FLAT_FACES.forEach((c, i) => {
          const x = 30 + i * 52;
          box(d, x - 20, 22, 40, 30, String(c.flat), { at: 0.2 + i * 0.4, size: 18 });
          drawSolid(d, c.solid, x, 150, 18, 0.4 + i * 0.4);
        });
        d.text([160, 74], bi('flat faces', 'सपाट फलक'), { size: 14, role: 'primary', at: 0.3 });
        d.text([160, 196], bi('cone, cylinder, pyramids, cube, prism', 'शंकु, बेलन, पिरामिड, घन, प्रिज्म'), { size: 13, at: 2.8 });
      },
      ['face', 'cone', 'cylinder'],
    ),
    step(
      'venn',
      bi('Some solids have rectangle faces, some have triangle faces. A triangular prism has both, so it goes in the middle.', 'कुछ ठोसों के फलक आयताकार हैं, कुछ के त्रिभुजाकार। त्रिभुजाकार प्रिज्म में दोनों हैं, इसलिए वह बीच में।'),
      d => {
        d.circle([115, 125], 85, { role: 'primary', stroke: 2.5, at: 0.1 });
        d.circle([205, 125], 85, { role: 'accent', stroke: 2.5, dash: true, at: 0.3 });
        d.text([82, 30], bi('rectangles', 'आयताकार'), { size: 14, role: 'primary', at: 0.2 });
        d.text([240, 30], bi('triangles', 'त्रिभुजाकार'), { size: 14, role: 'accent', at: 0.4 });
        drawSolid(d, 'cube', 72, 125, 18, 0.8);
        drawSolid(d, 'cuboid', 85, 178, 14, 1.0);
        drawSolid(d, 'triPrism', 160, 112, 16, 1.6);
        drawSolid(d, 'sqPyramid', 160, 174, 15, 2.0);
        drawSolid(d, 'triPyramid', 245, 160, 20, 2.4);
        d.text([160, 226], bi('middle: both', 'बीच में: दोनों'), { size: 14, at: 2.8 });
      },
      ['rectangle', 'triangle', 'prism'],
    ),
    step(
      'curved',
      bi('A sphere, a cylinder and a cone have a curved face. A cube and a pyramid have only flat faces.', 'गोला, बेलन और शंकु का एक वक्रीय फलक है। घन और पिरामिड के केवल सपाट फलक हैं।'),
      d => {
        d.line([160, 30], [160, 200], { role: 'grid', stroke: 2, dash: true, at: 0.1 });
        d.text([80, 34], bi('curved face', 'वक्रीय फलक'), { size: 14, role: 'primary', at: 0.2 });
        d.text([240, 34], bi('only flat faces', 'केवल सपाट फलक'), { size: 14, role: 'primary', at: 0.2 });
        drawSolid(d, 'sphere', 45, 120, 22, 0.5);
        drawSolid(d, 'cylinder', 112, 120, 20, 0.8);
        drawSolid(d, 'cone', 80, 196, 22, 1.1);
        drawSolid(d, 'cube', 200, 120, 22, 1.6);
        drawSolid(d, 'sqPyramid', 270, 120, 24, 1.9);
        drawSolid(d, 'triPrism', 240, 196, 22, 2.2);
      },
      ['sphere', 'cylinder', 'cone', 'cube'],
      askAt(
        bi('Which solid has both rectangle and triangle faces?', 'किस ठोस में आयताकार और त्रिभुजाकार दोनों फलक हैं?'),
        SOLID.triPrism,
        [SOLID.cube, SOLID.triPyramid],
        2,
        bi('Its ends are triangles and its sides are rectangles.', 'इसके सिरे त्रिभुज हैं और बाकी फलक आयत।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A die (p. 5).

export const opposite = (n: number): number => 7 - n;
/** A die's net as a cross: 1 in the middle, 2 above, 5 below, 3 left, 4 right and 6 below 5 (so it folds onto 1). */
export const DIE_NET: ReadonlyArray<{ n: number; col: number; row: number }> = [
  { n: 2, col: 1, row: 0 },
  { n: 3, col: 0, row: 1 },
  { n: 1, col: 1, row: 1 },
  { n: 4, col: 2, row: 1 },
  { n: 5, col: 1, row: 2 },
  { n: 6, col: 1, row: 3 },
];
/** Faces that share an edge with face `n` in the folded die: every face except n and its opposite. */
export const touching = (n: number): number[] => [1, 2, 3, 4, 5, 6].filter(f => f !== n && f !== opposite(n));

const die: Lesson = {
  id: 'c4-maths-ch1-die',
  section: 'solids',
  title: bi('Faces of a die', 'पासे के फलक'),
  steps: [
    step(
      'opposite',
      bi('On a die, 6 is opposite 1. 5 is opposite 2, and 4 is opposite 3. Each pair adds up to 7.', 'पासे पर 1 के विपरीत 6 है। 2 के विपरीत 5 और 3 के विपरीत 4। हर जोड़ी का जोड़ 7 है।'),
      d => {
        [1, 2, 3].forEach((n, i) => {
          const y = 26 + i * 62;
          dieFace(d, 50, y, 48, n, { at: 0.2 + i * 0.8 });
          d.text([124, y + 32], '+', { size: 22, at: 0.4 + i * 0.8 });
          dieFace(d, 150, y, 48, opposite(n), { at: 0.5 + i * 0.8 });
          d.text([250, y + 32], `= ${n + opposite(n)}`, { size: 20, role: 'primary', at: 0.7 + i * 0.8 });
        });
      },
      ['dice', 'face'],
    ),
    step(
      'touch',
      bi(`Look at the net of a die. Faces ${touching(1).join(', ')} share an edge with face 1. Face 6 does not.`, `पासे का नेट देखो। फलक ${touching(1).join(', ')} का फलक 1 से किनारा लगता है। फलक 6 का नहीं।`),
      d => {
        const s = 46;
        const x0 = 90;
        const y0 = 8;
        DIE_NET.forEach(f => {
          dieFace(d, x0 + f.col * s, y0 + f.row * s, s, f.n, { at: 0.2 + f.n * 0.2, hot: touching(1).includes(f.n) });
        });
        d.text([250, 130], bi('touches 1', '1 से लगते हैं'), { size: 14, role: 'accent', at: 2 });
        d.text([248, 175], bi('opposite 1', '1 के विपरीत'), { size: 14, at: 2.2 });
      },
      ['dice', 'edge', 'net'],
      askAt(
        bi('Which face is opposite face 3?', 'फलक 3 के विपरीत कौन-सा फलक है?'),
        same(opposite(3)),
        [same(6), same(2)],
        1,
        bi('Opposite faces add up to 7: 3 + 4 = 7.', 'विपरीत फलकों का जोड़ 7 होता है: 3 + 4 = 7।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Who am I? (p. 8)

export const RIDDLES: ReadonlyArray<{ solid: SolidName; text: Bi }> = [
  {
    solid: 'sqPyramid',
    text: bi(
      `Faces: ${COUNTS.sqPyramid.faces}. Corners: ${COUNTS.sqPyramid.corners}. Edges: ${COUNTS.sqPyramid.edges}. One face is a square and 4 are triangles.`,
      `फलक: ${COUNTS.sqPyramid.faces}। कोने: ${COUNTS.sqPyramid.corners}। किनारे: ${COUNTS.sqPyramid.edges}। एक फलक वर्ग है और 4 त्रिभुज।`,
    ),
  },
  {
    solid: 'cylinder',
    text: bi(
      `Flat faces: ${COUNTS.cylinder.flat}. Curved faces: ${COUNTS.cylinder.curved}. Edges: ${COUNTS.cylinder.edges}. Corners: none.`,
      `सपाट फलक: ${COUNTS.cylinder.flat}। वक्रीय फलक: ${COUNTS.cylinder.curved}। किनारे: ${COUNTS.cylinder.edges}। कोने: कोई नहीं।`,
    ),
  },
  {
    solid: 'triPrism',
    text: bi(
      `Faces: ${COUNTS.triPrism.faces}. Corners: ${COUNTS.triPrism.corners}. Edges: ${COUNTS.triPrism.edges}. Two of the faces are triangles.`,
      `फलक: ${COUNTS.triPrism.faces}। कोने: ${COUNTS.triPrism.corners}। किनारे: ${COUNTS.triPrism.edges}। दो फलक त्रिभुज हैं।`,
    ),
  },
];

const riddles: Lesson = {
  id: 'c4-maths-ch1-riddles',
  section: 'solids',
  title: bi('Who am I?', 'मैं कौन हूँ?'),
  steps: RIDDLES.map((r, i) =>
    step(
      `riddle-${i + 1}`,
      bi(`${r.text.en} It is a ${SOLID[r.solid].en}.`, `${r.text.hi} यह ${SOLID[r.solid].hi} है।`),
      d => {
        drawSolid(d, r.solid, 160, 170, 52, 0.3);
        d.text([160, 214], SOLID[r.solid], { size: 18, role: 'primary', at: 1.4 });
      },
      r.solid === 'cylinder' ? ['cylinder', 'face', 'edge'] : r.solid === 'sqPyramid' ? ['pyramid', 'face', 'corner', 'edge'] : ['prism', 'face', 'corner', 'edge'],
      i === RIDDLES.length - 1
        ? askAt(
            bi(
              `Flat faces: ${COUNTS.cone.flat}. Curved faces: ${COUNTS.cone.curved}. Edges: ${COUNTS.cone.edges}. Which solid is it?`,
              `सपाट फलक: ${COUNTS.cone.flat}। वक्रीय फलक: ${COUNTS.cone.curved}। किनारे: ${COUNTS.cone.edges}। यह कौन-सा ठोस है?`,
            ),
            SOLID.cone,
            [SOLID.cylinder, SOLID.sphere],
            0,
            bi('A cone has a flat round bottom, a curved face and one edge.', 'शंकु का नीचे एक सपाट गोल फलक, एक वक्रीय फलक और एक किनारा है।'),
          )
        : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// A cube tower (p. 7). Our own tower: layers of 3 × 3, 2 × 2 and 1 × 1 cubes.

export const TOWER = [3, 2, 1] as const;
export const towerLayers = TOWER.map(n => n * n);
export const towerTotal = towerLayers.reduce((a, b) => a + b, 0);

function drawTower(d: Draw, x0: number, y0: number, s: number, at: number, every: number): void {
  let t = at;
  TOWER.forEach((n, z) => {
    const off = (TOWER[0] - n) / 2;
    for (let k = n - 1; k >= 0; k--) {
      for (let i = 0; i < n; i++) {
        const depth = off + k;
        const x = x0 + (off + i) * s + depth * s * 0.5;
        const y = y0 - z * s - depth * s * 0.4;
        cube(d, x, y, s, { at: t, dur: 0.2, stroke: 1.8, fill: z === 1 ? 'primary' : z === 2 ? 'accent' : 'tint' });
        t += every;
      }
    }
  });
}

const tower: Lesson = {
  id: 'c4-maths-ch1-cube-tower',
  section: 'solids',
  title: bi('A cube tower', 'घन मीनार'),
  steps: [
    step(
      'layers',
      bi(`Build a tower with cubes. The bottom layer has ${towerLayers[0]} cubes, the next ${towerLayers[1]}, the top ${towerLayers[2]}.`, `घनों से एक मीनार बनाओ। नीचे की परत में ${towerLayers[0]} घन, उसके ऊपर ${towerLayers[1]}, सबसे ऊपर ${towerLayers[2]}।`),
      d => {
        drawTower(d, 70, 196, 40, 0.2, 0.15);
        d.text([60, 40], bi(`top: ${towerLayers[2]}`, `ऊपर: ${towerLayers[2]}`), { size: 14, role: 'accent', at: 2.4, anchor: 'start' });
        d.text([30, 120], bi(`middle: ${towerLayers[1]}`, `बीच: ${towerLayers[1]}`), { size: 14, role: 'primary', at: 2.4, anchor: 'start' });
        d.text([300, 214], bi(`bottom: ${towerLayers[0]}`, `नीचे: ${towerLayers[0]}`), { size: 14, at: 2.4, anchor: 'end' });
      },
      ['cube', 'tower'],
    ),
    step(
      'count',
      bi(`Add the layers: ${towerLayers.join(' + ')} = ${towerTotal}. Some cubes are hidden inside, but we still count them.`, `परतें जोड़ो: ${towerLayers.join(' + ')} = ${towerTotal}। कुछ घन अंदर छिपे हैं, फिर भी उन्हें गिनते हैं।`),
      d => {
        drawTower(d, 70, 186, 34, 0.1, 0.02);
        equation(d, `${towerLayers.join(' + ')} = ${towerTotal}`, 1);
      },
      ['cube', 'count maths'],
      askAt(
        bi('How many cubes are in the tower?', 'मीनार में कितने घन हैं?'),
        same(towerTotal),
        [same(TOWER.reduce((a, b) => a + b, 0)), same(towerLayers[0] ?? 0)],
        2,
        bi(`${towerLayers.join(' + ')} = ${towerTotal}. Count the hidden cubes too.`, `${towerLayers.join(' + ')} = ${towerTotal}। छिपे घन भी गिनो।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// When lines meet (p. 10). Our own boat drawing: a triangle sail and a 4-sided boat.

export const SAIL: Pt[] = [
  [160, 30],
  [160, 130],
  [240, 130],
];
export const HULL: Pt[] = [
  [70, 140],
  [270, 140],
  [235, 188],
  [105, 188],
];
export const boatAngles = SAIL.length + HULL.length;

const angles: Lesson = {
  id: 'c4-maths-ch1-angles',
  section: 'angles',
  title: bi('When lines meet', 'जब रेखाएँ मिलती हैं'),
  steps: [
    step(
      'meet',
      bi('Isha joins two straws at one end. Two lines that meet at a point make an angle.', 'ईशा दो स्ट्रॉ को एक सिरे पर जोड़ती है। एक बिंदु पर मिलने वाली दो रेखाएँ एक कोण बनाती हैं।'),
      d => {
        const v: Pt = [90, 170];
        d.line(v, polar(v, 0, 190), { role: 'ink', stroke: 6, at: 0.2 });
        d.line(v, polar(v, 50, 170), { role: 'ink', stroke: 6, at: 0.6 });
        d.circle(v, 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1 });
        d.path(arc(v, 40, 0, -50, 12), { role: 'accent', stroke: 3.5, at: 1.3 });
        d.text([178, 150], bi('angle', 'कोण'), { size: 16, role: 'accent', at: 1.6 });
        d.text([v[0], v[1] + 26], bi('point', 'बिंदु'), { size: 14, at: 1.1 });
      },
      ['angle', 'point', 'line'],
    ),
    step(
      'boat',
      bi(`Count the angles in this boat. The sail has ${SAIL.length} and the boat has ${HULL.length}. That is ${boatAngles} angles.`, `इस नाव के कोण गिनो। पाल में ${SAIL.length} और नाव में ${HULL.length}। कुल ${boatAngles} कोण।`),
      d => {
        d.poly(SAIL, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 0.1 });
        d.poly(HULL, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.1 });
        let k = 0;
        [SAIL, HULL].forEach(shape =>
          shape.forEach((_, i) => {
            k += 1;
            markCorner(d, shape, i, 0.6 + k * 0.35, 13);
          }),
        );
        equation(d, `${SAIL.length} + ${HULL.length} = ${boatAngles}`, 3.4);
      },
      ['angle', 'boat'],
      askAt(
        bi('How many angles does the boat drawing have?', 'नाव के चित्र में कितने कोण हैं?'),
        same(boatAngles),
        [same(HULL.length), same(SAIL.length)],
        0,
        bi(`${SAIL.length} in the sail and ${HULL.length} in the boat: ${boatAngles}.`, `पाल में ${SAIL.length} और नाव में ${HULL.length}: ${boatAngles}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Right angles (p. 11): fold a paper twice.

/** Keeps the part of polygon `poly` on the left of the line a -> b (Sutherland-Hodgman, one edge). */
export function clipLeft(poly: readonly Pt[], a: Pt, b: Pt): Pt[] {
  const side = (p: Pt) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const out: Pt[] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length] as Pt;
    const sp = side(p);
    const sq = side(q);
    if (sp <= 0) out.push(p);
    if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) {
      const t = sp / (sp - sq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return out;
}

/** The three angles of the "which is a right angle?" picture, in degrees. */
export const RIGHT_QUIZ = [60, 90, 130] as const;

const PAPER: Pt[] = [
  [70, 70],
  [150, 40],
  [250, 60],
  [270, 140],
  [210, 200],
  [100, 190],
  [55, 140],
];
const FOLD_Y = 120;
const FOLD_X = 160;

const rightAngle: Lesson = {
  id: 'c4-maths-ch1-right-angle',
  section: 'angles',
  title: bi('Right angles', 'समकोण'),
  steps: [
    step(
      'fold',
      bi('Fold a paper once. Then fold it again so the first fold lies on itself. The new corner is a right angle.', 'एक कागज को एक बार मोड़ो। फिर मोड़ की रेखा को उसी पर रखकर दोबारा मोड़ो। नया कोना समकोण है।'),
      d => {
        const top = clipLeft(PAPER, [300, FOLD_Y], [0, FOLD_Y]);
        const bottom = clipLeft(PAPER, [0, FOLD_Y], [300, FOLD_Y]);
        const flip1 = { a: [0, FOLD_Y] as Pt, b: [300, FOLD_Y] as Pt };
        d.poly(bottom, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.1, hideAt: 3 });
        d.poly(top, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.1, hideAt: 3, move: { at: 1, dur: 1.2, flip: flip1 } });
        // after the first fold: the lower half, two layers; fold its left part over to the right
        const right = clipLeft(bottom, [FOLD_X, 300], [FOLD_X, 0]);
        const left = clipLeft(bottom, [FOLD_X, 0], [FOLD_X, 300]);
        d.poly(right, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 3 });
        d.poly(left, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 3, move: { at: 3.4, dur: 1.2, flip: { a: [FOLD_X, 0], b: [FOLD_X, 300] } } });
        rightAngleMark(d, [FOLD_X, FOLD_Y], 90, 180, 18, { at: 5 });
        d.circle([FOLD_X, FOLD_Y], 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 5 });
        d.text([FOLD_X + 55, FOLD_Y + 30], bi('right angle', 'समकोण'), { size: 15, role: 'accent', at: 5.2 });
      },
      ['right angle', 'paper', 'crease'],
    ),
    step(
      'check',
      bi('Use the folded corner to check. The corner of a book and the corner of a window are right angles.', 'मोड़े हुए कोने से जाँचो। किताब का कोना और खिड़की का कोना समकोण हैं।'),
      d => {
        d.rect([30, 50], [140, 190], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 0.2 });
        d.line([42, 50], [42, 190], { role: 'ink', stroke: 1.5, at: 0.3 });
        d.text([90, 120], bi('book', 'किताब'), { size: 15, at: 0.4 });
        d.rect([180, 50], [290, 190], { role: 'ink', stroke: 2.5, at: 0.6 });
        d.line([235, 50], [235, 190], { role: 'ink', stroke: 2, at: 0.7 });
        d.line([180, 120], [290, 120], { role: 'ink', stroke: 2, at: 0.7 });
        d.text([235, 212], bi('window', 'खिड़की'), { size: 15, at: 0.8 });
        rightAngleMark(d, [140, 190], 180, 90, 16, { at: 1.4 });
        rightAngleMark(d, [180, 50], 0, -90, 16, { at: 1.8 });
        rightAngleMark(d, [235, 120], 0, 90, 14, { at: 2.2 });
      },
      ['right angle', 'book', 'window'],
    ),
    step(
      'find',
      bi('Which angle is a right angle? Check each one with your folded corner.', 'कौन-सा कोण समकोण है? हर कोण को अपने मोड़े हुए कोने से जाँचो।'),
      d => {
        RIGHT_QUIZ.forEach((deg, i) => {
          const v: Pt = [30 + i * 100, 170];
          d.line(v, polar(v, 0, 70), { role: 'ink', stroke: 3, at: 0.2 + i * 0.4 });
          d.line(v, polar(v, deg, 80), { role: 'ink', stroke: 3, at: 0.2 + i * 0.4 });
          d.text([v[0] + 35, 200], ['A', 'B', 'C'][i] ?? '', { size: 18, at: 0.4 + i * 0.4 });
          if (angleKind(deg) === 'right') rightAngleMark(d, v, 0, deg, 16, { at: 2 });
          else d.path(arc(v, 22, 0, -deg, 12), { role: 'grid', stroke: 2, at: 2 });
        });
      },
      ['right angle', 'angle'],
      askAt(
        bi('Which angle is a right angle?', 'कौन-सा कोण समकोण है?'),
        same(['A', 'B', 'C'][RIGHT_QUIZ.findIndex(a => angleKind(a) === 'right')] ?? 'A'),
        ['A', 'B', 'C'].filter((_, i) => angleKind(RIGHT_QUIZ[i] ?? 0) !== 'right').map(same),
        RIGHT_QUIZ.findIndex(a => angleKind(a) === 'right'),
        bi('Its arms make a square corner, like a book.', 'उसकी भुजाएँ किताब जैसा चौकोर कोना बनाती हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Acute and obtuse angles (p. 12).

export const LETTERS: ReadonlyArray<{ letter: string; pts: Pt[] }> = [
  {
    letter: 'V',
    pts: [
      [30, 50],
      [65, 180],
      [100, 50],
    ],
  },
  {
    letter: 'L',
    pts: [
      [140, 50],
      [140, 180],
      [200, 180],
    ],
  },
  {
    letter: 'Y',
    pts: [
      [235, 50],
      [265, 110],
      [265, 180],
    ],
  },
];
/** The angle at the middle point of a letter's stroke. */
export const letterAngle = (pts: readonly Pt[]): number => cornerAngle(pts, 1);

function angleAt(d: Draw, v: Pt, a0: number, a1: number, at: number, role: Role = 'ink', dash = false): void {
  d.line(v, polar(v, a0, 120), { role, stroke: dash ? 2 : 3.5, dash, at });
  d.line(v, polar(v, a1, 120), { role, stroke: dash ? 2 : 3.5, dash, at });
}

const acuteObtuse: Lesson = {
  id: 'c4-maths-ch1-acute-obtuse',
  section: 'angles',
  title: bi('Acute and obtuse angles', 'न्यून कोण और अधिक कोण'),
  steps: [
    step(
      'acute',
      bi('An acute angle is smaller than a right angle. The dashed lines show a right angle.', 'न्यून कोण समकोण से छोटा होता है। टूटी रेखाएँ समकोण दिखाती हैं।'),
      d => {
        const v: Pt = [100, 190];
        angleAt(d, v, 0, 90, 0.2, 'grid', true);
        rightAngleMark(d, v, 0, 90, 14, { at: 0.4, role: 'grid' });
        angleAt(d, v, 0, 45, 0.8);
        d.path(arc(v, 50, 0, -45, 12), { role: 'accent', stroke: 3.5, at: 1.2 });
        d.text([235, 165], ANGLE_NAME.acute, { size: 16, role: 'accent', at: 1.4 });
      },
      ['acute angle', 'right angle'],
    ),
    step(
      'obtuse',
      bi('An obtuse angle is bigger than a right angle. It opens wider than the dashed right angle.', 'अधिक कोण समकोण से बड़ा होता है। यह टूटी रेखाओं वाले समकोण से ज़्यादा खुला है।'),
      d => {
        const v: Pt = [170, 190];
        angleAt(d, v, 0, 90, 0.2, 'grid', true);
        rightAngleMark(d, v, 0, 90, 14, { at: 0.4, role: 'grid' });
        angleAt(d, v, 0, 135, 0.8);
        d.path(arc(v, 40, 0, -135, 14), { role: 'accent', stroke: 3.5, at: 1.2 });
        d.text([90, 60], ANGLE_NAME.obtuse, { size: 16, role: 'accent', at: 1.4 });
      },
      ['obtuse angle', 'right angle'],
    ),
    step(
      'letters',
      bi('Letters have angles too. V has an acute angle and L has a right angle. Y has an obtuse angle between its arm and its stem.', 'अक्षरों में भी कोण हैं। V में न्यून कोण और L में समकोण है। Y की भुजा और डंडी के बीच अधिक कोण है।'),
      d => {
        LETTERS.forEach((l, i) => {
          d.path(l.pts, { role: 'ink', stroke: 6, at: 0.2 + i * 0.5 });
          if (l.letter === 'Y') d.line(l.pts[1] as Pt, [295, 50], { role: 'ink', stroke: 6, at: 0.2 + i * 0.5 });
          markCorner(d, l.pts, 1, 1.8 + i * 0.4, 16);
          const kind = angleKind(letterAngle(l.pts));
          d.text([(l.pts[1] as Pt)[0], 214], bi(kind, kind === 'acute' ? 'न्यून' : kind === 'right' ? 'समकोण' : 'अधिक'), { size: 14, role: 'accent', at: 2 + i * 0.4 });
        });
      },
      ['acute angle', 'obtuse angle', 'letter'],
      askAt(
        bi('What kind of angle does the letter V have?', 'अक्षर V में किस प्रकार का कोण है?'),
        ANGLE_NAME[angleKind(letterAngle(LETTERS[0]?.pts ?? []))],
        [ANGLE_NAME.right, ANGLE_NAME.obtuse],
        0,
        bi('The arms of V are closer than a right angle.', 'V की भुजाएँ समकोण से ज़्यादा पास हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Shapes with straws (pp. 14-16): a triangle keeps its shape, a rectangle leans over.

export const RECT_STRAWS: Pt[] = [
  [70, 70],
  [250, 70],
  [250, 170],
  [70, 170],
];
/** The rectangle after a push: the top slides right, the sides keep their length. */
export function pushed(pts: readonly Pt[], slide: number): Pt[] {
  const [a, b, c, dd] = pts as [Pt, Pt, Pt, Pt];
  const h = c[1] - b[1];
  const dy = h - Math.sqrt(h * h - slide * slide);
  return [
    [a[0] + slide, a[1] + dy],
    [b[0] + slide, b[1] + dy],
    c,
    dd,
  ];
}
export const LEANING = pushed(RECT_STRAWS, 50);

const straws: Lesson = {
  id: 'c4-maths-ch1-straws',
  section: 'straws',
  title: bi('Push a straw shape', 'स्ट्रॉ की आकृति को धकेलो'),
  steps: [
    step(
      'triangle',
      bi('Make a triangle with straws and clay. Push one side gently. The triangle does not change its shape.', 'स्ट्रॉ और मिट्टी से त्रिभुज बनाओ। एक भुजा को धीरे से धकेलो। त्रिभुज की आकृति नहीं बदलती।'),
      d => {
        const tri: Pt[] = [
          [160, 40],
          [250, 180],
          [70, 180],
        ];
        d.poly(tri, { role: 'ink', stroke: 6, at: 0.2 });
        tri.forEach(p => d.circle(p, 7, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.6 }));
        arrow(d, [20, 110], [100, 110], { at: 1.2, stroke: 3, role: 'primary' });
        d.text([60, 96], bi('push', 'धकेलो'), { size: 14, role: 'primary', at: 1.2 });
        d.text([160, 214], bi('same shape', 'आकृति वही'), { size: 16, at: 2.2 });
      },
      ['triangle', 'shape', 'same'],
    ),
    step(
      'rectangle',
      bi('Now push a straw rectangle. It leans over. Its 4 right angles become 2 acute and 2 obtuse angles.', 'अब स्ट्रॉ के आयत को धकेलो। वह झुक जाता है। उसके 4 समकोण 2 न्यून और 2 अधिक कोण बन जाते हैं।'),
      d => {
        d.poly(RECT_STRAWS, { role: 'grid', stroke: 2, dash: true, at: 0.2 });
        RECT_STRAWS.forEach((_, i) => markCorner(d, RECT_STRAWS, i, 0.4, 12));
        d.poly(LEANING, { role: 'ink', stroke: 6, at: 1.4 });
        LEANING.forEach(p => d.circle(p, 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.6 }));
        LEANING.forEach((_, i) => markCorner(d, LEANING, i, 2 + i * 0.3, 16));
        arrow(d, [30, 60], [90, 60], { at: 1.1, stroke: 3, role: 'primary' });
        d.text([160, 210], bi(`${countKind(LEANING, 'acute')} acute, ${countKind(LEANING, 'obtuse')} obtuse`, `${countKind(LEANING, 'acute')} न्यून, ${countKind(LEANING, 'obtuse')} अधिक`), { size: 16, at: 3.4 });
      },
      ['rectangle', 'acute angle', 'obtuse angle'],
      askAt(
        bi('After the push, how many right angles are left?', 'धकेलने के बाद कितने समकोण बचे?'),
        same(countKind(LEANING, 'right')),
        [same(2), same(4)],
        1,
        bi('All 4 corners changed: none is a right angle now.', 'चारों कोने बदल गए: अब कोई समकोण नहीं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Shapes and their angles (pp. 15-16, 22-23).

export const regular = (n: number, cx: number, cy: number, r: number): Pt[] =>
  Array.from({ length: n }, (_, i) => polar([cx, cy], 90 + (360 * i) / n, r));
export const PENTAGON = regular(5, 240, 118, 56);
export const RIGHT_TRAPEZIUM: Pt[] = [
  [20, 60],
  [95, 60],
  [150, 170],
  [20, 170],
];

const shapeAngles: Lesson = {
  id: 'c4-maths-ch1-shape-angles',
  section: 'straws',
  title: bi('Sides and angles', 'भुजाएँ और कोण'),
  steps: [
    step(
      'count',
      bi('A shape has as many angles as sides. A triangle has 3, a 4-sided shape has 4, a pentagon has 5.', 'आकृति में जितनी भुजाएँ, उतने कोण। त्रिभुज में 3, चार भुजाओं वाली आकृति में 4, पंचभुज में 5।'),
      d => {
        const shapes: Pt[][] = [regular(3, 55, 120, 44), regular(4, 145, 120, 44), regular(5, 250, 120, 48)];
        shapes.forEach((s, k) => {
          d.poly(s, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 0.2 + k * 0.4 });
          s.forEach((_, i) => markCorner(d, s, i, 1.2 + k * 0.8 + i * 0.1, 10));
          d.text([k === 0 ? 55 : k === 1 ? 145 : 250, 200], bi(`${s.length} angles`, `${s.length} कोण`), { size: 15, role: 'primary', at: 1.6 + k * 0.8 });
        });
      },
      ['side', 'angle', 'pentagon'],
    ),
    step(
      'rectangles',
      bi('A rectangle and a square have 4 right angles. A square is a special rectangle: all its sides are equal.', 'आयत और वर्ग में 4 समकोण होते हैं। वर्ग एक विशेष आयत है: उसकी सभी भुजाएँ बराबर हैं।'),
      d => {
        const rect: Pt[] = [
          [20, 70],
          [150, 70],
          [150, 160],
          [20, 160],
        ];
        const sq: Pt[] = [
          [190, 60],
          [290, 60],
          [290, 160],
          [190, 160],
        ];
        [rect, sq].forEach((s, k) => {
          d.poly(s, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 0.2 + k * 0.6 });
          s.forEach((_, i) => markCorner(d, s, i, 1.4 + k * 0.6, 14));
        });
        d.text([85, 190], bi('rectangle', 'आयत'), { size: 16, at: 0.5 });
        d.text([240, 190], bi('square', 'वर्ग'), { size: 16, at: 1.1 });
        d.text([160, 220], bi('4 right angles each', 'हर एक में 4 समकोण'), { size: 15, role: 'accent', at: 2.4 });
      },
      ['rectangle', 'square', 'right angle'],
    ),
    step(
      'mixed',
      bi(`This 4-sided shape has ${countKind(RIGHT_TRAPEZIUM, 'right')} right angles, ${countKind(RIGHT_TRAPEZIUM, 'acute')} acute and ${countKind(RIGHT_TRAPEZIUM, 'obtuse')} obtuse angle. A pentagon with equal sides has no right angle.`, `इस चार भुजाओं वाली आकृति में ${countKind(RIGHT_TRAPEZIUM, 'right')} समकोण, ${countKind(RIGHT_TRAPEZIUM, 'acute')} न्यून और ${countKind(RIGHT_TRAPEZIUM, 'obtuse')} अधिक कोण है। बराबर भुजाओं वाले पंचभुज में कोई समकोण नहीं।`),
      d => {
        d.poly(RIGHT_TRAPEZIUM, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 0.2 });
        RIGHT_TRAPEZIUM.forEach((_, i) => markCorner(d, RIGHT_TRAPEZIUM, i, 0.8 + i * 0.4, 16));
        d.poly(PENTAGON, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 2.6 });
        PENTAGON.forEach((_, i) => markCorner(d, PENTAGON, i, 3 + i * 0.2, 12));
        d.text([85, 196], bi(`${countKind(RIGHT_TRAPEZIUM, 'right')} right`, `${countKind(RIGHT_TRAPEZIUM, 'right')} समकोण`), { size: 14, at: 2.4 });
        d.text([85, 216], bi(`${countKind(RIGHT_TRAPEZIUM, 'acute')} acute, ${countKind(RIGHT_TRAPEZIUM, 'obtuse')} obtuse`, `${countKind(RIGHT_TRAPEZIUM, 'acute')} न्यून, ${countKind(RIGHT_TRAPEZIUM, 'obtuse')} अधिक`), { size: 14, at: 2.4 });
        d.text([240, 206], bi(`${countKind(PENTAGON, 'obtuse')} obtuse`, `${countKind(PENTAGON, 'obtuse')} अधिक`), { size: 14, at: 4.2 });
      },
      ['right angle', 'pentagon', 'angle'],
      askAt(
        bi('How many angles does a shape with 5 sides have?', '5 भुजाओं वाली आकृति में कितने कोण हैं?'),
        same(PENTAGON.length),
        [same(4), same(6)],
        2,
        bi('Sides and angles are equal in number: 5 sides, 5 angles.', 'भुजाएँ और कोण बराबर संख्या में होते हैं: 5 भुजाएँ, 5 कोण।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Circles (pp. 16-19).

export const CIRCLE = { c: [160, 112] as Pt, r: 72 } as const;
const pointA = bi('A', 'क');

/** Our own wheels for the "longest radius" question (the book's wheels are a picture without numbers). */
export const WHEELS: ReadonlyArray<{ name: string; r: number }> = [
  { name: 'A', r: 3 },
  { name: 'B', r: 5 },
  { name: 'C', r: 4 },
];
export const biggestWheel = (): string => [...WHEELS].sort((a, b) => b.r - a.r)[0]?.name ?? '';

const circle: Lesson = {
  id: 'c4-maths-ch1-circle',
  section: 'circles',
  title: bi('Centre and radius', 'केंद्र और त्रिज्या'),
  steps: [
    step(
      'points',
      bi('Mark a point A. Mark many points at the same distance from A. Join them and you get a circle.', 'एक बिंदु क अंकित करो। क से समान दूरी पर कई बिंदु अंकित करो। उन्हें जोड़ो तो वृत्त बनता है।'),
      d => {
        const { c, r } = CIRCLE;
        d.circle(c, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.1 });
        d.text([c[0] - 12, c[1] + 18], pointA, { size: 16, at: 0.2 });
        for (let i = 0; i < 12; i++) {
          const p = polar(c, i * 30 + 15, r);
          d.line(polar(c, i * 30 + 15, 18), p, { role: 'grid', stroke: 1.2, dash: true, at: 0.4 + i * 0.15, dur: 0.15 });
          d.circle(p, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.5 + i * 0.15 });
        }
        d.circle(c, r, { role: 'primary', stroke: 3, at: 2.6, dur: 1 });
        d.text([160, 214], bi('circle', 'वृत्त'), { size: 16, role: 'primary', at: 3.4 });
      },
      ['circle', 'point', 'centre'],
    ),
    step(
      'radius',
      bi('A is the centre. The line from the centre to the edge of the circle is a radius.', 'क वृत्त का केंद्र है। केंद्र से वृत्त की परिसीमा तक की रेखा त्रिज्या है।'),
      d => {
        const { c, r } = CIRCLE;
        d.circle(c, r, { role: 'ink', stroke: 2.5, at: 0.1 });
        d.circle(c, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 });
        d.text([c[0] - 6, c[1] + 22], bi('A centre', 'क केंद्र'), { size: 14, at: 0.4 });
        const e = polar(c, 30, r);
        d.line(c, e, { role: 'accent', stroke: 4, at: 0.8 });
        d.text(polar(c, 45, r * 0.55), bi('radius', 'त्रिज्या'), { size: 15, role: 'accent', at: 1.2 });
      },
      ['centre', 'radius'],
      askAt(
        bi('What is the line from the centre to the edge called?', 'केंद्र से परिसीमा तक की रेखा क्या कहलाती है?'),
        bi('radius', 'त्रिज्या'),
        [bi('diameter', 'व्यास'), bi('side', 'भुजा')],
        0,
        bi('A radius goes from the centre to the edge.', 'त्रिज्या केंद्र से परिसीमा तक जाती है।'),
      ),
    ),
  ],
};

export const RADIUS_CM = 3;
export const diameterOf = (r: number): number => 2 * r;

const diameter: Lesson = {
  id: 'c4-maths-ch1-diameter',
  section: 'circles',
  title: bi('Diameter', 'व्यास'),
  steps: [
    step(
      'folds',
      bi('Fold a round paper in half, three different ways. The creases are equal, and all pass through the centre.', 'गोल कागज को तीन अलग तरीकों से आधा मोड़ो। मोड़ की रेखाएँ बराबर हैं, और सब केंद्र से होकर जाती हैं।'),
      d => {
        const { c, r } = CIRCLE;
        d.circle(c, r, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.3, at: 0.1 });
        [0, 60, 120].forEach((a, i) => d.line(polar(c, a, r), polar(c, a + 180, r), { role: 'primary', stroke: 3, dash: true, at: 0.6 + i * 0.8 }));
        d.circle(c, 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 3 });
        d.text([160, 214], bi('creases = diameters', 'मोड़ की रेखाएँ = व्यास'), { size: 15, role: 'primary', at: 3.2 });
      },
      ['diameter', 'crease', 'centre'],
    ),
    step(
      'double',
      bi(`A diameter is two radii put end to end. If the radius is ${RADIUS_CM} cm, the diameter is ${diameterOf(RADIUS_CM)} cm.`, `व्यास दो त्रिज्याओं को जोड़कर बनता है। त्रिज्या ${RADIUS_CM} सेमी हो तो व्यास ${diameterOf(RADIUS_CM)} सेमी।`),
      d => {
        const { c, r } = CIRCLE;
        d.circle(c, r, { role: 'ink', stroke: 2.5, at: 0.1 });
        d.line([c[0] - r, c[1]], c, { role: 'accent', stroke: 4, at: 0.5 });
        d.line(c, [c[0] + r, c[1]], { role: 'primary', stroke: 4, dash: true, at: 1 });
        d.circle(c, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.4 });
        d.text([c[0] - r / 2, c[1] - 10], bi(`${RADIUS_CM} cm`, `${RADIUS_CM} सेमी`), { size: 14, role: 'accent', at: 0.8 });
        d.text([c[0] + r / 2, c[1] - 10], bi(`${RADIUS_CM} cm`, `${RADIUS_CM} सेमी`), { size: 14, role: 'primary', at: 1.3 });
        equation(d, bi(`diameter = 2 × ${RADIUS_CM} = ${diameterOf(RADIUS_CM)} cm`, `व्यास = 2 × ${RADIUS_CM} = ${diameterOf(RADIUS_CM)} सेमी`), 1.8);
      },
      ['diameter', 'radius'],
    ),
    step(
      'wheels',
      bi(`Look at the wheels. Wheel ${biggestWheel()} has the longest radius, so it also has the longest diameter.`, `पहियों को देखो। पहिये ${biggestWheel()} की त्रिज्या सबसे लंबी है, इसलिए उसका व्यास भी सबसे लंबा है।`),
      d => {
        let x = 26;
        WHEELS.forEach((w, i) => {
          const rr = w.r * 10;
          const c: Pt = [x + rr, 120];
          x += 2 * rr + 14;
          d.circle(c, rr, { role: 'ink', stroke: 4, at: 0.2 + i * 0.4 });
          for (let k = 0; k < 8; k++) d.line(c, polar(c, k * 45, rr), { role: 'ink', stroke: 1.5, at: 0.3 + i * 0.4 });
          d.text([c[0], 196], `${w.name}`, { size: 18, at: 0.4 + i * 0.4 });
          d.text([c[0], 216], bi(`radius ${w.r}`, `त्रिज्या ${w.r}`), { size: 13, role: 'accent', at: 0.5 + i * 0.4 });
        });
      },
      ['wheel', 'radius', 'diameter'],
      askAt(
        bi('Which wheel has the longest diameter?', 'किस पहिये का व्यास सबसे लंबा है?'),
        same(biggestWheel()),
        WHEELS.filter(w => w.name !== biggestWheel()).map(w => same(w.name)),
        WHEELS.findIndex(w => w.name === biggestWheel()),
        bi('The longest radius gives the longest diameter: diameter is 2 radii.', 'सबसे लंबी त्रिज्या, सबसे लंबा व्यास: व्यास 2 त्रिज्याओं जितना है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Puzzles (pp. 19-22).

export const TRI_CUT = { leg: 4 } as const;
export const MATCHSTICKS_FOR_2 = 3 + 3 - 1;
/** Straws are edges and clay balls are corners of a solid's frame (p. 22). */
export const MODELS: ReadonlyArray<{ straws: number; balls: number; solid: SolidName }> = (['cube', 'triPrism', 'sqPyramid', 'triPyramid'] as const).map(s => ({
  straws: COUNTS[s].edges,
  balls: COUNTS[s].corners,
  solid: s,
}));

const puzzles: Lesson = {
  id: 'c4-maths-ch1-puzzles',
  section: 'puzzles',
  title: bi('Shape puzzles', 'आकृतियों की पहेलियाँ'),
  steps: [
    step(
      'cut-triangle',
      bi('Draw 2 lines in this triangle. Now it is 1 square and 2 small triangles.', 'इस त्रिभुज में 2 रेखाएँ खींचो। अब इसमें 1 वर्ग और 2 छोटे त्रिभुज हैं।'),
      d => {
        const u = 36;
        const o: Pt = [90, 190];
        const P = (x: number, y: number): Pt => [o[0] + x * u, o[1] - y * u];
        for (let x = 0; x <= TRI_CUT.leg; x++) for (let y = 0; y <= TRI_CUT.leg; y++) d.circle(P(x, y), 2, { role: 'grid', fill: 'grid', fillOpacity: 1, at: 0.1 });
        d.poly([P(0, 0), P(TRI_CUT.leg, 0), P(0, TRI_CUT.leg)], { role: 'ink', stroke: 3, at: 0.3 });
        const m = TRI_CUT.leg / 2;
        d.line(P(m, m), P(m, 0), { role: 'accent', stroke: 3.5, at: 1.2 });
        d.line(P(m, m), P(0, m), { role: 'accent', stroke: 3.5, at: 1.6 });
        d.rect(P(0, m), P(m, 0), { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.3, at: 2.2 });
        d.text(P(m / 2, m / 2), bi('square', 'वर्ग'), { size: 14, at: 2.4 });
      },
      ['triangle', 'square', 'line'],
    ),
    step(
      'cut-square',
      bi('Draw 2 lines from the middle of the top side to the two bottom corners. The square is now 3 triangles.', 'ऊपर की भुजा के बीच से नीचे के दोनों कोनों तक 2 रेखाएँ खींचो। वर्ग अब 3 त्रिभुज है।'),
      d => {
        const sq: Pt[] = [
          [90, 40],
          [230, 40],
          [230, 180],
          [90, 180],
        ];
        d.poly(sq, { role: 'ink', stroke: 3, at: 0.2 });
        const top: Pt = [160, 40];
        d.line(top, [90, 180], { role: 'accent', stroke: 3.5, at: 1 });
        d.line(top, [230, 180], { role: 'accent', stroke: 3.5, at: 1.4 });
        [
          [112, 90],
          [160, 140],
          [208, 90],
        ].forEach(([x, y], i) => d.text([x ?? 0, y ?? 0], String(i + 1), { size: 18, role: 'primary', at: 2 + i * 0.3 }));
      },
      ['square', 'triangle'],
    ),
    step(
      'matchsticks',
      bi(`Make 2 triangles with only ${MATCHSTICKS_FOR_2} matchsticks. The middle stick is a side of both triangles.`, `केवल ${MATCHSTICKS_FOR_2} तीलियों से 2 त्रिभुज बनाओ। बीच वाली तीली दोनों त्रिभुजों की भुजा है।`),
      d => {
        const a: Pt = [100, 170];
        const b: Pt = [200, 170];
        const c: Pt = [150, 84];
        const e: Pt = [250, 84];
        matchstick(d, a, b, { at: 0.2 });
        matchstick(d, a, c, { at: 0.5 });
        matchstick(d, b, c, { at: 0.8, role: 'primary' });
        matchstick(d, c, e, { at: 1.1 });
        matchstick(d, b, e, { at: 1.4 });
        d.text([150, 145], '1', { size: 16, role: 'accent', at: 1.8 });
        d.text([200, 115], '2', { size: 16, role: 'accent', at: 2 });
        equation(d, `3 + 3 − 1 = ${MATCHSTICKS_FOR_2}`, 2.4);
      },
      ['triangle', 'side'],
    ),
    step(
      'model',
      bi(`${MODELS[0]?.straws} straws and ${MODELS[0]?.balls} clay balls make a cube. The straws are its edges and the balls are its corners.`, `${MODELS[0]?.straws} स्ट्रॉ और मिट्टी की ${MODELS[0]?.balls} गोलियों से घन बनता है। स्ट्रॉ किनारे हैं और गोलियाँ कोने।`),
      d => {
        const b = boxCorners(90, 190, 110, 110, 110);
        const parts = boxParts(b);
        [...parts.edges, ...parts.hiddenEdges].forEach(([p, q], i) => d.line(p, q, { role: 'ink', stroke: 4, at: 0.2 + i * 0.12 }));
        [...parts.corners, parts.hiddenCorner].forEach((p, i) => d.circle(p, 7, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.8 + i * 0.12 }));
        d.text([290, 214], bi('12 straws, 8 balls', '12 स्ट्रॉ, 8 गोलियाँ'), { size: 14, anchor: 'end', at: 3 });
      },
      ['cube', 'edge', 'corner', 'model'],
      askAt(
        bi(`${MODELS[1]?.straws} straws and ${MODELS[1]?.balls} clay balls make which solid?`, `${MODELS[1]?.straws} स्ट्रॉ और ${MODELS[1]?.balls} गोलियों से कौन-सा ठोस बनेगा?`),
        SOLID.triPrism,
        [SOLID.sqPyramid, SOLID.cube],
        1,
        bi(`A triangular prism has ${COUNTS.triPrism.edges} edges and ${COUNTS.triPrism.corners} corners.`, `त्रिभुजाकार प्रिज्म के ${COUNTS.triPrism.edges} किनारे और ${COUNTS.triPrism.corners} कोने हैं।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'models', title: bi('Models and nets', 'प्रतिरूप और नेट'), ref: '1' },
  { id: 'solids', title: bi('Solid shapes', 'ठोस आकृतियाँ'), ref: '1' },
  { id: 'angles', title: bi('When lines meet', 'जब रेखाएँ मिलती हैं'), ref: '1' },
  { id: 'straws', title: bi('Shapes with straws', 'स्ट्रॉ से आकृतियाँ'), ref: '1' },
  { id: 'circles', title: bi('Circles', 'वृत्त'), ref: '1' },
  { id: 'puzzles', title: bi('Shape puzzles', 'आकृतियों की पहेलियाँ'), ref: '1' },
];

export const CHAPTER_1: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 1,
  topicId: 'class4.maths.1',
  title: chapterTitle(4, 'maths', 1),
  sections,
  lessons: [models, net, prisms, pyramids, fve, sortSolids, die, riddles, tower, angles, rightAngle, acuteObtuse, straws, shapeAngles, circle, diameter, puzzles],
};

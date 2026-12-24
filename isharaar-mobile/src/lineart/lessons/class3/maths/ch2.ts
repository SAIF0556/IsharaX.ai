/**
 * Picture lessons for Class 3 Maths, chapter 2: Toy Joy (खिलौनों का आनंद). Book: Maths Mela, cemm102.pdf /
 * chmm102.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c3-maths-ch2-`.
 * Test: __tests__/lineart/class3/maths/chapter2.test.ts.
 *
 * Hindi words are the Hindi book's: घन, घनाभ, बेलन, शंकु, गोला; सतह (face), किनारा (edge), कोना (corner);
 * सपाट (flat), घुमावदार (curved); पासा (die), विपरीत (opposite).
 */
import type { Draw } from '@/lineart/draw';
import { arc, ground, thing } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import {
  ROUND_RY,
  arrow,
  askAt,
  bi,
  boxCorners,
  boxParts,
  cone,
  cube,
  cubeOn,
  cuboid,
  cylinder,
  ellipse,
  pipsOn,
  same,
  sphere,
  type BoxCorners,
  type SolidOpts,
} from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The five shapes and their faces.

export const SHAPE = {
  cube: bi('cube', 'घन'),
  cuboid: bi('cuboid', 'घनाभ'),
  cylinder: bi('cylinder', 'बेलन'),
  cone: bi('cone', 'शंकु'),
  sphere: bi('sphere', 'गोला'),
} as const;
export type ShapeName = keyof typeof SHAPE;
export const SHAPE_NAMES = Object.keys(SHAPE) as ShapeName[];
export const Cap = (b: Bi): Bi => ({ en: b.en.charAt(0).toUpperCase() + b.en.slice(1), hi: b.hi });

/** Flat faces, curved faces and edges of each shape (book p. 12). All edges of a round shape are curved. */
export const FACES: Record<ShapeName, { flat: number; curved: number; edges: number }> = {
  cube: { flat: 6, curved: 0, edges: 12 },
  cuboid: { flat: 6, curved: 0, edges: 12 },
  cylinder: { flat: 2, curved: 1, edges: 2 },
  cone: { flat: 1, curved: 1, edges: 1 },
  sphere: { flat: 0, curved: 1, edges: 0 },
};
export type FaceKind = 'flat' | 'curved' | 'both';
export const kindOf = (s: ShapeName): FaceKind => (FACES[s].curved === 0 ? 'flat' : FACES[s].flat === 0 ? 'curved' : 'both');

/** A box standing with the middle of its front-bottom edge at (cx, y). */
const standBox = (d: Draw, cx: number, y: number, w: number, h: number, dep: number, o: SolidOpts = {}): BoxCorners =>
  cuboid(d, cx - w / 2, y, w, h, dep, o);

/** Draws one of the five shapes standing on the line y, centred on cx; `k` scales it. */
export function drawShape(d: Draw, s: ShapeName, cx: number, y: number, k = 1, o: SolidOpts = {}): void {
  switch (s) {
    case 'cube':
      standBox(d, cx - 8 * k, y, 34 * k, 34 * k, 34 * k, o);
      break;
    case 'cuboid':
      standBox(d, cx - 5 * k, y, 42 * k, 24 * k, 20 * k, o);
      break;
    case 'cylinder':
      cylinder(d, cx, y - 6 * k, 20 * k, 46 * k, o);
      break;
    case 'cone':
      cone(d, cx, y - 6 * k, 22 * k, 54 * k, o);
      break;
    case 'sphere':
      sphere(d, [cx, y - 24 * k], 24 * k, o);
      break;
  }
}

const ROW: Array<[ShapeName, number]> = [
  ['cube', 38],
  ['cuboid', 106],
  ['cylinder', 168],
  ['cone', 228],
  ['sphere', 286],
];

/** A thing from daily life for each shape (our own picks). */
export const THING_OF: Record<ShapeName, Bi> = {
  cube: bi('die', 'पासा'),
  cuboid: bi('box', 'बक्सा'),
  cylinder: bi('candle', 'मोमबत्ती'),
  cone: bi('party hat', 'टोपी'),
  sphere: bi('ball', 'गेंद'),
};

function drawThing(d: Draw, s: ShapeName, cx: number, y: number, at: number): void {
  const o = { at, dur: 0.4 };
  switch (s) {
    case 'cube': {
      const b = standBox(d, cx - 8, y, 34, 34, 34, o);
      pipsOn(d, b.front, 5, { at: at + 0.3 });
      pipsOn(d, b.top, 1, { at: at + 0.3 });
      pipsOn(d, b.side, 3, { at: at + 0.3, r: 2.5 });
      break;
    }
    case 'cuboid': {
      const b = standBox(d, cx - 5, y, 42, 24, 20, o);
      const [tl, tr, fr, fl] = b.front;
      d.line([(tl[0] + tr[0]) / 2, tl[1]], [(fl[0] + fr[0]) / 2, fl[1]], { role: 'accent', stroke: 3, at: at + 0.3 });
      d.line([(b.top[0][0] + b.top[1][0]) / 2, b.top[0][1]], [(tl[0] + tr[0]) / 2, tl[1]], { role: 'accent', stroke: 3, at: at + 0.3 });
      break;
    }
    case 'cylinder': {
      cylinder(d, cx, y - 6, 12, 58, o);
      d.line([cx, y - 64], [cx, y - 72], { role: 'ink', stroke: 2, at: at + 0.3 });
      d.poly(
        [
          [cx, y - 92],
          [cx + 6, y - 78],
          [cx, y - 72],
          [cx - 6, y - 78],
        ],
        { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.8, at: at + 0.4 },
      );
      break;
    }
    case 'cone': {
      cone(d, cx, y - 6, 22, 54, o);
      [0.35, 0.65].forEach(f => d.line([cx - 22 * (1 - f), y - 6 - 54 * f], [cx + 22 * (1 - f), y - 6 - 54 * f], { role: 'accent', stroke: 3, at: at + 0.3 }));
      d.circle([cx, y - 64], 5, { role: 'accent', fill: 'glow', fillOpacity: 1, at: at + 0.4 });
      break;
    }
    case 'sphere':
      thing(d, 'ball', { at: [cx, y - 24], size: 24, start: at });
      break;
  }
}

const fiveShapes: Lesson = {
  id: 'c3-maths-ch2-five-shapes',
  section: 'shapes',
  title: bi('Five shapes all around', 'हमारे आस-पास के पाँच आकार'),
  steps: [
    step(
      'names',
      bi('Look at these five shapes: cube, cuboid, cylinder, cone and sphere.', 'इन पाँच आकारों को देखो: घन, घनाभ, बेलन, शंकु और गोला।'),
      d => {
        ground(d, 156);
        ROW.forEach(([s, cx], i) => {
          drawShape(d, s, cx, 150, 1, { at: 0.3 + i * 0.6 });
          d.text([cx, 186], Cap(SHAPE[s]), { size: 15, at: 0.6 + i * 0.6 });
        });
      },
      ['cube', 'cuboid', 'cylinder', 'cone', 'sphere'],
    ),
    step(
      'things',
      bi('Things around us have these shapes. A die is like a cube. A ball is like a sphere.', 'हमारे आस-पास की चीज़ों के भी ये आकार हैं। पासा घन जैसा है। गेंद गोले जैसी है।'),
      d => {
        ground(d, 156);
        ROW.forEach(([s, cx], i) => {
          drawThing(d, s, cx, 150, 0.3 + i * 0.6);
          d.text([cx, 180], THING_OF[s], { size: 15, at: 0.6 + i * 0.6 });
          d.text([cx, 202], SHAPE[s], { size: 14, role: 'primary', at: 0.9 + i * 0.6 });
        });
      },
      ['die', 'box', 'candle', 'ball'],
      askAt(
        bi('A ball is like which shape?', 'गेंद किस आकार जैसी है?'),
        Cap(SHAPE.sphere),
        [Cap(SHAPE.cylinder), Cap(SHAPE.cone)],
        2,
        bi('A ball is round all over, like a sphere.', 'गेंद चारों ओर से गोल है, गोले जैसी।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jaya's rocket (p. 9) and Devika's toy engine (p. 10). Our own drawings; the counts come from the parts lists.

type Part = { shape: ShapeName; size: 'big' | 'small' | 'one' };
/** Jaya's rocket, bottom to top, then the cuboids standing around it (as in the book: 2 cubes, 4 cuboids, 1 cone, 1 cylinder). */
export const ROCKET: readonly Part[] = [
  { shape: 'cylinder', size: 'one' },
  { shape: 'cube', size: 'big' },
  { shape: 'cube', size: 'small' },
  { shape: 'cone', size: 'one' },
  { shape: 'cuboid', size: 'one' },
  { shape: 'cuboid', size: 'one' },
  { shape: 'cuboid', size: 'one' },
  { shape: 'cuboid', size: 'one' },
];
/** Devika's toy engine (p. 10): 1 cylinder, 2 cones, 1 cuboid, 1 cube. */
export const ENGINE: readonly Part[] = [
  { shape: 'cuboid', size: 'one' },
  { shape: 'cylinder', size: 'one' },
  { shape: 'cube', size: 'one' },
  { shape: 'cone', size: 'one' },
  { shape: 'cone', size: 'one' },
];
export const countOf = (parts: readonly Part[], s: ShapeName): number => parts.filter(p => p.shape === s).length;

const SLABS: Array<[number, number, number]> = [
  // x, width, height of the cuboids standing around the rocket
  [24, 22, 54],
  [56, 18, 36],
  [226, 20, 46],
  [258, 30, 30],
];

/** Draws the rocket; `hot` highlights one kind of shape. Returns where each part is, for labels. */
function rocket(d: Draw, o: { at?: number; every?: number; hot?: ShapeName; tags?: boolean } = {}): Record<string, Pt> {
  const at = o.at ?? 0.2;
  const every = o.every ?? 0;
  const style = (s: ShapeName, i: number): SolidOpts => ({ at: at + i * every, ...(o.hot === s ? { role: 'accent', fill: 'glow', stroke: 3 } : {}) });
  ground(d, 210);
  let n = 0;
  const parts: Record<string, Pt> = {};
  SLABS.slice(0, countOf(ROCKET, 'cuboid')).forEach(([x, w, h], i) => {
    const b = cuboid(d, x, 206, w, h, 14, style('cuboid', 4 + i));
    parts[`cuboid${i}`] = [b.front[0][0] + w / 2, b.front[0][1] - 10];
  });
  const cyl = cylinder(d, 160, 196, 40, 62, style('cylinder', n++));
  parts.cylinder = [160, 168];
  const big = cubeOn(d, cyl.topCentre, 46, style('cube', n++));
  parts.big = [big.front[0][0] + 23, big.front[0][1] + 23];
  const small = cubeOn(d, big.topCentre, 32, style('cube', n++));
  parts.small = [small.front[0][0] + 16, small.front[0][1] + 16];
  const tip = cone(d, small.topCentre[0], small.topCentre[1], 16, 38, style('cone', n++));
  parts.cone = [tip.apex[0], tip.apex[1] + 26];
  return parts;
}

const rocketLesson: Lesson = {
  id: 'c3-maths-ch2-rocket',
  section: 'shapes',
  title: bi('Jaya’s rocket', 'जया का रॉकेट'),
  steps: [
    step(
      'build',
      bi('Jaya builds a rocket with shapes. She puts one shape on top of another.', 'जया आकारों से एक रॉकेट बनाती है। वह एक आकार के ऊपर दूसरा आकार रखती है।'),
      d => {
        rocket(d, { at: 0.3, every: 0.8 });
      },
      ['rocket', 'shape'],
    ),
    step(
      'count',
      bi(
        `Count each shape. Jaya used ${countOf(ROCKET, 'cube')} cubes, ${countOf(ROCKET, 'cuboid')} cuboids, ${countOf(ROCKET, 'cylinder')} cylinder and ${countOf(ROCKET, 'cone')} cone.`,
        `हर आकार गिनो। जया ने ${countOf(ROCKET, 'cube')} घन, ${countOf(ROCKET, 'cuboid')} घनाभ, ${countOf(ROCKET, 'cylinder')} बेलन और ${countOf(ROCKET, 'cone')} शंकु लिया।`,
      ),
      d => {
        rocket(d, { at: 0, hot: 'cuboid' });
        (['cube', 'cuboid', 'cylinder', 'cone'] as const).forEach((s, i) => {
          const n = countOf(ROCKET, s);
          d.text([12, 30 + i * 22], { en: `${n} ${SHAPE[s].en}${n > 1 ? 's' : ''}`, hi: `${n} ${SHAPE[s].hi}` }, {
            size: 15,
            anchor: 'start',
            role: s === 'cuboid' ? 'accent' : 'primary',
            at: 0.6 + i * 0.5,
          });
        });
      },
      ['cube', 'cuboid', 'cylinder', 'cone'],
      askAt(
        bi('How many cuboids stand around the rocket?', 'रॉकेट के चारों ओर कितने घनाभ खड़े हैं?'),
        same(countOf(ROCKET, 'cuboid')),
        [same(countOf(ROCKET, 'cube')), same(countOf(ROCKET, 'cuboid') + 2)],
        1,
        bi('Count the bright boxes: 1, 2, 3, 4.', 'चमकते डिब्बे गिनो: 1, 2, 3, 4।'),
      ),
    ),
    step(
      'where',
      bi('The big cube is on the cylinder. The small cube is under the cone. The cone is at the top.', 'बड़ा घन बेलन के ऊपर है। छोटा घन शंकु के नीचे है। शंकु सबसे ऊपर है।'),
      d => {
        const p = rocket(d, { at: 0, hot: 'cube' });
        const tag = (pt: Pt | undefined, text: Bi, y: number, t: number) => {
          if (!pt) {
            return;
          }
          d.text([236, y], text, { size: 14, anchor: 'start', role: 'primary', at: t });
          arrow(d, [230, y - 5], [pt[0] + 20, pt[1]], { role: 'primary', at: t, stroke: 2 });
        };
        tag(p.cone, bi('cone', 'शंकु'), 34, 0.5);
        tag(p.small, bi('small cube', 'छोटा घन'), 64, 1.1);
        tag(p.big, bi('big cube', 'बड़ा घन'), 100, 1.7);
      },
      ['top', 'under', 'cube', 'cone'],
      askAt(
        bi('Which shape is under the cone?', 'शंकु के नीचे कौन-सा आकार है?'),
        bi('The small cube', 'छोटा घन'),
        [bi('The cylinder', 'बेलन'), bi('A cuboid', 'एक घनाभ')],
        0,
        bi('The cone sits on the small cube.', 'शंकु छोटे घन के ऊपर रखा है।'),
      ),
    ),
  ],
};

/** A cylinder lying on its side, from x0 to x1, centred at height cy, with round ends of half-height r. */
function lyingCylinder(d: Draw, x0: number, x1: number, cy: number, r: number, o: SolidOpts = {}): void {
  const rx = r * ROUND_RY;
  const at = o.at ?? d.t;
  const base = { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur: 0.5 } as const;
  const rightHalf = arc([x1, cy], rx, -90, 90, 12, r);
  const body: Pt[] = [[x0, cy - r], ...rightHalf, [x0, cy + r]];
  d.poly(body, { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(body, { ...base, noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.45 });
  d.line([x0, cy - r], [x1, cy - r], base);
  d.line([x0, cy + r], [x1, cy + r], base);
  d.path(rightHalf, base);
  d.poly(ellipse([x0, cy], rx, r), { ...base, fill: o.fill ?? 'tint', fillOpacity: 0.2 });
}

function engine(d: Draw, o: { at?: number; hot?: ShapeName } = {}): void {
  const at = o.at ?? 0.2;
  const style = (s: ShapeName, t: number): SolidOpts => ({ at: at + t, ...(o.hot === s ? { role: 'accent', fill: 'glow', stroke: 3 } : {}) });
  ground(d, 206);
  const baseBox = cuboid(d, 34, 186, 214, 16, 40, style('cuboid', 0));
  [70, 140, 210].forEach(x => {
    d.circle([x, 192], 13, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.3 });
    d.circle([x, 192], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.3 });
  });
  const topY = baseBox.front[0][1];
  lyingCylinder(d, 52, 160, topY - 30, 28, style('cylinder', 0.5));
  [84, 128].forEach((x, i) => cone(d, x, topY - 56, 10, 26, style('cone', 1 + i * 0.3)));
  cube(d, 170, topY, 60, style('cube', 1.6));
}

const engineLesson: Lesson = {
  id: 'c3-maths-ch2-engine',
  section: 'shapes',
  title: bi('Devika’s toy engine', 'देविका की खिलौना रेलगाड़ी'),
  steps: [
    step(
      'engine',
      bi('Devika buys a toy engine. It is made of shapes: a cuboid, a cylinder, a cube and cones.', 'देविका एक खिलौना रेलगाड़ी खरीदती है। यह आकारों से बनी है: घनाभ, बेलन, घन और शंकु।'),
      d => engine(d, { at: 0.3 }),
      ['engine', 'toy', 'shape'],
    ),
    step(
      'cones',
      bi(`Look at the top of the cylinder. There are ${countOf(ENGINE, 'cone')} cones on it.`, `बेलन के ऊपर देखो। उस पर ${countOf(ENGINE, 'cone')} शंकु हैं।`),
      d => {
        engine(d, { at: 0, hot: 'cone' });
        d.text(
          [160, 30],
          bi(
            `${countOf(ENGINE, 'cylinder')} cylinder, ${countOf(ENGINE, 'cone')} cones, ${countOf(ENGINE, 'cuboid')} cuboid, ${countOf(ENGINE, 'cube')} cube`,
            `${countOf(ENGINE, 'cylinder')} बेलन, ${countOf(ENGINE, 'cone')} शंकु, ${countOf(ENGINE, 'cuboid')} घनाभ, ${countOf(ENGINE, 'cube')} घन`,
          ),
          { size: 15, role: 'primary', at: 1 },
        );
      },
      ['cone', 'cylinder', 'engine'],
      askAt(
        bi('How many cones are on the engine?', 'रेलगाड़ी पर कितने शंकु हैं?'),
        same(countOf(ENGINE, 'cone')),
        [same(countOf(ENGINE, 'cone') - 1), same(countOf(ENGINE, 'cone') + 1)],
        1,
        bi('Two cones stand on the cylinder.', 'बेलन पर दो शंकु खड़े हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Faces, edges and corners (p. 9 labels, p. 12).

const BIG = { x: 62, y: 196, s: 96 } as const;
/** The big cube of the faces lesson and its parts, computed from the same corners the drawing uses. */
export const BIG_CUBE_PARTS = boxParts(boxCorners(BIG.x, BIG.y, BIG.s, BIG.s, BIG.s));

const bigCube = (d: Draw, at = 0.2) => cube(d, BIG.x, BIG.y, BIG.s, { at, hidden: true });

const label = (d: Draw, text: Bi, at: Pt, to: Pt, t: number) => {
  d.text(at, text, { size: 16, role: 'accent', at: t });
  arrow(d, [at[0] - 6, at[1] + 4], to, { role: 'accent', stroke: 2, at: t });
};

const cubeParts: Lesson = {
  id: 'c3-maths-ch2-cube-parts',
  section: 'parts',
  title: bi('Faces, edges and corners', 'सतह, किनारे और कोने'),
  steps: [
    step(
      'faces',
      bi('A face is a flat side of a cube. We see 3 faces. 3 more are at the back. A cube has 6 faces.', 'सतह घन का एक सपाट भाग है। हमें 3 सतहें दिखती हैं। 3 और पीछे हैं। घन की 6 सतहें होती हैं।'),
      d => {
        const b = bigCube(d);
        [b.front, b.top, b.side].forEach((f, i) => {
          d.poly(f, { role: 'accent', stroke: 3, fill: 'glow', fillOpacity: 0.45, at: 0.8 + i * 0.6 });
          const c: Pt = [(f[0][0] + f[2][0]) / 2, (f[0][1] + f[2][1]) / 2 + 6];
          d.text(c, String(i + 1), { size: 18, role: 'accent', at: 0.9 + i * 0.6 });
        });
        equation(d, bi('3 seen + 3 at the back = 6 faces', '3 दिखती + 3 पीछे = 6 सतहें'), 2.8);
      },
      ['face', 'cube'],
      askAt(
        bi('How many faces does a cube have?', 'घन की कितनी सतहें होती हैं?'),
        same(FACES.cube.flat),
        [same(3), same(FACES.cube.flat + 2)],
        1,
        bi('3 faces are in front and 3 are at the back.', '3 सतहें सामने हैं और 3 पीछे।'),
      ),
    ),
    step(
      'edges',
      bi(`Two faces meet at an edge. Count all the edges, also the dashed ones at the back: ${BIG_CUBE_PARTS.edges.length + BIG_CUBE_PARTS.hiddenEdges.length}.`, `दो सतहें एक किनारे पर मिलती हैं। सारे किनारे गिनो, पीछे के कटे-कटे किनारे भी: ${BIG_CUBE_PARTS.edges.length + BIG_CUBE_PARTS.hiddenEdges.length}।`),
      d => {
        bigCube(d, 0);
        const all = [...BIG_CUBE_PARTS.edges, ...BIG_CUBE_PARTS.hiddenEdges];
        all.forEach(([a, b], i) => {
          const hidden = i >= BIG_CUBE_PARTS.edges.length;
          const t = 0.5 + i * 0.45;
          d.line(a, b, { role: 'accent', stroke: hidden ? 2.5 : 4.5, dash: hidden, at: t, dur: 0.3 });
          // a counter that ticks up as each edge lights up
          d.text([280, 70], String(i + 1), { size: 30, role: 'accent', at: t, dur: 0.1, hideAt: i < all.length - 1 ? t + 0.45 : undefined });
        });
        equation(d, bi(`${FACES.cube.edges} edges`, `${FACES.cube.edges} किनारे`), 6.2);
      },
      ['edge', 'cube'],
    ),
    step(
      'corners',
      bi('Edges meet at a corner. A cube has 8 corners. One is hidden at the back.', 'किनारे एक कोने पर मिलते हैं। घन के 8 कोने होते हैं। एक कोना पीछे छिपा है।'),
      d => {
        bigCube(d, 0);
        BIG_CUBE_PARTS.corners.forEach((c, i) => d.circle(c, 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.5 + i * 0.4, dur: 0.2 }));
        d.circle(BIG_CUBE_PARTS.hiddenCorner, 6, { role: 'accent', stroke: 2.5, dash: true, at: 0.5 + 7 * 0.4, dur: 0.2 });
        label(d, bi('corner', 'कोना'), [270, 40], BIG_CUBE_PARTS.corners[5] ?? [0, 0], 3.6);
        equation(d, bi(`${BIG_CUBE_PARTS.corners.length + 1} corners`, `${BIG_CUBE_PARTS.corners.length + 1} कोने`), 3.8);
      },
      ['corner', 'cube'],
      askAt(
        bi('How many corners does a cube have?', 'घन के कितने कोने होते हैं?'),
        same(BIG_CUBE_PARTS.corners.length + 1),
        [same(6), same(FACES.cube.edges)],
        2,
        bi('7 corners are in sight and 1 is at the back.', '7 कोने दिखते हैं और 1 पीछे है।'),
      ),
    ),
    step(
      'special',
      bi('A cuboid also has 6 faces, 12 edges and 8 corners. When all its faces are squares, it is a cube.', 'घनाभ की भी 6 सतहें, 12 किनारे और 8 कोने होते हैं। जब उसकी सारी सतहें वर्ग हों, तो वह घन है।'),
      d => {
        ground(d, 186);
        cuboid(d, 24, 180, 128, 56, 48, { at: 0.2 });
        cube(d, 196, 180, 64, { at: 0.8, role: 'accent', fill: 'glow', stroke: 3 });
        d.text([100, 212], Cap(SHAPE.cuboid), { size: 15, at: 0.5 });
        d.text([244, 212], Cap(SHAPE.cube), { size: 15, role: 'accent', at: 1.1 });
        d.text([160, 30], bi('A cube is a special cuboid', 'घन एक विशेष प्रकार का घनाभ है'), { size: 15, role: 'primary', at: 1.6 });
      },
      ['cube', 'cuboid', 'square'],
      askAt(
        bi('Which one is true?', 'कौन-सा सही है?'),
        bi('A cube is a special cuboid', 'घन एक विशेष घनाभ है'),
        [bi('A cuboid is a special cube', 'घनाभ एक विशेष घन है'), bi('A cube has 4 faces', 'घन की 4 सतहें हैं')],
        0,
        bi('A cube is a cuboid with all faces square.', 'घन ऐसा घनाभ है जिसकी सारी सतहें वर्ग हैं।'),
      ),
    ),
  ],
};

const RY = (rx: number) => rx * ROUND_RY;

const flatCurved: Lesson = {
  id: 'c3-maths-ch2-flat-curved',
  section: 'parts',
  title: bi('Flat and curved faces', 'सपाट और घुमावदार सतहें'),
  steps: [
    step(
      'flat',
      bi('A cube and a cuboid have only flat faces. Their edges are straight.', 'घन और घनाभ की केवल सपाट सतहें होती हैं। उनके किनारे सीधे होते हैं।'),
      d => {
        ground(d, 176);
        const a = cube(d, 40, 170, 70, { at: 0.2 });
        const b = cuboid(d, 172, 170, 100, 50, 40, { at: 0.5 });
        [a, b].forEach((x, i) =>
          [x.front, x.top, x.side].forEach(f => d.poly(f, { role: 'primary', stroke: 3, fill: 'glow', fillOpacity: 0.4, at: 1.2 + i * 0.6 })),
        );
        d.text([92, 206], bi('only flat', 'केवल सपाट'), { size: 15, role: 'primary', at: 1.4 });
        d.text([232, 206], bi('only flat', 'केवल सपाट'), { size: 15, role: 'primary', at: 2 });
      },
      ['cube', 'cuboid', 'straight', 'face'],
    ),
    step(
      'both',
      bi('A cylinder has 2 flat faces and 1 curved face. A cone has 1 flat face and 1 curved face.', 'बेलन की 2 सपाट सतहें और 1 घुमावदार सतह है। शंकु की 1 सपाट सतह और 1 घुमावदार सतह है।'),
      d => {
        ground(d, 190);
        cylinder(d, 90, 172, 42, 96, { at: 0.2, fill: 'accent' });
        cone(d, 230, 172, 46, 110, { at: 0.5, fill: 'accent' });
        d.poly(ellipse([90, 76], 42, RY(42)), { role: 'primary', stroke: 3, fill: 'glow', fillOpacity: 0.8, at: 1.2 });
        d.poly(ellipse([230, 172], 46, RY(46)), { role: 'primary', stroke: 2.5, dash: true, fill: 'glow', fillOpacity: 0.5, at: 1.6 });
        d.text([90, 46], bi('flat', 'सपाट'), { size: 15, role: 'primary', at: 1.3 });
        d.text([90, 134], bi('curved', 'घुमावदार'), { size: 15, role: 'accent', at: 2 });
        d.text([230, 212], bi('flat (below)', 'सपाट (नीचे)'), { size: 15, role: 'primary', at: 1.7 });
        d.text([230, 140], bi('curved', 'घुमावदार'), { size: 15, role: 'accent', at: 2.2 });
      },
      ['cylinder', 'cone', 'curve', 'face'],
      askAt(
        bi('How many flat faces does a cylinder have?', 'बेलन की कितनी सपाट सतहें हैं?'),
        same(FACES.cylinder.flat),
        [same(FACES.cylinder.flat - 1), same(FACES.cylinder.flat + 1)],
        1,
        bi('One flat face is on top and one is at the bottom.', 'एक सपाट सतह ऊपर है और एक नीचे।'),
      ),
    ),
    step(
      'curved',
      bi('A sphere has only a curved face. It has no edges and no corners.', 'गोले की केवल घुमावदार सतह होती है। इसका कोई किनारा या कोना नहीं होता।'),
      d => {
        sphere(d, [160, 116], 70, { at: 0.2, fill: 'accent' });
        d.text([160, 218], bi('only curved', 'केवल घुमावदार'), { size: 16, role: 'accent', at: 1 });
      },
      ['sphere', 'curve', 'ball'],
      askAt(
        bi('Which shape has no edges?', 'किस आकार का कोई किनारा नहीं होता?'),
        Cap(SHAPE.sphere),
        [Cap(SHAPE.cone), Cap(SHAPE.cylinder)],
        2,
        bi('A sphere is round all over. No faces meet.', 'गोला चारों ओर से गोल है। कोई सतहें नहीं मिलतीं।'),
      ),
    ),
    step(
      'edges',
      bi(`Where a flat face meets a curved face, the edge is curved. A cylinder has ${FACES.cylinder.edges} curved edges. A cone has ${FACES.cone.edges}.`, `जहाँ सपाट और घुमावदार सतह मिलती हैं, वहाँ किनारा घुमावदार होता है। बेलन के ${FACES.cylinder.edges} घुमावदार किनारे हैं। शंकु का ${FACES.cone.edges}।`),
      d => {
        ground(d, 190);
        cylinder(d, 90, 172, 42, 96, { at: 0.2 });
        cone(d, 230, 172, 46, 110, { at: 0.4 });
        d.poly(ellipse([90, 76], 42, RY(42)), { role: 'accent', stroke: 5, at: 1 });
        d.poly(ellipse([90, 172], 42, RY(42)), { role: 'accent', stroke: 5, at: 1.5 });
        d.poly(ellipse([230, 172], 46, RY(46)), { role: 'accent', stroke: 5, at: 2 });
        d.text([90, 212], bi(`${FACES.cylinder.edges} edges`, `${FACES.cylinder.edges} किनारे`), { size: 15, role: 'accent', at: 1.6 });
        d.text([230, 212], bi(`${FACES.cone.edges} edge`, `${FACES.cone.edges} किनारा`), { size: 15, role: 'accent', at: 2.1 });
      },
      ['edge', 'curve', 'cylinder', 'cone'],
      askAt(
        bi('How many edges does a cylinder have?', 'बेलन के कितने किनारे होते हैं?'),
        same(FACES.cylinder.edges),
        [same(FACES.cylinder.edges - 1), same(FACES.cube.edges)],
        0,
        bi('One round edge at the top and one at the bottom.', 'एक गोल किनारा ऊपर और एक नीचे।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A die (p. 14).

export const DIE_FACES = [1, 2, 3, 4, 5, 6] as const;
export const opposite = (n: number): number => 7 - n;
export const DIE_PAIRS = DIE_FACES.filter(n => n < opposite(n)).map(n => [n, opposite(n)] as const);

function die(d: Draw, x: number, y: number, s: number, show: [number, number, number], at = 0.2): BoxCorners {
  const b = cube(d, x, y, s, { at });
  pipsOn(d, b.front, show[0], { at: at + 0.3, r: s * 0.07 });
  pipsOn(d, b.top, show[1], { at: at + 0.3, r: s * 0.06 });
  pipsOn(d, b.side, show[2], { at: at + 0.3, r: s * 0.05 });
  return b;
}

const dieLesson: Lesson = {
  id: 'c3-maths-ch2-die',
  section: 'die',
  title: bi('Opposite faces of a die', 'पासे की विपरीत सतहें'),
  steps: [
    step(
      'die',
      bi('A die is a cube. Its 6 faces have 1 to 6 dots.', 'पासा एक घन है। इसकी 6 सतहों पर 1 से 6 तक बिंदु हैं।'),
      d => {
        die(d, 96, 190, 100, [1, 2, 3]);
        d.text([160, 222], bi('1 in front, 2 on top, 3 at the side', '1 सामने, 2 ऊपर, 3 बगल में'), { size: 15, role: 'primary', at: 1 });
      },
      ['die', 'cube', 'face'],
    ),
    step(
      'pairs',
      bi(
        `Look at faces opposite each other: ${DIE_PAIRS.map(([a, b]) => `${a} and ${b}`).join(', ')}. Each pair adds up to ${opposite(0)}.`,
        `आमने-सामने की सतहें देखो: ${DIE_PAIRS.map(([a, b]) => `${a} और ${b}`).join(', ')}। हर जोड़ी का जोड़ ${opposite(0)} है।`,
      ),
      d => {
        DIE_PAIRS.forEach(([a, b], i) => {
          const y = 22 + i * 66;
          const sq = (x: number, n: number, t: number) => {
            d.rect([x, y], [x + 50, y + 50], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.35, at: t });
            pipsOn(d, [[x, y], [x + 50, y], [x + 50, y + 50], [x, y + 50]], n, { at: t + 0.2, r: 4 });
          };
          sq(40, a, 0.3 + i * 0.9);
          sq(130, b, 0.6 + i * 0.9);
          d.text([115, y + 32], '+', { size: 20, at: 0.5 + i * 0.9 });
          d.text([250, y + 32], `${a} + ${b} = ${a + b}`, { size: 18, role: 'accent', at: 0.8 + i * 0.9 });
        });
      },
      ['die', 'pattern', 'add'],
      askAt(
        bi('Which number is opposite 2?', '2 की विपरीत सतह पर कौन-सी संख्या है?'),
        same(opposite(2)),
        [same(3), same(6)],
        0,
        bi(`2 + ${opposite(2)} = 7, like every opposite pair.`, `2 + ${opposite(2)} = 7, हर विपरीत जोड़ी की तरह।`),
      ),
    ),
    step(
      'back',
      bi(`This die shows 3 in front. The back face is opposite. It has ${opposite(3)} dots.`, `यह पासा सामने 3 दिखाता है। पीछे की सतह विपरीत है। उस पर ${opposite(3)} बिंदु हैं।`),
      d => {
        const b = die(d, 96, 190, 100, [3, 1, 2], 0.2);
        d.poly(b.back, { role: 'accent', stroke: 2.5, dash: true, at: 1.2 });
        d.text([b.back[3][0] + 50, b.back[3][1] - 8], bi(`back: ${opposite(3)}`, `पीछे: ${opposite(3)}`), { size: 16, role: 'accent', at: 1.6 });
      },
      ['die', 'opposite'],
      askAt(
        bi('A die shows 1 on top. How many dots are on the bottom face?', 'पासे के ऊपर 1 है। नीचे की सतह पर कितने बिंदु हैं?'),
        same(opposite(1)),
        [same(1), same(5)],
        2,
        bi(`Top and bottom are opposite: 1 + ${opposite(1)} = 7.`, `ऊपर और नीचे विपरीत हैं: 1 + ${opposite(1)} = 7।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Building in order (p. 14) and joining cubes (p. 15).

/** The model of p. 14, layer by layer from the bottom. */
export const MODEL_LAYERS: ReadonlyArray<{ shape: ShapeName; count: number; name: Bi }> = [
  { shape: 'cuboid', count: 1, name: bi('a long cuboid', 'एक लंबा घनाभ') },
  { shape: 'cylinder', count: 4, name: bi('4 cylinders', '4 बेलन') },
  { shape: 'cuboid', count: 1, name: bi('a long cuboid', 'एक लंबा घनाभ') },
  { shape: 'cone', count: 4, name: bi('4 cones', '4 शंकु') },
];
const PLANK = { x: 40, w: 214, h: 14, dep: 50 } as const;
const POSTS: Pt[] = [
  // footprint centres on a plank whose front-bottom edge is at y = 0: back row first
  [96, -24],
  [236, -24],
  [74, -8],
  [214, -8],
];

function model(d: Draw, upTo: number, o: { at?: number; every?: number; hot?: number; tags?: boolean } = {}): void {
  const at = o.at ?? 0.2;
  const every = o.every ?? 0;
  const style = (layer: number): SolidOpts => ({ at: at + layer * every, ...(o.hot === layer ? { role: 'accent', fill: 'glow', stroke: 3 } : {}) });
  ground(d, 202);
  const y0 = 198;
  const y1 = y0 - PLANK.h - 46;
  if (upTo >= 1) {
    cuboid(d, PLANK.x, y0, PLANK.w, PLANK.h, PLANK.dep, style(0));
  }
  if (upTo >= 2) {
    POSTS.forEach(([x, dy]) => cylinder(d, x, y0 - PLANK.h + dy, 10, 46 + dy, style(1)));
  }
  if (upTo >= 3) {
    cuboid(d, PLANK.x, y1, PLANK.w, PLANK.h, PLANK.dep, style(2));
  }
  if (upTo >= 4) {
    POSTS.forEach(([x, dy]) => cone(d, x, y1 - PLANK.h + dy, 10, 26, style(3)));
  }
  MODEL_LAYERS.slice(0, o.tags ? upTo : 0).forEach((_, i) => {
    const y = [y0 - 6, y0 - PLANK.h - 24, y1 - 6, y1 - PLANK.h - 34][i] ?? 0;
    d.circle([18, y], 11, { role: 'primary', stroke: 2.5, at: at + i * every + 0.1 });
    d.text([18, y + 5], String(i + 1), { size: 14, role: 'primary', at: at + i * every + 0.1 });
  });
}

const buildOrder: Lesson = {
  id: 'c3-maths-ch2-build-order',
  section: 'building',
  title: bi('In what order is it built?', 'यह किस क्रम में बना है?'),
  steps: [
    step(
      'model',
      bi('Look at this model. It has cuboids, cylinders and cones. Which shape went down first?', 'इस प्रतिदर्श (मॉडल) को देखो। इसमें घनाभ, बेलन और शंकु हैं। सबसे पहले कौन-सा आकार रखा गया?'),
      d => model(d, 4, { at: 0.2 }),
      ['model', 'shape'],
    ),
    step(
      'order',
      bi(
        `It is built from the bottom up: first ${MODEL_LAYERS[0]?.name.en}, then ${MODEL_LAYERS[1]?.name.en}, then ${MODEL_LAYERS[2]?.name.en}, then ${MODEL_LAYERS[3]?.name.en}.`,
        `यह नीचे से ऊपर बना है: पहले ${MODEL_LAYERS[0]?.name.hi}, फिर ${MODEL_LAYERS[1]?.name.hi}, फिर ${MODEL_LAYERS[2]?.name.hi}, फिर ${MODEL_LAYERS[3]?.name.hi}।`,
      ),
      d => model(d, 4, { at: 0.3, every: 1.2, tags: true }),
      ['model', 'cuboid', 'cylinder', 'cone'],
      askAt(
        bi('What was put on just before the cones?', 'शंकुओं से ठीक पहले क्या रखा गया?'),
        bi('A long cuboid', 'एक लंबा घनाभ'),
        [bi('4 cylinders', '4 बेलन'), bi('A cube', 'एक घन')],
        0,
        bi('The cones stand on the top cuboid.', 'शंकु ऊपर वाले घनाभ पर खड़े हैं।'),
      ),
    ),
  ],
};

const S = 34;
/** Cubes stacked as columns: heights[i] cubes in column i, left to right. */
function cubeStair(d: Draw, x: number, y: number, heights: readonly number[], at: number, every: number): number {
  let n = 0;
  heights.forEach((h, c) => {
    for (let r = 0; r < h; r++) {
      cube(d, x + c * S, y - r * S, S, { at: at + n * every });
      n++;
    }
  });
  return n;
}
/** The stair of p. 15-style counting: 3, 2 and 1 cubes high. */
export const STAIR = [3, 2, 1] as const;
export const stairCubes = STAIR.reduce((a, b) => a + b, 0);

const joining: Lesson = {
  id: 'c3-maths-ch2-joining',
  section: 'building',
  title: bi('Joining cubes', 'घनों को जोड़ना'),
  steps: [
    step(
      'cube-cuboid',
      bi('Join a cube to the end of a cuboid. You get a longer cuboid.', 'एक घन को घनाभ के सिरे से जोड़ो। एक लंबा घनाभ बन जाता है।'),
      d => {
        ground(d, 166);
        cuboid(d, 40, 160, 90, 45, 45, { at: 0.2, hideAt: 2.6 });
        cube(d, 210, 160, 45, { at: 0.5, hideAt: 2.6, move: { at: 1, dur: 1.4, translate: [-80, 0] } });
        cuboid(d, 40, 160, 135, 45, 45, { at: 2.6, role: 'accent', fill: 'glow', stroke: 3 });
        d.path([[130, 160], [130, 115], [152.5, 97]], { role: 'accent', stroke: 2, dash: true, at: 2.8 });
        d.text([120, 200], bi('a longer cuboid', 'एक लंबा घनाभ'), { size: 16, role: 'accent', at: 2.8 });
      },
      ['join', 'cube', 'cuboid'],
      askAt(
        bi('What shape do you get?', 'कौन-सा आकार बनता है?'),
        Cap(SHAPE.cuboid),
        [Cap(SHAPE.cube), Cap(SHAPE.cylinder)],
        0,
        bi('It is a box with 6 flat faces: a cuboid.', 'यह 6 सपाट सतहों वाला डिब्बा है: घनाभ।'),
      ),
    ),
    step(
      'three',
      bi('Join 3 cubes face to face. You get only 2 different shapes: a row and an L.', '3 घनों को सतह से सतह जोड़ो। केवल 2 अलग आकार बनते हैं: एक पंक्ति और एक L।'),
      d => {
        ground(d, 186);
        cubeStair(d, 24, 180, [1, 1, 1], 0.3, 0.4);
        cubeStair(d, 190, 180, [2, 1], 1.8, 0.4);
        d.text([75, 210], bi('a row', 'एक पंक्ति'), { size: 15, role: 'primary', at: 1.4 });
        d.text([224, 210], bi('an L', 'एक L'), { size: 15, role: 'primary', at: 3 });
      },
      ['join', 'cube'],
    ),
    step(
      'count',
      bi('How many cubes make this stair? Count each column.', 'यह सीढ़ी कितने घनों से बनी है? हर खड़ी पंक्ति गिनो।'),
      d => {
        ground(d, 196);
        cubeStair(d, 90, 190, STAIR, 0.3, 0.35);
        STAIR.forEach((h, c) => d.text([90 + c * S + S / 2, 222], String(h), { size: 16, role: 'primary', at: 2.6 + c * 0.3 }));
      },
      ['cube', 'ladder'],
      askAt(
        bi('How many cubes make this shape?', 'यह आकार कितने घनों से बना है?'),
        same(stairCubes),
        [same(stairCubes - 1), same(STAIR.length)],
        1,
        bi(`${STAIR.join(' + ')} = ${stairCubes} cubes.`, `${STAIR.join(' + ')} = ${stairCubes} घन।`),
      ),
    ),
    step(
      'six-dice',
      bi('Six dice can make a cuboid. They can also make a tall tower.', 'छह पासों से एक घनाभ बन सकता है। उनसे एक ऊँची मीनार भी बन सकती है।'),
      d => {
        ground(d, 206);
        const s = 28;
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 3; c++) {
            const b = cube(d, 40 + c * s, 200 - r * s, s, { at: 0.3 + (r * 3 + c) * 0.3 });
            pipsOn(d, b.front, ((r * 3 + c) % 6) + 1, { at: 0.4 + (r * 3 + c) * 0.3, r: 2 });
          }
        }
        for (let r = 0; r < 6; r++) {
          const b = cube(d, 220, 200 - r * s, s, { at: 2.4 + r * 0.3 });
          pipsOn(d, b.front, r + 1, { at: 2.5 + r * 0.3, r: 2 });
        }
        d.text([96, 120], Cap(SHAPE.cuboid), { size: 15, role: 'primary', at: 2.2 });
        d.text([290, 120], bi('tower', 'मीनार'), { size: 15, role: 'primary', at: 4.3 });
      },
      ['dice', 'tower', 'cuboid'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'shapes', title: bi('Shapes in toys', 'खिलौनों में आकार'), ref: '2' },
  { id: 'parts', title: bi('Faces, edges and corners', 'सतह, किनारे और कोने'), ref: '2' },
  { id: 'die', title: bi('A die', 'पासा'), ref: '2' },
  { id: 'building', title: bi('Building and joining', 'बनाना और जोड़ना'), ref: '2' },
];

export const CHAPTER_2: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 2,
  topicId: 'class3.maths.2',
  title: chapterTitle(3, 'maths', 2),
  sections: SECTIONS,
  lessons: [fiveShapes, rocketLesson, engineLesson, cubeParts, flatCurved, dieLesson, buildOrder, joining],
};

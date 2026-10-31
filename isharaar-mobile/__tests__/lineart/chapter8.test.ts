import { describeChapter } from './_support/chapterChecks';
import { frameAt } from '@/lineart/frame';
import { angleAt, circleCircle, circleLine } from '@/lineart/gen/ch8tools';
import { dist } from '@/lineart/geometry';
import {
  ART,
  ART_SQUARE,
  CHAPTER_8,
  CIRCLE,
  DIAG,
  DOT_SQUARE,
  EYE,
  FOUR_EQUAL,
  HOUSE,
  NAME_QUIZ,
  NOT_RECT,
  PERSON,
  RECT60,
  SIDE_DIAG,
  SPLIT,
  SQUARE6,
  XY_CASES,
  WAVE,
  XY_RECT,
  angleBetween,
  curveArcs,
  diagonalFacts,
  eyeCentres,
  fourEqual,
  house,
  isSquare,
  isValidName,
  lineLine,
  notRectAngles,
  rect60,
  sideDiag,
  sqInRect,
  square6,
  validNames,
  waveParts,
} from '@/lineart/lessons/ch8';

describeChapter(CHAPTER_8);

const close = (a: number, b: number, eps = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(eps);

describe('the construction tools', () => {
  it('solves circle crossings exactly', () => {
    const pts = circleCircle([0, 0], 5, [6, 0], 5);
    expect(pts).toHaveLength(2);
    pts.forEach(p => {
      close(dist(p, [0, 0]), 5);
      close(dist(p, [6, 0]), 5);
    });
    expect(pts[0]?.[1]).toBeLessThan(pts[1]?.[1] ?? 0);
    expect(circleCircle([0, 0], 1, [5, 0], 1)).toHaveLength(0);
    expect(circleCircle([0, 0], 2, [4, 0], 2)).toHaveLength(1);
    const onLine = circleLine([0, 0], 5, [3, -10], [3, 10]);
    expect(onLine.map(p => p[1])).toEqual([-4, 4]);
    expect(lineLine([0, 0], [1, 1], [0, 2], [2, 0])).toEqual([1, 1]);
    close(angleAt([0, 0], [0, -1]), 90);
  });
});

describe('the numbers behind the chapter 8 pictures', () => {
  it('8.1: every marked point is 4 cm from P, and touching circles have centres 2r apart', () => {
    CIRCLE.dirs.forEach(a => close(dist(CIRCLE.P, [CIRCLE.P[0] + 4 * Math.cos((a * Math.PI) / 180), CIRCLE.P[1] - 4 * Math.sin((a * Math.PI) / 180)]), CIRCLE.r));
    expect(CIRCLE.dirs).toHaveLength(12);
    close(dist(ART.touching.c1, ART.touching.c2), 2 * ART.touching.r);
    expect(circleCircle(ART.touching.c1, ART.touching.r, ART.touching.c2, ART.touching.r)).toHaveLength(1);
  });

  it('8.1: the person’s curve meets both corners only from the middle line', () => {
    close(dist(PERSON.centre, PERSON.topLeft), dist(PERSON.centre, PERSON.topRight));
    expect(PERSON.centre[0]).toBe((PERSON.topLeft[0] + PERSON.topRight[0]) / 2);
    expect(Math.abs(dist(PERSON.wrong, PERSON.topLeft) - dist(PERSON.wrong, PERSON.topRight))).toBeGreaterThan(0.5);
  });

  it('8.1: the wave on AB = 8 cm has AX = 4 cm and radius 2 cm (book)', () => {
    const w = waveParts();
    close(dist(WAVE.A, WAVE.B), WAVE.ab);
    expect(WAVE.ab).toBe(8);
    close(w.ax, 4);
    close(w.radius, 2);
    close(dist(w.c1, w.X), w.radius);
    close(dist(w.c2, w.X), w.radius);
  });

  it('8.1: the eye’s two arcs share both corners, centres equally far from the middle', () => {
    const { A, B, M, r } = eyeCentres();
    [EYE.E, EYE.F].forEach(p => {
      close(dist(A, p), r);
      close(dist(B, p), r);
    });
    close(dist(A, M), dist(B, M));
    close(dist(A, M), EYE.h);
  });

  it('8.2: rectangle names go round in one direction', () => {
    expect(validNames('ABCD')).toEqual(expect.arrayContaining(['ABCD', 'BCDA', 'CDAB', 'DABC', 'ADCB', 'DCBA', 'CBAD', 'BADC']));
    expect(new Set(validNames('ABCD')).size).toBe(8);
    expect(isValidName('ABDC', 'ABCD')).toBe(false);
    expect(isValidName('ACBD', 'ABCD')).toBe(false);
    expect(NAME_QUIZ.options.filter(n => !isValidName(n, NAME_QUIZ.around))).toEqual(['PQSR']);
  });

  it('8.2: the turned square on dot paper is a square', () => {
    expect(isSquare(DOT_SQUARE)).toBe(true);
    expect(isSquare([[0, 0], [3, 0], [3, 2], [0, 2]])).toBe(false);
  });

  it('8.3: the compass marks S and R 6 cm up the perpendiculars, so RS = 6 cm and every angle is 90°', () => {
    const { P, Q, R, S } = square6();
    close(dist(P, S), SQUARE6.side);
    close(dist(Q, R), SQUARE6.side);
    close(dist(R, S), 6);
    [[P, Q, S], [Q, R, P], [R, S, Q], [S, P, R]].forEach(([v, a, b]) => close(angleBetween(v!, a!, b!), 90, 1e-6));
  });

  it('8.3: unequal uprights (4 cm, 5 cm) cannot give four right angles', () => {
    const { atS, atR } = notRectAngles();
    expect(NOT_RECT.left).not.toBe(NOT_RECT.right);
    expect(Math.round(atS)).toBe(99);
    expect(Math.round(atR)).toBe(81);
    close(atS + atR, 180, 1e-6);
  });

  it('8.4: XY lengths in the 7 cm by 4 cm rectangle', () => {
    expect(XY_RECT).toEqual({ ab: 7, bc: 4 });
    const lengths = XY_CASES.map(([ax, by]) => Math.hypot(7, by - ax));
    expect(lengths.map(l => Math.round(l * 10) / 10)).toEqual([7.4, 7, 7.3]);
    // Equal distances from A and B: XY = AB. Longest: the diagonal.
    close(Math.hypot(7, 0), 7);
    expect(Math.round(Math.hypot(7, 4) * 10) / 10).toBe(8.1);
  });

  it('8.4: equal squares and the square in the middle', () => {
    expect(2 * SPLIT.af).toBe(8);
    expect(3 * SPLIT.af).toBe(12);
    expect(sqInRect()).toEqual({ side: 4, gap: 2 });
  });

  it('8.4: the hole’s centre is where the diagonals cross; the four curves are equal', () => {
    const s = ART_SQUARE.side;
    const O = lineLine([0, 0], [s, s], [s, 0], [0, s]);
    expect(O).toEqual([s / 2, s / 2]);
    const arcs = curveArcs();
    arcs.forEach(a => close(a.r, a.rb));
    arcs.forEach(a => close(a.r, arcs[0]!.r));
  });

  it('8.5: diagonals of a rectangle are equal; they split the corner 63°/27°, a square’s 45°/45°', () => {
    const f = diagonalFacts(DIAG.w, DIAG.h);
    close(f.pr, f.qs);
    expect([Math.round(f.toTop), Math.round(f.toSide)]).toEqual([63, 27]);
    const sq = diagonalFacts(DIAG.square, DIAG.square);
    close(sq.toSide, 45, 1e-9);
    close(sq.toTop, 45, 1e-9);
  });

  it('8.5: rectangle with a 60°/30° diagonal: AD = BC and all angles 90°', () => {
    const { A, B, C, D, bc, other } = rect60();
    close(angleBetween(A, B, C), RECT60.angle, 1e-9);
    close(other, 30, 1e-9);
    close(dist(A, D), bc);
    close(bc, RECT60.ab * Math.tan(Math.PI / 3));
    close(dist(C, D), RECT60.ab, 1e-9);
    [[A, B, D], [B, C, A], [C, D, B], [D, A, C]].forEach(([v, a, b]) => close(angleBetween(v!, a!, b!), 90, 1e-6));
  });

  it('8.5: rectangle from side 5 cm and diagonal 7 cm: the arc cuts l at B', () => {
    const { A, B, C, D, bc } = sideDiag();
    close(dist(D, B), SIDE_DIAG.diagonal);
    close(B[0], C[0]);
    close(bc, Math.sqrt(49 - 25));
    expect(Math.round(bc * 10) / 10).toBe(4.9);
    close(dist(A, B), SIDE_DIAG.side);
    close(dist(A, D), bc);
  });

  it('8.6: the house: A is 5 cm from B and C; the roof arc round A passes B and C', () => {
    const { A, B, C, D, E } = house();
    close(dist(A, B), HOUSE.s);
    close(dist(A, C), HOUSE.s);
    [dist(B, D), dist(D, E), dist(E, C), dist(B, C)].forEach(l => close(l, HOUSE.s));
    expect(A[1]).toBeLessThan(B[1]);
  });

  it('8.6: four equal sides with a 70° corner is not a square', () => {
    const { A, B, C, D, angleA } = fourEqual();
    [dist(A, B), dist(A, C), dist(B, D), dist(C, D)].forEach(l => close(l, FOUR_EQUAL.s));
    close(angleA, 70, 1e-9);
    expect(isSquare([A, C, D, B])).toBe(false);
  });

  it('keeps every drawing inside the picture at every moment, not only at four', () => {
    CHAPTER_8.lessons.forEach(lesson =>
      lesson.steps.forEach(s => {
        for (let k = 0; k <= 40; k++) {
          const t = (s.scene.duration * k) / 40;
          frameAt(s.scene, t, 'en').items.forEach(i =>
            i.pts.forEach(([x, y]) => {
              const where = `${lesson.id}/${s.id} at ${t.toFixed(2)}s: (${x.toFixed(1)}, ${y.toFixed(1)})`;
              expect([where, x >= -2 && x <= 322 && y >= -2 && y <= 242]).toEqual([where, true]);
            }),
          );
        }
      }),
    );
  });
});

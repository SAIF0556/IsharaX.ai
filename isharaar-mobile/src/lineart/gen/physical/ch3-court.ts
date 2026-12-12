/**
 * A kho-kho court seen from above, for Class 6 Physical Education chapter 3.
 * Two poles at the ends of a central lane; eight squares along it; sitting players alternate sides.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';
import { tag } from '@/lineart/gen/physical/ch123-kit';

export const COURT = {
  /** The outer frame of the sub-junior court: 24 m long, 14 m wide. */
  frame: [[60, 55], [260, 175]] as [Pt, Pt],
  poles: [[72, 115], [248, 115]] as [Pt, Pt],
  /** Central lane edges. */
  laneY: [107, 123] as [number, number],
  /** x of the first cross lane and the gap between lanes (9 lanes make 8 squares). */
  x0: 92,
  dx: 17,
  squares: 8,
  /** A sitter sits in each square, on alternate sides of the lane. */
  sideY: [95, 135] as [number, number],
};

/** x of the centre of square k (0 to 7). */
export const squareX = (k: number): number => COURT.x0 + COURT.dx * (k + 0.5);

/** Where the sitter in square k sits (alternating sides). */
export const sitterAt = (k: number): Pt => [squareX(k), COURT.sideY[k % 2] as number];

export interface CourtOptions {
  /** Draw the outer frame and its measures (24 m and 14 m). */
  frame?: boolean;
  /** Draw a sitter in each square (rings). */
  sitters?: boolean;
  /** Label the pole, the central lane and a cross lane. */
  names?: boolean;
  at?: number;
}

export function court(d: Draw, o: CourtOptions = {}): void {
  const at = o.at ?? 0;
  const base: Opts = { at };
  if (o.frame) {
    d.rect(COURT.frame[0], COURT.frame[1], { ...base, stroke: 2.5 });
    tag(d, [160, 195], '24 m', '24 मी', { at });
    tag(d, [54, 120], '14 m', '14 मी', { at, anchor: 'end' });
  }
  const [y1, y2] = COURT.laneY;
  d.line([COURT.poles[0][0], y1], [COURT.poles[1][0], y1], { ...base, stroke: 2 });
  d.line([COURT.poles[0][0], y2], [COURT.poles[1][0], y2], { ...base, stroke: 2 });
  for (let k = 0; k <= COURT.squares; k++) {
    const x = COURT.x0 + COURT.dx * k;
    d.line([x, y1 - 6], [x, y2 + 6], { ...base, stroke: 2 });
  }
  COURT.poles.forEach(p => d.circle(p, 5, { ...base, stroke: 3 }));
  if (o.sitters) {
    for (let k = 0; k < COURT.squares; k++) {
      d.circle(sitterAt(k), 5.5, { ...base, at: at + 0.2 + k * 0.1 });
    }
  }
  if (o.names) {
    tag(d, [72, 140], 'Pole', 'पोल', { at, size: 13 });
    tag(d, [160, 160], 'Central lane', 'केंद्रीय रेखा', { at, size: 13 });
    tag(d, [235, 82], 'Cross lane', 'क्रॉस-लेन', { at, size: 13 });
  }
}

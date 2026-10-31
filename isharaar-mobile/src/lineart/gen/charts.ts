import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

export interface BarChartSpec {
  /** Scene box of the plot area (axes sit on its left and bottom). */
  x: number;
  y: number;
  w: number;
  h: number;
  values: readonly number[];
  labels: ReadonlyArray<string | Bi>;
  /** Top of the scale; a gridline is drawn every `step` up to it. */
  max: number;
  step: number;
  at?: number;
  /** Bars drawn side to side with this gap fraction between them (default 0.35). */
  gap?: number;
  /** Highlight the tallest bar with the accent role. */
  highlightMax?: boolean;
  /** Write each value above its bar. */
  valueLabels?: boolean;
}

/** A bar graph: axes, a scale, and one bar per value that draws on in turn. Returns each bar's top-centre point. */
export function barChart(d: Draw, s: BarChartSpec): Pt[] {
  const at = s.at ?? d.t;
  d.line([s.x, s.y], [s.x, s.y + s.h], { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  d.line([s.x, s.y + s.h], [s.x + s.w, s.y + s.h], { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  for (let v = 0; v <= s.max + 1e-9; v += s.step) {
    const y = s.y + s.h - (v / s.max) * s.h;
    if (v > 0) {
      d.line([s.x, y], [s.x + s.w, y], { role: 'grid', stroke: 1, at: at + 0.2, dur: 0.3 });
    }
    d.text([s.x - 6, y + 5], String(v), { size: 12, anchor: 'end', stroke: 1, at: at + 0.2, dur: 0.2 });
  }
  const n = s.values.length;
  const slot = s.w / n;
  const gap = s.gap ?? 0.35;
  const bw = slot * (1 - gap);
  const top = Math.max(...s.values);
  const tops: Pt[] = [];
  s.values.forEach((v, i) => {
    const x = s.x + i * slot + (slot - bw) / 2;
    const bh = (v / s.max) * s.h;
    const hot = s.highlightMax && v === top;
    d.poly([[x, s.y + s.h], [x + bw, s.y + s.h], [x + bw, s.y + s.h - bh], [x, s.y + s.h - bh]], {
      role: 'ink',
      stroke: 2,
      fill: hot ? 'accent' : 'primary',
      fillOpacity: 0.55,
      at: at + 0.6 + i * 0.25,
      dur: 0.4,
    });
    tops.push([x + bw / 2, s.y + s.h - bh]);
    if (s.valueLabels) {
      d.text([x + bw / 2, s.y + s.h - bh - 6], String(v), { size: 13, at: at + 0.9 + i * 0.25, dur: 0.2 });
    }
    d.text([x + bw / 2, s.y + s.h + 15], s.labels[i] ?? '', { size: 12, stroke: 1, at: at + 0.4, dur: 0.2 });
  });
  return tops;
}

/** Tally marks for `n`: groups of five (four strokes crossed by a fifth). Returns the width used. */
export function tally(d: Draw, x: number, y: number, n: number, o: { at?: number; height?: number } = {}): number {
  const h = o.height ?? 18;
  const at = o.at ?? d.t;
  let cx = x;
  let drawn = 0;
  while (drawn < n) {
    const inGroup = Math.min(5, n - drawn);
    const strokes = Math.min(inGroup, 4);
    for (let i = 0; i < strokes; i++) {
      d.line([cx + i * 5, y], [cx + i * 5, y + h], { role: 'ink', stroke: 2, at: at + (drawn + i) * 0.1, dur: 0.1 });
    }
    if (inGroup === 5) {
      d.line([cx - 3, y + h - 3], [cx + 3 * 5 + 3, y + 3], { role: 'accent', stroke: 2, at: at + (drawn + 4) * 0.1, dur: 0.1 });
    }
    cx += 4 * 5 + 10;
    drawn += inGroup;
  }
  return cx - x;
}

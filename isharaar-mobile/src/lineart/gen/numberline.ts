import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

export interface NumberLineSpec {
  /** Lowest and highest value drawn. */
  min: number;
  max: number;
  /** Distance between ticks (default 1). */
  step?: number;
  /** Scene x of the line's ends and scene y of the line. */
  x0?: number;
  x1?: number;
  y?: number;
  /** Label every n-th tick (default 1). */
  labelEvery?: number;
  /** How a tick value is written (default: the number, with a true minus sign). */
  label?: (v: number) => string | Bi;
  at?: number;
  /** Arrow heads at both ends (an unending line). */
  arrows?: boolean;
  tickHeight?: number;
  size?: number;
}

export interface NumberLine {
  /** Scene point of value `v`, on the line. */
  at(v: number): Pt;
  y: number;
  x0: number;
  x1: number;
  min: number;
  max: number;
}

/** Writes a number with a true minus sign (−3), the way the textbook does. */
export const signed = (v: number): string => (v < 0 ? `−${Math.abs(v)}` : String(v));

/** Draws a number line with ticks and labels; returns a mapper from value to scene point. */
export function numberLine(d: Draw, spec: NumberLineSpec): NumberLine {
  const { min, max, step = 1, x0 = 28, x1 = 292, y = 130, labelEvery = 1, at = d.t, tickHeight = 8, size = 14 } = spec;
  const scale = (x1 - x0) / (max - min);
  const pos = (v: number): Pt => [x0 + (v - min) * scale, y];
  d.line([x0 - (spec.arrows ? 6 : 0), y], [x1 + (spec.arrows ? 6 : 0), y], { role: 'ink', stroke: 2.5, at, dur: 0.6 });
  if (spec.arrows) {
    d.path([[x0 + 2, y - 5], [x0 - 6, y], [x0 + 2, y + 5]], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
    d.path([[x1 - 2, y - 5], [x1 + 6, y], [x1 - 2, y + 5]], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  }
  const count = Math.round((max - min) / step);
  for (let i = 0; i <= count; i++) {
    const v = min + i * step;
    const [x] = pos(v);
    d.line([x, y - tickHeight / 2], [x, y + tickHeight / 2], { role: 'ink', stroke: 2, at: at + 0.3 + i * 0.03, dur: 0.15 });
    if (i % labelEvery === 0) {
      d.text([x, y + tickHeight / 2 + size + 2], spec.label ? spec.label(v) : signed(v), { size, stroke: 1, at: at + 0.4 + i * 0.03, dur: 0.2 });
    }
  }
  return { at: pos, y, x0, x1, min, max };
}

/** A marker on the line with an optional label above it. */
export function markValue(d: Draw, nl: NumberLine, v: number, o: Opts & { label?: string | Bi; above?: number } = {}): void {
  const [x, y] = nl.at(v);
  d.circle([x, y], o.r ?? 6, { role: o.role ?? 'accent', fill: o.role ?? 'accent', fillOpacity: 1, stroke: 1, at: o.at ?? d.t, dur: 0.25 });
  if (o.label !== undefined) {
    d.text([x, y - (o.above ?? 16)], o.label, { size: 16, role: o.role ?? 'accent', at: (o.at ?? d.t) + 0.1, dur: 0.2 });
  }
}

/**
 * An arched jump from value `from` to value `to` with an arrow head and a label. It arches above the
 * line when jumping right and below it when jumping left, so a run of jumps in both directions never collide.
 */
export function jump(d: Draw, nl: NumberLine, from: number, to: number, o: Opts & { label?: string | Bi; height?: number } = {}): void {
  const a = nl.at(from);
  const b = nl.at(to);
  const dir = to >= from ? 1 : -1;
  const height = o.height ?? Math.min(34, Math.max(14, Math.abs(b[0] - a[0]) * 0.45));
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.7;
  const role = o.role ?? 'primary';
  const path: Pt[] = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    return [a[0] + (b[0] - a[0]) * t, a[1] - dir * height * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(path, { role, stroke: 3, at, dur });
  const tip = b;
  const prev = path[18] ?? a;
  const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
  const head = (da: number): Pt => [tip[0] - 9 * Math.cos(ang + da), tip[1] - 9 * Math.sin(ang + da)];
  d.path([head(0.5), tip, head(-0.5)], { role, stroke: 3, at: at + dur - 0.1, dur: 0.15 });
  if (o.label !== undefined) {
    d.text([(a[0] + b[0]) / 2, a[1] - dir * (height + 6) + (dir < 0 ? 14 : 0)], o.label, { size: 15, role, at: at + dur, dur: 0.2 });
  }
}

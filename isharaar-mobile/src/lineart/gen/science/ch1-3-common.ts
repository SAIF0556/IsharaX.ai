/**
 * Small drawing and writing helpers shared by Class 6 Science chapters 1 to 3 (picture lessons and
 * chapter games). Pure geometry on a `Draw`; no shared kit file is changed.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { glyph, thing, type Glyph, type ThingName } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A label (size 14 unless given), centred on `p` horizontally; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

/** A straight arrow from `a` to `b` with a small open head. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.4;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const l: Pt = [b[0] - h * Math.cos(ang - 0.45), b[1] - h * Math.sin(ang - 0.45)];
  const r: Pt = [b[0] - h * Math.cos(ang + 0.45), b[1] - h * Math.sin(ang + 0.45)];
  d.line(a, b, { stroke: 2.5, ...o, at, dur });
  d.path([l, b, r], { stroke: 2.5, ...o, at: at + dur, dur: 0.2 });
}

/** A labelled box (a step of a process); returns its centre. */
export function box(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: Opts & { size?: number } = {}): Pt {
  const at = o.at ?? d.t;
  const size = o.size ?? 13;
  d.rect([x, y], [x + w, y + h], { stroke: 2, role: o.role ?? 'ink', fill: o.fill, fillOpacity: o.fillOpacity, dash: o.dash, at, dur: 0.4, hideAt: o.hideAt });
  d.text([x + w / 2, y + h / 2 + size * 0.35], text, { size, at: at + 0.3, hideAt: o.hideAt });
  return [x + w / 2, y + h / 2];
}

/** A thought or speech bubble with a big "?" (a question being asked). */
export function questionMark(d: Draw, c: Pt, o: Opts & { r?: number } = {}): void {
  const r = o.r ?? 16;
  d.circle(c, r, { role: 'accent', stroke: 2.5, at: o.at, hideAt: o.hideAt });
  d.text([c[0], c[1] + r * 0.45], '?', { size: Math.max(14, r * 1.3), role: 'accent', at: (o.at ?? d.t) + 0.2, hideAt: o.hideAt });
}

/** One entry of a row: a kit thing or your own glyph, with a label under it. */
export interface RowEntry {
  name?: ThingName;
  g?: Glyph;
  text: Bi;
  size?: number;
}

/**
 * Things in a row, evenly spaced between `x0` and `x1`, centred on `y`, each labelled underneath.
 * They appear one after another, `every` seconds apart, from the Draw's cursor.
 */
export function row(d: Draw, entries: readonly RowEntry[], y: number, o: { x0?: number; x1?: number; size?: number; every?: number; labelGap?: number; textSize?: number } = {}): Pt[] {
  const x0 = o.x0 ?? 50;
  const x1 = o.x1 ?? 270;
  const every = o.every ?? 0.5;
  const start = d.t;
  const n = entries.length;
  const out: Pt[] = [];
  entries.forEach((e, i) => {
    const x = n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1);
    const size = e.size ?? o.size ?? 18;
    const at = start + i * every;
    if (e.g) {
      glyph(d, e.g, { at: [x, y], size, start: at });
    } else if (e.name) {
      thing(d, e.name, { at: [x, y], size, start: at });
    }
    d.text([x, y + size + (o.labelGap ?? 16)], e.text, { size: o.textSize ?? 13, at: at + 0.3 });
    out.push([x, y]);
  });
  d.t = start + n * every;
  return out;
}

/**
 * A quick check whose right answer is `right`, shown among `wrong` (plausible mistakes); `slot` is where
 * the right one sits in the list, so answers do not always come first.
 */
export function ask(question: Bi, right: Bi, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { question, options, answer: options.indexOf(right), why };
}

/** A tick (a "yes" mark that is a shape, not only a colour). */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 7, c[1]], [c[0] - 2, c[1] + 6], [c[0] + 8, c[1] - 7]], { role: 'primary', stroke: 3.5, ...o });
}

/** A cross (a "no" mark). */
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  d.line([c[0] - 6, c[1] - 6], [c[0] + 6, c[1] + 6], { role: 'accent', stroke: 3.5, ...o });
  d.line([c[0] + 6, c[1] - 6], [c[0] - 6, c[1] + 6], { role: 'accent', stroke: 3.5, ...o });
}

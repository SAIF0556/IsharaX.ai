/**
 * Pictures for Class 1 Maths chapter 6, Vegetable Farm: adding and subtracting up to 20 with baskets, a ginladi
 * (bead frame), hops on a number strip, ten frames, and story pictures (the potter's diyas, seats in a bus). Every
 * count is an argument, so the picture and the caption agree. Our own drawings, after the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, thing } from '@/lineart/gen/figures';
import { BEAD, bi, CHILD_FACE, ringAround } from '@/lineart/gen/class1/maths/kit';
import { tenFrame } from '@/lineart/gen/class1/maths/pictures4';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Ginladi: a bead frame with two wires of 10.

const beadAt = (i: number): Pt => [48 + 25 * (i % 10), 86 + 52 * Math.floor(i / 10)];

/** A ginladi with `a` gold beads; then `b` green beads join one by one, each with its count. */
export function ginladiPicture(d: Draw, a: number, b: number, o: { total?: boolean } = {}): void {
  d.rect([24, 54], [296, 180], { role: 'ink', stroke: 3 });
  d.line([24, 86], [296, 86], { role: 'ink', stroke: 1.5 });
  d.line([24, 138], [296, 138], { role: 'ink', stroke: 1.5 });
  d.after(0.3);
  for (let i = 0; i < a; i += 1) {
    glyph(d, BEAD, { at: beadAt(i), size: 11, start: d.t + 0.04 * i });
  }
  d.after(0.04 * a + 0.4);
  d.text([160, 40], String(a), { size: 18, role: 'accent' });
  for (let k = 0; k < b; k += 1) {
    const p = beadAt(a + k);
    const t = d.t + 0.5 * k;
    d.circle(p, 10, { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.55, at: t, dur: 0.2 });
    if (o.total !== false) {
      d.text([p[0], p[1] + 27], String(a + k + 1), { size: 12, role: 'primary', at: t + 0.1 });
    }
  }
  d.after(0.5 * b + 0.3);
  if (o.total !== false) {
    d.text([160, 214], `${a} + ${b} = ${a + b}`, { size: 22, role: 'primary' });
    d.after(0.6);
  }
}

// ---------------------------------------------------------------------------------------------------
// Number strip with hops.

/**
 * A number strip from `lo` to `hi` and one or more hops: from `from`, `steps` hops forward (or back). Each landing is
 * ringed and labelled with `label`, if given.
 */
export function stripHopsPicture(d: Draw, lo: number, hi: number, hops: readonly { from: number; steps: number; back?: boolean }[], o: { sums?: boolean } = {}): void {
  const n = hi - lo + 1;
  const w = Math.min(26, 296 / n);
  const x0 = 160 - (w * n) / 2;
  const x = (v: number) => x0 + w * (v - lo + 0.5);
  for (let v = lo; v <= hi; v += 1) {
    d.rect([x(v) - w / 2, 120], [x(v) + w / 2, 144], { role: 'ink', stroke: 1.5 });
    d.text([x(v), 137], String(v), { size: 12 });
  }
  d.after(0.5);
  hops.forEach((h, j) => {
    const dir = h.back ? -1 : 1;
    const y = j === 0 ? 114 : 150;
    const up = j === 0 ? -1 : 1;
    for (let k = 0; k < h.steps; k += 1) {
      const a = x(h.from + dir * k);
      const b = x(h.from + dir * (k + 1));
      d.path(
        Array.from({ length: 9 }, (_, i) => [a + ((b - a) * i) / 8, y + up * 14 * Math.sin((Math.PI * i) / 8)] as Pt),
        { role: j === 0 ? 'primary' : 'accent', stroke: 2, at: d.t + 0.3 * k, dur: 0.25 },
      );
    }
    d.after(0.3 * h.steps + 0.3);
    const land = h.from + dir * h.steps;
    ringAround(d, [x(land), 132], 15, { role: j === 0 ? 'primary' : 'accent' });
    if (o.sums) {
      d.text([160, j === 0 ? 60 : 206], `${h.from} ${h.back ? '−' : '+'} ${h.steps} = ${land}`, { size: 22, role: j === 0 ? 'primary' : 'accent' });
    }
    d.after(0.5);
  });
}

// ---------------------------------------------------------------------------------------------------
// Ten frames.

/** Two ten frames with `total` counters; then the last `gone` are crossed out one by one. */
export function framesTakeAwayPicture(d: Draw, total: number, gone: number, o: { result?: boolean } = {}): void {
  const cell = 26;
  const frameX = [24, 166];
  tenFrame(d, frameX[0] ?? 24, 70, Math.min(10, total), { cell });
  tenFrame(d, frameX[1] ?? 166, 70, Math.max(0, total - 10), { cell, role: 'primary' });
  const centre = (i: number): Pt => {
    const f = Math.floor(i / 10);
    const k = i % 10;
    return [(frameX[f] ?? 24) + cell * ((k % 5) + 0.5), 70 + cell * (Math.floor(k / 5) + 0.5)];
  };
  for (let j = 0; j < gone; j += 1) {
    const [cx, cy] = centre(total - 1 - j);
    const t = d.t + 0.35 * j;
    d.line([cx - 9, cy - 9], [cx + 9, cy + 9], { role: 'ink', stroke: 3, at: t, dur: 0.15 });
    d.line([cx + 9, cy - 9], [cx - 9, cy + 9], { role: 'ink', stroke: 3, at: t + 0.1, dur: 0.15 });
  }
  d.after(0.35 * gone + 0.4);
  if (o.result) {
    d.text([160, 176], bi(`${gone} crossed out`, `${gone} कटीं`), { size: 16 });
    d.after(0.3);
    d.text([160, 214], `${total} − ${gone} = ${total - gone}`, { size: 22, role: 'primary' });
    d.after(0.6);
  }
}

/** Gauri's way: 12 + 6 is 10 + 2 + 6, which is 10 + 8. */
export function makeTenFirstPicture(d: Draw, a: number, b: number): void {
  tenFrame(d, 24, 50, 10, { cell: 26 });
  tenFrame(d, 166, 50, a - 10, { cell: 26, more: b });
  d.text([160, 150], `${a} + ${b}`, { size: 18 });
  d.after(0.5);
  d.text([160, 180], `10 + ${a - 10} + ${b}`, { size: 18 });
  d.after(0.5);
  d.text([160, 214], `10 + ${a - 10 + b} = ${a + b}`, { size: 22, role: 'primary' });
  d.after(0.6);
}

// ---------------------------------------------------------------------------------------------------
// Story pictures.

/** The potter: `start` diyas, `sold` go to the buyer's side, then `made` new ones appear. */
export function potterPicture(d: Draw, start: number, sold: number, made: number): void {
  const keep = start - sold;
  const spot = (i: number): Pt => [30 + 28 * (i % 6), 76 + 44 * Math.floor(i / 6)];
  const soldSpot = (i: number): Pt => [246 + 30 * (i % 2), 66 + 30 * Math.floor(i / 2)];
  d.line([212, 40], [212, 180], { role: 'grid', stroke: 2, dash: true });
  d.text([270, 200], bi('sold', 'बेचे'), { size: 15, role: 'accent' });
  for (let i = 0; i < start; i += 1) {
    const goes = i >= keep;
    const from = spot(i);
    const to = soldSpot(i - keep);
    thing(d, 'diya', { at: from, size: 11, start: d.t + 0.06 * i, move: goes ? { at: d.t + 1 + 0.3 * (i - keep), dur: 0.5, translate: [to[0] - from[0], to[1] - from[1]] } : undefined });
  }
  d.after(1 + 0.3 * sold + 0.6);
  for (let k = 0; k < made; k += 1) {
    thing(d, 'diya', { at: spot(keep + k), size: 11, start: d.t + 0.35 * k });
  }
  d.after(0.35 * made + 0.4);
  d.text([110, 200], `${start} − ${sold} + ${made} = ${keep + made}`, { size: 18, role: 'primary' });
  d.after(0.6);
}

/** Seats in a bus: `seats` in all, `filled` already have a child. */
export function seatsPicture(d: Draw, seats: number, filled: number): void {
  const cols = Math.ceil(seats / 2);
  const w = Math.min(30, 270 / cols);
  const x0 = 160 - (w * cols) / 2;
  d.rect([x0 - 10, 60], [x0 + w * cols + 10, 150], { role: 'ink', stroke: 3, fill: 'accent', fillOpacity: 0.2 });
  for (let i = 0; i < seats; i += 1) {
    const cx = x0 + w * ((i % cols) + 0.5);
    const cy = 84 + 42 * Math.floor(i / cols);
    d.rect([cx - w / 2 + 3, cy - 14], [cx + w / 2 - 3, cy + 14], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.9 });
    if (i < filled) {
      glyph(d, CHILD_FACE, { at: [cx, cy], size: 10, start: d.t + 0.08 * i });
    }
  }
  d.after(0.08 * filled + 0.5);
  d.text([160, 186], bi(`${filled} sitting, ${seats - filled} empty`, `${filled} बैठे, ${seats - filled} ख़ाली`), { size: 17, role: 'primary' });
  d.after(0.3);
  d.text([160, 220], `${seats} − ${filled} = ${seats - filled}`, { size: 20, role: 'primary' });
  d.after(0.6);
}

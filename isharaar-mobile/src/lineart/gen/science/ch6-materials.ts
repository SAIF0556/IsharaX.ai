/**
 * Drawing helpers for Class 6 Science chapter 6 (हमारे आस-पास की सामग्री): a glass with a water level,
 * dissolving and settling grains, shine marks, a pan balance, a bottle with a label, tick and cross.
 * Pure geometry, deterministic, roles not colours. Used by `lineart/lessons/science/ch6.ts` and the games.
 */
import type { Draw } from '@/lineart/draw';
import type { Move, Pt, Role } from '@/lineart/scene';

export { arrow, label } from '@/lineart/gen/science/ch4-magnets';

/** A drinking glass (tumbler), its base centred on x at y. `level` is how full it is, 0 to 1. */
export function glass(d: Draw, x: number, y: number, w: number, h: number, o: { level?: number; at?: number; role?: Role; move?: Move } = {}): { top: number; waterY: number } {
  const at = o.at ?? d.t;
  const level = o.level ?? 0;
  const topW = w;
  const botW = w * 0.75;
  const top = y - h;
  d.path([[x - topW / 2, top], [x - botW / 2, y], [x + botW / 2, y], [x + topW / 2, top]], { at, stroke: 3, role: o.role, move: o.move });
  const waterY = y - h * level;
  if (level > 0) {
    const half = (botW + (topW - botW) * level) / 2;
    d.line([x - half, waterY], [x + half, waterY], { at: at + 0.1, stroke: 2.5, role: 'primary', move: o.move });
    d.line([x - half * 0.7, waterY + 6], [x + half * 0.7, waterY + 6], { at: at + 0.15, stroke: 1.5, role: 'primary', move: o.move });
  }
  return { top, waterY };
}

/** `n` small grains scattered in a box; deterministic. */
export function grains(d: Draw, box: { x: number; y: number; w: number; h: number }, n: number, o: { at?: number; r?: number; hideAt?: number; fill?: boolean; move?: Move } = {}): void {
  for (let i = 0; i < n; i++) {
    const fx = (Math.sin(i * 12.9898 + 1.3) * 43758.5453) % 1;
    const fy = (Math.sin(i * 78.233 + 2.7) * 24634.6345) % 1;
    const px = box.x + Math.abs(fx) * box.w;
    const py = box.y + Math.abs(fy) * box.h;
    d.circle([px, py], o.r ?? 2, { at: o.at, hideAt: o.hideAt, move: o.move, stroke: 1.5, fill: o.fill === false ? undefined : 'ink', fillOpacity: 1, dur: 0.1 });
  }
}

/** Short rays around a point: "it shines". */
export function shine(d: Draw, c: Pt, r: number, o: { at?: number; hideAt?: number } = {}): void {
  for (let k = 0; k < 4; k++) {
    const a = -Math.PI / 4 + (k * Math.PI) / 2;
    d.line([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], [c[0] + (r + 8) * Math.cos(a), c[1] + (r + 8) * Math.sin(a)], { at: o.at, hideAt: o.hideAt, stroke: 2.5, role: 'accent', dur: 0.2 });
  }
}

/** A tick mark. */
export function tick(d: Draw, c: Pt, at?: number): void {
  d.path([[c[0] - 8, c[1]], [c[0] - 2, c[1] + 7], [c[0] + 9, c[1] - 8]], { role: 'primary', stroke: 3.5, at });
}

/** A cross mark. */
export function cross(d: Draw, c: Pt, r: number, at?: number): void {
  d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 3, at });
  d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 3, at });
}

/**
 * A pan balance centred at x with its post on y. `tilt` is the beam angle in units of height: negative lowers the
 * LEFT pan, positive lowers the right pan (0 = level). Returns the two pan centres (where to stand things).
 */
export function balance(d: Draw, x: number, y: number, tilt: number, o: { at?: number; arm?: number } = {}): { left: Pt; right: Pt } {
  const at = o.at ?? d.t;
  const arm = o.arm ?? 80;
  const topY = y - 100;
  d.line([x, y], [x, topY], { at, stroke: 3 });
  d.line([x - 24, y], [x + 24, y], { at, stroke: 3 });
  const l: Pt = [x - arm, topY + tilt];
  const r: Pt = [x + arm, topY - tilt];
  d.line(l, r, { at, stroke: 3 });
  d.circle([x, topY], 4, { at, stroke: 2.5, fill: 'ink', fillOpacity: 1 });
  const pan = (p: Pt): Pt => {
    d.line(p, [p[0] - 22, p[1] + 34], { at, stroke: 1.5 });
    d.line(p, [p[0] + 22, p[1] + 34], { at, stroke: 1.5 });
    d.path([[p[0] - 28, p[1] + 34], [p[0] + 28, p[1] + 34]], { at, stroke: 3 });
    return [p[0], p[1] + 34];
  };
  return { left: pan(l), right: pan(r) };
}

/** A water bottle with a label band, standing on y. */
export function bottle(d: Draw, x: number, y: number, h: number, o: { at?: number; text?: string } = {}): void {
  const at = o.at ?? d.t;
  const w = h * 0.36;
  d.path([[x - w * 0.2, y - h], [x - w * 0.2, y - h * 0.82], [x - w / 2, y - h * 0.7], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h * 0.7], [x + w * 0.2, y - h * 0.82], [x + w * 0.2, y - h], [x - w * 0.2, y - h]], { at, stroke: 3 });
  d.rect([x - w / 2, y - h * 0.5], [x + w / 2, y - h * 0.22], { at: at + 0.1, stroke: 2 });
  if (o.text) {
    d.text([x, y - h * 0.3], o.text, { at: at + 0.2, size: 11 });
  }
}

/** A sample tile: a box with a word in it. */
export function tile(d: Draw, c: Pt, w: number, h: number, text: string | { en: string; hi: string }, o: { at?: number; role?: Role; size?: number } = {}): void {
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { at: o.at, stroke: 2.5, role: o.role });
  d.text([c[0], c[1] + (o.size ?? 13) / 3], text, { at: o.at, size: o.size ?? 13 });
}

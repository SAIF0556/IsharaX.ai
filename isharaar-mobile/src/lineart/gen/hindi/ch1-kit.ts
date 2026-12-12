/**
 * Small drawing helpers shared by the Class 6 Hindi picture lessons (chapters 1 to 4): a bilingual label,
 * a labelled card, a speech bubble and an arrow. Pure geometry on top of `Draw`, no randomness.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

export const b = (en: string, hi: string): Bi => ({ en, hi });

/** A centred label (size 14 by default). */
export function lab(d: Draw, at: Pt, text: Bi, o: Opts = {}): Draw {
  return d.text(at, text, { size: 14, ...o });
}

/** A rounded-feeling card (rectangle) with a label inside, `w` wide and `h` high, centred on `at`. */
export function card(d: Draw, at: Pt, w: number, h: number, text: Bi, o: Opts = {}): Draw {
  const { size, ...rest } = o;
  d.rect([at[0] - w / 2, at[1] - h / 2], [at[0] + w / 2, at[1] + h / 2], { role: 'tint', ...rest });
  return d.text([at[0], at[1] + (size ?? 14) * 0.35], text, { size: size ?? 14, ...rest, role: 'ink' });
}

/** A line with an arrow head at `to`. */
export function arrow(d: Draw, from: Pt, to: Pt, o: Opts = {}): Draw {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const h = 8;
  d.line(from, to, o);
  d.line(to, [to[0] - h * Math.cos(a - 0.5), to[1] - h * Math.sin(a - 0.5)], o);
  d.line(to, [to[0] - h * Math.cos(a + 0.5), to[1] - h * Math.sin(a + 0.5)], o);
  return d;
}

/** A speech bubble: a box centred on `at` with the words inside and a small tail pointing to `tail`. */
export function bubble(d: Draw, at: Pt, w: number, h: number, text: Bi, tail: Pt, o: Opts = {}): Draw {
  const x0 = at[0] - w / 2;
  const x1 = at[0] + w / 2;
  const y0 = at[1] - h / 2;
  const y1 = at[1] + h / 2;
  const tx = Math.min(Math.max(tail[0], x0 + 10), x1 - 10);
  d.poly([[x0, y0], [x1, y0], [x1, y1], [tx + 6, y1], tail, [tx - 6, y1], [x0, y1]], { role: 'accent', ...o });
  d.text([at[0], at[1] + 5], text, { size: 14, ...o, role: 'ink' });
  return d;
}

/** A simple face (circle, two eyes, a mouth): `mood` -1 sad, 0 plain, 1 happy, 2 surprised. */
export function face(d: Draw, at: Pt, r: number, mood: -1 | 0 | 1 | 2, o: Opts = {}): Draw {
  d.circle(at, r, o);
  const ex = r * 0.38;
  const ey = at[1] - r * 0.2;
  d.circle([at[0] - ex, ey], r * 0.08, { ...o, fill: 'ink' });
  d.circle([at[0] + ex, ey], r * 0.08, { ...o, fill: 'ink' });
  const my = at[1] + r * 0.45;
  if (mood === 1) {
    d.path([[at[0] - r * 0.45, my - r * 0.15], [at[0] - r * 0.2, my + r * 0.1], [at[0] + r * 0.2, my + r * 0.1], [at[0] + r * 0.45, my - r * 0.15]], o);
  } else if (mood === -1) {
    d.path([[at[0] - r * 0.4, my + r * 0.12], [at[0] - r * 0.15, my - r * 0.1], [at[0] + r * 0.15, my - r * 0.1], [at[0] + r * 0.4, my + r * 0.12]], o);
  } else if (mood === 2) {
    d.circle([at[0], my], r * 0.16, o);
  } else {
    d.line([at[0] - r * 0.3, my], [at[0] + r * 0.3, my], o);
  }
  return d;
}

/** A row of `n` x positions centred in 320, `gap` apart. */
export function xs(n: number, gap: number, centre = 160): number[] {
  return Array.from({ length: n }, (_, i) => centre + (i - (n - 1) / 2) * gap);
}

/** One wavy line from x0 to x1 around height y. */
export function waves(d: Draw, y: number, x0: number, x1: number, amp = 5, o: Opts = {}): Draw {
  const pts: Pt[] = [];
  const n = Math.max(2, Math.round((x1 - x0) / 5));
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    pts.push([x, y + amp * Math.sin((i / n) * Math.PI * 2 * ((x1 - x0) / 40))]);
  }
  return d.path(pts, o);
}

/** A heart outline of half-width `r` centred on `at`. */
export function heart(d: Draw, at: Pt, r: number, o: Opts = {}): Draw {
  const pts: Pt[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = (i / 24) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([at[0] + (x / 17) * r, at[1] - (y / 17) * r]);
  }
  return d.poly(pts, o);
}

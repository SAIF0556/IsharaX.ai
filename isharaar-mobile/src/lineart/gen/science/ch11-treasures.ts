/**
 * Glyphs for Class 6 Science chapter 11 (प्रकृति की अमूल्य संपदा): a paper firki, a windmill, a tap, a
 * water tank, a stepwell, solar things, chillies, an earthworm, stone tools, a phone, a fuel pump,
 * vehicles, a gas cylinder, a bulb and a chair. Each is a `Glyph` (a -1..1 box, y down) for
 * `glyph(d, g, { at, size })`. Only chapter 11's lessons and games import this file.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** The four blades of a paper firki (pinwheel), centred on the box: turn it with a `move.rotate`. */
export const firkiBlades: Glyph = p => {
  [0, 90, 180, 270].forEach(deg => {
    const r = (deg * Math.PI) / 180;
    const rot = (q: Pt): Pt => [q[0] * Math.cos(r) - q[1] * Math.sin(r), q[0] * Math.sin(r) + q[1] * Math.cos(r)];
    p.line([rot([0, 0]), rot([0.15, -0.95]), rot([0.75, -0.75])], 'accent', 2.5, true, 'accent');
  });
  p.ring([0, 0], 0.08, 'ink', 2, true);
};

/** Windmill blades (three long arms) centred on the box: turn them with a `move.rotate`. */
export const windBlades: Glyph = p => {
  [0, 120, 240].forEach(deg => {
    const r = ((deg - 90) * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    p.line([[0.08 * -s, 0.08 * c], [c, s], [0.08 * s + 0.15 * c, -0.08 * c + 0.15 * s]], 'ink', 2.5, true);
  });
  p.ring([0, 0], 0.08, 'ink', 2, true);
};

/** A windmill tower: a tall thin trapezium, its top at y = -1 (the hub goes there). */
export const windTower: Glyph = p => {
  p.line([[-0.06, -1], [0.06, -1], [0.16, 1], [-0.16, 1]], 'ink', 2.5, true);
};

/** A tap on a pipe coming from the left. */
export const tap: Glyph = p => {
  p.line([[-1, -0.5], [0.2, -0.5], [0.45, -0.3], [0.45, 0.1]], 'ink', 3);
  p.line([[-1, -0.2], [0.1, -0.2], [0.15, 0.1]], 'ink', 3);
  p.line([[0.3, 0.1], [0.6, 0.1]], 'ink', 3);
  p.line([[-0.2, -0.5], [-0.2, -0.8], [-0.45, -0.8], [0.05, -0.8]], 'ink', 3);
};

/** A water tank with water in it. */
export const tank: Glyph = p => {
  p.line([[-0.9, -0.8], [0.9, -0.8], [0.9, 0.9], [-0.9, 0.9]], 'ink', 3, true);
  const w: Pt[] = Array.from({ length: 9 }, (_, i) => [-0.85 + i * 0.2125, -0.1 + 0.06 * Math.sin(i * 1.5)] as Pt);
  p.line(w, 'primary', 2.5);
};

/** A stepwell (bawri) cut into the ground: steps going down on both sides to water. */
export const stepwell: Glyph = p => {
  p.line([[-1, -0.9], [-0.8, -0.9], [-0.8, -0.55], [-0.6, -0.55], [-0.6, -0.2], [-0.4, -0.2], [-0.4, 0.15], [-0.2, 0.15], [-0.2, 0.5]], 'ink', 2.5);
  p.line([[1, -0.9], [0.8, -0.9], [0.8, -0.55], [0.6, -0.55], [0.6, -0.2], [0.4, -0.2], [0.4, 0.15], [0.2, 0.15], [0.2, 0.5]], 'ink', 2.5);
  p.line([[-0.2, 0.5], [-0.2, 0.95], [0.2, 0.95], [0.2, 0.5]], 'ink', 2.5);
  p.line([[-0.2, 0.6], [-0.1, 0.56], [0, 0.6], [0.1, 0.56], [0.2, 0.6]], 'primary', 2.5);
};

/** A solar panel: a tilted grid on a leg. */
export const solarPanel: Glyph = p => {
  p.line([[-1, 0.1], [0.6, -0.7], [1, -0.3], [-0.6, 0.5]], 'ink', 3, true, 'tint');
  p.line([[-0.47, -0.17], [-0.07, 0.23]], 'ink', 1.5);
  p.line([[0.07, -0.43], [0.47, -0.03]], 'ink', 1.5);
  p.line([[-0.8, 0.3], [0.8, -0.5]], 'ink', 1.5);
  p.line([[0, -0.1], [0, 1]], 'ink', 3);
  p.line([[-0.4, 1], [0.4, 1]], 'ink', 3);
};

/** A box-type solar cooker: a box with a pot inside and its mirror lid open. */
export const solarCooker: Glyph = p => {
  p.line([[-1, 0.1], [1, 0.1], [1, 0.9], [-1, 0.9]], 'ink', 3, true);
  p.line([[-1, 0.1], [-0.6, -1], [1, -0.3], [1, 0.1]], 'ink', 2.5, false);
  p.line([[-0.75, -0.45], [0.7, -0.2]], 'grid', 1.5);
  p.line([[-0.35, 0.1], [-0.3, 0.55], [0.3, 0.55], [0.35, 0.1]], 'ink', 2.5);
};

/** A chilli pod. */
export const chilli: Glyph = p => {
  p.line([...arc([0.2, -1.4], 1.9, 105, 150, 8), ...arc([0.2, -1.4], 1.55, 150, 105, 8)], 'accent', 2.5, true, 'accent');
  p.line([[-0.05, 0.4], [0.05, 0.42]], 'ink', 2);
  p.line([[0.6, 0.18], [0.75, 0.0], [0.95, 0.05]], 'primary', 2.5);
};

/** An earthworm: a wavy body with ring marks. */
export const earthworm: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => [-1 + i * 0.125, 0.25 * Math.sin(i * 0.8)] as Pt);
  p.line(pts, 'ink', 5);
  p.ring(pts[16] ?? [1, 0], 0.07, 'ink', 2, true);
};

/** A stone hand axe: a pointed teardrop with chipped faces. */
export const handAxe: Glyph = p => {
  p.line([[0, -1], [0.45, -0.3], [0.6, 0.4], [0.3, 0.95], [-0.3, 0.95], [-0.6, 0.4], [-0.45, -0.3]], 'ink', 3, true, 'tint');
  p.line([[0, -0.7], [0.2, -0.1], [-0.15, 0.3], [0.1, 0.75]], 'ink', 1.5);
  p.line([[-0.35, -0.1], [-0.15, 0.3]], 'ink', 1.5);
  p.line([[0.4, 0.3], [0.1, 0.75]], 'ink', 1.5);
};

/** A stone arrowhead with its notch. */
export const arrowHead: Glyph = p => {
  p.line([[0, -1], [0.5, 0.6], [0.2, 0.45], [0.2, 0.95], [-0.2, 0.95], [-0.2, 0.45], [-0.5, 0.6]], 'ink', 3, true, 'tint');
  p.line([[0, -0.6], [0, 0.3]], 'ink', 1.5);
};

/** A mobile phone. */
export const phone: Glyph = p => {
  p.line([[-0.5, -1], [0.5, -1], [0.5, 1], [-0.5, 1]], 'ink', 3, true);
  p.line([[-0.38, -0.78], [0.38, -0.78], [0.38, 0.62], [-0.38, 0.62]], 'grid', 2, true);
  p.ring([0, 0.81], 0.08, 'ink', 2);
};

/** A fuel pump with its hose and nozzle. */
export const fuelPump: Glyph = p => {
  p.line([[-0.7, -1], [0.3, -1], [0.3, 1], [-0.7, 1]], 'ink', 3, true);
  p.line([[-0.5, -0.75], [0.1, -0.75], [0.1, -0.25], [-0.5, -0.25]], 'grid', 2, true);
  p.line([[0.3, -0.6], [0.75, -0.55], [0.8, 0.3], [0.6, 0.4]], 'ink', 2.5);
  p.line([[-0.9, 1], [0.5, 1]], 'ink', 3);
};

/** A bus seen from the side. */
export const bus: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.4], [-1, 0.4]], 'ink', 3, true);
  [-0.8, -0.4, 0, 0.4].forEach(x => p.line([[x, -0.45], [x + 0.3, -0.45], [x + 0.3, -0.1], [x, -0.1]], 'ink', 1.5, true));
  p.line([[0.78, -0.45], [0.92, -0.45], [0.92, 0.25], [0.78, 0.25]], 'ink', 1.5, true);
  p.ring([-0.6, 0.48], 0.17, 'ink', 3);
  p.ring([0.6, 0.48], 0.17, 'ink', 3);
};

/** A bicycle. */
export const cycle: Glyph = p => {
  p.ring([-0.6, 0.35], 0.4, 'ink', 2.5);
  p.ring([0.6, 0.35], 0.4, 'ink', 2.5);
  p.line([[-0.6, 0.35], [-0.1, 0.35], [0.35, -0.25], [-0.25, -0.25], [-0.6, 0.35]], 'ink', 2.5);
  p.line([[-0.1, 0.35], [-0.3, -0.45], [-0.45, -0.45], [-0.1, -0.45]], 'ink', 2.5);
  p.line([[0.35, -0.25], [0.6, 0.35]], 'ink', 2.5);
  p.line([[0.35, -0.25], [0.3, -0.5], [0.45, -0.55]], 'ink', 2.5);
};

/** An LPG gas cylinder. */
export const cylinder: Glyph = p => {
  p.line([[-0.55, -0.6], [0.55, -0.6], [0.6, 0.9], [-0.6, 0.9]], 'ink', 3, true);
  p.line(arc([0, -0.6], 0.55, 180, 360, 10, 0.25), 'ink', 3);
  p.line([[-0.2, -0.85], [-0.2, -1], [0.2, -1], [0.2, -0.85]], 'ink', 2.5);
  p.line([[-0.6, 0.15], [0.6, 0.15]], 'grid', 2);
};

/** A lump of coal. */
export const coal: Glyph = p => {
  p.line([[-0.9, 0.2], [-0.5, -0.6], [0.2, -0.8], [0.8, -0.3], [0.9, 0.4], [0.3, 0.8], [-0.5, 0.7]], 'ink', 3, true, 'ink');
};

/** An electric bulb. */
export const bulb: Glyph = p => {
  p.line([...arc([0, -0.3], 0.6, 135, 405, 16), [0.25, 0.45], [-0.25, 0.45]], 'ink', 3, true);
  p.line([[-0.25, 0.6], [0.25, 0.6]], 'ink', 2.5);
  p.line([[-0.2, 0.75], [0.2, 0.75]], 'ink', 2.5);
  p.line([[-0.15, 0.1], [-0.08, -0.3], [0.08, -0.3], [0.15, 0.1]], 'accent', 2);
};

/** A chair (furniture). */
export const chair: Glyph = p => {
  p.line([[-0.5, -1], [-0.5, 1]], 'ink', 3);
  p.line([[-0.5, 0.05], [0.55, 0.05], [0.55, 1]], 'ink', 3);
  p.line([[-0.5, -0.6], [0, -0.6]], 'ink', 2);
};

/** A piece of gold ore: a rock with bright specks. */
export const goldRock: Glyph = p => {
  p.line([[-0.9, 0.4], [-0.6, -0.5], [0.1, -0.8], [0.8, -0.4], [0.9, 0.5], [0.1, 0.8]], 'ink', 3, true);
  ([[-0.3, 0], [0.3, -0.3], [0.2, 0.35]] as Pt[]).forEach(c => p.ring(c, 0.12, 'accent', 2, true));
};

/** A factory with a chimney. */
export const factory: Glyph = p => {
  p.line([[-1, 1], [-1, 0], [-0.5, -0.3], [-0.5, 0], [0, -0.3], [0, 0], [0.4, 0], [0.4, -1], [0.7, -1], [0.7, 1]], 'ink', 3, true);
};

/** A city building with lit windows (light at night). */
export const building: Glyph = p => {
  p.line([[-0.6, -1], [0.6, -1], [0.6, 1], [-0.6, 1]], 'ink', 3, true);
  for (let r = 0; r < 4; r++) {
    [-0.3, 0.15].forEach(x => p.line([[x, -0.8 + r * 0.45], [x + 0.2, -0.8 + r * 0.45], [x + 0.2, -0.55 + r * 0.45], [x, -0.55 + r * 0.45]], 'accent', 1.5, true, 'accent'));
  }
};

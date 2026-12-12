/**
 * Small drawing helpers shared by the Class 6 Vocational chapters 1 to 3 (labels, arrows, number badges,
 * and a few garden glyphs). Pure TypeScript; draws with the lesson kit's `Draw`.
 */
import type { Draw } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Pt, Role } from '@/lineart/scene';

/** A bilingual label (size 14 by default) centred on `p`. */
export function lab(d: Draw, p: Pt, en: string, hi: string, o: { size?: number; role?: Role; anchor?: 'start' | 'middle' | 'end'; at?: number } = {}): Draw {
  return d.text(p, { en, hi }, { size: 14, ...o });
}

/** A line from a to b with an arrow head at b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: { role?: Role; dash?: boolean; at?: number; dur?: number } = {}): Draw {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const p1: Pt = [b[0] - h * Math.cos(ang - 0.45), b[1] - h * Math.sin(ang - 0.45)];
  const p2: Pt = [b[0] - h * Math.cos(ang + 0.45), b[1] - h * Math.sin(ang + 0.45)];
  d.line(a, b, { role: 'accent', stroke: 2.5, ...o });
  d.path([p1, b, p2], { role: o.role ?? 'accent', stroke: 2.5, at: o.at, dur: o.dur });
  return d;
}

/** A circled step number. */
export function badge(d: Draw, p: Pt, n: number, o: { role?: Role; at?: number } = {}): Draw {
  d.circle(p, 11, { role: o.role ?? 'primary', fill: o.role ?? 'primary', fillOpacity: 0.15, stroke: 2.5, at: o.at });
  d.text([p[0], p[1] + 5], String(n), { size: 14, role: o.role ?? 'primary', at: o.at });
  return d;
}

/** A tick mark (right) or cross (wrong), never colour alone: the shape differs. */
export function tick(d: Draw, p: Pt, o: { at?: number } = {}): Draw {
  return d.path([[p[0] - 8, p[1]], [p[0] - 2, p[1] + 7], [p[0] + 9, p[1] - 8]], { role: 'primary', stroke: 3.5, at: o.at });
}
export function cross(d: Draw, p: Pt, o: { at?: number } = {}): Draw {
  d.line([p[0] - 7, p[1] - 7], [p[0] + 7, p[1] + 7], { role: 'accent', stroke: 3.5, at: o.at });
  d.line([p[0] + 7, p[1] - 7], [p[0] - 7, p[1] + 7], { role: 'accent', stroke: 3.5, at: o.at });
  return d;
}

/** A strip of soil (a garden bed seen from the side): ground line with short hatch marks. */
export function soil(d: Draw, x0: number, x1: number, y = 196, o: { at?: number } = {}): Draw {
  d.line([x0, y], [x1, y], { stroke: 3, at: o.at });
  for (let x = x0 + 8; x < x1 - 4; x += 14) {
    d.line([x, y + 6], [x + 5, y + 6], { role: 'tint', stroke: 2, at: o.at });
    d.line([x + 7, y + 13], [x + 12, y + 13], { role: 'tint', stroke: 2, at: o.at });
  }
  return d;
}

// --------------------------------------------------------------------------------------------------
// Garden glyphs in the -1..1 box (y down).

/** Garden trowel (खुरपी): handle on the left, pointed blade on the right. */
export const TROWEL: Glyph = p => {
  p.line([[-0.95, 0.65], [-0.3, 0.15]], 'ink', 5);
  p.line([[-0.3, 0.15], [0.05, -0.1]], 'ink', 2.5);
  p.line([[-0.05, 0.1], [0.2, -0.45], [0.95, -0.8], [0.7, -0.05], [0.15, 0.25]], 'primary', 2.5, true, 'primary');
};

/** Hand cultivator (हैंड कल्टीवेटर): handle with three curved prongs. */
export const CULTIVATOR: Glyph = p => {
  p.line([[-0.95, 0.7], [-0.25, 0.1]], 'ink', 5);
  p.line([[-0.25, 0.1], [0.05, -0.15]], 'ink', 2.5);
  p.line([[0.05, -0.15], [0.45, -0.65], [0.95, -0.8]], 'primary', 3);
  p.line([[0.05, -0.15], [0.55, -0.35], [0.95, -0.35]], 'primary', 3);
  p.line([[0.05, -0.15], [0.55, -0.05], [0.9, 0.1]], 'primary', 3);
};

/** Spade (फावड़ा): long handle with a flat blade. */
export const SPADE: Glyph = p => {
  p.line([[-0.2, -0.95], [-0.2, 0.0]], 'ink', 4);
  p.line([[-0.5, -0.95], [0.1, -0.95]], 'ink', 3);
  p.line([[-0.2, 0.0], [-0.55, 0.15], [-0.55, 0.65], [-0.2, 0.95], [0.15, 0.65], [0.15, 0.15], [-0.2, 0.0]], 'primary', 2.5, true, 'primary');
};

/** A garden glove (दस्ताना). */
export const GLOVE: Glyph = p => {
  p.line([[-0.5, 0.95], [-0.5, 0.15], [-0.55, -0.55], [-0.3, -0.6], [-0.25, -0.1], [-0.2, -0.85], [0.05, -0.9], [0.1, -0.1], [0.15, -0.8], [0.4, -0.8], [0.4, 0.0], [0.5, -0.5], [0.75, -0.45], [0.65, 0.3], [0.35, 0.95], [-0.5, 0.95]], 'primary', 2.5, true, 'primary');
  p.line([[-0.5, 0.65], [0.45, 0.65]], 'ink', 2.5);
};

/** Watering can (हजारा) with a rose on the spout. */
export const CAN: Glyph = p => {
  p.line([[-0.7, -0.3], [0.3, -0.3], [0.3, 0.8], [-0.7, 0.8]], 'primary', 2.5, true, 'primary');
  p.line([[0.3, 0.55], [0.85, -0.45]], 'ink', 3);
  p.line([[0.7, -0.7], [1.0, -0.6], [0.9, -0.2], [0.6, -0.3]], 'ink', 2.5, true);
  p.line([[-0.7, 0.0], [-1.0, 0.0], [-1.0, 0.55], [-0.7, 0.55]], 'ink', 2.5);
  p.line([[-0.55, -0.3], [-0.2, -0.65], [0.15, -0.3]], 'ink', 2.5);
};

/** A compost bin (कूड़ेदान) with holes at the bottom. */
export const BIN: Glyph = p => {
  p.line([[-0.7, -0.5], [0.7, -0.5], [0.55, 0.9], [-0.55, 0.9]], 'primary', 2.5, true);
  p.line([[-0.8, -0.5], [0.8, -0.5]], 'ink', 4);
  [-0.3, 0, 0.3].forEach(x => p.ring([x, 0.72], 0.05, 'ink', 2));
};

/** An earthworm (केंचुआ): a wavy line. */
export const WORM: Glyph = p => {
  p.line([[-0.95, 0.2], [-0.6, -0.2], [-0.25, 0.2], [0.1, -0.2], [0.45, 0.2], [0.8, -0.1]], 'accent', 4);
};

/** A plant label stake (सूचक-पत्र): a card on a stick. */
export const TAG: Glyph = p => {
  p.line([[0, -0.2], [0, 0.95]], 'ink', 3);
  p.line([[-0.8, -0.9], [0.8, -0.9], [0.8, -0.2], [-0.8, -0.2]], 'accent', 2.5, true);
  p.line([[-0.5, -0.65], [0.5, -0.65]], 'ink', 2);
  p.line([[-0.5, -0.45], [0.2, -0.45]], 'ink', 2);
};

/** A magnifying lens (आवर्धक लेंस). */
export const LENS: Glyph = p => {
  p.ring([-0.2, -0.2], 0.62, 'primary', 3.5);
  p.line([[0.25, 0.25], [0.95, 0.95]], 'ink', 6);
};

/** A notebook with lines (विवरणिका). */
export const NOTEBOOK: Glyph = p => {
  p.line([[-0.7, -0.95], [0.7, -0.95], [0.7, 0.95], [-0.7, 0.95]], 'primary', 2.5, true);
  p.line([[-0.45, -0.95], [-0.45, 0.95]], 'ink', 2);
  [-0.55, -0.25, 0.05, 0.35].forEach(y => p.line([[-0.25, y], [0.5, y]], 'ink', 2));
};

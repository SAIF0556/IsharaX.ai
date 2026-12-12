/**
 * Line-art glyphs for Class 6 Science chapter 1 (The Wonderful World of Science): a pen and its refill,
 * a pressure cooker, a bicycle wheel, a bulb and switch, a galaxy, a caterpillar, ice and steam.
 * Each draws in the -1..1 unit box (y down); place them with `glyph(d, g, { at, size })`.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** A pen lying flat, nib to the right. */
export const pen: Glyph = p => {
  p.line([[-0.95, -0.16], [0.55, -0.16], [0.55, 0.16], [-0.95, 0.16]], 'ink', 3, true);
  p.line([[0.55, -0.16], [0.95, 0], [0.55, 0.16]], 'ink', 3, true);
  p.line([[-0.6, -0.16], [-0.6, -0.34], [-0.1, -0.34], [-0.1, -0.16]], 'ink', 2.5);
};

/** A refill tube with ink up to `level` (0 to 1) of its length. */
export const refill =
  (level: number): Glyph =>
  p => {
    p.line([[-0.95, -0.1], [0.75, -0.1], [0.95, 0], [0.75, 0.1], [-0.95, 0.1]], 'ink', 2.5, true);
    if (level > 0) {
      const x = 0.75 - 1.7 * Math.min(1, level);
      p.line([[x, -0.05], [0.75, -0.05], [0.75, 0.05], [x, 0.05]], 'primary', 2, true, 'primary');
    }
  };

/** A pressure cooker on a ring of a stove; `spill` adds dal running down its side. */
export const cooker =
  (spill: boolean): Glyph =>
  p => {
    p.line([[-0.7, -0.25], [0.7, -0.25], [0.65, 0.75], [-0.65, 0.75]], 'ink', 3, true);
    p.line([[-0.8, -0.25], [0.8, -0.25]], 'ink', 4);
    p.line([[0.8, -0.3], [1, -0.4]], 'ink', 4);
    p.line([[0, -0.25], [0, -0.55]], 'ink', 3);
    p.ring([0, -0.62], 0.1, 'ink', 2.5);
    if (spill) {
      p.line([[-0.55, -0.25], [-0.75, 0.1], [-0.7, 0.45]], 'accent', 3);
      p.line([[0.4, -0.25], [0.72, 0.05], [0.7, 0.35]], 'accent', 3);
    }
  };

/** A bicycle wheel with spokes; `flat` draws the tyre squashed on the ground. */
export const wheel =
  (flat: boolean): Glyph =>
  p => {
    if (flat) {
      p.line(arc([0, 0], 0.9, 160, 380, 16).concat([[0.85, 0.75], [-0.85, 0.75]]), 'ink', 4, true);
    } else {
      p.ring([0, 0], 0.9, 'ink', 4);
    }
    p.ring([0, 0], 0.12, 'ink', 2.5);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      p.line([[0.14 * Math.cos(a), 0.14 * Math.sin(a)], [0.72 * Math.cos(a), 0.72 * Math.sin(a)]], 'grid', 1.5);
    }
  };

/** An electric bulb; `on` adds rays around it. */
export const bulb =
  (on: boolean): Glyph =>
  p => {
    p.line(arc([0, -0.25], 0.55, 140, 400, 16).concat([[0.25, 0.35], [-0.25, 0.35]]), 'ink', 3, true);
    p.line([[-0.25, 0.35], [-0.25, 0.65], [0.25, 0.65], [0.25, 0.35]], 'ink', 3);
    p.line([[-0.25, 0.5], [0.25, 0.5]], 'ink', 2);
    p.line([[-0.1, 0.3], [-0.1, -0.2], [0.1, -0.35], [0.1, 0.3]], 'grid', 1.5);
    if (on) {
      [200, 240, 270, 300, 340].forEach(deg => {
        const a = (deg * Math.PI) / 180;
        p.line([[0.72 * Math.cos(a), -0.25 + 0.72 * Math.sin(a)], [0.98 * Math.cos(a), -0.25 + 0.98 * Math.sin(a)]], 'accent', 3);
      });
    }
  };

/** A wall switch. */
export const wallSwitch: Glyph = p => {
  p.line([[-0.6, -0.8], [0.6, -0.8], [0.6, 0.8], [-0.6, 0.8]], 'ink', 3, true);
  p.line([[-0.2, -0.35], [0.2, -0.35], [0.2, 0.35], [-0.2, 0.35]], 'ink', 2.5, true);
  p.line([[-0.2, 0], [0.2, -0.35]], 'ink', 2.5);
};

/** A spiral galaxy (मंदाकिनी). */
export const galaxy: Glyph = p => {
  const spiral = (turn: number): Pt[] =>
    Array.from({ length: 22 }, (_, i) => {
      const t = i / 21;
      const a = turn + t * 3.4;
      const r = 0.08 + 0.85 * t;
      return [r * Math.cos(a), 0.6 * r * Math.sin(a)] as Pt;
    });
  p.line(spiral(0), 'ink', 2.5);
  p.line(spiral(Math.PI), 'ink', 2.5);
  p.ring([0, 0], 0.1, 'accent', 2, true);
  [[-0.7, -0.6], [0.75, 0.55], [0.6, -0.7], [-0.8, 0.5]].forEach(c => p.ring(c as unknown as Pt, 0.04, 'accent', 2, true));
};

/** A caterpillar (इल्ली): a row of small rings with a head. */
export const caterpillar: Glyph = p => {
  for (let i = 0; i < 5; i++) {
    p.ring([-0.75 + i * 0.3, 0.45 - (i % 2) * 0.12], 0.17, 'primary', 2.5);
  }
  p.ring([0.78, 0.2], 0.2, 'ink', 2.5);
  p.line([[0.8, 0], [0.9, -0.2]], 'ink', 2);
};

/** Ice cubes. */
export const ice: Glyph = p => {
  p.line([[-0.8, -0.1], [-0.1, -0.1], [-0.1, 0.6], [-0.8, 0.6]], 'ink', 3, true);
  p.line([[-0.8, -0.1], [-0.55, -0.35], [0.15, -0.35], [-0.1, -0.1]], 'ink', 2.5);
  p.line([[0.15, -0.35], [0.15, 0.35], [-0.1, 0.6]], 'ink', 2.5);
  p.line([[0.25, 0.1], [0.85, 0.1], [0.85, 0.7], [0.25, 0.7]], 'ink', 3, true);
};

/** Wavy lines of steam rising. */
export const steam: Glyph = p => {
  [-0.45, 0, 0.45].forEach(x => {
    p.line(Array.from({ length: 9 }, (_, i) => [x + 0.12 * Math.sin(i * 1.2), 0.9 - i * 0.22] as Pt), 'grid', 2.5);
  });
};

/** A metal key. */
export const key: Glyph = p => {
  p.ring([-0.6, 0], 0.32, 'ink', 3);
  p.line([[-0.28, 0], [0.9, 0]], 'ink', 3);
  p.line([[0.6, 0], [0.6, 0.25]], 'ink', 3);
  p.line([[0.8, 0], [0.8, 0.3]], 'ink', 3);
};

/** A magnifying glass (looking closely, अवलोकन). */
export const lens: Glyph = p => {
  p.ring([-0.25, -0.25], 0.55, 'ink', 3);
  p.line([[0.15, 0.15], [0.85, 0.85]], 'ink', 5);
};

/**
 * Line-art glyphs for objects a figure holds and places it goes to. Each glyph is drawn in a unit box (x and y from -1 to 1,
 * y down) and scaled by `size`, so one description serves a ball in a hand and a tree in the background. Plain strokes only,
 * in the same style as the figure; pure geometry, no randomness. Cues are draft until a Deaf educator reviews them.
 */
import type { HeldObject, PlaceName } from '@/lineart/figure/schema';
import type { FrameItem, Pt, Role } from '@/lineart/scene';


const base = { closed: false, r: 0, text: '', size: 16, anchor: 'middle' as const, fillOpacity: 0, opacity: 1, noStroke: false, dash: false };

interface Pen {
  line: (pts: Pt[], role?: Role, stroke?: number, closed?: boolean, fill?: Role) => void;
  ring: (c: Pt, r: number, role?: Role, stroke?: number, filled?: boolean) => void;
}

type Draw = (p: Pen) => void;

/** Arc points from angle `a0` to `a1` (degrees, 0 = right, positive = clockwise on screen) around `c`. */
function arc(c: Pt, r: number, a0: number, a1: number, n = 12): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

const OBJECT_DRAW: Record<HeldObject, Draw> = {
  ball: p => {
    p.ring([0, 0], 1, 'ink', 3);
    p.line(arc([-1.6, 0], 1.25, -40, 40), 'ink', 2);
    p.line(arc([1.6, 0], 1.25, 140, 220), 'ink', 2);
  },
  bag: p => {
    p.line([[-0.8, -0.4], [-1, 1], [1, 1], [0.8, -0.4]], 'ink', 3, true);
    p.line(arc([0, -0.4], 0.55, 180, 360), 'ink', 3);
  },
  book: p => {
    p.line([[-1, -0.7], [0, -0.5], [1, -0.7], [1, 0.8], [0, 1], [-1, 0.8]], 'ink', 3, true);
    p.line([[0, -0.5], [0, 1]], 'ink', 2.5);
  },
  flower: p => {
    p.line([[0, -0.2], [0, 1]], 'primary', 3);
    p.line([[0, 0.6], [0.55, 0.3]], 'primary', 2.5);
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * (Math.PI / 180);
      p.ring([0.55 * Math.cos(a), -0.6 + 0.55 * Math.sin(a)], 0.38, 'ink', 2.5);
    }
    p.ring([0, -0.6], 0.22, 'accent', 2, true);
  },
  banana: p => {
    // A crescent: a long outer curve and a shorter inner curve back, closed, shaded lightly, with a stem.
    p.line([...arc([0, -0.6], 1.3, 28, 152, 14), ...arc([0, -0.95], 1.05, 150, 30, 14)], 'ink', 3, true, 'accent');
    p.line([[-1.15, 0.0], [-1.3, -0.3]], 'ink', 3.5);
  },
  glass: p => {
    p.line([[-0.8, -1], [-0.55, 1], [0.55, 1], [0.8, -1]], 'ink', 3);
    p.line([[-0.7, -0.2], [0.7, -0.2]], 'primary', 2.5);
  },
  basket: p => {
    p.line([[-1, -0.2], [-0.7, 1], [0.7, 1], [1, -0.2]], 'ink', 3, true);
    p.line(arc([0, -0.2], 1, 180, 360), 'ink', 3);
    p.line([[-0.85, 0.3], [0.85, 0.3]], 'ink', 2);
  },
  bell: p => {
    p.line([...arc([0, 0.1], 0.9, 180, 360), [0.9, 0.8], [-0.9, 0.8]], 'ink', 3, true);
    p.ring([0, 1], 0.2, 'ink', 2.5, true);
    p.line([[0, -0.8], [0, -1]], 'ink', 3);
  },
  food: p => {
    p.ring([0, 0], 0.9, 'accent', 3, true);
  },
};

const PLACE_DRAW: Record<PlaceName, Draw> = {
  // Places are drawn standing on y = 1 (the ground) so `size` is half their height.
  tree: p => {
    p.line([[-0.12, 1], [-0.12, 0.1]], 'ink', 4);
    p.line([[0.12, 1], [0.12, 0.1]], 'ink', 4);
    p.ring([0, -0.45], 0.7, 'ink', 3);
  },
  house: p => {
    p.line([[-0.8, 1], [-0.8, -0.1], [0.8, -0.1], [0.8, 1]], 'ink', 3.5);
    p.line([[-1, -0.1], [0, -0.9], [1, -0.1]], 'ink', 3.5);
    p.line([[-0.2, 1], [-0.2, 0.35], [0.25, 0.35], [0.25, 1]], 'ink', 3);
  },
  school: p => {
    p.line([[-1, 1], [-1, -0.2], [1, -0.2], [1, 1]], 'ink', 3.5);
    p.line([[-1.1, -0.2], [0, -0.8], [1.1, -0.2]], 'ink', 3.5);
    p.line([[-0.2, 1], [-0.2, 0.3], [0.25, 0.3], [0.25, 1]], 'ink', 3);
    p.line([[0, -0.8], [0, -1.2], [0.5, -1.05], [0, -0.9]], 'accent', 3);
    p.line([[-0.8, 0.0], [-0.5, 0.0], [-0.5, 0.35], [-0.8, 0.35]], 'ink', 2.5, true);
    p.line([[0.55, 0.0], [0.85, 0.0], [0.85, 0.35], [0.55, 0.35]], 'ink', 2.5, true);
  },
  table: p => {
    p.line([[-1, 0], [1, 0]], 'ink', 4);
    p.line([[-0.85, 0], [-0.85, 1]], 'ink', 3.5);
    p.line([[0.85, 0], [0.85, 1]], 'ink', 3.5);
  },
  // A mat lies flat on the ground; `height` is small, so it is a thin rug with fringe.
  mat: p => {
    p.line([[-1, 0.86], [1, 0.86], [0.92, 1], [-0.92, 1]], 'ink', 3, true, 'tint');
    p.line([[-0.5, 0.86], [-0.47, 1]], 'ink', 1.5);
    p.line([[0, 0.86], [0, 1]], 'ink', 1.5);
    p.line([[0.5, 0.86], [0.47, 1]], 'ink', 1.5);
  },
  bed: p => {
    p.line([[-1.1, 1], [-1.1, -0.2]], 'ink', 3.5);
    p.line([[-1.1, 0.4], [1.1, 0.4], [1.1, 1]], 'ink', 3.5);
    p.line([[-1.0, 0.1], [-0.4, 0.1], [-0.4, 0.4]], 'ink', 2.5);
    p.line([[-1.0, 0.4], [-1.0, 0.1]], 'ink', 2.5);
  },
};

function render(draw: Draw, centre: Pt, size: number): FrameItem[] {
  const out: FrameItem[] = [];
  const at = (q: Pt): Pt => [centre[0] + q[0] * size, centre[1] + q[1] * size];
  draw({
    line: (pts, role = 'ink', stroke = 3, closed = false, fill) =>
      out.push({ ...base, kind: 'path', pts: pts.map(at), role, stroke, closed, fill, fillOpacity: fill ? 0.4 : 0 }),
    ring: (c, r, role = 'ink', stroke = 3, filled = false) =>
      out.push({ ...base, kind: 'circle', pts: [at(c)], r: r * size, role, stroke, fill: filled ? role : undefined, fillOpacity: filled ? 1 : 0 }),
  });
  return out;
}

/** An object glyph centred on `centre`, about `2 * size` across. */
export const objectItems = (name: HeldObject, centre: Pt, size: number): FrameItem[] => render(OBJECT_DRAW[name], centre, size);

/** A place standing on the ground at `x`; `height` is its full height. */
export const placeItems = (name: PlaceName, x: number, groundY: number, height: number): FrameItem[] =>
  render(PLACE_DRAW[name], [x, groundY - height / 2], height / 2);

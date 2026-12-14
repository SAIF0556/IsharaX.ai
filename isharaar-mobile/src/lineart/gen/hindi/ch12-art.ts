import type { Glyph } from '@/lineart/gen/figures';

/** A car seen from the side (a tourist's car in the park). */
export const car: Glyph = p => {
  p.line([[-1, 0.5], [-1, 0.05], [-0.55, 0.05], [-0.3, -0.45], [0.35, -0.45], [0.6, 0.05], [1, 0.05], [1, 0.5]], 'ink', 3, true);
  p.line([[-0.2, 0.05], [-0.2, -0.35], [0.3, -0.35], [0.45, 0.05]], 'primary', 2, true);
  p.ring([-0.55, 0.55], 0.22, 'ink', 3);
  p.ring([0.55, 0.55], 0.22, 'ink', 3);
};

/** A standing lion with a mane. */
export const lion: Glyph = p => {
  p.line([[-0.8, -0.25], [0.25, -0.25], [0.25, 0.3], [-0.8, 0.3]], 'ink', 3, true);
  p.line([[-0.7, 0.3], [-0.7, 0.85]], 'ink', 3);
  p.line([[-0.5, 0.3], [-0.5, 0.85]], 'ink', 3);
  p.line([[0.05, 0.3], [0.05, 0.85]], 'ink', 3);
  p.line([[0.2, 0.3], [0.2, 0.85]], 'ink', 3);
  p.line([[-0.8, -0.1], [-1, 0.2], [-0.95, 0.5]], 'ink', 3);
  p.ring([0.6, -0.15], 0.42, 'accent', 3);
  p.ring([0.65, -0.12], 0.2, 'ink', 3);
};

/** A lion lying down (resting). */
export const lionLying: Glyph = p => {
  p.line([[-0.8, 0.1], [0.2, 0.1], [0.2, 0.6], [-0.8, 0.6]], 'ink', 3, true);
  p.line([[-0.8, 0.45], [-1, 0.6], [-0.98, 0.3]], 'ink', 3);
  p.ring([0.55, 0.2], 0.4, 'accent', 3);
  p.ring([0.6, 0.25], 0.19, 'ink', 3);
  p.line([[0.1, 0.6], [0.4, 0.6]], 'ink', 3);
};

/** A deer with antlers. */
export const deer: Glyph = p => {
  p.line([[-0.7, -0.1], [0.2, -0.1], [0.2, 0.3], [-0.7, 0.3]], 'ink', 3, true);
  [-0.6, -0.4, 0, 0.15].forEach(x => p.line([[x, 0.3], [x, 0.9]], 'ink', 3));
  p.line([[0.2, -0.05], [0.5, -0.6]], 'ink', 3);
  p.ring([0.58, -0.7], 0.15, 'ink', 3);
  p.line([[0.55, -0.85], [0.45, -1], [0.3, -1]], 'primary', 3);
  p.line([[0.62, -0.85], [0.72, -1], [0.9, -1]], 'primary', 3);
};

/** A giraffe: long neck. */
export const giraffe: Glyph = p => {
  p.line([[-0.6, 0.1], [0.2, 0.1], [0.2, 0.45], [-0.6, 0.45]], 'ink', 3, true);
  [-0.5, -0.35, 0, 0.12].forEach(x => p.line([[x, 0.45], [x, 1]], 'ink', 3));
  p.line([[0.15, 0.1], [0.5, -0.85]], 'ink', 3);
  p.line([[0.3, 0.1], [0.62, -0.85]], 'ink', 3);
  p.ring([0.62, -0.92], 0.12, 'ink', 3);
  p.ring([-0.3, 0.28], 0.07, 'primary', 2);
  p.ring([-0.05, 0.25], 0.07, 'primary', 2);
};

/** A monkey sitting. */
export const monkey: Glyph = p => {
  p.ring([0, -0.6], 0.3, 'ink', 3);
  p.ring([-0.08, -0.62], 0.06, 'ink', 2, true);
  p.ring([0.08, -0.62], 0.06, 'ink', 2, true);
  p.line([[0, -0.3], [0, 0.35]], 'ink', 3);
  p.line([[-0.45, 0], [0, -0.15], [0.45, 0]], 'ink', 3);
  p.line([[0, 0.35], [-0.3, 0.9]], 'ink', 3);
  p.line([[0, 0.35], [0.3, 0.9]], 'ink', 3);
  p.line([[0, 0.35], [0.6, 0.5], [0.8, 0.1], [0.95, 0.2]], 'primary', 3);
};

/** An aeroplane (side view). */
export const plane: Glyph = p => {
  p.line([[-1, 0], [0.6, -0.1], [1, 0.05], [0.6, 0.15], [-1, 0.1]], 'ink', 3, true);
  p.line([[-0.1, 0.05], [-0.5, 0.65], [-0.25, 0.65], [0.3, 0.1]], 'ink', 3, true);
  p.line([[-0.95, 0], [-1, -0.5], [-0.75, -0.02]], 'ink', 3);
};

/** Sugarcane stalks (ऊख / गन्ना). */
export const cane: Glyph = p => {
  [-0.5, 0, 0.5].forEach((x, i) => {
    p.line([[x, 1], [x, -0.5]], 'primary', 4);
    [0.6, 0.2, -0.2].forEach(y => p.line([[x - 0.1, y], [x + 0.1, y]], 'ink', 2));
    p.line([[x, -0.5], [x - 0.35, -0.85 - i * 0.03]], 'primary', 3);
    p.line([[x, -0.5], [x + 0.35, -0.85]], 'primary', 3);
  });
};

/** A kanwar: a pole on the shoulder with two baskets hanging from it. */
export const kanwar: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6]], 'ink', 4);
  p.line([[-0.8, -0.6], [-0.8, 0.1]], 'ink', 2);
  p.line([[0.8, -0.6], [0.8, 0.1]], 'ink', 2);
  p.line([[-1.05, 0.1], [-0.55, 0.1], [-0.65, 0.6], [-0.95, 0.6]], 'primary', 3, true);
  p.line([[0.55, 0.1], [1.05, 0.1], [0.95, 0.6], [0.65, 0.6]], 'primary', 3, true);
};

/** A temple (शिवालय) with a flag. */
export const temple: Glyph = p => {
  p.line([[-0.7, 0.9], [-0.7, 0], [0, -0.8], [0.7, 0], [0.7, 0.9]], 'ink', 3, true);
  p.line([[-0.2, 0.9], [-0.2, 0.4], [0.2, 0.4], [0.2, 0.9]], 'primary', 3);
  p.line([[0, -0.8], [0, -1]], 'ink', 3);
  p.line([[0, -1], [0.3, -0.9], [0, -0.8]], 'accent', 2, true);
};

/** A sugar-cane factory chimney stack (a chimney with smoke). */
export const factory: Glyph = p => {
  p.line([[-0.9, 0.9], [-0.9, 0], [0.4, 0], [0.4, 0.9]], 'ink', 3, true);
  p.line([[0.5, 0.9], [0.5, -0.6], [0.8, -0.6], [0.8, 0.9]], 'ink', 3, true);
  p.line([[0.6, -0.7], [0.5, -0.9], [0.7, -1]], 'accent', 2);
};

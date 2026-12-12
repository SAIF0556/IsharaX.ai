/**
 * Line-art glyphs for Class 6 Science chapter 2 (Diversity in the Living World, सजीव जगत में विविधता):
 * a tree, a shrub and a herb, a climber and a creeper, leaves with net and parallel veins, tap and fibrous
 * roots, a gram seed and a maize grain, a cactus, a deodar, camels, a goat, buraans, a tree stump and a dam.
 * Each draws in the -1..1 unit box (y down); place it with `glyph(d, g, { at, size })` (add `standing: true`
 * for the plants, animals and stump: then y = 1 is on `at`). Drawn for this book; nothing is traced.
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** A bumpy outline (a tree's crown) around `c`, radii `rx`, `ry`. */
function crown(c: Pt, rx: number, ry: number, bumps = 9): Pt[] {
  return Array.from({ length: 37 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const k = 1 + 0.07 * Math.sin(a * bumps);
    return [c[0] + rx * k * Math.cos(a), c[1] + ry * k * Math.sin(a)] as Pt;
  });
}

/** A small leaf (filled) from `a` pointing towards `b`. */
function smallLeaf(p: Pen, a: Pt, b: Pt): void {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const nx = -(b[1] - a[1]) * 0.35;
  const ny = (b[0] - a[0]) * 0.35;
  p.line([a, [mx + nx, my + ny], b, [mx - nx, my - ny]], 'primary', 2, true, 'primary');
}

/** A tree (वृक्ष), like a mango tree: one thick, hard trunk; branches start high above the ground. */
export const bigTree: Glyph = p => {
  p.line([[-0.13, 1], [-0.09, -0.1], [0.09, -0.1], [0.13, 1]], 'ink', 3, true);
  p.line([[-0.05, -0.05], [-0.42, -0.42]], 'ink', 3);
  p.line([[0.05, -0.05], [0.44, -0.38]], 'ink', 3);
  p.line([[0, -0.1], [0, -0.6]], 'ink', 3);
  p.line(crown([0, -0.5], 0.85, 0.45), 'primary', 3, true, 'primary');
};

/** A shrub (झाड़ी), like a rose plant: many hard, thin stems that branch near the ground; flowers at the tips. */
export const shrub: Glyph = p => {
  const tips: Pt[] = [[-0.8, -0.3], [-0.4, -0.75], [0.1, -0.85], [0.55, -0.6], [0.85, -0.2]];
  tips.forEach(t => p.line([[0, 1], [t[0] * 0.45, 0.4], t], 'ink', 2.5));
  tips.forEach((t, i) => {
    smallLeaf(p, [t[0] * 0.7, 0.05], [t[0] * 0.7 + (i % 2 ? 0.25 : -0.25), -0.05]);
    p.ring(t, 0.12, 'accent', 2.5, true);
  });
};

/** A herb (शाक), like a tomato plant: small, with a soft, green stem; a few fruits. */
export const herb: Glyph = p => {
  p.line([[0, 1], [0.08, 0.5], [-0.05, 0], [0.05, -0.5], [0, -0.85]], 'primary', 3);
  smallLeaf(p, [0.05, 0.55], [0.6, 0.35]);
  smallLeaf(p, [-0.03, 0.15], [-0.6, -0.05]);
  smallLeaf(p, [0.03, -0.35], [0.55, -0.6]);
  smallLeaf(p, [0, -0.8], [-0.45, -0.95]);
  p.ring([0.35, 0.05], 0.15, 'accent', 2.5, true);
  p.ring([-0.35, 0.45], 0.15, 'accent', 2.5, true);
};

/** A climber (आरोही लता): a weak green stem winding up a stick. */
export const climber: Glyph = p => {
  p.line([[0, 1], [0, -0.95]], 'ink', 4);
  const stem: Pt[] = Array.from({ length: 25 }, (_, i) => {
    const y = 1 - (i / 24) * 1.85;
    return [0.22 * Math.sin(i * 0.9), y] as Pt;
  });
  p.line(stem, 'primary', 2.5);
  [4, 10, 16, 22].forEach((i, k) => {
    const s = stem[i] ?? [0, 0];
    smallLeaf(p, s, [s[0] + (k % 2 ? 0.45 : -0.45), s[1] - 0.12]);
  });
};

/** A creeper (विसर्पी लता): a stem spreading along the ground, with round leaves and a pumpkin. */
export const creeper: Glyph = p => {
  const stem: Pt[] = Array.from({ length: 17 }, (_, i) => [-0.95 + (i / 16) * 1.9, 0.88 + 0.05 * Math.sin(i * 1.3)] as Pt);
  p.line(stem, 'primary', 3);
  [2, 6, 10, 14].forEach(i => {
    const s = stem[i] ?? [0, 0];
    p.line(arc([s[0], s[1] - 0.2], 0.16, 0, 360, 12), 'primary', 2, true, 'primary');
  });
  p.line(arc([0.55, 0.7], 0.22, 0, 360, 14, 0.17), 'accent', 2.5, true, 'accent');
};

/** A leaf outline from x = -0.95 (stalk end) to 0.95 (tip), half-width `w`. */
function leafOutline(w: number): Pt[] {
  const top: Pt[] = Array.from({ length: 11 }, (_, i) => {
    const x = -0.85 + (i / 10) * 1.8;
    return [x, -w * Math.sin(((x + 0.85) / 1.8) * Math.PI)] as Pt;
  });
  const bottom = top.map(([x, y]) => [x, -y] as Pt).reverse();
  return [...top, ...bottom];
}

/** A leaf with net-like veins (जालिकारूपी शिरा-विन्यास), like a hibiscus leaf. */
export const netLeaf: Glyph = p => {
  p.line(leafOutline(0.5), 'primary', 3, true);
  p.line([[-0.95, 0], [0.92, 0]], 'primary', 2.5);
  const xs = [-0.55, -0.2, 0.15, 0.5];
  xs.forEach(x => {
    const h = 0.42 * Math.sin(((x + 0.85) / 1.8) * Math.PI);
    p.line([[x, 0], [x + 0.22, -h]], 'primary', 1.8);
    p.line([[x, 0], [x + 0.22, h]], 'primary', 1.8);
  });
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i] ?? 0;
    const b = xs[i + 1] ?? 0;
    [-1, 1].forEach(s => {
      p.line([[a + 0.12, s * 0.12], [b + 0.05, s * 0.24]], 'primary', 1.5);
    });
  }
};

/** A long leaf with parallel veins (समांतर शिरा-विन्यास), like a grass or banana leaf. */
export const parallelLeaf: Glyph = p => {
  p.line(leafOutline(0.32), 'primary', 3, true);
  [-0.18, -0.06, 0.06, 0.18].forEach(y => {
    p.line(Array.from({ length: 9 }, (_, i) => {
      const x = -0.75 + (i / 8) * 1.5;
      return [x, y * Math.sin(((x + 0.85) / 1.8) * Math.PI)] as Pt;
    }), 'primary', 1.8);
  });
};

/** A plant with a tap root (मूसला जड़): one main root with small side roots. Soil line at y = 0. */
export const tapRootPlant: Glyph = p => {
  p.line([[-0.9, 0], [0.9, 0]], 'grid', 2);
  p.line([[0, 0], [0, -0.9]], 'primary', 3);
  smallLeaf(p, [0, -0.3], [-0.5, -0.5]);
  smallLeaf(p, [0, -0.55], [0.5, -0.75]);
  p.ring([0, -0.92], 0.09, 'accent', 2.5, true);
  p.line([[-0.05, 0], [0, 0.98], [0.05, 0]], 'ink', 3, true, 'ink');
  [0.2, 0.42, 0.64].forEach((y, i) => {
    const l = 0.42 - i * 0.1;
    p.line([[0, y], [-l, y + 0.18]], 'ink', 1.8);
    p.line([[0, y + 0.06], [l, y + 0.24]], 'ink', 1.8);
  });
};

/** A grass plant with fibrous roots (झकड़ा जड़): a bunch of thin roots of the same size. Soil line at y = 0. */
export const fibrousRootPlant: Glyph = p => {
  p.line([[-0.9, 0], [0.9, 0]], 'grid', 2);
  [-0.5, -0.25, 0, 0.25, 0.5].forEach(x => p.line([[0, 0], [x * 0.6, -0.45], [x * 1.2, -0.92]], 'primary', 2.5));
  [-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].forEach(x => {
    p.line([[0, 0.02], [x * 0.5, 0.4], [x, 0.85 - Math.abs(x) * 0.1]], 'ink', 1.8);
  });
};

/** A soaked gram seed opened up (द्विबीजपत्री): two halves, the two seed leaves (बीजपत्र). */
export const gramSeed: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 24, 0.8), 'grid', 2, true);
  p.line([...arc([-0.06, 0], 0.8, 90, 270, 12, 0.68)], 'accent', 2.5, true, 'accent');
  p.line([...arc([0.06, 0], 0.8, -90, 90, 12, 0.68)], 'accent', 2.5, true, 'accent');
  p.line([[0, -0.68], [0.12, -0.9]], 'ink', 2.5);
};

/** A maize grain (एकबीजपत्री): one thin seed leaf along one side. */
export const maizeSeed: Glyph = p => {
  p.line([...arc([0, -0.25], 0.65, 180, 360, 12), [0.5, 0.4], [0, 0.95], [-0.5, 0.4]], 'ink', 2.5, true, 'accent');
  p.line([[0.12, -0.5], [0.3, -0.4], [0.25, 0.4], [0.05, 0.6], [0.08, -0.3]], 'primary', 2.5, true, 'primary');
};

/** A cactus (नागफनी) with a thick, fleshy stem that stores water. */
export const cactus: Glyph = p => {
  p.line([[-0.25, 1], ...arc([0, -0.65], 0.25, 180, 360, 8), [0.25, 1]], 'primary', 3, true, 'primary');
  p.line([[-0.25, 0.3], [-0.6, 0.3], ...arc([-0.6, -0.1], 0.14, 90, 270, 6).reverse(), [-0.6, -0.25], [-0.6, -0.4]], 'primary', 3);
  p.line([[-0.25, 0.15], [-0.46, 0.15], [-0.46, -0.3]], 'primary', 3);
  p.line([[0.25, 0.05], [0.58, 0.05], [0.58, -0.55]], 'primary', 3);
  p.line([[0.25, -0.12], [0.44, -0.12], [0.44, -0.55]], 'primary', 3);
  ([[-0.32, -0.3], [0.32, -0.5], [-0.32, 0.55], [0.32, 0.45], [0.66, -0.3], [-0.7, -0.2]] as Pt[]).forEach(([x, y]) =>
    p.line([[x, y], [x + (x < 0 ? -0.1 : 0.1), y - 0.06]], 'ink', 1.5),
  );
};

/** A deodar (देवदार): a cone-shaped tree whose branches slope and bend down, so snow slides off. */
export const deodar: Glyph = p => {
  p.line([[-0.07, 1], [-0.07, 0.75], [0.07, 0.75], [0.07, 1]], 'ink', 3, true);
  for (let i = 0; i < 4; i++) {
    const top = -0.95 + i * 0.4;
    const w = 0.28 + i * 0.2;
    const y = top + 0.55;
    p.line([[-w, y + 0.05], [-w * 0.6, y - 0.08], [0, top], [w * 0.6, y - 0.08], [w, y + 0.05]], 'primary', 3);
    p.line([[-w, y + 0.05], [w, y + 0.05]], 'primary', 1.5);
  }
};

/** A camel. `humps` 1 (hot desert) or 2 (cold desert); `leg` is the leg length; `hair` adds long neck hair. */
export const camel =
  (o: { humps: 1 | 2; leg: number; hair?: boolean }): Glyph =>
  p => {
    const by = 1 - o.leg - 0.18;
    p.line(arc([-0.15, by], 0.5, 0, 360, 20, 0.2), 'ink', 3, true);
    if (o.humps === 1) {
      p.line(arc([-0.15, by - 0.15], 0.3, 180, 360, 10, 0.28), 'ink', 3);
    } else {
      p.line(arc([-0.35, by - 0.15], 0.18, 180, 360, 8, 0.24), 'ink', 3);
      p.line(arc([0.05, by - 0.15], 0.18, 180, 360, 8, 0.24), 'ink', 3);
    }
    p.line([[0.3, by - 0.05], [0.55, by - 0.4], [0.62, by - 0.6]], 'ink', 3);
    p.line([[0.58, by - 0.64], [0.88, by - 0.58], [0.88, by - 0.5], [0.62, by - 0.5]], 'ink', 3, true);
    p.line([[-0.62, by - 0.05], [-0.75, by + 0.25]], 'ink', 2.5);
    [-0.5, -0.32, 0.05, 0.22].forEach(x => {
      p.line([[x, by + 0.15], [x, 1]], 'ink', 3);
      p.line([[x - 0.08, 1], [x + 0.08, 1]], 'ink', 4);
    });
    if (o.hair) {
      [0.4, 0.48, 0.56].forEach((x, i) => p.line([[x, by - 0.25 - i * 0.12], [x - 0.06, by - 0.08 - i * 0.12]], 'grid', 2));
      p.line([[-0.45, by + 0.15], [-0.4, by + 0.3]], 'grid', 2);
    }
  };

/** A goat (बकरी) standing, facing right: horns, a beard and four legs. */
export const goat: Glyph = p => {
  p.line(arc([-0.1, 0.05], 0.55, 0, 360, 20, 0.28), 'ink', 3, true);
  p.line([[0.4, -0.05], [0.58, -0.4]], 'ink', 3);
  p.line([[0.52, -0.45], [0.88, -0.28], [0.86, -0.18], [0.6, -0.25]], 'ink', 3, true);
  p.line([[0.58, -0.45], [0.48, -0.72], [0.32, -0.8]], 'ink', 2.5);
  p.line([[0.8, -0.2], [0.78, -0.02]], 'ink', 2);
  p.line([[-0.62, -0.05], [-0.75, -0.3]], 'ink', 2.5);
  [-0.45, -0.28, 0.12, 0.28].forEach(x => p.line([[x, 0.28], [x, 1]], 'ink', 3));
};

/** Buraans (बुरांस, rhododendron): short and bushy with small leaves and red flowers; `tall` draws it tree-like. */
export const buraans =
  (tall: boolean): Glyph =>
  p => {
    if (tall) {
      p.line([[-0.08, 1], [-0.06, -0.1], [0.06, -0.1], [0.08, 1]], 'ink', 3, true);
      p.line(crown([0, -0.5], 0.6, 0.45), 'primary', 3, true);
      ([[-0.3, -0.6], [0.25, -0.7], [0.05, -0.35], [-0.35, -0.3], [0.35, -0.35]] as Pt[]).forEach(c => p.ring(c, 0.09, 'accent', 2, true));
    } else {
      [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[0, 1], [x, 0.35]], 'ink', 2.5));
      p.line(crown([0, 0.3], 0.85, 0.32, 7), 'primary', 3, true);
      ([[-0.5, 0.2], [-0.1, 0.05], [0.3, 0.15], [0.6, 0.35]] as Pt[]).forEach(c => p.ring(c, 0.1, 'accent', 2, true));
    }
  };

/** A cut tree stump: what is left when a forest is cut. */
export const stump: Glyph = p => {
  p.line([[-0.5, 1], [-0.42, 0.2], [0.42, 0.2], [0.5, 1]], 'ink', 3);
  p.line(arc([0, 0.2], 0.42, 0, 360, 16, 0.14), 'ink', 3, true);
  p.line(arc([0, 0.2], 0.2, 0, 360, 10, 0.07), 'grid', 1.5, true);
};

/** A dam wall across a river. */
export const dam: Glyph = p => {
  p.line([[-0.9, 0.8], [-0.6, -0.6], [0.6, -0.6], [0.9, 0.8]], 'ink', 3, true);
  [-0.2, 0.2, 0.5].forEach(y => p.line([[-0.75 + (y + 0.6) * 0.1, y], [0.75 - (y + 0.6) * 0.1, y]], 'grid', 1.5));
};

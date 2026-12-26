/**
 * Line-art glyphs for the Class 2 Hindi (Sarangi) lessons and games, chapters 19 to 26: things a child knows that
 * the shared kit lacks (a cricket bat, a padlock, gilli-danda, marbles, a bicycle, an umbrella, a boat...). Each
 * draws in the -1..1 unit box (y down); things that stand on the ground reach y = 1, so place them with
 * `glyph(d, g, { at: [x, groundY], size, standing: true })`. Facing right; `facing: 'left'` mirrors.
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** A small filled eye. */
export const eye = (p: Pen, at: Pt, r = 0.05) => p.ring(at, r, 'ink', 2, true);

// ---------------------------------------------------------------------------------------------------
// Chapter 19: games and the home-made ball.

/** A cricket bat (बल्ला): a flat blade and a thin handle, upright; centred. */
export const bat: Glyph = p => {
  p.line([[-0.22, -0.2], [0.22, -0.2], [0.2, 0.95], [-0.2, 0.95]], 'accent', 3, true, 'tint');
  p.line([[-0.07, -0.2], [-0.07, -1], [0.07, -1], [0.07, -0.2]], 'ink', 3);
};

/** A padlock (ताला): a body with a keyhole and a closed shackle; centred. */
export const padlock: Glyph = p => {
  p.line(arc([0, -0.2], 0.4, 180, 360, 10).concat([[0.4, 0.05]]), 'ink', 3.5);
  p.line([[-0.4, -0.2], [-0.4, 0.05]], 'ink', 3.5);
  p.line([[-0.6, 0.05], [0.6, 0.05], [0.6, 0.9], [-0.6, 0.9]], 'accent', 3.5, true, 'tint');
  p.ring([0, 0.38], 0.1, 'ink', 2.5, true);
  p.line([[0, 0.45], [0, 0.68]], 'ink', 3);
};

/** Gilli-danda (गिल्ली-डंडा): a long stick and a short stick pointed at both ends; centred. */
export const gilliDanda: Glyph = p => {
  p.line([[-1, 0.55], [0.75, -0.55]], 'ink', 5);
  p.line([[0.05, 0.75], [0.2, 0.68], [0.75, 0.68], [0.9, 0.75], [0.75, 0.82], [0.2, 0.82]], 'accent', 3, true, 'tint');
};

/** Marbles (कंचे): five small glass balls, each with a curl inside; centred. */
export const marbles: Glyph = p => {
  const at: Pt[] = [[-0.6, 0.45], [-0.05, 0.55], [0.5, 0.4], [-0.35, -0.1], [0.25, -0.15]];
  at.forEach(([x, y]) => {
    p.ring([x, y], 0.24, 'primary', 3);
    p.line(arc([x, y], 0.11, 200, 340, 6), 'accent', 2);
  });
};

/** A badminton racket (रैकेट) with a shuttlecock (चिड़िया) beside it; centred. */
export const racket: Glyph = p => {
  p.line(arc([-0.25, -0.35], 0.42, 0, 360, 18, 0.55), 'ink', 3, true);
  [-0.45, -0.25, -0.05].forEach(x => p.line([[x, -0.85], [x, 0.15]], 'grid', 1.5));
  [-0.65, -0.35, -0.05].forEach(y => p.line([[-0.62, y], [0.12, y]], 'grid', 1.5));
  p.line([[-0.25, 0.2], [-0.25, 1]], 'ink', 3.5);
  // The shuttlecock: a round cork and a cone of feathers.
  p.ring([0.65, 0.7], 0.12, 'accent', 3, true);
  p.line([[0.58, 0.6], [0.4, 0.15], [0.95, 0.25], [0.72, 0.6]], 'ink', 2.5, true);
};

/** A football (फुटबॉल): a ball with a pentagon patch and seams; centred. */
export const football: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 3);
  const pent: Pt[] = Array.from({ length: 5 }, (_, i) => {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    return [0.3 * Math.cos(a), 0.3 * Math.sin(a)];
  });
  p.line(pent, 'ink', 2.5, true, 'ink');
  pent.forEach(([x, y]) => p.line([[x, y], [x * 2.9, y * 2.9]], 'ink', 2));
};

/** Wickets (विकेट): three stumps with two bails on top, standing on y = 1. */
export const wickets: Glyph = p => {
  [-0.4, 0, 0.4].forEach(x => p.line([[x, 1], [x, -0.7]], 'ink', 3.5));
  p.line([[-0.42, -0.78], [-0.02, -0.78]], 'accent', 3);
  p.line([[0.02, -0.78], [0.42, -0.78]], 'accent', 3);
};

/** A piece of cloth (कपड़ा) with a wavy edge; centred. */
export const rag: Glyph = p => {
  p.line([[-0.8, -0.6], [0.7, -0.75], [0.85, 0.5], [0.4, 0.75], [0, 0.55], [-0.4, 0.8], [-0.9, 0.55]], 'primary', 3, true, 'tint');
  p.line([[-0.5, -0.2], [0.4, -0.3]], 'primary', 1.5);
  p.line([[-0.5, 0.15], [0.45, 0.05]], 'primary', 1.5);
};

/** A sheet of paper (कागज़) with lines; centred. */
export const paperSheet: Glyph = p => {
  p.line([[-0.7, -0.9], [0.45, -0.9], [0.7, -0.65], [0.7, 0.9], [-0.7, 0.9]], 'ink', 3, true);
  p.line([[0.45, -0.9], [0.45, -0.65], [0.7, -0.65]], 'ink', 2);
  [-0.4, -0.1, 0.2, 0.5].forEach(y => p.line([[-0.45, y], [0.45, y]], 'grid', 1.5));
};

/** A crumpled shiny foil (पन्नी): a jagged ball with shine marks; centred. */
export const foil: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const r = i % 2 === 0 ? 0.85 : 0.6;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  p.line(pts, 'grid', 3, true, 'tint');
  p.line([[-0.3, -0.25], [-0.1, -0.4]], 'accent', 2.5);
  p.line([[0.15, 0.2], [0.35, 0.05]], 'accent', 2.5);
};

/** A piece of twine (सुतली): a loose coil with a tail; centred. */
export const twine: Glyph = p => {
  p.line(arc([0, -0.1], 0.55, 0, 330, 14, 0.4), 'accent', 3);
  p.line(arc([0, 0], 0.4, 20, 360, 12, 0.3), 'accent', 3);
  p.line([[0.5, 0.15], [0.7, 0.5], [0.95, 0.6]], 'accent', 3);
};

/** The home-made ball (गोला): a round bundle of rags tied with twine crossing it; centred. */
export const ragBall: Glyph = p => {
  p.ring([0, 0], 0.85, 'primary', 3);
  p.line([[-0.5, -0.45], [0.1, -0.1], [-0.3, 0.4]], 'primary', 1.5);
  p.line([[0.3, -0.55], [0.55, 0.1]], 'primary', 1.5);
  // The twine, tied twice around it.
  p.line(arc([0, 0], 0.85, 0, 360, 18, 0.28), 'accent', 2.5, true);
  p.line(arc([0, 0], 0.28, 0, 360, 18, 0.85), 'accent', 2.5, true);
};

/** A skipping rope (रस्सी): a long loop between two handles, the loop below; centred. */
export const rope: Glyph = p => {
  p.line([[-0.85, -0.6], [-0.85, -0.2]], 'ink', 4);
  p.line([[0.85, -0.6], [0.85, -0.2]], 'ink', 4);
  p.line(arc([0, -0.2], 0.85, 0, 180, 16, 1.1), 'accent', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 20: hiding places and the animals of "who can hide behind whom".

/** A door (दरवाज़ा) standing open a little: frame, door leaf and a knob. Stands on y = 1. */
export const door: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -1], [0.6, -1], [0.6, 1]], 'ink', 3);
  p.line([[-0.6, -1], [0.25, -0.85], [0.25, 0.9], [-0.6, 1]], 'ink', 3, true, 'tint');
  p.ring([0.12, 0.05], 0.06, 'accent', 2.5, true);
};

/** A cupboard (अलमारी): a tall box with two doors and two knobs. Stands on y = 1. */
export const cupboard: Glyph = p => {
  p.line([[-0.6, -1], [0.6, -1], [0.6, 1], [-0.6, 1]], 'ink', 3, true, 'tint');
  p.line([[0, -1], [0, 1]], 'ink', 2.5);
  p.ring([-0.1, 0], 0.05, 'accent', 2.5, true);
  p.ring([0.1, 0], 0.05, 'accent', 2.5, true);
  p.line([[-0.55, 0.8], [0.55, 0.8]], 'ink', 2);
};

/** A sheet (चादर) hanging on a line between two poles. Stands on y = 1. */
export const sheetOnLine: Glyph = p => {
  p.line([[-1, 1], [-1, -0.9]], 'ink', 3);
  p.line([[1, 1], [1, -0.9]], 'ink', 3);
  p.line([[-1, -0.85], [1, -0.85]], 'grid', 2);
  p.line([[-0.7, -0.85], [0.7, -0.85], [0.75, 0.45], [0.35, 0.55], [0, 0.45], [-0.35, 0.55], [-0.75, 0.45]], 'primary', 3, true, 'tint');
};

/** A crow (कौआ), standing, facing right: a filled body so it reads as black. */
export const crow: Glyph = p => {
  p.line(arc([-0.05, 0.15], 0.55, 0, 360, 16, 0.35), 'ink', 3, true, 'ink');
  p.ring([0.5, -0.25], 0.25, 'ink', 3, true);
  p.line([[0.72, -0.32], [1, -0.22], [0.72, -0.14]], 'ink', 3, true, 'ink');
  p.line([[-0.55, 0.05], [-1, -0.15], [-0.95, 0.15], [-0.55, 0.25]], 'ink', 3, true, 'ink');
  p.ring([0.55, -0.3], 0.06, 'tint', 2, true);
  p.line([[-0.05, 0.5], [-0.1, 1]], 'ink', 2.5);
  p.line([[0.15, 0.5], [0.15, 1]], 'ink', 2.5);
};

/** A snake (साँप): a wavy body with a head and a forked tongue, lying along y = 0.6. */
export const snake: Glyph = p => {
  const body: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const x = -1 + (i / 16) * 1.6;
    body.push([x, 0.55 + 0.22 * Math.sin((i / 16) * Math.PI * 3)]);
  }
  p.line(body, 'primary', 4);
  p.line(arc([0.72, 0.35], 0.2, 0, 360, 10, 0.14), 'primary', 3, true);
  eye(p, [0.76, 0.3], 0.04);
  p.line([[0.92, 0.36], [1, 0.3], [0.95, 0.37], [1, 0.44]], 'accent', 2);
};

/** A sarus crane (सारस): long legs, long neck and beak, standing on y = 1. */
export const sarus: Glyph = p => {
  p.line(arc([-0.15, 0.05], 0.42, 0, 360, 14, 0.24), 'ink', 3, true);
  p.line([[-0.55, 0.0], [-0.85, 0.25]], 'ink', 2.5);
  p.line([[0.2, -0.05], [0.35, -0.55], [0.3, -0.85]], 'ink', 3);
  p.ring([0.33, -0.88], 0.1, 'accent', 3, true);
  p.line([[0.4, -0.88], [0.8, -0.78]], 'ink', 2.5);
  p.line([[-0.2, 0.28], [-0.25, 1]], 'ink', 2.5);
  p.line([[0, 0.28], [0.05, 1]], 'ink', 2.5);
};

/** A fox (लोमड़ी), side view facing right, with a big bushy tail; standing on y = 1. */
export const fox: Glyph = p => {
  p.line(arc([-0.15, 0.3], 0.55, 0, 360, 14, 0.3), 'ink', 3, true);
  p.line([[0.3, 0.1], [0.38, -0.55], [0.6, -0.2], [0.98, 0.15], [0.55, 0.3]], 'ink', 3, true);
  p.ring([0.55, -0.02], 0.06, 'ink', 1.5, true);
  p.line([[-0.65, 0.25], [-1, -0.2], [-0.98, 0.45], [-0.65, 0.4]], 'ink', 3, true, 'tint');
  p.line([[-0.3, 0.6], [-0.3, 1]], 'ink', 3);
  p.line([[0.1, 0.6], [0.1, 1]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 21: the elephant's bicycle and the friends of the picture story.

/** A bicycle (साइकिल) facing right: two wheels with spokes, a frame, a seat, handlebars and a carrier. Stands on y = 1. */
export const bicycle: Glyph = p => {
  [-0.58, 0.58].forEach(x => {
    p.ring([x, 0.6], 0.4, 'ink', 3);
    p.line([[x - 0.28, 0.32], [x + 0.28, 0.88]], 'grid', 1.5);
    p.line([[x - 0.28, 0.88], [x + 0.28, 0.32]], 'grid', 1.5);
  });
  p.line([[-0.58, 0.6], [-0.15, 0.6], [0.35, 0.05], [-0.25, 0.05], [-0.15, 0.6]], 'accent', 3, true);
  p.line([[-0.58, 0.6], [-0.3, 0.05]], 'accent', 3);
  p.line([[0.35, 0.05], [0.58, 0.6]], 'accent', 3);
  p.line([[-0.3, 0.05], [-0.35, -0.15]], 'ink', 2.5);
  p.line([[-0.5, -0.17], [-0.2, -0.17]], 'ink', 4);
  p.line([[0.35, 0.05], [0.3, -0.3], [0.48, -0.32]], 'ink', 3);
  p.line([[-0.62, 0.05], [-0.95, 0.05]], 'ink', 3);
  p.ring([-0.15, 0.6], 0.08, 'ink', 2);
};

/** A rabbit (खरगोश), facing right: round body, round head, two long ears, puff tail; standing on y = 1. */
export const rabbit: Glyph = p => {
  p.line(arc([-0.15, 0.55], 0.5, 0, 360, 16, 0.42), 'ink', 3, true);
  p.ring([0.45, 0.15], 0.25, 'ink', 3);
  eye(p, [0.52, 0.12], 0.04);
  p.line([[0.35, -0.08], [0.25, -0.85], [0.42, -0.1]], 'ink', 2.5, true);
  p.line([[0.5, -0.08], [0.62, -0.85], [0.6, -0.08]], 'ink', 2.5, true);
  p.ring([-0.68, 0.5], 0.1, 'ink', 2.5, true);
  p.line([[0.05, 0.95], [0.3, 1]], 'ink', 2.5);
};

/** A tortoise (कछुआ): a domed shell with a pattern, head, legs and a tail, standing on y = 1. */
export const tortoise: Glyph = p => {
  p.line(arc([0, 0.65], 0.75, 180, 360, 14, 0.6).concat([[0.75, 0.65], [-0.75, 0.65]]), 'primary', 3, true);
  p.line([[-0.35, 0.65], [-0.2, 0.25], [0.2, 0.25], [0.35, 0.65]], 'primary', 2);
  p.line([[-0.2, 0.25], [0, 0.08], [0.2, 0.25]], 'primary', 2);
  p.ring([0.95, 0.55], 0.17, 'ink', 3);
  eye(p, [1, 0.5], 0.035);
  [-0.5, 0.45].forEach(x => p.line([[x, 0.65], [x, 0.95]], 'ink', 4));
  p.line([[-0.75, 0.6], [-0.95, 0.72]], 'ink', 2.5);
};

/** A wolf (भेड़िया), facing right: a long body, pointed ears, a long snout and a drooping tail; standing on y = 1. */
export const wolf: Glyph = p => {
  p.line(arc([-0.15, 0.2], 0.62, 0, 360, 16, 0.3), 'ink', 3, true, 'grid');
  p.line([[0.35, 0.05], [0.45, -0.55], [0.6, -0.25], [0.72, -0.5], [0.78, -0.18], [1, 0.05], [0.6, 0.25]], 'ink', 3, true, 'grid');
  eye(p, [0.7, -0.08], 0.05);
  p.line([[-0.75, 0.15], [-1, 0.5], [-0.85, 0.55]], 'ink', 3);
  [-0.55, -0.3, 0.1, 0.3].forEach(x => p.line([[x, 0.45], [x, 1]], 'ink', 3));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 22: the four directions.

/**
 * A child seen from above, facing right (+x), arms spread: the left hand reaches up the picture (-y) and the right
 * hand down (+y), as on a map with north at the top. The nose marks the way the child faces; centred.
 */
export const childFromAbove: Glyph = p => {
  p.line([[0, -0.5], [0, -0.92]], 'ink', 3.5);
  p.line([[0, 0.5], [0, 0.92]], 'ink', 3.5);
  p.ring([0, -0.95], 0.08, 'ink', 2.5, true);
  p.ring([0, 0.95], 0.08, 'ink', 2.5, true);
  p.line(arc([0, 0], 0.22, 0, 360, 16, 0.55), 'primary', 3, true, 'tint');
  p.ring([0.04, 0], 0.22, 'ink', 3);
  p.line([[0.24, -0.07], [0.4, 0], [0.24, 0.07]], 'ink', 2.5, true, 'ink');
};

/** Hailstones (ओले): little round stones falling from a cloud; centred. */
export const hail: Glyph = p => {
  p.line(arc([-0.35, -0.45], 0.35, 180, 360, 8).concat(arc([0.2, -0.5], 0.45, 200, 360, 8), [[0.65, -0.2], [-0.7, -0.2]]), 'ink', 3, true);
  [[-0.5, 0.2], [0, 0.35], [0.45, 0.15], [-0.25, 0.7], [0.25, 0.8]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.1, 'grid', 2.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 24: the pond, the net and the moon's roti.

/** A round fishing net (जाल) spread out: a ring with a criss-cross mesh and weights on the edge; centred. */
export const fishNet: Glyph = p => {
  p.ring([0, 0], 1, 'ink', 2.5);
  [-0.6, -0.2, 0.2, 0.6].forEach(k => {
    const h = Math.sqrt(1 - k * k);
    p.line([[k, -h], [k, h]], 'grid', 1.8);
    p.line([[-h, k], [h, k]], 'grid', 1.8);
  });
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    p.ring([Math.cos(a), Math.sin(a)], 0.07, 'ink', 2, true);
  }
};

/** A net pulled up and hanging from its top (y = -1), a closed bag of mesh, empty; centred. */
export const hangingNet: Glyph = p => {
  const bag: Pt[] = [[0, -1], [0.5, -0.2], [0.6, 0.5], [0.3, 0.95], [-0.3, 0.95], [-0.6, 0.5], [-0.5, -0.2]];
  p.line(bag, 'ink', 2.5, true);
  [-0.3, 0, 0.3].forEach(x => p.line([[0, -1], [x * 1.6, 0.95]], 'grid', 1.8));
  [0.1, 0.45, 0.8].forEach(y => p.line([[-0.55 + (y < 0.5 ? 0.05 : 0.15), y], [0.55 - (y < 0.5 ? 0.05 : 0.15), y]], 'grid', 1.8));
};

/** A round roti (रोटी) with a few brown spots; centred. */
export const roti: Glyph = p => {
  p.line(arc([0, 0], 1, 0, 360, 28), 'accent', 2.5, true, 'tint');
  [[-0.4, -0.3], [0.3, -0.45], [0.1, 0.1], [-0.25, 0.45], [0.5, 0.35]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.08, 'accent', 2, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 25: the biggest umbrella, opposites and two riddles.

/** An open umbrella (छाता) from the side: a dome canopy with ribs and a scalloped rim, the handle hanging down to
 * a hook at y = 1. The canopy rim is at y = -0.2; centred on the shaft. */
export const umbrella: Glyph = p => {
  const top: Pt[] = arc([0, -0.2], 1, 180, 360, 20, 0.7);
  const rim: Pt[] = [];
  for (let i = 0; i < 6; i++) {
    const x0 = 1 - i / 3;
    rim.push(...arc([x0 - 1 / 6, -0.2], 1 / 6, 0, 180, 6, 0.1));
  }
  p.line([...top, ...rim], 'accent', 3, true, 'tint');
  [-0.5, 0, 0.5].forEach(x => p.line([[0, -0.9], [x, -0.2]], 'accent', 1.8));
  p.line([[0, -1], [0, 0.85]], 'ink', 3);
  p.line(arc([-0.12, 0.85], 0.12, 0, 180, 8), 'ink', 3);
};

/** A folded blanket (कंबल): a thick soft block with stripes; standing on y = 1. */
export const blanket: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2], [1, 1], [-1, 1]], 'ink', 2.5, true, 'tint');
  p.line([[-1, 0.2], [-0.8, -0.1], [0.8, -0.1], [1, 0.2]], 'ink', 2.5);
  [0.45, 0.75].forEach(y => p.line([[-1, y], [1, y]], 'primary', 2));
};

/** A parrot (तोता) sitting, facing right: round body, a hooked beak, a long tail; centred. */
export const parrot: Glyph = p => {
  p.line(arc([0, 0.1], 0.42, 0, 360, 20, 0.6), 'primary', 3, true, 'tint');
  p.ring([0.3, -0.55], 0.28, 'primary', 3);
  p.line([[0.55, -0.62], [0.78, -0.5], [0.6, -0.36]], 'accent', 3, true, 'accent');
  p.ring([0.38, -0.6], 0.05, 'ink', 2, true);
  p.line([[-0.25, 0.55], [-0.6, 1], [-0.45, 0.55]], 'primary', 3);
  p.line([[-0.05, 0.7], [-0.05, 0.85]], 'ink', 2.5);
  p.line([[0.15, 0.7], [0.15, 0.85]], 'ink', 2.5);
};

/** A green chilli (मिर्च): a long curved pod with a stem; centred. */
export const chilli: Glyph = p => {
  const top: Pt[] = [[0.7, -0.22], [0.3, -0.14], [-0.2, 0.02], [-0.6, 0.24], [-0.9, 0.5]];
  const bottom: Pt[] = [[-0.62, 0.36], [-0.2, 0.2], [0.3, 0.1], [0.7, 0.06]];
  p.line([...top, ...bottom], 'primary', 2.5, true, 'tint');
  p.line([[0.7, -0.24], [0.7, 0.08]], 'ink', 2.5);
  p.line([[0.72, -0.08], [0.86, -0.22], [0.9, -0.48]], 'ink', 2.5);
};

/** A round clock (घड़ी) with twelve marks and two hands at about ten past ten; centred. */
export const clock: Glyph = p => {
  p.ring([0, 0], 1, 'ink', 3);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const r0 = i % 3 === 0 ? 0.72 : 0.82;
    p.line([[r0 * Math.cos(a), r0 * Math.sin(a)], [0.92 * Math.cos(a), 0.92 * Math.sin(a)]], 'ink', 2);
  }
  p.line([[0, 0], [-0.4, -0.3]], 'ink', 3.5);
  p.line([[0, 0], [0.55, -0.4]], 'accent', 2.5);
  p.ring([0, 0], 0.07, 'ink', 2, true);
};

/** An open left palm (हथेली) facing up, fingers to the top; centred. */
export const palm: Glyph = p => {
  p.line([[-0.55, 0.9], [-0.6, 0.05], [0.55, 0.05], [0.5, 0.9]], 'ink', 2.5, true, 'tint');
  [-0.45, -0.15, 0.15, 0.42].forEach((x, i) => {
    const h = [0.55, 0.75, 0.7, 0.5][i] ?? 0.6;
    p.line([[x - 0.12, 0.05], [x - 0.12, 0.05 - h], [x + 0.12, 0.05 - h], [x + 0.12, 0.05]], 'ink', 2.5);
  });
  p.line([[0.55, 0.5], [0.95, 0.15], [0.9, 0.0], [0.55, 0.25]], 'ink', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 26: clouds, a dancing peacock, a paper boat, an aeroplane and the birds that fly off.

/** A peacock (मोर) dancing, facing right: its tail spread in a big fan behind it with eye spots; centred. */
export const peacock: Glyph = p => {
  p.line(arc([-0.2, 0.2], 0.85, 190, 350, 20), 'primary', 2.5);
  for (let i = 0; i <= 6; i++) {
    const a = ((200 + i * 23) * Math.PI) / 180;
    const tip: Pt = [-0.2 + 0.85 * Math.cos(a), 0.2 + 0.85 * Math.sin(a)];
    p.line([[-0.2, 0.2], tip], 'primary', 1.8);
    p.ring([-0.2 + 0.7 * Math.cos(a), 0.2 + 0.7 * Math.sin(a)], 0.07, 'accent', 2, true);
  }
  p.line(arc([0.15, 0.35], 0.25, 0, 360, 14, 0.32), 'primary', 3, true, 'tint');
  p.line([[0.3, 0.1], [0.42, -0.35]], 'primary', 3);
  p.ring([0.45, -0.42], 0.1, 'primary', 3);
  p.line([[0.54, -0.44], [0.68, -0.4], [0.55, -0.36]], 'ink', 2, true, 'ink');
  [[0.4, -0.55], [0.46, -0.6], [0.52, -0.56]].forEach(([x = 0, y = 0]) => p.line([[0.45, -0.5], [x, y - 0.08]], 'accent', 1.8));
  p.line([[0.1, 0.65], [0.05, 1]], 'ink', 2.5);
  p.line([[0.22, 0.65], [0.25, 1]], 'ink', 2.5);
};

/** A paper boat (कागज़ की नैया) on the water line y = 0.5; centred. */
export const paperBoat: Glyph = p => {
  p.line([[-1, 0], [1, 0], [0.65, 0.5], [-0.65, 0.5]], 'ink', 2.5, true, 'tint');
  p.line([[-0.45, 0], [0, -0.8], [0.45, 0]], 'ink', 2.5, true, 'tint');
};

/** An aeroplane (हवाई जहाज़) flying right, seen from the side: body, wings and tail; centred. */
export const aeroplane: Glyph = p => {
  p.line([[-1, -0.05], [0.75, -0.12], [1, 0], [0.75, 0.12], [-1, 0.08]], 'ink', 2.5, true, 'tint');
  p.line([[-0.85, -0.05], [-1, -0.55], [-0.7, -0.55], [-0.5, -0.07]], 'ink', 2.5, true, 'tint');
  p.line([[0.15, 0.05], [-0.25, 0.65], [-0.05, 0.65], [0.45, 0.05]], 'ink', 2.5, true, 'tint');
  [0.1, 0.3, 0.5].forEach(x => p.ring([x, -0.02], 0.04, 'primary', 1.5, true));
};

/** A small bird (चिड़िया) flying: a simple "v" of wings with a body dot; centred. */
export const flyingBird: Glyph = p => {
  p.line([...arc([-0.45, 0.1], 0.5, 200, 330, 8), ...arc([0.45, 0.1], 0.5, 210, 340, 8)], 'ink', 2.5);
  p.ring([0, 0.05], 0.08, 'ink', 2, true);
};

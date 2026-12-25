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

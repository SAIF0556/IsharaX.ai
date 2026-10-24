/**
 * Which recognised word did the learner tap?
 *
 * Pure geometry so it can be tested exhaustively. Word boxes are in the pixel space of the page
 * render; the caller divides view coordinates by the display scale before calling.
 */
import type { PageWord } from '@/data/repositories/booksRepo';

/** Minimum comfortable touch target (PRD section 10: 48 dp), applied around each word. */
export const TOUCH_SLOP_DP = 10;

export function hitTestWord(
  words: readonly PageWord[],
  x: number,
  y: number,
  /** Render pixels per display dp, so the slop stays a constant size on screen. */
  pixelsPerDp: number,
): PageWord | null {
  const slop = TOUCH_SLOP_DP * pixelsPerDp;
  let best: PageWord | null = null;
  let bestEdge = Infinity;
  let bestCentre = Infinity;
  for (const word of words) {
    // Distance from the tap to the word's own box (0 when the tap is inside it).
    const dx = Math.max(word.x - x, 0, x - (word.x + word.width));
    const dy = Math.max(word.y - y, 0, y - (word.y + word.height));
    const edge = Math.hypot(dx, dy);
    if (edge > slop) {
      continue;
    }
    // Where slop zones of neighbouring words overlap, the nearer edge wins, so a tap inside a
    // word always beats a neighbour's slop. Equal edges fall back to the nearer centre.
    const centre = Math.hypot(
      x - (word.x + word.width / 2),
      y - (word.y + word.height / 2),
    );
    if (edge < bestEdge || (edge === bestEdge && centre < bestCentre)) {
      best = word;
      bestEdge = edge;
      bestCentre = centre;
    }
  }
  return best;
}

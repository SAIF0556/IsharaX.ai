/**
 * Helpers for writing chapter games. Import from here in a chapter's games file:
 *
 *   import { bi, picture } from '@/chapterGames/build';
 *
 * `picture` draws a quiz round's line-art scene with the same kit as the picture lessons
 * (docs/line-art-authoring.md): 320 x 240, roles not colours, at most 420 items and 14 seconds.
 */
import { Draw } from '@/lineart/draw';
import type { Bi, Scene } from '@/lineart/scene';

/** `bi('Magnet', 'चुंबक')`. */
export const bi = (en: string, hi: string): Bi => ({ en, hi });

/** Text that reads the same in both languages (numbers, symbols, names written in both scripts alike). */
export const same = (text: string): Bi => ({ en: text, hi: text });

/** Draws a picture for a quiz round: `scene: picture(d => { d.circle([160, 120], 40); })`. */
export function picture(draw: (d: Draw) => void): Scene {
  const d = new Draw();
  draw(d);
  return d.build();
}

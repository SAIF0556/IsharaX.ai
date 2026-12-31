/**
 * Puts camera word boxes back into reading order: lines top to bottom, words left to right.
 *
 * The live tracker keeps boxes in roughly the recogniser's order, but a box missing from the
 * last frame is carried over at the end of the list. Sentence Mode, phrase signs and a saved scan
 * need the real order, so the scanner's held picture sorts its boxes here once, never per frame.
 * English and Hindi both read left to right.
 */
import type { Rect } from '@/features/scanner/geometry';

/**
 * Two boxes are on the same line when their vertical overlap is at least this share of the
 * shorter one. Lenient enough for a slightly tilted page, strict enough to keep lines apart.
 */
const SAME_LINE_OVERLAP = 0.5;

function verticalOverlap(a: Rect, b: Rect): number {
  return Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
}

/** Lines of boxes in reading order. Boxes with no size are left out. */
export function readingLines<T extends Rect>(boxes: readonly T[]): T[][] {
  const byTop = boxes.filter(b => b.width > 0 && b.height > 0).sort((a, b) => a.y + a.height / 2 - (b.y + b.height / 2));
  const lines: Array<{ top: number; bottom: number; boxes: T[] }> = [];
  for (const box of byTop) {
    // Boxes come in order of their middles, so the newest line it overlaps enough is its line.
    let line: (typeof lines)[number] | undefined;
    for (let i = lines.length - 1; i >= 0 && !line; i -= 1) {
      const l = lines[i] as (typeof lines)[number];
      const overlap = verticalOverlap({ x: 0, width: 0, y: l.top, height: l.bottom - l.top }, box);
      if (overlap >= SAME_LINE_OVERLAP * Math.min(box.height, l.bottom - l.top)) {
        line = l;
      }
    }
    if (line) {
      line.boxes.push(box);
      line.top = Math.min(line.top, box.y);
      line.bottom = Math.max(line.bottom, box.y + box.height);
    } else {
      lines.push({ top: box.y, bottom: box.y + box.height, boxes: [box] });
    }
  }
  return lines
    .sort((a, b) => a.top - b.top)
    .map(l => l.boxes.sort((a, b) => a.x - b.x));
}

/** Boxes in reading order, one list. */
export function readingOrder<T extends Rect>(boxes: readonly T[]): T[] {
  return readingLines(boxes).flat();
}

/**
 * Simple IoU tracker that keeps word boxes steady between OCR frames (FE-1.9: jitter < 8 px).
 *
 * Each new box is greedily matched to the previous box with the same text and the highest
 * IoU. Matches keep their stable `id` and are smoothed with an exponential moving average.
 * A box that disappears for one frame is kept briefly so boxes do not flicker.
 */
import type { Rect } from '@/features/scanner/geometry';

export interface WordBox extends Rect {
  text: string;
}

export interface TrackedBox extends WordBox {
  id: number;
  /** Consecutive frames this box has been missing. */
  missed: number;
}

export interface TrackerOptions {
  /** Weight of the new observation, 0–1. Lower is smoother but lags more. */
  alpha: number;
  minIou: number;
  /** Frames a missing box survives before it is dropped. */
  maxMissed: number;
}

const DEFAULTS: TrackerOptions = { alpha: 0.45, minIou: 0.3, maxMissed: 1 };

export function iou(a: Rect, b: Rect): number {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.width, b.x + b.width);
  const y2 = Math.min(a.y + a.height, b.y + b.height);
  const intersection = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  const union = a.width * a.height + b.width * b.height - intersection;
  return union > 0 ? intersection / union : 0;
}

const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

export function createBoxTracker(options: Partial<TrackerOptions> = {}) {
  const { alpha, minIou, maxMissed } = { ...DEFAULTS, ...options };
  let tracked: TrackedBox[] = [];
  let nextId = 1;

  return {
    update(observed: readonly WordBox[]): readonly TrackedBox[] {
      const unmatched = new Set(tracked);
      const result: TrackedBox[] = [];

      for (const box of observed) {
        let best: TrackedBox | null = null;
        let bestIou = minIou;
        for (const candidate of unmatched) {
          if (candidate.text !== box.text) {
            continue;
          }
          const overlap = iou(candidate, box);
          if (overlap >= bestIou) {
            best = candidate;
            bestIou = overlap;
          }
        }
        if (best) {
          unmatched.delete(best);
          result.push({
            id: best.id,
            text: box.text,
            missed: 0,
            x: lerp(best.x, box.x, alpha),
            y: lerp(best.y, box.y, alpha),
            width: lerp(best.width, box.width, alpha),
            height: lerp(best.height, box.height, alpha),
          });
        } else {
          result.push({ ...box, id: nextId++, missed: 0 });
        }
      }

      for (const stale of unmatched) {
        if (stale.missed < maxMissed) {
          result.push({ ...stale, missed: stale.missed + 1 });
        }
      }

      tracked = result;
      return tracked;
    },

    reset(): void {
      tracked = [];
    },
  };
}

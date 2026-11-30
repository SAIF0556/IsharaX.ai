/**
 * Playback pacing for tier-C animated WebP clips (FE-1.11).
 *
 * expo-image (Android, Glide) can only start and stop an animated image. It cannot change its
 * speed, seek, or show a chosen frame. So:
 * - Speed below 1x is an approximation: the animation runs and stops in short bursts so that, on
 *   average, it advances at the chosen rate. It looks steppier than the MP4 path.
 * - Frame-step forward starts the animation and stops it about one frame (1/15 s) later. The
 *   timing is not exact, so a step can land one frame early or late.
 * - Frame-step back is not possible and is not offered on tier C.
 */
export const WEBP_FPS = 15;
export const WEBP_FRAME_MS = Math.round(1000 / WEBP_FPS);
/** One pacing cycle is four frames: long enough that timer jitter is small next to a burst. */
export const PACE_CYCLE_MS = WEBP_FRAME_MS * 4;

export interface PaceBurst {
  /** How long the animation runs, then how long it stays stopped, per cycle. */
  runMs: number;
  stopMs: number;
}

/** Burst plan for a speed; null means run continuously (1x or faster). */
export function paceFor(rate: number): PaceBurst | null {
  if (!(rate < 1) || !(rate > 0)) {
    return null;
  }
  const runMs = Math.round(PACE_CYCLE_MS * rate);
  return { runMs, stopMs: PACE_CYCLE_MS - runMs };
}

/** Time the clip needs to finish at a speed, from its length at 1x. */
export function webpDurationMs(clipMs: number, rate: number): number {
  return rate > 0 ? Math.round(clipMs / rate) : clipMs;
}

/**
 * The one place a hand detector makes itself known to the app.
 *
 * Nothing registers today, so `getHandLandmarkSource()` returns null and the Mirror screen shows no
 * coach. When a detector lands, its module calls `registerHandLandmarkSource(source)` once at
 * start-up, and only on devices where it can run.
 */
import type { HandLandmarkSource } from '@/features/mirror/handCoach/types';

let registered: HandLandmarkSource | null = null;

/** Pass null to remove the source (tests, or a detector that finds it cannot run). */
export function registerHandLandmarkSource(source: HandLandmarkSource | null): void {
  registered = source;
}

export function getHandLandmarkSource(): HandLandmarkSource | null {
  return registered;
}

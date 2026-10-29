/**
 * Zoom maths shared by the book reader, the sign/picture frames and the picture grids.
 * Two fingers pinch between 1× (fit) and 3×; a quick second tap toggles between 1× and 2×;
 * a zoomed view is panned with one finger and never past its own edges.
 */
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;
/** Zoom is kept in 5% steps, so every pinch settles on a whole-pixel size. */
const STEP = 0.05;
/** Where a double tap zooms to. */
export const DOUBLE_TAP_ZOOM = 2;
/** Two taps this close in time (ms) and place (dp) count as a double tap. */
export const DOUBLE_TAP_MS = 300;
export const DOUBLE_TAP_SLOP = 32;

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) {
    return MIN_ZOOM;
  }
  const stepped = Math.round(zoom / STEP) * STEP;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(stepped * 100) / 100));
}

export interface TouchPoint {
  pageX: number;
  pageY: number;
}

export function touchDistance(a: TouchPoint, b: TouchPoint): number {
  return Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
}

/** Zoom after the fingers moved from `startDistance` apart to `distance` apart. */
export function pinchZoom(startZoom: number, startDistance: number, distance: number): number {
  if (startDistance <= 0) {
    return clampZoom(startZoom);
  }
  return clampZoom(startZoom * (distance / startDistance));
}

/** A double tap zooms in from fit, and back out to fit from any zoomed level. */
export function doubleTapZoom(zoom: number): number {
  return zoom > MIN_ZOOM ? MIN_ZOOM : DOUBLE_TAP_ZOOM;
}

export interface TapPoint {
  at: number;
  x: number;
  y: number;
}

export function isDoubleTap(previous: TapPoint | null, next: TapPoint): boolean {
  if (!previous) {
    return false;
  }
  return (
    next.at - previous.at <= DOUBLE_TAP_MS &&
    Math.hypot(next.x - previous.x, next.y - previous.y) <= DOUBLE_TAP_SLOP
  );
}

/**
 * Keeps a zoomed view's pan inside its own edges. The view scales about its centre, so at
 * `zoom` it overhangs each side by `size * (zoom - 1) / 2`.
 */
export function clampPan(offset: number, size: number, zoom: number): number {
  const limit = (size * (zoom - 1)) / 2;
  if (!Number.isFinite(offset) || limit <= 0) {
    return 0;
  }
  return Math.min(limit, Math.max(-limit, offset));
}

/**
 * Columns of a picture grid after a pinch. Spreading the fingers (scale above 1) makes the
 * pictures bigger, so fewer columns; pinching in packs more of them on the screen.
 */
export function pinchColumns(startColumns: number, scale: number, min: number, max: number): number {
  if (!Number.isFinite(scale) || scale <= 0) {
    return Math.min(max, Math.max(min, startColumns));
  }
  return Math.min(max, Math.max(min, Math.round(startColumns / scale)));
}

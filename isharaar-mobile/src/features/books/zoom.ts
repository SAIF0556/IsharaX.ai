/**
 * Reader zoom. Two fingers pinch the page in and out, anywhere between 1× (fit to width) and
 * 3×. Wider pages are panned sideways. One finger still scrolls and taps, so reading is unchanged.
 * The zoom maths is shared with the sign frames and picture grids (`@/lib/zoom`).
 */
export { clampZoom, doubleTapZoom, MAX_ZOOM, MIN_ZOOM, pinchZoom, touchDistance } from '@/lib/zoom';
export type { TouchPoint } from '@/lib/zoom';

/** Page width in dp at a zoom level. Rounded so every page is the same whole-pixel width. */
export function zoomedPageWidth(screenWidth: number, zoom: number): number {
  return Math.round(screenWidth * zoom);
}

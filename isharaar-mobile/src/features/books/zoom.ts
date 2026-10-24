/**
 * Reader zoom. A single button cycles through fixed levels, so there is no gesture library and
 * no fiddly pinch for small hands. Wider pages are panned sideways.
 */
export const ZOOM_LEVELS = [1, 1.6, 2.2] as const;
export type ZoomLevel = (typeof ZOOM_LEVELS)[number];

export function nextZoom(current: number): ZoomLevel {
  const index = ZOOM_LEVELS.findIndex(level => level === current);
  // An unknown value (for example from a future build) starts the cycle again at 1×.
  return ZOOM_LEVELS[(index + 1) % ZOOM_LEVELS.length] ?? 1;
}

/** Page width in dp at a zoom level. Rounded so every page is the same whole-pixel width. */
export function zoomedPageWidth(screenWidth: number, zoom: number): number {
  return Math.round(screenWidth * zoom);
}

/** "1.6×" style label for the button (two characters of meaning at most, per FE-1.3). */
export function zoomLabel(zoom: number): string {
  return `${zoom}×`;
}

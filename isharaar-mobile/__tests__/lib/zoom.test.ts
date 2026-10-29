import {
  clampPan,
  clampZoom,
  DOUBLE_TAP_MS,
  DOUBLE_TAP_SLOP,
  DOUBLE_TAP_ZOOM,
  doubleTapZoom,
  isDoubleTap,
  MAX_ZOOM,
  MIN_ZOOM,
  pinchColumns,
} from '@/lib/zoom';

describe('double tap zoom', () => {
  it('zooms in from fit and back out from any zoomed level', () => {
    expect(doubleTapZoom(MIN_ZOOM)).toBe(DOUBLE_TAP_ZOOM);
    expect(doubleTapZoom(1.5)).toBe(MIN_ZOOM);
    expect(doubleTapZoom(MAX_ZOOM)).toBe(MIN_ZOOM);
  });

  it('counts two close taps as a double tap, and nothing else', () => {
    const first = { at: 1000, x: 100, y: 100 };
    expect(isDoubleTap(null, first)).toBe(false);
    expect(isDoubleTap(first, { at: 1000 + DOUBLE_TAP_MS, x: 110, y: 100 })).toBe(true);
    expect(isDoubleTap(first, { at: 1000 + DOUBLE_TAP_MS + 1, x: 100, y: 100 })).toBe(false);
    expect(isDoubleTap(first, { at: 1100, x: 100 + DOUBLE_TAP_SLOP + 1, y: 100 })).toBe(false);
  });
});

describe('pan limits', () => {
  it('cannot pan at fit, and stops at the edge when zoomed', () => {
    expect(clampPan(50, 300, 1)).toBe(0);
    // At 2× a 300 dp view overhangs 150 dp each side.
    expect(clampPan(500, 300, 2)).toBe(150);
    expect(clampPan(-500, 300, 2)).toBe(-150);
    expect(clampPan(40, 300, 2)).toBe(40);
  });

  it('ignores a pan that is not a number', () => {
    expect(clampPan(Number.NaN, 300, 2)).toBe(0);
  });
});

describe('grid pinch', () => {
  it('spreading the fingers makes fewer, bigger tiles; pinching in makes more', () => {
    expect(pinchColumns(3, 2, 1, 4)).toBe(2);
    expect(pinchColumns(3, 3, 1, 4)).toBe(1);
    expect(pinchColumns(3, 0.5, 1, 4)).toBe(4);
  });

  it('stays inside the allowed columns and survives a bad scale', () => {
    expect(pinchColumns(2, 10, 1, 3)).toBe(1);
    expect(pinchColumns(2, 0.1, 1, 3)).toBe(3);
    expect(pinchColumns(2, Number.NaN, 1, 3)).toBe(2);
    expect(pinchColumns(2, 0, 1, 3)).toBe(2);
  });
});

describe('clampZoom', () => {
  it('keeps to the 1× to 3× range', () => {
    expect(clampZoom(0.2)).toBe(MIN_ZOOM);
    expect(clampZoom(9)).toBe(MAX_ZOOM);
  });
});

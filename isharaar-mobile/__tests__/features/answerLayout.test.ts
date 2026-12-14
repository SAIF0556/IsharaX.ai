import {
  fitTiles,
  nextStimulusAspect,
  planAnswerLayout,
  STIMULUS_ASPECTS,
} from '@/features/play/answerLayout';

const base = { columns: 2, ratio: 4 / 3, gap: 12, minTileHeight: 72 };

describe('fitTiles', () => {
  it('uses the full column width when there is plenty of height', () => {
    const r = fitTiles({ ...base, width: 360, height: 800, count: 4 });
    expect(r.tileWidth).toBe(174); // (360 - 12) / 2
    expect(r.tileHeight).toBe(130); // 174 * 3/4
    expect(r.fits).toBe(true);
  });

  it('shrinks the tiles so every row fits the height instead of overflowing', () => {
    // Two rows must fit in 200 dp: (200 - 12) / 2 = 94 per row.
    const r = fitTiles({ ...base, width: 360, height: 200, count: 4 });
    expect(r.tileHeight).toBe(94);
    expect(r.tileWidth).toBe(125); // 94 * 4/3, floored
    expect(r.rows * r.tileHeight + 12 * (r.rows - 1)).toBeLessThanOrEqual(200);
    expect(r.fits).toBe(true);
  });

  it('never goes below the minimum tile height, and reports that it does not fit', () => {
    const r = fitTiles({ ...base, width: 360, height: 120, count: 4 });
    expect(r.tileHeight).toBe(72);
    expect(r.fits).toBe(false);
  });

  it('is never zero-sized, even before the container has been measured', () => {
    const r = fitTiles({ ...base, width: 0, height: 0, count: 3 });
    expect(r.tileWidth).toBeGreaterThan(0);
    expect(r.tileHeight).toBeGreaterThan(0);
    expect(r.fits).toBe(true);
  });

  it('handles an odd number of tiles (two rows for three) and a single tile', () => {
    expect(fitTiles({ ...base, width: 360, height: 800, count: 3 }).rows).toBe(
      2,
    );
    const one = fitTiles({ ...base, width: 360, height: 800, count: 1 });
    expect(one.rows).toBe(1);
    expect(one.tileWidth).toBeGreaterThan(0);
  });

  it('copes with nonsense input without throwing or returning NaN', () => {
    const r = fitTiles({
      width: 360,
      height: 400,
      count: 0,
      columns: 0,
      ratio: 0,
      gap: 12,
      minTileHeight: 72,
    });
    expect(Number.isFinite(r.tileWidth)).toBe(true);
    expect(Number.isFinite(r.tileHeight)).toBe(true);
  });
});

describe('nextStimulusAspect', () => {
  it('walks from 4:3 to wider frames and then stops', () => {
    expect(nextStimulusAspect(STIMULUS_ASPECTS[0])).toBe(STIMULUS_ASPECTS[1]);
    expect(nextStimulusAspect(STIMULUS_ASPECTS[1])).toBe(STIMULUS_ASPECTS[2]);
    expect(nextStimulusAspect(STIMULUS_ASPECTS[2])).toBeNull();
  });
  it('restarts at 4:3 for a value it does not know, rather than looping', () => {
    expect(nextStimulusAspect(1.5)).toBe(STIMULUS_ASPECTS[0]);
  });
});

describe('planAnswerLayout', () => {
  // A 360 x 640 dp phone, picture game: title 50, buttons 96, three gaps of 12, sign frame 328 wide.
  const phone = {
    width: 328,
    fixedHeight: 146,
    gapCount: 3,
    gap: 12,
    frameWidth: 328,
    count: 4,
    columns: 2,
    ratio: 1,
    minTileHeight: 88,
    compactMinTileHeight: 64,
  };

  it('keeps the usual 4:3 sign and full-size tiles on a tall screen', () => {
    const plan = planAnswerLayout({ ...phone, outerHeight: 900 });
    expect(plan.aspect).toBeCloseTo(4 / 3);
    expect(plan.scrolls).toBe(false);
    expect(plan.fit.fits).toBe(true);
  });

  it('shows a shorter sign frame before it shrinks tiles or scrolls', () => {
    // 4:3 sign = 246 dp. Needs 246 + 146 + 36 + 188 = 616 > 560, but a 2:1 sign (164) fits.
    const plan = planAnswerLayout({ ...phone, outerHeight: 560 });
    expect(plan.aspect).toBeGreaterThan(4 / 3);
    expect(plan.scrolls).toBe(false);
    expect(plan.fit.tileHeight).toBeGreaterThanOrEqual(88);
  });

  it('uses compact tiles when even the shortest sign leaves too little room for full ones', () => {
    // Shortest sign (2:1 = 164 dp) leaves 500 - 146 - 36 - 164 = 154 dp: two rows of 88 need 188,
    // two compact rows of 64 need only 140.
    const plan = planAnswerLayout({ ...phone, outerHeight: 500 });
    expect(plan.aspect).toBe(STIMULUS_ASPECTS[STIMULUS_ASPECTS.length - 1]);
    expect(plan.scrolls).toBe(false);
    expect(plan.fit.tileHeight).toBeGreaterThanOrEqual(64);
    expect(plan.fit.tileHeight).toBeLessThan(88);
  });

  it('scrolls when even compact tiles do not fit', () => {
    expect(planAnswerLayout({ ...phone, outerHeight: 470 }).scrolls).toBe(true);
  });

  it('scrolls only as a last resort, keeping tiles at their normal minimum size', () => {
    const plan = planAnswerLayout({ ...phone, outerHeight: 300 });
    expect(plan.scrolls).toBe(true);
    expect(plan.fit.tileHeight).toBe(88);
  });

  it('never lets the tiles and sign together exceed the region unless it scrolls', () => {
    for (const outerHeight of [
      300, 400, 470, 520, 560, 640, 700, 800, 900, 1100,
    ]) {
      const plan = planAnswerLayout({ ...phone, outerHeight });
      if (plan.scrolls) continue;
      const sign = phone.frameWidth / plan.aspect;
      const total =
        phone.fixedHeight +
        phone.gap * phone.gapCount +
        sign +
        plan.fit.rows * plan.fit.tileHeight +
        phone.gap * (plan.fit.rows - 1);
      expect(total).toBeLessThanOrEqual(outerHeight + 1);
    }
  });

  it('plans a question with no sign on top (print to sign) using the whole height', () => {
    const plan = planAnswerLayout({
      ...phone,
      frameWidth: 0,
      gapCount: 2,
      fixedHeight: 150,
      ratio: 4 / 3,
      minTileHeight: 72,
      outerHeight: 520,
    });
    expect(plan.scrolls).toBe(false);
    expect(plan.fit.fits).toBe(true);
  });

  it('is calm before anything has been measured', () => {
    const plan = planAnswerLayout({ ...phone, outerHeight: 0, width: 0 });
    expect(plan.scrolls).toBe(false);
    expect(plan.fit.tileHeight).toBeGreaterThan(0);
  });

  it('fits an 8-card 2-column memory board onto a small 328x420 region without overflowing', () => {
    const r = fitTiles({ width: 328, height: 420, count: 8, columns: 2, ratio: 1.15, gap: 12, minTileHeight: 72 });
    expect(r.rows).toBe(4);
    expect(r.fits).toBe(true);
    expect(4 * r.tileHeight + 3 * 12).toBeLessThanOrEqual(420);
  });
});

import { PACE_CYCLE_MS, WEBP_FRAME_MS, paceFor, webpDurationMs } from '@/features/chaincard/webpPacing';

describe('webpPacing', () => {
  it('runs continuously at 1x or faster', () => {
    expect(paceFor(1)).toBeNull();
    expect(paceFor(1.5)).toBeNull();
  });

  it('averages to the chosen rate for slow speeds', () => {
    for (const rate of [0.5, 0.75]) {
      const pace = paceFor(rate);
      expect(pace).not.toBeNull();
      const { runMs, stopMs } = pace as { runMs: number; stopMs: number };
      expect(runMs + stopMs).toBe(PACE_CYCLE_MS);
      expect(Math.abs(runMs / PACE_CYCLE_MS - rate)).toBeLessThan(0.02);
    }
  });

  it('ignores nonsense rates', () => {
    expect(paceFor(0)).toBeNull();
    expect(paceFor(-1)).toBeNull();
    expect(paceFor(NaN)).toBeNull();
  });

  it('stretches the clip time by the rate', () => {
    expect(webpDurationMs(2000, 0.5)).toBe(4000);
    expect(webpDurationMs(2000, 1)).toBe(2000);
    expect(webpDurationMs(2000, 0)).toBe(2000);
    expect(WEBP_FRAME_MS).toBe(67);
  });
});

import { createBoxTracker, iou } from '@/features/scanner/boxTracker';
import { affineFromPoints, applyAffine, hitTest, invertAffine, mapRect } from '@/features/scanner/geometry';
import { chooseOcrInterval, OCR_INTERVAL_MS, p95, pushLatency } from '@/features/scanner/ocrRate';

describe('sensor → preview mapping', () => {
  // A portrait preview (360×480) showing a landscape sensor rotated 90°, cropped to fill:
  // view.x = 430 - 0.25·sensor.y ; view.y = 0.25·sensor.x
  const truth = (p: { x: number; y: number }) => ({ x: 430 - 0.25 * p.y, y: 0.25 * p.x });
  const viewCorners = [
    { x: 0, y: 0 },
    { x: 360, y: 0 },
    { x: 0, y: 480 },
  ] as const;
  // What convertViewPointToCameraPoint returns for those corners (inverse of `truth`).
  const cameraCorners = viewCorners.map(v => ({ x: 4 * v.y, y: 4 * (430 - v.x) })) as unknown as readonly [
    { x: number; y: number },
    { x: number; y: number },
    { x: number; y: number },
  ];
  const toView = invertAffine(affineFromPoints(viewCorners, cameraCorners));

  it('recovers the exact preview transform, including the 90° rotation', () => {
    for (const p of [
      { x: 0, y: 0 },
      { x: 1000, y: 200 },
      { x: 1919, y: 1079 },
    ]) {
      const got = applyAffine(toView, p);
      expect(got.x).toBeCloseTo(truth(p).x, 6);
      expect(got.y).toBeCloseTo(truth(p).y, 6);
    }
  });

  it('maps a sensor-space word box to an axis-aligned view box', () => {
    const box = mapRect(toView, { x: 400, y: 800, width: 200, height: 40 });
    expect(box.x).toBeCloseTo(430 - 0.25 * 840);
    expect(box.y).toBeCloseTo(100);
    expect(box.width).toBeCloseTo(10);
    expect(box.height).toBeCloseTo(50);
  });

  it('inverts cleanly (view → sensor → view)', () => {
    const back = applyAffine(toView, applyAffine(invertAffine(toView), { x: 123, y: 321 }));
    expect(back.x).toBeCloseTo(123, 6);
    expect(back.y).toBeCloseTo(321, 6);
  });

  it('rejects degenerate input', () => {
    expect(() =>
      affineFromPoints(
        [
          { x: 0, y: 0 },
          { x: 1, y: 1 },
          { x: 2, y: 2 },
        ],
        cameraCorners,
      ),
    ).toThrow(/collinear/);
  });
});

describe('hitTest', () => {
  const boxes = [
    { id: 1, x: 10, y: 10, width: 40, height: 20 },
    { id: 2, x: 60, y: 10, width: 40, height: 20 },
  ];

  it('finds the box under the finger', () => {
    expect(hitTest(boxes, { x: 20, y: 20 })?.id).toBe(1);
  });

  it('forgives near misses by the slop distance (small hands)', () => {
    expect(hitTest(boxes, { x: 5, y: 35 })?.id).toBe(1);
    expect(hitTest(boxes, { x: 5, y: 60 })).toBeNull();
  });

  it('prefers the nearest centre when grown boxes overlap', () => {
    expect(hitTest(boxes, { x: 56, y: 20 })?.id).toBe(2);
  });
});

describe('IoU box tracker', () => {
  it('computes IoU', () => {
    expect(iou({ x: 0, y: 0, width: 10, height: 10 }, { x: 0, y: 0, width: 10, height: 10 })).toBe(1);
    expect(iou({ x: 0, y: 0, width: 10, height: 10 }, { x: 20, y: 0, width: 10, height: 10 })).toBe(0);
  });

  it('keeps stable ids and damps jitter to well under 8 px', () => {
    const tracker = createBoxTracker();
    const first = tracker.update([{ text: 'plant', x: 100, y: 100, width: 80, height: 30 }]);
    let last = first;
    const jitter = [6, -6, 5, -5, 6, -6];
    for (const dx of jitter) {
      last = tracker.update([{ text: 'plant', x: 100 + dx, y: 100, width: 80, height: 30 }]);
      expect(last[0]?.id).toBe(first[0]?.id);
    }
    expect(Math.abs((last[0]?.x ?? 0) - 100)).toBeLessThan(4);
  });

  it('keeps a box through one missed frame, then drops it', () => {
    const tracker = createBoxTracker();
    tracker.update([{ text: 'leaf', x: 0, y: 0, width: 10, height: 10 }]);
    expect(tracker.update([])).toHaveLength(1);
    expect(tracker.update([])).toHaveLength(0);
  });

  it('never matches boxes with different text', () => {
    const tracker = createBoxTracker();
    const a = tracker.update([{ text: 'cat', x: 0, y: 0, width: 10, height: 10 }]);
    const b = tracker.update([{ text: 'cut', x: 0, y: 0, width: 10, height: 10 }]);
    expect(b.find(box => box.text === 'cut')?.id).not.toBe(a[0]?.id);
  });
});

describe('adaptive OCR rate', () => {
  it('runs ~5/s while p95 latency is within 150 ms', () => {
    expect(chooseOcrInterval(Array(20).fill(90), 0)).toBe(OCR_INTERVAL_MS.normal);
  });

  it('drops to 3/s when p95 exceeds 150 ms', () => {
    expect(chooseOcrInterval([...Array(18).fill(90), 200, 220], 0)).toBe(OCR_INTERVAL_MS.slow);
  });

  it('drops to 2/s under severe thermal status', () => {
    expect(chooseOcrInterval(Array(20).fill(50), 3)).toBe(OCR_INTERVAL_MS.hot);
  });

  it('p95 and a bounded window', () => {
    expect(p95([])).toBe(0);
    expect(p95(Array.from({ length: 100 }, (_, i) => i + 1))).toBe(95);
    let window: number[] = [];
    for (let i = 0; i < 50; i++) {
      window = pushLatency(window, i);
    }
    expect(window).toHaveLength(20);
    expect(window.at(-1)).toBe(49);
  });
});

/**
 * Adaptive OCR rate (Frontend Tech Doc FE-1.9 step 6 and "thermal throttling").
 *
 * Default ~5 recognitions/s. If p95 ML Kit latency over the recent window exceeds 150 ms,
 * drop to 3/s. Under severe thermal status, drop to 2/s. Computed on the JS thread from
 * each result's latency and published to the frame thread, which only compares timestamps.
 */

export const OCR_INTERVAL_MS = { normal: 200, slow: 333, hot: 500 } as const;
export const LATENCY_BUDGET_MS = 150;
/** PowerManager.THERMAL_STATUS_SEVERE */
export const THERMAL_SEVERE = 3;
const WINDOW = 20;

export function p95(samples: readonly number[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const sorted = [...samples].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95) - 1);
  return sorted[index] ?? 0;
}

export function chooseOcrInterval(latencies: readonly number[], thermalStatus: number): number {
  if (thermalStatus >= THERMAL_SEVERE) {
    return OCR_INTERVAL_MS.hot;
  }
  return p95(latencies) > LATENCY_BUDGET_MS ? OCR_INTERVAL_MS.slow : OCR_INTERVAL_MS.normal;
}

/** Keeps the last WINDOW latency samples. */
export function pushLatency(samples: readonly number[], latencyMs: number): number[] {
  const next = samples.length >= WINDOW ? samples.slice(samples.length - WINDOW + 1) : samples.slice();
  next.push(latencyMs);
  return next;
}

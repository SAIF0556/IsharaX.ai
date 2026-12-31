import { UNKNOWN_LABEL } from '@/features/mirror/handCoach/classifier';
import { INITIAL_HOLD, stepHold, type HoldObservation, type HoldOptions, type HoldStep } from '@/features/mirror/handCoach/holdTimer';

/** Feeds observations in order and returns every step. */
function run(observations: readonly HoldObservation[], options?: HoldOptions): HoldStep[] {
  const steps: HoldStep[] = [];
  let state = INITIAL_HOLD;
  for (const seen of observations) {
    const step = stepHold(state, seen, options);
    steps.push(step);
    state = step.state;
  }
  return steps;
}

/** `label` seen every `every` ms from `from` to `to` inclusive. */
function frames(label: string, from: number, to: number, every = 66, confidence = 0.95): HoldObservation[] {
  const out: HoldObservation[] = [];
  for (let t = from; t <= to; t += every) {
    out.push({ label, confidence, timestamp: t });
  }
  return out;
}

const completions = (steps: readonly HoldStep[]) => steps.map(s => s.completed).filter(c => c !== null);

describe('hold timer (FRD 3.9: 600 ms at >= 0.80)', () => {
  it('counts a letter once it has been held for 600 ms, and only once', () => {
    const steps = run(frames('a', 1000, 2500));
    expect(completions(steps)).toEqual(['a']);
    const firedAt = steps.findIndex(s => s.completed === 'a');
    expect(1000 + firedAt * 66).toBeGreaterThanOrEqual(1600);
    expect(1000 + (firedAt - 1) * 66).toBeLessThan(1600);
    // Progress climbs while holding, and drops to 0 after counting (let go to count again).
    expect(steps[0]?.progress).toBe(0);
    expect(steps[4]?.progress).toBeCloseTo((4 * 66) / 600, 5);
    expect(steps[firedAt]?.progress).toBe(1);
    expect(steps[firedAt + 1]?.progress).toBe(0);
  });

  it('counts the same letter again after it is let go', () => {
    const steps = run([...frames('a', 0, 700), { label: UNKNOWN_LABEL, confidence: 0.2, timestamp: 766 }, ...frames('a', 832, 1600)]);
    expect(completions(steps)).toEqual(['a', 'a']);
  });

  it('starts over when the letter changes', () => {
    const steps = run([...frames('a', 0, 500), ...frames('b', 566, 1000)]);
    expect(completions(steps)).toEqual([]);
    expect(steps[steps.length - 1]?.state).toMatchObject({ label: 'b', since: 566 });
  });

  it('starts over on unknown, low confidence or lost hands', () => {
    for (const dip of [
      { label: UNKNOWN_LABEL, confidence: 0.95 },
      { label: 'a', confidence: 0.79 },
      { label: UNKNOWN_LABEL, confidence: 0 },
    ]) {
      const steps = run([...frames('a', 0, 400), { ...dip, timestamp: 466 }, ...frames('a', 532, 1000)]);
      expect(completions(steps)).toEqual([]);
      expect(steps[steps.length - 1]?.state.since).toBe(532);
    }
  });

  it('starts over when frames stall for longer than the allowed gap', () => {
    expect(completions(run([...frames('a', 0, 300), ...frames('a', 700, 900)]))).toEqual([]);
    // A short hiccup (within 300 ms) keeps the hold going.
    expect(completions(run([...frames('a', 0, 300), ...frames('a', 550, 700)]))).toEqual(['a']);
  });

  it('starts over if time goes backwards', () => {
    const steps = run([...frames('a', 1000, 1400), { label: 'a', confidence: 0.95, timestamp: 900 }]);
    expect(steps[steps.length - 1]?.state.since).toBe(900);
  });

  it('accepts a custom hold time and confidence', () => {
    expect(completions(run(frames('a', 0, 400, 50), { holdMs: 300 }))).toEqual(['a']);
    expect(completions(run(frames('a', 0, 1000, 50, 0.85), { minConfidence: 0.9 }))).toEqual([]);
  });
});

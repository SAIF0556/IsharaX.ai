import { act, renderHook } from '@testing-library/react-native';
import { compileTemplateFile } from '@/features/mirror/handCoach/classifier';
import { createFakeHandLandmarkSource, type FakeHandLandmarkSource } from '@/features/mirror/handCoach/fakeSource';
import type { Hand, HandLandmarkSource } from '@/features/mirror/handCoach/types';
import { useHandCoach, type UseHandCoachOptions } from '@/features/mirror/handCoach/useHandCoach';
import { frameOf, NO_HANDS, OPEN, POINT, pose, sample, templateFile, VEE } from './_support/handCoachFixtures';

// Synthetic shapes with arbitrary letter labels: NOT ISL letters.
const templates = compileTemplateFile(templateFile([sample('a', [pose(OPEN)]), sample('b', [pose(POINT)]), sample('c', [pose(VEE)])]));
const A = pose(OPEN, { jitter: 0.01, seed: 4 });
const B = pose(POINT, { jitter: 0.01, seed: 5 });
const C = pose(VEE, { jitter: 0.01, seed: 6 });

type Props = { source: HandLandmarkSource | null } & Partial<UseHandCoachOptions>;

async function setup(source: HandLandmarkSource | null, overrides: Partial<UseHandCoachOptions> = {}) {
  const onLetterDone = jest.fn();
  const onWordDone = jest.fn();
  const hook = await renderHook(
    (props: Props) =>
      useHandCoach(props.source, { word: 'abb', templates, active: true, onLetterDone, onWordDone, ...overrides, ...props }),
    { initialProps: { source } },
  );
  return { ...hook, onLetterDone, onWordDone };
}

let clock = 0;
beforeEach(() => {
  clock = 1000;
});

/** Shows `hand` to the source for `ms`, one frame every 50 ms. */
async function show(source: FakeHandLandmarkSource, hand: Hand, ms = 700) {
  await act(async () => {
    const end = clock + ms;
    for (; clock <= end; clock += 50) {
      source.emit(frameOf([hand], clock));
    }
  });
}

async function noHands(source: FakeHandLandmarkSource) {
  await act(async () => {
    source.emit(NO_HANDS(clock));
    clock += 50;
  });
}

describe('useHandCoach (AGENT-02)', () => {
  it('subscribes only while active and a source exists, and lets go on deactivate and unmount', async () => {
    const source = createFakeHandLandmarkSource();
    const hook = await setup(null);
    expect(hook.result.current.status).toBe('off');

    await hook.rerender({ source, active: false });
    expect(source.subscriberCount).toBe(0);
    expect(hook.result.current.status).toBe('off');

    await hook.rerender({ source, active: true });
    expect(source.subscriberCount).toBe(1);
    expect(hook.result.current.status).toBe('running');

    await hook.rerender({ source, active: false });
    expect(source.subscriberCount).toBe(0);

    await hook.rerender({ source, active: true });
    await hook.unmount();
    expect(source.subscriberCount).toBe(0);
  });

  it('spells a word with a double letter, reporting each letter and the word', async () => {
    const source = createFakeHandLandmarkSource();
    const { result, onLetterDone, onWordDone } = await setup(source);

    await show(source, A);
    expect(onLetterDone).toHaveBeenLastCalledWith({ letter: 'a', index: 0 });
    expect(result.current.session.index).toBe(1);

    await show(source, B);
    expect(onLetterDone).toHaveBeenLastCalledWith({ letter: 'b', index: 1 });
    // Still holding "b": it must be shown again for the second "b".
    await show(source, B, 300);
    expect(onLetterDone).toHaveBeenCalledTimes(2);
    expect(result.current.view.cue).toBe('repeat');

    await noHands(source);
    expect(result.current.view.cue).toBe('showHands');
    await show(source, B);
    expect(onLetterDone).toHaveBeenCalledTimes(3);
    expect(onWordDone).toHaveBeenCalledTimes(1);
    expect(onWordDone).toHaveBeenCalledWith(expect.objectContaining({ word: 'abb', done: 3, skipped: 0, total: 3, endedEarly: false }));
    expect(result.current.session.finished).toBe(true);
  });

  it('shows hold progress for the asked-for letter and ignores other letters', async () => {
    const source = createFakeHandLandmarkSource();
    const { result, onLetterDone } = await setup(source);

    await show(source, C, 1000);
    expect(onLetterDone).not.toHaveBeenCalled();
    expect(result.current.session.index).toBe(0);
    expect(result.current.view).toEqual({ cue: 'none', holdProgress: 0 });

    await show(source, A, 300);
    expect(result.current.view.cue).toBe('holdSteady');
    expect(result.current.view.holdProgress).toBeGreaterThan(0.3);
    expect(result.current.view.holdProgress).toBeLessThan(1);
  });

  it('asks to move to the middle when a hand is at the edge of the picture', async () => {
    const source = createFakeHandLandmarkSource();
    const { result } = await setup(source);
    await show(source, pose(OPEN, { wrist: { x: 0.97, y: 0.75 } }), 100);
    expect(result.current.view.cue).toBe('moveToCentre');
  });

  it('skips, finishes early and restarts', async () => {
    const source = createFakeHandLandmarkSource();
    const { result, onWordDone } = await setup(source);

    await act(async () => result.current.skip());
    expect(result.current.session.statuses).toEqual(['skipped', 'pending', 'pending']);
    await act(async () => result.current.finish());
    expect(onWordDone).toHaveBeenCalledWith(expect.objectContaining({ done: 0, skipped: 1, endedEarly: true }));
    await act(async () => result.current.restart());
    expect(result.current.session.statuses).toEqual(['pending', 'pending', 'pending']);
    expect(result.current.session.finished).toBe(false);
  });

  it('starts over when the word changes', async () => {
    const source = createFakeHandLandmarkSource();
    const hook = await setup(source);
    await show(source, A);
    expect(hook.result.current.session.index).toBe(1);
    await hook.rerender({ source, word: 'cab' });
    expect(hook.result.current.session.letters).toEqual(['c', 'a', 'b']);
    expect(hook.result.current.session.index).toBe(0);
  });

  it('fails safe when the detector cannot start', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const source = createFakeHandLandmarkSource();
    source.throwOnSubscribe = new Error('native module missing');
    const { result } = await setup(source);
    expect(result.current.status).toBe('failed');
    expect(source.subscriberCount).toBe(0);
    expect(warn).toHaveBeenCalledWith('[warn] mirror.coach_source_failed', expect.anything());
    warn.mockRestore();
  });

  it('fails safe and lets go when the detector reports an error', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const source = createFakeHandLandmarkSource();
    const { result } = await setup(source);
    expect(result.current.status).toBe('running');
    await act(async () => source.fail(new Error('landmarker crashed')));
    expect(result.current.status).toBe('failed');
    expect(source.subscriberCount).toBe(0);
    expect(warn).toHaveBeenCalledWith('[warn] mirror.coach_source_failed', expect.anything());
    warn.mockRestore();
  });
});

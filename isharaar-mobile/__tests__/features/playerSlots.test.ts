import { needsRewind, planSlots } from '@/features/chaincard/playerSlots';

describe('planSlots with a single player', () => {
  const clip = (name: string) => ({ mp4: `m/${name}.mp4`, webp: null, durationMs: 1000 });
  const steps = [
    { kind: 'video', phase: 'sign', clip: clip('sign') },
    { kind: 'video', phase: 'fingerspell', clip: clip('p'), charIndex: 0 },
    { kind: 'video', phase: 'fingerspell', clip: clip('l'), charIndex: 1 },
    { kind: 'video', phase: 'fingerspell', clip: clip('a'), charIndex: 2 },
  ] as const;

  it('shows every clip in the same player, so no step plays to a hidden surface', () => {
    for (let i = 0; i < steps.length; i += 1) {
      const plan = planSlots(steps, i, false, 1);
      expect(plan.active).toBe(0);
      expect(plan.slots[1]).toBeNull();
      expect(plan.slots[0]).toMatchObject({ stepIndex: i });
    }
  });

  it('still alternates two players when asked to', () => {
    expect(planSlots(steps, 1, false, 2).active).toBe(1);
    expect(planSlots(steps, 2, false, 2).active).toBe(0);
  });
});

describe('needsRewind for doubled letters and loops', () => {
  const clip = (name: string) => ({ mp4: `fs/${name}.mp4`, webp: null, durationMs: 1000 });
  const bookSteps = [
    { kind: 'video', phase: 'sign', clip: clip('book') },
    { kind: 'video', phase: 'fingerspell', clip: clip('b'), charIndex: 0 },
    { kind: 'video', phase: 'fingerspell', clip: clip('o'), charIndex: 1 },
    { kind: 'video', phase: 'fingerspell', clip: clip('o'), charIndex: 2 },
    { kind: 'video', phase: 'fingerspell', clip: clip('k'), charIndex: 3 },
  ] as const;

  const at = (index: number) => {
    const plan = planSlots(bookSteps, index, true, 1);
    return { index, uri: plan.slots[plan.active!]!.uri };
  };

  it('rewinds on doubled letters (o -> o) and loop wraps, not on distinct forward letters (b -> o)', () => {
    expect(needsRewind(null, at(0))).toBe(false);
    expect(needsRewind(at(1), at(2))).toBe(false);
    expect(needsRewind(at(2), at(3))).toBe(true);
    expect(needsRewind(at(4), at(0))).toBe(true);
  });
});

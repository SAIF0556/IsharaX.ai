import { chooseHuntWords, isComplete, markFound, type HuntState } from '@/features/play/hunt';
import { seededRng } from '@/features/play/rng';

describe('scan hunt', () => {
  it('prefers the learner\'s own words, then fills from the pack, never repeating', () => {
    const ids = chooseHuntWords(['a', 'b'], ['a', 'b', 'c', 'd', 'e'], seededRng(1));
    expect(ids).toHaveLength(3);
    expect(new Set(ids).size).toBe(3);
    expect(ids.filter(id => id === 'a' || id === 'b')).toHaveLength(2);
  });

  it('uses only what exists when there are fewer words than targets', () => {
    expect(chooseHuntWords([], ['x'], seededRng(1))).toEqual(['x']);
    expect(chooseHuntWords([], [], seededRng(1))).toEqual([]);
  });

  it('marks a target found once, ignores other words, and completes when all are found', () => {
    let state: HuntState = { targets: ['a', 'b'], found: [] };
    expect(markFound(state, 'zzz')).toBe(state);
    state = markFound(state, 'a');
    expect(markFound(state, 'a')).toBe(state);
    expect(isComplete(state)).toBe(false);
    state = markFound(state, 'b');
    expect(isComplete(state)).toBe(true);
    expect(isComplete({ targets: [], found: [] })).toBe(false);
  });
});

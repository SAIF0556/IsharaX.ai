import {
  displayState,
  EMPTY_STREAK,
  growGarden,
  parseBadges,
  parseGarden,
  recordActivity,
  starsForAnswer,
  unlockedBadges,
} from '@/features/rewards/rewardsRules';

describe('rewards rules (FE-2.4)', () => {
  it('counts consecutive days and never resets to zero after a gap', () => {
    let s = recordActivity(EMPTY_STREAK, 100);
    s = recordActivity(s, 101);
    s = recordActivity(s, 102);
    expect(s).toMatchObject({ days: 3, state: 'active' });
    expect(displayState(s, 103)).toBe('active');
    expect(displayState(s, 105)).toBe('paused');
    const back = recordActivity(s, 120);
    expect(back.days).toBe(4);
    expect(back.state).toBe('active');
  });

  it('ignores a second session on the same day and a clock set backwards', () => {
    const s = recordActivity(recordActivity(EMPTY_STREAK, 100), 101);
    expect(recordActivity(s, 101)).toEqual(s);
    expect(recordActivity(s, 90).days).toBe(2);
    expect(recordActivity(s, 90).lastActiveDay).toBe(101);
  });

  it('never lets the streak count decrease', () => {
    let s = EMPTY_STREAK;
    let last = 0;
    for (const day of [1, 2, 9, 9, 3, 40, 41, 30]) {
      s = recordActivity(s, day);
      expect(s.days).toBeGreaterThanOrEqual(last);
      last = s.days;
    }
  });

  it('awards a star for every answer, two for first-try correct', () => {
    expect(starsForAnswer({ correct: true, hinted: false })).toBe(2);
    expect(starsForAnswer({ correct: true, hinted: true })).toBe(1);
    expect(starsForAnswer({ correct: false, hinted: false })).toBe(1);
  });

  it('unlocks each badge once, at its threshold', () => {
    expect(unlockedBadges({ mastered: 10, streakDays: 3 }, [])).toEqual(['first_word', 'words_10', 'days_3']);
    expect(unlockedBadges({ mastered: 10, streakDays: 3 }, ['first_word', 'words_10', 'days_3'])).toEqual([]);
  });

  it('grows one deterministic flower per mastered word and never removes one', () => {
    const one = growGarden({ plants: [] }, ['w_a', 'w_b']);
    expect(one.plants).toHaveLength(2);
    expect(growGarden(one, ['w_a', 'w_b'])).toBe(one);
    expect(growGarden(one, ['w_a'])).toBe(one);
    expect(growGarden({ plants: [] }, ['w_a']).plants[0]?.kind).toBe(growGarden({ plants: [] }, ['w_a']).plants[0]?.kind);
  });

  it('survives corrupt stored JSON', () => {
    expect(parseGarden('{oops')).toEqual({ plants: [] });
    expect(parseGarden('{"plants":[{"wordId":"w","kind":"rose"},{"wordId":"x","kind":"daisy"}]}').plants).toHaveLength(1);
    expect(parseBadges('nope')).toEqual([]);
  });
});

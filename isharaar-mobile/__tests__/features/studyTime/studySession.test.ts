import { createMMKV } from 'react-native-mmkv';
import { createSettings } from '@/data/kv/settings';
import { isActive, minutesLeft, minutesStudied } from '@/features/studyTime/studySession';

// react-native-mmkv v4 returns an in-memory mock automatically under Jest.
const fresh = () => {
  const store = createMMKV({ id: `test-${Math.random()}` });
  return { store, settings: createSettings(store) };
};
const s = { profileId: 'p1', startedAt: 0, endsAt: 30 * 60_000, lockRequested: true, pinned: false, buzzCount: 0 };

describe('study session (study time)', () => {
  it('round-trips a study session and clears it with null', () => {
    const { settings } = fresh();
    settings.setStudySession(s);
    expect(settings.getStudySession()).toEqual(s);
    settings.setStudySession(null);
    expect(settings.getStudySession()).toBeNull();
  });

  it('treats malformed JSON as no session', () => {
    const { store, settings } = fresh();
    store.set('studySession', '{bad');
    expect(settings.getStudySession()).toBeNull();
  });

  it('treats a value of the wrong shape as no session', () => {
    const { store, settings } = fresh();
    for (const raw of ['null', '{}', JSON.stringify({ ...s, endsAt: 'soon' }), JSON.stringify({ ...s, profileId: '' })]) {
      store.set('studySession', raw);
      expect(settings.getStudySession()).toBeNull();
    }
  });

  it('is active only before endsAt', () => {
    expect(isActive(s, 30 * 60_000 - 1)).toBe(true);
    expect(isActive(s, 30 * 60_000)).toBe(false);
    expect(isActive(null, 0)).toBe(false);
  });

  it('a session whose start is in the future is not active', () => {
    expect(isActive({ ...s, startedAt: 1_000 }, 999)).toBe(false);
    expect(isActive({ ...s, startedAt: 1_000 }, 1_000)).toBe(true);
  });

  it('a session ending more than 60 minutes ahead is not active', () => {
    const long = { ...s, endsAt: 60 * 60_000 };
    expect(isActive(long, 0)).toBe(true);
    expect(isActive({ ...long, endsAt: long.endsAt + 1 }, 0)).toBe(false);
  });

  it('never counts negative minutes studied', () => {
    expect(minutesStudied({ ...s, startedAt: 10 * 60_000 }, 0)).toBe(0);
  });

  it('counts minutes left up and minutes studied to the end time', () => {
    expect(minutesLeft(s, 60_001)).toBe(29);
    expect(minutesLeft(s, 31 * 60_000)).toBe(0);
    expect(minutesStudied(s, 99 * 60_000)).toBe(30);
  });
});

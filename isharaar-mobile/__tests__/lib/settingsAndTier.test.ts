import { createMMKV } from 'react-native-mmkv';
import { createSettings } from '@/data/kv/settings';
import { classifyDeviceTier } from '@/lib/deviceTier';

// react-native-mmkv v4 returns an in-memory mock automatically under Jest.
const fresh = () => createSettings(createMMKV({ id: `test-${Math.random()}` }));
const GB = 1024 ** 3;

describe('settings service (MMKV v4)', () => {
  it('remembers that a language was chosen', () => {
    const s = fresh();
    s.setLanguage('hi');
    expect(s.getLanguage()).toBe('hi');
    expect(s.getLanguageChosen()).toBe(true);
  });

  it('has safe defaults', () => {
    const s = fresh();
    expect(s.getCurrentProfileId()).toBeUndefined();
    expect(s.getLanguage()).toBe('en');
    expect(s.getLanguageChosen()).toBe(false);
    expect(s.getVideoSpeed()).toBe(1);
    expect(s.getMirror()).toBe(false);
    expect(s.getWifiOnly()).toBe(true);
    expect(s.getAutoFreeLimitMB()).toBe(500);
    expect(s.getTierOverride()).toBeUndefined();
  });

  it('round-trips values and removes keys with .remove()', () => {
    const s = fresh();
    s.setCurrentProfileId('opaque-id');
    s.setLanguage('en');
    s.setVideoSpeed(0.75);
    s.setTierOverride('C');
    expect(s.getCurrentProfileId()).toBe('opaque-id');
    expect(s.getLanguage()).toBe('en');
    expect(s.getVideoSpeed()).toBe(0.75);
    expect(s.getTierOverride()).toBe('C');
    s.clearCurrentProfile();
    s.setTierOverride(undefined);
    expect(s.getCurrentProfileId()).toBeUndefined();
    expect(s.getTierOverride()).toBeUndefined();
  });

  it('never stores anything personal: only an opaque profile id', () => {
    const store = createMMKV({ id: 'audit' });
    const s = createSettings(store);
    s.setCurrentProfileId('opaque-id');
    s.setLanguage('en');
    expect(store.getAllKeys().sort()).toEqual(['currentProfileId', 'lang']);
  });

  it('keeps the answer about saving a sign-in online, and treats a damaged one as not answered', () => {
    const store = createMMKV({ id: `sign-in-${Math.random()}` });
    const s = createSettings(store);
    expect(s.getSignInRecord()).toBeUndefined();
    const sent = { googleId: 'g', role: 'parent', noticeVersion: 'v1', state: 'sent' } as const;
    s.setSignInRecord(sent);
    expect(s.getSignInRecord()).toEqual(sent);
    for (const damaged of ['not json', '{}', JSON.stringify({ ...sent, state: 'odd' }), JSON.stringify({ ...sent, role: null })]) {
      store.set('signInRecord', damaged);
      expect(s.getSignInRecord()).toBeUndefined();
    }
    s.setSignInRecord({ ...sent, role: null, state: 'declined' });
    expect(s.getSignInRecord()?.state).toBe('declined');
    s.clearSignInRecord();
    expect(store.getAllKeys()).toEqual([]);
  });

  it('clamps the auto-free limit', () => {
    const s = fresh();
    s.setAutoFreeLimitMB(10);
    expect(s.getAutoFreeLimitMB()).toBe(100);
  });

  it('clearProfileData removes every per-profile key and clears currentProfileId when matching', () => {
    const store = createMMKV({ id: `clear-${Math.random()}` });
    const s = createSettings(store);
    s.setCurrentProfileId('gone');
    s.setPlaySubject('gone', { klass: 6, subjectId: 'maths' });
    s.setBundledBooks('gone', ['fhgp101.pdf']);
    s.setLessonsDone('gone', ['ch1-l1']);
    s.setServerStudentId('gone', 'srv-1');
    s.setPlaySubject('kept', { klass: 6, subjectId: 'science' });

    s.clearProfileData('gone');

    expect(s.getCurrentProfileId()).toBeUndefined();
    expect(s.getPlaySubject('gone')).toBeNull();
    expect(s.getBundledBooks('gone')).toEqual([]);
    expect(s.getLessonsDone('gone')).toEqual([]);
    expect(s.getServerStudentId('gone')).toBeUndefined();
    expect(s.getPlaySubject('kept')).toEqual({ klass: 6, subjectId: 'science' });
  });
});

describe('device tier probe (FE-1.11)', () => {
  const profile = (ramGb: number, isLowRamDevice = false) => ({
    totalRamBytes: ramGb * GB,
    isLowRamDevice,
    sdkInt: 29,
    maxHardwareDecoders: 4,
  });

  it.each([
    [2, 'C'],
    [3, 'B'],
    [4, 'A'],
    [6, 'A'],
  ])('%i GB → tier %s', (ram, tier) => {
    expect(classifyDeviceTier({ profile: profile(ram) })).toBe(tier);
  });

  it('Android Go, decoder failure or a slow first frame → tier C', () => {
    expect(classifyDeviceTier({ profile: profile(6, true) })).toBe('C');
    expect(classifyDeviceTier({ profile: profile(6), decoderInitFailed: true })).toBe('C');
    expect(classifyDeviceTier({ profile: profile(6), firstFrameMs: 301 })).toBe('C');
  });
});

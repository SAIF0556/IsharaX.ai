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

  it('clamps the auto-free limit', () => {
    const s = fresh();
    s.setAutoFreeLimitMB(10);
    expect(s.getAutoFreeLimitMB()).toBe(100);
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

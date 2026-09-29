/**
 * Typed settings service over MMKV v4 (Frontend Tech Doc FE-1.7).
 *
 * MMKV is NOT encrypted. It holds device preferences and the opaque current profile ID only.
 * PINs, consent records and journals live in the encrypted learner.db, never here.
 * All MMKV API churn (v4: createMMKV, .remove) stays inside this file.
 */
import { createMMKV, type MMKV } from 'react-native-mmkv';
import type { DeviceTier } from '@/lib/deviceTier';

export type AppLanguage = 'hi' | 'en';
export type VideoSpeed = 0.5 | 0.75 | 1;

const KEYS = {
  currentProfileId: 'currentProfileId',
  lang: 'lang',
  videoSpeed: 'videoSpeed',
  mirror: 'mirror',
  wifiOnly: 'wifiOnly',
  autoFreeLimitMB: 'autoFreeLimitMB',
  fsrsParamsVersion: 'fsrsParamsVersion',
  tierOverride: 'tierOverride',
  highContrast: 'highContrast',
  starterInstalledFor: 'starterInstalledFor',
} as const;

const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];
const TIERS: readonly DeviceTier[] = ['A', 'B', 'C'];

export function createSettings(store: MMKV) {
  return {
    getCurrentProfileId: (): string | undefined => store.getString(KEYS.currentProfileId),
    setCurrentProfileId: (id: string): void => store.set(KEYS.currentProfileId, id),
    clearCurrentProfile: (): void => {
      store.remove(KEYS.currentProfileId);
    },

    getLanguage: (): AppLanguage => (store.getString(KEYS.lang) === 'en' ? 'en' : 'hi'),
    setLanguage: (lang: AppLanguage): void => store.set(KEYS.lang, lang),

    getVideoSpeed: (): VideoSpeed => {
      const v = store.getNumber(KEYS.videoSpeed);
      return SPEEDS.find(s => s === v) ?? 1;
    },
    setVideoSpeed: (speed: VideoSpeed): void => store.set(KEYS.videoSpeed, speed),

    getMirror: (): boolean => store.getBoolean(KEYS.mirror) ?? false,
    setMirror: (on: boolean): void => store.set(KEYS.mirror, on),

    /** Pack downloads over Wi-Fi only unless a parent/adult turns this off (FE-3.2). */
    getWifiOnly: (): boolean => store.getBoolean(KEYS.wifiOnly) ?? true,
    setWifiOnly: (on: boolean): void => store.set(KEYS.wifiOnly, on),

    getAutoFreeLimitMB: (): number => store.getNumber(KEYS.autoFreeLimitMB) ?? 500,
    setAutoFreeLimitMB: (mb: number): void => store.set(KEYS.autoFreeLimitMB, Math.max(100, Math.round(mb))),

    getFsrsParamsVersion: (): string | undefined => store.getString(KEYS.fsrsParamsVersion),
    setFsrsParamsVersion: (version: string): void => store.set(KEYS.fsrsParamsVersion, version),

    getTierOverride: (): DeviceTier | undefined => {
      const v = store.getString(KEYS.tierOverride);
      return TIERS.find(t => t === v);
    },
    setTierOverride: (tier: DeviceTier | undefined): void => {
      if (tier) {
        store.set(KEYS.tierOverride, tier);
      } else {
        store.remove(KEYS.tierOverride);
      }
    },

    getHighContrast: (): boolean => store.getBoolean(KEYS.highContrast) ?? false,
    setHighContrast: (on: boolean): void => store.set(KEYS.highContrast, on),

    getStarterInstalledFor: (): string | undefined => store.getString(KEYS.starterInstalledFor),
    setStarterInstalledFor: (appVersion: string): void => store.set(KEYS.starterInstalledFor, appVersion),
  };
}

export type Settings = ReturnType<typeof createSettings>;

export const settings: Settings = createSettings(createMMKV({ id: 'isharaar.settings' }));

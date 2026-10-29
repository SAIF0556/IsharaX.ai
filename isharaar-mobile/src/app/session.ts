/**
 * App-wide UI session state (Zustand; no global Redux, Frontend Tech Doc §1).
 * Preferences are persisted through the settings service; learner data lives in SQL.
 */
import { useRef } from 'react';
import { create } from 'zustand';
import { settings, type AppLanguage, type VideoSpeed } from '@/data/kv/settings';
import type { Profile } from '@/data/repositories/profilesRepo';
import type { DeviceTier } from '@/lib/deviceTier';
import { setI18nLanguage } from '@/i18n';

interface SessionState {
  profile: Profile | null;
  language: AppLanguage;
  highContrast: boolean;
  reducedMotion: boolean;
  /** Effective tier: the parent's override if set, otherwise the probed tier. */
  tier: DeviceTier;
  probedTier: DeviceTier;
  tierOverride: DeviceTier | undefined;
  videoSpeed: VideoSpeed;

  hydrate(probedTier: DeviceTier): void;
  setProfile(profile: Profile | null): void;
  setLanguage(language: AppLanguage): void;
  setHighContrast(on: boolean): void;
  setReducedMotion(on: boolean): void;
  setTierOverride(tier: DeviceTier | undefined): void;
  setVideoSpeed(speed: VideoSpeed): void;
}

export const useSession = create<SessionState>((set, get) => ({
  profile: null,
  language: 'hi',
  highContrast: false,
  reducedMotion: false,
  tier: 'B',
  probedTier: 'B',
  tierOverride: undefined,
  videoSpeed: 1,

  hydrate(probedTier) {
    const tierOverride = settings.getTierOverride();
    set({
      language: settings.getLanguage(),
      highContrast: settings.getHighContrast(),
      reducedMotion: settings.getReducedMotion(),
      videoSpeed: settings.getVideoSpeed(),
      probedTier,
      tierOverride,
      tier: tierOverride ?? probedTier,
    });
  },

  setProfile(profile) {
    if (profile) {
      settings.setCurrentProfileId(profile.id);
    }
    set({ profile });
  },

  setLanguage(language) {
    settings.setLanguage(language);
    setI18nLanguage(language);
    set({ language });
  },

  setHighContrast(on) {
    settings.setHighContrast(on);
    set({ highContrast: on });
  },

  setReducedMotion(on) {
    settings.setReducedMotion(on);
    set({ reducedMotion: on });
  },

  setTierOverride(tierOverride) {
    settings.setTierOverride(tierOverride);
    set({ tierOverride, tier: tierOverride ?? get().probedTier });
  },

  setVideoSpeed(videoSpeed) {
    settings.setVideoSpeed(videoSpeed);
    set({ videoSpeed });
  },
}));

/**
 * The signed-in local profile. Screens behind the profile picker may rely on it.
 * While such a screen is being torn down after "change learner" or "delete learner", the
 * last known profile is returned so the final render does not crash.
 */
export function useCurrentProfile(): Profile {
  const profile = useSession(s => s.profile);
  const last = useRef<Profile | null>(profile);
  if (profile) {
    last.current = profile;
  }
  if (!last.current) {
    throw new Error('No current profile: this screen must be reached through the profile picker.');
  }
  return last.current;
}

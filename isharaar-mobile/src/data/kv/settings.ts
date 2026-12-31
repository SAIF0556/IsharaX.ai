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

export type SessionLengthSetting = 'short' | 'normal' | 'long';

const KEYS = {
  currentProfileId: 'currentProfileId',
  lang: 'lang',
  videoSpeed: 'videoSpeed',
  mirror: 'mirror',
  scanScript: 'scanScript',
  introSeen: 'introSeen',
  studyClass: 'studyClass',
  studyMedium: 'studyMedium',
  sessionLength: 'sessionLength',
  reducedMotion: 'reducedMotion',
  wifiOnly: 'wifiOnly',
  autoFreeLimitMB: 'autoFreeLimitMB',
  fsrsParamsVersion: 'fsrsParamsVersion',
  fsrsParams: 'fsrsParams',
  lastRetentionDay: 'lastRetentionDay',
  reminder: 'reminder',
  studySession: 'studySession',
  shareEnabled: 'shareEnabled',
  tierOverride: 'tierOverride',
  highContrast: 'highContrast',
  starterInstalledFor: 'starterInstalledFor',
  googleAccount: 'googleAccount',
  signInRecord: 'signInRecord',
} as const;

export interface GoogleAccount {
  id: string;
  email: string;
}

/** What a signed-in adult answered to "save your sign-in online?", and whether it has reached the server. */
export interface SignInRecord {
  /** The account that answered. Cleared with the saved Google account when they sign out. */
  googleId: string;
  /** Null when they said no. */
  role: 'parent' | 'teacher' | null;
  noticeVersion: string;
  state: 'declined' | 'pending' | 'sent';
}

export interface ReminderSetting {
  enabled: boolean;
  hour: number;
  minute: number;
}

/** A running study time. Holds no PIN (see the file header). */
export type StudySession = {
  profileId: string;
  startedAt: number;
  endsAt: number;
  lockRequested: boolean;
  pinned: boolean;
  buzzCount: number;
};

const DEFAULT_REMINDER_SETTING: ReminderSetting = { enabled: false, hour: 17, minute: 0 };

const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];
const TIERS: readonly DeviceTier[] = ['A', 'B', 'C'];

export function createSettings(store: MMKV) {
  return {
    getCurrentProfileId: (): string | undefined => store.getString(KEYS.currentProfileId),
    setCurrentProfileId: (id: string): void => store.set(KEYS.currentProfileId, id),
    clearCurrentProfile: (): void => {
      store.remove(KEYS.currentProfileId);
    },

    /** English until the learner chooses otherwise (the first-launch language screen asks). */
    getLanguage: (): AppLanguage => (store.getString(KEYS.lang) === 'hi' ? 'hi' : 'en'),
    /** True once a language was picked, on the first-launch screen or in the parent area. */
    getLanguageChosen: (): boolean => store.contains(KEYS.lang),
    setLanguage: (lang: AppLanguage): void => store.set(KEYS.lang, lang),

    getVideoSpeed: (): VideoSpeed => {
      const v = store.getNumber(KEYS.videoSpeed);
      return SPEEDS.find(s => s === v) ?? 1;
    },
    setVideoSpeed: (speed: VideoSpeed): void => store.set(KEYS.videoSpeed, speed),

    /** Which script the scanner reads. Hindi textbooks need the Devanagari recogniser. */
    getScanScript: (): 'latin' | 'devanagari' => (store.getString(KEYS.scanScript) === 'devanagari' ? 'devanagari' : 'latin'),
    setScanScript: (script: 'latin' | 'devanagari'): void => store.set(KEYS.scanScript, script),

    /** The opening animation has played in full once; later launches cut it short. */
    getIntroSeen: (): boolean => store.getBoolean(KEYS.introSeen) ?? false,
    setIntroSeen: (seen: boolean): void => store.set(KEYS.introSeen, seen),

    getMirror: (): boolean => store.getBoolean(KEYS.mirror) ?? false,
    setMirror: (on: boolean): void => store.set(KEYS.mirror, on),

    /** Pack downloads over Wi-Fi only unless a parent/adult turns this off (FE-3.2). */
    getWifiOnly: (): boolean => store.getBoolean(KEYS.wifiOnly) ?? true,
    setWifiOnly: (on: boolean): void => store.set(KEYS.wifiOnly, on),

    getAutoFreeLimitMB: (): number => store.getNumber(KEYS.autoFreeLimitMB) ?? 500,
    setAutoFreeLimitMB: (mb: number): void => store.set(KEYS.autoFreeLimitMB, Math.max(100, Math.round(mb))),

    getFsrsParamsVersion: (): string | undefined => store.getString(KEYS.fsrsParamsVersion),
    setFsrsParamsVersion: (version: string): void => store.set(KEYS.fsrsParamsVersion, version),

    /** FSRS parameters as JSON, written next to their version (FE-2.1). */
    getFsrsParamsJson: (): string | undefined => store.getString(KEYS.fsrsParams),
    setFsrsParamsJson: (json: string): void => store.set(KEYS.fsrsParams, json),

    /** Local calendar day the quiz_history retention job last ran (at most once a day). */
    getLastRetentionDay: (): number | undefined => store.getNumber(KEYS.lastRetentionDay),
    setLastRetentionDay: (day: number): void => store.set(KEYS.lastRetentionDay, day),

    /** Daily reminder chosen by the parent (FE-2.6). Off until a parent turns it on. */
    getReminder: (): ReminderSetting => {
      try {
        const raw = store.getString(KEYS.reminder);
        const v = raw ? (JSON.parse(raw) as Partial<ReminderSetting>) : {};
        const hour = Number.isInteger(v.hour) ? Math.min(23, Math.max(0, v.hour as number)) : DEFAULT_REMINDER_SETTING.hour;
        const minute = Number.isInteger(v.minute) ? Math.min(59, Math.max(0, v.minute as number)) : DEFAULT_REMINDER_SETTING.minute;
        return { enabled: v.enabled === true, hour, minute };
      } catch {
        return DEFAULT_REMINDER_SETTING;
      }
    },
    setReminder: (value: ReminderSetting): void => store.set(KEYS.reminder, JSON.stringify(value)),

    /** The study time a grown-up started, kept so it survives an app restart. Null = none. */
    getStudySession: (): StudySession | null => {
      try {
        const v = JSON.parse(store.getString(KEYS.studySession) ?? 'null') as Partial<StudySession> | null;
        if (!v || typeof v.profileId !== 'string' || !v.profileId || !Number.isFinite(v.startedAt) || !Number.isFinite(v.endsAt)) {
          return null;
        }
        return {
          profileId: v.profileId,
          startedAt: v.startedAt as number,
          endsAt: v.endsAt as number,
          lockRequested: v.lockRequested === true,
          pinned: v.pinned === true,
          buzzCount: Number.isInteger(v.buzzCount) ? Math.max(0, v.buzzCount as number) : 0,
        };
      } catch {
        return null;
      }
    },
    setStudySession: (value: StudySession | null): void => {
      if (value === null) {
        store.remove(KEYS.studySession);
      } else {
        store.set(KEYS.studySession, JSON.stringify(value));
      }
    },

    /** Sharing a sign's MP4 through the share sheet: off by default, parent-only (FE-2.7). */
    getShareEnabled: (): boolean => store.getBoolean(KEYS.shareEnabled) ?? false,
    setShareEnabled: (on: boolean): void => store.set(KEYS.shareEnabled, on),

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

    /** How long the daily Sign Back session is: about 2, 5 or 10 minutes. */
    getSessionLength: (): SessionLengthSetting => {
      const v = store.getString(KEYS.sessionLength);
      return v === 'short' || v === 'long' ? v : 'normal';
    },
    setSessionLength: (length: SessionLengthSetting): void => store.set(KEYS.sessionLength, length),

    /** Calmer games: no confetti or pop animations, on top of the system's own setting. */
    getReducedMotion: (): boolean => store.getBoolean(KEYS.reducedMotion) ?? false,
    setReducedMotion: (on: boolean): void => store.set(KEYS.reducedMotion, on),

    /** The class and medium of study the learner picked for the library's textbooks. */
    getStudyClass: (): number | null => {
      const n = store.getNumber(KEYS.studyClass);
      return n === undefined ? null : n;
    },
    setStudyClass: (klass: number | null): void => {
      if (klass === null) {
        store.remove(KEYS.studyClass);
      } else {
        store.set(KEYS.studyClass, klass);
      }
    },
    getStudyMedium: (): 'hi' | 'en' | null => {
      const v = store.getString(KEYS.studyMedium);
      return v === 'hi' || v === 'en' ? v : null;
    },
    setStudyMedium: (medium: 'hi' | 'en' | null): void => {
      if (medium === null) {
        store.remove(KEYS.studyMedium);
      } else {
        store.set(KEYS.studyMedium, medium);
      }
    },

    /**
     * The subject a learner plays and reviews in (Play tab), kept per profile with the class it was chosen
     * for: a subject picked in Class 6 is ignored once the learner moves to Class 7. Null = all subjects.
     */
    getPlaySubject: (profileId: string): { klass: number; subjectId: string } | null => {
      try {
        const v = JSON.parse(store.getString(`playSubject.${profileId}`) ?? 'null') as { klass?: unknown; subjectId?: unknown } | null;
        return v && typeof v.klass === 'number' && typeof v.subjectId === 'string' && v.subjectId ? { klass: v.klass, subjectId: v.subjectId } : null;
      } catch {
        return null;
      }
    },
    setPlaySubject: (profileId: string, value: { klass: number; subjectId: string } | null): void => {
      if (value === null) {
        store.remove(`playSubject.${profileId}`);
      } else {
        store.set(`playSubject.${profileId}`, JSON.stringify({ klass: value.klass, subjectId: value.subjectId }));
      }
    },

    /** Whether the learner was already asked to download the NCERT books of this class and medium (asked once). */
    getNcertAsked: (klass: number, medium: 'hi' | 'en'): boolean => store.getBoolean(`ncertAsked.${klass}.${medium}`) ?? false,
    setNcertAsked: (klass: number, medium: 'hi' | 'en'): void => store.set(`ncertAsked.${klass}.${medium}`, true),

    /** The NCERT chapters (Drive ids) the learner chose to download and has not finished yet, for resuming. */
    getNcertSelection: (klass: number, medium: 'hi' | 'en'): string[] => {
      try {
        const parsed: unknown = JSON.parse(store.getString(`ncertSelection.${klass}.${medium}`) ?? '[]');
        return Array.isArray(parsed) ? parsed.filter((n): n is string => typeof n === 'string') : [];
      } catch {
        return [];
      }
    },
    setNcertSelection: (klass: number, medium: 'hi' | 'en', ids: readonly string[]): void => {
      if (ids.length === 0) {
        store.remove(`ncertSelection.${klass}.${medium}`);
      } else {
        store.set(`ncertSelection.${klass}.${medium}`, JSON.stringify(ids));
      }
    },

    /** Names of the bundled textbooks already added to this profile's books (so deleted ones stay deleted). */
    getBundledBooks: (profileId: string): string[] => {
      try {
        const parsed: unknown = JSON.parse(store.getString(`bundledBooks.${profileId}`) ?? '[]');
        return Array.isArray(parsed) ? parsed.filter((n): n is string => typeof n === 'string') : [];
      } catch {
        return [];
      }
    },
    setBundledBooks: (profileId: string, names: readonly string[]): void =>
      store.set(`bundledBooks.${profileId}`, JSON.stringify(names)),

    /** Ids of the picture lessons this learner has finished (kept per profile, never shared). */
    getLessonsDone: (profileId: string): string[] => {
      try {
        const parsed: unknown = JSON.parse(store.getString(`lessonsDone.${profileId}`) ?? '[]');
        return Array.isArray(parsed) ? parsed.filter((n): n is string => typeof n === 'string') : [];
      } catch {
        return [];
      }
    },
    setLessonsDone: (profileId: string, ids: readonly string[]): void =>
      store.set(`lessonsDone.${profileId}`, JSON.stringify(ids)),

    /** Best stars (1 to 3) per chapter game this learner has finished, keyed by game id (per profile, never shared). */
    getGameStars: (profileId: string): Record<string, number> => {
      try {
        const parsed: unknown = JSON.parse(store.getString(`gameStars.${profileId}`) ?? '{}');
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return {};
        }
        const out: Record<string, number> = {};
        for (const [id, stars] of Object.entries(parsed as Record<string, unknown>)) {
          if (typeof stars === 'number' && Number.isInteger(stars) && stars >= 1 && stars <= 3) {
            out[id] = stars;
          }
        }
        return out;
      } catch {
        return {};
      }
    },
    setGameStars: (profileId: string, stars: Readonly<Record<string, number>>): void =>
      store.set(`gameStars.${profileId}`, JSON.stringify(stars)),

    /** The adult who set the app up for a learner: how they are related, and optionally a name. Local only. */
    getGuardian: (): { relationship: 'mother' | 'father' | 'guardian'; name: string } | undefined => {
      try {
        const v = JSON.parse(store.getString('guardian') ?? 'null') as { relationship?: string; name?: unknown } | null;
        if (v && (v.relationship === 'mother' || v.relationship === 'father' || v.relationship === 'guardian')) {
          return { relationship: v.relationship, name: typeof v.name === 'string' ? v.name : '' };
        }
      } catch {
        // Unreadable: treated as not set.
      }
      return undefined;
    },
    setGuardian: (guardian: { relationship: 'mother' | 'father' | 'guardian'; name: string }): void =>
      store.set('guardian', JSON.stringify({ relationship: guardian.relationship, name: guardian.name.trim().slice(0, 60) })),

    /** Whether a parent allowed crash reports to be sent (off until they turn it on; needs a Sentry key too). */
    getCrashReporting: (): boolean => store.getBoolean('crashReporting') ?? false,
    setCrashReporting: (on: boolean): void => store.set('crashReporting', on),

    getHighContrast: (): boolean => store.getBoolean(KEYS.highContrast) ?? false,
    setHighContrast: (on: boolean): void => store.set(KEYS.highContrast, on),

    getStarterInstalledFor: (): string | undefined => store.getString(KEYS.starterInstalledFor),
    setStarterInstalledFor: (appVersion: string): void => store.set(KEYS.starterInstalledFor, appVersion),

    /** The signed-in Google account (opaque id + display email). Never a token: Google's SDK keeps those. */
    getGoogleAccount: (): GoogleAccount | undefined => {
      const raw = store.getString(KEYS.googleAccount);
      if (!raw) {
        return undefined;
      }
      try {
        const value = JSON.parse(raw) as Partial<GoogleAccount>;
        return typeof value.id === 'string' && typeof value.email === 'string' ? { id: value.id, email: value.email } : undefined;
      } catch {
        return undefined;
      }
    },
    setGoogleAccount: (account: GoogleAccount): void => store.set(KEYS.googleAccount, JSON.stringify(account)),
    clearGoogleAccount: (): void => {
      store.remove(KEYS.googleAccount);
    },

    getSignInRecord: (): SignInRecord | undefined => {
      try {
        const v = JSON.parse(store.getString(KEYS.signInRecord) ?? 'null') as Partial<SignInRecord> | null;
        if (
          v &&
          typeof v.googleId === 'string' &&
          typeof v.noticeVersion === 'string' &&
          (v.state === 'declined' || ((v.state === 'pending' || v.state === 'sent') && (v.role === 'parent' || v.role === 'teacher')))
        ) {
          return { googleId: v.googleId, role: v.state === 'declined' ? null : (v.role ?? null), noticeVersion: v.noticeVersion, state: v.state };
        }
      } catch {
        // Unreadable: treated as not answered, so the person is asked again.
      }
      return undefined;
    },
    setSignInRecord: (record: SignInRecord): void => store.set(KEYS.signInRecord, JSON.stringify(record)),
    clearSignInRecord: (): void => {
      store.remove(KEYS.signInRecord);
    },

    /** A random id for this install, sent at sign-in so the account can list its devices. Not a hardware id. */
    getDeviceId: (): string | undefined => store.getString('deviceId'),
    setDeviceId: (id: string): void => store.set('deviceId', id),

    /** The id the account server gave a learner profile on this phone (an opaque uuid), so it is created only once. */
    getServerStudentId: (profileId: string): string | undefined => store.getString(`serverStudent.${profileId}`),
    setServerStudentId: (profileId: string, serverId: string): void => store.set(`serverStudent.${profileId}`, serverId),
    removeServerStudentId: (profileId: string): void => {
      store.remove(`serverStudent.${profileId}`);
    },

    /** Removes every per-profile KV entry when a learner profile is deleted. */
    clearProfileData: (profileId: string): void => {
      for (const key of [
        `playSubject.${profileId}`,
        `bundledBooks.${profileId}`,
        `lessonsDone.${profileId}`,
        `serverStudent.${profileId}`,
      ]) {
        store.remove(key);
      }
      if (store.getString(KEYS.currentProfileId) === profileId) {
        store.remove(KEYS.currentProfileId);
      }
    },
  };
}

export type Settings = ReturnType<typeof createSettings>;

export const settings: Settings = createSettings(createMMKV({ id: 'isharaar.settings' }));

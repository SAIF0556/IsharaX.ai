/**
 * Reward rules (PRD Phase 2; Frontend Tech Doc FE-2.4). Pure functions, no I/O.
 *
 * Deliberately absent, because the Child-safety & Privacy Lead reviews for addictive patterns:
 * loss aversion (nothing is ever taken away), variable-ratio "loot" (every reward is fixed
 * and announced), and any streak that resets to zero.
 */

export const DAY_MS_LOCAL = 24 * 60 * 60 * 1000;

/** Whole local calendar days since the epoch; changes at local midnight. */
export function dayIndex(ts: number): number {
  const offsetMs = new Date(ts).getTimezoneOffset() * 60 * 1000;
  return Math.floor((ts - offsetMs) / DAY_MS_LOCAL);
}

export type StreakState = 'active' | 'paused';

export interface Streak {
  state: StreakState;
  /** Days practised in total along this streak. It never goes down. */
  days: number;
  lastActiveDay: number | null;
}

export const EMPTY_STREAK: Streak = { state: 'paused', days: 0, lastActiveDay: null };

/**
 * A missed day pauses the streak; coming back resumes it where it was. The count is never
 * reset to zero, so returning after a holiday is welcomed, not punished. A clock set
 * backwards counts as "same day".
 */
export function recordActivity(streak: Streak, today: number): Streak {
  const last = streak.lastActiveDay;
  if (last === null) {
    return { state: 'active', days: 1, lastActiveDay: today };
  }
  if (today <= last) {
    return { ...streak, state: 'active', lastActiveDay: last };
  }
  return { state: 'active', days: streak.days + 1, lastActiveDay: today };
}

/** What the UI shows on a given day without writing anything. */
export function displayState(streak: Streak, today: number): StreakState {
  if (streak.lastActiveDay === null) {
    return 'paused';
  }
  return today - streak.lastActiveDay <= 1 ? 'active' : 'paused';
}

/** Every completed question earns a star; a first-try correct answer earns one more. */
export function starsForAnswer(outcome: { correct: boolean; hinted: boolean }): number {
  return outcome.correct && !outcome.hinted ? 2 : 1;
}

// --- Badges -----------------------------------------------------------------

/**
 * Badge ids are stable milestone keys. The Deaf achiever each badge is named after is chosen
 * with the Content Review Board and used only with that person's permission, so the display
 * names live in i18n (`rewards.badge.<id>`) and can be swapped without touching this file.
 */
export const BADGES = [
  { id: 'first_word', kind: 'mastered', threshold: 1 },
  { id: 'words_10', kind: 'mastered', threshold: 10 },
  { id: 'words_25', kind: 'mastered', threshold: 25 },
  { id: 'words_50', kind: 'mastered', threshold: 50 },
  { id: 'words_100', kind: 'mastered', threshold: 100 },
  { id: 'days_3', kind: 'streak', threshold: 3 },
  { id: 'days_7', kind: 'streak', threshold: 7 },
  { id: 'days_14', kind: 'streak', threshold: 14 },
  { id: 'days_30', kind: 'streak', threshold: 30 },
] as const;

export type BadgeId = (typeof BADGES)[number]['id'];

export function unlockedBadges(progress: { mastered: number; streakDays: number }, already: readonly string[]): BadgeId[] {
  const have = new Set(already);
  return BADGES.filter(b => {
    const value = b.kind === 'mastered' ? progress.mastered : progress.streakDays;
    return value >= b.threshold && !have.has(b.id);
  }).map(b => b.id);
}

// --- Sign garden ------------------------------------------------------------

export const GARDEN_KINDS = ['tulip', 'sunflower', 'daisy', 'lotus', 'marigold'] as const;
export type GardenKind = (typeof GARDEN_KINDS)[number];

/** Flowers shown at most; older ones stay in the garden but the view stays light (<60 KB art). */
export const GARDEN_MAX_PLANTS = 60;

export interface GardenPlant {
  wordId: string;
  kind: GardenKind;
}

export interface GardenState {
  plants: GardenPlant[];
}

/** FNV-1a. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    // eslint-disable-next-line no-bitwise
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  // eslint-disable-next-line no-bitwise
  return h >>> 0;
}

/** One flower per mastered word, chosen deterministically from the word ID, in mastered order. */
export function growGarden(garden: GardenState, masteredWordIds: readonly string[]): GardenState {
  const planted = new Set(garden.plants.map(p => p.wordId));
  const fresh = masteredWordIds
    .filter(id => !planted.has(id))
    .map((wordId): GardenPlant => ({ wordId, kind: GARDEN_KINDS[hash(wordId) % GARDEN_KINDS.length] ?? 'tulip' }));
  return fresh.length === 0 ? garden : { plants: [...garden.plants, ...fresh] };
}

export function parseGarden(json: string): GardenState {
  try {
    const value: unknown = JSON.parse(json);
    if (value && typeof value === 'object' && Array.isArray((value as { plants?: unknown }).plants)) {
      const plants = (value as { plants: unknown[] }).plants.flatMap((p): GardenPlant[] => {
        const plant = p as Partial<GardenPlant> | null;
        const kind = GARDEN_KINDS.find(k => k === plant?.kind);
        return plant && typeof plant.wordId === 'string' && kind ? [{ wordId: plant.wordId, kind }] : [];
      });
      return { plants };
    }
  } catch {
    // fall through to an empty garden
  }
  return { plants: [] };
}

export function parseBadges(json: string): string[] {
  try {
    const value: unknown = JSON.parse(json);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

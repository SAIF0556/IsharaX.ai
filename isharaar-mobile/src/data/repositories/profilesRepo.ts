/**
 * Local learner profiles (Frontend Tech Doc FE-1.5). Up to 4 per phone, chosen by avatar.
 * No names, phone numbers, photos or ID documents are ever stored.
 */
import type { SqlDb, SqlRow } from '@/data/db/types';

export const MAX_PROFILES = 4;

export type AgeBand = 'u18' | '18plus';
export type ConsentBy = 'parent' | 'self';

export interface Profile {
  id: string;
  avatar: string;
  createdAt: number;
  lastUsedAt: number;
  grade: number | null;
  ageBand: AgeBand;
  consentBy: ConsentBy;
  consentAt: number;
  consentNotice: string;
  hasPin: boolean;
}

export interface PinHash {
  hash: string;
  salt: string;
  iterations: number;
}

/**
 * Stored for an under-18 profile that has no PIN. The database requires a non-null `pin_hash` for under-18
 * profiles (a CHECK in migration 001 that cannot be dropped without rebuilding the table, which would cascade
 * through every learner's data), so "no PIN" is this inert marker. It never matches a real PIN, and
 * `has_pin` reports false for it.
 */
export const NO_PIN: PinHash = { hash: '-', salt: '-', iterations: 0 };

export interface PinRecord extends PinHash {
  failures: number;
  lockedUntil: number;
}

export interface NewProfile {
  id: string;
  avatar: string;
  grade: number | null;
  ageBand: AgeBand;
  consentBy: ConsentBy;
  consentAt: number;
  consentNotice: string;
  pin: PinHash | null;
  now: number;
}

export class ProfileLimitError extends Error {
  constructor() {
    super(`A phone can hold at most ${MAX_PROFILES} learner profiles.`);
    this.name = 'ProfileLimitError';
  }
}

const PROFILE_COLUMNS =
  "id, avatar, created_at, last_used_at, grade, age_band, consent_by, consent_at, consent_notice, (pin_hash IS NOT NULL AND pin_hash <> '-') AS has_pin";

function toProfile(row: SqlRow): Profile {
  return {
    id: String(row.id),
    avatar: String(row.avatar),
    createdAt: Number(row.created_at),
    lastUsedAt: Number(row.last_used_at),
    grade: row.grade === null || row.grade === undefined ? null : Number(row.grade),
    ageBand: row.age_band === '18plus' ? '18plus' : 'u18',
    consentBy: row.consent_by === 'self' ? 'self' : 'parent',
    consentAt: Number(row.consent_at),
    consentNotice: String(row.consent_notice),
    hasPin: Number(row.has_pin) === 1,
  };
}

export function createProfilesRepo(db: SqlDb) {
  return {
    async list(): Promise<Profile[]> {
      const { rows } = await db.execute(`SELECT ${PROFILE_COLUMNS} FROM profiles ORDER BY last_used_at DESC`);
      return rows.map(toProfile);
    },

    async get(id: string): Promise<Profile | null> {
      const { rows } = await db.execute(`SELECT ${PROFILE_COLUMNS} FROM profiles WHERE id = ?`, [id]);
      return rows[0] ? toProfile(rows[0]) : null;
    },

    async count(): Promise<number> {
      const { rows } = await db.execute('SELECT count(*) AS n FROM profiles');
      return Number(rows[0]?.n ?? 0);
    },

    /** Inserts a profile; the 4-profile limit is checked in the same transaction. */
    async create(input: NewProfile): Promise<void> {
      await db.transaction(async tx => {
        const { rows } = await tx.execute('SELECT count(*) AS n FROM profiles');
        if (Number(rows[0]?.n ?? 0) >= MAX_PROFILES) {
          throw new ProfileLimitError();
        }
        await tx.execute(
          `INSERT INTO profiles(id, avatar, created_at, last_used_at, grade, age_band, consent_by, consent_at,
             consent_notice, pin_hash, pin_salt, pin_iterations)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            input.id,
            input.avatar,
            input.now,
            input.now,
            input.grade,
            input.ageBand,
            input.consentBy,
            input.consentAt,
            input.consentNotice,
            input.pin?.hash ?? null,
            input.pin?.salt ?? null,
            input.pin?.iterations ?? null,
          ],
        );
      });
    },

    async touch(id: string, now: number): Promise<void> {
      await db.execute('UPDATE profiles SET last_used_at = ? WHERE id = ?', [now, id]);
    },

    async getPinRecord(id: string): Promise<PinRecord | null> {
      const { rows } = await db.execute(
        'SELECT pin_hash, pin_salt, pin_iterations, pin_failures, pin_locked_until FROM profiles WHERE id = ?',
        [id],
      );
      const row = rows[0];
      if (!row || row.pin_hash === null || row.pin_hash === undefined) {
        return null;
      }
      return {
        hash: String(row.pin_hash),
        salt: String(row.pin_salt),
        iterations: Number(row.pin_iterations),
        failures: Number(row.pin_failures),
        lockedUntil: Number(row.pin_locked_until),
      };
    },

    async setPin(id: string, pin: PinHash): Promise<void> {
      await db.execute(
        `UPDATE profiles SET pin_hash = ?, pin_salt = ?, pin_iterations = ?, pin_failures = 0, pin_locked_until = 0
         WHERE id = ?`,
        [pin.hash, pin.salt, pin.iterations, id],
      );
    },

    async setPinAttempts(id: string, failures: number, lockedUntil: number): Promise<void> {
      await db.execute('UPDATE profiles SET pin_failures = ?, pin_locked_until = ? WHERE id = ?', [
        failures,
        lockedUntil,
        id,
      ]);
    },

    /**
     * Deletes every row belonging to the profile in one transaction (FE-1.5, "one-tap delete").
     * Explicit per-table deletes rather than relying on ON DELETE CASCADE, so the guarantee
     * holds even on a connection where foreign keys are off. Practice clips (Phase 4) are
     * files and are removed by the caller after this commits.
     */
    async deleteProfileData(id: string): Promise<void> {
      await db.transaction(async tx => {
        await tx.execute('DELETE FROM journal WHERE profile_id = ?', [id]);
        await tx.execute('DELETE FROM flags WHERE profile_id = ?', [id]);
        for (const table of ['review_state', 'quiz_history', 'quiz_agg', 'rewards']) {
          await tx.execute(`DELETE FROM ${table} WHERE profile_id = ?`, [id]);
        }
        await tx.execute('DELETE FROM assignments WHERE profile_id = ?', [id]);
        await tx.execute('DELETE FROM teacher_profile WHERE profile_id = ?', [id]);
        await tx.execute('DELETE FROM family_marks WHERE child_profile_id = ?', [id]);
        await tx.execute('DELETE FROM family_links WHERE child_profile_id = ? OR parent_profile_id = ?', [id, id]);
        await tx.execute(
          'DELETE FROM tutor_requests WHERE from_profile_id = ? OR tutor_id IN (SELECT id FROM tutor_profiles WHERE owner_profile_id = ?)',
          [id, id],
        );
        await tx.execute('DELETE FROM tutor_profiles WHERE owner_profile_id = ?', [id]);
        await tx.execute('DELETE FROM profiles WHERE id = ?', [id]);
      });
    },

    /** Reclaims the freed pages so deleted rows cannot be recovered from the file. */
    async compact(): Promise<void> {
      await db.execute('VACUUM');
    },
  };
}

export type ProfilesRepo = ReturnType<typeof createProfilesRepo>;

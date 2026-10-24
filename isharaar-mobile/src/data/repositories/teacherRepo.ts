/** Teacher profile, received assignments and the school's default regional sign (FE-3.6, FE-3.7). */
import type { PinHash, PinRecord } from '@/data/repositories/profilesRepo';
import type { SqlDb } from '@/data/db/types';

export interface TeacherProfile {
  profileId: string;
  classLabel: string;
  schoolDefaultRegion: string;
}

export interface StoredAssignment {
  id: number;
  packId: string;
  wordIds: string[];
  receivedAt: number;
}

export function createTeacherRepo(db: SqlDb) {
  return {
    async get(profileId: string): Promise<TeacherProfile | null> {
      const { rows } = await db.execute('SELECT * FROM teacher_profile WHERE profile_id = ?', [profileId]);
      const row = rows[0];
      return row
        ? { profileId, classLabel: String(row.class_label), schoolDefaultRegion: String(row.school_default_region) }
        : null;
    },

    async create(profileId: string, pin: PinHash, classLabel: string): Promise<void> {
      await db.execute(
        `INSERT INTO teacher_profile(profile_id, pin_hash, pin_salt, pin_iterations, class_label) VALUES (?, ?, ?, ?, ?)`,
        [profileId, pin.hash, pin.salt, pin.iterations, classLabel],
      );
    },

    async remove(profileId: string): Promise<void> {
      await db.execute('DELETE FROM teacher_profile WHERE profile_id = ?', [profileId]);
    },

    async setClassLabel(profileId: string, classLabel: string): Promise<void> {
      await db.execute('UPDATE teacher_profile SET class_label = ? WHERE profile_id = ?', [classLabel, profileId]);
    },

    async setSchoolDefaultRegion(profileId: string, region: string): Promise<void> {
      await db.execute('UPDATE teacher_profile SET school_default_region = ? WHERE profile_id = ?', [region, profileId]);
    },

    /** The region used by every profile on this phone. Teachers set it once for the school. */
    async schoolDefaultRegion(): Promise<string> {
      const { rows } = await db.execute('SELECT school_default_region FROM teacher_profile ORDER BY rowid LIMIT 1');
      return rows[0] ? String(rows[0].school_default_region) : 'standard';
    },

    async getPinRecord(profileId: string): Promise<PinRecord | null> {
      const { rows } = await db.execute('SELECT * FROM teacher_profile WHERE profile_id = ?', [profileId]);
      const row = rows[0];
      return row
        ? {
            hash: String(row.pin_hash),
            salt: String(row.pin_salt),
            iterations: Number(row.pin_iterations),
            failures: Number(row.pin_failures),
            lockedUntil: Number(row.pin_locked_until),
          }
        : null;
    },

    async setPinAttempts(profileId: string, failures: number, lockedUntil: number): Promise<void> {
      await db.execute('UPDATE teacher_profile SET pin_failures = ?, pin_locked_until = ? WHERE profile_id = ?', [
        failures,
        lockedUntil,
        profileId,
      ]);
    },

    /**
     * Stores a scanned assignment for the learner and protects its pack from eviction.
     * Scanning the same code twice is harmless.
     */
    async receiveAssignment(
      profileId: string,
      assignment: { packId: string; wordIds: readonly string[] },
      now: number,
    ): Promise<'new' | 'duplicate'> {
      const json = JSON.stringify(assignment.wordIds);
      let outcome: 'new' | 'duplicate' = 'new';
      await db.transaction(async tx => {
        const result = await tx.execute(
          `INSERT OR IGNORE INTO assignments(profile_id, pack_id, source, word_ids_json, received_at)
           VALUES (?, ?, 'qr', ?, ?)`,
          [profileId, assignment.packId, json, now],
        );
        outcome = result.rowsAffected > 0 ? 'new' : 'duplicate';
        await tx.execute('UPDATE packs SET protected = 1 WHERE id = ?', [assignment.packId]);
      });
      return outcome;
    },

    async listAssignments(profileId: string): Promise<StoredAssignment[]> {
      const { rows } = await db.execute('SELECT * FROM assignments WHERE profile_id = ? ORDER BY received_at DESC, id DESC', [
        profileId,
      ]);
      return rows.map(row => ({
        id: Number(row.id),
        packId: String(row.pack_id),
        wordIds: JSON.parse(String(row.word_ids_json)) as string[],
        receivedAt: Number(row.received_at),
      }));
    },

    /** Every word the learner has been assigned, newest assignment first, without repeats. */
    async assignedWordIds(profileId: string): Promise<string[]> {
      const all = await this.listAssignments(profileId);
      return [...new Set(all.flatMap(a => a.wordIds))];
    },
  };
}

export type TeacherRepo = ReturnType<typeof createTeacherRepo>;

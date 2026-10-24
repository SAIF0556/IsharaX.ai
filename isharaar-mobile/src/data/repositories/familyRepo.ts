/**
 * Family Mode links (Frontend Tech Doc FE-2.5). A parent profile and a child profile live on
 * the same device. A parent only ever sees an adult learner's words while that learner's own
 * `child_allows` toggle is on.
 */
import type { SqlDb } from '@/data/db/types';

export type FamilyMarkKind = 'parent_learned' | 'taught_up' | 'taught_down';

export interface FamilyLink {
  childProfileId: string;
  parentProfileId: string;
  childAllows: boolean;
  createdAt: number;
}

export function createFamilyRepo(db: SqlDb) {
  return {
    async link(childProfileId: string, parentProfileId: string, now: number, childAllows: boolean): Promise<void> {
      await db.execute(
        `INSERT INTO family_links(child_profile_id, parent_profile_id, child_allows, created_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(child_profile_id, parent_profile_id) DO UPDATE SET child_allows = excluded.child_allows`,
        [childProfileId, parentProfileId, childAllows ? 1 : 0, now],
      );
    },

    async unlink(childProfileId: string, parentProfileId: string): Promise<void> {
      await db.execute('DELETE FROM family_links WHERE child_profile_id = ? AND parent_profile_id = ?', [
        childProfileId,
        parentProfileId,
      ]);
    },

    /** The adult learner's own switch; nobody else can change it. */
    async setChildAllows(childProfileId: string, parentProfileId: string, allows: boolean): Promise<void> {
      await db.execute(
        'UPDATE family_links SET child_allows = ? WHERE child_profile_id = ? AND parent_profile_id = ?',
        [allows ? 1 : 0, childProfileId, parentProfileId],
      );
    },

    async linksForParent(parentProfileId: string): Promise<FamilyLink[]> {
      const { rows } = await db.execute('SELECT * FROM family_links WHERE parent_profile_id = ? ORDER BY created_at', [
        parentProfileId,
      ]);
      return rows.map(toLink);
    },

    async linksForChild(childProfileId: string): Promise<FamilyLink[]> {
      const { rows } = await db.execute('SELECT * FROM family_links WHERE child_profile_id = ? ORDER BY created_at', [
        childProfileId,
      ]);
      return rows.map(toLink);
    },

    async addMark(childProfileId: string, wordId: string, kind: FamilyMarkKind, ts: number): Promise<void> {
      await db.execute('INSERT INTO family_marks(child_profile_id, word_id, kind, ts) VALUES (?, ?, ?, ?)', [
        childProfileId,
        wordId,
        kind,
        ts,
      ]);
    },

    /** Word IDs a parent has marked "I learned it" for this child. */
    async learnedByParent(childProfileId: string): Promise<Set<string>> {
      const { rows } = await db.execute(
        "SELECT DISTINCT word_id FROM family_marks WHERE child_profile_id = ? AND kind = 'parent_learned'",
        [childProfileId],
      );
      return new Set(rows.map(row => String(row.word_id)));
    },
  };
}

function toLink(row: Record<string, unknown>): FamilyLink {
  return {
    childProfileId: String(row.child_profile_id),
    parentProfileId: String(row.parent_profile_id),
    childAllows: Number(row.child_allows) === 1,
    createdAt: Number(row.created_at),
  };
}

export type FamilyRepo = ReturnType<typeof createFamilyRepo>;

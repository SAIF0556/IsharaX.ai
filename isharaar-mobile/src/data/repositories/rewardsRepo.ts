/** Stars, badges, garden and streak (Frontend Tech Doc FE-2.4). One row per profile. */
import type { SqlDb, SqlExecutor } from '@/data/db/types';
import {
  growGarden,
  parseBadges,
  parseGarden,
  recordActivity,
  unlockedBadges,
  type BadgeId,
  type GardenState,
  type Streak,
} from '@/features/rewards/rewardsRules';

export interface Rewards {
  stars: number;
  badges: string[];
  garden: GardenState;
  streak: Streak;
}

export interface SessionRewardInput {
  starsEarned: number;
  today: number;
  masteredWordIds: readonly string[];
}

export interface SessionRewardResult {
  rewards: Rewards;
  newBadges: BadgeId[];
  newPlants: number;
}

export function createRewardsRepo(db: SqlDb) {
  async function read(profileId: string, ex: SqlExecutor = db): Promise<Rewards> {
    const { rows } = await ex.execute('SELECT * FROM rewards WHERE profile_id = ?', [profileId]);
    const row = rows[0];
    if (!row) {
      return { stars: 0, badges: [], garden: { plants: [] }, streak: { state: 'paused', days: 0, lastActiveDay: null } };
    }
    return {
      stars: Number(row.stars),
      badges: parseBadges(String(row.badges_json)),
      garden: parseGarden(String(row.garden_state_json)),
      streak: {
        state: row.streak_state === 'active' ? 'active' : 'paused',
        days: Number(row.streak_days),
        lastActiveDay: row.last_active_day === null ? null : Number(row.last_active_day),
      },
    };
  }

  return {
    get: (profileId: string) => read(profileId),

    /**
     * Applies the end of a practice session: stars, streak, garden growth and any badges that
     * just unlocked. One transaction; stars and plants only ever go up.
     */
    async applySession(profileId: string, input: SessionRewardInput): Promise<SessionRewardResult> {
      let result!: SessionRewardResult;
      await db.transaction(async tx => {
        const before = await read(profileId, tx);
        const streak = recordActivity(before.streak, input.today);
        const garden = growGarden(before.garden, input.masteredWordIds);
        const newBadges = unlockedBadges({ mastered: input.masteredWordIds.length, streakDays: streak.days }, before.badges);
        const rewards: Rewards = {
          stars: before.stars + Math.max(0, input.starsEarned),
          badges: [...before.badges, ...newBadges],
          garden,
          streak,
        };
        await tx.execute(
          `INSERT INTO rewards(profile_id, stars, badges_json, garden_state_json, streak_state, streak_days, last_active_day)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(profile_id) DO UPDATE SET
             stars = excluded.stars, badges_json = excluded.badges_json,
             garden_state_json = excluded.garden_state_json, streak_state = excluded.streak_state,
             streak_days = excluded.streak_days, last_active_day = excluded.last_active_day`,
          [
            profileId,
            rewards.stars,
            JSON.stringify(rewards.badges),
            JSON.stringify(rewards.garden),
            rewards.streak.state,
            rewards.streak.days,
            rewards.streak.lastActiveDay,
          ],
        );
        result = { rewards, newBadges, newPlants: garden.plants.length - before.garden.plants.length };
      });
      return result;
    },
  };
}

export type RewardsRepo = ReturnType<typeof createRewardsRepo>;

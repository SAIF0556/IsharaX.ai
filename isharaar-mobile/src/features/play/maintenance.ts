/**
 * App-start housekeeping for Phase 2 (Frontend Tech Doc FE-2.7): the quiz_history retention
 * job, run at most once per local day.
 */
import type { ReviewRepo } from '@/data/repositories/reviewRepo';
import { dayIndex } from '@/features/rewards/rewardsRules';

export interface MaintenanceStore {
  getLastRetentionDay(): number | undefined;
  setLastRetentionDay(day: number): void;
}

/** Returns rows removed, or null when the job already ran today. */
export async function runRetentionIfDue(
  review: Pick<ReviewRepo, 'summariseOldHistory'>,
  store: MaintenanceStore,
  now: number,
): Promise<number | null> {
  const today = dayIndex(now);
  const last = store.getLastRetentionDay();
  // A clock set backwards (today < last) is treated as "already ran".
  if (last !== undefined && today <= last) {
    return null;
  }
  const removed = await review.summariseOldHistory(now);
  store.setLastRetentionDay(today);
  return removed;
}

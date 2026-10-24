/**
 * Who may see whose words (Frontend Tech Doc FE-2.5). Pure rules, tested in
 * __tests__/features/family.test.ts.
 *
 * - Under-18 learners: the parent area is behind the learner's PIN, which the parent holds,
 *   so a parent who reaches it may see this week's words.
 * - Adult learners decide for themselves: a linked family member sees their words only while
 *   the learner's own `child_allows` toggle is on. Nobody else can switch it.
 */
import type { FamilyLink } from '@/data/repositories/familyRepo';
import type { AgeBand } from '@/data/repositories/profilesRepo';

export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export type FamilyAccess =
  | { allowed: true }
  | { allowed: false; reason: 'not-linked' | 'learner-private' };

export function familyAccess(input: {
  viewerId: string;
  childId: string;
  childAgeBand: AgeBand;
  links: readonly FamilyLink[];
}): FamilyAccess {
  const { viewerId, childId, childAgeBand, links } = input;
  if (viewerId === childId) {
    // A learner opening their own family practice (from their own PIN-gated parent area).
    return { allowed: true };
  }
  const link = links.find(l => l.childProfileId === childId && l.parentProfileId === viewerId);
  if (!link) {
    return { allowed: false, reason: 'not-linked' };
  }
  if (childAgeBand === '18plus' && !link.childAllows) {
    return { allowed: false, reason: 'learner-private' };
  }
  return { allowed: true };
}

/** Whether linking to an adult learner needs that learner's own consent step. */
export function linkNeedsOwnConsent(childAgeBand: AgeBand): boolean {
  return childAgeBand === '18plus';
}

/** Only words first seen in the last 7 days, for the "words this week" list. */
export function thisWeek<T extends { firstSeen: number }>(entries: readonly T[], now: number): T[] {
  return entries.filter(e => e.firstSeen >= now - WEEK_MS);
}

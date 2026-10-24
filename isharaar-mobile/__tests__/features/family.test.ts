import type { FamilyLink } from '@/data/repositories/familyRepo';
import { familyAccess, linkNeedsOwnConsent, thisWeek, WEEK_MS } from '@/features/family/familyAccess';

const link = (over: Partial<FamilyLink> = {}): FamilyLink => ({
  childProfileId: 'kid',
  parentProfileId: 'mum',
  childAllows: true,
  createdAt: 1,
  ...over,
});

describe('family access (FE-2.5)', () => {
  it('lets a linked parent see an under-18 learner\'s words', () => {
    expect(familyAccess({ viewerId: 'mum', childId: 'kid', childAgeBand: 'u18', links: [link()] })).toEqual({ allowed: true });
  });

  it('denies a profile that is not linked', () => {
    expect(familyAccess({ viewerId: 'dad', childId: 'kid', childAgeBand: 'u18', links: [link()] })).toEqual({
      allowed: false,
      reason: 'not-linked',
    });
  });

  it('keeps an adult learner\'s words private unless their own toggle is on', () => {
    const base = { viewerId: 'mum', childId: 'kid', childAgeBand: '18plus' as const };
    expect(familyAccess({ ...base, links: [link({ childAllows: false })] })).toEqual({ allowed: false, reason: 'learner-private' });
    expect(familyAccess({ ...base, links: [link({ childAllows: true })] })).toEqual({ allowed: true });
  });

  it('lets a learner open their own family practice', () => {
    expect(familyAccess({ viewerId: 'kid', childId: 'kid', childAgeBand: '18plus', links: [] })).toEqual({ allowed: true });
  });

  it('requires the adult learner\'s own consent step to link, but not an under-18 learner', () => {
    expect(linkNeedsOwnConsent('18plus')).toBe(true);
    expect(linkNeedsOwnConsent('u18')).toBe(false);
  });

  it('lists only the last 7 days', () => {
    const now = 10 * WEEK_MS;
    const entries = [{ firstSeen: now - 1 }, { firstSeen: now - WEEK_MS }, { firstSeen: now - WEEK_MS - 1 }];
    expect(thisWeek(entries, now)).toHaveLength(2);
  });
});

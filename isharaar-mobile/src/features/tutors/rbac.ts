/**
 * Roles and permissions for the tutor feature. There are four roles:
 *
 * - student: a learner using the app. Under-18 learners are meant to be guided by a parent; in the
 *   current app, the Parent Area has no PIN (see docs/onboarding.md §5).
 * - parent: the parent or guardian, acting from the Parent Area (which has no PIN since onboarding changed; see docs/onboarding.md) (an adult learner is their
 *   own guardian there).
 * - teacher: an adult (18+) who manages their own tutor profile and answers requests.
 * - admin: reviews and suspends teacher profiles. An admin cannot be created on a phone: the role will
 *   only come from a signed server login, so today nothing in the app grants it.
 *
 * Until accounts exist on a server, a role is the capacity a person is acting in on this phone, not a
 * stored account. Every tutor repository call takes an `Actor` and checks `can()` first, so the rules
 * live in one place and are the same ones a server will enforce.
 */
export type Role = 'student' | 'parent' | 'teacher' | 'admin';
export type AgeBand = 'u18' | '18plus';

export type Capability =
  | 'tutors.browse'
  | 'tutors.requestContact'
  | 'tutors.viewOwnRequests'
  | 'tutors.manageOwnProfile'
  | 'tutors.respondToRequests'
  | 'tutors.reviewProfiles';

export interface Actor {
  role: Role;
  /** The acting person's profile on this phone (the guardian's child profile, or the teacher's own). */
  profileId: string;
  ageBand: AgeBand;
}

const GRANTS: Record<Role, readonly Capability[]> = {
  student: [],
  parent: ['tutors.browse', 'tutors.requestContact', 'tutors.viewOwnRequests'],
  teacher: ['tutors.manageOwnProfile', 'tutors.respondToRequests'],
  admin: ['tutors.browse', 'tutors.reviewProfiles'],
};

export class ForbiddenError extends Error {
  constructor(readonly capability: Capability, readonly role: Role) {
    super(`Role ${role} may not ${capability}`);
    this.name = 'ForbiddenError';
  }
}

export function can(actor: Actor, capability: Capability): boolean {
  // A teacher must be an adult: a profile under 18 can never run a tutor profile.
  if (actor.role === 'teacher' && actor.ageBand !== '18plus') {
    return false;
  }
  return GRANTS[actor.role].includes(capability);
}

export function assertCan(actor: Actor, capability: Capability): void {
  if (!can(actor, capability)) {
    throw new ForbiddenError(capability, actor.role);
  }
}

export type TutorStatus = 'draft' | 'pending' | 'verified' | 'suspended';

/** Which profile statuses an actor may see in the directory. Parents only ever see verified teachers. */
export function visibleStatuses(actor: Actor): readonly TutorStatus[] {
  if (actor.role === 'admin') {
    return ['draft', 'pending', 'verified', 'suspended'];
  }
  return can(actor, 'tutors.browse') ? ['verified'] : [];
}

/**
 * Server-side roles and permissions. The mobile app's `features/tutors/rbac.ts` mirrors the tutor rows;
 * this is the copy that is actually enforced, because a phone can never be trusted to say what it may do.
 *
 * - parent:  manages their own details, their students, and consents. Browses and contacts teachers (later).
 * - teacher: manages their own teacher profile.
 * - admin:   reviews teacher profiles (later). Only ever granted by an operator in the database.
 *
 * A student is a profile, not an account, so it has no role here.
 */
export type Role = 'parent' | 'teacher' | 'admin';
export const SELF_SERVICE_ROLES = ['parent', 'teacher'] as const satisfies readonly Role[];

export type Capability =
  | 'account.manage'
  | 'admin.contacts'
  | 'admin.stats'
  | 'consents.give'
  | 'parent.profile'
  | 'students.manage'
  | 'teacher.profile'
  | 'tutors.browse'
  | 'tutors.manageOwnProfile'
  | 'tutors.respondToRequests'
  | 'tutors.viewOwnRequests'
  | 'tutors.requestContact'
  | 'tutors.review';

const GRANTS: Record<Role, readonly Capability[]> = {
  parent: ['account.manage', 'consents.give', 'parent.profile', 'students.manage', 'tutors.browse', 'tutors.requestContact', 'tutors.viewOwnRequests'],
  teacher: ['account.manage', 'consents.give', 'teacher.profile', 'tutors.manageOwnProfile', 'tutors.respondToRequests'],
  admin: ['account.manage', 'admin.contacts', 'admin.stats', 'tutors.browse', 'tutors.review'],
};

export function can(role: Role, capability: Capability): boolean {
  return GRANTS[role].includes(capability);
}

/** Consent types a role may give. Anything about a child is the parent's alone. */
export const CONSENT_TYPES_BY_ROLE: Record<Role, readonly string[]> = {
  parent: ['terms', 'child_data', 'analytics', 'teacher_share', 'marketing_contact', 'research', 'sensitive_data'],
  teacher: ['terms', 'analytics', 'marketing_contact', 'research'],
  admin: [],
};

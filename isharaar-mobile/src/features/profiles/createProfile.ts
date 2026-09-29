import type { PinHash, Profile, ProfilesRepo } from '@/data/repositories/profilesRepo';
import { buildConsentRecord, resolveAgeBand } from '@/features/consent/consentRules';
import type { ProfileDraft } from '@/features/profiles/draft';

export interface CreateProfileDeps {
  repo: ProfilesRepo;
  now: () => number;
  newId: () => string;
}

/**
 * Turns a completed draft into a stored profile plus its consent record.
 * Under-18 profiles cannot be created without a parent PIN (also enforced by a DB CHECK).
 */
export async function createProfileFromDraft(
  draft: ProfileDraft,
  pin: PinHash | null,
  { repo, now, newId }: CreateProfileDeps,
): Promise<Profile> {
  if (!draft.avatar || !draft.ageAnswer) {
    throw new Error('Profile draft is incomplete');
  }
  const ageBand = resolveAgeBand(draft.ageAnswer, draft.adultConfirmation);
  if (ageBand === 'u18' && !pin) {
    throw new Error('A parent PIN is required for learners under 18');
  }
  const at = now();
  const consent = buildConsentRecord(ageBand, at);
  const id = newId();
  await repo.create({ id, avatar: draft.avatar, grade: null, pin, now: at, ...consent });
  const profile = await repo.get(id);
  if (!profile) {
    throw new Error('Profile was not stored');
  }
  return profile;
}

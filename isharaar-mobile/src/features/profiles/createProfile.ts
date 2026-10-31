import { NO_PIN, type PinHash, type Profile, type ProfilesRepo } from '@/data/repositories/profilesRepo';
import { buildConsentRecord, resolveAgeBand } from '@/features/consent/consentRules';
import type { ProfileDraft } from '@/features/profiles/draft';

export interface CreateProfileDeps {
  repo: ProfilesRepo;
  now: () => number;
  newId: () => string;
}

/**
 * Turns a completed draft into a stored profile plus its consent record. There is no PIN step any more, so
 * `pin` is normally null; an under-18 profile then stores the inert `NO_PIN` marker (the database requires
 * a value there).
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
  const at = now();
  const consent = buildConsentRecord(ageBand, at);
  const id = newId();
  await repo.create({ id, avatar: draft.avatar, grade: null, pin: pin ?? (ageBand === 'u18' ? NO_PIN : null), now: at, ...consent });
  const profile = await repo.get(id);
  if (!profile) {
    throw new Error('Profile was not stored');
  }
  return profile;
}

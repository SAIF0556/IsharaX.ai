/**
 * FE-1.5 DoD: "A consent-record unit test covers every branch."
 */
import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import {
  buildConsentRecord,
  canAgreeAfterVideo,
  CONSENT_NOTICE_VERSION,
  consentByFor,
  MIN_CONSENT_WATCH_MS,
  resolveAgeBand,
  shouldShowAgeHint,
  type AdultConfirmation,
  type AgeAnswer,
} from '@/features/consent/consentRules';
import { createProfileFromDraft } from '@/features/profiles/createProfile';
import { openTestDb } from '../../test/sqlite';

describe('age band resolution', () => {
  it.each<[AgeAnswer, AdultConfirmation | undefined, 'u18' | '18plus']>([
    ['u18', undefined, 'u18'],
    ['unsure', undefined, 'u18'],
    ['unsure', 'confirmed', 'u18'],
    ['18plus', undefined, 'u18'],
    ['18plus', 'unsure', 'u18'],
    ['18plus', 'confirmed', '18plus'],
  ])('%s + %s → %s', (answer, confirmation, expected) => {
    expect(resolveAgeBand(answer, confirmation)).toBe(expected);
  });

  it('shows the "ask your teacher" nudge for learners in school, without deciding for them', () => {
    expect(shouldShowAgeHint(true)).toBe(true);
    expect(shouldShowAgeHint(false)).toBe(false);
    // A confirmed adult stays an adult even when in school (e.g. Meera, 19, Class 6).
    expect(resolveAgeBand('18plus', 'confirmed')).toBe('18plus');
  });
});

describe('who consents', () => {
  it('parent for under 18, self for adults', () => {
    expect(consentByFor('u18')).toBe('parent');
    expect(consentByFor('18plus')).toBe('self');
  });

  it('records the notice version and time', () => {
    expect(buildConsentRecord('18plus', 42)).toEqual({
      ageBand: '18plus',
      consentBy: 'self',
      consentAt: 42,
      consentNotice: CONSENT_NOTICE_VERSION,
    });
  });
});

describe('ISL consent video gate', () => {
  it.each([
    [{ videoEnded: true, watchedMs: 0 }, true],
    [{ videoEnded: false, watchedMs: MIN_CONSENT_WATCH_MS - 1 }, false],
    [{ videoEnded: false, watchedMs: MIN_CONSENT_WATCH_MS }, true],
  ])('%o → %s', (state, allowed) => {
    expect(canAgreeAfterVideo(state)).toBe(allowed);
  });
});

describe('createProfileFromDraft', () => {
  const pin = { hash: 'h', salt: 's', iterations: 310_000 };

  async function deps() {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    let n = 0;
    return { repo: createProfilesRepo(db), now: () => 1234, newId: () => `id-${++n}` };
  }

  it('under 18: parent consent with a parent PIN', async () => {
    const profile = await createProfileFromDraft({ avatar: 'sun', ageAnswer: 'u18' }, pin, await deps());
    expect(profile).toMatchObject({ ageBand: 'u18', consentBy: 'parent', consentAt: 1234, hasPin: true });
  });

  it('not sure: treated as under 18', async () => {
    const profile = await createProfileFromDraft({ avatar: 'sun', ageAnswer: 'unsure' }, pin, await deps());
    expect(profile.consentBy).toBe('parent');
  });

  it('under 18 without a PIN is refused', async () => {
    await expect(createProfileFromDraft({ avatar: 'sun', ageAnswer: 'u18' }, null, await deps())).rejects.toThrow(/PIN/);
  });

  it('confirmed adult: self consent, PIN optional', async () => {
    const profile = await createProfileFromDraft(
      { avatar: 'moon', ageAnswer: '18plus', adultConfirmation: 'confirmed' },
      null,
      await deps(),
    );
    expect(profile).toMatchObject({ ageBand: '18plus', consentBy: 'self', hasPin: false });
  });

  it('adult who is not sure: parent consent path', async () => {
    const profile = await createProfileFromDraft(
      { avatar: 'moon', ageAnswer: '18plus', adultConfirmation: 'unsure' },
      pin,
      await deps(),
    );
    expect(profile.consentBy).toBe('parent');
  });

  it('refuses an incomplete draft', async () => {
    await expect(createProfileFromDraft({ ageAnswer: 'u18' }, pin, await deps())).rejects.toThrow(/incomplete/);
  });
});

/**
 * FE-1.5 DoD: "A consent-record unit test covers every branch."
 */
import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import {
  buildConsentRecord,
  CONSENT_NOTICE_VERSION,
  consentByFor,
  resolveAgeBand,
  shouldShowAgeHint,
  type AdultConfirmation,
  type AgeAnswer,
} from '@/features/consent/consentRules';
import { createProfileFromDraft } from '@/features/profiles/createProfile';
import en from '@/i18n/en.json';
import hi from '@/i18n/hi.json';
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

describe('the consent notice', () => {
  it.each([
    ['en', en.consent, /if a parent or teacher agrees, .*save their sign-in online/],
    ['hi', hi.consent, /अभिभावक या शिक्षक सहमत हों.*साइन इन ऑनलाइन सहेजने/],
  ])('says in %s that an adult may agree to save their sign-in online', (_lang, consent, said) => {
    expect(consent.parentPoint2).toMatch(said);
    expect(consent.selfPoint2).toMatch(said);
  });

  it.each([
    ['en', en.consent, 'uninstalling the app removes everything from this phone.'],
    ['hi', hi.consent, 'ऐप हटाने पर इस फ़ोन से सब कुछ मिट जाता है।'],
  ])('does not promise in %s that uninstalling also erases a sign-in saved online', (_lang, consent, said) => {
    expect(consent.parentPoint3).toContain(said);
    expect(consent.selfPoint3).toContain(said);
  });

  it('has a new version, so a stored consent shows which text was agreed to', () => {
    expect(CONSENT_NOTICE_VERSION).toBe('local-core-v2');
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

describe('createProfileFromDraft', () => {
  const pin = { hash: 'h', salt: 's', iterations: 310_000 };

  async function deps() {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    let n = 0;
    return { repo: createProfilesRepo(db), now: () => 1234, newId: () => `id-${++n}` };
  }

  it('under 18: parent consent with a parent PIN', async () => {
    const profile = await createProfileFromDraft({ avatar: 'boy1', ageAnswer: 'u18' }, pin, await deps());
    expect(profile).toMatchObject({ ageBand: 'u18', consentBy: 'parent', consentAt: 1234, hasPin: true });
  });

  it('not sure: treated as under 18', async () => {
    const profile = await createProfileFromDraft({ avatar: 'boy1', ageAnswer: 'unsure' }, pin, await deps());
    expect(profile.consentBy).toBe('parent');
  });

  it('under 18 is created without a PIN: parent consent, no PIN stored, nothing to unlock', async () => {
    const profile = await createProfileFromDraft({ avatar: 'boy1', ageAnswer: 'u18' }, null, await deps());
    expect(profile).toMatchObject({ ageBand: 'u18', consentBy: 'parent', hasPin: false });
  });

  it('confirmed adult: self consent, PIN optional', async () => {
    const profile = await createProfileFromDraft(
      { avatar: 'girl1', ageAnswer: '18plus', adultConfirmation: 'confirmed' },
      null,
      await deps(),
    );
    expect(profile).toMatchObject({ ageBand: '18plus', consentBy: 'self', hasPin: false });
  });

  it('adult who is not sure: parent consent path', async () => {
    const profile = await createProfileFromDraft(
      { avatar: 'girl1', ageAnswer: '18plus', adultConfirmation: 'unsure' },
      pin,
      await deps(),
    );
    expect(profile.consentBy).toBe('parent');
  });

  it('refuses an incomplete draft', async () => {
    await expect(createProfileFromDraft({ ageAnswer: 'u18' }, pin, await deps())).rejects.toThrow(/incomplete/);
  });
});

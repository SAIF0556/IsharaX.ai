/**
 * Consent rules for local profiles (PRD §11, Frontend Tech Doc FE-1.5).
 *
 * - "Not sure" is treated as under 18.
 * - Choosing "18+" leads to a picture-based confirmation (no ID is ever asked for). The
 *   learner must explicitly confirm; any uncertainty resolves to under 18. The app never
 *   overrides a confirmed adult: that would let a parent consent on an adult's behalf, which
 *   the RPwD Act 2016 (equal legal capacity) forbids. Being a student never implies being a
 *   child: learners like Meera are 19 and in Class 6.
 * - Under 18: the parent consents (profile PINs were removed per docs/onboarding.md §5; under-18 rows store NO_PIN).
 * - 18+: the learner consents for herself, from the same three points shown in text.
 */
import type { AgeBand, ConsentBy } from '@/data/repositories/profilesRepo';

/** Bump when the consent notice text changes; stored with every consent. */
export const CONSENT_NOTICE_VERSION = 'local-core-v1';

export type AgeAnswer = 'u18' | '18plus' | 'unsure';
export type AdultConfirmation = 'confirmed' | 'unsure';

export function resolveAgeBand(answer: AgeAnswer, confirmation?: AdultConfirmation): AgeBand {
  return answer === '18plus' && confirmation === 'confirmed' ? '18plus' : 'u18';
}

/**
 * The extra "ask your teacher if you are not sure of your age" hint is shown when the learner
 * says they are in school with a class teacher. It is a nudge only, never a decision.
 */
export function shouldShowAgeHint(inClassWithTeacher: boolean): boolean {
  return inClassWithTeacher;
}

export function consentByFor(ageBand: AgeBand): ConsentBy {
  return ageBand === 'u18' ? 'parent' : 'self';
}

export interface ConsentRecord {
  ageBand: AgeBand;
  consentBy: ConsentBy;
  consentAt: number;
  consentNotice: string;
}

export function buildConsentRecord(ageBand: AgeBand, now: number): ConsentRecord {
  return { ageBand, consentBy: consentByFor(ageBand), consentAt: now, consentNotice: CONSENT_NOTICE_VERSION };
}

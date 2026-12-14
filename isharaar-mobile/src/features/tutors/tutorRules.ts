import type { DayAvailability, TutorDraft } from '@/features/tutors/tutorTypes';
import { DAYS, SLOTS } from '@/features/tutors/tutorTypes';

export type DraftProblem =
  | 'name'
  | 'bio'
  | 'bioContact'
  | 'subjects'
  | 'classes'
  | 'city'
  | 'fee'
  | 'experience'
  | 'contact'
  | 'availability';

export const MAX_BIO = 500;
export const MAX_MESSAGE = 300;
export const MAX_FEE = 50000;
export const MAX_PENDING_PER_LEARNER = 5;

/** A phone number, e-mail address or web link. Contact details are shared only after a request is accepted. */
export function looksLikeContactDetails(text: string): boolean {
  return (
    /\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d/.test(text) ||
    /\+?\d[\d\s-]{7,}\d/.test(text) ||
    /@|https?:|www\.|\.com\b|\.in\b|\b[a-z0-9-]+\.(com|in|org|net|co|io)\b/i.test(text)
  );
}

/** "98765 43210" or "+91 98765 43210" -> "9876543210"; null if it is not an Indian mobile number. */
export function normalisePhone(input: string): string | null {
  const digits = input.replace(/[\s\-()]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function availabilityOk(list: readonly DayAvailability[]): boolean {
  return (
    list.length <= 7 &&
    new Set(list.map(d => d.day)).size === list.length &&
    list.every(d => DAYS.includes(d.day as (typeof DAYS)[number]) && d.slots.every(s => SLOTS.includes(s)))
  );
}

/** Everything wrong with a teacher's profile, so the form can say so. Empty means it can be saved. */
export function validateDraft(d: TutorDraft): DraftProblem[] {
  const problems: DraftProblem[] = [];
  const name = d.displayName.trim();
  if (name.length < 2 || name.length > 40 || /[\d@]/.test(name)) {
    problems.push('name');
  }
  if (d.bio.length > MAX_BIO) {
    problems.push('bio');
  } else if (looksLikeContactDetails(d.bio) || looksLikeContactDetails(d.displayName)) {
    problems.push('bioContact');
  }
  if (d.subjects.length < 1 || d.subjects.length > 8 || d.subjects.some(s => s.trim() === '' || s.length > 30)) {
    problems.push('subjects');
  }
  if (d.classes.length < 1 || d.classes.length > 8 || d.classes.some(c => !Number.isInteger(c) || c < 1 || c > 12)) {
    problems.push('classes');
  }
  if (d.city.length > 40 || /\d{4,}/.test(d.city)) {
    problems.push('city');
  }
  if (!Number.isInteger(d.monthlyFeeInr) || d.monthlyFeeInr < 0 || d.monthlyFeeInr > MAX_FEE) {
    problems.push('fee');
  }
  if (!Number.isInteger(d.experienceYears) || d.experienceYears < 0 || d.experienceYears > 60) {
    problems.push('experience');
  }
  if (d.contactMethod !== 'none' && normalisePhone(d.contactValue) === null) {
    problems.push('contact');
  }
  if (!availabilityOk(d.availability)) {
    problems.push('availability');
  }
  return problems;
}

export type RequestProblem = 'class' | 'message' | 'messageContact';

export function validateRequest(childClass: number, message: string): RequestProblem[] {
  const problems: RequestProblem[] = [];
  if (!Number.isInteger(childClass) || childClass < 1 || childClass > 12) {
    problems.push('class');
  }
  if (message.length > MAX_MESSAGE) {
    problems.push('message');
  } else if (looksLikeContactDetails(message)) {
    problems.push('messageContact');
  }
  return problems;
}

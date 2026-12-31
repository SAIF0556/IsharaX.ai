/**
 * Takes personal details out of text before it goes to an outside model (FRD §1.3, §3.3): email addresses, and
 * any run of 10 or more digits (phone numbers, Aadhaar-like IDs), even when broken up by spaces, hyphens or
 * brackets. Textbook text rarely has either, so a false match only costs a placeholder.
 */

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
/** Digits joined by at most one space, hyphen or bracket between them, with an optional leading + or (. */
const DIGIT_RUN = /[+(]?\d(?:[\s()-]?\d)+/g;

export const EMAIL_PLACEHOLDER = '[email]';
export const NUMBER_PLACEHOLDER = '[number]';

export function redactPersonalDetails(text: string): { text: string; redactions: number } {
  let redactions = 0;
  const withoutEmails = text.replace(EMAIL, () => {
    redactions += 1;
    return EMAIL_PLACEHOLDER;
  });
  const result = withoutEmails.replace(DIGIT_RUN, match => {
    const digits = match.replace(/\D/g, '').length;
    if (digits < 10) {
      return match;
    }
    redactions += 1;
    return NUMBER_PLACEHOLDER;
  });
  return { text: result, redactions };
}

/**
 * Online study help (AGENT-01, AGENT-03 Part B). Opt-in and off unless the account server is configured and a Google
 * account is signed in; the offline core never depends on it.
 */
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { ACCOUNT_API_CONFIGURED, account } from '@/features/online/account';
import { createParentSummaryClient, type ParentSummaryFn } from '@/features/online/studyHelp/parentSummaryClient';
import { createSimplifyClient, type SimplifyFn } from '@/features/online/studyHelp/simplifyClient';

export type { SimplifyFn, SimplifyOutcome, SimplifyResult, SimplifyFailure } from '@/features/online/studyHelp/simplifyClient';
export type {
  ParentSummaryFn,
  ParentSummaryOutcome,
  ParentSummaryRequest,
  ParentSummaryResult,
  ParentSummaryFailure,
} from '@/features/online/studyHelp/parentSummaryClient';

/**
 * Build switch for online study help, separate from the account server. Off: the server answers with the Gemini API,
 * whose terms do not allow apps directed at or likely used by people under 18, and this is a children's app. Turning
 * the account server on must not turn this on. When off, the Sentence screen shows no "Simplify & explain" card and
 * the weekly plan is made on the phone (on-device model or template).
 */
export const ONLINE_STUDY_HELP_ENABLED: boolean = false;

/**
 * Whether online study help ("Simplify & explain", the weekly practice plan) can be offered at all on this build
 * and sign-in (network is checked on tap).
 */
export function studyHelpAvailable(): boolean {
  if (!ONLINE_STUDY_HELP_ENABLED || !ACCOUNT_API_CONFIGURED || !GOOGLE_SIGN_IN_CONFIGURED) {
    return false;
  }
  try {
    return googleAuth().current() !== null;
  } catch {
    return false;
  }
}

let simplifyFn: SimplifyFn | undefined;

/** The app's simplify call over the signed-in account session. */
export function simplifySentence(): SimplifyFn {
  simplifyFn ??= createSimplifyClient(body => account().simplify(body));
  return simplifyFn;
}

let parentSummaryFn: ParentSummaryFn | undefined;

/** The app's weekly practice plan call (AGENT-03 Part B) over the signed-in account session. */
export function parentSummary(): ParentSummaryFn {
  parentSummaryFn ??= createParentSummaryClient(body => account().parentSummary(body));
  return parentSummaryFn;
}

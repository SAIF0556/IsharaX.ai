/**
 * Online study help (AGENT-01). Opt-in and off unless the account server is configured and a Google
 * account is signed in; the offline core never depends on it.
 */
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { ACCOUNT_API_CONFIGURED, account } from '@/features/online/account';
import { createSimplifyClient, type SimplifyFn } from '@/features/online/studyHelp/simplifyClient';

export type { SimplifyFn, SimplifyOutcome, SimplifyResult, SimplifyFailure } from '@/features/online/studyHelp/simplifyClient';

/** Whether "Simplify & explain" can be offered at all on this build and sign-in (network is checked on tap). */
export function studyHelpAvailable(): boolean {
  if (!ACCOUNT_API_CONFIGURED || !GOOGLE_SIGN_IN_CONFIGURED) {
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

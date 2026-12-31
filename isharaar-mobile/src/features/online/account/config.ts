/**
 * The base URL of the IsharaX.ai account server (`isharaar-learner-api`), for example
 * `https://api.isharaar.org`. Leave it empty until the server is deployed (learner plane, India only; see
 * isharaar-infra ADR-0001): the app then never contacts it and onboarding works exactly as it did, offline,
 * with nothing sent anywhere. Like `GOOGLE_WEB_CLIENT_ID`, one constant switches the feature on.
 *
 * Off for now: the published privacy policy says the account service is not switched on and the app sends nothing
 * to it. Before setting it (the deployed server is `https://isharax-ai.onrender.com`), follow W-12 in
 * `docs/plans/2026-12-31-account-sign-in-sync.md`: publish the updated policy, update the Play Data safety form,
 * then change `__tests__/features/accountServerOff.test.ts` in the same commit.
 */
export const ACCOUNT_API_BASE_URL: string = '';

/**
 * The full account: a PIN, the parent's details, learner records and teacher profiles. It sends data about children,
 * so it stays off until its own policy, consent and hosting work is done. Setting the URL does not turn it on.
 */
const FULL_ACCOUNT_ENABLED: boolean = false;

/** Counts of videos played from Google Drive. Off until the privacy policy covers them. */
const FALLBACK_PLAY_COUNTS_ENABLED: boolean = false;

/** What an account server at `baseUrl` ('' for none) would be used for. */
export function accountSwitches(baseUrl: string): { signInSync: boolean; fullAccount: boolean; fallbackPlaysBaseUrl: string } {
  const on = baseUrl.length > 0;
  return {
    signInSync: on,
    fullAccount: on && FULL_ACCOUNT_ENABLED,
    fallbackPlaysBaseUrl: FALLBACK_PLAY_COUNTS_ENABLED ? baseUrl : '',
  };
}

const switches = accountSwitches(ACCOUNT_API_BASE_URL);

/** An adult who agrees has their Google sign-in saved online, and nothing else (see `signInSync.ts`). */
export const SIGN_IN_SYNC_CONFIGURED: boolean = switches.signInSync;
/** The full account is on (see `accountService.ts`). */
export const ACCOUNT_API_CONFIGURED: boolean = switches.fullAccount;
/** Where Drive play counts go; empty while they are off. */
export const FALLBACK_PLAYS_BASE_URL: string = switches.fallbackPlaysBaseUrl;

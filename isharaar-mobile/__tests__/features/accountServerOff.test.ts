import {
  ACCOUNT_API_BASE_URL,
  ACCOUNT_API_CONFIGURED,
  FALLBACK_PLAYS_BASE_URL,
  SIGN_IN_SYNC_CONFIGURED,
  accountSwitches,
} from '@/features/online/account/config';

/**
 * Build 5 plan, W-1: the published privacy policy says the account service is not switched on and the app sends
 * nothing to it. Turning it on is a deliberate change that needs the policy, in-app agreement and the Play Data
 * safety form updated first, so this test must be edited on purpose at the same time
 * (docs/plans/2026-12-31-account-sign-in-sync.md, W-12).
 */
describe('account server switch', () => {
  it('stays off until the privacy policy, in-app agreement and Data safety form cover it', () => {
    expect(ACCOUNT_API_BASE_URL).toBe('');
    expect(SIGN_IN_SYNC_CONFIGURED).toBe(false);
    expect(ACCOUNT_API_CONFIGURED).toBe(false);
    expect(FALLBACK_PLAYS_BASE_URL).toBe('');
  });

  it('turns on sign-in records alone when the URL is set: no PIN, no learner data, no play counts', () => {
    expect(accountSwitches('https://api.example.org')).toEqual({ signInSync: true, fullAccount: false, fallbackPlaysBaseUrl: '' });
    expect(accountSwitches('')).toEqual({ signInSync: false, fullAccount: false, fallbackPlaysBaseUrl: '' });
  });
});

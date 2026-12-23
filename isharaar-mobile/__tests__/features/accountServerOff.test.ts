import { ACCOUNT_API_BASE_URL, ACCOUNT_API_CONFIGURED } from '@/features/online/account/config';

/**
 * Build 5 plan, W-1: the published privacy policy says the account service is not switched on and the app sends
 * nothing to it. Turning it on is a deliberate change that needs the policy, in-app agreement and the Play Data
 * safety form updated first, so this test must be edited on purpose at the same time.
 */
describe('account server switch', () => {
  it('stays off until the privacy policy, in-app agreement and Data safety form cover it', () => {
    expect(ACCOUNT_API_BASE_URL).toBe('');
    expect(ACCOUNT_API_CONFIGURED).toBe(false);
  });
});

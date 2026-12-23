/**
 * Build 5 plan, W-2: online study help ("Simplify & explain", the online weekly plan) reaches the Gemini API through
 * the learner API, whose terms do not allow apps used by under-18s. It has its own build switch, so turning the
 * account server on later cannot turn it on by accident.
 */
jest.mock('@/features/online/account', () => ({
  ACCOUNT_API_CONFIGURED: true,
  account: () => ({ simplify: jest.fn(), parentSummary: jest.fn() }),
}));
jest.mock('@/features/auth', () => ({
  GOOGLE_SIGN_IN_CONFIGURED: true,
  googleAuth: () => ({ current: () => ({ id: 'signed-in-parent', email: 'parent@example.org' }) }),
}));

import { ONLINE_STUDY_HELP_ENABLED, studyHelpAvailable } from '@/features/online/studyHelp';

describe('online study help switch', () => {
  it('is off in this build', () => {
    expect(ONLINE_STUDY_HELP_ENABLED).toBe(false);
  });

  it('is unavailable even with the account server configured and a parent signed in', () => {
    expect(studyHelpAvailable()).toBe(false);
  });
});

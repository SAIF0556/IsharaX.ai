import { createGoogleAuth, type GoogleAuth, type GoogleProvider } from '@/features/auth/googleAuth';
import { settings } from '@/data/kv/settings';

/**
 * True once the native Google provider and the OAuth Web client ID exist (see googleAuth.ts). Until then the
 * sign-in screen explains that it is not set up and lets the person continue, so test builds are usable.
 */
export const GOOGLE_SIGN_IN_CONFIGURED = false;

export class GoogleNotConfiguredError extends Error {
  constructor() {
    super('Google sign-in is not configured in this build');
    this.name = 'GoogleNotConfiguredError';
  }
}

/** Placeholder provider: swap for the real one (Credential Manager) when the OAuth client exists. */
const unconfiguredProvider: GoogleProvider = {
  signIn: async () => {
    throw new GoogleNotConfiguredError();
  },
  signInSilently: async () => null,
  signOut: async () => undefined,
};

let instance: GoogleAuth | undefined;

export function googleAuth(): GoogleAuth {
  instance ??= createGoogleAuth(unconfiguredProvider, settings);
  return instance;
}

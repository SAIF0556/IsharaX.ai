import { settings } from '@/data/kv/settings';
import { GOOGLE_WEB_CLIENT_ID } from '@/features/auth/config';
import { createGoogleAuth, type GoogleAuth, type GoogleProvider } from '@/features/auth/googleAuth';
import { createNativeGoogleProvider } from '@/features/auth/nativeProvider';

/**
 * True once `GOOGLE_WEB_CLIENT_ID` is filled in (see config.ts). Until then the sign-in screen says Google is
 * not set up and lets people continue, so test builds work.
 */
export const GOOGLE_SIGN_IN_CONFIGURED: boolean = GOOGLE_WEB_CLIENT_ID.length > 0;

/** Used while Google is not set up: never signs anyone in, never touches the native module. */
const unconfiguredProvider: GoogleProvider = {
  signIn: async () => null,
  signInSilently: async () => null,
  signOut: async () => undefined,
};

let instance: GoogleAuth | undefined;

export function googleAuth(): GoogleAuth {
  instance ??= createGoogleAuth(
    GOOGLE_SIGN_IN_CONFIGURED ? createNativeGoogleProvider(GOOGLE_WEB_CLIENT_ID) : unconfiguredProvider,
    settings,
  );
  return instance;
}

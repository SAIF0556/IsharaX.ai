import { GoogleSignin, isErrorWithCode, statusCodes } from '@react-native-google-signin/google-signin';
import type { GoogleAccount, GoogleProvider } from '@/features/auth/googleAuth';

/**
 * The real Google provider (Android Credential Manager through `@react-native-google-signin`). It maps
 * Google's answers onto the small interface `createGoogleAuth` uses:
 *
 * - `signIn`: the account, or null if the person closed the picker.
 * - `signInSilently`: the account, or null when Google has *definitely* no saved grant any more. Anything
 *   else (no network, Play Services missing) is thrown, so a failed restore never signs anyone out.
 * - The app keeps only the account id and email. The ID token is never stored: `idToken()` asks Google for a
 *   fresh one each time the account server needs to verify who is signed in.
 */
const RECENT_TOKEN_TTL_MS = 60_000;

export function createNativeGoogleProvider(webClientId: string): GoogleProvider {
  let configured = false;
  // One-shot memory buffer so `account().begin()` right after `signIn()` doesn't fail if Credential Manager skips silent sign-in.
  let recentToken: { value: string; at: number } | null = null;
  const configure = () => {
    if (!configured) {
      GoogleSignin.configure({ webClientId });
      configured = true;
    }
  };
  const account = (data: { user: { id: string; email: string } }): GoogleAccount => ({ id: data.user.id, email: data.user.email });

  return {
    async signIn() {
      configure();
      recentToken = null;
      try {
        if (typeof GoogleSignin.hasPlayServices === 'function') {
          await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        }
        const response = await GoogleSignin.signIn();
        if (response.type === 'success') {
          if (response.data.idToken) {
            recentToken = { value: response.data.idToken, at: Date.now() };
          }
          return account(response.data);
        }
        return null;
      } catch (error) {
        if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
          return null;
        }
        throw error;
      }
    },

    async signInSilently() {
      configure();
      try {
        const response = await GoogleSignin.signInSilently();
        return response.type === 'success' ? account(response.data) : null;
      } catch (error) {
        if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_REQUIRED) {
          return null;
        }
        throw error;
      }
    },

    async idToken() {
      configure();
      const buffered = recentToken;
      recentToken = null;
      if (buffered && Date.now() - buffered.at < RECENT_TOKEN_TTL_MS) {
        return buffered.value;
      }
      try {
        const response = await GoogleSignin.signInSilently();
        return response.type === 'success' ? (response.data.idToken ?? null) : null;
      } catch (error) {
        if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_REQUIRED) {
          return null;
        }
        throw error;
      }
    },

    async signOut() {
      configure();
      recentToken = null;
      await GoogleSignin.signOut();
    },
  };
}

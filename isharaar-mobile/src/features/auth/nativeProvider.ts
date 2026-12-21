import { GoogleSignin, isErrorWithCode, statusCodes } from '@react-native-google-signin/google-signin';
import type { GoogleAccount, GoogleProvider } from '@/features/auth/googleAuth';
import { errorField, log, type LogFields } from '@/lib/logger';
import { getBuildEnv } from '@/lib/secure';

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

function ssoLog(event: string, fields: LogFields): void {
  log.info(event, fields);
  if (getBuildEnv() === 'dev') {
    console.info(`[IsharaSSO] ${event}`, JSON.stringify(fields));
  }
}

function tokenMeta(token: string | null | undefined, source: 'signIn' | 'recent' | 'silent'): LogFields {
  return {
    source,
    hasIdToken: Boolean(token),
    idTokenLen: token?.length ?? 0,
    jwtFormatOk: typeof token === 'string' && token.split('.').length === 3,
  };
}

export function createNativeGoogleProvider(webClientId: string): GoogleProvider {
  let configured = false;
  // One-shot memory buffer so `account().begin()` right after `signIn()` doesn't fail if Credential Manager skips silent sign-in.
  let recentToken: { value: string; at: number } | null = null;
  const configure = () => {
    if (!configured) {
      GoogleSignin.configure({ webClientId });
      configured = true;
      ssoLog('auth.google_configured', { webClientIdSuffix: webClientId.slice(-18) });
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
          ssoLog('auth.google_sign_in', { responseType: response.type, ...tokenMeta(response.data.idToken, 'signIn') });
          if (response.data.idToken) {
            recentToken = { value: response.data.idToken, at: Date.now() };
          }
          return account(response.data);
        }
        ssoLog('auth.google_sign_in_non_success', { responseType: response.type });
        return null;
      } catch (error) {
        if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
          ssoLog('auth.google_sign_in_cancelled', {});
          return null;
        }
        const code = isErrorWithCode(error) ? String(error.code) : null;
        ssoLog('auth.google_sign_in_error', {
          error: errorField(error),
          ...(code ? { code } : {}),
        });
        throw error;
      }
    },

    async signInSilently() {
      configure();
      try {
        const response = await GoogleSignin.signInSilently();
        ssoLog('auth.google_silent', {
          responseType: response.type,
          ...(response.type === 'success' ? tokenMeta(response.data.idToken, 'silent') : {}),
        });
        return response.type === 'success' ? account(response.data) : null;
      } catch (error) {
        if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_REQUIRED) {
          ssoLog('auth.google_silent_required', {});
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
        ssoLog('auth.google_id_token', tokenMeta(buffered.value, 'recent'));
        return buffered.value;
      }
      try {
        const response = await GoogleSignin.signInSilently();
        const token = response.type === 'success' ? (response.data.idToken ?? null) : null;
        ssoLog('auth.google_id_token', { responseType: response.type, ...tokenMeta(token, 'silent') });
        return token;
      } catch (error) {
        if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_REQUIRED) {
          ssoLog('auth.google_id_token_required', {});
          return null;
        }
        ssoLog('auth.google_id_token_error', { error: errorField(error) });
        throw error;
      }
    },

    async signOut() {
      configure();
      recentToken = null;
      await GoogleSignin.signOut();
      ssoLog('auth.google_sign_out', {});
    },
  };
}

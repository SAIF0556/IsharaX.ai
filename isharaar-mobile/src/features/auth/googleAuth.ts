/**
 * Google sign-in with a login that lasts (Frontend Tech Doc FE-OP.1, Online Plus; off by default).
 *
 * The app stores only the account's opaque id and email, so it can show "signed in" at once and
 * offline. Tokens never touch app storage: Google's SDK keeps them and refreshes them, and
 * `restore()` asks it for a silent sign-in at launch. The learner stays signed in until they
 * sign out or revoke access. Failing to restore (offline, revoked) never blocks the offline core.
 *
 * The native provider is injected, so this logic runs unchanged in tests. The real provider
 * needs the Google OAuth web client ID, which is not configured yet.
 */
import { settings, type GoogleAccount } from '@/data/kv/settings';
import { errorField, log } from '@/lib/logger';

export type { GoogleAccount };

export type SignInOutcome = 'signed-in' | 'cancelled' | 'failed';

export interface GoogleProvider {
  /** Interactive Google account picker. Returns null if the learner dismisses it. */
  signIn(): Promise<GoogleAccount | null>;
  /** Silent sign-in using Google's own stored grant. Returns null if there is none. */
  signInSilently(): Promise<GoogleAccount | null>;
  signOut(): Promise<void>;
  /** A fresh Google ID token for the signed-in account, for the account server to verify. Null if there is none. */
  idToken?(): Promise<string | null>;
}

type Listener = (account: GoogleAccount | null) => void;

function readErrorCode(error: unknown): string | null {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return null;
  }
  const raw = (error as { code?: unknown }).code;
  if (typeof raw !== 'string' && typeof raw !== 'number') {
    return null;
  }
  const text = String(raw).trim();
  return text.length > 0 ? text.slice(0, 40) : null;
}

export function createGoogleAuth(provider: GoogleProvider, store: Pick<typeof settings, 'getGoogleAccount' | 'setGoogleAccount' | 'clearGoogleAccount'>) {
  let account: GoogleAccount | null = store.getGoogleAccount() ?? null;
  let failureCode: string | null = null;
  const listeners = new Set<Listener>();
  const set = (next: GoogleAccount | null) => {
    account = next;
    if (next) {
      store.setGoogleAccount(next);
    } else {
      store.clearGoogleAccount();
    }
    listeners.forEach(l => l(next));
  };

  async function signIn(): Promise<SignInOutcome> {
    failureCode = null;
    try {
      const next = await provider.signIn();
      if (!next) {
        return 'cancelled';
      }
      set(next);
      return 'signed-in';
    } catch (error) {
      const code = readErrorCode(error);
      failureCode = code;
      // The usual cause is a mismatch between the app's signing key / package and the OAuth clients in Google Cloud.
      log.warn('auth.sign_in_failed', { error: errorField(error), ...(code ? { code } : {}) });
      return 'failed';
    }
  }

  async function signOut(): Promise<void> {
    set(null);
    try {
      await provider.signOut();
    } catch {
      // The local login is already gone; Google's grant is cleared on the next sign-in.
    }
  }

  return {
    /** Signed in as far as this device knows; true immediately at launch, even offline. */
    current: (): GoogleAccount | null => account,
    lastFailureCode: (): string | null => failureCode,

    signIn,

    /** Signs out first so Google Play Services shows the account picker instead of reusing the last account. */
    async switchAccount(): Promise<SignInOutcome> {
      await signOut();
      return signIn();
    },

    /**
     * Confirms the saved login with Google at launch. Only a definite "no grant any more"
     * (null) signs the learner out; a thrown error (no network) keeps them signed in.
     */
    async restore(): Promise<void> {
      if (!account) {
        return;
      }
      try {
        const refreshed = await provider.signInSilently();
        if (refreshed === null) {
          set(null);
        } else if (refreshed.id !== account.id || refreshed.email !== account.email) {
          set(refreshed);
        }
      } catch {
        // Offline or Google unreachable: keep the saved login.
      }
    },

    /**
     * A fresh ID token, asked of Google each time and never stored. Null when nobody is signed in, there is no
     * network, or Google has no grant: the caller treats all of those as "cannot reach the account server now".
     */
    async idToken(): Promise<string | null> {
      if (!account || !provider.idToken) {
        return null;
      }
      try {
        return await provider.idToken();
      } catch {
        return null;
      }
    },

    signOut,

    subscribe(listener: Listener): () => void {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export type GoogleAuth = ReturnType<typeof createGoogleAuth>;

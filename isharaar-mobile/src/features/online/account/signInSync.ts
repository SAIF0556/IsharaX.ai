/**
 * Saves an adult's Google sign-in on the account server, once they agree: their Google id and email, whether they are
 * a parent or a teacher, and this install's app and Android version. Nothing about a learner is ever sent from here.
 *
 * It works in the background. The answer is kept on the phone as `pending` until the server has it, and is tried again
 * at the next start of the app, so a sleeping server or a missing network loses nothing and no screen ever waits.
 * A fresh Google token is asked for each time and is never stored or logged.
 */
import type { SignInRecord, Settings } from '@/data/kv/settings';
import type { GoogleAuth } from '@/features/auth/googleAuth';
import type { AccountRole, DeviceInfo } from '@/features/online/account/accountService';
import { ApiError, NetworkError, type ApiClient } from '@/features/online/account/apiClient';
import { errorField, log } from '@/lib/logger';

/** Bump when the text of the "save your sign-in online" card changes: everyone is then asked again. */
export const SIGN_IN_NOTICE_VERSION = 'sign-in-v1';

/** The free server sleeps, and waking it took 19 seconds when measured (2026-12-31). */
export const SIGN_IN_TIMEOUT_MS = 60_000;

/** The pause before the second and the third try. */
const RETRY_AFTER_MS = [5_000, 30_000];

/** `ask`: signed in, and this account has not answered the current notice. */
export type SignInSyncStatus = 'signed-out' | 'ask' | 'declined' | 'pending' | 'sent';

export interface SignInSyncDeps {
  client: ApiClient;
  auth: Pick<GoogleAuth, 'current' | 'idToken' | 'subscribe'>;
  store: Pick<Settings, 'getSignInRecord' | 'setSignInRecord' | 'clearSignInRecord'>;
  deviceId: () => string;
  device: () => DeviceInfo;
  wait?: (ms: number) => Promise<void>;
}

/** The server understood and said no, so the same request would be refused again. */
function isRefusal(error: unknown): boolean {
  return error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 408 && error.status !== 429;
}

export function createSignInSync(deps: SignInSyncDeps) {
  const { auth, client, store } = deps;
  const wait = deps.wait ?? (ms => new Promise<void>(resolve => setTimeout(resolve, ms)));
  const listeners = new Set<() => void>();
  let running: Promise<void> | null = null;
  let request: Promise<unknown> | null = null;

  const emit = () => listeners.forEach(l => l());
  const save = (record: SignInRecord) => {
    store.setSignInRecord(record);
    emit();
  };

  /** The answer of the account that is signed in now, to the notice as it reads now. */
  function current(): SignInRecord | undefined {
    const record = store.getSignInRecord();
    return record && record.googleId === auth.current()?.id && record.noticeVersion === SIGN_IN_NOTICE_VERSION ? record : undefined;
  }
  const pending = () => {
    const record = current();
    return record?.state === 'pending' ? record : undefined;
  };

  // Signing out promises to remove the saved Google id, and that includes the copy in this record. Google may also have
  // ended the login at start-up, before this was created, so check once now.
  const forgetUnlessFrom = (accountId: string | undefined) => {
    const record = store.getSignInRecord();
    if (record && record.googleId !== accountId) {
      store.clearSignInRecord();
    }
  };
  forgetUnlessFrom(auth.current()?.id);
  auth.subscribe(account => {
    forgetUnlessFrom(account?.id);
    emit();
  });

  async function sendOnce(record: SignInRecord): Promise<'sent' | 'later' | 'stop'> {
    const idToken = await auth.idToken();
    if (!pending()) {
      return 'stop';
    }
    if (!idToken) {
      return 'later';
    }
    try {
      request = client.request('POST', '/v1/sign-ins', {
        body: { idToken, deviceId: deps.deviceId(), device: deps.device(), role: record.role, noticeVersion: record.noticeVersion },
      });
      await request;
    } catch (error) {
      log.warn('account.sign_in_not_saved', {
        reason: error instanceof ApiError ? error.code : error instanceof NetworkError ? 'offline' : errorField(error),
      });
      return isRefusal(error) ? 'stop' : 'later';
    } finally {
      request = null;
    }
    // Only if it is still wanted: the person may have signed out or asked for deletion while it was on its way.
    const still = pending();
    if (still && still.googleId === record.googleId) {
      save({ ...still, state: 'sent' });
      log.info('account.sign_in_saved');
    }
    return 'sent';
  }

  async function run(): Promise<void> {
    for (let attempt = 0; ; attempt++) {
      const record = pending();
      if (!record || (await sendOnce(record)) !== 'later') {
        return;
      }
      const pause = RETRY_AFTER_MS[attempt];
      if (pause === undefined) {
        return;
      }
      await wait(pause);
    }
  }

  /** Sends a waiting answer, if there is one. Never rejects; one at a time. */
  function flush(): Promise<void> {
    running ??= run()
      .catch(error => log.warn('account.sign_in_sync_failed', { error: errorField(error) }))
      .finally(() => {
        running = null;
      });
    return running;
  }

  function answer(state: 'pending' | 'declined', role: AccountRole | null): void {
    const account = auth.current();
    if (account) {
      save({ googleId: account.id, role, noticeVersion: SIGN_IN_NOTICE_VERSION, state });
    }
  }

  return {
    status(): SignInSyncStatus {
      return auth.current() ? (current()?.state ?? 'ask') : 'signed-out';
    },

    /** The person agreed. Returns at once; the sending happens in the background. */
    agree(role: AccountRole): void {
      answer('pending', role);
      flush();
    },

    decline(): void {
      answer('declined', null);
    },

    flush,

    /**
     * Erases the record on the server. True only when the server confirmed it. From the moment this is called nothing
     * more is saved, and it waits for a save already on its way so that one cannot land after the deletion.
     */
    async deleteOnline(): Promise<boolean> {
      const account = auth.current();
      if (!account) {
        return false;
      }
      const before = current();
      answer('declined', null);
      await request?.catch(() => undefined);
      const idToken = await auth.idToken();
      const sameAccount = () => auth.current()?.id === account.id;
      try {
        if (!idToken || !sameAccount()) {
          throw new Error('no Google token for this account');
        }
        await client.request('POST', '/v1/sign-ins/delete', { body: { idToken } });
        log.info('account.sign_in_deleted');
        return true;
      } catch (error) {
        log.warn('account.sign_in_not_deleted', { reason: error instanceof ApiError ? error.code : errorField(error) });
        if (before?.state === 'sent' && sameAccount()) {
          save(before);
        }
        return false;
      }
    },

    subscribe(listener: () => void): () => void {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export type SignInSync = ReturnType<typeof createSignInSync>;

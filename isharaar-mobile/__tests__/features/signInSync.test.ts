import type { GoogleAccount, SignInRecord } from '@/data/kv/settings';
import { ApiError, createApiClient, NetworkError, type ApiClient, type ApiClientDeps, type RequestOptions } from '@/features/online/account/apiClient';
import { createSignInSync, SIGN_IN_NOTICE_VERSION, SIGN_IN_TIMEOUT_MS } from '@/features/online/account/signInSync';
import { getLogSnapshot } from '@/lib/logger';

const PARENT: GoogleAccount = { id: 'g-1', email: 'parent@example.com' };
const OTHER: GoogleAccount = { id: 'g-2', email: 'other@example.com' };
const DEVICE = { platform: 'android' as const, appVersion: '0.3.0', osVersion: '36', locale: 'en-IN' };

type Reply = 'ok' | Error;

/** The phone, Google and the server as this code sees them. Each reply is used once; after that the server says ok. */
function setup(options: { account?: GoogleAccount | null; saved?: SignInRecord; replies?: Reply[]; tokens?: Array<string | null> } = {}) {
  let account = options.account === undefined ? PARENT : options.account;
  let record = options.saved;
  let hold: Promise<void> | null = null;
  const replies = [...(options.replies ?? [])];
  const tokens = [...(options.tokens ?? [])];
  const waits: number[] = [];
  const calls: Array<{ path: string; body: unknown }> = [];
  const authListeners = new Set<(a: GoogleAccount | null) => void>();
  const client: ApiClient = {
    async request<T>(_method: string, path: string, { body }: RequestOptions = {}): Promise<T> {
      calls.push({ path, body });
      await hold;
      const reply = replies.shift() ?? 'ok';
      if (reply !== 'ok') {
        throw reply;
      }
      return undefined as T;
    },
  };
  const sync = createSignInSync({
    client,
    auth: {
      current: () => account,
      idToken: async () => (tokens.length > 0 ? tokens.shift()! : `token-for-${account?.id}`),
      subscribe: listener => {
        authListeners.add(listener);
        return () => authListeners.delete(listener);
      },
    },
    store: {
      getSignInRecord: () => record,
      setSignInRecord: next => {
        record = next;
      },
      clearSignInRecord: () => {
        record = undefined;
      },
    },
    deviceId: () => 'install-1',
    device: () => DEVICE,
    wait: async ms => {
      waits.push(ms);
    },
  });
  return {
    sync,
    calls,
    waits,
    record: () => record,
    /** Makes the next requests wait until the returned function is called. */
    holdServer(): () => void {
      let release!: () => void;
      hold = new Promise(resolve => {
        release = () => {
          hold = null;
          resolve();
        };
      });
      return release;
    },
    changeAccount(next: GoogleAccount | null) {
      account = next;
      authListeners.forEach(l => l(next));
    },
  };
}
const settle = async () => {
  for (let i = 0; i < 20; i++) {
    await Promise.resolve();
  }
};
const saved = (state: SignInRecord['state'], over: Partial<SignInRecord> = {}): SignInRecord => ({
  googleId: PARENT.id,
  role: state === 'declined' ? null : 'parent',
  noticeVersion: SIGN_IN_NOTICE_VERSION,
  state,
  ...over,
});
const serverError = (status: number, code = 'x') => new ApiError(status, code, code);

describe('asking', () => {
  it('has nothing to ask when nobody is signed in, and asks a signed-in adult once', () => {
    expect(setup({ account: null }).sync.status()).toBe('signed-out');
    expect(setup().sync.status()).toBe('ask');
    expect(setup({ saved: saved('declined') }).sync.status()).toBe('declined');
    expect(setup({ saved: saved('sent') }).sync.status()).toBe('sent');
  });

  it('asks again when the notice text changed or the answer was about another account', () => {
    expect(setup({ saved: saved('sent', { noticeVersion: 'older' }) }).sync.status()).toBe('ask');
    expect(setup({ saved: saved('sent', { googleId: OTHER.id }) }).sync.status()).toBe('ask');
  });

  it('sends nothing before an answer, or after "not now"', async () => {
    const s = setup();
    await s.sync.flush();
    s.sync.decline();
    await s.sync.flush();
    expect(s.sync.status()).toBe('declined');
    expect(s.calls).toEqual([]);
  });
});

describe('sending', () => {
  it('sends the role, device and notice version, then remembers that it is saved', async () => {
    const s = setup();
    s.sync.agree('teacher');
    expect(s.sync.status()).toBe('pending');
    await s.sync.flush();
    expect(s.calls).toEqual([
      {
        path: '/v1/sign-ins',
        body: { idToken: 'token-for-g-1', deviceId: 'install-1', device: DEVICE, role: 'teacher', noticeVersion: SIGN_IN_NOTICE_VERSION },
      },
    ]);
    expect(s.sync.status()).toBe('sent');
    await s.sync.flush();
    expect(s.calls).toHaveLength(1);
  });

  it('tries three times, further apart, then leaves it for the next start of the app', async () => {
    const s = setup({ saved: saved('pending'), replies: [new NetworkError(), serverError(503), serverError(429)] });
    await s.sync.flush();
    expect(s.calls).toHaveLength(3);
    expect(s.waits).toHaveLength(2);
    expect(s.waits[1]!).toBeGreaterThan(s.waits[0]!);
    expect(s.sync.status()).toBe('pending');
    await s.sync.flush();
    expect(s.sync.status()).toBe('sent');
  });

  it('counts a missing Google token as a failed try, without calling the server', async () => {
    const s = setup({ saved: saved('pending'), tokens: [null, 'late-token'] });
    await s.sync.flush();
    expect(s.calls.map(c => (c.body as { idToken: string }).idToken)).toEqual(['late-token']);
    expect(s.sync.status()).toBe('sent');
  });

  it('does not repeat a request the server refused, but keeps it for a later start', async () => {
    const s = setup({ saved: saved('pending'), replies: [serverError(400, 'validation_error')] });
    await s.sync.flush();
    expect(s.calls).toHaveLength(1);
    expect(s.sync.status()).toBe('pending');
  });

  it('retries when a proxy answers with something that is not our server', async () => {
    const s = setup({ saved: saved('pending'), replies: [serverError(200, 'bad_response')] });
    await s.sync.flush();
    expect(s.calls).toHaveLength(2);
    expect(s.sync.status()).toBe('sent');
  });

  it('makes one request when two parts of the app ask at the same time', async () => {
    const s = setup({ saved: saved('pending') });
    await Promise.all([s.sync.flush(), s.sync.flush()]);
    expect(s.calls).toHaveLength(1);
  });

  it('waits long enough for a server that takes 20 seconds to wake', async () => {
    jest.useFakeTimers();
    try {
      const slowServer = ((_url: string, init: RequestInit) =>
        new Promise((resolve, reject) => {
          init.signal!.addEventListener('abort', () => reject(new Error('aborted')));
          setTimeout(() => resolve({ ok: true, status: 200, text: async () => '{"recorded":true}' }), 20_000);
        })) as unknown as ApiClientDeps['fetch'];
      const client = createApiClient({ baseUrl: 'https://api.example.org', fetch: slowServer, timeoutMs: SIGN_IN_TIMEOUT_MS });
      const reply = client.request('POST', '/v1/sign-ins', { body: {} });
      await jest.advanceTimersByTimeAsync(20_000);
      await expect(reply).resolves.toEqual({ recorded: true });
    } finally {
      jest.useRealTimers();
    }
  });

  it('tells the screen when the state changes', async () => {
    const s = setup();
    const seen: string[] = [];
    const stop = s.sync.subscribe(() => seen.push(s.sync.status()));
    s.sync.agree('parent');
    await s.sync.flush();
    stop();
    s.sync.decline();
    expect(seen).toEqual(['pending', 'sent']);
  });

  it('never writes the token or the email to the saved record or the log', async () => {
    const s = setup({ replies: [serverError(400, 'validation_error')] });
    s.sync.agree('parent');
    await s.sync.flush();
    const kept = JSON.stringify([s.record(), getLogSnapshot()]);
    expect(kept).not.toMatch(/token-for|parent@example/);
  });
});

describe('when the Google account changes', () => {
  it('forgets the answer on sign-out, so no Google id stays on the phone', () => {
    const s = setup({ saved: saved('sent') });
    s.changeAccount(null);
    expect(s.record()).toBeUndefined();
    expect(s.sync.status()).toBe('signed-out');
  });

  it('forgets an old answer at start-up when that account is no longer signed in', () => {
    expect(setup({ account: null, saved: saved('sent') }).record()).toBeUndefined();
    expect(setup({ account: OTHER, saved: saved('sent') }).record()).toBeUndefined();
    expect(setup({ saved: saved('sent') }).record()).toEqual(saved('sent'));
  });

  it('asks the next account for itself, and ignores a late reply about the last one', async () => {
    const s = setup({ saved: saved('pending') });
    const release = s.holdServer();
    const sending = s.sync.flush();
    await settle();
    s.changeAccount(OTHER);
    release();
    await sending;
    expect(s.sync.status()).toBe('ask');
    expect(s.record()).toBeUndefined();
  });

  it('does not send the new account under the old agreement', async () => {
    const s = setup({ saved: saved('pending'), replies: [new NetworkError()] });
    const release = s.holdServer();
    const sending = s.sync.flush();
    await settle();
    s.changeAccount(OTHER);
    release();
    await sending;
    expect(s.calls).toHaveLength(1);
  });

  it('keeps the answer when the same account only changed its email', () => {
    const s = setup({ saved: saved('sent') });
    s.changeAccount({ ...PARENT, email: 'renamed@example.com' });
    expect(s.sync.status()).toBe('sent');
  });
});

describe('deleting the online record', () => {
  it('erases it and does not save it again', async () => {
    const s = setup({ saved: saved('sent') });
    await expect(s.sync.deleteOnline()).resolves.toBe(true);
    expect(s.calls).toEqual([{ path: '/v1/sign-ins/delete', body: { idToken: 'token-for-g-1' } }]);
    await s.sync.flush();
    expect(s.sync.status()).toBe('declined');
    expect(s.calls).toHaveLength(1);
  });

  it('says it failed, and still shows the record as saved, when the server cannot be reached', async () => {
    const offline = setup({ saved: saved('sent'), replies: [new NetworkError()] });
    await expect(offline.sync.deleteOnline()).resolves.toBe(false);
    expect(offline.sync.status()).toBe('sent');
    const noToken = setup({ saved: saved('sent'), tokens: [null] });
    await expect(noToken.sync.deleteOnline()).resolves.toBe(false);
    expect(noToken.calls).toEqual([]);
    expect(noToken.sync.status()).toBe('sent');
  });

  it('waits for a save already on its way, so the save cannot land after the deletion', async () => {
    const s = setup({ saved: saved('pending') });
    const release = s.holdServer();
    const sending = s.sync.flush();
    await settle();
    const deleting = s.sync.deleteOnline();
    await settle();
    expect(s.calls.map(c => c.path)).toEqual(['/v1/sign-ins']);
    release();
    await sending;
    await expect(deleting).resolves.toBe(true);
    expect(s.calls.map(c => c.path)).toEqual(['/v1/sign-ins', '/v1/sign-ins/delete']);
    expect(s.sync.status()).toBe('declined');
  });

  it('never deletes the record of an account that was switched to in the meantime', async () => {
    const s = setup({ saved: saved('pending') });
    const release = s.holdServer();
    const sending = s.sync.flush();
    await settle();
    const deleting = s.sync.deleteOnline();
    s.changeAccount(OTHER);
    release();
    await sending;
    await expect(deleting).resolves.toBe(false);
    expect(s.calls.map(c => c.path)).toEqual(['/v1/sign-ins']);
  });

  it('stops trying to save once deletion was asked for, even if the deletion fails', async () => {
    const s = setup({ saved: saved('pending'), replies: [new NetworkError()] });
    await expect(s.sync.deleteOnline()).resolves.toBe(false);
    await s.sync.flush();
    expect(s.sync.status()).toBe('declined');
    expect(s.calls.map(c => c.path)).toEqual(['/v1/sign-ins/delete']);
  });
});

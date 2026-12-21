import { createMMKV } from 'react-native-mmkv';
import { createSettings } from '@/data/kv/settings';
import { createGoogleAuth, type GoogleProvider } from '@/features/auth/googleAuth';

const ACCOUNT = { id: 'g-1', email: 'meera@example.com' };

function setup(overrides: Partial<GoogleProvider> = {}, id = `auth-${Math.random()}`) {
  const store = createSettings(createMMKV({ id }));
  const provider: GoogleProvider = {
    signIn: async () => ACCOUNT,
    signInSilently: async () => ACCOUNT,
    signOut: async () => {},
    ...overrides,
  };
  return { store, provider, auth: createGoogleAuth(provider, store) };
}

describe('google sign-in', () => {
  it('stays signed in across restarts, even offline', async () => {
    const { store, provider, auth } = setup();
    expect(await auth.signIn()).toBe('signed-in');
    const relaunched = createGoogleAuth({ ...provider, signInSilently: async () => { throw new Error('offline'); } }, store);
    expect(relaunched.current()).toEqual(ACCOUNT);
    await relaunched.restore();
    expect(relaunched.current()).toEqual(ACCOUNT);
  });

  it('does not sign in when the learner dismisses the picker or Google fails', async () => {
    expect(await setup({ signIn: async () => null }).auth.signIn()).toBe('cancelled');
    const failing = setup({ signIn: async () => { throw Object.assign(new Error('DEVELOPER_ERROR'), { code: '10' }); } });
    expect(await failing.auth.signIn()).toBe('failed');
    expect(failing.auth.lastFailureCode()).toBe('10');
    expect(failing.auth.current()).toBeNull();
  });

  it('signs out when Google says the grant is gone', async () => {
    const { store, provider, auth } = setup();
    await auth.signIn();
    const relaunched = createGoogleAuth({ ...provider, signInSilently: async () => null }, store);
    await relaunched.restore();
    expect(relaunched.current()).toBeNull();
    expect(store.getGoogleAccount()).toBeUndefined();
  });

  it('signs out locally even if Google cannot be reached', async () => {
    const { store, auth } = setup({ signOut: async () => { throw new Error('offline'); } });
    await auth.signIn();
    await auth.signOut();
    expect(auth.current()).toBeNull();
    expect(store.getGoogleAccount()).toBeUndefined();
  });

  it('notifies subscribers', async () => {
    const { auth } = setup();
    const seen: unknown[] = [];
    auth.subscribe(a => seen.push(a));
    await auth.signIn();
    await auth.signOut();
    expect(seen).toEqual([ACCOUNT, null]);
  });

  it('switchAccount signs out first so Google opens the picker for a different account', async () => {
    const order: string[] = [];
    const OTHER = { id: 'g-2', email: 'other@example.com' };
    const { auth } = setup({
      signOut: async () => {
        order.push('signOut');
      },
      signIn: async () => {
        order.push('signIn');
        return OTHER;
      },
    });
    await auth.signIn();
    order.length = 0;
    expect(await auth.switchAccount()).toBe('signed-in');
    expect(order).toEqual(['signOut', 'signIn']);
    expect(auth.current()).toEqual(OTHER);
  });
});

describe('the ID token for the account server', () => {
  it('comes from the provider while signed in, and is never stored', async () => {
    const { store, auth } = setup({ idToken: async () => 'fresh-id-token' });
    expect(await auth.idToken()).toBeNull(); // nobody signed in yet
    await auth.signIn();
    expect(await auth.idToken()).toBe('fresh-id-token');
    expect(JSON.stringify(store.getGoogleAccount())).not.toContain('fresh-id-token');
  });

  it('is null when the provider cannot give one (offline, no support), never an error', async () => {
    const offline = setup({ idToken: async () => { throw new Error('offline'); } });
    await offline.auth.signIn();
    expect(await offline.auth.idToken()).toBeNull();
    const unsupported = setup();
    await unsupported.auth.signIn();
    expect(await unsupported.auth.idToken()).toBeNull();
  });
});


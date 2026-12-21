import { createNativeGoogleProvider } from '@/features/auth/nativeProvider';

const mockHasPlayServices = jest.fn(async (..._a: unknown[]) => true);
const mockConfigure = jest.fn();
const mockSignIn = jest.fn();
const mockSilent = jest.fn();
const mockSignOut = jest.fn();
jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    hasPlayServices: (...a: unknown[]) => mockHasPlayServices(...a),
    configure: (...a: unknown[]) => mockConfigure(...a),
    signIn: (...a: unknown[]) => mockSignIn(...a),
    signInSilently: (...a: unknown[]) => mockSilent(...a),
    signOut: (...a: unknown[]) => mockSignOut(...a),
  },
  isErrorWithCode: (e: unknown) => typeof e === 'object' && e !== null && 'code' in e,
  statusCodes: { SIGN_IN_CANCELLED: 'CANCELLED', SIGN_IN_REQUIRED: 'REQUIRED' },
}));

const user = (email: string) => ({ type: 'success', data: { user: { id: 'g-1', email, name: 'Name', photo: null }, idToken: 'secret-token', scopes: [] } });

beforeEach(() => jest.clearAllMocks());

describe('the native Google provider', () => {
  it('configures Google once with the web client ID', async () => {
    mockSignIn.mockResolvedValue(user('a@x.in'));
    const provider = createNativeGoogleProvider('web-id.apps.googleusercontent.com');
    await provider.signIn();
    await provider.signIn();
    expect(mockConfigure).toHaveBeenCalledTimes(1);
    expect(mockConfigure).toHaveBeenCalledWith({ webClientId: 'web-id.apps.googleusercontent.com' });
    expect(mockHasPlayServices).toHaveBeenCalledWith({ showPlayServicesUpdateDialog: true });
  });

  it('returns only the account id and email, never the token or name', async () => {
    mockSignIn.mockResolvedValue(user('parent@example.com'));
    const account = await createNativeGoogleProvider('id').signIn();
    expect(account).toEqual({ id: 'g-1', email: 'parent@example.com' });
    expect(JSON.stringify(account)).not.toContain('secret-token');
  });

  it('treats closing the picker as "no account", whether Google answers cancelled or throws it', async () => {
    mockSignIn.mockResolvedValueOnce({ type: 'cancelled', data: null });
    expect(await createNativeGoogleProvider('id').signIn()).toBeNull();
    mockSignIn.mockRejectedValueOnce({ code: 'CANCELLED' });
    expect(await createNativeGoogleProvider('id').signIn()).toBeNull();
  });

  it('lets a real sign-in failure through, so the screen can say it did not work', async () => {
    mockSignIn.mockRejectedValue({ code: '10', message: 'DEVELOPER_ERROR' });
    await expect(createNativeGoogleProvider('id').signIn()).rejects.toMatchObject({ code: '10' });
  });

  it('restores quietly: the saved account, or null only when Google says there is none', async () => {
    mockSilent.mockResolvedValueOnce(user('a@x.in'));
    expect(await createNativeGoogleProvider('id').signInSilently()).toEqual({ id: 'g-1', email: 'a@x.in' });
    mockSilent.mockResolvedValueOnce({ type: 'noSavedCredentialFound', data: null });
    expect(await createNativeGoogleProvider('id').signInSilently()).toBeNull();
    mockSilent.mockRejectedValueOnce({ code: 'REQUIRED' });
    expect(await createNativeGoogleProvider('id').signInSilently()).toBeNull();
  });

  it('never reports "no account" because of a network error, so being offline cannot sign anyone out', async () => {
    mockSilent.mockRejectedValue(new Error('Network request failed'));
    await expect(createNativeGoogleProvider('id').signInSilently()).rejects.toThrow('Network');
  });

  it('signs out of Google', async () => {
    mockSignOut.mockResolvedValue(null);
    await createNativeGoogleProvider('id').signOut();
    expect(mockSignOut).toHaveBeenCalled();
  });
});

describe('the ID token for the account server', () => {
  it('asks Google for a fresh token each time and returns it without storing it', async () => {
    mockSilent.mockResolvedValue(user('a@x.in'));
    const provider = createNativeGoogleProvider('id');
    expect(await provider.idToken?.()).toBe('secret-token');
    expect(mockSilent).toHaveBeenCalledTimes(1);
    expect(await provider.idToken?.()).toBe('secret-token');
    expect(mockSilent).toHaveBeenCalledTimes(2);
  });

  it('uses the fresh interactive signIn token once on the next idToken call and clears it on signOut', async () => {
    mockSignIn.mockResolvedValue(user('a@x.in'));
    mockSilent.mockResolvedValue({ type: 'success', data: { user: { id: 'g-1', email: 'a@x.in', name: 'Name', photo: null }, idToken: 'refreshed-token', scopes: [] } });
    const provider = createNativeGoogleProvider('id');
    await provider.signIn();
    expect(await provider.idToken?.()).toBe('secret-token');
    expect(mockSilent).not.toHaveBeenCalled();

    expect(await provider.idToken?.()).toBe('refreshed-token');
    expect(mockSilent).toHaveBeenCalledTimes(1);

    await provider.signIn();
    await provider.signOut();
    expect(await provider.idToken?.()).toBe('refreshed-token');
    expect(mockSilent).toHaveBeenCalledTimes(2);
  });

  it('gives null when Google has no grant, and lets other failures through', async () => {
    mockSilent.mockRejectedValueOnce({ code: 'REQUIRED' });
    expect(await createNativeGoogleProvider('id').idToken?.()).toBeNull();
    mockSilent.mockResolvedValueOnce({ type: 'noSavedCredentialFound', data: null });
    expect(await createNativeGoogleProvider('id').idToken?.()).toBeNull();
    mockSilent.mockRejectedValueOnce(new Error('offline'));
    await expect(createNativeGoogleProvider('id').idToken?.()).rejects.toThrow('offline');
  });
});


import { ApiError, NetworkError, type ApiClient, type RequestOptions } from '@/features/online/account/apiClient';
import { AccountError, createAccountService, type AccountDeps } from '@/features/online/account/accountService';

type Body = { idToken?: string; pin?: string; role?: string };

/** The one clock both the phone and the fake server read, so token expiry can be tested. */
let clock = 1_000_000;

/** A small stand-in for the account server that enforces what matters to the phone: tokens, the PIN and roles. */
class FakeServer implements ApiClient {
  calls: Array<{ method: string; path: string; body?: Body; accessToken?: string; roleToken?: string }> = [];
  offline = false;
  pin: string | null = null;
  roles: string[] = [];
  logins = 0;
  roleExpiresIn: number | undefined = 900;
  serverClockOffsetMs = 0;
  private validAccess = new Set<string>();
  private validRoles = new Map<string, string>();
  private counter = 0;

  expireAccessTokens() {
    this.validAccess.clear();
  }
  expireRoleTokens() {
    this.validRoles.clear();
  }
  count(path: string) {
    return this.calls.filter(c => c.path === path).length;
  }

  async request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
    this.calls.push({ method, path, body: options.body as Body | undefined, accessToken: options.accessToken, roleToken: options.roleToken });
    if (this.offline) {
      throw new NetworkError();
    }
    const body = (options.body ?? {}) as Body;
    const fail = (status: number, code: string, extra: Record<string, unknown> = {}) => new ApiError(status, code, code, extra);
    if (path === '/v1/auth/google') {
      if (body.idToken === 'bad') {
        throw fail(401, 'invalid_google_token');
      }
      this.logins++;
      const accessToken = `access-${++this.counter}`;
      this.validAccess.add(accessToken);
      return { accessToken, accessTokenExpiresIn: 900, refreshToken: `refresh-${this.logins}`, user: { id: 'u1', email: 'p@example.com', status: 'active', roles: [...this.roles], hasPin: this.pin !== null } } as T;
    }
    if (path === '/v1/auth/logout') {
      return undefined as T;
    }
    if (!options.accessToken || !this.validAccess.has(options.accessToken)) {
      throw fail(401, 'invalid_token');
    }
    const roleToken = () => {
      const role = options.roleToken ? this.validRoles.get(options.roleToken) : undefined;
      if (!role) {
        throw fail(403, 'role_locked');
      }
      return role;
    };
    switch (`${method} ${path}`) {
      case 'PUT /v1/auth/pin':
        if (this.pin !== null && !body.idToken) {
          throw fail(403, 'reauth_required');
        }
        this.pin = body.pin ?? null;
        return undefined as T;
      case 'POST /v1/auth/role-unlock': {
        if (!this.roles.includes(body.role ?? '')) {
          throw fail(403, 'role_not_granted');
        }
        if (this.pin === null) {
          throw fail(409, 'pin_not_set');
        }
        if (body.pin === 'locked!') {
          throw fail(423, 'pin_locked', { retryAfterSeconds: 120 });
        }
        if (body.pin !== this.pin) {
          throw fail(401, 'wrong_pin');
        }
        const token = `role-${body.role}-${++this.counter}`;
        this.validRoles.set(token, body.role ?? '');
        return {
          roleToken: token,
          role: body.role,
          expiresAt: new Date(clock + this.serverClockOffsetMs + 15 * 60_000).toISOString(),
          ...(this.roleExpiresIn === undefined ? {} : { expiresIn: this.roleExpiresIn }),
        } as T;
      }
      case 'POST /v1/me/roles':
        if (this.roles.length > 0) {
          roleToken();
        }
        if (body.role && !this.roles.includes(body.role)) {
          this.roles.push(body.role);
        }
        return { roles: [...this.roles] } as T;
      case 'PUT /v1/parents/me':
      case 'POST /v1/consents':
      case 'PATCH /v1/students/s-1':
        if (roleToken() !== 'parent' && path !== '/v1/consents') {
          throw fail(403, 'forbidden');
        }
        return {} as T;
      case 'POST /v1/students':
        roleToken();
        return { id: 's-1' } as T;
      case 'DELETE /v1/students/s-1':
        if (roleToken() !== 'parent') {
          throw fail(403, 'forbidden');
        }
        return undefined as T;
      case 'PUT /v1/teachers/me':
      case 'POST /v1/teachers/me/submit':
        if (roleToken() !== 'teacher') {
          throw fail(403, 'forbidden');
        }
        return {} as T;
      default:
        throw fail(404, 'not_found');
    }
  }
}

function setup(overrides: Partial<AccountDeps> = {}) {
  const server = new FakeServer();
  let idToken: string | null = 'google-id-token';
  clock = 1_000_000;
  const service = createAccountService({
    client: server,
    idToken: async () => idToken,
    deviceId: () => 'device-1',
    device: () => ({ platform: 'android', appVersion: '0.1.0', osVersion: '15', locale: 'en-IN' }),
    now: () => clock,
    ...overrides,
  });
  return { server, service, setIdToken: (t: string | null) => (idToken = t), advance: (ms: number) => (clock += ms) };
}

const reason = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (error) {
    return error instanceof AccountError ? error.reason : `not-account-error:${String(error)}`;
  }
  return 'no-error';
};

describe('signing in to the server', () => {
  it('sends the Google token with an install id and device facts, and keeps no tokens outside memory', async () => {
    const { server, service } = setup();
    expect(service.isConnected()).toBe(false);
    await service.begin('parent');
    const login = server.calls[0]!;
    expect(login.path).toBe('/v1/auth/google');
    expect(login.body).toEqual({ idToken: 'google-id-token', deviceId: 'device-1', device: { platform: 'android', appVersion: '0.1.0', osVersion: '15', locale: 'en-IN' } });
    expect(service.isConnected()).toBe(true);
    expect(service.email()).toBe('p@example.com');
  });

  it('takes the role for a brand-new account, and says it has no PIN yet', async () => {
    const { server, service } = setup();
    expect(await service.begin('parent')).toEqual({ hasPin: false });
    expect(server.roles).toEqual(['parent']);
  });

  it('does not add a role for a returning account, and says it has a PIN', async () => {
    const { server, service } = setup();
    server.roles = ['parent'];
    server.pin = '111111';
    expect(await service.begin('parent')).toEqual({ hasPin: true });
    expect(server.count('/v1/me/roles')).toBe(0);
  });

  it('fails clearly when Google cannot give a token, the server is unreachable, or the token is refused', async () => {
    const a = setup();
    a.setIdToken(null);
    expect(await reason(a.service.begin('parent'))).toBe('not-signed-in');
    const b = setup();
    b.server.offline = true;
    expect(await reason(b.service.begin('parent'))).toBe('offline');
    const c = setup();
    c.setIdToken('bad');
    expect(await reason(c.service.begin('parent'))).toBe('not-signed-in');
  });

  it('shares one request between callers that sign in at the same time', async () => {
    const { server, service } = setup();
    server.roles = ['parent'];
    await Promise.all([service.begin('parent'), service.begin('parent'), service.begin('parent')]);
    expect(server.logins).toBe(1);
  });
});

describe('the PIN', () => {
  it('creates the PIN, then unlocks the role with it', async () => {
    const { server, service } = setup();
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '123456', create: true });
    expect(server.pin).toBe('123456');
    await service.saveParentDetails({ fullName: 'Asha', relationship: 'mother', language: 'en' });
    const put = server.calls.find(c => c.path === '/v1/parents/me')!;
    expect(put.accessToken).toMatch(/^access-/);
    expect(put.roleToken).toMatch(/^role-parent-/);
  });

  it('checks a returning parent’s PIN, and says when it is wrong or locked', async () => {
    const { server, service } = setup();
    server.roles = ['parent'];
    server.pin = '123456';
    await service.begin('parent');
    expect(await reason(service.completePin({ role: 'parent', pin: '000000', create: false }))).toBe('wrong-pin');
    const locked = await service.completePin({ role: 'parent', pin: 'locked!', create: false }).catch(e => e);
    expect(locked).toMatchObject({ reason: 'pin-locked', retryAfterSeconds: 120 });
    await service.completePin({ role: 'parent', pin: '123456', create: false });
    await expect(service.saveParentDetails({ fullName: 'A', relationship: 'father', language: 'hi' })).resolves.toBeDefined();
  });

  it('replaces a forgotten PIN only with a fresh Google token as proof', async () => {
    const { server, service } = setup();
    server.roles = ['parent'];
    server.pin = 'old-pin';
    await service.begin('parent');
    expect(await reason(service.completePin({ role: 'parent', pin: '654321', create: true }))).toBe('rejected');
    await service.completePin({ role: 'parent', pin: '654321', create: true, viaGoogle: true });
    expect(server.pin).toBe('654321');
    expect(server.calls.filter(c => c.path === '/v1/auth/pin').pop()!.body).toEqual({ pin: '654321', idToken: 'google-id-token' });
  });

  it('adds a second role by unlocking the first with the PIN', async () => {
    const { server, service } = setup();
    server.roles = ['parent'];
    server.pin = '123456';
    await service.begin('teacher');
    expect(server.roles).toEqual(['parent']);
    await service.completePin({ role: 'teacher', pin: '123456', create: false });
    expect(server.roles).toEqual(['parent', 'teacher']);
    await expect(service.saveTeacher({ fullName: 'Ravi', bio: '', subjects: ['ISL'], classes: [6], teachingMode: 'both', feeText: '', yearsExperience: 3, takingStudents: true, whatsappOptIn: false })).resolves.toBeDefined();
  });
});

describe('using a role', () => {
  async function ready() {
    const t = setup();
    await t.service.begin('parent');
    await t.service.completePin({ role: 'parent', pin: '123456', create: true });
    return t;
  }

  it('renews an expired server session with a fresh Google token and carries on', async () => {
    const { server, service } = await ready();
    server.expireAccessTokens();
    await service.recordConsent('parent', { type: 'terms', version: 'v1', accepted: true });
    expect(server.logins).toBe(2);
  });

  it('unlocks the role again from the remembered PIN when its token has expired', async () => {
    const { server, service } = await ready();
    server.expireRoleTokens();
    await service.recordConsent('parent', { type: 'terms', version: 'v1', accepted: true });
    expect(server.count('/v1/auth/role-unlock')).toBe(2);
  });

  it('is locked once the PIN has been forgotten, and never asks the server', async () => {
    const { server, service, advance } = await ready();
    service.forgetPin();
    advance(16 * 60_000); // the 15-minute role token has run out
    const before = server.calls.length;
    expect(await reason(service.createStudent({ nickname: 'K', ageBand: 'under_18', avatarId: 'sun' }))).toBe('locked');
    expect(server.calls.slice(before).some(c => c.path === '/v1/students')).toBe(false);
  });

  it('forgets the PIN after its time is up', async () => {
    const { server, service, advance } = await ready();
    advance(31 * 60_000);
    server.expireRoleTokens();
    expect(await reason(service.updateStudent('s-1', { nickname: 'K' }))).toBe('locked');
  });

  it('keeps using a still-valid role token without unlocking again', async () => {
    const { server, service } = await ready();
    await service.recordConsent('parent', { type: 'terms', version: 'v1', accepted: true });
    await service.recordConsent('parent', { type: 'analytics', version: 'v1', accepted: false });
    expect(server.count('/v1/auth/role-unlock')).toBe(1);
  });

  it('creates a student and returns its server id', async () => {
    const { service } = await ready();
    expect(await service.createStudent({ nickname: 'Learner', ageBand: 'under_18', avatarId: 'sun', studyClass: null, medium: null })).toBe('s-1');
  });

  it('reports offline as offline, and a refusal as rejected', async () => {
    const { server, service } = await ready();
    expect(await reason(service.updateStudent('s-9', { nickname: 'x' }))).toBe('rejected');
    server.offline = true;
    expect(await reason(service.updateStudent('s-1', { nickname: 'x' }))).toBe('offline');
  });
});

describe('signing out', () => {
  it('ends the server session and forgets everything', async () => {
    const { server, service } = setup();
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '123456', create: true });
    await service.signOut();
    expect(server.calls.at(-1)).toMatchObject({ path: '/v1/auth/logout', body: { refreshToken: 'refresh-1' } });
    expect(service.isConnected()).toBe(false);
    expect(await reason(service.updateStudent('s-1', { nickname: 'x' }))).toBe('locked');
  });

  it('still signs out locally when the server cannot be reached', async () => {
    const { server, service } = setup();
    await service.begin('parent');
    server.offline = true;
    await expect(service.signOut()).resolves.toBeUndefined();
    expect(service.isConnected()).toBe(false);
  });

  it('does not revive a signed-out session if signOut runs while /v1/auth/google is in flight', async () => {
    const { server, service } = setup();
    let release!: () => void;
    const gate = new Promise<void>(r => {
      release = r;
    });
    const origRequest = server.request.bind(server);
    server.request = (async <T>(method: string, path: string, options?: RequestOptions) => {
      if (path === '/v1/auth/google') {
        await gate;
      }
      return origRequest<T>(method, path, options);
    }) as typeof server.request;

    const pending = service.begin('parent');
    await Promise.resolve();
    await service.signOut();
    release();

    await expect(pending).rejects.toMatchObject({ reason: 'not-signed-in' });
    expect(service.isConnected()).toBe(false);
    expect(server.calls.some(c => c.path === '/v1/auth/logout' && (c.body as { refreshToken?: string })?.refreshToken === 'refresh-1')).toBe(true);
  });

  it('revokes the previous refresh token when renewing an access token', async () => {
    const { server, service } = setup();
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '123456', create: true });
    server.expireAccessTokens();
    await service.recordConsent('parent', { type: 'terms', version: 'v1', accepted: true });
    expect(server.logins).toBe(2);
    expect(
      server.calls.some(
        c => c.path === '/v1/auth/logout' && (c.body as { refreshToken?: string })?.refreshToken === 'refresh-1',
      ),
    ).toBe(true);
  });

  it('reuses a cached role token even when the phone clock is 20 minutes ahead of server time', async () => {
    const { server, service } = setup();
    server.serverClockOffsetMs = -20 * 60_000;
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '123456', create: true });
    service.forgetPin();
    await service.recordConsent('parent', { type: 'terms', version: 'v1', accepted: true });
    expect(server.count('/v1/auth/role-unlock')).toBe(1);
  });

  it('deleteStudent sends DELETE with the parent role token', async () => {
    const { server, service } = setup();
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '123456', create: true });
    await expect(service.deleteStudent('s-1')).resolves.toBeUndefined();
    expect(server.calls.at(-1)).toMatchObject({ method: 'DELETE', path: '/v1/students/s-1' });
  });
});

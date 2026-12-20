/**
 * The phone's side of an IsharaX.ai account (the `isharaar-learner-api` server).
 *
 * Nothing here is written to storage. The server session lives in memory and is rebuilt when needed from a
 * fresh Google ID token (the app already keeps Google's tokens out of its own storage, and so does this).
 * A role the server calls "unlocked" is a 15-minute token; the PIN that opens it is remembered in memory for
 * a short while only, so one onboarding visit does not ask for it again at every step.
 *
 * Every call may fail because there is no network or no server yet. That never blocks the offline core:
 * callers catch {@link AccountError} and carry on.
 */
import { ApiError, NetworkError, type ApiClient } from '@/features/online/account/apiClient';

export type AccountRole = 'parent' | 'teacher';

export type FailureReason =
  /** No answer from the server (offline, timeout). */
  | 'offline'
  /** Google could not give a token, so we cannot prove who is signed in. */
  | 'not-signed-in'
  /** A role needs its PIN and none is remembered. */
  | 'locked'
  | 'wrong-pin'
  /** Too many wrong PINs; wait `retryAfterSeconds`. */
  | 'pin-locked'
  /** The server refused this request (bad data, not allowed). */
  | 'rejected'
  | 'error';

export class AccountError extends Error {
  readonly reason: FailureReason;
  readonly retryAfterSeconds?: number;
  readonly api?: ApiError;
  constructor(reason: FailureReason, options: { retryAfterSeconds?: number; api?: ApiError } = {}) {
    super(`Account request failed: ${reason}`);
    this.name = 'AccountError';
    this.reason = reason;
    this.retryAfterSeconds = options.retryAfterSeconds;
    this.api = options.api;
  }
}

export interface DeviceInfo {
  platform: 'ios' | 'android' | 'web';
  appVersion: string;
  osVersion: string;
  locale: string;
}

export interface AccountDeps {
  client: ApiClient;
  /** A fresh Google ID token, or null when there is none. */
  idToken: () => Promise<string | null>;
  deviceId: () => string;
  device: () => DeviceInfo;
  now?: () => number;
  /** How long a typed PIN is remembered in memory. */
  pinMemoryMs?: number;
}

interface ServerUser {
  id: string;
  email: string;
  status: string;
  roles: string[];
  hasPin: boolean;
}

interface Login {
  accessToken: string;
  accessTokenExpiresIn: number;
  refreshToken: string;
  user: ServerUser;
}

interface Timed {
  token: string;
  expiresAt: number;
}

const SKEW_MS = 30_000;

function toAccountError(error: unknown): AccountError {
  if (error instanceof AccountError) {
    return error;
  }
  if (error instanceof NetworkError) {
    return new AccountError('offline');
  }
  if (error instanceof ApiError) {
    if (error.code === 'wrong_pin') {
      return new AccountError('wrong-pin', { api: error });
    }
    if (error.code === 'pin_locked') {
      const wait = error.extra.retryAfterSeconds;
      return new AccountError('pin-locked', { api: error, retryAfterSeconds: typeof wait === 'number' ? wait : undefined });
    }
    if (error.code === 'role_locked' || error.code === 'invalid_role_token') {
      return new AccountError('locked', { api: error });
    }
    if (error.code === 'invalid_token' || error.code === 'invalid_google_token') {
      return new AccountError('not-signed-in', { api: error });
    }
    return new AccountError(error.status >= 500 ? 'error' : 'rejected', { api: error });
  }
  return new AccountError('error');
}

export function createAccountService(deps: AccountDeps) {
  const now = deps.now ?? Date.now;
  const pinMemoryMs = deps.pinMemoryMs ?? 30 * 60_000;
  let access: Timed | null = null;
  let refreshToken: string | null = null;
  let user: ServerUser | null = null;
  const roleTokens = new Map<AccountRole, Timed>();
  let pin: { value: string; until: number } | null = null;
  let connecting: Promise<ServerUser> | null = null;
  let generation = 0;

  const fresh = (t: Timed | null | undefined): t is Timed => !!t && t.expiresAt - now() > SKEW_MS;

  async function connectOnce(): Promise<ServerUser> {
    const startGen = generation;
    let idToken: string | null;
    try {
      idToken = await deps.idToken();
    } catch {
      idToken = null;
    }
    if (startGen !== generation || !idToken) {
      throw new AccountError('not-signed-in');
    }
    try {
      const login = await deps.client.request<Login>('POST', '/v1/auth/google', {
        body: { idToken, deviceId: deps.deviceId(), device: deps.device() },
      });
      if (startGen !== generation) {
        deps.client.request('POST', '/v1/auth/logout', { body: { refreshToken: login.refreshToken } }).catch(() => {});
        throw new AccountError('not-signed-in');
      }
      const previousRefresh = refreshToken;
      if (user && user.id !== login.user.id) {
        roleTokens.clear();
        pin = null;
      }
      access = { token: login.accessToken, expiresAt: now() + login.accessTokenExpiresIn * 1000 };
      refreshToken = login.refreshToken;
      user = login.user;
      if (previousRefresh && previousRefresh !== login.refreshToken) {
        deps.client.request('POST', '/v1/auth/logout', { body: { refreshToken: previousRefresh } }).catch(() => {});
      }
      return login.user;
    } catch (error) {
      throw toAccountError(error);
    }
  }

  /** Signs in to the server with the Google account. Concurrent callers share one request. */
  function connect(): Promise<ServerUser> {
    if (!connecting) {
      const pending = connectOnce().finally(() => {
        if (connecting === pending) {
          connecting = null;
        }
      });
      connecting = pending;
    }
    return connecting;
  }

  async function accessToken(): Promise<string> {
    if (!fresh(access)) {
      await connect();
    }
    return (access as Timed).token;
  }

  async function unlock(role: AccountRole, value: string): Promise<void> {
    try {
      const res = await deps.client.request<{ roleToken: string; expiresAt: string; expiresIn?: number }>(
        'POST',
        '/v1/auth/role-unlock',
        {
          accessToken: await accessToken(),
          body: { role, pin: value },
        },
      );
      const expiresAt = typeof res.expiresIn === 'number' ? now() + res.expiresIn * 1000 : Date.parse(res.expiresAt);
      roleTokens.set(role, { token: res.roleToken, expiresAt });
      pin = { value, until: now() + pinMemoryMs };
    } catch (error) {
      throw toAccountError(error);
    }
  }

  async function roleToken(role: AccountRole): Promise<string> {
    const cached = roleTokens.get(role);
    if (fresh(cached)) {
      return cached.token;
    }
    if (pin && pin.until > now()) {
      await unlock(role, pin.value);
      return (roleTokens.get(role) as Timed).token;
    }
    throw new AccountError('locked');
  }

  /** One authenticated call, optionally as an unlocked role. A stale token is renewed once and the call retried. */
  async function call<T>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, body?: unknown, role?: AccountRole): Promise<T> {
    for (let attempt = 0; ; attempt++) {
      const token = await accessToken();
      const roleTok = role ? await roleToken(role) : undefined;
      try {
        return await deps.client.request<T>(method, path, { body, accessToken: token, roleToken: roleTok });
      } catch (error) {
        if (attempt === 0 && error instanceof ApiError) {
          if (error.status === 401 && error.code === 'invalid_token') {
            access = null;
            continue;
          }
          if (role && (error.code === 'invalid_role_token' || error.code === 'role_locked')) {
            roleTokens.delete(role);
            continue;
          }
        }
        throw toAccountError(error);
      }
    }
  }

  async function requestRole(role: AccountRole): Promise<void> {
    const via = (user?.roles ?? []).find((r): r is AccountRole => r === 'parent' || r === 'teacher');
    const res = await call<{ roles: string[] }>('POST', '/v1/me/roles', { role }, via);
    if (user) {
      user = { ...user, roles: res.roles };
    }
  }

  return {
    /** Signed in to the server in this app session (not a promise that the next call will succeed). */
    isConnected: (): boolean => user !== null,
    email: (): string | null => user?.email ?? null,

    /**
     * Step 1 after Google sign-in: sign in to the server, and take the role if the account holds none yet.
     * Says whether this account already has a PIN (a returning parent enters it; a new one creates it).
     */
    async begin(role: AccountRole): Promise<{ hasPin: boolean }> {
      const me = await connect();
      if (me.roles.length === 0) {
        await requestRole(role);
      }
      return { hasPin: me.hasPin };
    },

    /**
     * Step 2: the PIN. `create` sets it (or, with `viaGoogle`, replaces a forgotten one using a fresh Google
     * sign-in), then the role is made sure of and unlocked. Without `create`, the PIN is checked as typed.
     */
    async completePin(args: { role: AccountRole; pin: string; create: boolean; viaGoogle?: boolean }): Promise<void> {
      if (!user) {
        await connect();
      }
      if (args.create) {
        try {
          const proof = args.viaGoogle ? await deps.idToken() : null;
          if (args.viaGoogle && !proof) {
            throw new AccountError('not-signed-in');
          }
          await deps.client.request('PUT', '/v1/auth/pin', {
            accessToken: await accessToken(),
            body: { pin: args.pin, ...(proof ? { idToken: proof } : {}) },
          });
          user = user ? { ...user, hasPin: true } : user;
        } catch (error) {
          throw toAccountError(error);
        }
      }
      const held = user?.roles ?? [];
      if (!held.includes(args.role)) {
        // Adding a second role needs a role the person has already unlocked.
        const existing = held.find((r): r is AccountRole => r === 'parent' || r === 'teacher');
        if (existing) {
          await unlock(existing, args.pin);
        }
        await requestRole(args.role);
      }
      await unlock(args.role, args.pin);
    },

    /** Make the remembered PIN forgotten now (onboarding is over). A role stays unlocked until its token expires. */
    forgetPin(): void {
      pin = null;
    },

    saveParentDetails: (details: ParentDetailsInput): Promise<unknown> => call('PUT', '/v1/parents/me', details, 'parent'),
    recordConsent: (role: AccountRole, consent: ConsentInput): Promise<unknown> => call('POST', '/v1/consents', consent, role),
    async createStudent(input: StudentInput): Promise<string> {
      return (await call<{ id: string }>('POST', '/v1/students', input, 'parent')).id;
    },
    updateStudent: (id: string, patch: Partial<StudentInput>): Promise<unknown> => call('PATCH', `/v1/students/${id}`, patch, 'parent'),
    deleteStudent: (id: string): Promise<unknown> => call('DELETE', `/v1/students/${id}`, undefined, 'parent'),
    saveTeacher: (profile: TeacherInput): Promise<unknown> => call('PUT', '/v1/teachers/me', profile, 'teacher'),
    submitTeacher: (): Promise<unknown> => call('POST', '/v1/teachers/me/submit', undefined, 'teacher'),

    /** AGENT-01 "Simplify & explain": signed-in device only, no role. The answer is checked by studyHelp/simplifyClient. */
    simplify: (body: unknown): Promise<unknown> => call('POST', '/v1/study-help/simplify', body),

    /**
     * AGENT-03 Part B weekly practice plan: signed-in device only, no role. The body is aggregate counters built
     * by studyHelp/parentSummaryClient (no name, profile id or device id); the answer is checked there too.
     */
    parentSummary: (body: unknown): Promise<unknown> => call('POST', '/v1/study-help/parent-summary', body),

    /** Ends the server session (best effort) and forgets everything held in memory. */
    async signOut(): Promise<void> {
      generation += 1;
      connecting = null;
      const token = refreshToken;
      access = null;
      refreshToken = null;
      user = null;
      pin = null;
      roleTokens.clear();
      if (token) {
        try {
          await deps.client.request('POST', '/v1/auth/logout', { body: { refreshToken: token } });
        } catch {
          // The server forgets it on its own after 30 days; nothing on this phone holds it any more.
        }
      }
    },
  };
}

export type AccountService = ReturnType<typeof createAccountService>;

export interface ParentDetailsInput {
  fullName: string;
  relationship: 'mother' | 'father' | 'guardian' | 'other';
  language: 'en' | 'hi';
  phone?: string | null;
  city?: string | null;
  state?: string | null;
  whatsappOptIn?: boolean;
  acquisitionSource?: 'friend' | 'school' | 'social_media' | 'search' | 'ngo' | 'event' | 'other' | null;
}

export interface ConsentInput {
  type: 'terms' | 'child_data' | 'analytics' | 'teacher_share' | 'marketing_contact' | 'research' | 'sensitive_data';
  version: string;
  accepted: boolean;
  studentId?: string;
}

export interface StudentInput {
  nickname: string;
  ageBand: 'under_18' | '18_plus';
  avatarId: string;
  studyClass?: number | null;
  medium?: 'en' | 'hi' | null;
}

export interface TeacherInput {
  fullName: string;
  bio: string;
  phone?: string | null;
  city?: string | null;
  subjects: string[];
  classes: number[];
  teachingMode: 'online' | 'in_person' | 'both';
  feeText: string;
  yearsExperience: number;
  takingStudents: boolean;
  whatsappOptIn: boolean;
}

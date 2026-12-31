import { SchemaTooNewError } from '@/data/db/migrate';
import { KeyLostError } from '@/lib/secure';

jest.mock('expo-file-system', () => ({
  File: jest.fn(() => ({ delete: jest.fn() })),
  Paths: { document: 'file:///doc' },
}));
const mockOpenDatabases = jest.fn();
const mockFreshStartLearnerDb = jest.fn();
jest.mock('@/data/db/connection', () => ({
  openDatabases: (...args: unknown[]) => mockOpenDatabases(...args),
  freshStartLearnerDb: (...args: unknown[]) => mockFreshStartLearnerDb(...args),
}));

const mockResetRepos = jest.fn();
const mockRepos = jest.fn(() => ({ review: {} }));
jest.mock('@/data/repositories', () => ({
  repos: () => mockRepos(),
  resetRepos: () => mockResetRepos(),
}));

const mockInitCrashReporting = jest.fn();
const mockRecordBoot = jest.fn();
jest.mock('@/lib/crash', () => ({
  initCrashReporting: () => mockInitCrashReporting(),
  recordBoot: (...args: unknown[]) => mockRecordBoot(...args),
}));

const mockRunRetention = jest.fn(async () => null);
jest.mock('@/features/play/maintenance', () => ({
  runRetentionIfDue: () => mockRunRetention(),
}));

const mockRemindersSync = jest.fn(async () => {});
jest.mock('@/features/reminders', () => ({
  reminders: () => ({ sync: () => mockRemindersSync() }),
}));

const mockGoogleRestore = jest.fn(async () => {});
jest.mock('@/features/auth', () => ({
  GOOGLE_SIGN_IN_CONFIGURED: true,
  googleAuth: () => ({ restore: () => mockGoogleRestore() }),
}));

const mockSignInFlush = jest.fn(async () => {});
let mockSignInSyncOn = false;
jest.mock('@/features/online/account', () => ({
  ACCOUNT_API_CONFIGURED: false,
  get SIGN_IN_SYNC_CONFIGURED() {
    return mockSignInSyncOn;
  },
  signInSync: () => ({ flush: () => mockSignInFlush() }),
}));

jest.mock('@/data/kv/settings', () => ({
  settings: {
    getLanguage: () => 'en',
    getHighContrast: () => false,
    getReducedMotion: () => false,
    getVideoSpeed: () => 1,
    getTierOverride: () => undefined,
    getStarterInstalledFor: () => '0.1.0',
    setStarterInstalledFor: jest.fn(),
    clearCurrentProfile: jest.fn(),
  },
}));

import { boot, freshStartAndBoot } from '@/app/bootstrap';

beforeEach(() => {
  jest.clearAllMocks();
  mockOpenDatabases.mockResolvedValue({ migration: { from: 0, to: 1, applied: [] } });
  mockFreshStartLearnerDb.mockResolvedValue(undefined);
  mockRunRetention.mockResolvedValue(null);
  mockRemindersSync.mockResolvedValue(undefined);
  mockGoogleRestore.mockResolvedValue(undefined);
  mockSignInSyncOn = false;
});

describe('boot', () => {
  it('returns ready on success and resets repositories', async () => {
    await expect(boot()).resolves.toEqual({ kind: 'ready' });
    expect(mockInitCrashReporting).toHaveBeenCalledTimes(1);
    expect(mockOpenDatabases).toHaveBeenCalledTimes(1);
    expect(mockResetRepos).toHaveBeenCalledTimes(1);
  });

  it('maps KeyLostError, SchemaTooNewError and unexpected errors to their BootResult kinds', async () => {
    mockOpenDatabases.mockRejectedValueOnce(new KeyLostError());
    await expect(boot()).resolves.toEqual({ kind: 'keyLost' });

    mockOpenDatabases.mockRejectedValueOnce(new SchemaTooNewError(99, 10));
    await expect(boot()).resolves.toEqual({ kind: 'schemaTooNew' });

    mockOpenDatabases.mockRejectedValueOnce(new Error('disk i/o'));
    await expect(boot()).resolves.toEqual({ kind: 'fatal' });
  });

  it('still returns ready when background housekeeping rejects', async () => {
    mockRunRetention.mockRejectedValueOnce(new Error('retention failed'));
    mockRemindersSync.mockRejectedValueOnce(new Error('sync failed'));
    mockGoogleRestore.mockRejectedValueOnce(new Error('offline'));

    await expect(boot()).resolves.toEqual({ kind: 'ready' });
    await Promise.resolve();
  });
});

describe('a sign-in waiting to be saved online', () => {
  const settle = () => new Promise(resolve => setImmediate(resolve));

  it('is sent after Google has confirmed the saved login', async () => {
    mockSignInSyncOn = true;
    let confirmed!: () => void;
    mockGoogleRestore.mockReturnValueOnce(new Promise<void>(resolve => (confirmed = resolve)));
    await boot();
    await settle();
    expect(mockSignInFlush).not.toHaveBeenCalled();
    confirmed();
    await settle();
    expect(mockSignInFlush).toHaveBeenCalledTimes(1);
  });

  it('is left alone while the account server is off', async () => {
    await boot();
    await settle();
    expect(mockSignInFlush).not.toHaveBeenCalled();
  });
});

describe('freshStartAndBoot', () => {
  it('returns keyLost instead of rejecting when freshStartLearnerDb fails', async () => {
    mockFreshStartLearnerDb.mockRejectedValueOnce(new Error('keystore locked'));
    await expect(freshStartAndBoot()).resolves.toEqual({ kind: 'keyLost' });
    expect(mockOpenDatabases).not.toHaveBeenCalled();
  });

  it('calls boot after freshStartLearnerDb succeeds', async () => {
    await expect(freshStartAndBoot()).resolves.toEqual({ kind: 'ready' });
    expect(mockFreshStartLearnerDb).toHaveBeenCalledTimes(1);
    expect(mockOpenDatabases).toHaveBeenCalledTimes(1);
  });
});

describe('openDatabases idempotency', () => {
  it('opens learner.db only once across repeated calls', async () => {
    let openLearnerCalls = 0;
    await jest.isolateModulesAsync(async () => {
      jest.doMock('@op-engineering/op-sqlite', () => ({
        moveAssetsDatabase: jest.fn(async () => {}),
        open: jest.fn(({ name }: { name: string }) => {
          if (name === 'learner.db') {
            openLearnerCalls += 1;
          }
          return { execute: jest.fn(async () => ({ rows: [] })), close: jest.fn(), delete: jest.fn() };
        }),
      }));
      jest.doMock('@/data/db/migrate', () => ({
        migrate: jest.fn(async () => ({ from: 1, to: 1, applied: [] })),
      }));
      jest.doMock('@/data/kv/settings', () => ({
        settings: {
          getStarterInstalledFor: () => '0.1.0',
          setStarterInstalledFor: jest.fn(),
          clearCurrentProfile: jest.fn(),
        },
      }));
      jest.dontMock('@/data/db/connection');
      const conn = require('@/data/db/connection') as typeof import('@/data/db/connection');
      await conn.openDatabases('0.1.0');
      await conn.openDatabases('0.1.0');
    });
    expect(openLearnerCalls).toBe(1);
  });
});

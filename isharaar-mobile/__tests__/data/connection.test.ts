import { SchemaTooNewError } from '@/data/db/migrate';

const mockClose = jest.fn();
const mockExecute = jest.fn();
const mockOpen = jest.fn((_opts: { name: string }) => ({
  execute: (...args: unknown[]) => mockExecute(...args),
  transaction: jest.fn(async (fn: (tx: { execute: typeof mockExecute }) => Promise<void>) =>
    fn({ execute: mockExecute }),
  ),
  close: () => mockClose(),
}));
const mockMoveAssets = jest.fn();
const mockSetStarter = jest.fn();
const mockMigrate = jest.fn();

jest.mock('@op-engineering/op-sqlite', () => ({
  open: (opts: { name: string }) => mockOpen(opts),
  moveAssetsDatabase: (opts: unknown) => mockMoveAssets(opts),
}));
jest.mock('expo-file-system', () => ({
  File: jest.fn(() => ({ exists: false, delete: jest.fn(), copy: jest.fn() })),
}));
jest.mock('@/lib/secure', () => ({
  getLearnerDbKey: async () => "x'00'",
  resetLearnerDbKey: async () => {},
  KeyLostError: class KeyLostError extends Error {},
}));
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getStarterInstalledFor: () => undefined,
    setStarterInstalledFor: (v: string) => mockSetStarter(v),
  },
}));
jest.mock('@/data/db/migrate', () => {
  const actual = jest.requireActual('@/data/db/migrate');
  return {
    ...actual,
    migrate: (...args: unknown[]) => mockMigrate(...args),
  };
});
jest.mock('@/data/content/devSeed', () => ({
  seedDevContent: jest.fn(async () => {}),
}));

beforeEach(() => {
  jest.resetModules();
  mockClose.mockClear();
  mockExecute.mockReset();
  mockOpen.mockClear();
  mockMoveAssets.mockReset();
  mockSetStarter.mockReset();
  mockMigrate.mockReset();
});

describe('db connection lifecycle (M-data-2, M-data-14)', () => {
  it('closes learner.db when migration fails after opening', async () => {
    mockExecute.mockResolvedValue({ rows: [{ n: 1 }], rowsAffected: 0 });
    mockMigrate.mockRejectedValueOnce(new SchemaTooNewError(99, 10));

    const { openDatabases } = require('@/data/db/connection') as typeof import('@/data/db/connection');
    await expect(openDatabases('0.1.0')).rejects.toBeInstanceOf(SchemaTooNewError);
    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it('does not record starterInstalledFor when opening starter.db fails, falling back to dev seed', async () => {
    mockExecute.mockResolvedValue({ rows: [{ n: 1 }], rowsAffected: 0 });
    mockMigrate.mockResolvedValue({ from: 10, to: 10, applied: [] });
    mockMoveAssets.mockImplementation(async (opts: { filename: string }) => {
      if (opts.filename === 'starter.db') {
        throw new Error('disk full');
      }
      throw new Error('missing');
    });

    const { openDatabases } = require('@/data/db/connection') as typeof import('@/data/db/connection');
    await openDatabases('0.1.0');
    expect(mockSetStarter.mock.calls).toEqual([]);
    expect(mockOpen.mock.calls.some(call => call[0].name === 'content-dev.db')).toBe(true);
  });
});

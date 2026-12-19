/**
 * Pre-migration backup of learner.db (FE-1.6): copy before pending migrations, put the copy back
 * if any of them fails, never back up a brand-new database, and delete the copy on fresh start.
 */
const DIR = '/data/user/0/org.isharaar.app/databases';
const mockFiles = new Set<string>();
const mockCopies: Array<{ from: string; to: string }> = [];
const mockClose = jest.fn();
let mockFailCopy = false;

jest.mock('expo-file-system', () => ({
  File: jest.fn((uri: string) => {
    const path = uri.replace(/^file:\/\//, '');
    return {
      path,
      get exists() {
        return mockFiles.has(path);
      },
      delete: () => mockFiles.delete(path),
      copy: (dest: { path: string }) => {
        if (mockFailCopy) {
          throw new Error('disk full');
        }
        mockCopies.push({ from: path, to: dest.path });
        mockFiles.add(dest.path);
      },
    };
  }),
}));
jest.mock('@op-engineering/op-sqlite', () => ({
  moveAssetsDatabase: jest.fn(async () => {}),
  open: jest.fn(({ name }: { name: string }) => ({
    execute: jest.fn(async () => ({ rows: [{ n: 1 }] })),
    close: () => mockClose(name),
    delete: jest.fn(),
    getDbPath: () => `${DIR}/${name}`,
  })),
}));
jest.mock('@/lib/secure', () => ({
  getLearnerDbKey: async () => "x'00'",
  resetLearnerDbKey: async () => {},
  KeyLostError: class KeyLostError extends Error {},
}));
jest.mock('@/data/kv/settings', () => ({
  settings: { getStarterInstalledFor: () => 'k', setStarterInstalledFor: jest.fn(), clearCurrentProfile: jest.fn() },
}));
jest.mock('@/data/content/devSeed', () => ({ seedDevContent: jest.fn(async () => {}) }));

let mockFrom = 3;
let mockFailWith: Error | null = null;
jest.mock('@/data/db/migrate', () => ({
  ...jest.requireActual('@/data/db/migrate'),
  migrate: async (_db: unknown, _m: unknown, opts: { beforeApply?: (from: number) => Promise<void> } = {}) => {
    await opts.beforeApply?.(mockFrom);
    if (mockFailWith) {
      throw mockFailWith;
    }
    return { from: mockFrom, to: 10, applied: [] };
  },
}));

const LEARNER = `${DIR}/learner.db`;
const BACKUP = `${DIR}/learner.premigrate.db`;

function load() {
  return require('@/data/db/connection') as typeof import('@/data/db/connection');
}

beforeEach(() => {
  jest.resetModules();
  mockFiles.clear();
  mockFiles.add(LEARNER);
  mockCopies.length = 0;
  mockClose.mockClear();
  mockFrom = 3;
  mockFailWith = null;
  mockFailCopy = false;
});

describe('learner.db pre-migration backup', () => {
  it('copies learner.db before pending migrations run', async () => {
    await load().openDatabases('k');
    expect(mockCopies).toEqual([{ from: LEARNER, to: BACKUP }]);
  });

  it('does not back up a brand-new database', async () => {
    mockFrom = 0;
    await load().openDatabases('k');
    expect(mockCopies).toEqual([]);
  });

  it('puts the backup back and rethrows when a migration fails', async () => {
    mockFailWith = new Error('migration 7 broke');
    await expect(load().openDatabases('k')).rejects.toThrow('migration 7 broke');
    expect(mockClose).toHaveBeenCalledWith('learner.db');
    expect(mockCopies).toEqual([
      { from: LEARNER, to: BACKUP },
      { from: BACKUP, to: LEARNER },
    ]);
  });

  it('still migrates when the backup cannot be written', async () => {
    mockFailCopy = true;
    await expect(load().openDatabases('k')).resolves.toBeDefined();
  });

  it('fresh start deletes the backup with the database', async () => {
    mockFiles.add(BACKUP);
    await load().freshStartLearnerDb();
    expect(mockFiles.has(BACKUP)).toBe(false);
  });
});

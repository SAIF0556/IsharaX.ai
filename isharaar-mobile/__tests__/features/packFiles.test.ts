import { markPackInUse, removePackFiles } from '@/features/packs/packFiles';

const mockRemove = jest.fn(async (_p: string) => {});
const mockExists = jest.fn(async () => true);
const mockGet = jest.fn(async () => ({
  id: 'p1',
  kind: 'chapter' as const,
  subject: 'Maths',
  chapter: 1,
  version: 1,
  sizeBytes: 100,
  manifestSha256: 'abc',
  installedAt: 1,
  lastUsedAt: 1,
  protected: false,
}));
const mockRepoRemove = jest.fn(async (_id: string) => {});

jest.mock('@/data/packs/expoPackFs', () => ({
  expoPackFs: {
    exists: (_p: string) => mockExists(),
    remove: (p: string) => mockRemove(p),
  },
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    packs: {
      get: (_id: string) => mockGet(),
      remove: (id: string) => mockRepoRemove(id),
    },
  }),
}));

beforeEach(() => jest.clearAllMocks());

describe('packFiles markPackInUse', () => {
  it('blocks deletion while held in use and allows it after release', async () => {
    const release = markPackInUse('p1');
    expect(await removePackFiles('p1')).toBe(false);
    expect(mockRemove).not.toHaveBeenCalled();

    release();
    expect(await removePackFiles('p1')).toBe(true);
    expect(mockRemove).toHaveBeenCalledWith('packs/p1');
    expect(mockRepoRemove).toHaveBeenCalledWith('p1');
  });
});

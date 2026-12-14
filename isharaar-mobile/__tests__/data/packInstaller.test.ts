import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { deletePack, installPack, recoverInterruptedInstalls, type InstallDeps } from '@/data/packs/installer';
import { createPacksRepo } from '@/data/repositories/packsRepo';
import { buildPack, FakePhone, PINNED } from '../../test/packFixtures';
import { openTestDb } from '../../test/sqlite';

async function setup(overrides: Partial<InstallDeps> = {}) {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const repo = createPacksRepo(db);
  const phone = new FakePhone();
  let clock = 1000;
  const deps: InstallDeps = {
    fs: phone,
    source: phone,
    repo,
    pinnedKeys: PINNED,
    appVersion: '1.2.0',
    now: () => (clock += 1),
    network: () => 'wifi',
    wifiOnly: () => true,
    limitBytes: () => 500_000_000,
    inUse: () => new Set(),
    readChapterData: async dir => ({
      subject: 'science',
      chapter: Number(dir.split('-').pop()?.replace(/\D/g, '') || 1),
      words: ['w1', 'w2', 'w3'],
      story: { video: 'm/story.mp4', durationMs: 120_000, signerId: null },
    }),
    ...overrides,
  };
  return { db, repo, phone, deps };
}

describe('installPack (FE-3.1)', () => {
  it('downloads, verifies, installs atomically and registers the chapter', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    const result = await installPack('sci-6-ch1', deps);
    expect(result).toMatchObject({ kind: 'installed', version: 1, evicted: [] });
    expect(phone.disk.has('packs/sci-6-ch1/pack.db')).toBe(true);
    expect([...phone.disk.keys()].some(k => k.includes('.staging'))).toBe(false);
    expect(await repo.get('sci-6-ch1')).toMatchObject({ version: 1, subject: 'science' });
    expect(await repo.chapterWordIds('sci-6-ch1')).toEqual(['w1', 'w2', 'w3']);
    expect(await repo.story('sci-6-ch1')).toMatchObject({ durationMs: 120_000 });
  });

  it('rejects tampered bytes and installs nothing', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    phone.failNext = 'corrupt';
    await expect(installPack('sci-6-ch1', deps)).rejects.toMatchObject({ code: 'file-hash' });
    expect(await repo.get('sci-6-ch1')).toBeNull();
    expect(await phone.exists('packs/sci-6-ch1')).toBe(false);
  });

  it('resumes after an interruption without re-downloading verified files', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1, { clips: 4 }));
    // Interrupt on the 3rd file.
    let calls = 0;
    const original = phone.downloadFile.bind(phone);
    phone.downloadFile = async (...args) => {
      calls += 1;
      if (calls === 3) {
        throw new Error('airplane mode');
      }
      return original(...args);
    };
    await expect(installPack('sci-6-ch1', deps)).rejects.toThrow('airplane mode');
    expect(await repo.get('sci-6-ch1')).toBeNull();
    const before = phone.downloads.length;
    phone.downloadFile = original;
    await installPack('sci-6-ch1', deps);
    expect(phone.downloads.length - before).toBe(5 - 2); // only the files not yet verified
    expect(await repo.get('sci-6-ch1')).not.toBeNull();
  });

  it('re-downloads a half-written staged file instead of trusting it', async () => {
    const { phone, deps } = await setup();
    const pack = buildPack('sci-6-ch1', 1);
    phone.server.set('sci-6-ch1', pack);
    const clip = [...pack.files.keys()].find(k => k.endsWith('.mp4')) as string;
    phone.disk.set(`packs/.staging/sci-6-ch1/${clip}`, new Uint8Array(3));
    await installPack('sci-6-ch1', deps);
    expect(phone.downloads).toContain(clip);
    expect(phone.disk.get(`packs/sci-6-ch1/${clip}`)).toEqual(pack.files.get(clip));
  });

  it('upgrades in place and keeps the old version if the new one fails', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    await installPack('sci-6-ch1', deps);
    const v1db = phone.disk.get('packs/sci-6-ch1/pack.db');

    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 2));
    phone.failNext = 'corrupt';
    await expect(installPack('sci-6-ch1', deps)).rejects.toMatchObject({ code: 'file-hash' });
    expect(phone.disk.get('packs/sci-6-ch1/pack.db')).toEqual(v1db);
    expect((await repo.get('sci-6-ch1'))?.version).toBe(1);

    await installPack('sci-6-ch1', deps);
    expect((await repo.get('sci-6-ch1'))?.version).toBe(2);
    expect([...phone.disk.keys()].some(k => k.includes('.old-'))).toBe(false);
  });

  it('an update copies unchanged clips from disk and downloads only what changed', async () => {
    const { phone, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1, { clips: 3, stableClips: true }));
    await installPack('sci-6-ch1', deps);
    phone.downloads = [];
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 2, { clips: 3, stableClips: true }));
    await installPack('sci-6-ch1', deps);
    expect(phone.downloads).toEqual(['pack.db']);
  });

  it('restores the previous version when registering fails', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    await installPack('sci-6-ch1', deps);
    const v1db = phone.disk.get('packs/sci-6-ch1/pack.db');
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 2));
    await expect(
      installPack('sci-6-ch1', { ...deps, readChapterData: async () => { throw new Error('pack.db unreadable'); } }),
    ).rejects.toThrow('unreadable');
    expect(phone.disk.get('packs/sci-6-ch1/pack.db')).toEqual(v1db);
    expect((await repo.get('sci-6-ch1'))?.version).toBe(1);
  });

  it('refuses a rollback and a replayed old manifest', async () => {
    const { phone, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 3));
    await installPack('sci-6-ch1', deps);
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 2));
    await expect(installPack('sci-6-ch1', deps)).rejects.toMatchObject({ code: 'rollback' });
  });

  it('a signed revocation removes the installed pack', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    await installPack('sci-6-ch1', deps);
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 2, { revoked: true }));
    expect(await installPack('sci-6-ch1', deps)).toEqual({ kind: 'removed', packId: 'sci-6-ch1' });
    expect(await repo.get('sci-6-ch1')).toBeNull();
    expect(await phone.exists('packs/sci-6-ch1')).toBe(false);
  });

  it('does not download on mobile data, offline, or without 2x free space', async () => {
    const { phone, deps } = await setup();
    const pack = buildPack('sci-6-ch1', 1);
    phone.server.set('sci-6-ch1', pack);
    expect(await installPack('sci-6-ch1', { ...deps, network: () => 'mobile' })).toEqual({ kind: 'blocked', reason: 'wifi-only' });
    expect(await installPack('sci-6-ch1', { ...deps, network: () => 'none' })).toEqual({ kind: 'blocked', reason: 'offline' });
    phone.free = pack.manifest.total_bytes * 2 - 1;
    expect(await installPack('sci-6-ch1', deps)).toEqual({ kind: 'blocked', reason: 'low-storage' });
    expect(phone.downloads).toEqual([]);
    phone.free = pack.manifest.total_bytes * 2;
    expect((await installPack('sci-6-ch1', { ...deps, network: () => 'mobile', wifiOnly: () => false })).kind).toBe('installed');
  });

  it('evicts the least recently used unprotected pack to stay under the limit', async () => {
    const { phone, repo, deps } = await setup();
    const a = buildPack('sci-6-ch1', 1);
    const b = buildPack('sci-6-ch2', 1);
    const c = buildPack('sci-6-ch3', 1);
    [a, b, c].forEach(p => phone.server.set(p.manifest.pack_id, p));
    const limit = a.manifest.total_bytes * 2 + 10;
    const capped = { ...deps, limitBytes: () => limit };
    await installPack('sci-6-ch1', capped);
    await installPack('sci-6-ch2', capped);
    await repo.touch('sci-6-ch1', 99_999);
    const result = await installPack('sci-6-ch3', capped);
    expect(result).toMatchObject({ kind: 'installed', evicted: ['sci-6-ch2'] });
    expect((await repo.list()).map(p => p.id).sort()).toEqual(['sci-6-ch1', 'sci-6-ch3']);
    expect(await phone.exists('packs/sci-6-ch2')).toBe(false);
  });

  it('never evicts a protected pack or one on screen', async () => {
    const { phone, repo, deps } = await setup();
    [1, 2, 3].forEach(n => phone.server.set(`sci-6-ch${n}`, buildPack(`sci-6-ch${n}`, 1)));
    const limit = (phone.server.get('sci-6-ch1') as { manifest: { total_bytes: number } }).manifest.total_bytes + 10;
    const capped = { ...deps, limitBytes: () => limit };
    await installPack('sci-6-ch1', capped);
    await repo.setProtected('sci-6-ch1', true);
    await installPack('sci-6-ch2', { ...capped, inUse: () => new Set(['sci-6-ch1']) });
    const result = await installPack('sci-6-ch3', { ...capped, inUse: () => new Set(['sci-6-ch2']) });
    expect(result).toMatchObject({ kind: 'installed', evicted: [] });
    expect((await repo.list()).map(p => p.id).sort()).toEqual(['sci-6-ch1', 'sci-6-ch2', 'sci-6-ch3']);
  });

  it('refuses files the manifest does not list by never downloading them', async () => {
    const { phone, deps } = await setup();
    const pack = buildPack('sci-6-ch1', 1);
    pack.files.set('m/' + 'f'.repeat(64) + '.mp4', new Uint8Array(5));
    phone.server.set('sci-6-ch1', pack);
    await installPack('sci-6-ch1', deps);
    expect(phone.downloads.some(p => p.startsWith('m/ffff'))).toBe(false);
  });
});

describe('deletePack', () => {
  it('deletes an unprotected pack that is not on screen', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    await installPack('sci-6-ch1', deps);
    expect(await deletePack('sci-6-ch1', { ...deps, inUse: () => new Set(['sci-6-ch1']) })).toBe(false);
    await repo.setProtected('sci-6-ch1', true);
    expect(await deletePack('sci-6-ch1', deps)).toBe(false);
    await repo.setProtected('sci-6-ch1', false);
    expect(await deletePack('sci-6-ch1', deps)).toBe(true);
    expect(await repo.get('sci-6-ch1')).toBeNull();
  });

  it('updates kind, subject and chapter when upgrading an existing pack', async () => {
    const { repo } = await setup();
    await repo.register({
      id: 'sci-6-ch1',
      kind: 'chapter',
      subject: 'Science',
      chapter: 3,
      version: 1,
      sizeBytes: 100,
      manifestSha256: 'a'.repeat(64),
      now: 100,
      words: ['w1'],
      story: null,
    });
    await repo.register({
      id: 'sci-6-ch1',
      kind: 'chapter',
      subject: 'Maths',
      chapter: 4,
      version: 2,
      sizeBytes: 200,
      manifestSha256: 'b'.repeat(64),
      now: 200,
      words: ['w1', 'w2'],
      story: null,
    });
    expect(await repo.get('sci-6-ch1')).toMatchObject({ kind: 'chapter', subject: 'Maths', chapter: 4, version: 2 });
  });

  it('recovers a pack moved to .old-<id> if the process crashed before staging moved to live', async () => {
    const { phone, repo, deps } = await setup();
    phone.server.set('sci-6-ch1', buildPack('sci-6-ch1', 1));
    await installPack('sci-6-ch1', deps);
    await phone.rename('packs/sci-6-ch1', 'packs/.old-sci-6-ch1');
    expect(await phone.exists('packs/sci-6-ch1')).toBe(false);

    await recoverInterruptedInstalls(deps.fs, repo);
    expect(await phone.exists('packs/sci-6-ch1')).toBe(true);
    expect(await phone.exists('packs/.old-sci-6-ch1')).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';
import { createHarness } from './support/harness.ts';

const h = await createHarness();

describe('media: fallback video play tracking', () => {
  it('records and atomically aggregates unauthenticated fallback plays, then exposes ranked counts to admins', async () => {
    const idA = '1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP';
    const idB = '1P3ddYR7ThOchHI7Iqts-GDz-HVSmZJj_';

    const first = await h.call('POST', '/v1/media/fallback-plays', {
      body: {
        items: [
          { driveId: idA },
          { driveId: idB, count: 4 },
          { driveId: idA, count: 2 },
        ],
      },
    });
    expect(first.status).toBe(200);
    expect(first.body).toEqual({ recorded: 2, totalCount: 7 });

    const second = await h.call('POST', '/v1/media/fallback-plays', {
      body: { items: [{ driveId: idA, count: 5 }] },
    });
    expect(second.status).toBe(200);
    expect(second.body).toEqual({ recorded: 1, totalCount: 5 });

    // Only admins holding admin.stats can inspect the ranked export.
    expect((await h.call('GET', '/v1/admin/fallback-plays')).status).toBe(401);
    const parent = await h.signInAs('fp-parent', 'parent');
    expect((await h.call('GET', '/v1/admin/fallback-plays', { session: parent })).status).toBe(403);

    const admin = await h.signInAsAdmin('fp-admin');
    const ranked = await h.call('GET', '/v1/admin/fallback-plays', { session: admin });
    expect(ranked.status).toBe(200);
    expect(ranked.body.items.map((x: { driveId: string; playCount: number }) => [x.driveId, x.playCount])).toEqual([
      [idA, 8],
      [idB, 4],
    ]);

    const filtered = await h.call('GET', '/v1/admin/fallback-plays?minPlays=5&limit=1', { session: admin });
    expect(filtered.status).toBe(200);
    expect(filtered.body.items.map((x: { driveId: string; playCount: number }) => [x.driveId, x.playCount])).toEqual([
      [idA, 8],
    ]);
  });

  it('rejects invalid drive ids, empty batches and oversized counts', async () => {
    expect((await h.call('POST', '/v1/media/fallback-plays', { body: { items: [] } })).status).toBe(400);
    expect(
      (await h.call('POST', '/v1/media/fallback-plays', { body: { items: [{ driveId: 'bad&id' }] } })).status,
    ).toBe(400);
    expect(
      (
        await h.call('POST', '/v1/media/fallback-plays', {
          body: { items: [{ driveId: '1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP', count: 501 }] },
        })
      ).status,
    ).toBe(400);
  });
});

import { createFallbackPlayTracker, type FallbackPlayStore } from '@/features/library/fallbackPlays';
import type { ApiClient } from '@/features/online/account/apiClient';

function memoryStore(): FallbackPlayStore {
  const map = new Map<string, string>();
  return {
    getString: key => map.get(key),
    set: (key, value) => {
      map.set(key, value);
    },
  };
}

describe('fallbackPlays tracker', () => {
  it('accumulates counts locally when no backend URL is configured and ignores invalid ids', async () => {
    const tracker = createFallbackPlayTracker({ store: memoryStore(), baseUrl: '' });
    tracker.record('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP');
    tracker.record('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP');
    tracker.record('1P3ddYR7ThOchHI7Iqts-GDz-HVSmZJj_');
    tracker.record('bad&id');

    expect(tracker.getQueued()).toEqual({
      '1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP': 2,
      '1P3ddYR7ThOchHI7Iqts-GDz-HVSmZJj_': 1,
    });
    await expect(tracker.flush()).resolves.toEqual({ sent: 0 });
    expect(tracker.getQueued()['1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP']).toBe(2);
  });

  it('batches uploads to /v1/media/fallback-plays and preserves plays recorded mid-flight', async () => {
    const store = memoryStore();
    let tracker!: ReturnType<typeof createFallbackPlayTracker>;
    const sentBatches: unknown[] = [];

    const client: ApiClient = {
      async request<T>(_method: string, path: string, options?: { body?: unknown }): Promise<T> {
        expect(path).toBe('/v1/media/fallback-plays');
        sentBatches.push(options?.body);
        // Simulate a concurrent play arriving before the HTTP response returns.
        tracker.record('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP');
        return { recorded: 1, totalCount: 1 } as T;
      },
    };

    tracker = createFallbackPlayTracker({ store, client, now: () => 20_000 });
    tracker.record('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP');
    // Wait for the auto-triggered flush or call flush explicitly.
    await tracker.flush();

    expect(sentBatches).toEqual([{ items: [{ driveId: '1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP', count: 1 }] }]);
    expect(tracker.getQueued()).toEqual({ '1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP': 1 });
  });

  it('retains queued counts when the network upload fails', async () => {
    const store = memoryStore();
    const client: ApiClient = {
      async request() {
        throw new Error('offline');
      },
    };
    const tracker = createFallbackPlayTracker({ store, client, now: () => 0 });
    tracker.record('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP');

    await expect(tracker.flush()).resolves.toEqual({ sent: 0 });
    expect(tracker.getQueued()).toEqual({ '1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP': 1 });
  });

  it('sends nothing by default, even once the account server has an address', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, status: 200, text: async () => '{}' } as Response);
    try {
      await jest.isolateModulesAsync(async () => {
        const config = jest.requireActual('@/features/online/account/config');
        jest.doMock('@/features/online/account/config', () => ({
          ...config,
          ACCOUNT_API_BASE_URL: 'https://api.example.org',
          FALLBACK_PLAYS_BASE_URL: config.accountSwitches('https://api.example.org').fallbackPlaysBaseUrl,
        }));
        const { createFallbackPlayTracker: create } = require('@/features/library/fallbackPlays') as typeof import('@/features/library/fallbackPlays');
        const tracker = create({ store: memoryStore(), now: () => 20_000 });
        tracker.record('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP');
        await expect(tracker.flush()).resolves.toEqual({ sent: 0 });
      });
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      jest.dontMock('@/features/online/account/config');
      fetchSpy.mockRestore();
    }
  });
});

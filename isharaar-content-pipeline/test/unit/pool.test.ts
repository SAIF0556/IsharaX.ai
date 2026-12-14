import { describe, expect, it, vi } from 'vitest';
import { createPool, withTransaction, type Db, type DbClient } from '../../src/db/pool.ts';

describe('pg pool and transaction handling', () => {
  it('attaches an error listener so idle client errors do not crash the process', () => {
    const onError = vi.fn();
    const pool = createPool('postgres://user:pass@127.0.0.1:5432/nonexistent', 'test-app', onError);
    try {
      const boom = new Error('idle connection terminated');
      expect(() => pool.emit('error', boom, {})).not.toThrow();
      expect(onError).toHaveBeenCalledWith(boom, expect.anything());
    } finally {
      void pool.end();
    }
  });

  it('propagates the original error and passes rollback failure to release()', async () => {
    const originalError = new Error('insert failed');
    const rollbackError = new Error('connection dead');
    const release = vi.fn();
    const query = vi.fn((sql: string) => {
      if (sql === 'rollback') return Promise.reject(rollbackError);
      return Promise.resolve({ rows: [] });
    });
    const fakeDb = {
      connect: () => Promise.resolve({ query, release } as unknown as DbClient),
    } as unknown as Db;

    await expect(withTransaction(fakeDb, () => Promise.reject(originalError))).rejects.toBe(originalError);

    expect(release).toHaveBeenCalledTimes(1);
    expect(release).toHaveBeenCalledWith(rollbackError);
  });
});

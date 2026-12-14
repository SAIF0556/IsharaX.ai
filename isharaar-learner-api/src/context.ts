import type pg from 'pg';
import type { GoogleVerifier } from './auth/google.ts';

export interface Ctx {
  pool: pg.Pool;
  google: GoogleVerifier;
  jwtSecret: string;
}

export type Queryable = Pick<pg.Pool, 'query'>;

export async function tx<T>(ctx: Ctx, fn: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await ctx.pool.connect();
  let releaseArg: Error | undefined;
  try {
    await client.query('begin');
    const result = await fn(client);
    await client.query('commit');
    return result;
  } catch (error) {
    try {
      await client.query('rollback');
    } catch (rollbackError) {
      releaseArg = rollbackError instanceof Error ? rollbackError : new Error(String(rollbackError));
    }
    throw error;
  } finally {
    client.release(releaseArg);
  }
}

export async function audit(
  db: Queryable,
  entry: { actor: string | null; action: string; targetType?: string; targetId?: string; meta?: object; ip?: string },
): Promise<void> {
  await db.query(
    'insert into audit_log (actor_user_id, action, target_type, target_id, meta, ip) values ($1, $2, $3, $4, $5, $6)',
    [entry.actor, entry.action, entry.targetType ?? null, entry.targetId ?? null, JSON.stringify(entry.meta ?? {}), entry.ip ?? null],
  );
}

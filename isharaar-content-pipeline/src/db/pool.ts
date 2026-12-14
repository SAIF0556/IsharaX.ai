import pg from 'pg';

export type Db = pg.Pool;
export type DbClient = pg.PoolClient;

export function createPool(
  connectionString: string,
  applicationName = 'isharaar-content-pipeline',
  onPoolError: (error: Error) => void = (err) => {
    console.error(`[pg-pool] idle client error: ${err.message}`);
  },
): Db {
  const pool = new pg.Pool({ connectionString, application_name: applicationName, max: 5 });
  pool.on('error', onPoolError);
  return pool;
}

export async function withTransaction<T>(db: Db, fn: (client: DbClient) => Promise<T>): Promise<T> {
  const client = await db.connect();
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

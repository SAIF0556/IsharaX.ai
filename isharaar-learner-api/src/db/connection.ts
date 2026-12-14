import pg from 'pg';

type Env = Record<string, string | undefined>;

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

/**
 * Pool settings from the environment, shared by the server and the command-line tools.
 *
 * - `DATABASE_URL`: the connection string. Any `sslmode` in it is ignored; `DATABASE_SSL` decides.
 * - `DATABASE_SSL`: `disable`, `require` (encrypted, certificate not checked) or `verify` (encrypted and checked
 *   against `DATABASE_CA_CERT`). Default: `disable` for a local database, `require` for anything else.
 *   Supabase's certificate is signed by its own authority, so `verify` needs its CA certificate.
 * - `DATABASE_CA_CERT`: that authority's certificate in PEM form (a literal `\n` is accepted for newlines).
 * - `DATABASE_POOL_MAX`: connections to keep (default 5; free database plans allow only a few).
 */
export function poolConfigFromEnv(env: Env = process.env): pg.PoolConfig {
  const raw = env['DATABASE_URL'];
  if (!raw) {
    throw new Error('DATABASE_URL is required');
  }
  const url = new URL(raw);
  url.searchParams.delete('sslmode');
  const local = LOCAL_HOSTS.has(url.hostname);
  const mode = env['DATABASE_SSL'] ?? (local ? 'disable' : 'require');
  if (mode !== 'disable' && mode !== 'require' && mode !== 'verify') {
    throw new Error(`DATABASE_SSL must be disable, require or verify (got "${mode}")`);
  }
  const max = Number(env['DATABASE_POOL_MAX'] ?? 5);
  if (!Number.isInteger(max) || max < 1) {
    throw new Error('DATABASE_POOL_MAX must be a positive whole number');
  }

  let ssl: pg.PoolConfig['ssl'];
  if (mode === 'require') {
    ssl = { rejectUnauthorized: false };
  } else if (mode === 'verify') {
    const ca = env['DATABASE_CA_CERT']?.replaceAll('\\n', '\n');
    if (!ca) {
      throw new Error('DATABASE_SSL=verify needs DATABASE_CA_CERT');
    }
    ssl = { rejectUnauthorized: true, ca };
  }
  return { connectionString: url.toString(), max, ssl };
}

export function createPool(
  config: pg.PoolConfig = poolConfigFromEnv(),
  onError: (err: Error) => void = err => {
    console.error('[pg-pool] idle database client error', err);
  },
): pg.Pool {
  const pool = new pg.Pool(config);
  pool.on('error', onError);
  return pool;
}

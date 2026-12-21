import pg from 'pg';

type Env = Record<string, string | undefined>;

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

/**
 * Pool settings from the environment, shared by the server and the command-line tools.
 *
 * - `DATABASE_URL`: the connection string. Any `sslmode` in it is ignored; `DATABASE_SSL` decides.
 * - `DATABASE_PASSWORD`: optional raw password override; passes discrete connection fields to `pg` so
 *   special characters (`/`, `@`, `#`, etc.) work without URL-encoding (omit the password from `DATABASE_URL`).
 * - `DATABASE_SSL`: `disable`, `require` (encrypted, certificate not checked) or `verify` (encrypted and checked
 *   against `DATABASE_CA_CERT`). Default: `disable` for a local database, `require` for anything else.
 *   Supabase's certificate is signed by its own authority, so `verify` needs its CA certificate.
 * - `DATABASE_CA_CERT`: that authority's certificate in PEM form (a literal `\n` is accepted for newlines).
 * - `DATABASE_POOL_MAX`: connections to keep (default 5; free database plans allow only a few).
 */
function parseDatabaseUrl(raw: string): { url: URL; rawUser?: string; rawPassword?: string } {
  try {
    return { url: new URL(raw) };
  } catch (err) {
    const match = /^([a-zA-Z][a-zA-Z0-9+.-]*):\/\/(.*)$/.exec(raw);
    if (!match) {
      throw err;
    }
    const scheme = match[1];
    const rest = match[2];
    if (!scheme || !rest) {
      throw err;
    }
    for (let idx = rest.lastIndexOf('@'); idx !== -1; idx = rest.lastIndexOf('@', idx - 1)) {
      try {
        const url = new URL(`${scheme}://${rest.slice(idx + 1)}`);
        if (!url.username && !url.password && url.hostname) {
          const userinfo = rest.slice(0, idx);
          const colon = userinfo.indexOf(':');
          if (colon === -1) {
            return { url, rawUser: userinfo };
          }
          return { url, rawUser: userinfo.slice(0, colon), rawPassword: userinfo.slice(colon + 1) };
        }
      } catch {
        // Not the authority '@' boundary; keep scanning left.
      }
      if (idx === 0) break;
    }
    throw err;
  }
}

export function poolConfigFromEnv(env: Env = process.env): pg.PoolConfig {
  const raw = env['DATABASE_URL'];
  if (!raw) {
    throw new Error('DATABASE_URL is required');
  }
  const { url, rawUser, rawPassword } = parseDatabaseUrl(raw);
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
  const password = env['DATABASE_PASSWORD'] || rawPassword;
  if (password) {
    const user = rawUser ?? (url.username ? decodeURIComponent(url.username) : '');
    const database = url.pathname.replace(/^\//, '');
    const applicationName = url.searchParams.get('application_name');
    const options = url.searchParams.get('options');
    return {
      host: url.hostname.replace(/^\[(.*)\]$/, '$1'),
      ...(url.port ? { port: Number(url.port) } : {}),
      ...(user ? { user } : {}),
      password,
      ...(database ? { database: decodeURIComponent(database) } : {}),
      ...(applicationName ? { application_name: applicationName } : {}),
      ...(options ? { options } : {}),
      max,
      ssl,
    };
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

import { z } from 'zod';
import { buildApp } from './app.ts';
import { createGoogleVerifier, googleRemoteKeys } from './auth/google.ts';
import { createPool, poolConfigFromEnv } from './db/connection.ts';

const env = z
  .object({
    JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
    GOOGLE_CLIENT_IDS: z.string().min(1),
    PORT: z.coerce.number().int().default(8080),
    HOST: z.string().default('0.0.0.0'),
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0).default(1),
  })
  .parse(process.env);

const pool = createPool(poolConfigFromEnv());
const app = buildApp(
  {
    pool,
    jwtSecret: env.JWT_SECRET,
    google: createGoogleVerifier({
      audiences: env.GOOGLE_CLIENT_IDS.split(',').map(s => s.trim()).filter(Boolean),
      keys: googleRemoteKeys(),
    }),
  },
  { logger: true, trustProxyHops: env.TRUST_PROXY_HOPS },
);
pool.on('error', err => app.log.error({ err }, 'idle database client error'));

const shutdown = async () => {
  await app.close();
  await pool.end();
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

await app.listen({ port: env.PORT, host: env.HOST });

import { z } from 'zod';
import { buildApp } from './app.ts';
import { createGoogleVerifier, googleRemoteKeys } from './auth/google.ts';
import { createPool, poolConfigFromEnv } from './db/connection.ts';
import { createGeminiRouter } from './llm/geminiFallback.ts';
import { createStudyHelp, DEFAULT_DAILY_QUOTA_PER_USER } from './routes/studyHelp.ts';

const env = z
  .object({
    JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
    GOOGLE_CLIENT_IDS: z.string().min(1),
    PORT: z.coerce.number().int().default(8080),
    HOST: z.string().default('0.0.0.0'),
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0).default(1),
    GEMINI_API_KEY: z.string().trim().optional(),
    AI_STUDY_HELP_ENABLED: z
      .enum(['true', 'false'])
      .default('false')
      .transform(v => v === 'true'),
    AI_DAILY_QUOTA_PER_USER: z.coerce.number().int().min(0).default(DEFAULT_DAILY_QUOTA_PER_USER),
  })
  .parse(process.env);

// AI study help: off unless switched on AND a key is set. The SDK is only loaded when it will be used.
const geminiKey = env.GEMINI_API_KEY || undefined;
const studyHelp = createStudyHelp({
  enabled: env.AI_STUDY_HELP_ENABLED,
  router:
    env.AI_STUDY_HELP_ENABLED && geminiKey
      ? createGeminiRouter({ generate: (await import('./llm/geminiSdk.ts')).createSdkGenerate(geminiKey) })
      : null,
  dailyQuotaPerUser: env.AI_DAILY_QUOTA_PER_USER,
});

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
  { logger: true, trustProxyHops: env.TRUST_PROXY_HOPS, studyHelp },
);
pool.on('error', err => app.log.error({ err }, 'idle database client error'));

const shutdown = async () => {
  await app.close();
  await pool.end();
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

await app.listen({ port: env.PORT, host: env.HOST });

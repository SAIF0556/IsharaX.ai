import { z } from 'zod';

// Content-plane environments. The learner plane has its own (dev/staging/prod-learner) in
// isharaar-backend; nothing here may ever be pointed at it.
export const Environment = z.enum(['dev', 'test', 'staging', 'prod']);
export type Environment = z.infer<typeof Environment>;

const EnvSchema = z.object({
  ISHARAAR_ENV: Environment.default('dev'),
  LOG_LEVEL: z.enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal']).default('info'),
  CONTENT_DATABASE_URL: z.string().min(1).optional(),

  STORAGE_DRIVER: z.enum(['local', 'r2']).default('local'),
  LOCAL_STORAGE_DIR: z.string().default('.local/storage'),
  R2_ACCOUNT_ID: z.string().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),
  R2_BUCKET_MASTERS: z.string().optional(),
  R2_BUCKET_DERIVED: z.string().optional(),
  R2_BUCKET_PACKS: z.string().optional(),

  FFMPEG_PATH: z.string().default('ffmpeg'),
  FFPROBE_PATH: z.string().default('ffprobe'),
  // Optional external command for the "signing space not cropped" check (BE-2.2). It receives
  // the rendition path and prints JSON {"ok": boolean, "detail": string}. Unset → check skipped
  // and recorded as a QC warning, never silently passed.
  FRAMING_CHECK_COMMAND: z.string().optional(),

  PACK_SIGNING_KEY_FILE: z.string().optional(),
  PACK_SIGNING_KEY_ID: z.string().optional(),
});

export type Env = z.infer<typeof EnvSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = EnvSchema.safeParse(source);
  if (!parsed.success) {
    throw new Error(`Invalid environment: ${z.prettifyError(parsed.error)}`);
  }
  return parsed.data;
}

export function requireSetting<K extends keyof Env>(env: Env, key: K): NonNullable<Env[K]> {
  const value = env[key];
  if (value === undefined || value === null || value === '') {
    throw new Error(`${String(key)} must be set for this command`);
  }
  return value;
}

export function isNonProduction(env: Env): boolean {
  return env.ISHARAAR_ENV === 'dev' || env.ISHARAAR_ENV === 'test';
}

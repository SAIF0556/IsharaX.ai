import { randomUUID } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { ParseArgsConfig } from 'node:util';
import { isNonProduction, loadEnv, requireSetting, type Env } from '../config/env.ts';
import { seedDev } from '../dev/seed.ts';
import { migrate } from '../db/migrate.ts';
import { createPool, type Db } from '../db/pool.ts';
import { enqueueTranscode, runTranscodeWorker, startBoss } from '../ingest/queue.ts';
import { processTranscodeJob, TranscodeJobData, type TranscodeDeps } from '../ingest/transcode.ts';
import { buildGapReport, missingToCsv } from '../lemma/gap-report.ts';
import { measureHitRate } from '../lemma/hit-rate.ts';
import { syncEnglishLemmaMap } from '../lemma/sync.ts';
import { createLogger } from '../log/logger.ts';
import { framingChecker } from '../media/framing.ts';
import { buildPack } from '../packbuilder/build.ts';
import { resolvePackInputs, type PackSpec } from '../packbuilder/inputs.ts';
import { licenceCompleteness } from '../packbuilder/licences.ts';
import { recordBuild } from '../packbuilder/record.ts';
import { verifyPackDir } from '../packbuilder/verify.ts';
import { generateDevKey, publicKeyFromRaw, signerFromEnv } from '../signing/signer.ts';
import { storesFromEnv } from '../storage/object-store.ts';

type Options = NonNullable<ParseArgsConfig['options']>;
type Values = Record<string, string | boolean | string[] | undefined>;

export interface Command {
  summary: string;
  options?: Options;
  run(values: Values, positionals: string[]): Promise<number>;
}

function str(values: Values, name: string): string {
  const v = values[name];
  if (typeof v !== 'string' || v === '') throw new Error(`--${name} is required`);
  return v;
}

function optStr(values: Values, name: string): string | undefined {
  const v = values[name];
  return typeof v === 'string' && v !== '' ? v : undefined;
}

function int(values: Values, name: string): number {
  const n = Number(str(values, name));
  if (!Number.isSafeInteger(n) || n < 0) throw new Error(`--${name} must be a non-negative integer`);
  return n;
}

function print(value: unknown): void {
  console.log(JSON.stringify(value, null, 2));
}

async function withDb<T>(env: Env, name: string, fn: (db: Db) => Promise<T>): Promise<T> {
  const db = createPool(requireSetting(env, 'CONTENT_DATABASE_URL'), name);
  try {
    return await fn(db);
  } finally {
    await db.end();
  }
}

function transcodeDeps(env: Env, db: Db): TranscodeDeps {
  return {
    db,
    stores: storesFromEnv(env),
    ffmpegPath: env.FFMPEG_PATH,
    ffprobePath: env.FFPROBE_PATH,
    framing: framingChecker(env.FRAMING_CHECK_COMMAND),
    logger: createLogger(env.LOG_LEVEL),
  };
}

export const COMMANDS: Record<string, Command> = {
  'db:migrate': {
    summary: 'Apply pending content DB migrations',
    options: { 'supabase-shim': { type: 'boolean', default: false } },
    async run(values) {
      const env = loadEnv();
      const withShim = values['supabase-shim'] === true;
      if (withShim && !isNonProduction(env)) {
        throw new Error('--supabase-shim is only allowed when ISHARAAR_ENV is dev or test');
      }
      await withDb(env, 'isharaar-migrate', async (db) => {
        const client = await db.connect();
        try {
          const ran = await migrate(client, { includeSupabaseShim: withShim });
          console.log(ran.length ? `Applied: ${ran.join(', ')}` : 'Database is up to date');
        } finally {
          client.release();
        }
      });
      return 0;
    },
  },

  'db:seed-dev': {
    summary: 'Load synthetic, fully reviewed content (dev/test only)',
    async run() {
      const env = loadEnv();
      const result = await withDb(env, 'isharaar-seed', (db) =>
        seedDev(db, storesFromEnv(env).derived, { env: env.ISHARAAR_ENV }),
      );
      console.log(
        `Seeded ${result.wordIds.length} words and ${result.letterIds.length} fingerspelling clips`,
      );
      return 0;
    },
  },

  'lemma:generate': {
    summary: 'Regenerate English lemma_map rows and report notes/collisions (BE-2.9)',
    async run() {
      const env = loadEnv();
      const result = await withDb(env, 'isharaar-lemma', (db) => syncEnglishLemmaMap(db));
      print({
        words: result.words,
        rows: result.rows.length,
        upserted: result.upserted,
        pruned: result.pruned,
        notes: result.notes,
        collisions: result.collisions,
      });
      return 0;
    },
  },

  'lemma:hit-rate': {
    summary: 'Lemma hit rate of a built pack against a text corpus (BE-2.9 DoD)',
    options: { pack: { type: 'string' }, corpus: { type: 'string' }, top: { type: 'string', default: '50' } },
    async run(values) {
      const corpus = await readFile(str(values, 'corpus'), 'utf8');
      print(measureHitRate(path.join(str(values, 'pack'), 'pack.db'), corpus, int(values, 'top')));
      return 0;
    },
  },

  'lemma:gap': {
    summary: 'Vocabulary gap report: content words in a folder of .txt chapters that the pack cannot resolve',
    options: {
      pack: { type: 'string' },
      dir: { type: 'string' },
      csv: { type: 'string' },
      top: { type: 'string', default: '30' },
    },
    async run(values) {
      const dir = str(values, 'dir');
      const names = (await readdir(dir)).filter((f) => f.endsWith('.txt')).sort();
      if (names.length === 0) throw new Error(`no .txt files in ${dir}`);
      const docs = await Promise.all(
        names.map(async (name) => ({ name: name.replace(/\.txt$/, ''), text: await readFile(path.join(dir, name), 'utf8') })),
      );
      const report = buildGapReport(path.join(str(values, 'pack'), 'pack.db'), docs);
      if (typeof values.csv === 'string') await writeFile(values.csv, missingToCsv(report.missing));
      print({ ...report, missing: report.missing.slice(0, int(values, 'top')) });
      return 0;
    },
  },

  'licences:report': {
    summary: 'Licence completeness over all attached assets (BE-2.1 DoD: 100%)',
    async run() {
      const report = await withDb(loadEnv(), 'isharaar-licences', (db) => licenceCompleteness(db));
      print(report);
      return report.percent === 100 ? 0 : 2;
    },
  },

  'media:ingest': {
    summary: 'Upload a master and transcode it (queued, or inline with --now)',
    options: {
      file: { type: 'string' },
      kind: { type: 'string' },
      word: { type: 'string' },
      signer: { type: 'string' },
      licence: { type: 'string' },
      'trim-start-ms': { type: 'string' },
      'trim-end-ms': { type: 'string' },
      now: { type: 'boolean', default: false },
    },
    async run(values) {
      const env = loadEnv();
      const file = str(values, 'file');
      const ext = path.extname(file).slice(1).toLowerCase();
      const masterKey = `masters/${randomUUID()}.${ext}`;
      const word = optStr(values, 'word');
      const trimStart = optStr(values, 'trim-start-ms');
      const trimEnd = optStr(values, 'trim-end-ms');
      const data = TranscodeJobData.parse({
        masterKey,
        kind: str(values, 'kind'),
        trim:
          trimStart !== undefined && trimEnd !== undefined
            ? { startMs: Number(trimStart), endMs: Number(trimEnd) }
            : undefined,
        attach: word
          ? { wordId: word, signerId: optStr(values, 'signer') ?? null, licenceId: str(values, 'licence') }
          : undefined,
      });
      const stores = storesFromEnv(env);
      await stores.masters.putFile(masterKey, file, {
        contentType: 'application/octet-stream',
        noOverwrite: true,
      });
      console.log(`Uploaded master to ${masterKey}`);

      return withDb(env, 'isharaar-ingest', async (db) => {
        if (values.now === true) {
          const outcome = await processTranscodeJob(transcodeDeps(env, db), data);
          print(outcome);
          return outcome.outcome === 'accepted' ? 0 : 2;
        }
        const boss = await startBoss(
          requireSetting(env, 'CONTENT_DATABASE_URL'),
          createLogger(env.LOG_LEVEL),
        );
        try {
          console.log(`Queued transcode job ${await enqueueTranscode(boss, data)}`);
        } finally {
          await boss.stop({ graceful: true });
        }
        return 0;
      });
    },
  },

  'worker:transcode': {
    summary: 'Run the transcode worker until SIGINT/SIGTERM',
    async run() {
      const env = loadEnv();
      const logger = createLogger(env.LOG_LEVEL);
      const db = createPool(requireSetting(env, 'CONTENT_DATABASE_URL'), 'isharaar-worker');
      const boss = await startBoss(requireSetting(env, 'CONTENT_DATABASE_URL'), logger);
      await runTranscodeWorker(boss, transcodeDeps(env, db));
      logger.info('transcode worker started');
      await new Promise<void>((resolve) => {
        process.once('SIGINT', resolve);
        process.once('SIGTERM', resolve);
      });
      logger.info('stopping transcode worker');
      await boss.stop({ graceful: true, timeout: 60_000 });
      await db.end();
      return 0;
    },
  },

  'pack:build': {
    summary: 'Build and sign a pack from approved content (BE-2.6 starter, BE-2.7 chapter)',
    options: {
      'pack-id': { type: 'string' },
      kind: { type: 'string', default: 'starter' },
      version: { type: 'string' },
      'prev-version': { type: 'string' },
      'min-app': { type: 'string', default: '1.0.0' },
      tag: { type: 'string' },
      out: { type: 'string' },
      webp: { type: 'boolean', default: false },
      'no-fingerspelling': { type: 'boolean', default: false },
      record: { type: 'boolean', default: false },
      release: { type: 'boolean', default: false },
    },
    async run(values) {
      const env = loadEnv();
      const kind = str(values, 'kind');
      if (kind !== 'starter' && kind !== 'chapter') throw new Error('--kind must be starter or chapter');
      const packId = str(values, 'pack-id');
      const spec: PackSpec = {
        packId,
        kind,
        version: int(values, 'version'),
        prevVersion: optStr(values, 'prev-version') ? int(values, 'prev-version') : null,
        minApp: str(values, 'min-app'),
        tag: optStr(values, 'tag') ?? packId,
        fingerspelling: kind === 'starter' && values['no-fingerspelling'] !== true,
        webp: values.webp === true,
        release: values.release === true,
      };
      const signer = await signerFromEnv(env);
      const stores = storesFromEnv(env);
      return withDb(env, 'isharaar-packbuilder', async (db) => {
        const inputs = await resolvePackInputs(db, spec);
        const result = await buildPack(inputs, stores.derived, str(values, 'out'), signer);
        const recorded =
          values.record === true ? await recordBuild(db, inputs, result, signer.keyId) : 'not recorded';
        print({
          pack: `${spec.packId} v${spec.version}`,
          dir: result.packDir,
          manifest_sha256: result.manifestSha256,
          words: inputs.words.length,
          fingerspelling: inputs.fsClips.length,
          size: result.sizeReport,
          recorded,
        });
        return 0;
      });
    },
  },

  'pack:verify': {
    summary: 'Verify a pack directory like the app does (signature, hashes, no extra files)',
    options: { dir: { type: 'string' }, key: { type: 'string', multiple: true } },
    async run(values) {
      const keys = new Map(
        ((values.key as string[] | undefined) ?? []).map((spec) => {
          const [id, b64] = spec.split('=', 2);
          if (!id || !b64) throw new Error('--key must be <key_id>=<base64 raw public key>');
          return [id, publicKeyFromRaw(Buffer.from(b64, 'base64'))] as const;
        }),
      );
      if (keys.size === 0) throw new Error('at least one --key is required');
      const manifest = await verifyPackDir(str(values, 'dir'), keys);
      console.log(
        `OK: ${manifest.pack_id} v${manifest.version}, ${manifest.files.length} files, ${manifest.total_bytes} bytes`,
      );
      return 0;
    },
  },

  'keys:generate-dev': {
    summary: 'Generate a dev-only Ed25519 pack signing key (never for release)',
    options: { out: { type: 'string' } },
    async run(values) {
      const { publicKeyBase64 } = await generateDevKey(str(values, 'out'));
      console.log(`Private key written to ${str(values, 'out')} (mode 0600)`);
      console.log(`Public key (raw, base64), pin in the dev app build: ${publicKeyBase64}`);
      return 0;
    },
  },
};

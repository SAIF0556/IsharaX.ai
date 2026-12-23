import { randomUUID } from 'node:crypto';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { ParseArgsConfig } from 'node:util';
import { isNonProduction, loadEnv, requireSetting, type Env } from '../config/env.ts';
import { seedDev } from '../dev/seed.ts';
import { migrate } from '../db/migrate.ts';
import { createPool, type Db } from '../db/pool.ts';
import { enqueueTranscode, runTranscodeWorker, startBoss } from '../ingest/queue.ts';
import { processTranscodeJob, TranscodeJobData, type TranscodeDeps } from '../ingest/transcode.ts';
import { buildGapReport, missingToCsv } from '../lemma/gap-report.ts';
import {
  englishTitles,
  extractWiktionaryEnglish,
  extractWiktionaryHindi,
  mergePairs,
  parseGenerated,
  readLines,
  uncoveredTitles,
  writeHiEn,
  type HiEnPair,
} from '../lemma/hi-en.ts';
import { measureHitRate } from '../lemma/hit-rate.ts';
import { syncEnglishLemmaMap, syncHindiLemmaMap } from '../lemma/sync.ts';
import { createLogger } from '../log/logger.ts';
import { framingChecker } from '../media/framing.ts';
import { AUTHORING_COMMANDS } from '../authoring/commands.ts';
import { PICTURE_COMMANDS } from '../picturemeaning/commands.ts';
import { exportAppDb } from '../packbuilder/app-db.ts';
import { buildPack } from '../packbuilder/build.ts';
import { stagePack, writeUploadPlan, planUpload } from '../packbuilder/stage.ts';
import { executeUploadPlan } from '../packbuilder/upload.ts';
import { resolvePackInputs, type PackSpec } from '../packbuilder/inputs.ts';
import { provenanceReport } from '../packbuilder/licences.ts';
import {
  buildTopicDb,
  curatedRules,
  exportAppLibrary,
  loadAiLabels,
  loadChapterSigns,
  loadCurriculum,
  loadInventory,
  loadTextbooks,
} from '../topics/build.ts';
import { crawl, extractAll, type BookFile } from '../topics/books.ts';
import { flattenTaxonomy } from '../topics/classify.ts';
import { parseVideoName } from '../topics/parse.ts';
import { readHiEn } from '../topics/textbooks.ts';
import { makeThumbnails, writeFailures } from '../topics/thumbnails.ts';
import {
  buildDeferredJobs,
  loadMirrorJobs,
  mirrorVideosToR2,
  optimizeExistingR2Videos,
  prioritizeMirrorJobs,
  readDeferredLedger,
  readPlayPriorityMap,
  type R2MirrorConfig,
} from '../topics/r2-mirror.ts';
import Database from 'better-sqlite3';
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

function r2ConfigFromEnv(env: Env, prefix: string): R2MirrorConfig {
  return {
    accountId: requireSetting(env, 'R2_ACCOUNT_ID'),
    accessKeyId:
      process.env.R2_ACCESS_KEY_ID_SECRET_ACCESS_KEY_ADMIN_READ_WRITE ??
      requireSetting(env, 'R2_ACCESS_KEY_ID'),
    secretAccessKey:
      process.env.R2_SECRET_ACCESS_KEY_ADMIN_READ_WRITE ?? requireSetting(env, 'R2_SECRET_ACCESS_KEY'),
    bucket: requireSetting(env, 'R2_BUCKET_DERIVED'),
    prefix,
  };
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
  ...PICTURE_COMMANDS,
  ...AUTHORING_COMMANDS,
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
    summary: 'Regenerate English and Hindi lemma_map rows and report notes/collisions (BE-2.9)',
    async run() {
      const env = loadEnv();
      const [en, hi] = await withDb(env, 'isharaar-lemma', async (db) => [
        await syncEnglishLemmaMap(db),
        await syncHindiLemmaMap(db),
      ]);
      for (const [lang, result] of [
        ['en', en],
        ['hi', hi],
      ] as const) {
        print({
          lang,
          words: result.words,
          rows: result.rows.length,
          upserted: result.upserted,
          pruned: result.pruned,
          notes: result.notes,
          collisions: result.collisions,
        });
      }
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

  'lemma:hi-en': {
    summary:
      'Import Hindi→English meanings into library.db as lib_hi_en (Wiktionary via kaikki.org, CC BY-SA 4.0, plus generated *.tsv)',
    options: {
      library: { type: 'string' },
      'wiktionary-hi': { type: 'string' },
      'wiktionary-en': { type: 'string' },
      generated: { type: 'string' },
      'todo-out': { type: 'string' },
    },
    async run(values) {
      const library = str(values, 'library');
      const titles = englishTitles(library);
      const hi = await extractWiktionaryHindi(readLines(str(values, 'wiktionary-hi')), titles);
      const en =
        typeof values['wiktionary-en'] === 'string'
          ? await extractWiktionaryEnglish(readLines(values['wiktionary-en']), titles)
          : [];
      const generated: HiEnPair[] = [];
      if (typeof values.generated === 'string') {
        for (const name of (await readdir(values.generated)).filter((f) => f.endsWith('.tsv')).sort()) {
          generated.push(
            ...parseGenerated(await readFile(path.join(values.generated, name), 'utf8'), titles),
          );
        }
      }
      const pairs = mergePairs(hi.strict, en, hi.wide, generated);
      writeHiEn(
        library,
        pairs,
        'Wiktionary (CC BY-SA 4.0) via kaikki.org; some pairs generated and unreviewed',
      );
      const todo = uncoveredTitles(titles, pairs);
      if (typeof values['todo-out'] === 'string') await writeFile(values['todo-out'], todo.join('\n') + '\n');
      print({
        hindiEntries: hi.entries,
        pairs: pairs.length,
        titles: titles.size,
        titlesCovered: titles.size - todo.length,
        titlesUncovered: todo.length,
      });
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
        names.map(async (name) => ({
          name: name.replace(/\.txt$/, ''),
          text: await readFile(path.join(dir, name), 'utf8'),
        })),
      );
      const report = buildGapReport(path.join(str(values, 'pack'), 'pack.db'), docs);
      if (typeof values.csv === 'string') await writeFile(values.csv, missingToCsv(report.missing));
      print({ ...report, missing: report.missing.slice(0, int(values, 'top')) });
      return 0;
    },
  },

  'licences:report': {
    summary: 'Where every attached asset came from (source and credit per licence)',
    async run() {
      print(await withDb(loadEnv(), 'isharaar-licences', (db) => provenanceReport(db)));
      return 0;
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
      const trimStart = optStr(values, 'trim-start-ms');
      const trimEnd = optStr(values, 'trim-end-ms');
      if ((trimStart === undefined) !== (trimEnd === undefined)) {
        throw new Error('--trim-start-ms and --trim-end-ms must be given together');
      }
      const env = loadEnv();
      const file = str(values, 'file');
      const ext = path.extname(file).slice(1).toLowerCase();
      const masterKey = `masters/${randomUUID()}.${ext}`;
      const word = optStr(values, 'word');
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

  'books:extract': {
    summary:
      'Stream the NCERT PDFs from the shared Drive folder: download one, extract its text (pdftotext), delete the PDF. Resumable; writes manifest.json',
    options: {
      folder: { type: 'string', default: '1uX5yetaZqMjYlLksDNV8-BRnTgO5i820' },
      out: { type: 'string', default: '.local/textbooks' },
      classes: { type: 'string' },
      concurrency: { type: 'string', default: '2' },
      'plan-only': { type: 'boolean', default: false },
    },
    async run(values) {
      const out = str(values, 'out');
      const only = optStr(values, 'classes')
        ? new Set(str(values, 'classes').split(',').map(Number))
        : undefined;
      await mkdir(out, { recursive: true });
      const planFile = path.join(out, 'plan.json');
      let files: BookFile[];
      let skipped: string[] = [];
      try {
        // A saved plan makes a resumed run skip the Drive folder crawl.
        files = (JSON.parse(await readFile(planFile, 'utf8')) as { files: BookFile[] }).files;
        if (only) files = files.filter((f) => only.has(f.klass));
      } catch {
        const found = await crawl(str(values, 'folder'), only);
        files = found.files;
        skipped = found.skipped;
        if (!only)
          await writeFile(planFile, JSON.stringify({ made: new Date().toISOString(), skipped, files }));
      }
      if (values['plan-only']) {
        print({ pdfs: files.length, skipped });
        return 0;
      }
      const result = await extractAll({
        files,
        out,
        concurrency: int(values, 'concurrency'),
        onProgress: (done, total, e) => {
          if (done % 25 === 0 || e.status !== 'done')
            console.log(`${done} / ${total} ${e.status} ${e.klass}/${e.medium}/${e.subject}/${e.file}`);
        },
      });
      const all = Object.values(result.manifest.entries);
      print({
        pdfs: files.length,
        processedNow: result.processed,
        alreadyDone: result.skipped,
        done: all.filter((e) => e.status === 'done').length,
        empty: all.filter((e) => e.status === 'empty').length,
        failed: all.filter((e) => e.status === 'failed').length,
        blocked: result.blocked,
      });
      return result.blocked ? 2 : 0;
    },
  },

  'topics:build': {
    summary:
      'Sort the ISL video inventory into topics (keyword/AI labels plus NCERT Classes 1-10 chapters from the extracted textbooks) and write a topic database (SQLite) plus review CSVs',
    options: {
      inventory: { type: 'string' },
      textbooks: { type: 'string' },
      out: { type: 'string' },
      labels: { type: 'string' },
      curriculum: { type: 'string' },
      'chapter-signs': { type: 'string' },
      'hi-en': { type: 'string' },
    },
    async run(values) {
      const textbooksDir = optStr(values, 'textbooks');
      const curriculum = optStr(values, 'curriculum')
        ? await loadCurriculum(str(values, 'curriculum'))
        : undefined;
      const inventory = await loadInventory(str(values, 'inventory'));
      // Hindi matching needs the Hindi sign titles and the Hindi->English meaning table (lib_hi_en
      // of an earlier library.db). Without them only English text is matched.
      const hindiTitles = inventory
        .filter((r) => /[ऀ-ॿ]/.test(r.file))
        .map((r) => parseVideoName(r.file).phrase);
      const hiEn = optStr(values, 'hi-en') ? readHiEn(str(values, 'hi-en')) : [];
      const rules = curatedRules(curriculum);
      const index = textbooksDir ? await loadTextbooks(textbooksDir, { hindiTitles, hiEn, ...rules }) : null;
      const stats = await buildTopicDb({
        inventory,
        textbooks: index,
        outDir: str(values, 'out'),
        curriculum,
        chapterSigns: optStr(values, 'chapter-signs')
          ? await loadChapterSigns(str(values, 'chapter-signs'))
          : undefined,
        labels: optStr(values, 'labels')
          ? await loadAiLabels(str(values, 'labels'), new Set(flattenTaxonomy().map((t) => t.id)))
          : undefined,
      });
      print({
        ...stats,
        byTopic: stats.byTopic.filter((t) => t.videos > 0).slice(0, 80),
        hindiText: index?.quality,
        chapterDocs: index
          ? {
              english: index.docs.filter((d) => d.medium === 'en').length,
              hindi: index.docs.filter((d) => d.medium === 'hi').length,
            }
          : null,
      });
      return 0;
    },
  },

  'topics:thumbnails': {
    summary: 'Cut one preview picture per video straight from Google Drive (needs ffmpeg); safe to re-run',
    options: {
      db: { type: 'string' },
      out: { type: 'string' },
      scope: { type: 'string', default: 'books' },
      concurrency: { type: 'string', default: '4' },
      limit: { type: 'string' },
    },
    async run(values) {
      const scope = str(values, 'scope');
      if (scope !== 'books' && scope !== 'general' && scope !== 'all')
        throw new Error('--scope must be books, general, or all');
      const db = new Database(str(values, 'db'), { readonly: true });
      let jobs: { driveId: string; title: string }[];
      try {
        jobs = (
          db
            .prepare(
              `SELECT drive_id AS driveId, title FROM videos WHERE drive_id <> ''
               ${scope === 'books' ? 'AND in_books = 1' : ''} ORDER BY in_books DESC, id`,
            )
            .all() as { driveId: string; title: string }[]
        ).filter((j, i, all) => all.findIndex((o) => o.driveId === j.driveId) === i);
      } finally {
        db.close();
      }
      if (optStr(values, 'limit')) jobs = jobs.slice(0, int(values, 'limit'));
      const total = jobs.length;
      const result = await makeThumbnails(jobs, {
        dir: str(values, 'out'),
        concurrency: int(values, 'concurrency'),
        onProgress: (done) => {
          if (done % 100 === 0) console.log(`${done} / ${total}`);
        },
      });
      await writeFailures(path.join(str(values, 'out'), 'failures.csv'), result.failed);
      print({ total, made: result.made, skipped: result.skipped, failed: result.failed.length });
      return 0;
    },
  },

  'topics:export-app': {
    summary: 'Write the small library.db the Android app bundles (topics, titles and Drive ids; no video)',
    options: { db: { type: 'string' }, out: { type: 'string' }, 'keep-from': { type: 'string' } },
    async run(values) {
      // --keep-from: an earlier library.db whose lib_hi_en / lib_meta (Hindi sign fallback) are carried over.
      const result = exportAppLibrary(str(values, 'db'), str(values, 'out'), {
        keepFrom: optStr(values, 'keep-from'),
      });
      const { size } = await stat(str(values, 'out'));
      print({ ...result, bytes: size });
      return 0;
    },
  },

  'topics:mirror-r2': {
    summary:
      'Transcode Google Drive ISL videos to R2 (<=5s 480p, 5-20s compact 360p, >20s deferred to ledger; shortest first)',
    options: {
      db: { type: 'string', default: '.local/topics/library.db' },
      scope: { type: 'string', default: 'all' },
      'max-bytes': { type: 'string', default: '4900000000' },
      concurrency: { type: 'string', default: '4' },
      prefix: { type: 'string', default: 'videos' },
      'max-raw-bytes': { type: 'string' },
      limit: { type: 'string' },
      'compact-over-ms': { type: 'string', default: '5000' },
      'defer-over-ms': { type: 'string', default: '20000' },
      'include-deferred': { type: 'boolean', default: false },
      'max-deferred-s': { type: 'string' },
      'priority-file': { type: 'string' },
      'min-plays': { type: 'string', default: '1' },
      'deferred-out': { type: 'string', default: '.local/topics/r2-deferred-long-videos.csv' },
      'dry-run': { type: 'boolean', default: false },
      'failures-out': { type: 'string', default: '.local/topics/r2-mirror-failures.csv' },
    },
    async run(values) {
      const scope = str(values, 'scope');
      if (scope !== 'books' && scope !== 'general' && scope !== 'all')
        throw new Error('--scope must be books, general, or all');
      const env = loadEnv();
      const dbPath = str(values, 'db');
      const includeDeferred = values['include-deferred'] === true;
      const deferredPath = str(values, 'deferred-out');
      let jobs = loadMirrorJobs(dbPath, scope);
      if (includeDeferred) {
        const ledger = await readDeferredLedger(deferredPath);
        const maxDurationS = optStr(values, 'max-deferred-s') ? int(values, 'max-deferred-s') : undefined;
        jobs = buildDeferredJobs(ledger.values(), {
          scope,
          ...(maxDurationS !== undefined ? { maxDurationS } : {}),
        });
      }
      if (optStr(values, 'max-raw-bytes')) {
        const cap = int(values, 'max-raw-bytes');
        jobs = jobs.filter((j) => j.rawBytes <= cap);
      }
      if (optStr(values, 'priority-file')) {
        const playCounts = await readPlayPriorityMap(optStr(values, 'priority-file')!);
        jobs = prioritizeMirrorJobs(jobs, playCounts, int(values, 'min-plays'));
      }
      if (optStr(values, 'limit')) jobs = jobs.slice(0, int(values, 'limit'));
      const total = jobs.length;
      let lastLogged = -1;
      const summary = await mirrorVideosToR2({
        jobs,
        r2: r2ConfigFromEnv(env, str(values, 'prefix')),
        ffmpegPath: env.FFMPEG_PATH,
        ffprobePath: env.FFPROBE_PATH,
        concurrency: int(values, 'concurrency'),
        maxBytes: int(values, 'max-bytes'),
        compactOverMs: int(values, 'compact-over-ms'),
        deferOverMs: includeDeferred ? null : int(values, 'defer-over-ms'),
        deferredLedgerPath: deferredPath,
        dryRun: values['dry-run'] === true,
        onProgress(s) {
          const done = s.uploaded + s.dryRunProcessed + s.deferredLong + s.failed.length + s.skippedBudget;
          if (done !== lastLogged && (done % 25 === 0 || done === total)) {
            lastLogged = done;
            console.log(
              `[${done}/${total}] uploaded=${s.uploaded} deferred=${s.deferredLong} dry=${s.dryRunProcessed} failed=${s.failed.length} r2MB=${(s.totalBytes / 1e6).toFixed(1)}`,
            );
          }
        },
      });
      await mkdir(path.dirname(str(values, 'failures-out')), { recursive: true });
      await writeFailures(str(values, 'failures-out'), summary.failed);
      print({
        ...summary,
        failedCount: summary.failed.length,
        failed: undefined,
      });
      return summary.failed.length > 0 &&
        summary.uploaded === 0 &&
        summary.dryRunProcessed === 0 &&
        summary.deferredLong === 0
        ? 1
        : 0;
    },
  },

  'topics:optimize-r2': {
    summary:
      'Re-compress existing R2 videos >5s (compact 360p) and drop >20s videos into deferred CSV ledger to free R2 space',
    options: {
      db: { type: 'string', default: '.local/topics/library.db' },
      prefix: { type: 'string', default: 'videos' },
      durations: { type: 'string', default: '.local/topics/r2-durations.json' },
      'deferred-out': { type: 'string', default: '.local/topics/r2-deferred-long-videos.csv' },
      'compact-over-ms': { type: 'string', default: '5000' },
      'drop-over-ms': { type: 'string', default: '20000' },
      concurrency: { type: 'string', default: '6' },
      'dry-run': { type: 'boolean', default: false },
    },
    async run(values) {
      const env = loadEnv();
      let lastLogged = -1;
      const stats = await optimizeExistingR2Videos({
        r2: r2ConfigFromEnv(env, str(values, 'prefix')),
        dbPath: str(values, 'db'),
        durationsFile: optStr(values, 'durations'),
        deferredLedgerPath: str(values, 'deferred-out'),
        ffmpegPath: env.FFMPEG_PATH,
        ffprobePath: env.FFPROBE_PATH,
        compactOverMs: int(values, 'compact-over-ms'),
        dropOverMs: int(values, 'drop-over-ms'),
        concurrency: int(values, 'concurrency'),
        dryRun: values['dry-run'] === true,
        onProgress(done, total, s) {
          if (done !== lastLogged && (done % 100 === 0 || done === total)) {
            lastLogged = done;
            console.log(
              `[${done}/${total}] short=${s.keptShort} compacted=${s.recompressedMedium} droppedLong=${s.droppedLong} failed=${s.failed} freedMB=${(s.freedBytes / 1e6).toFixed(1)}`,
            );
          }
        },
      });
      print(stats);
      return stats.failed > 0 && stats.recompressedMedium === 0 && stats.droppedLong === 0 ? 1 : 0;
    },
  },

  'pack:build-chapter': {
    summary: 'Build and sign a per-chapter pack (kind=chapter, no fingerspelling, 40 MB budget; BE-2.8)',
    options: {
      'pack-id': { type: 'string' },
      version: { type: 'string' },
      'prev-version': { type: 'string' },
      'min-app': { type: 'string', default: '1.0.0' },
      tag: { type: 'string' },
      out: { type: 'string' },
      webp: { type: 'boolean', default: false },
      record: { type: 'boolean', default: false },
    },
    run: (values, positionals) => COMMANDS['pack:build']!.run({ ...values, kind: 'chapter' }, positionals),
  },

  'pack:stage': {
    summary:
      'Offline publish: verified pack dir -> upload-ready static tree + signed index (+ signed delta) + dry-run plan. No network.',
    options: { dir: { type: 'string' }, out: { type: 'string' }, previous: { type: 'string' } },
    async run(values) {
      const env = loadEnv();
      const signer = await signerFromEnv(env);
      const result = await stagePack({
        packDir: str(values, 'dir'),
        outDir: str(values, 'out'),
        signer,
        previousPackDir: optStr(values, 'previous'),
      });
      const plan = await writeUploadPlan(str(values, 'out'));
      print({
        entry: result.entry,
        latest: result.isLatest,
        delta: result.delta && {
          from: result.delta.from_version,
          files_to_download: result.delta.add.length,
          remove: result.delta.remove.length,
          download_bytes: result.delta.download_bytes,
          full_bytes: result.delta.full_bytes,
        },
        upload_plan: plan.totals,
        note: 'DRY RUN: nothing uploaded. See upload-plan.json; upload separately with pack:upload.',
      });
      return 0;
    },
  },

  'pack:upload-plan': {
    summary: 'Print the dry-run upload plan for a staged directory (no network)',
    options: { dir: { type: 'string' } },
    async run(values) {
      const plan = await planUpload(str(values, 'dir'));
      for (const i of plan.items)
        console.log(`${i.overwrite ? 'PUT*' : 'PUT '} ${i.key}  ${i.bytes} B  ${i.cacheControl}`);
      console.log(
        `${plan.totals.objects} objects, ${plan.totals.bytes} bytes (PUT* = mutable, replaced in place)`,
      );
      return 0;
    },
  },

  'pack:upload': {
    summary: 'UPLOADS a staged directory to the packs bucket (R2). Never run by tests or CI by default.',
    options: { dir: { type: 'string' }, confirm: { type: 'boolean', default: false } },
    async run(values) {
      if (values.confirm !== true)
        throw new Error('refusing to upload without --confirm (use pack:upload-plan to preview)');
      const env = loadEnv();
      const plan = await planUpload(str(values, 'dir'));
      const store = storesFromEnv(env).packs;
      print({ store: store.description, ...(await executeUploadPlan(plan, str(values, 'dir'), store)) });
      return 0;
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

  'pack:export-app-db': {
    summary: 'Convert a verified starter pack into the starter.db + media tree the Android app bundles',
    options: { dir: { type: 'string' }, out: { type: 'string' }, key: { type: 'string', multiple: true } },
    async run(values) {
      const explicit = ((values.key as string[] | undefined) ?? []).map((spec) => {
        const [id, b64] = spec.split('=', 2);
        if (!id || !b64) throw new Error('--key must be <key_id>=<base64 raw public key>');
        return [id, publicKeyFromRaw(Buffer.from(b64, 'base64'))] as const;
      });
      const keys = new Map(explicit);
      if (keys.size === 0) {
        const signer = await signerFromEnv(loadEnv());
        keys.set(signer.keyId, publicKeyFromRaw(await signer.publicKeyRaw()));
      }
      const result = await exportAppDb(str(values, 'dir'), str(values, 'out'), keys);
      console.log(`Wrote ${result.outDb}: ${result.words} words, ${result.fsClips} fingerspelling clips`);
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

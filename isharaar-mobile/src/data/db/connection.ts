/**
 * Database lifecycle (Frontend Tech Doc FE-1.6).
 *
 * Exactly ONE connection per database for the life of the process:
 * - learner.db: SQLCipher-encrypted, key from the Android Keystore vault, migrated on open. Copied to
 *   learner.premigrate.db before pending migrations; the copy is put back if a migration fails.
 * - starter.db: read-only content, copied from assets when the build changes. Signed via the APK.
 */
import { moveAssetsDatabase, open, type DB } from '@op-engineering/op-sqlite';
import { File } from 'expo-file-system';
import { seedDevContent } from '@/data/content/devSeed';
import { migrate, type MigrationReport } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import type { SqlDb } from '@/data/db/types';
import { settings } from '@/data/kv/settings';
import { errorField, log } from '@/lib/logger';
import { getLearnerDbKey, KeyLostError, resetLearnerDbKey } from '@/lib/secure';

const LEARNER_DB = 'learner.db';
/** One copy of learner.db taken before migrations; still encrypted with the same key. */
const LEARNER_BACKUP = 'learner.premigrate.db';
const STARTER_DB = 'starter.db';
const DEV_CONTENT_DB = 'content-dev.db';
const LIBRARY_DB = 'library.db';

let learner: DB | undefined;
let content: DB | undefined;
let library: DB | null | undefined;

export function learnerDb(): SqlDb {
  if (!learner) {
    throw new Error('learner.db is not open. Call openDatabases() during boot.');
  }
  return learner;
}

export function contentDb(): SqlDb {
  if (!content) {
    throw new Error('content DB is not open. Call openDatabases() during boot.');
  }
  return content;
}

/** The Signs Library (titles and Drive ids only). Null when this build does not bundle one. */
export function libraryDbOrNull(): SqlDb | null {
  return library ?? null;
}

function fileAt(path: string): File {
  return new File(path.startsWith('file://') ? path : `file://${path}`);
}

function siblingPath(dbPath: string, name: string): string {
  return dbPath.replace(/[^/]*$/, name);
}

/**
 * Copies learner.db before pending migrations run. Nothing is writing at boot and op-sqlite does not
 * use WAL, so the file on disk is complete. A failed copy is logged and does not block the upgrade:
 * each migration still runs in its own transaction.
 */
async function backupLearnerDb(db: DB, dbPath: string): Promise<string | undefined> {
  const backupPath = siblingPath(dbPath, LEARNER_BACKUP);
  try {
    await db.execute('PRAGMA wal_checkpoint(TRUNCATE)');
    fileAt(dbPath).copy(fileAt(backupPath), { overwrite: true });
    return backupPath;
  } catch (error) {
    log.warn('db.backup_failed', { error: errorField(error) });
    return undefined;
  }
}

/** Puts the pre-migration copy back after a failed migration. The database must be closed. */
function restoreLearnerDb(dbPath: string, backupPath: string): void {
  try {
    for (const suffix of ['-journal', '-wal', '-shm']) {
      const side = fileAt(dbPath + suffix);
      if (side.exists) {
        side.delete();
      }
    }
    fileAt(backupPath).copy(fileAt(dbPath), { overwrite: true });
    log.warn('db.restored_from_backup');
  } catch (error) {
    log.error('db.restore_failed', { error: errorField(error) });
  }
}

function isNotADatabaseError(error: unknown): boolean {
  return error instanceof Error && /file is not a database|SQLITE_NOTADB/i.test(error.message);
}

async function openLearnerDb(): Promise<{ db: DB; report: MigrationReport }> {
  const encryptionKey = await getLearnerDbKey();
  const db = open({ name: LEARNER_DB, encryptionKey });
  try {
    // SQLCipher only notices a wrong key on first read.
    await db.execute('SELECT count(*) FROM sqlite_master');
  } catch (error) {
    db.close();
    if (isNotADatabaseError(error)) {
      throw new KeyLostError();
    }
    throw error;
  }
  await db.execute('PRAGMA foreign_keys = ON');
  let dbPath = '';
  let backupPath: string | undefined;
  try {
    const report = await migrate(db, learnerMigrations, {
      beforeApply: async from => {
        // A brand-new database holds nothing to protect.
        if (from > 0) {
          dbPath = db.getDbPath();
          backupPath = await backupLearnerDb(db, dbPath);
        }
      },
    });
    return { db, report };
  } catch (error) {
    db.close();
    if (backupPath) {
      restoreLearnerDb(dbPath, backupPath);
    }
    throw error;
  }
}

async function openContentDb(installKey: string): Promise<DB> {
  const installedFor = settings.getStarterInstalledFor();
  try {
    await moveAssetsDatabase({ filename: STARTER_DB, path: 'starter', overwrite: installedFor !== installKey });
    const db = open({ name: STARTER_DB, readOnly: true });
    try {
      await db.execute('SELECT count(*) FROM sqlite_master');
    } catch (error) {
      db.close();
      throw error;
    }
    settings.setStarterInstalledFor(installKey);
    return db;
  } catch (error) {
    // No starter pack is bundled yet, so every flavour falls back to the built-in placeholder
    // content until starter.db ships (see devSeed.ts). Clips without media show "clip not available".
    log.warn('content.starter_missing_using_dev_seed', { error: errorField(error) });
    const db = open({ name: DEV_CONTENT_DB });
    const { rows } = await db.execute("SELECT count(*) AS n FROM sqlite_master WHERE name = 'words'");
    if (rows[0]?.n === 0) {
      await seedDevContent(db);
    }
    return db;
  }
}

/**
 * Read-only index of the signs library. It is replaced from the APK on every start: it is a
 * couple of megabytes, and a stale copy would point at videos that have since changed.
 * A build without one still runs; the Library entry is simply hidden.
 */
async function openLibraryDb(): Promise<DB | null> {
  try {
    await moveAssetsDatabase({ filename: LIBRARY_DB, path: 'starter', overwrite: true });
    return open({ name: LIBRARY_DB, readOnly: true });
  } catch {
    log.info('library.not_bundled');
    return null;
  }
}

export interface OpenResult {
  migration?: MigrationReport;
}

/**
 * Opens all databases. `installKey` (see contentInstallKey) decides when starter.db is re-copied.
 * Throws {@link KeyLostError} if learner.db can no longer be decrypted.
 */
export async function openDatabases(installKey: string): Promise<OpenResult> {
  const started = Date.now();
  content ??= await openContentDb(installKey);
  library ??= await openLibraryDb();
  if (!learner) {
    const { db, report } = await openLearnerDb();
    learner = db;
    log.info('db.opened', { ms: Date.now() - started, from: report.from, to: report.to });
    return { migration: report };
  }
  return {};
}

/**
 * "Fresh start" after Keystore loss (factory-reset-like OEM bugs). The old learner.db is
 * unreadable by anyone, so it is deleted together with its key and a new one is created.
 */
export async function freshStartLearnerDb(): Promise<void> {
  learner?.close();
  learner = undefined;
  const stale = open({ name: LEARNER_DB });
  const backup = fileAt(siblingPath(stale.getDbPath(), LEARNER_BACKUP));
  stale.delete();
  try {
    // Encrypted with the lost key, so it can never be read again.
    if (backup.exists) {
      backup.delete();
    }
  } catch (error) {
    log.warn('db.backup_delete_failed', { error: errorField(error) });
  }
  await resetLearnerDbKey();
  settings.clearCurrentProfile();
  log.warn('db.fresh_start');
}

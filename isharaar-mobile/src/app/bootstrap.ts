/**
 * Cold-start sequence. Kept small: the budget is < 3 s on the 2 GB device (FE-Q.2), and an
 * empty shell should be < 1.2 s (FE-1.1). Nothing here touches the network.
 */
import { File, Paths } from 'expo-file-system';
import { useSession } from '@/app/session';
import { contentInstallKey } from '@/app/version';
import { freshStartLearnerDb, openDatabases } from '@/data/db/connection';
import { SchemaTooNewError } from '@/data/db/migrate';
import { settings } from '@/data/kv/settings';
import { repos, resetRepos } from '@/data/repositories';
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { flushFallbackPlays } from '@/features/library/fallbackPlays';
import { ACCOUNT_API_CONFIGURED, SIGN_IN_SYNC_CONFIGURED, signInSync } from '@/features/online/account';
import { runRetentionIfDue } from '@/features/play/maintenance';
import { reminders } from '@/features/reminders';
import { initCrashReporting, recordBoot } from '@/lib/crash';
import { classifyDeviceTier } from '@/lib/deviceTier';
import { errorField, log } from '@/lib/logger';
import { getDeviceProfile, KeyLostError } from '@/lib/secure';

export type BootResult = { kind: 'ready' } | { kind: 'keyLost' } | { kind: 'schemaTooNew' } | { kind: 'fatal' };

export async function boot(): Promise<BootResult> {
  const started = Date.now();
  try {
    useSession.getState().hydrate(classifyDeviceTier({ profile: getDeviceProfile() }));
    // Only if a parent opted in and a key is set; otherwise nothing is loaded.
    initCrashReporting();
    await openDatabases(contentInstallKey());
    resetRepos();
    runHousekeeping();
    const ready = Date.now();
    log.info('boot.ready', { ms: ready - started, tier: useSession.getState().tier });
    // One timing of the cold start, only if a parent opted in to crash and speed reports.
    recordBoot(started, ready, useSession.getState().tier);
    return { kind: 'ready' };
  } catch (error) {
    if (error instanceof KeyLostError) {
      log.warn('boot.key_lost');
      return { kind: 'keyLost' };
    }
    if (error instanceof SchemaTooNewError) {
      log.error('boot.schema_too_new', { found: error.found, supported: error.supported });
      return { kind: 'schemaTooNew' };
    }
    log.error('boot.failed', { error: errorField(error) });
    return { kind: 'fatal' };
  }
}

/** Phase 2 background chores. Never blocks or fails boot. */
function runHousekeeping(): void {
  runRetentionIfDue(repos().review, settings, Date.now()).then(
    removed => removed !== null && log.info('quiz.retention', { removed }),
    error => log.warn('quiz.retention_failed', { error: errorField(error) }),
  );
  repos()
    .practice?.expireClips(Date.now())
    .then(
      paths => {
        for (const rel of paths) {
          try {
            new File(Paths.document, rel).delete();
          } catch (error) {
            log.warn('practice.clip_delete_failed', { error: errorField(error) });
          }
        }
      },
      error => log.warn('practice.clip_expire_failed', { error: errorField(error) }),
    );
  reminders()
    .sync()
    .catch(error => log.warn('reminder.sync_failed', { error: errorField(error) }));
  // Confirms a saved Google login in the background (it asks Google only if someone is signed in, and
  // never signs anyone out for lack of a network).
  if (GOOGLE_SIGN_IN_CONFIGURED) {
    googleAuth()
      .restore()
      .catch(error => log.warn('auth.restore_failed', { error: errorField(error) }))
      // Then a sign-in the adult agreed to save online, if it has not reached the server yet.
      .then(() => (SIGN_IN_SYNC_CONFIGURED ? signInSync().flush() : undefined))
      .catch(error => log.warn('account.sign_in_sync_failed', { error: errorField(error) }));
  }
  if (ACCOUNT_API_CONFIGURED) {
    flushFallbackPlays().catch(error => log.warn('library.fallback_flush_failed', { error: errorField(error) }));
  }
}

/** After Keystore loss: delete the unreadable learner.db and its key, then boot again. */
export async function freshStartAndBoot(): Promise<BootResult> {
  try {
    await freshStartLearnerDb();
  } catch (error) {
    log.error('boot.fresh_start_failed', { error: errorField(error) });
    return { kind: 'keyLost' };
  }
  return boot();
}

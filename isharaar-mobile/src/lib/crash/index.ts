/**
 * Crash reports and speed timings (Sentry), strictly opt-in.
 *
 * Nothing is loaded or sent unless BOTH are true: a Sentry key (DSN) is set in `config.json`, and a parent
 * turned "Send crash reports" on in the Parent Area. With either missing, the app behaves exactly as before:
 * the Sentry code is not even loaded, and no network request is made. Reports are scrubbed (see scrub.ts):
 * no user, no IP, no paths, no breadcrumbs. Turning it off stops reporting at once.
 *
 * Speed monitoring is one number: how long a cold start took (`app.boot`), for a quarter of starts. Nothing
 * about screens, taps or learners is timed; the sampler drops every other timing, and `scrubTransaction`
 * cleans the ones it keeps.
 *
 * Limit: the Sentry SDK does not pass JavaScript callbacks to its native side, so crashes in the phone's own
 * native layer are not run through `scrubEvent`. They rely on the options below (no PII, no breadcrumbs, no
 * screenshots) and on Sentry's server-side scrubbing; see docs/crash-and-feedback.md.
 */
import { APP_VERSION } from '@/app/version';
import { settings } from '@/data/kv/settings';
import config from '@/lib/crash/config.json';
import { countryFromLocale } from '@/lib/crash/country';
import { ALLOWED_TRANSACTIONS, scrubEvent, scrubTransaction, type ReportEvent } from '@/lib/crash/scrub';
import { errorField, log } from '@/lib/logger';
import { getBuildEnv } from '@/lib/secure';

type SentryModule = typeof import('@sentry/react-native');

/** Share of cold starts that are timed. */
export const BOOT_SAMPLE_RATE = 0.25;

let sentry: SentryModule | null = null;
let running = false;

/** True once a Sentry key has been put in config.json. The Parent Area shows the switch only then. */
export const crashReportingAvailable = (dsn: string = config.dsn): boolean => dsn.trim().length > 0;

function start(): void {
  if (running || !crashReportingAvailable()) {
    return;
  }
  try {
    // Loaded only now, so a phone that never opts in never runs the SDK.
    sentry ??= require('@sentry/react-native') as SentryModule;
    sentry.init({
      dsn: config.dsn,
      release: `isharaar@${APP_VERSION}`,
      environment: getBuildEnv(),
      sendDefaultPii: false,
      // Only the cold-start timing is ever recorded; every other kind of timing gets a rate of 0.
      tracesSampler: (context: { name?: string }) => (ALLOWED_TRANSACTIONS.includes(context.name ?? '') ? BOOT_SAMPLE_RATE : 0),
      enableAutoSessionTracking: false,
      attachScreenshot: false,
      attachViewHierarchy: false,
      attachStacktrace: true,
      maxBreadcrumbs: 0,
      enableCaptureFailedRequests: false,
      enableUserInteractionTracing: false,
      enableAppStartTracking: false,
      // Slow and frozen frames, counted only during the timed cold start.
      enableNativeFramesTracking: true,
      enableStallTracking: false,
      enableWatchdogTerminationTracking: false,
      beforeBreadcrumb: () => null,
      beforeSend: event => scrubEvent(event as unknown as ReportEvent) as unknown as typeof event,
      beforeSendTransaction: event => scrubTransaction(event as unknown as Parameters<typeof scrubTransaction>[0]) as unknown as typeof event | null,
    });
    const country = countryFromLocale();
    if (country) {
      sentry.setTag('country', country);
    }
    running = true;
  } catch (error) {
    log.warn('crash.start_failed', { error: errorField(error) });
  }
}

/** Called once at boot: starts reporting only if a key is set and a parent has opted in. */
export function initCrashReporting(): void {
  if (settings.getCrashReporting()) {
    start();
  }
}

/** The parent's switch. Off stops reporting at once; on starts it (if a key is set). */
export function setCrashReporting(on: boolean): void {
  settings.setCrashReporting(on);
  if (on) {
    start();
  } else if (running && sentry) {
    running = false;
    Promise.resolve(sentry.close()).catch(error => log.warn('crash.stop_failed', { error: errorField(error) }));
  }
}

/**
 * Records how long a cold start took, from launch to the app being ready. A no-op when reporting is off.
 * `tier` is the phone's speed class (A, B or C, from its memory), never anything about the learner.
 */
export function recordBoot(startedAt: number, endedAt: number, tier: string): void {
  if (!running || !sentry) {
    return;
  }
  try {
    const sdk = sentry;
    sdk.startSpan(
      { name: 'app.boot', op: 'app.start', forceTransaction: true, startTime: startedAt / 1000, attributes: { 'device.tier': tier } },
      span => {
        sdk.setMeasurement('boot_ms', endedAt - startedAt, 'millisecond');
        span.end(endedAt / 1000);
      },
    );
  } catch (error) {
    log.warn('crash.boot_record_failed', { error: errorField(error) });
  }
}

/** Sends an error the app caught itself (for example the "something went wrong" screen). A no-op when reporting is off. */
export function reportError(error: unknown): void {
  if (running && sentry) {
    sentry.captureException(error);
  }
}

/** Test hook: forget the running state. */
export function resetCrashReportingForTests(): void {
  sentry = null;
  running = false;
}

/**
 * Removes anything personal from a crash report before it leaves the phone. Pure, so it is easy to test.
 *
 * A report keeps: the error type and a shortened message, the code location (stack), the app version, and
 * the phone's model and Android version. It never keeps: a user, an IP address, the phone's name or ids,
 * request data, breadcrumbs, extra data, tags, or file and content paths (which can hold book or file names).
 */
const MAX_MESSAGE = 300;

/** Hides e-mail addresses, long numbers (phone numbers), paths and URIs, and long ids from a piece of text. */
export function scrubText(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]')
    .replace(/\b(?:content|file|https?):\/\/\S+/gi, '[uri]')
    // A path may hold spaces (a book called "My notes.pdf"), so hide up to the end of the line or the next quote.
    .replace(/\/(?:data|storage|sdcard|mnt|private)\/[^"'\n]*/g, '[path]')
    .replace(/\+?\d[\d\s().-]{6,}\d/g, '[number]')
    .replace(/\b[A-Za-z0-9_-]{28,}\b/g, '[id]')
    .slice(0, MAX_MESSAGE);
}

interface Frame {
  filename?: string;
  abs_path?: string;
  vars?: unknown;
  [key: string]: unknown;
}

interface MechanismValue {
  type?: unknown;
  handled?: unknown;
  data?: unknown;
  [key: string]: unknown;
}

interface ExceptionValue {
  type?: string;
  value?: string;
  mechanism?: MechanismValue;
  stacktrace?: { frames?: Frame[] };
  [key: string]: unknown;
}

interface ThreadValue {
  stacktrace?: { frames?: Frame[] };
  [key: string]: unknown;
}

/** The parts of a Sentry event this file touches. Anything else is left as the SDK made it. */
export interface ReportEvent {
  user?: unknown;
  request?: unknown;
  server_name?: unknown;
  breadcrumbs?: unknown;
  extra?: unknown;
  tags?: unknown;
  message?: unknown;
  logentry?: { message?: string; params?: unknown; [key: string]: unknown };
  contexts?: Record<string, Record<string, unknown> | undefined>;
  exception?: { values?: ExceptionValue[] };
  threads?: { values?: ThreadValue[] };
  [key: string]: unknown;
}

const APP_KEEP = ['app_version', 'app_build', 'app_identifier', 'app_name', 'build_type', 'in_foreground', 'start_type'];
const DEVICE_KEEP = ['model', 'brand', 'family', 'arch', 'memory_size', 'low_memory', 'simulator'];

function scrubFrame(frame: Frame): Frame {
  const out: Frame = { ...frame };
  // Local variables and full paths can hold words, names and file locations.
  delete out.vars;
  delete out.abs_path;
  if (typeof out.filename === 'string') {
    out.filename = scrubText(out.filename);
  }
  return out;
}

export function scrubEvent<T extends ReportEvent>(event: T): T {
  const out: ReportEvent = { ...event };
  delete out.user;
  delete out.request;
  delete out.server_name;
  delete out.breadcrumbs;
  delete out.extra;
  // Every tag is dropped except `country`, a two-letter region code the app sets itself (see country.ts).
  const tags = event.tags as Record<string, unknown> | undefined;
  out.tags = typeof tags?.country === 'string' && /^[A-Z]{2}$/.test(tags.country) ? { country: tags.country } : {};
  if (typeof out.message === 'string') {
    out.message = scrubText(out.message);
  }
  if (out.logentry) {
    out.logentry = { ...out.logentry, message: scrubText(out.logentry.message ?? ''), params: undefined };
  }
  if (out.exception?.values) {
    out.exception = {
      ...out.exception,
      values: out.exception.values.map(v => {
        const next: ExceptionValue = {
          ...v,
          value: typeof v.value === 'string' ? scrubText(v.value) : v.value,
          stacktrace: v.stacktrace ? { ...v.stacktrace, frames: v.stacktrace.frames?.map(scrubFrame) } : v.stacktrace,
        };
        if (v.mechanism) {
          const mechanism = { ...v.mechanism };
          delete mechanism.data;
          next.mechanism = mechanism;
        }
        return next;
      }),
    };
  }
  if (out.threads?.values) {
    out.threads = {
      ...out.threads,
      values: out.threads.values.map(t => ({
        ...t,
        stacktrace: t.stacktrace ? { ...t.stacktrace, frames: t.stacktrace.frames?.map(scrubFrame) } : t.stacktrace,
      })),
    };
  }
  if (out.contexts) {
    const app = out.contexts.app;
    const device = out.contexts.device;
    out.contexts = {
      ...(app ? { app: Object.fromEntries(Object.entries(app).filter(([k]) => APP_KEEP.includes(k))) } : {}),
      ...(out.contexts.os ? { os: { name: out.contexts.os.name, version: out.contexts.os.version } } : {}),
      ...(device ? { device: Object.fromEntries(Object.entries(device).filter(([k]) => DEVICE_KEEP.includes(k))) } : {}),
    };
  }
  return out as T;
}

/** The only performance timing the app records: how long a cold start took, from launch to ready. */
export const ALLOWED_TRANSACTIONS: readonly string[] = ['app.boot'];

interface SpanLike {
  [key: string]: unknown;
}

interface TransactionLike extends ReportEvent {
  transaction?: string;
  spans?: SpanLike[];
  measurements?: unknown;
}

const SPAN_KEEP = ['span_id', 'trace_id', 'parent_span_id', 'op', 'status', 'start_timestamp', 'timestamp', 'origin'];
const TRACE_DATA_KEEP = ['device.tier'];

/**
 * Cleans a timing before it is sent, or drops it (null) if it is not an allowed one. A timing keeps its name,
 * its duration, the phone model and Android version and the phone's speed class ("device.tier"). It never keeps
 * screen names, descriptions, URLs, tags or any other data.
 */
export function scrubTransaction<T extends TransactionLike>(event: T): T | null {
  if (typeof event.transaction !== 'string' || !ALLOWED_TRANSACTIONS.includes(event.transaction)) {
    return null;
  }
  const base = scrubEvent(event) as TransactionLike;
  // scrubEvent drops the trace context, but a timing is not valid without it: take it from the original.
  const trace = event.contexts?.trace;
  const data = (trace?.data ?? {}) as Record<string, unknown>;
  const out: TransactionLike = {
    ...base,
    spans: (base.spans ?? []).map(span => Object.fromEntries(Object.entries(span).filter(([k]) => SPAN_KEEP.includes(k)))),
  };
  if (trace) {
    out.contexts = {
      ...base.contexts,
      trace: {
        ...Object.fromEntries(Object.entries(trace).filter(([k]) => ['trace_id', 'span_id', 'op', 'status', 'origin'].includes(k))),
        data: Object.fromEntries(Object.entries(data).filter(([k]) => k.startsWith('sentry.') || TRACE_DATA_KEEP.includes(k))),
      },
    };
  }
  return out as T;
}

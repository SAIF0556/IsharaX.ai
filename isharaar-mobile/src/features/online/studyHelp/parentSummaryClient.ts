/**
 * AGENT-03 Part B, the parent/teacher weekly practice plan: the phone's side of
 * `POST /v1/study-help/parent-summary` on the learner API.
 *
 * Only aggregate counters and content-pack topic labels are sent: no name, no profile id, no device id, no word
 * the child typed. The server's schema is strict (an unknown key is refused), so the body is rebuilt here from
 * the known fields only. The model key lives on the server, never in the app. Every failure becomes a calm,
 * typed reason; the caller then shows the summary made on the phone instead.
 */
import { failureFor, type SimplifyFailure } from '@/features/online/studyHelp/simplifyClient';

/** The server's limits (`PARENT_SUMMARY_LIMITS` in isharaar-learner-api/src/llm/parentSummary.ts). */
export const PARENT_SUMMARY_LIMITS = {
  bullets: 3,
  bulletMax: 160,
  topicsMax: 5,
  topicMax: 40,
  countMax: 50_000,
  wordsSeenMax: 10_000,
  minutesMax: 7 * 24 * 60,
  gamesMax: 1_000,
} as const;

/** The server's topic label shape: letters (any script, with marks), digits, spaces and light punctuation. */
const TOPIC_LABEL = /^[\p{L}\p{M}\p{N} .,&()/-]+$/u;

/** A topic label the server accepts (after spaces are collapsed and trimmed). */
export function isTopicLabel(label: string): boolean {
  return label.length > 0 && label.length <= PARENT_SUMMARY_LIMITS.topicMax && TOPIC_LABEL.test(label);
}

/** What the phone knows about one learner's week. Counts only. */
export interface ParentSummaryCounters {
  /** The learner's class. */
  grade?: number;
  /** The medium the learner studies in. */
  medium?: 'en' | 'hi';
  /** Signs remembered for three weeks or more (FSRS). */
  masteredCount: number;
  /** Signs ready for a review now. */
  dueCount: number;
  wordsSeen7d: number;
  /** Estimated from answer times. */
  practiceMinutes7d: number;
  gamesPlayed7d?: number;
  /** Content-pack topic labels, hardest first. */
  weakTopics: string[];
}

export interface ParentSummaryRequest extends ParentSummaryCounters {
  /** The language the bullets are written in. */
  lang: 'en' | 'hi';
}

export interface ParentSummaryResult {
  bullets: string[];
  modelUsed: string;
}

export type ParentSummaryFailure = SimplifyFailure;

export type ParentSummaryOutcome =
  | { ok: true; result: ParentSummaryResult }
  | { ok: false; reason: ParentSummaryFailure; retryAfterSeconds?: number };

const count = (value: number, max: number): number => (Number.isFinite(value) ? Math.min(max, Math.max(0, Math.round(value))) : 0);

/** Topic labels as the server wants them: spaces collapsed, valid shape only, no repeats, at most five. */
export function cleanTopicLabels(labels: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of labels) {
    const label = raw.normalize('NFC').replace(/\s+/g, ' ').trim();
    const key = label.toLocaleLowerCase();
    if (!isTopicLabel(label) || seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(label);
    if (out.length === PARENT_SUMMARY_LIMITS.topicsMax) {
      break;
    }
  }
  return out;
}

/**
 * The body that is sent: only the fields the server knows, counts clamped to its limits, and topics cleaned.
 * Built field by field, so nothing else (a name, an id) can ride along from the caller's object.
 */
export function buildParentSummaryRequest(input: ParentSummaryRequest): ParentSummaryRequest {
  const L = PARENT_SUMMARY_LIMITS;
  const out: ParentSummaryRequest = {
    lang: input.lang === 'hi' ? 'hi' : 'en',
    masteredCount: count(input.masteredCount, L.countMax),
    dueCount: count(input.dueCount, L.countMax),
    wordsSeen7d: count(input.wordsSeen7d, L.wordsSeenMax),
    practiceMinutes7d: count(input.practiceMinutes7d, L.minutesMax),
    weakTopics: cleanTopicLabels(input.weakTopics),
  };
  if (input.grade !== undefined && Number.isInteger(input.grade) && input.grade >= 1 && input.grade <= 12) {
    out.grade = input.grade;
  }
  if (input.medium === 'en' || input.medium === 'hi') {
    out.medium = input.medium;
  }
  if (input.gamesPlayed7d !== undefined) {
    out.gamesPlayed7d = count(input.gamesPlayed7d, L.gamesMax);
  }
  return out;
}

/**
 * Words a summary must never use (pressure, blame, diagnosis), as on the server. The server already refuses
 * such answers; this guards bullets made by a model on the phone, which no server checks.
 */
const OFF_TONE = /streak|diagnos|disorder|deficit|disabilit|\blazy\b|falling behind|स्ट्रीक|निदान|विकार|आलसी|पिछड़/i;

/** Exactly three usable bullets (trimmed, cut to the length limit, no repeats, calm), or null. */
export function cleanSummaryBullets(raw: unknown): string[] | null {
  if (!Array.isArray(raw)) {
    return null;
  }
  const seen = new Set<string>();
  const bullets: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') {
      continue;
    }
    // A model sometimes adds its own bullet mark or number; the card draws its own.
    const bullet = item
      .replace(/\s+/g, ' ')
      .replace(/^\s*(?:[-*•·]|\d+[.)])\s*/u, '')
      .trim()
      .slice(0, PARENT_SUMMARY_LIMITS.bulletMax)
      .trim();
    const key = bullet.toLocaleLowerCase();
    if (bullet.length === 0 || seen.has(key)) {
      continue;
    }
    seen.add(key);
    bullets.push(bullet);
  }
  const kept = bullets.slice(0, PARENT_SUMMARY_LIMITS.bullets);
  if (kept.length < PARENT_SUMMARY_LIMITS.bullets || kept.some(bullet => OFF_TONE.test(bullet))) {
    return null;
  }
  return kept;
}

/** Checks the server's answer. Anything malformed is null (the phone's own summary is shown instead). */
export function parseParentSummaryResponse(raw: unknown): ParentSummaryResult | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const r = raw as Record<string, unknown>;
  const bullets = cleanSummaryBullets(r.bullets);
  if (!bullets) {
    return null;
  }
  return { bullets, modelUsed: typeof r.modelUsed === 'string' ? r.modelUsed : '' };
}

/** `send` posts the body with the signed-in session (accountService.parentSummary in the app, a fake in tests). */
export function createParentSummaryClient(send: (body: ParentSummaryRequest) => Promise<unknown>) {
  return async function parentSummary(input: ParentSummaryRequest): Promise<ParentSummaryOutcome> {
    let raw: unknown;
    try {
      raw = await send(buildParentSummaryRequest(input));
    } catch (error) {
      // The server uses the same error codes as Simplify & explain, so the same calm reasons apply.
      return { ok: false, ...failureFor(error) };
    }
    const result = parseParentSummaryResponse(raw);
    return result ? { ok: true, result } : { ok: false, reason: 'error' };
  };
}

export type ParentSummaryFn = ReturnType<typeof createParentSummaryClient>;

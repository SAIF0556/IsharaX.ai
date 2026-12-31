/**
 * AI study help (FRD AGENT-01, AGENT-03 Part B): `POST /v1/study-help/simplify` and
 * `POST /v1/study-help/parent-summary`. Signed-in devices only, behind a kill switch (`AI_STUDY_HELP_ENABLED`), a
 * per-minute limit (app.ts) and a per-account daily cap that both routes share. Personal details are taken out of
 * the text before it leaves, identical requests are answered from a 24-hour cache, and nothing sent is logged. The
 * app treats every failure here as "use the offline help" (word help, or its own template summary).
 */
import { createHash } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { authenticate } from '../guards.ts';
import { AiBusyError, type GeminiRouter } from '../llm/geminiFallback.ts';
import {
  buildParentSummaryPrompt,
  normaliseParentSummaryRequest,
  PARENT_SUMMARY_JSON_SCHEMA,
  ParentSummaryRequestSchema,
  parentSummarySystemInstruction,
  parseParentSummaryAnswer,
  type ParentSummaryRequest,
  type ParentSummaryResponse,
} from '../llm/parentSummary.ts';
import { redactPersonalDetails } from '../llm/redact.ts';
import {
  buildPrompt,
  MODEL_RESPONSE_JSON_SCHEMA,
  parseModelAnswer,
  SimplifyRequestSchema,
  systemInstruction,
  type SimplifyRequest,
  type SimplifyResponse,
} from '../llm/simplify.ts';
import { TtlLruCache } from '../llm/ttlCache.ts';

export const DEFAULT_DAILY_QUOTA_PER_USER = 50;

/** Model calls per account per UTC day. Held in memory: a restart forgives the day, which is acceptable here. */
export class DailyQuota {
  private day = '';
  private readonly used = new Map<string, number>();
  private readonly limit: number;
  private readonly now: () => number;

  constructor(limit: number, now: () => number = Date.now) {
    this.limit = limit;
    this.now = now;
  }

  private roll(): void {
    const today = new Date(this.now()).toISOString().slice(0, 10);
    if (today !== this.day) {
      this.day = today;
      this.used.clear();
    }
  }

  /** Takes one call from today's allowance; false when none is left. */
  tryTake(userId: string): boolean {
    this.roll();
    const n = this.used.get(userId) ?? 0;
    if (n >= this.limit) {
      return false;
    }
    this.used.set(userId, n + 1);
    return true;
  }

  /** Gives back a call that never reached a model. */
  refund(userId: string): void {
    this.roll();
    const n = this.used.get(userId) ?? 0;
    if (n > 0) {
      this.used.set(userId, n - 1);
    }
  }
}

export interface StudyHelpOptions {
  /** The kill switch. Off: every call is refused with `ai_disabled`. */
  enabled: boolean;
  /** null when no API key is configured (also `ai_disabled`). */
  router: GeminiRouter | null;
  dailyQuotaPerUser?: number;
  now?: () => number;
  cacheMaxEntries?: number;
  cacheTtlMs?: number;
}

export interface StudyHelp {
  readonly available: boolean;
  simplify(userId: string, req: SimplifyRequest): Promise<SimplifyResponse>;
  /** AGENT-03 Part B: three calm bullets for a parent or teacher, from aggregate counters only. */
  parentSummary(userId: string, req: ParentSummaryRequest): Promise<ParentSummaryResponse>;
}

function cacheKey(text: string, lang: string, grade: number | undefined): string {
  const normalised = text.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase();
  return `simplify:${createHash('sha256').update(`${normalised}\u0000${lang}\u0000${grade ?? ''}`).digest('hex')}`;
}

/** Same counters, same topics in the same order, same language: same summary. Topic case does not matter. */
function parentSummaryCacheKey(req: ParentSummaryRequest): string {
  const fields = [
    req.lang,
    req.grade ?? '',
    req.medium ?? '',
    req.masteredCount,
    req.dueCount,
    req.wordsSeen7d,
    req.practiceMinutes7d,
    req.gamesPlayed7d ?? '',
    ...req.weakTopics.map(topic => topic.toLocaleLowerCase()),
  ];
  return `parent-summary:${createHash('sha256').update(fields.join('\u0000')).digest('hex')}`;
}

type CachedAnswer = SimplifyResponse | ParentSummaryResponse;

interface ModelInput {
  system: string;
  prompt: string;
  responseSchema: unknown;
}

const disabled = () => new HttpError(503, 'ai_disabled', 'AI study help is not turned on');

export function createStudyHelp(options: StudyHelpOptions): StudyHelp {
  const now = options.now ?? Date.now;
  const router = options.enabled ? options.router : null;
  const quota = new DailyQuota(options.dailyQuotaPerUser ?? DEFAULT_DAILY_QUOTA_PER_USER, now);
  // One cache for both routes. Keys start with the route's name, so a key only ever holds that route's answer.
  const cache = new TtlLruCache<CachedAnswer>({
    maxEntries: options.cacheMaxEntries ?? 2000,
    ttlMs: options.cacheTtlMs ?? 24 * 60 * 60_000,
    now,
  });

  /**
   * The shared path of every route: the cache, then today's allowance, then the model (a malformed answer is asked
   * for once more, then given up on). `toResponse` checks the model's text and returns null when it is unusable.
   */
  async function answer<R extends CachedAnswer>(
    userId: string,
    key: string,
    input: ModelInput,
    toResponse: (text: string, model: string) => R | null,
  ): Promise<R> {
    if (!router) {
      throw disabled();
    }
    const cached = cache.get(key);
    if (cached) {
      return cached as R;
    }
    if (!quota.tryTake(userId)) {
      throw new HttpError(429, 'ai_quota_exceeded', "Today's AI help is used up. It comes back tomorrow.");
    }
    for (let attempt = 0; attempt < 2; attempt++) {
      let result;
      try {
        result = await router.generate(input);
      } catch (error) {
        if (error instanceof AiBusyError) {
          if (attempt === 0) {
            quota.refund(userId);
          }
          throw new HttpError(503, 'ai_busy', 'AI help is busy. Try again soon.', {
            retryAfterSeconds: Math.max(1, Math.ceil(error.retryAfterMs / 1000)),
          });
        }
        throw error;
      }
      const response = toResponse(result.text, result.model);
      if (response) {
        cache.set(key, response);
        return response;
      }
    }
    throw new HttpError(502, 'ai_bad_output', 'AI help sent an answer that could not be used');
  }

  return {
    available: router !== null,
    async simplify(userId, req) {
      if (!router) {
        throw disabled();
      }
      const text = redactPersonalDetails(req.text).text;
      const input = {
        system: systemInstruction(req.lang),
        prompt: buildPrompt({ ...req, text }),
        responseSchema: MODEL_RESPONSE_JSON_SCHEMA,
      };
      return answer<SimplifyResponse>(userId, cacheKey(text, req.lang, req.grade), input, (modelText, model) => {
        const parsed = parseModelAnswer(modelText);
        return parsed ? { ...parsed, modelUsed: model } : null;
      });
    },
    async parentSummary(userId, req) {
      if (!router) {
        throw disabled();
      }
      const clean = normaliseParentSummaryRequest(req);
      const input = {
        system: parentSummarySystemInstruction(clean.lang),
        prompt: buildParentSummaryPrompt(clean),
        responseSchema: PARENT_SUMMARY_JSON_SCHEMA,
      };
      return answer<ParentSummaryResponse>(userId, parentSummaryCacheKey(clean), input, (modelText, model) => {
        const bullets = parseParentSummaryAnswer(modelText);
        return bullets ? { bullets, modelUsed: model } : null;
      });
    },
  };
}

export function registerStudyHelpRoutes(app: FastifyInstance, ctx: Ctx, studyHelp: StudyHelp): void {
  app.post('/v1/study-help/simplify', async (req, reply) => {
    const { user } = await authenticate(req, ctx);
    if (!studyHelp.available) {
      throw disabled();
    }
    const body = parse(SimplifyRequestSchema, req.body);
    const result = await studyHelp.simplify(user.id, body);
    return reply.header('cache-control', 'no-store').send(result);
  });

  // AGENT-03 Part B: aggregate counters in, three bullets out. Same order: sign-in, kill switch, then validation.
  app.post('/v1/study-help/parent-summary', async (req, reply) => {
    const { user } = await authenticate(req, ctx);
    if (!studyHelp.available) {
      throw disabled();
    }
    const body = parse(ParentSummaryRequestSchema, req.body);
    const result = await studyHelp.parentSummary(user.id, body);
    return reply.header('cache-control', 'no-store').send(result);
  });
}

/**
 * AI study help (FRD AGENT-01): `POST /v1/study-help/simplify`. Signed-in devices only, behind a kill switch
 * (`AI_STUDY_HELP_ENABLED`), a per-minute limit (app.ts) and a per-account daily cap. Personal details are taken
 * out of the text before it leaves, identical requests are answered from a 24-hour cache, and the text is never
 * logged. The app treats every failure here as "use the offline word help".
 */
import { createHash } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { authenticate } from '../guards.ts';
import { AiBusyError, type GeminiRouter } from '../llm/geminiFallback.ts';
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
}

function cacheKey(text: string, lang: string, grade: number | undefined): string {
  const normalised = text.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase();
  return createHash('sha256').update(`${normalised}\u0000${lang}\u0000${grade ?? ''}`).digest('hex');
}

const disabled = () => new HttpError(503, 'ai_disabled', 'AI study help is not turned on');

export function createStudyHelp(options: StudyHelpOptions): StudyHelp {
  const now = options.now ?? Date.now;
  const router = options.enabled ? options.router : null;
  const quota = new DailyQuota(options.dailyQuotaPerUser ?? DEFAULT_DAILY_QUOTA_PER_USER, now);
  const cache = new TtlLruCache<SimplifyResponse>({
    maxEntries: options.cacheMaxEntries ?? 2000,
    ttlMs: options.cacheTtlMs ?? 24 * 60 * 60_000,
    now,
  });

  return {
    available: router !== null,
    async simplify(userId, req) {
      if (!router) {
        throw disabled();
      }
      const text = redactPersonalDetails(req.text).text;
      const key = cacheKey(text, req.lang, req.grade);
      const cached = cache.get(key);
      if (cached) {
        return cached;
      }
      if (!quota.tryTake(userId)) {
        throw new HttpError(429, 'ai_quota_exceeded', "Today's AI help is used up. It comes back tomorrow.");
      }
      const input = {
        system: systemInstruction(req.lang),
        prompt: buildPrompt({ ...req, text }),
        responseSchema: MODEL_RESPONSE_JSON_SCHEMA,
      };
      // A malformed answer is asked for once more, then given up on.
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
        const answer = parseModelAnswer(result.text);
        if (answer) {
          const response: SimplifyResponse = { ...answer, modelUsed: result.model };
          cache.set(key, response);
          return response;
        }
      }
      throw new HttpError(502, 'ai_bad_output', 'AI help sent an answer that could not be used');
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
}

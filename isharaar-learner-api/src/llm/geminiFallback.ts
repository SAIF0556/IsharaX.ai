/**
 * A small router over Gemini models (FRD AGENT-01 §3.3): try the best model first, and when one is out of quota
 * or overloaded, rest it for as long as Google asks and use the next one. The network call itself is injected
 * (`Generate`), so this file never loads the SDK: see geminiSdk.ts for the real one, and tests for fakes.
 *
 * Nothing here logs prompts or answers: they may hold a learner's textbook text.
 */

export type ThinkingLevelName = 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH';

export interface GenerateRequest {
  model: string;
  system: string;
  prompt: string;
  maxOutputTokens: number;
  thinkingLevel?: ThinkingLevelName;
  /** A JSON Schema for the answer. The answer is always requested as JSON. */
  responseSchema?: unknown;
}

/** One model call. Resolves with the answer's text; rejects with the SDK's error (or any error) on failure. */
export type Generate = (req: GenerateRequest) => Promise<string>;

export interface Tier {
  model: string;
  thinkingLevel?: ThinkingLevelName;
  maxOutputTokens: number;
}

export const DEFAULT_TIERS: readonly Tier[] = [
  { model: 'gemini-4-hydrogen', thinkingLevel: 'MEDIUM', maxOutputTokens: 2048 },
  { model: 'gemini-3.8-flash', thinkingLevel: 'LOW', maxOutputTokens: 1536 },
  { model: 'gemini-3.5-flash-lite', maxOutputTokens: 1024 },
];

/** Every tier is resting or failed. `retryAfterMs` is when the soonest one may be tried again. */
export class AiBusyError extends Error {
  readonly retryAfterMs: number;
  constructor(retryAfterMs: number) {
    super('Every AI model is busy right now');
    this.name = 'AiBusyError';
    this.retryAfterMs = retryAfterMs;
  }
}

export interface RouterResult {
  text: string;
  model: string;
}

export interface GeminiRouter {
  generate(input: { system: string; prompt: string; responseSchema?: unknown }): Promise<RouterResult>;
  /** For tests and diagnostics: models resting now, and until when (epoch ms). */
  cooldowns(): ReadonlyMap<string, number>;
}

export interface RouterOptions {
  generate: Generate;
  tiers?: readonly Tier[];
  now?: () => number;
  /** How long a model rests after a quota error that names no retry time. */
  defaultCooldownMs?: number;
  /** What to tell the caller when every tier failed for reasons other than quota. */
  failureRetryMs?: number;
}

function messageOf(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return typeof error === 'string' ? error : '';
}

function statusOf(error: unknown): number | undefined {
  const status = (error as { status?: unknown } | null)?.status;
  return typeof status === 'number' ? status : undefined;
}

/** A quota, rate-limit or overload answer: the model is fine, it just cannot take more right now. */
export function isQuotaError(error: unknown): boolean {
  const status = statusOf(error);
  if (status === 429 || status === 503) {
    return true;
  }
  return /RESOURCE_EXHAUSTED|quota|rate[ -]?limit|UNAVAILABLE|overloaded/i.test(messageOf(error));
}

/**
 * How long Google asked us to wait, in ms, or null if it did not say. Reads both the human text
 * ("Please retry in 33.5s", "retry in 800ms") and the structured RetryInfo (`"retryDelay": "33s"`).
 */
export function parseRetryDelayMs(error: unknown): number | null {
  const message = messageOf(error);
  const structured = /"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/.exec(message);
  if (structured?.[1]) {
    return Math.ceil(Number(structured[1]) * 1000);
  }
  const text = /retry in\s+(\d+(?:\.\d+)?)\s*(ms|s)\b/i.exec(message);
  if (text?.[1]) {
    const value = Number(text[1]);
    return Math.ceil(text[2]?.toLowerCase() === 'ms' ? value : value * 1000);
  }
  return null;
}

export function createGeminiRouter(options: RouterOptions): GeminiRouter {
  const tiers = options.tiers ?? DEFAULT_TIERS;
  const now = options.now ?? Date.now;
  const defaultCooldownMs = options.defaultCooldownMs ?? 60_000;
  const failureRetryMs = options.failureRetryMs ?? 30_000;
  const restingUntil = new Map<string, number>();

  return {
    async generate({ system, prompt, responseSchema }) {
      let failedOtherwise = false;
      for (const tier of tiers) {
        const until = restingUntil.get(tier.model);
        if (until !== undefined) {
          if (until > now()) {
            continue;
          }
          restingUntil.delete(tier.model);
        }
        try {
          const text = await options.generate({
            model: tier.model,
            system,
            prompt,
            maxOutputTokens: tier.maxOutputTokens,
            ...(tier.thinkingLevel ? { thinkingLevel: tier.thinkingLevel } : {}),
            ...(responseSchema === undefined ? {} : { responseSchema }),
          });
          return { text, model: tier.model };
        } catch (error) {
          if (isQuotaError(error)) {
            restingUntil.set(tier.model, now() + (parseRetryDelayMs(error) ?? defaultCooldownMs));
          } else {
            // A bad request, a timeout, a network fault: this tier failed, the next one may not.
            failedOtherwise = true;
          }
        }
      }
      const t = now();
      const waits = tiers.map(tier => (restingUntil.get(tier.model) ?? t) - t).filter(ms => ms > 0);
      const soonest = waits.length > 0 ? Math.min(...waits) : failureRetryMs;
      throw new AiBusyError(failedOtherwise ? Math.min(soonest, failureRetryMs) : soonest);
    },
    cooldowns: () => new Map(restingUntil),
  };
}

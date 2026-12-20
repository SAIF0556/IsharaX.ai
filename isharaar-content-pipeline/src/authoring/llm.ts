/**
 * Model backends for the build-time authoring agents (FRD AGENT-04: Hindi gloss candidates, chapter game
 * drafts, explainer topics). Everything they produce is a draft for people to review; nothing here ships.
 *
 *  - `claude` (default without a key): the local `claude` CLI, as Picture Meaning uses it. No API key.
 *  - `gemini`: Google's REST `generateContent` with `GEMINI_API_KEY`, JSON output. No SDK dependency.
 *
 * Both are a `Complete` (prompt in, text out). Limits surface as `RateLimited`, so `withPatience` waits them out.
 */
import { claudeCli, RateLimited, type Complete } from '../picturemeaning/llm.ts';

export type Backend = 'claude' | 'gemini';
export const BACKENDS: readonly Backend[] = ['claude', 'gemini'];

export const DEFAULT_MODELS: Record<Backend, string> = { claude: 'sonnet', gemini: 'gemini-3.8-flash' };

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

/** `--backend` wins; otherwise Gemini when a key is set, else the claude CLI. */
export function pickBackend(requested: string | undefined, env: NodeJS.ProcessEnv = process.env): Backend {
  if (requested !== undefined && requested !== '') {
    const found = BACKENDS.find((b) => b === requested);
    if (!found) throw new Error(`--backend must be one of ${BACKENDS.join(', ')}`);
    return found;
  }
  return env.GEMINI_API_KEY ? 'gemini' : 'claude';
}

export interface GeminiOptions {
  apiKey: string;
  model: string;
  fetch?: typeof fetch;
  timeoutMs?: number;
  /** Includes thinking tokens on Gemini 3+ models, so it is generous. */
  maxOutputTokens?: number;
}

/** True for answers that mean "slow down": the caller waits and retries instead of failing. */
export function isGeminiLimit(status: number, body: string): boolean {
  return status === 429 || status === 503 || /RESOURCE_EXHAUSTED|quota|overloaded/i.test(body);
}

export function geminiRest(opts: GeminiOptions): Complete {
  const doFetch = opts.fetch ?? fetch;
  return async (prompt) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), opts.timeoutMs ?? 300_000);
    let status: number;
    let text: string;
    try {
      const res = await doFetch(`${GEMINI_URL}/${encodeURIComponent(opts.model)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': opts.apiKey },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            maxOutputTokens: opts.maxOutputTokens ?? 16_384,
          },
        }),
        signal: controller.signal,
      });
      status = res.status;
      text = await res.text();
    } finally {
      clearTimeout(timer);
    }
    if (status < 200 || status >= 300) {
      if (isGeminiLimit(status, text)) throw new RateLimited(`gemini ${status}: ${text.slice(0, 200)}`);
      throw new Error(`gemini failed (${status}): ${text.slice(0, 300)}`);
    }
    const parsed = JSON.parse(text) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: unknown; thought?: unknown }> } }>;
    };
    const parts = parsed.candidates?.[0]?.content?.parts ?? [];
    const answer = parts
      .filter((p) => p.thought !== true && typeof p.text === 'string')
      .map((p) => p.text as string)
      .join('');
    if (!answer) throw new Error('gemini sent an empty answer');
    return answer;
  };
}

export interface CompleteChoice {
  complete: Complete;
  backend: Backend;
  model: string;
}

/** The backend and model for a command's `--backend` / `--model` options. */
export function completeFor(
  options: { backend?: string; model?: string },
  env: NodeJS.ProcessEnv = process.env,
): CompleteChoice {
  const backend = pickBackend(options.backend, env);
  const model = options.model || DEFAULT_MODELS[backend];
  if (backend === 'gemini') {
    const apiKey = env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('--backend gemini needs GEMINI_API_KEY');
    return { backend, model, complete: geminiRest({ apiKey, model }) };
  }
  return { backend, model, complete: claudeCli({ model }) };
}

/**
 * The JSON value in a model reply: the whole reply, or the first fenced or bracketed block in it.
 * Returns undefined when there is none, so callers can re-ask instead of crashing.
 */
export function extractJson(reply: string): unknown {
  const attempts: string[] = [reply.trim()];
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(reply);
  if (fenced?.[1]) attempts.push(fenced[1].trim());
  const start = reply.search(/[[{]/);
  if (start >= 0) {
    const close = reply[start] === '[' ? ']' : '}';
    const end = reply.lastIndexOf(close);
    if (end > start) attempts.push(reply.slice(start, end + 1));
  }
  for (const candidate of attempts) {
    try {
      return JSON.parse(candidate) as unknown;
    } catch {
      // try the next shape
    }
  }
  return undefined;
}

/**
 * topic + source text → verified storyboard.
 *
 * The model proposes; verifyStoryboard decides. When the checker rejects a proposal, its exact
 * reasons go back to the model for another try (bounded). Nothing unverified leaves this module.
 */
import Anthropic from '@anthropic-ai/sdk';
import { verifyStoryboard, type ResolvedStoryboard } from '../verify/storyboard.ts';
import { groundingProblems } from './grounding.ts';
import { repairMessage, SYSTEM_PROMPT, userMessage, type SourceText } from './prompt.ts';

export const MODEL = 'claude-opus-5-5';
/** $ per million tokens for MODEL (cached pricing table; update if the model changes). */
const PRICE_IN = 4;
const PRICE_OUT = 20;

type Msg = { role: 'user' | 'assistant'; content: string };
export interface LlmClient {
  create(params: { model: string; max_tokens: number; system: string; messages: Msg[] }): Promise<{
    content: { type: string; text?: string }[];
    usage: { input_tokens: number; output_tokens: number };
    stop_reason?: string | null;
  }>;
}

/** Adapts the real SDK client to the small interface above (which tests can fake). */
export function fromAnthropic(client: Anthropic): LlmClient {
  return {
    create: (p) => client.messages.create({ ...p, stream: false }) as never,
  };
}

export interface GenerateRequest {
  topic: string;
  subject: 'maths' | 'physics' | 'chemistry' | 'biology';
  classLevel: number;
  sources: SourceText[];
}

export interface GenerateOptions {
  maxAttempts?: number;
}

export type GenerateResult =
  | { ok: true; storyboard: ResolvedStoryboard; proposal: unknown; attempts: number; costUsd: number }
  | {
      ok: false;
      reason: 'rejected' | 'refused' | 'declined' | 'malformed' | 'truncated';
      problems: string[];
      attempts: number;
      costUsd: number;
    };

/** Pulls the JSON object out of a reply even if the model wrapped it in a code fence or prose. */
export function extractJson(text: string): unknown {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('no JSON object in the reply');
  return JSON.parse(text.slice(start, end + 1));
}

export async function generateStoryboard(
  llm: LlmClient,
  req: GenerateRequest,
  { maxAttempts = 3 }: GenerateOptions = {},
): Promise<GenerateResult> {
  const messages: Msg[] = [{ role: 'user', content: userMessage(req) }];
  let cost = 0;
  let problems: string[] = [];
  let reason: 'rejected' | 'malformed' = 'rejected';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let res;
    try {
      res = await llm.create({ model: MODEL, max_tokens: 16000, system: SYSTEM_PROMPT, messages });
    } catch (error) {
      throw Object.assign(error instanceof Error ? error : new Error(String(error)), { costUsd: cost });
    }
    cost += (res.usage.input_tokens * PRICE_IN + res.usage.output_tokens * PRICE_OUT) / 1_000_000;
    const done = (
      r: Omit<Extract<GenerateResult, { ok: false }>, 'attempts' | 'costUsd' | 'ok'>,
    ): GenerateResult => ({
      ok: false,
      ...r,
      attempts: attempt,
      costUsd: cost,
    });

    // Safety classifiers can decline; a retry of the same request would not change that.
    if (res.stop_reason === 'refusal')
      return done({ reason: 'refused', problems: ['the model declined the request'] });
    if (res.stop_reason === 'max_tokens')
      return done({ reason: 'truncated', problems: ['reply hit max_tokens'] });

    const text = res.content.map((b) => (b.type === 'text' ? (b.text ?? '') : '')).join('');
    let parsed: unknown;
    try {
      parsed = extractJson(text);
    } catch (e) {
      reason = 'malformed';
      problems = [`reply was not valid JSON: ${(e as Error).message}`];
    }

    if (parsed !== undefined) {
      const declined = (parsed as { error?: unknown }).error;
      if (typeof declined === 'string') return done({ reason: 'declined', problems: [declined] });
      const verified = verifyStoryboard(parsed);
      if (verified.ok) {
        const grounding = groundingProblems(verified.storyboard, req.sources);
        if (grounding.length === 0)
          return {
            ok: true,
            storyboard: verified.storyboard,
            proposal: parsed,
            attempts: attempt,
            costUsd: cost,
          };
        reason = 'rejected';
        problems = grounding;
      } else {
        reason = 'rejected';
        problems = verified.problems;
      }
    }

    const repair = repairMessage(problems);
    if (text.trim() === '') {
      const last = messages.at(-1);
      if (last?.role === 'user') {
        last.content = `${last.content}\n\n${repair}`;
      } else {
        messages.push({ role: 'user', content: repair });
      }
    } else {
      messages.push({ role: 'assistant', content: text }, { role: 'user', content: repair });
    }
  }
  return { ok: false, reason, problems, attempts: maxAttempts, costUsd: cost };
}

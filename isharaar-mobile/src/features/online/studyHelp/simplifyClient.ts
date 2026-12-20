/**
 * AGENT-01 "Simplify & explain": the phone's side of `POST /v1/study-help/simplify` on the learner API.
 *
 * Only the sentence, its language and optional class/subject/known words are sent: no name, no profile
 * id, no photo. The model key lives on the server, never in the app. Every failure becomes a calm,
 * typed reason so the Sentence screen keeps its offline word help and shows a short message.
 */
import { AccountError } from '@/features/online/account/accountService';

export interface SimplifyRequest {
  text: string;
  lang: 'en' | 'hi';
  grade?: number;
  subject?: string;
  /** Words already on screen, so the model prefers signs the learner can watch. */
  knownWords?: string[];
}

export interface SimplifyKeyTerm {
  term: string;
  signSynonyms: string[];
  glossHint: string;
}

export interface SimplifyResult {
  simpleLines: string[];
  keyTerms: SimplifyKeyTerm[];
  visualExample: string;
  modelUsed: string;
}

export type SimplifyFailure = 'offline' | 'not-signed-in' | 'busy' | 'quota' | 'disabled' | 'error';

export type SimplifyOutcome =
  | { ok: true; result: SimplifyResult }
  | { ok: false; reason: SimplifyFailure; retryAfterSeconds?: number };

/** Server-side limits (zod schema), applied here too so a long OCR paragraph is cut, not rejected. */
export const SIMPLIFY_LIMITS = { textMax: 800, knownWordsMax: 50, wordMax: 40, subjectMax: 40 } as const;

export function buildRequest(input: SimplifyRequest): SimplifyRequest {
  const text = input.text.replace(/\s+/g, ' ').trim().slice(0, SIMPLIFY_LIMITS.textMax);
  const out: SimplifyRequest = { text, lang: input.lang };
  if (input.grade !== undefined && Number.isInteger(input.grade) && input.grade >= 1 && input.grade <= 12) {
    out.grade = input.grade;
  }
  const subject = input.subject?.trim();
  if (subject) {
    out.subject = subject.slice(0, SIMPLIFY_LIMITS.subjectMax);
  }
  if (input.knownWords && input.knownWords.length > 0) {
    out.knownWords = [...new Set(input.knownWords.map(w => w.trim()).filter(w => w.length > 0 && w.length <= SIMPLIFY_LIMITS.wordMax))].slice(
      0,
      SIMPLIFY_LIMITS.knownWordsMax,
    );
  }
  return out;
}

const isString = (v: unknown): v is string => typeof v === 'string';

function strings(v: unknown, max: number, each: number): string[] | null {
  if (!Array.isArray(v)) {
    return null;
  }
  return v
    .filter(isString)
    .map(s => s.trim().slice(0, each))
    .filter(s => s.length > 0)
    .slice(0, max);
}

/** Checks the server's answer. Anything malformed is null (shown as "couldn't make it simpler"). */
export function parseSimplifyResponse(raw: unknown): SimplifyResult | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const r = raw as Record<string, unknown>;
  const simpleLines = strings(r.simpleLines, 4, 120);
  if (!simpleLines || simpleLines.length === 0) {
    return null;
  }
  const keyTerms: SimplifyKeyTerm[] = [];
  if (Array.isArray(r.keyTerms)) {
    for (const item of r.keyTerms.slice(0, 8)) {
      if (!item || typeof item !== 'object') {
        continue;
      }
      const k = item as Record<string, unknown>;
      const term = isString(k.term) ? k.term.trim().slice(0, 40) : '';
      if (!term) {
        continue;
      }
      keyTerms.push({
        term,
        signSynonyms: strings(k.signSynonyms, 4, 40) ?? [],
        glossHint: isString(k.glossHint) ? k.glossHint.trim().slice(0, 80) : '',
      });
    }
  }
  return {
    simpleLines,
    keyTerms,
    visualExample: isString(r.visualExample) ? r.visualExample.trim().slice(0, 160) : '',
    modelUsed: isString(r.modelUsed) ? r.modelUsed : '',
  };
}

/** Maps an account/API failure to what the card says. */
export function failureFor(error: unknown): { reason: SimplifyFailure; retryAfterSeconds?: number } {
  if (!(error instanceof AccountError)) {
    return { reason: 'error' };
  }
  if (error.reason === 'offline') {
    return { reason: 'offline' };
  }
  if (error.reason === 'not-signed-in') {
    return { reason: 'not-signed-in' };
  }
  const code = error.api?.code;
  const wait = error.api?.extra.retryAfterSeconds;
  const retryAfterSeconds = typeof wait === 'number' ? wait : undefined;
  switch (code) {
    case 'ai_busy':
    case 'rate_limited':
      return { reason: 'busy', retryAfterSeconds };
    case 'ai_quota_exceeded':
      return { reason: 'quota' };
    case 'ai_disabled':
      return { reason: 'disabled' };
    default:
      return { reason: 'error' };
  }
}

/** `send` posts the body with the signed-in session (accountService.simplify in the app, a fake in tests). */
export function createSimplifyClient(send: (body: SimplifyRequest) => Promise<unknown>) {
  return async function simplify(input: SimplifyRequest): Promise<SimplifyOutcome> {
    const body = buildRequest(input);
    if (body.text.length < 3) {
      return { ok: false, reason: 'error' };
    }
    let raw: unknown;
    try {
      raw = await send(body);
    } catch (error) {
      return { ok: false, ...failureFor(error) };
    }
    const result = parseSimplifyResponse(raw);
    return result ? { ok: true, result } : { ok: false, reason: 'error' };
  };
}

export type SimplifyFn = ReturnType<typeof createSimplifyClient>;

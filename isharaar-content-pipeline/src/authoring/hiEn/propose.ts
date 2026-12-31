/**
 * Steps 2 and 3 of `topics:enrich-hi-en`: ask a model, in batches, for English meanings of Hindi words, then keep
 * only meanings that are English sign titles. Each word's answer (an empty one too) is appended to a JSONL cache
 * as soon as its batch returns, keyed by the prompt version, so a re-run asks only what is missing. The cache
 * holds the model's words before the title filter, so a newer library.db re-filters without new calls.
 */
import { appendJsonl, readJsonl } from '../cache.ts';
import { extractJson } from '../llm.ts';
import { withPatience, type Complete } from '../../picturemeaning/llm.ts';

/** Bump when the prompt changes meaning: cached answers under an older version are asked again. */
export const PROMPT_VERSION = 1;
export const MAX_CANDIDATES = 3;

export interface WordAnswer {
  key: string;
  word: string;
  /** What the model proposed, cleaned and best first, before the title filter. Empty = no meaning. */
  english: string[];
  prompt: number;
  backend: string;
  model: string;
  at: string;
}

export const cacheKey = (word: string): string => `v${PROMPT_VERSION}:${word}`;

export function buildPrompt(words: readonly string[]): string {
  return [
    'You help build an Indian Sign Language dictionary for deaf children who read Hindi-medium school textbooks (NCERT, Classes 1 to 10).',
    'Each numbered item below is one Hindi word as printed in those textbooks. It may be inflected (plural, oblique case, a verb form), and some items are damaged by PDF text extraction.',
    `For EACH item give up to ${MAX_CANDIDATES} simple, common English words or short phrases, best first, that a sign dictionary for children would use as the title of the sign for that meaning. Use base forms: a singular noun, a plain verb without "to", a plain adjective. Lower case.`,
    'Give an EMPTY list when the item is not a real Hindi word, is garbled extraction (OCR garbage), is a proper noun (the name of a person, place, book or brand), or has no everyday meaning a sign could show.',
    'Prefer the meaning the word has in a school textbook. A wrong meaning teaches the wrong sign: an empty list is better than a guess.',
    'Reply with ONE JSON array and nothing else, one object per item, in order:',
    '[{"i":1,"hindi":"<the item exactly as given>","english":["...","..."]},{"i":2,"hindi":"...","english":[]}]',
    '',
    'Items:',
    ...words.map((w, i) => `${i + 1}. ${w}`),
  ].join('\n');
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

/** Lower case, single spaces, no surrounding quotes or full stop; strings only, deduped, at most 3. */
export function cleanCandidates(raw: readonly unknown[]): string[] {
  const out: string[] = [];
  for (const c of raw) {
    if (typeof c !== 'string') continue;
    const s = c
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/^["'“”‘’\s]+|["'“”‘’.\s]+$/g, '');
    if (s && !out.includes(s)) out.push(s);
  }
  return out.slice(0, MAX_CANDIDATES);
}

/**
 * The answers in one batch reply, by word. A word is missing from the result when its item is absent, its
 * `english` is not a list, or the Hindi it echoes is not the word asked (a shifted reply): it is asked again on
 * the next run rather than stored wrong. A reply with no JSON at all gives an empty map.
 */
export function parseReply(reply: string, words: readonly string[]): Map<string, string[]> {
  const data = extractJson(reply);
  const items: unknown[] = Array.isArray(data)
    ? data
    : isObj(data)
      ? ((Object.values(data).find(Array.isArray) as unknown[] | undefined) ?? [])
      : [];
  const out = new Map<string, string[]>();
  for (const it of items) {
    if (!isObj(it) || typeof it.i !== 'number' || !Number.isInteger(it.i)) continue;
    const word = words[it.i - 1];
    if (word === undefined || out.has(word) || !Array.isArray(it.english)) continue;
    if (typeof it.hindi === 'string' && it.hindi.normalize('NFC').trim() !== word) continue;
    out.set(word, cleanCandidates(it.english as unknown[]));
  }
  return out;
}

/** The sign title a candidate names, matched in lower case as `parseGenerated` does ("to run" → "run"). */
export function signTitle(candidate: string, titles: ReadonlySet<string>): string | undefined {
  const c = candidate.toLowerCase().trim();
  if (titles.has(c)) return c;
  const bare = c.replace(/^to /, '').replace(/^(a|an|the) /, '');
  return titles.has(bare) ? bare : undefined;
}

/** A word's candidates that are English sign titles, best first, deduped. */
export function keptTitles(english: readonly string[], titles: ReadonlySet<string>): string[] {
  const out: string[] = [];
  for (const c of english) {
    const t = signTitle(c, titles);
    if (t !== undefined && !out.includes(t)) out.push(t);
  }
  return out;
}

export interface ProposeOptions {
  complete: Complete;
  backend: string;
  model: string;
  cacheFile: string;
  batchSize?: number;
  concurrency?: number;
  log?: (m: string) => void;
  sleep?: (ms: number) => Promise<void>;
}

export interface ProposeResult {
  answers: Map<string, WordAnswer>;
  /** Words answered from the cache / by the model in this run / still without a usable answer. */
  cached: number;
  fresh: number;
  unanswered: number;
  batches: number;
}

function positiveInt(n: number, name: string): number {
  if (!Number.isSafeInteger(n) || n < 1) throw new Error(`${name} must be a positive integer, got ${n}`);
  return n;
}

export async function proposeAll(words: readonly string[], opts: ProposeOptions): Promise<ProposeResult> {
  const size = positiveInt(opts.batchSize ?? 40, '--batch');
  const concurrency = positiveInt(opts.concurrency ?? 3, '--concurrency');
  const cache = await readJsonl<WordAnswer>(opts.cacheFile);
  const answers = new Map<string, WordAnswer>();
  const pending: string[] = [];
  for (const w of words) {
    const hit = cache.get(cacheKey(w));
    if (hit && Array.isArray(hit.english)) answers.set(w, hit);
    else pending.push(w);
  }
  const batches: string[][] = [];
  for (let i = 0; i < pending.length; i += size) batches.push(pending.slice(i, i + size));
  const result: ProposeResult = {
    answers,
    cached: answers.size,
    fresh: 0,
    unanswered: 0,
    batches: batches.length,
  };
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < batches.length) {
      const n = next++;
      const batch = batches[n] as string[];
      const reply = await withPatience(() => opts.complete(buildPrompt(batch)), {
        log: opts.log,
        sleep: opts.sleep,
      }).catch((e: unknown) => {
        opts.log?.(`batch ${n + 1} failed: ${e instanceof Error ? e.message : String(e)}`);
        return '';
      });
      const parsed = parseReply(reply, batch);
      const at = new Date().toISOString();
      for (const word of batch) {
        const english = parsed.get(word);
        if (!english) {
          result.unanswered++;
          continue;
        }
        const row: WordAnswer = {
          key: cacheKey(word),
          word,
          english,
          prompt: PROMPT_VERSION,
          backend: opts.backend,
          model: opts.model,
          at,
        };
        await appendJsonl(opts.cacheFile, row);
        answers.set(word, row);
        result.fresh++;
      }
      if (parsed.size < batch.length)
        opts.log?.(
          `batch ${n + 1}: ${batch.length - parsed.size} of ${batch.length} words had no usable answer (asked again next run)`,
        );
      done += batch.length;
      opts.log?.(`${done}/${pending.length} words asked`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, batches.length) }, worker));
  return result;
}

/**
 * Stage 3 and 4: sentence to scene JSON (LLM, closed vocabulary) and validation. The schema and vocabulary are the
 * app's own (`isharaar-mobile/src/lineart/figure/schema.ts`), vendored verbatim into `vendor/schema.ts` and pinned by a test, so what the pipeline
 * accepts is exactly what the app can draw. Anything else fails closed and is recorded with what was missing,
 * which is how the figure library backlog is discovered (technical document, 4.4 and 5.3).
 */
import { createHash } from 'node:crypto';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  ACTIONS,
  ANIMALS,
  ANIMAL_ACTIONS,
  FIGURES,
  HELD_OBJECTS,
  MANNERS,
  MAX_SAYS,
  OBJECTS,
  PLACES,
  RECIPIENTS,
  TENSES,
  TRANSFER_VERBS,
  WORD_ROLES,
  validateScene,
  type AnyScene,
} from './vendor/schema.ts';
import type { Complete } from './llm.ts';
import { withPatience } from './llm.ts';
import { sentenceKey, type BookSentence } from './sentences.ts';

export const PROMPT_VERSION = 8;

export const NEED_KINDS = [
  'verb',
  'noun',
  'figure',
  'adjective',
  'adverb',
  'tense',
  'structure',
  'other',
] as const;
export type NeedKind = (typeof NEED_KINDS)[number];
export interface Need {
  kind: NeedKind;
  word: string;
}

export type Outcome =
  | { status: 'scene'; scene: AnyScene }
  | { status: 'unsupported'; reason: string; needs: Need[] }
  | { status: 'invalid'; reason: string };

export interface Entry {
  key: string;
  text: string;
  outcome: Outcome;
  model: string;
  vocab: string;
  prompt: number;
  at: string;
}

/** Fingerprint of the closed vocabulary: an `unsupported` result is only reused while it still matches. */
export const vocabHash = (): string =>
  createHash('sha256')
    .update(
      JSON.stringify([
        FIGURES,
        ANIMALS,
        ACTIONS,
        MANNERS,
        TENSES,
        HELD_OBJECTS,
        PLACES,
        OBJECTS,
        RECIPIENTS,
        TRANSFER_VERBS,
        WORD_ROLES,
      ]),
    )
    .digest('hex')
    .slice(0, 10);

const q = (xs: readonly string[]) => xs.map((x) => `"${x}"`).join(', ');

export function buildBatchPrompt(sentences: string[]): string {
  return [
    'You turn English sentences from a Class 2 textbook into scenes for a line-art animation that helps deaf children understand them.',
    'For EACH numbered sentence give one result. Reply with ONE JSON array and nothing else: [{"i":1,...},{"i":2,...}].',
    '',
    'A drawable result is {"i":N,"scene":S}. S is one of two kinds:',
    `1. A figure doing an action: {"actor":{"figure":${q([...FIGURES, ...ANIMALS])},"name":"<the subject word as printed>","count":1, 2 or 3 (optional)},"action":${q(ACTIONS)},"aspect":"ongoing","manner":${q(MANNERS)} or null,"tense":${q(TENSES)},"negated":true (optional),"says":"<quoted words>" (only with say, optional),"object":${q(HELD_OBJECTS)} (optional),"place":${q(PLACES)} (optional),"wordMap":[...]}`,
    `2. A figure sending an object to another: {"kind":"transfer","agent":{"figure":${q(FIGURES)},"name":"<subject word>"},"verb":${q(TRANSFER_VERBS)},"object":${q(OBJECTS)},"recipient":{"figure":${q(RECIPIENTS)}},"wordMap":[...]}`,
    `wordMap lists printed words that trigger the picture: {"word":"<as printed>","role":one of ${q(WORD_ROLES)}}.`,
    'Use ONLY values from these lists. Never invent one, never approximate (do not map "hop" to "jump" unless it is the same action; do not map "go" or "come" to "walk" when a place or direction is the point of the sentence).',
    'Figures: "boy" for a boy, a man or a male name or "he"; "girl" for a girl, a woman, a female name or "she"; "child" for "I", "you", "we" (one person standing for the speaker), "a child", "someone", or any person whose gender is not clear from the sentence (use "child" rather than guessing a gender). Never use a figure for an animal or a thing; if the subject is a group, an animal or a thing the sentence is unsupported (needs figure).',
    '"tense" is when the sentence happens: "past" (walked, was walking), "present" (walks, is walking, walk), "future" (will walk). The picture shows the action only, so draw a sentence only if it is just one figure doing one listed action (an adverb or a place that changes the meaning is a need, not a drawable detail). A held or eaten object is not drawn: for "eat" the picture shows eating food in general, which is fine for "She ate a mango" but not for a sentence about a specific thing being the point.',
    '"object" and "place" are optional. Actions: "hold" means literally holding, carrying, taking or picking up the object in the hand (took a glass, holds a flower, brought a bag); it is NOT possession ("I have a red bicycle", "She has a ball") and not putting, keeping or using. "throw" needs an object (Jeet threw the ball); if the sentence names who receives it, it is unsupported unless it is the transfer scene. "eat" may have an object: "banana", or "food" for any other food (She ate a mango). "hold" and "throw" REQUIRE an object from the list; if the object is not in the list the sentence is unsupported (needs that noun).',
    '"place" is only for "walk" or "run" TO a place from the list (Suresh went to school: walk, place school, tense past). A place with any other meaning (in, on, under, from, at the place, the place as the subject) is unsupported. Map synonyms only when they are the same thing (a "classroom" is not a "school").',
    `Animals: ${q(ANIMALS)} are for exactly those animals (a plural subject such as "dogs" is count 2). They can only do ${q(ANIMAL_ACTIONS)}; a horse cannot sit; animals cannot hold or throw. Any other animal (monkey, cow, snake, bird...) is unsupported (needs that figure). "trot" is "walk" with manner "fast"; "leap" is "jump". "sat on the mat" is an animal "sit" with place "mat"; a mat is ONLY for a sitting animal.`,
    '"count": a pair or group doing the SAME single action together. 2 for "X and Y", "both", "the two"; 3 for "they", "everybody", "the children", "we", "all of us", or any larger group. Use "child" as the figure when the group is mixed or unclear, "girl" or "boy" when all are. Draw it only if everyone does the same one action; if they do different things, or the sentence is about what they feel, think or say, it is unsupported. "I" and "you" are count 1.',
    '"negated": true when the sentence says the action did NOT happen ("does not run", "did not see", "never jumps", "cannot run"): the picture then shows the action with a cross over it. Take the tense from the auxiliary ("did not" is past, "will not" is future). A sentence with "no", "nobody" or "nothing" as the subject or object, or a negation that does not apply to the action itself, is unsupported.',
    `"say" covers said, says, speak, spoke, shout, shouted, ask, asked, tell, told, call: the figure talks and a speech bubble is drawn. If the sentence quotes the words, set "says" to those exact words, copied from the sentence, at most ${MAX_SAYS} characters ("Good!" said Ava: says "Good!"). If the quotation is longer, or the sentence names who is spoken to (said to a cow), or the content of the speech is the point, it is unsupported. With no quotation (Jeet spoke loudly) leave "says" out.`,
    '"go", "went", "come", "came" TO a place from the list is "walk" with that place (A new boy came to our school: walk, place school, tense past). Without a listed place they are unsupported.',
    '',
    'Otherwise: {"i":N,"unsupported":true,"reason":"<short reason>","needs":[{"kind":one of ' +
      q(NEED_KINDS) +
      ',"word":"<lower-case lemma, e.g. eat, ball, girl>"}]}.',
    '"needs" lists what the library would need to draw this sentence: each missing verb, noun, figure, etc. An abstract sentence, a rule, an instruction or an idiom needs {"kind":"structure","word":"abstract"} (or "instruction", "idiom", "multi-clause", "question", "negation").',
    'A wrong picture is worse than none.',
    '',
    'Sentences:',
    ...sentences.map((s, i) => `${i + 1}. ${JSON.stringify(s)}`),
  ].join('\n');
}

/** Quoted words for a bubble: no quote marks and no trailing comma or colon from the sentence's punctuation. */
export const cleanQuote = (raw: string): string =>
  raw
    .trim()
    .replace(/^["'“”‘’]+|["'“”‘’]+$/g, '')
    .replace(/[,;:\s]+$/, '')
    .trim();

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

function readNeeds(raw: unknown): Need[] {
  if (!Array.isArray(raw)) return [];
  const out: Need[] = [];
  for (const n of raw) {
    if (!isObj(n) || typeof n.word !== 'string') continue;
    const kind = (NEED_KINDS as readonly string[]).includes(String(n.kind)) ? (n.kind as NeedKind) : 'other';
    out.push({ kind, word: n.word.toLowerCase().trim().slice(0, 40) });
  }
  return out.slice(0, 6);
}

/** Parse one batch reply into an outcome per input sentence (by index); missing items are `invalid`. */
export function parseBatch(raw: string, sentences: string[]): Outcome[] {
  const start = raw.indexOf('[');
  const end = raw.lastIndexOf(']');
  let items: unknown[] = [];
  if (start >= 0 && end > start) {
    try {
      const data: unknown = JSON.parse(raw.slice(start, end + 1));
      if (Array.isArray(data)) items = data;
    } catch {
      items = [];
    }
  }
  const byIndex = new Map<number, Record<string, unknown>>();
  for (const it of items) if (isObj(it) && Number.isInteger(it.i)) byIndex.set(it.i as number, it);
  return sentences.map((sentence, idx): Outcome => {
    const it = byIndex.get(idx + 1);
    if (!it) return { status: 'invalid', reason: 'missing-in-reply' };
    if (it.unsupported === true) {
      return {
        status: 'unsupported',
        reason: typeof it.reason === 'string' ? it.reason.slice(0, 160) : 'unsupported',
        needs: readNeeds(it.needs),
      };
    }
    if (!isObj(it.scene)) return { status: 'invalid', reason: 'no-scene' };
    // The scene always carries the sentence as given, whatever the model echoed back.
    // The engine only draws looping actions, so aspect is always "ongoing"; the model's value carries no meaning (it often says null).
    const aspect = it.scene.kind === 'transfer' ? {} : { aspect: 'ongoing' };
    const says = typeof it.scene.says === 'string' ? { says: cleanQuote(it.scene.says) } : {};
    const v = validateScene({ ...it.scene, ...aspect, ...says, text: sentence });
    if (!v.ok) return { status: 'invalid', reason: `invalid: ${v.reason}` };
    // Quoted words go into the picture, so they must really be in the sentence (the model must not invent text).
    if ('says' in v.scene && v.scene.says && !sentence.toLowerCase().includes(v.scene.says.toLowerCase())) {
      return { status: 'invalid', reason: 'says-not-in-sentence' };
    }
    return { status: 'scene', scene: v.scene };
  });
}

// ---------------------------------------------------------------------------------------------
// Cache: an append-only JSONL file, last entry per key wins. Safe to interrupt and resume.
// ---------------------------------------------------------------------------------------------

export async function readCache(file: string): Promise<Map<string, Entry>> {
  const out = new Map<string, Entry>();
  let text: string;
  try {
    text = await readFile(file, 'utf8');
  } catch {
    return out;
  }
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try {
      const e = JSON.parse(line) as Entry;
      if (e.key) out.set(e.key, e);
    } catch {
      /* a torn last line from an interrupted run: ignore */
    }
  }
  return out;
}

/** Is a cached entry still good under the current vocabulary and prompt? */
export function reusable(e: Entry | undefined, vocab = vocabHash()): boolean {
  if (!e) return false;
  if (e.outcome.status === 'scene') {
    const scene = e.outcome.scene;
    // Still drawable: keep. Quoted words that were stored before the quote cleaning existed are asked again.
    if ('says' in scene && scene.says !== undefined && scene.says !== cleanQuote(scene.says)) return false;
    return validateScene(scene).ok;
  }
  if (e.outcome.status === 'unsupported') return e.vocab === vocab && e.prompt === PROMPT_VERSION;
  return false; // invalid replies are retried
}

export interface RunOptions {
  complete: Complete;
  model: string;
  cacheFile: string;
  batchSize?: number;
  concurrency?: number;
  limit?: number;
  log?: (m: string) => void;
  sleep?: (ms: number) => Promise<void>;
}

export interface RunResult {
  attempted: number;
  scenes: number;
  unsupported: number;
  invalid: number;
  skippedCached: number;
}

export async function extractAll(sentences: BookSentence[], opts: RunOptions): Promise<RunResult> {
  const size = opts.batchSize ?? 12;
  const concurrency = opts.concurrency ?? 3;
  if (!Number.isSafeInteger(size) || size < 1) {
    throw new Error(`batchSize must be a positive integer, got ${size}`);
  }
  if (!Number.isSafeInteger(concurrency) || concurrency < 1) {
    throw new Error(`concurrency must be a positive integer, got ${concurrency}`);
  }
  if (opts.limit !== undefined && (!Number.isSafeInteger(opts.limit) || opts.limit < 0)) {
    throw new Error(`limit must be a non-negative integer, got ${opts.limit}`);
  }
  const cache = await readCache(opts.cacheFile);
  const vocab = vocabHash();
  const pending = sentences
    .filter((s) => !reusable(cache.get(s.key), vocab))
    .slice(0, opts.limit ?? Infinity);
  const result: RunResult = {
    attempted: pending.length,
    scenes: 0,
    unsupported: 0,
    invalid: 0,
    skippedCached: sentences.length - pending.length,
  };
  const batches: BookSentence[][] = [];
  for (let i = 0; i < pending.length; i += size) batches.push(pending.slice(i, i + size));
  await mkdir(path.dirname(opts.cacheFile), { recursive: true });
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < batches.length) {
      const batch = batches[next++] as BookSentence[];
      const texts = batch.map((s) => s.text);
      const reply = await withPatience(() => opts.complete(buildBatchPrompt(texts)), {
        log: opts.log,
        sleep: opts.sleep,
      }).catch((e: unknown) => {
        opts.log?.(`batch failed: ${e instanceof Error ? e.message : String(e)}`);
        return '';
      });
      const outcomes = parseBatch(reply, texts);
      const at = new Date().toISOString();
      const lines = batch.map((s, i) => {
        const outcome = outcomes[i] as Outcome;
        result[
          outcome.status === 'scene' ? 'scenes' : outcome.status === 'unsupported' ? 'unsupported' : 'invalid'
        ] += 1;
        const entry: Entry = {
          key: s.key || sentenceKey(s.text),
          text: s.text,
          outcome,
          model: opts.model,
          vocab,
          prompt: PROMPT_VERSION,
          at,
        };
        return JSON.stringify(entry);
      });
      await appendFile(opts.cacheFile, `${lines.join('\n')}\n`);
      done += batch.length;
      opts.log?.(`${done}/${pending.length} sentences`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(opts.concurrency ?? 3, batches.length) }, worker));
  return result;
}

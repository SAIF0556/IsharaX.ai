/**
 * `curriculum:draft-games`, one chapter at a time: chapter text -> prompt -> model -> check against the app's
 * rules -> one repair round for what failed -> drop what still fails (with its reasons) -> draft files.
 *
 * Model replies are cached in `<out>/cache.jsonl`, keyed by the prompt with PROMPT_VERSION, backend and model.
 * Everything after a reply is worked out again from it, so a re-run makes no model call for work already done,
 * and a run stopped between a draft and its repair resumes at the repair. `force` ignores the cache.
 *
 * Drafts never go into isharaar-mobile: a person copies a reviewed draft there by hand.
 */
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { withPatience, type Complete } from '../../picturemeaning/llm.ts';
import { AUTHORING_WORK, appendJsonl, readJsonl } from '../cache.ts';
import { buildDraftPrompt, buildRepairPrompt, PROMPT_VERSION, readGames } from './prompt.ts';
import { renderReview, renderTs, type DraftMeta } from './render.ts';
import {
  chapterNotes,
  chapterTopicId,
  checkGames,
  type AuthoredKind,
  type ChapterGame,
  type ChapterGames,
  type CheckContext,
  type Failure,
  type Subject,
} from './schema.ts';
import { loadChapterSources, TEXT_BUDGET, type ChapterSource } from './source.ts';

export const DEFAULT_OUT = path.join(AUTHORING_WORK, 'chapter-games');
export const CACHE_FILE = 'cache.jsonl';

export interface DraftOptions {
  textbooks: string;
  klass: number;
  subject: Subject;
  chapters: readonly number[];
  kinds: readonly AuthoredKind[];
  rounds: number;
  out: string;
  force: boolean;
  complete: Complete;
  backend: string;
  model: string;
  log?: (message: string) => void;
  sleep?: (ms: number) => Promise<void>;
  now?: () => Date;
  /** Called as each chapter finishes, so a long run reports as it goes. */
  onSummary?: (summary: ChapterSummary) => void;
}

/** One model reply. */
export interface CacheRow {
  key: string;
  topicId: string;
  stage: 'draft' | 'repair';
  promptVersion: number;
  backend: string;
  model: string;
  reply: string;
  at: string;
}

export interface ChapterSummary {
  topicId: string;
  status: 'drafted' | 'skipped' | 'failed';
  reason?: string;
  kept: number;
  dropped: number;
  games: string[];
  droppedGames: Array<Omit<Failure, 'game'>>;
  /** A repair round was asked for (something failed the first check). */
  repaired: boolean;
  backend: string;
  model: string;
  promptVersion: number;
  /** Where the replies came from: all from the cache, all fresh, some of each, or no model call at all. */
  cache: 'cached' | 'fresh' | 'mixed' | 'none';
  calls: { fresh: number; cached: number };
  notes: string[];
  files?: { json: string; ts: string; review: string };
}

export const cacheKey = (topicId: string, stage: string, backend: string, model: string, prompt: string) =>
  `${topicId}|games-v${PROMPT_VERSION}|${backend}/${model}|${stage}|${createHash('sha256').update(prompt).digest('hex').slice(0, 16)}`;

/** Refuses an output folder inside the app: drafts are for review, never shipped by a script. */
export function assertOutsideApp(out: string): void {
  if (path.resolve(out).split(path.sep).includes('isharaar-mobile')) {
    throw new Error(
      `--out ${out} is inside isharaar-mobile: drafts never go into the app (copy a reviewed draft by hand)`,
    );
  }
}

const NO_JSON = 'the reply had no JSON {"games":[...]}';

/** The first reply's games: what passed, and what failed, including each asked kind that did not come back. */
function firstCheck(reply: string, ctx: CheckContext & { kinds: readonly AuthoredKind[] }) {
  const raws = readGames(reply);
  if (!raws) {
    return {
      kept: [] as ChapterGame[],
      failed: ctx.kinds.map((kind): Failure => ({ id: null, kind, reasons: [NO_JSON] })),
    };
  }
  const { kept, failed } = checkGames(raws, ctx);
  const seen = new Set<string | null>([...kept.map((g) => g.kind), ...failed.map((f) => f.kind)]);
  for (const kind of ctx.kinds) {
    if (!seen.has(kind)) failed.push({ id: null, kind, reasons: ['the reply had no game of this kind'] });
  }
  return { kept, failed };
}

const idAndKind = (raw: unknown): { id: string | null; kind: string | null } => {
  const o = typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  return { id: typeof o.id === 'string' ? o.id : null, kind: typeof o.kind === 'string' ? o.kind : null };
};

/** First-round failures the repair reply did not answer (matched by id, else by kind): dropped as they were. */
function unanswered(failed: readonly Failure[], repairRaws: readonly unknown[] | undefined): Failure[] {
  const answers = (repairRaws ?? []).map(idAndKind);
  const used = new Set<number>();
  const take = (match: (a: { id: string | null; kind: string | null }) => boolean): boolean => {
    const i = answers.findIndex((a, j) => !used.has(j) && match(a));
    if (i >= 0) used.add(i);
    return i >= 0;
  };
  const byId = failed.map((f) => f.id !== null && take((a) => a.id === f.id));
  const note = repairRaws ? 'no fixed version came back in the repair reply' : `the repair reply: ${NO_JSON}`;
  return failed
    .filter((f, i) => !byId[i] && !take((a) => a.kind !== null && a.kind === f.kind))
    .map((f) => ({ ...f, reasons: [...f.reasons, note] }));
}

function sourceNotes(source: ChapterSource): string[] {
  const notes: string[] = [];
  if (source.en?.trimmed) {
    notes.push(
      `The English-medium text was cut to ${TEXT_BUDGET.en} characters for the prompt: the end of the chapter is not covered.`,
    );
  }
  if (source.hi?.trimmed) {
    notes.push(
      `The Hindi-medium text was cut to ${TEXT_BUDGET.hi} characters for the prompt: check the Hindi terms of the later sections.`,
    );
  }
  if (!source.hi && source.subject !== 'english') {
    notes.push(
      `No Hindi-medium text (${source.missing.hi ?? 'none'}): the Hindi is the model's own; check every term against the Hindi book.`,
    );
  }
  return notes;
}

const cacheLabel = (c: { fresh: number; cached: number }): ChapterSummary['cache'] =>
  c.fresh + c.cached === 0 ? 'none' : c.fresh === 0 ? 'cached' : c.cached === 0 ? 'fresh' : 'mixed';

export async function draftGames(opts: DraftOptions): Promise<ChapterSummary[]> {
  assertOutsideApp(opts.out);
  const log = opts.log ?? (() => {});
  const now = opts.now ?? (() => new Date());
  const cacheFile = path.join(opts.out, CACHE_FILE);
  const cache = opts.force ? new Map<string, CacheRow>() : await readJsonl<CacheRow>(cacheFile);
  const sources = await loadChapterSources(opts.textbooks, opts.klass, opts.subject, opts.chapters);
  const summaries: ChapterSummary[] = [];

  for (const n of opts.chapters) {
    const topicId = chapterTopicId(opts.klass, opts.subject, n);
    const calls = { fresh: 0, cached: 0 };
    const base: ChapterSummary = {
      topicId,
      status: 'failed',
      kept: 0,
      dropped: 0,
      games: [],
      droppedGames: [],
      repaired: false,
      backend: opts.backend,
      model: opts.model,
      promptVersion: PROMPT_VERSION,
      cache: 'none',
      calls,
      notes: [],
    };

    const ask = async (prompt: string, stage: CacheRow['stage']): Promise<string> => {
      const key = cacheKey(topicId, stage, opts.backend, opts.model, prompt);
      const hit = cache.get(key);
      if (hit) {
        calls.cached += 1;
        return hit.reply;
      }
      log(`${topicId}: asking ${opts.backend} ${opts.model} (${stage})`);
      const reply = await withPatience(() => opts.complete(prompt), { log, sleep: opts.sleep });
      const row: CacheRow = {
        key,
        topicId,
        stage,
        promptVersion: PROMPT_VERSION,
        backend: opts.backend,
        model: opts.model,
        reply,
        at: now().toISOString(),
      };
      await appendJsonl(cacheFile, row);
      cache.set(key, row);
      calls.fresh += 1;
      return reply;
    };

    let summary: ChapterSummary;
    try {
      summary = await draftChapter(n, sources.get(n), ask, base, opts, now);
    } catch (e) {
      summary = { ...base, status: 'failed', reason: e instanceof Error ? e.message : String(e) };
    }
    summary.cache = cacheLabel(calls);
    if (summary.reason) log(`${topicId}: ${summary.status}: ${summary.reason}`);
    opts.onSummary?.(summary);
    summaries.push(summary);
  }
  return summaries;
}

async function draftChapter(
  n: number,
  source: ChapterSource | undefined,
  ask: (prompt: string, stage: CacheRow['stage']) => Promise<string>,
  base: ChapterSummary,
  opts: DraftOptions,
  now: () => Date,
): Promise<ChapterSummary> {
  const { klass, subject, kinds, rounds } = opts;
  if (!source) {
    return { ...base, reason: `chapter ${n} of Class ${klass} ${subject} is not in the textbook manifest` };
  }
  // The Hindi book has no English-medium edition, so its own text is the source; every other subject needs
  // the English-medium chapter.
  const primary = subject === 'hindi' ? 'hi' : 'en';
  if (!source[primary]) {
    const label = primary === 'en' ? 'English' : 'Hindi';
    return {
      ...base,
      status: 'skipped',
      reason: `no ${label}-medium text: ${source.missing[primary] ?? 'none'}`,
    };
  }

  const ctx = { subject, chapter: n, kinds };
  const input = { source, kinds, rounds };
  const draftPrompt = buildDraftPrompt(input);
  const first = firstCheck(await ask(draftPrompt, 'draft'), ctx);
  let kept = first.kept;
  let dropped: Failure[] = [];
  if (first.failed.length > 0) {
    const taken = kept.map((g) => g.id);
    const reply = await ask(buildRepairPrompt(draftPrompt, input, first.failed, taken), 'repair');
    const raws = readGames(reply);
    const second = checkGames(raws ?? [], { ...ctx, taken });
    kept = [...kept, ...second.kept];
    dropped = [...second.failed, ...unanswered(first.failed, raws)];
  }
  kept.sort((a, b) => kinds.indexOf(a.kind) - kinds.indexOf(b.kind));

  const chapter: ChapterGames = { klass, subject, chapter: n, topicId: base.topicId, games: kept };
  const notes = [...chapterNotes(kept, rounds), ...sourceNotes(source)];
  const meta: DraftMeta = {
    promptVersion: PROMPT_VERSION,
    backend: opts.backend,
    model: opts.model,
    date: now().toISOString().slice(0, 10),
  };
  const dir = path.join(opts.out, `class${klass}`, subject);
  const files = {
    json: path.join(dir, `ch${n}.json`),
    ts: path.join(dir, `ch${n}.ts`),
    review: path.join(dir, `ch${n}.review.md`),
  };
  const sources = {
    ...(source.en ? { en: `${source.en.book}/${source.en.file}` } : {}),
    ...(source.hi ? { hi: `${source.hi.book}/${source.hi.file}` } : {}),
  };
  await mkdir(dir, { recursive: true });
  await writeFile(files.json, `${JSON.stringify(chapter, null, 2)}\n`);
  await writeFile(files.ts, renderTs(chapter, meta));
  await writeFile(files.review, renderReview({ chapter, dropped, notes, sources, meta }));

  return {
    ...base,
    status: 'drafted',
    kept: kept.length,
    dropped: dropped.length,
    games: kept.map((g) => g.id),
    droppedGames: dropped.map(({ game: _game, ...rest }) => rest),
    repaired: first.failed.length > 0,
    notes,
    files,
  };
}

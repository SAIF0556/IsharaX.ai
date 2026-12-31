/**
 * `topics:enrich-hi-en` end to end (FRD AGENT-04): unreached Hindi textbook words → model meanings → English sign
 * titles → a draft TSV and review file under the out folder. Reads library.db, the textbooks and the generated
 * TSVs; writes only the out folder, and refuses an out folder inside data/, the generated TSVs or the app.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Complete } from '../../picturemeaning/llm.ts';
import { PROMPT_VERSION, proposeAll } from './propose.ts';
import { buildDraft, candidatesTsv, reviewMarkdown } from './report.ts';
import { gatherWords, loadKnown, selectWords } from './words.ts';

export interface EnrichOptions {
  library: string;
  textbooks: string;
  /** Folder of generated `english<TAB>hindi` TSVs; its Hindi side counts as known. */
  generated?: string;
  classes: ReadonlySet<number>;
  /** As given, for the review header. */
  classesSpec: string;
  minCount: number;
  limit?: number;
  batchSize: number;
  concurrency?: number;
  complete: Complete;
  backend: string;
  model: string;
  name: string;
  out: string;
  log?: (m: string) => void;
  sleep?: (ms: number) => Promise<void>;
}

export interface EnrichSummary {
  name: string;
  backend: string;
  model: string;
  prompt: number;
  chapters: number;
  tokens: number;
  unreachedWords: number;
  wordsScanned: number;
  cached: number;
  fresh: number;
  unanswered: number;
  candidates: number;
  wordsWithCandidates: number;
  wordsWithoutCandidates: number;
  files: { tsv: string; review: string; cache: string };
}

const inside = (child: string, parent: string): boolean => {
  const rel = path.relative(path.resolve(parent), path.resolve(child));
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
};

/** Drafts never land where they would be imported or shipped without a review. */
export function assertDraftFolder(out: string, generated?: string): void {
  const forbidden = [
    path.resolve('data'),
    path.resolve('../isharaar-mobile'),
    ...(generated ? [generated] : []),
  ];
  const hit = forbidden.find((f) => inside(out, f));
  if (hit)
    throw new Error(`--out ${out} is inside ${hit}: drafts must stay out of data/, the TSVs and the app`);
}

export async function enrichHiEn(o: EnrichOptions): Promise<EnrichSummary> {
  assertDraftFolder(o.out, o.generated);
  for (const [flag, n] of [
    ['--min-count', o.minCount],
    ['--batch', o.batchSize],
    ['--concurrency', o.concurrency ?? 1],
  ] as const)
    if (!Number.isSafeInteger(n) || n < 1) throw new Error(`${flag} must be a positive integer, got ${n}`);
  if (o.limit !== undefined && (!Number.isSafeInteger(o.limit) || o.limit < 0))
    throw new Error(`--limit must be a non-negative integer, got ${o.limit}`);
  const known = await loadKnown(o.library, o.generated);
  o.log?.(
    `known Hindi: ${known.hindi.size} spellings (${known.sources.hindiTitles} sign titles, ${known.sources.hiEn} lib_hi_en, ${known.sources.generated} generated); ${known.titles.size} English sign titles`,
  );
  const gathered = await gatherWords(o.textbooks, { classes: o.classes, known });
  const words = selectWords(gathered.words, o.minCount, o.limit);
  o.log?.(
    `${gathered.chapters} Hindi chapters, ${gathered.tokens} words: ${gathered.words.length} distinct unreached, ${words.length} selected`,
  );
  const files = {
    tsv: path.join(o.out, 'candidates.tsv'),
    review: path.join(o.out, 'review.md'),
    cache: path.join(o.out, 'cache.jsonl'),
  };
  const proposed = await proposeAll(
    words.map((w) => w.word),
    {
      complete: o.complete,
      backend: o.backend,
      model: o.model,
      cacheFile: files.cache,
      batchSize: o.batchSize,
      concurrency: o.concurrency,
      log: o.log,
      sleep: o.sleep,
    },
  );
  const draft = buildDraft(words, proposed.answers, known.titles);
  await mkdir(o.out, { recursive: true });
  await writeFile(files.tsv, candidatesTsv(draft.rows));
  await writeFile(
    files.review,
    reviewMarkdown(draft, {
      name: o.name,
      backend: o.backend,
      model: o.model,
      prompt: PROMPT_VERSION,
      classes: o.classesSpec,
      minCount: o.minCount,
      generatedDir: o.generated,
      date: new Date().toISOString().slice(0, 10),
    }),
  );
  return {
    name: o.name,
    backend: o.backend,
    model: o.model,
    prompt: PROMPT_VERSION,
    chapters: gathered.chapters,
    tokens: gathered.tokens,
    unreachedWords: gathered.words.length,
    wordsScanned: words.length,
    cached: proposed.cached,
    fresh: proposed.fresh,
    unanswered: proposed.unanswered,
    candidates: draft.rows.length,
    wordsWithCandidates: new Set(draft.rows.map((r) => r.word.word)).size,
    wordsWithoutCandidates: draft.without.length,
    files,
  };
}

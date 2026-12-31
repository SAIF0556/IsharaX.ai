/**
 * CLI for the Hindi gloss authoring agent (FRD AGENT-04). Drafts only: it never writes library.db, data/ or the app.
 *
 *   topics:enrich-hi-en --library <library.db> [--textbooks .local/textbooks] [--generated data/hi-en-generated]
 *       [--classes 1-10] [--min-count 2] [--limit N] [--batch 40] [--concurrency 3]
 *       [--backend claude|gemini] [--model M] [--name default] [--out .local/authoring/hi-en/<name>]
 *
 * Writes `<out>/candidates.tsv` (`english<TAB>hindi`, the data/hi-en-generated format), `<out>/review.md` and the
 * resumable model cache `<out>/cache.jsonl`, then prints a JSON summary.
 */
/* eslint-disable no-console -- a CLI prints its results */
import path from 'node:path';
import type { Command } from '../../cli/commands.ts';
import { AUTHORING_WORK } from '../cache.ts';
import { completeFor } from '../llm.ts';
import { enrichHiEn, type EnrichOptions } from './enrich.ts';
import { parseClasses } from './words.ts';

type Values = Record<string, string | boolean | string[] | undefined>;
const opt = (v: Values, k: string): string | undefined =>
  typeof v[k] === 'string' && v[k] !== '' ? v[k] : undefined;

function count(v: Values, k: string, fallback?: number): number | undefined {
  const raw = opt(v, k);
  if (raw === undefined) return fallback;
  const n = Number(raw);
  if (!Number.isSafeInteger(n) || n < 0) throw new Error(`--${k} must be a non-negative integer`);
  return n;
}

/** Everything but the model, from the command line; exported for tests. */
export function enrichOptionsFrom(
  v: Values,
): Omit<EnrichOptions, 'complete' | 'backend' | 'model' | 'log' | 'sleep'> {
  const library = opt(v, 'library');
  if (!library) throw new Error('--library <library.db> is required');
  const name = opt(v, 'name') ?? 'default';
  const classesSpec = opt(v, 'classes') ?? '1-10';
  return {
    library,
    textbooks: opt(v, 'textbooks') ?? '.local/textbooks',
    generated: opt(v, 'generated') ?? 'data/hi-en-generated',
    classes: parseClasses(classesSpec),
    classesSpec,
    minCount: count(v, 'min-count', 2) as number,
    limit: count(v, 'limit'),
    batchSize: count(v, 'batch', 40) as number,
    concurrency: count(v, 'concurrency'),
    name,
    out: opt(v, 'out') ?? path.join(AUTHORING_WORK, 'hi-en', name),
  };
}

export const HI_EN_COMMANDS: Record<string, Command> = {
  'topics:enrich-hi-en': {
    summary:
      'Draft English sign-title candidates for Hindi textbook words no sign reaches yet (AGENT-04; review file only, never library.db)',
    options: {
      library: { type: 'string' },
      textbooks: { type: 'string' },
      generated: { type: 'string' },
      classes: { type: 'string' },
      'min-count': { type: 'string' },
      limit: { type: 'string' },
      batch: { type: 'string' },
      concurrency: { type: 'string' },
      backend: { type: 'string' },
      model: { type: 'string' },
      name: { type: 'string' },
      out: { type: 'string' },
    },
    async run(values) {
      const options = enrichOptionsFrom(values);
      const { complete, backend, model } = completeFor({
        backend: opt(values, 'backend'),
        model: opt(values, 'model'),
      });
      const summary = await enrichHiEn({ ...options, complete, backend, model, log: (m) => console.log(m) });
      console.log(JSON.stringify(summary, null, 2));
      return 0;
    },
  },
};

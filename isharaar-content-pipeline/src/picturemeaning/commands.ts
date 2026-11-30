/**
 * CLI for Picture Meaning (technical document, section 6, Phase 2). Work files live under `.local/picturemeaning/`
 * (git-ignored: they contain textbook sentences, which are copyrighted and never committed).
 *
 *   picturemeaning:analyse --books book-text/class2 [--name class2]   sentences + census report
 *   picturemeaning:extract --name class2 [--model haiku] [--limit N]   LLM extraction via the claude CLI (no API key)
 *   picturemeaning:report  --name class2                               coverage + library backlog
 *   picturemeaning:export  --name class2 --app <extracted.json>        drawable scenes into the app
 */
/* eslint-disable no-console -- a CLI prints its results */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Command } from '../cli/commands.ts';
import { censusMarkdown, runCensus } from './census.ts';
import { extractAll, readCache, type Entry } from './extract.ts';
import { claudeCli } from './llm.ts';
import { coverageMarkdown, exportToApp } from './report.ts';
import { eligible, extractBookSentences, type BookSentence } from './sentences.ts';

const WORK = path.resolve('.local/picturemeaning');
const DEFAULT_APP_FILE = path.resolve('../isharaar-mobile/src/lineart/figure/extracted.json');

type Values = Record<string, string | boolean | string[] | undefined>;
const opt = (v: Values, k: string, d?: string) => (typeof v[k] === 'string' && v[k] !== '' ? v[k] : d);
const files = (name: string) => ({
  sentences: path.join(WORK, name, 'sentences.jsonl'),
  cache: path.join(WORK, name, 'cache.jsonl'),
  reports: path.join(WORK, name, 'reports'),
});

async function loadSentences(name: string): Promise<BookSentence[]> {
  const text = await readFile(files(name).sentences, 'utf8');
  return text
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l) as BookSentence);
}

export const PICTURE_COMMANDS: Record<string, Command> = {
  'picturemeaning:analyse': {
    summary:
      'Clean and split book text into sentences, then write the corpus census (Picture Meaning phase 1)',
    options: { books: { type: 'string' }, name: { type: 'string' } },
    async run(values) {
      const dir = opt(values, 'books');
      if (!dir) throw new Error('--books <folder of .txt files> is required');
      const name = opt(values, 'name', 'default') as string;
      const f = files(name);
      const seen = new Set<string>();
      const all: BookSentence[] = [];
      for (const file of (await readdir(dir))
        .filter((x) => x.endsWith('.txt') && !/(ps|gl|ax)\.txt$/.test(x))
        .sort()) {
        all.push(
          ...extractBookSentences(
            await readFile(path.join(dir, file), 'utf8'),
            file.replace(/\.txt$/, ''),
            seen,
          ),
        );
      }
      await mkdir(f.reports, { recursive: true });
      await writeFile(f.sentences, `${all.map((s) => JSON.stringify(s)).join('\n')}\n`);
      await writeFile(
        path.join(f.reports, 'census.md'),
        censusMarkdown(runCensus(all), `Corpus census: ${name}`),
      );
      console.log(
        `${all.length} sentences (${all.filter((s) => eligible(s.text)).length} eligible). Census: ${path.join(f.reports, 'census.md')}`,
      );
      return 0;
    },
  },

  'picturemeaning:extract': {
    summary: 'Extract scenes with the claude CLI (no API key); cached, resumable, waits out usage limits',
    options: {
      name: { type: 'string' },
      model: { type: 'string' },
      limit: { type: 'string' },
      batch: { type: 'string' },
      concurrency: { type: 'string' },
    },
    async run(values) {
      const name = opt(values, 'name', 'default') as string;
      const model = opt(values, 'model', 'haiku') as string;
      const f = files(name);
      const sentences = (await loadSentences(name)).filter((s) => eligible(s.text));
      const result = await extractAll(sentences, {
        complete: claudeCli({ model }),
        model,
        cacheFile: f.cache,
        limit: opt(values, 'limit') ? Number(opt(values, 'limit')) : undefined,
        batchSize: opt(values, 'batch') ? Number(opt(values, 'batch')) : undefined,
        concurrency: opt(values, 'concurrency') ? Number(opt(values, 'concurrency')) : undefined,
        log: (m) => console.log(m),
      });
      console.log(JSON.stringify(result));
      return 0;
    },
  },

  'picturemeaning:report': {
    summary: 'Write the coverage report and library backlog from the extraction cache',
    options: { name: { type: 'string' } },
    async run(values) {
      const name = opt(values, 'name', 'default') as string;
      const f = files(name);
      const entries: Entry[] = [...(await readCache(f.cache)).values()];
      const out = path.join(f.reports, 'coverage.md');
      await mkdir(f.reports, { recursive: true });
      await writeFile(
        out,
        coverageMarkdown(await loadSentences(name), entries, `Picture Meaning coverage: ${name}`),
      );
      console.log(out);
      return 0;
    },
  },

  'picturemeaning:export': {
    summary: "Write drawable scenes into the app's extracted.json",
    options: { name: { type: 'string' }, app: { type: 'string' } },
    async run(values) {
      const name = opt(values, 'name', 'default') as string;
      const current = new Set((await loadSentences(name)).map((s) => s.key));
      const added = await exportToApp(
        [...(await readCache(files(name).cache)).values()],
        opt(values, 'app', DEFAULT_APP_FILE) as string,
        current,
      );
      console.log(`Added ${added} scene(s).`);
      return 0;
    },
  },
};

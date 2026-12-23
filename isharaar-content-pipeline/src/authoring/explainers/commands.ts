/**
 *   explainers:draft --source-file <chapter.txt> --source-label "NCERT Science Class 7, ch. 2" --class 7
 *                    [--topics 2] [--generate] [--explainers ../isharaar-explainers] [--backend claude|gemini]
 *
 * Plans explainer topics for one chapter (cached), writes plan.json + plan.md under
 * `.local/authoring/explainers/<name>/`, and with --generate hands each topic to isharaar-explainers' own
 * generator + checker (which needs ANTHROPIC_API_KEY or an `ant auth login` profile). Drafts only.
 */
/* eslint-disable no-console -- a CLI prints its results */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Command } from '../../cli/commands.ts';
import { withPatience, type Complete } from '../../picturemeaning/llm.ts';
import { appendJsonl, AUTHORING_WORK, readJsonl } from '../cache.ts';
import { completeFor } from '../llm.ts';
import {
  buildPlanPrompt,
  EXPLAINER_CLASSES,
  generatorArgs,
  parsePlan,
  PLAN_PROMPT_VERSION,
  planMarkdown,
  type PlannedTopic,
} from './plan.ts';

type Values = Record<string, string | boolean | string[] | undefined>;

/** Chapter text sent to the model: enough for a chapter, bounded so one prompt stays cheap. */
export const PLAN_TEXT_BUDGET = 24_000;

interface PlanRow {
  key: string;
  topics: PlannedTopic[];
  dropped: string[];
  model: string;
  backend: string;
}

/** Runs `node <args>` in `cwd`; resolves the exit code. Injected in tests. */
export type RunNode = (args: string[], cwd: string) => Promise<number>;

const runNode: RunNode = (args, cwd) =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, { cwd, stdio: 'inherit' });
    child.on('error', reject);
    child.on('close', (code) => resolve(code ?? 1));
  });

export interface DraftExplainersInput {
  text: string;
  sourceFile: string;
  sourceLabel: string;
  klass: number;
  maxTopics: number;
  name: string;
  out: string;
  complete: Complete;
  model: string;
  backend: string;
  force?: boolean;
  generate?: { explainersDir: string; run?: RunNode };
  log?: (m: string) => void;
}

export interface DraftExplainersResult {
  name: string;
  topics: PlannedTopic[];
  dropped: number;
  cached: boolean;
  generated: Array<{ topic: string; exitCode: number }>;
}

export async function draftExplainers(input: DraftExplainersInput): Promise<DraftExplainersResult> {
  if (!(input.klass >= EXPLAINER_CLASSES.min && input.klass <= EXPLAINER_CLASSES.max)) {
    throw new Error(
      `--class must be ${EXPLAINER_CLASSES.min}-${EXPLAINER_CLASSES.max} (what isharaar-explainers supports)`,
    );
  }
  const text = input.text.slice(0, PLAN_TEXT_BUDGET);
  const key = createHash('sha256')
    .update(
      JSON.stringify([PLAN_PROMPT_VERSION, input.backend, input.model, input.maxTopics, input.klass, text]),
    )
    .digest('hex');
  const cacheFile = path.join(input.out, 'plans.jsonl');
  const cachedRow = input.force ? undefined : (await readJsonl<PlanRow>(cacheFile)).get(key);
  let row: PlanRow;
  if (cachedRow) {
    row = cachedRow;
  } else {
    const prompt = buildPlanPrompt({
      klass: input.klass,
      chapterLabel: input.sourceLabel,
      text,
      maxTopics: input.maxTopics,
    });
    let plan = parsePlan(
      await withPatience(() => input.complete(prompt), { log: input.log }),
      input.maxTopics,
    );
    if (!plan) {
      // One more try with the format restated; a second miss is an error the caller sees.
      const again = `${prompt}\n\nYour last reply was not valid JSON. Reply with the JSON object only.`;
      plan = parsePlan(await withPatience(() => input.complete(again), { log: input.log }), input.maxTopics);
    }
    if (!plan) throw new Error('the model did not return a topic plan in JSON (twice)');
    row = { key, ...plan, model: input.model, backend: input.backend };
    await appendJsonl(cacheFile, row);
  }

  const dir = path.join(input.out, input.name);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'plan.json'),
    `${JSON.stringify(
      {
        status: 'draft',
        reviewStatus: 'unreviewed',
        source: input.sourceLabel,
        classLevel: input.klass,
        model: row.model,
        backend: row.backend,
        topics: row.topics,
      },
      null,
      2,
    )}\n`,
  );
  await writeFile(path.join(dir, 'plan.md'), planMarkdown(input.sourceLabel, row.topics, row.dropped));

  const generated: DraftExplainersResult['generated'] = [];
  if (input.generate) {
    const run = input.generate.run ?? runNode;
    const storyboards = path.resolve(dir, 'storyboards');
    for (const topic of row.topics) {
      input.log?.(`generating storyboard: ${topic.topic}`);
      const args = generatorArgs(
        topic,
        input.klass,
        input.sourceLabel,
        path.resolve(input.sourceFile),
        storyboards,
      );
      generated.push({ topic: topic.topic, exitCode: await run(args, input.generate.explainersDir) });
    }
  }
  return {
    name: input.name,
    topics: row.topics,
    dropped: row.dropped.length,
    cached: Boolean(cachedRow),
    generated,
  };
}

const str = (v: Values, k: string): string | undefined =>
  typeof v[k] === 'string' && v[k] !== '' ? v[k] : undefined;

export const EXPLAINER_COMMANDS: Record<string, Command> = {
  'explainers:draft': {
    summary:
      'Plan explainer topics for one chapter (drafts); --generate hands them to isharaar-explainers’ generator',
    options: {
      'source-file': { type: 'string' },
      'source-label': { type: 'string' },
      class: { type: 'string' },
      topics: { type: 'string' },
      name: { type: 'string' },
      out: { type: 'string' },
      generate: { type: 'boolean' },
      explainers: { type: 'string' },
      backend: { type: 'string' },
      model: { type: 'string' },
      force: { type: 'boolean' },
    },
    async run(values) {
      const sourceFile = str(values, 'source-file');
      const sourceLabel = str(values, 'source-label');
      const klass = Number(str(values, 'class'));
      if (!sourceFile || !sourceLabel || !Number.isInteger(klass)) {
        throw new Error('--source-file, --source-label and --class are required');
      }
      const choice = completeFor({ backend: str(values, 'backend'), model: str(values, 'model') });
      const result = await draftExplainers({
        text: await readFile(sourceFile, 'utf8'),
        sourceFile,
        sourceLabel,
        klass,
        maxTopics: Math.max(1, Math.min(5, Number(str(values, 'topics') ?? 2) || 2)),
        name: str(values, 'name') ?? path.basename(sourceFile).replace(/\.[^.]+$/, ''),
        out: str(values, 'out') ?? path.join(AUTHORING_WORK, 'explainers'),
        complete: choice.complete,
        model: choice.model,
        backend: choice.backend,
        force: values.force === true,
        generate:
          values.generate === true
            ? { explainersDir: path.resolve(str(values, 'explainers') ?? '../isharaar-explainers') }
            : undefined,
        log: (m) => console.log(m),
      });
      console.log(JSON.stringify(result));
      return result.generated.some((g) => g.exitCode !== 0) ? 1 : 0;
    },
  },
};

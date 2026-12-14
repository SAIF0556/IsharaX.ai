/**
 * Usage: node src/generate/cli.ts --topic "..." --subject maths|physics|chemistry|biology \
 *          --class 9 --source-label "NCERT ..." --source-file chapter.txt [--out samples/generated]
 * Writes <out>/<id>.json (a verified storyboard) ready for `node src/cli.ts`.
 * Needs ANTHROPIC_API_KEY (or an `ant auth login` profile).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { SUBJECTS } from '../storyboard/schema.ts';
import { fromAnthropic, generateStoryboard } from './generate.ts';

const { values } = parseArgs({
  options: {
    topic: { type: 'string' },
    subject: { type: 'string' },
    class: { type: 'string' },
    'source-label': { type: 'string' },
    'source-file': { type: 'string' },
    out: { type: 'string', default: 'samples/generated' },
  },
});
const subject = SUBJECTS.find((s) => s === values.subject);
const classLevel = Number(values.class);
if (
  !values.topic ||
  !subject ||
  !(classLevel >= 6 && classLevel <= 10) ||
  !values['source-label'] ||
  !values['source-file']
) {
  console.error('missing or invalid arguments; see the header of src/generate/cli.ts');
  process.exit(2);
}

let result;
try {
  result = await generateStoryboard(fromAnthropic(new Anthropic()), {
    topic: values.topic,
    subject,
    classLevel,
    sources: [{ label: values['source-label'], text: await readFile(values['source-file'], 'utf8') }],
  });
} catch (error) {
  const err = error instanceof Error ? error : new Error(String(error));
  const spent = (error as { costUsd?: unknown })?.costUsd;
  if (typeof spent === 'number') {
    console.error(`cost before error: $${spent.toFixed(3)}`);
  }
  console.error(`${err.name}: ${err.message}`);
  process.exit(1);
}
console.error(`attempts: ${result.attempts}, cost: $${result.costUsd.toFixed(3)}`);
if (!result.ok) {
  console.error(`${result.reason}:\n${result.problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
await mkdir(values.out, { recursive: true });
const file = path.join(values.out, `${result.storyboard.id}.json`);
await writeFile(file, JSON.stringify(result.proposal, null, 2));
console.log(`wrote ${file}`);

#!/usr/bin/env node
/**
 * Turns book sentences into Picture Meaning scenes with Claude and writes src/lineart/figure/extracted.json.
 *
 *   node scripts/picture-meaning/extract-scenes.mjs --book ../isharaar-content-pipeline/book-text/fepr101.txt [--limit 50] [--dry-run]
 *   node scripts/picture-meaning/extract-scenes.mjs --sentences my-sentences.txt      (one sentence per line)
 *
 * Runs on a developer machine only: the key never goes in the app, and the phone only ever reads the JSON.
 * Credentials come from ANTHROPIC_API_KEY or an `ant auth login` profile. Model: PICTURE_MEANING_MODEL
 * (default claude-opus-5-5; the technical document plans a smaller model first, for example claude-haiku-5-5).
 * Sentences already in the file (scene or unsupported) are skipped, so a run only pays for new ones.
 * Needs Node 22.18+ (it loads the TypeScript kit directly).
 */
import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { extractScene } from '../../src/lineart/figure/extract.ts';
import { sentenceKey } from '../../src/lineart/figure/sentenceKey.ts';
import { pick } from '../../src/lineart/figure/sentences.ts';

const OUT = fileURLToPath(new URL('../../src/lineart/figure/extracted.json', import.meta.url));
const MODEL = process.env.PICTURE_MEANING_MODEL ?? 'claude-opus-5-5';
const CONCURRENCY = 4;

const args = process.argv.slice(2);
const flag = name => args.includes(`--${name}`);
const value = name => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);

const file = value('book') ?? value('sentences');
if (!file) {
  console.error('Give --book <text file> or --sentences <file>. See the header of this script.');
  process.exit(2);
}
const limit = Number(value('limit') ?? Infinity);

const store = JSON.parse(readFileSync(OUT, 'utf8'));
const known = new Set([...store.scenes.map(s => sentenceKey(s.text)), ...Object.keys(store.unsupported)]);
const text = readFileSync(file, 'utf8');
const sentences = (value('sentences') ? text.split('\n').map(l => l.trim()).filter(Boolean) : pick(text, known))
  .filter(s => !known.has(sentenceKey(s)))
  .slice(0, limit);

console.log(`${sentences.length} new sentence(s) to extract with ${MODEL}.`);
if (flag('dry-run') || sentences.length === 0) {
  for (const s of sentences.slice(0, 20)) console.log(`  ${s}`);
  process.exit(0);
}

const client = new Anthropic();

/** One model call. Refusals and anything without text throw, which the extractor reports as `model-error`. */
async function complete(prompt) {
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 2000,
    output_config: { effort: 'low' },
    // If a safety classifier declines, the API retries the request on a fallback model by itself.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    messages: [{ role: 'user', content: prompt }],
  });
  if (response.stop_reason === 'refusal') {
    throw new Error('refused');
  }
  return response.content.flatMap(b => (b.type === 'text' ? [b.text] : [])).join('\n');
}

let next = 0;
let drawn = 0;
async function worker() {
  while (next < sentences.length) {
    const sentence = sentences[next++];
    const key = sentenceKey(sentence);
    const result = await extractScene(sentence, complete);
    if (result.ok) {
      store.scenes.push(result.scene);
      drawn += 1;
    } else if (result.reason !== 'model-error') {
      store.unsupported[key] = result.reason;
    }
    console.log(`${result.ok ? 'scene      ' : result.reason.slice(0, 11).padEnd(11)} ${sentence}`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

store.model = MODEL;
writeFileSync(OUT, `${JSON.stringify(store, null, 2)}\n`);
const reasons = {};
for (const r of Object.values(store.unsupported)) reasons[r.split(':')[0]] = (reasons[r.split(':')[0]] ?? 0) + 1;
console.log(`\nDrawable: ${drawn} of ${sentences.length}. Unsupported so far (all runs):`, reasons);

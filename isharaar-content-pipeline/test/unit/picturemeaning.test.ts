import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { censusMarkdown, runCensus, structuresOf, tenseOf, tokens } from '../../src/picturemeaning/census.ts';
import {
  PROMPT_VERSION,
  buildBatchPrompt,
  cleanQuote,
  extractAll,
  parseBatch,
  readCache,
  reusable,
  vocabHash,
  type Entry,
} from '../../src/picturemeaning/extract.ts';
import { RateLimited, claudeCli, readCliOutput, withPatience } from '../../src/picturemeaning/llm.ts';
import { backlog, coverageMarkdown, exportToApp, unlockCurve } from '../../src/picturemeaning/report.ts';
import {
  cleanLines,
  eligible,
  extractBookSentences,
  isInstruction,
  isTitleLine,
  sentenceId,
  sentenceKey,
  splitSentences,
} from '../../src/picturemeaning/sentences.ts';
import * as vendored from '../../src/picturemeaning/vendor/schema.ts';

const tmp = () => mkdtemp(path.join(tmpdir(), 'pm-'));

describe('vendored app schema', () => {
  it('is byte-identical to the app schema (run `npm run picturemeaning:sync-schema` after changing the app)', async () => {
    const [a, b] = await Promise.all([
      readFile(new URL('../../../isharaar-mobile/src/lineart/figure/schema.ts', import.meta.url), 'utf8'),
      readFile(new URL('../../src/picturemeaning/vendor/schema.ts', import.meta.url), 'utf8'),
    ]);
    expect(b).toBe(a);
  });

  it('keeps sentenceKey the same as the app (the app file is read as text, so this package never imports the app)', async () => {
    const src = await readFile(
      new URL('../../../isharaar-mobile/src/lineart/figure/sentenceKey.ts', import.meta.url),
      'utf8',
    );
    const js = src
      .replace(/^\/\*\*.*\*\/\s*$/m, '')
      .replace('export const sentenceKey = (text: string): string =>', 'const appKey = (text) =>');
    // eslint-disable-next-line @typescript-eslint/no-implied-eval, @typescript-eslint/no-unsafe-call -- evaluating a one-line pure function from a trusted repo file
    const appKey = new Function(`${js}; return appKey;`)() as (t: string) => string;
    for (const t of ['Ram is running fast.', '"Hello!" said Babli.', "It's a  dog?  "])
      expect(sentenceKey(t)).toBe(appKey(t));
  });
});

describe('sentences', () => {
  const RAW = `Unit 2

Welcome to My World
Chapter 1
It is Fun

Let us recite

It’s fun to be this,
To leap like a lamb.
Reprint 2026-27
Chapter 2.indd 18
19-05-2023 10:43:41
Mridang 19
Teacher: If you were a cat, what would you do?
Child 1: I would run after a mouse.
Answer the questions. I can ___ like a ___.
Monkeys climb trees.
Monkeys climb trees.`;

  it('drops page furniture and headings, strips speaker labels, joins lines', () => {
    const lines = cleanLines(RAW);
    expect(lines.join('\n')).not.toMatch(/Reprint|indd|Mridang 19|Unit 2|Let us recite/);
    expect(lines).toContain('If you were a cat, what would you do?');
    expect(lines).toContain('I would run after a mouse.');
  });

  it('splits sentences, drops blanks and keeps each sentence once with provenance', () => {
    const out = extractBookSentences(RAW, 'bemr103');
    const texts = out.map((s) => s.text);
    expect(texts).toContain('I would run after a mouse.');
    expect(texts.filter((t) => t === 'Monkeys climb trees.')).toHaveLength(1);
    expect(texts.some((t) => t.includes('___'))).toBe(false);
    expect(out[0]).toMatchObject({ source: 'bemr103', ordinal: 0 });
    expect(out.every((s) => s.id === sentenceId(s.text))).toBe(true);
  });

  it('recognises title lines but not sentences', () => {
    expect(isTitleLine('Fun with Friends')).toBe(true);
    expect(isTitleLine('My Bicycle')).toBe(true);
    expect(isTitleLine('Monkeys climb trees.')).toBe(false);
    expect(isTitleLine('I have a bicycle')).toBe(false);
  });

  it('finds instructions and decides eligibility', () => {
    expect(isInstruction('Match the animals to their actions.')).toBe(true);
    expect(isInstruction('The horse trots.')).toBe(false);
    expect(isInstruction('Interact with children to elicit responses in English.')).toBe(true);
    expect(isInstruction('Provide them the required materials to enact the story in parts.')).toBe(true);
    expect(isInstruction('The teacher gave them a book.')).toBe(true);
    expect(isInstruction('Suresh went to school.')).toBe(false);
    expect(isInstruction('Then Ava took a glass in her hand.')).toBe(false);
    expect(eligible('The horse trots.')).toBe(true);
    expect(eligible('Match the animals to their actions.')).toBe(false);
    expect(eligible('Can you identify the sounds?')).toBe(false);
    expect(eligible('Go.')).toBe(false);
    expect(eligible('This is a very long sentence with far too many words in it to be a simple one.')).toBe(
      false,
    );
  });

  it('strips exercise numbering glued to a sentence', () => {
    expect(splitSentences('The dog sat on the mat. 4.')).toEqual(['The dog sat on the mat.']);
    expect(splitSentences('Suresh and Gopal went to school 2.')).toEqual([
      'Suresh and Gopal went to school.',
    ]);
    expect(splitSentences('She has 2 balls.')).toEqual(['She has 2 balls.']);
  });

  it('splits on quotes and question marks too', () => {
    expect(splitSentences('"Who is there?" asked Ram. Nobody answered.')).toHaveLength(2);
  });
});

describe('census', () => {
  const s = (text: string, i = 0) => ({
    id: sentenceId(text),
    text,
    key: sentenceKey(text),
    source: 'x',
    ordinal: i,
  });
  it('tags tense and structure', () => {
    expect(tenseOf(tokens('Jeet threw the ball.'))).toBe('past');
    expect(tenseOf(tokens('She will walk.'))).toBe('future');
    expect(tenseOf(tokens('Ram is running.'))).toBe('present-progressive');
    expect(tenseOf(tokens('Monkeys climb trees.'))).toBe('present');
    expect(structuresOf('He does not run.', tokens("He doesn't run."))).toContain('negation');
    expect(structuresOf('Is it a dog?', tokens('Is it a dog?'))).toContain('question');
    expect(structuresOf('Monkeys climb trees.', tokens('Monkeys climb trees.'))).toEqual(['simple']);
  });

  it('counts and renders', () => {
    const c = runCensus([s('Monkeys climb trees.'), s('Ram is running fast.'), s('Where is the ball?')]);
    expect(c.sentences).toBe(3);
    expect(c.eligible).toBe(2);
    expect(c.structures.question).toBe(1);
    expect(c.contentWords.map(([w]) => w)).toContain('monkeys');
    expect(censusMarkdown(c, 'T')).toContain('## Tense and aspect');
  });
});

describe('extraction parsing', () => {
  const sentences = ['Ram is running fast.', 'Babli sat on a bench.', 'The cat sat.', 'Thanks a lot.'];
  const reply = JSON.stringify([
    {
      i: 1,
      scene: {
        actor: { figure: 'boy', name: 'Ram' },
        action: 'run',
        aspect: 'ongoing',
        manner: 'fast',
        tense: 'present',
        wordMap: [{ word: 'Ram', role: 'actor' }],
      },
    },
    {
      i: 2,
      scene: {
        actor: { figure: 'girl', name: 'Babli' },
        action: 'sit',
        aspect: 'ongoing',
        manner: null,
        tense: 'past',
        wordMap: [],
      },
    },
    {
      i: 3,
      unsupported: true,
      reason: 'animal subject',
      needs: [
        { kind: 'figure', word: 'Cat' },
        { kind: 'bogus', word: 'sit' },
      ],
    },
  ]);

  it('validates scenes, keeps the sentence as printed, records needs and flags missing items', () => {
    const out = parseBatch(`Here you go:\n${reply}`, sentences);
    expect(out[0]).toMatchObject({
      status: 'scene',
      scene: { text: 'Ram is running fast.', tense: 'present' },
    });
    expect(out[1]).toMatchObject({ status: 'scene' });
    expect(out[2]).toEqual({
      status: 'unsupported',
      reason: 'animal subject',
      needs: [
        { kind: 'figure', word: 'cat' },
        { kind: 'other', word: 'sit' },
      ],
    });
    expect(out[3]).toEqual({ status: 'invalid', reason: 'missing-in-reply' });
  });

  it('sets aspect itself: the model often returns null for it', () => {
    const reply = JSON.stringify([
      {
        i: 1,
        scene: {
          actor: { figure: 'girl', name: 'She' },
          action: 'jump',
          aspect: null,
          manner: null,
          tense: 'past',
          wordMap: [],
        },
      },
    ]);
    expect(parseBatch(reply, ['She jumped.'])[0]).toMatchObject({
      status: 'scene',
      scene: { aspect: 'ongoing', tense: 'past' },
    });
  });

  it('accepts object and place scenes and fails closed when an object or place is missing or unknown', () => {
    const scene = (patch: object) => ({
      actor: { figure: 'boy', name: 'Jeet' },
      action: 'throw',
      aspect: null,
      manner: null,
      tense: 'past',
      wordMap: [],
      ...patch,
    });
    const reply = JSON.stringify([
      { i: 1, scene: scene({ object: 'ball' }) },
      { i: 2, scene: scene({ action: 'walk', place: 'school' }) },
      { i: 3, scene: scene({}) },
      { i: 4, scene: scene({ object: 'rocket' }) },
      { i: 5, scene: scene({ action: 'walk', place: 'moon' }) },
    ]);
    const out = parseBatch(reply, [
      'Jeet threw the ball.',
      'Jeet went to school.',
      'Jeet threw.',
      'Jeet threw it.',
      'Jeet went home.',
    ]);
    expect(out[0]).toMatchObject({ status: 'scene', scene: { object: 'ball', action: 'throw' } });
    expect(out[1]).toMatchObject({ status: 'scene', scene: { place: 'school' } });
    expect(out.slice(2).map((o) => (o.status === 'invalid' ? o.reason : o.status))).toEqual([
      'invalid: object',
      'invalid: object',
      'invalid: place',
    ]);
  });

  it('accepts animals and groups, and fails closed on a sitting horse, an unknown animal or a bad count', () => {
    const scene = (patch: object, actor: object = {}) => ({
      actor: { figure: 'boy', name: 'x', ...actor },
      action: 'walk',
      aspect: null,
      manner: null,
      tense: 'past',
      wordMap: [],
      ...patch,
    });
    const reply = JSON.stringify([
      { i: 1, scene: scene({ action: 'sit', place: 'mat' }, { figure: 'cat' }) },
      { i: 2, scene: scene({ place: 'school' }, { figure: 'boy', name: 'Suresh and Gopal', count: 2 }) },
      { i: 3, scene: scene({ action: 'sit' }, { figure: 'horse' }) },
      { i: 4, scene: scene({}, { figure: 'monkey' }) },
      { i: 5, scene: scene({}, { count: 7 }) },
    ]);
    const out = parseBatch(reply, [
      'The cat sat on the mat.',
      'Suresh and Gopal went to school.',
      'The horse sat.',
      'The monkey walks.',
      'They walk.',
    ]);
    expect(out[0]).toMatchObject({ status: 'scene', scene: { actor: { figure: 'cat' }, place: 'mat' } });
    expect(out[1]).toMatchObject({ status: 'scene', scene: { actor: { count: 2 }, place: 'school' } });
    expect(out.slice(2).map((o) => (o.status === 'invalid' ? o.reason : o.status))).toEqual([
      'invalid: action',
      'invalid: figure',
      'invalid: malformed',
    ]);
  });

  it('accepts speech with the quoted words, and rejects words that are not in the sentence', () => {
    const say = (says?: string) => ({
      actor: { figure: 'girl', name: 'Ava' },
      action: 'say',
      aspect: null,
      manner: null,
      tense: 'past',
      wordMap: [],
      ...(says === undefined ? {} : { says }),
    });
    const reply = JSON.stringify([
      { i: 1, scene: say('Good!') },
      { i: 2, scene: say('Welcome home') },
      { i: 3, scene: say() },
      { i: 4, scene: say('x'.repeat(30)) },
    ]);
    const out = parseBatch(reply, [
      '"Good!" said Ava.',
      '"Good!" said Ava.',
      'Ava spoke loudly.',
      'Ava said something.',
    ]);
    expect(out[0]).toMatchObject({ status: 'scene', scene: { action: 'say', says: 'Good!' } });
    expect(out[1]).toEqual({ status: 'invalid', reason: 'says-not-in-sentence' });
    expect(out[2]).toMatchObject({ status: 'scene' });
    expect(out[3]).toEqual({ status: 'invalid', reason: 'invalid: malformed' });
  });

  it('cleans quoted words for the bubble', () => {
    expect(cleanQuote('It is a glass,')).toBe('It is a glass');
    expect(cleanQuote('“Good!”')).toBe('Good!');
    expect(cleanQuote(' Yes, ')).toBe('Yes');
    expect(cleanQuote("I don't know.")).toBe("I don't know.");
  });

  it('fails closed on a scene outside the vocabulary', () => {
    const bad = JSON.stringify([
      {
        i: 1,
        scene: { actor: { figure: 'dragon', name: 'x' }, action: 'run', aspect: 'ongoing', wordMap: [] },
      },
      { i: 2, scene: { actor: { figure: 'boy', name: 'x' }, action: 'fly', aspect: 'ongoing', wordMap: [] } },
    ]);
    expect(parseBatch(bad, ['a b c.', 'd e f.'])).toEqual([
      { status: 'invalid', reason: 'invalid: figure' },
      { status: 'invalid', reason: 'invalid: action' },
    ]);
    expect(parseBatch('not json at all', ['a b c.'])).toEqual([
      { status: 'invalid', reason: 'missing-in-reply' },
    ]);
  });

  it('builds a prompt that lists the closed vocabulary and every sentence', () => {
    const p = buildBatchPrompt(sentences);
    for (const w of [
      ...vendored.ACTIONS,
      ...vendored.FIGURES,
      ...vendored.TENSES,
      ...vendored.HELD_OBJECTS,
      ...vendored.PLACES,
    ])
      expect(p).toContain(`"${w}"`);
    expect(p).toContain('4. "Thanks a lot."');
  });
});

describe('cache and run', () => {
  const sent = (text: string) => ({
    id: sentenceId(text),
    text,
    key: sentenceKey(text),
    source: 'x',
    ordinal: 0,
  });
  const sceneReply = (n: number) =>
    JSON.stringify(
      Array.from({ length: n }, (_, i) => ({
        i: i + 1,
        scene: {
          actor: { figure: 'boy', name: 'Ram' },
          action: 'run',
          aspect: 'ongoing',
          manner: null,
          tense: 'present',
          wordMap: [],
        },
      })),
    );

  it('extracts in batches, appends to the cache, and a second run skips what is cached', async () => {
    const dir = await tmp();
    const cacheFile = path.join(dir, 'c.jsonl');
    const calls: string[] = [];
    const complete = (prompt: string): Promise<string> => {
      calls.push(prompt);
      return Promise.resolve(sceneReply(prompt.split('\n').filter((l) => /^\d+\. "/.test(l)).length));
    };
    const all = ['Ram runs.', 'Ram runs fast.', 'Ram runs far.'].map(sent);
    const first = await extractAll(all, { complete, model: 'm', cacheFile, batchSize: 2, concurrency: 1 });
    expect(first).toMatchObject({ attempted: 3, scenes: 3, skippedCached: 0 });
    expect(calls).toHaveLength(2);
    const second = await extractAll(all, { complete, model: 'm', cacheFile, batchSize: 2 });
    expect(second).toMatchObject({ attempted: 0, skippedCached: 3 });
    expect(calls).toHaveLength(2);
    expect((await readCache(cacheFile)).size).toBe(3);
  });

  it('retries invalid replies next run and survives a torn last line', async () => {
    const dir = await tmp();
    const cacheFile = path.join(dir, 'c.jsonl');
    const all = [sent('Ram runs.')];
    const r1 = await extractAll(all, { complete: () => Promise.resolve('garbage'), model: 'm', cacheFile });
    expect(r1.invalid).toBe(1);
    await writeFile(cacheFile, `${await readFile(cacheFile, 'utf8')}{"key":"torn`);
    const r2 = await extractAll(all, {
      complete: () => Promise.resolve(sceneReply(1)),
      model: 'm',
      cacheFile,
    });
    expect(r2.scenes).toBe(1);
  });

  it('reuses unsupported results only for the same vocabulary, and scenes while they still validate', () => {
    const base = { key: 'k', text: 'T', model: 'm', prompt: PROMPT_VERSION, at: '' };
    const unsup: Entry = {
      ...base,
      vocab: vocabHash(),
      prompt: PROMPT_VERSION,
      outcome: { status: 'unsupported', reason: 'r', needs: [] },
    };
    expect(reusable(unsup)).toBe(true);
    expect(reusable({ ...unsup, vocab: 'old' })).toBe(false);
    expect(reusable({ ...unsup, prompt: 1 })).toBe(false);
    expect(reusable({ ...base, vocab: 'old', outcome: { status: 'invalid', reason: 'x' } })).toBe(false);
    expect(reusable(undefined)).toBe(false);
    const sayScene = (says: string): Entry['outcome'] => {
      const v = vendored.validateScene({
        actor: { figure: 'girl', name: 'Ava' },
        action: 'say',
        aspect: 'ongoing',
        says,
        text: 'x y z.',
        wordMap: [],
      });
      if (!v.ok) throw new Error('fixture');
      return { status: 'scene', scene: v.scene };
    };
    expect(reusable({ ...base, vocab: 'old', outcome: sayScene('Good!') })).toBe(true);
    expect(reusable({ ...base, vocab: 'old', outcome: sayScene('It is a glass,') })).toBe(false);
  });
});

describe('llm backend', () => {
  it('reads the CLI json reply and recognises limit messages', () => {
    expect(readCliOutput(JSON.stringify({ result: 'hi', is_error: false }), '', 0)).toBe('hi');
    expect(() =>
      readCliOutput(
        JSON.stringify({ result: "You've hit your usage limit. Resets at 4:10", is_error: true }),
        '',
        1,
      ),
    ).toThrow(RateLimited);
    expect(() =>
      readCliOutput(
        JSON.stringify({ is_error: true, duration_ms: 1429, result: 'Prompt is too long' }),
        '',
        1,
      ),
    ).toThrow(/claude failed.*Prompt is too long/);
    expect(() =>
      readCliOutput(
        JSON.stringify({ is_error: true, duration_ms: 1429, result: 'Prompt is too long' }),
        '',
        1,
      ),
    ).not.toThrow(RateLimited);
    expect(() =>
      readCliOutput(JSON.stringify({ is_error: true, result: 'API Error: 429 rate_limit_error' }), '', 1),
    ).toThrow(RateLimited);
    expect(() => readCliOutput('', 'boom', 1)).toThrow(/claude failed/);
  });

  it('waits out a rate limit and then succeeds; gives up on other errors after three tries', async () => {
    const waits: number[] = [];
    const sleep = (ms: number) => {
      waits.push(ms);
      return Promise.resolve();
    };
    let n = 0;
    const out = await withPatience(
      () => (++n < 3 ? Promise.reject(new RateLimited('limit')) : Promise.resolve('ok')),
      { sleep },
    );
    expect(out).toBe('ok');
    expect(waits).toEqual([60_000, 120_000]);
    let m = 0;
    await expect(withPatience(() => (++m, Promise.reject(new Error('x'))), { sleep })).rejects.toThrow('x');
    expect(m).toBe(3);
    await expect(
      withPatience(() => Promise.reject(new RateLimited('l')), { sleep, maxWaitMs: 60_000 }),
    ).rejects.toThrow(RateLimited);
  });
});

describe('report and export', () => {
  const sent = (text: string) => ({
    id: sentenceId(text),
    text,
    key: sentenceKey(text),
    source: 'x',
    ordinal: 0,
  });
  const entry = (text: string, outcome: Entry['outcome']): Entry => ({
    key: sentenceKey(text),
    text,
    outcome,
    model: 'm',
    vocab: vocabHash(),
    prompt: PROMPT_VERSION,
    at: '',
  });
  const scene = {
    actor: { figure: 'boy', name: 'Ram' },
    action: 'run',
    aspect: 'ongoing',
    manner: null,
    wordMap: [],
  };
  const mkScene = (text: string): Entry['outcome'] => {
    const v = vendored.validateScene({ ...scene, text });
    if (!v.ok) throw new Error('fixture');
    return { status: 'scene', scene: v.scene };
  };
  const entries = [
    entry('Ram runs fast.', mkScene('Ram runs fast.')),
    entry('The cat sat on the mat.', {
      status: 'unsupported',
      reason: 'animal',
      needs: [
        { kind: 'figure', word: 'cat' },
        { kind: 'noun', word: 'mat' },
      ],
    }),
    entry('The cat ate.', {
      status: 'unsupported',
      reason: 'animal',
      needs: [{ kind: 'figure', word: 'cat' }],
    }),
    entry('Honesty is best.', {
      status: 'unsupported',
      reason: 'abstract',
      needs: [{ kind: 'structure', word: 'abstract' }],
    }),
  ];

  it('ranks needs and computes what the top k would unlock', () => {
    const b = backlog(entries);
    expect(b[0]).toMatchObject({ need: 'cat', kind: 'figure', sentences: 2 });
    const curve = unlockCurve(entries, [1, 2, 3]);
    expect(curve[0]).toEqual({ k: 1, unlocked: 1 }); // "The cat ate." only needs cat
    expect(curve[1]?.unlocked).toBe(2); // adds mat or abstract; cat+mat unlocks both cat sentences
    expect(curve[2]?.unlocked).toBeGreaterThanOrEqual(2);
  });

  it('writes a coverage report with counts and the backlog', () => {
    const md = coverageMarkdown(
      [
        'Ram runs fast.',
        'The cat sat on the mat.',
        'The cat ate.',
        'Honesty is best.',
        'Match the animals.',
      ].map(sent),
      entries,
      'T',
    );
    expect(md).toContain('Drawable (valid scene): **1**');
    expect(md).toContain('| cat | figure | 2 |');
    expect(md).toContain('- Ram runs fast.');
  });

  it('exports drawable scenes into the app file without duplicating, and does not copy unsupported ones', async () => {
    const dir = await tmp();
    const file = path.join(dir, 'extracted.json');
    await writeFile(file, JSON.stringify({ version: 1, note: '', model: null, scenes: [], unsupported: {} }));
    expect(await exportToApp(entries, file, new Set(['not-in-corpus']))).toBe(0);
    expect(await exportToApp(entries, file)).toBe(1);
    expect(await exportToApp(entries, file)).toBe(0);
    const out = JSON.parse(await readFile(file, 'utf8')) as {
      scenes: Array<{ text: string }>;
      unsupported: Record<string, string>;
      model: string;
    };
    expect(out.scenes.map((s) => s.text)).toEqual(['Ram runs fast.']);
    expect(out.unsupported).toEqual({}); // the app never reads them, so book sentences are not copied into it
    expect(out.model).toBe('m');
  });

  it('replaces invalid stored scenes and filters stale unsupported backlog entries', async () => {
    const dir = await tmp();
    const file = path.join(dir, 'extracted.json');
    const invalidStored = { ...scene, text: 'Ram runs fast.', action: 'teleport' };
    await writeFile(
      file,
      JSON.stringify({ version: 1, note: '', model: 'old', scenes: [invalidStored], unsupported: {} }),
    );

    const validReplacement = entry('Ram runs fast.', mkScene('Ram runs fast.'));
    expect(await exportToApp([validReplacement], file)).toBe(1);
    const exported = JSON.parse(await readFile(file, 'utf8')) as {
      scenes: Array<{ text: string; action: string }>;
      model: string;
    };
    expect(exported.scenes).toHaveLength(1);
    expect(exported.scenes[0]).toMatchObject({ text: 'Ram runs fast.', action: 'run' });
    expect(exported.model).toBe('m');

    const staleEntries: Entry[] = [
      {
        ...entry('Old sentence.', {
          status: 'unsupported',
          reason: 'stale',
          needs: [{ kind: 'figure', word: 'unicorn' }],
        }),
      },
      {
        ...entry('Ram sits.', {
          status: 'unsupported',
          reason: 'old vocab',
          needs: [{ kind: 'figure', word: 'dragon' }],
        }),
        vocab: 'stale-vocab-hash',
      },
    ];
    const report = coverageMarkdown(['Ram sits.'].map(sent), staleEntries, 'T');
    expect(report).not.toContain('unicorn');
    expect(report).not.toContain('dragon');
  });

  it('validates numeric extractAll options and handles stdin EPIPE cleanly in claudeCli', async () => {
    const dir = await tmp();
    const baseOpts = {
      model: 'm',
      cacheFile: path.join(dir, 'cache.jsonl'),
      complete: () => Promise.resolve('[]'),
    };
    await expect(extractAll([sent('Ram runs.')], { ...baseOpts, batchSize: 0 })).rejects.toThrow(/batchSize/);
    await expect(extractAll([sent('Ram runs.')], { ...baseOpts, concurrency: 0 })).rejects.toThrow(
      /concurrency/,
    );
    await expect(extractAll([sent('Ram runs.')], { ...baseOpts, limit: Number.NaN })).rejects.toThrow(
      /limit/,
    );

    let uncaught = false;
    const onUncaught = () => {
      uncaught = true;
    };
    process.once('uncaughtException', onUncaught);
    try {
      await expect(claudeCli({ model: 'x', bin: '/usr/bin/true' })('p'.repeat(2_000_000))).rejects.toThrow(
        /claude failed/,
      );
      await new Promise((r) => setTimeout(r, 30));
      expect(uncaught).toBe(false);
    } finally {
      process.off('uncaughtException', onUncaught);
    }
  });
});

import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { appendJsonl, readJsonl } from '../../src/authoring/cache.ts';
import { draftExplainers } from '../../src/authoring/explainers/commands.ts';
import { generatorArgs, parsePlan } from '../../src/authoring/explainers/plan.ts';
import { completeFor, extractJson, geminiRest, pickBackend } from '../../src/authoring/llm.ts';
import { RateLimited } from '../../src/picturemeaning/llm.ts';

const tmp = () => mkdtemp(path.join(tmpdir(), 'authoring-'));

describe('pickBackend / completeFor', () => {
  it('uses --backend, else Gemini when a key is set, else the claude CLI', () => {
    expect(pickBackend('claude', { GEMINI_API_KEY: 'k' })).toBe('claude');
    expect(pickBackend(undefined, { GEMINI_API_KEY: 'k' })).toBe('gemini');
    expect(pickBackend(undefined, {})).toBe('claude');
    expect(() => pickBackend('openai', {})).toThrow(/--backend/);
  });

  it('defaults the model per backend and needs a key for Gemini', () => {
    expect(completeFor({}, {}).model).toBe('sonnet');
    expect(completeFor({ backend: 'gemini' }, { GEMINI_API_KEY: 'k' }).model).toBe('gemini-3.8-flash');
    expect(completeFor({ backend: 'claude', model: 'haiku' }, {}).model).toBe('haiku');
    expect(() => completeFor({ backend: 'gemini' }, {})).toThrow(/GEMINI_API_KEY/);
  });
});

describe('geminiRest', () => {
  const reply = (status: number, body: unknown) =>
    vi.fn(() =>
      Promise.resolve(new Response(typeof body === 'string' ? body : JSON.stringify(body), { status })),
    );

  it('posts JSON-mode generateContent with the key in a header and returns the text parts', async () => {
    const fetch = reply(200, {
      candidates: [
        { content: { parts: [{ text: 'thinking', thought: true }, { text: '{"a":' }, { text: '1}' }] } },
      ],
    });
    const complete = geminiRest({ apiKey: 'secret', model: 'gemini-3.8-flash', fetch });
    await expect(complete('hello')).resolves.toBe('{"a":1}');
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
    );
    expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe('secret');
    expect(url).not.toContain('secret');
    const body = JSON.parse(init.body as string);
    expect(body.contents[0].parts[0].text).toBe('hello');
    expect(body.generationConfig.responseMimeType).toBe('application/json');
  });

  it('turns quota answers into RateLimited and other failures into errors', async () => {
    await expect(
      geminiRest({ apiKey: 'k', model: 'm', fetch: reply(429, 'RESOURCE_EXHAUSTED') })('x'),
    ).rejects.toBeInstanceOf(RateLimited);
    await expect(
      geminiRest({ apiKey: 'k', model: 'm', fetch: reply(400, 'bad request') })('x'),
    ).rejects.toThrow(/400/);
    await expect(
      geminiRest({ apiKey: 'k', model: 'm', fetch: reply(200, { candidates: [] }) })('x'),
    ).rejects.toThrow(/empty/);
  });
});

describe('extractJson', () => {
  it('reads plain, fenced and embedded JSON, and gives undefined for none', () => {
    expect(extractJson('{"a":1}')).toEqual({ a: 1 });
    expect(extractJson('Here:\n```json\n[1,2]\n```')).toEqual([1, 2]);
    expect(extractJson('Sure! {"topics": []} hope that helps')).toEqual({ topics: [] });
    expect(extractJson('no json here')).toBeUndefined();
  });
});

describe('JSONL cache', () => {
  it('round-trips rows and skips a half-written line', async () => {
    const file = path.join(await tmp(), 'nested', 'cache.jsonl');
    await appendJsonl(file, { key: 'a', n: 1 } as { key: string });
    await appendJsonl(file, { key: 'b', n: 2 } as { key: string });
    await writeFile(file, `${await readFile(file, 'utf8')}{"key":"c",`);
    const rows = await readJsonl<{ key: string; n: number }>(file);
    expect([...rows.keys()]).toEqual(['a', 'b']);
    expect(await readJsonl(path.join(await tmp(), 'missing.jsonl'))).toEqual(new Map());
  });
});

describe('explainers:draft planning', () => {
  const good = {
    topics: [
      { topic: 'The water cycle', subject: 'biology', template: 'processLoop', why: 'section 14.3' },
      { topic: 'The water cycle', subject: 'biology', template: 'processLoop' },
      { topic: 'Speed of a cart', subject: 'astronomy', template: 'physicsLaw' },
      { topic: 'Burning magnesium', subject: 'chemistry', template: 'chemEquation' },
    ],
  };

  it('keeps valid, unique topics up to the limit and lists dropped ones', () => {
    const plan = parsePlan(JSON.stringify(good), 5);
    expect(plan?.topics.map((t) => t.topic)).toEqual(['The water cycle', 'Burning magnesium']);
    expect(plan?.dropped).toHaveLength(1);
    expect(parsePlan(JSON.stringify(good), 1)?.topics).toHaveLength(1);
    expect(parsePlan('not json', 2)).toBeNull();
  });

  it('builds the explainers generator arguments', () => {
    const args = generatorArgs(
      { topic: 'Water', subject: 'biology', template: 'processLoop', why: '' },
      7,
      'NCERT 7',
      '/x/ch.txt',
      '/out',
    );
    expect(args).toEqual([
      'src/generate/cli.ts',
      '--topic',
      'Water',
      '--subject',
      'biology',
      '--class',
      '7',
      '--source-label',
      'NCERT 7',
      '--source-file',
      '/x/ch.txt',
      '--out',
      '/out',
    ]);
  });

  it('writes the plan, caches it, retries a non-JSON reply once, and hands topics to the generator', async () => {
    const out = await tmp();
    const complete = vi
      .fn<(p: string) => Promise<string>>()
      .mockResolvedValueOnce('sorry, no')
      .mockResolvedValue(JSON.stringify(good));
    const run = vi.fn((_args: string[], _cwd: string) => Promise.resolve(0));
    const base = {
      text: 'Water evaporates, forms clouds and falls as rain.',
      sourceFile: path.join(out, 'ch14.txt'),
      sourceLabel: 'NCERT Science Class 6, ch. 14',
      klass: 6,
      maxTopics: 2,
      name: 'ch14',
      out,
      complete,
      model: 'sonnet',
      backend: 'claude',
    };
    const first = await draftExplainers({ ...base, generate: { explainersDir: '/explainers', run } });
    expect(complete).toHaveBeenCalledTimes(2);
    expect(first.cached).toBe(false);
    expect(first.topics.map((t) => t.topic)).toEqual(['The water cycle', 'Burning magnesium']);
    expect(run).toHaveBeenCalledTimes(2);
    expect(run.mock.calls[0]?.[1]).toBe('/explainers');

    const plan = JSON.parse(await readFile(path.join(out, 'ch14', 'plan.json'), 'utf8'));
    expect(plan).toMatchObject({ status: 'draft', reviewStatus: 'unreviewed', classLevel: 6 });
    expect(await readFile(path.join(out, 'ch14', 'plan.md'), 'utf8')).toContain('DRAFT, unreviewed');

    const second = await draftExplainers(base);
    expect(second.cached).toBe(true);
    expect(complete).toHaveBeenCalledTimes(2);
  });

  it('refuses classes the explainers generator does not support', async () => {
    await expect(
      draftExplainers({
        text: 't',
        sourceFile: 'f',
        sourceLabel: 'l',
        klass: 3,
        maxTopics: 1,
        name: 'n',
        out: await tmp(),
        complete: () => Promise.resolve('{}'),
        model: 'm',
        backend: 'claude',
      }),
    ).rejects.toThrow(/6-10/);
  });
});

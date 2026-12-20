import { describe, expect, it } from 'vitest';
import { AiBusyError, type GeminiRouter } from '../src/llm/geminiFallback.ts';
import { createStudyHelp } from '../src/routes/studyHelp.ts';
import { createHarness } from './support/harness.ts';

const GOOD = JSON.stringify({
  simpleLines: ['Green plants make their own food.', 'They use sunlight, water and air.'],
  keyTerms: [{ term: 'photosynthesis', signSynonyms: ['food', 'make'], glossHint: 'How plants make food' }],
  visualExample: 'A leaf works like a tiny kitchen in the sun.',
});

/** A router that answers from a script: a string is an answer, an Error is thrown. */
function scriptedRouter(script: Array<string | Error>) {
  const prompts: string[] = [];
  let i = 0;
  const router: GeminiRouter = {
    async generate({ prompt }) {
      prompts.push(prompt);
      const next = script[Math.min(i, script.length - 1)];
      i += 1;
      if (next instanceof Error) {
        throw next;
      }
      return { text: next ?? GOOD, model: 'gemini-test' };
    },
    cooldowns: () => new Map(),
  };
  return { router, prompts, calls: () => i };
}

const body = (text: string, extra: object = {}) => ({ text, lang: 'en', grade: 6, ...extra });
const URL = '/v1/study-help/simplify';

describe('POST /v1/study-help/simplify', () => {
  it('is refused with ai_disabled when the kill switch is off, but asks for sign-in first', async () => {
    const h = await createHarness();
    expect((await h.call('POST', URL, { body: body('Plants make food.') })).body.error.code).toBe('invalid_token');
    const s = await h.signIn('sh-off');
    const res = await h.call('POST', URL, { session: s, body: body('Plants make food.') });
    expect(res.status).toBe(503);
    expect(res.body.error.code).toBe('ai_disabled');
  });

  it('is refused with ai_disabled when switched on without a key', async () => {
    const h = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: null }) });
    const s = await h.signIn('sh-nokey');
    expect((await h.call('POST', URL, { session: s, body: body('Plants make food.') })).body.error.code).toBe('ai_disabled');
  });

  it('answers in the contract shape, with personal details taken out of what the model sees', async () => {
    const r = scriptedRouter([GOOD]);
    const h = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: r.router }) });
    const s = await h.signIn('sh-ok');
    const res = await h.call('POST', URL, {
      session: s,
      body: body('Green plants make food by photosynthesis. Ask riya@example.com or 9876543210.', { subject: 'Science', knownWords: ['plant'] }),
    });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      simpleLines: ['Green plants make their own food.', 'They use sunlight, water and air.'],
      keyTerms: [{ term: 'photosynthesis', signSynonyms: ['food', 'make'], glossHint: 'How plants make food' }],
      visualExample: 'A leaf works like a tiny kitchen in the sun.',
      modelUsed: 'gemini-test',
    });
    expect(r.prompts[0]).toContain('[email]');
    expect(r.prompts[0]).toContain('[number]');
    expect(r.prompts[0]).not.toContain('riya@example.com');
    expect(r.prompts[0]).not.toContain('9876543210');
  });

  it('rejects a bad request with validation_error', async () => {
    const r = scriptedRouter([GOOD]);
    const h = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: r.router }) });
    const s = await h.signIn('sh-bad');
    const res = await h.call('POST', URL, { session: s, body: { text: 'ok', lang: 'fr' } });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('validation_error');
    expect(r.calls()).toBe(0);
  });

  it('answers a repeated request from the cache, without the model and without using the allowance', async () => {
    const r = scriptedRouter([GOOD]);
    const h = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: r.router, dailyQuotaPerUser: 1 }) });
    const s = await h.signIn('sh-cache');
    expect((await h.call('POST', URL, { session: s, body: body('Plants make food.') })).status).toBe(200);
    // Same text after normalising spaces and case: a cache hit, even though the daily allowance (1) is spent.
    const again = await h.call('POST', URL, { session: s, body: body('  plants   MAKE food. ') });
    expect(again.status).toBe(200);
    expect(r.calls()).toBe(1);
    // A different class is a different answer.
    const other = await h.call('POST', URL, { session: s, body: body('Plants make food.', { grade: 3 }) });
    expect(other.status).toBe(429);
    expect(other.body.error.code).toBe('ai_quota_exceeded');
  });

  it('stops at the daily allowance per account', async () => {
    const r = scriptedRouter([GOOD]);
    const h = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: r.router, dailyQuotaPerUser: 2 }) });
    const a = await h.signIn('sh-quota-a');
    const b = await h.signIn('sh-quota-b');
    expect((await h.call('POST', URL, { session: a, body: body('First sentence here.') })).status).toBe(200);
    expect((await h.call('POST', URL, { session: a, body: body('Second sentence here.') })).status).toBe(200);
    const third = await h.call('POST', URL, { session: a, body: body('Third sentence here.') });
    expect(third.status).toBe(429);
    expect(third.body.error.code).toBe('ai_quota_exceeded');
    expect((await h.call('POST', URL, { session: b, body: body('Third sentence here.') })).status).toBe(200);
  });

  it('asks again once after a malformed answer, then gives up with ai_bad_output', async () => {
    const retried = scriptedRouter(['not json', GOOD]);
    const h1 = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: retried.router }) });
    const s1 = await h1.signIn('sh-retry');
    expect((await h1.call('POST', URL, { session: s1, body: body('Plants make food.') })).status).toBe(200);
    expect(retried.calls()).toBe(2);

    const broken = scriptedRouter(['not json', '{"simpleLines": []}', GOOD]);
    const h2 = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: broken.router }) });
    const s2 = await h2.signIn('sh-broken');
    const res = await h2.call('POST', URL, { session: s2, body: body('Plants make food.') });
    expect(res.status).toBe(502);
    expect(res.body.error.code).toBe('ai_bad_output');
    expect(broken.calls()).toBe(2);
  });

  it('says ai_busy with a retry time when every model rests, and does not charge the allowance', async () => {
    const r = scriptedRouter([new AiBusyError(12_300), GOOD]);
    const h = await createHarness({ studyHelp: createStudyHelp({ enabled: true, router: r.router, dailyQuotaPerUser: 1 }) });
    const s = await h.signIn('sh-busy');
    const res = await h.call('POST', URL, { session: s, body: body('Plants make food.') });
    expect(res.status).toBe(503);
    expect(res.body.error).toEqual({ code: 'ai_busy', message: 'AI help is busy. Try again soon.', retryAfterSeconds: 13 });
    // The refused call was given back, so the one allowed call still works.
    expect((await h.call('POST', URL, { session: s, body: body('Plants make food.') })).status).toBe(200);
  });

  it('has its own per-minute limit of 15 by default', async () => {
    const r = scriptedRouter([GOOD]);
    const h = await createHarness({
      rateLimit: { perMinute: 300, authPerMinute: 300 },
      studyHelp: createStudyHelp({ enabled: true, router: r.router }),
    });
    const s = await h.signIn('sh-rate');
    const statuses: number[] = [];
    for (let i = 0; i < 17; i++) {
      statuses.push((await h.call('POST', URL, { session: s, body: body('Plants make food.'), headers: { 'x-forwarded-for': '198.51.100.20' } })).status);
    }
    expect(statuses.filter(code => code === 200)).toHaveLength(15);
    expect(statuses.filter(code => code === 429)).toHaveLength(2);
  });
});

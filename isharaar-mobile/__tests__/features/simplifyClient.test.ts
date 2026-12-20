import { ApiError } from '@/features/online/account/apiClient';
import { AccountError } from '@/features/online/account/accountService';
import {
  buildRequest,
  createSimplifyClient,
  failureFor,
  parseSimplifyResponse,
  SIMPLIFY_LIMITS,
} from '@/features/online/studyHelp/simplifyClient';

const good = {
  simpleLines: ['Plants make food.', 'They use sunlight.'],
  keyTerms: [{ term: 'photosynthesis', signSynonyms: ['food', 'sun'], glossHint: 'how plants make food' }],
  visualExample: 'A leaf is a tiny kitchen.',
  modelUsed: 'gemini-3.8-flash',
};

describe('buildRequest', () => {
  it('collapses whitespace and cuts long text to the server limit', () => {
    const req = buildRequest({ text: `  a   b\n\nc ${'x'.repeat(2000)}`, lang: 'en' });
    expect(req.text.startsWith('a b c ')).toBe(true);
    expect(req.text.length).toBe(SIMPLIFY_LIMITS.textMax);
  });

  it('drops invalid optional fields and dedupes known words', () => {
    const req = buildRequest({ text: 'Plants grow', lang: 'hi', grade: 13, subject: '  ', knownWords: ['tree', 'tree', '', 'y'.repeat(41)] });
    expect(req).toEqual({ text: 'Plants grow', lang: 'hi', knownWords: ['tree'] });
  });

  it('keeps a valid grade and subject', () => {
    expect(buildRequest({ text: 'Plants grow', lang: 'en', grade: 6, subject: 'science' })).toEqual({
      text: 'Plants grow',
      lang: 'en',
      grade: 6,
      subject: 'science',
    });
  });
});

describe('parseSimplifyResponse', () => {
  it('accepts a well-formed answer', () => {
    expect(parseSimplifyResponse(good)).toEqual(good);
  });

  it('rejects an answer without lines', () => {
    expect(parseSimplifyResponse({ ...good, simpleLines: [] })).toBeNull();
    expect(parseSimplifyResponse(null)).toBeNull();
    expect(parseSimplifyResponse('text')).toBeNull();
  });

  it('trims oversized and malformed parts instead of failing', () => {
    const parsed = parseSimplifyResponse({
      simpleLines: ['one', 2, 'two', 'three', 'four', 'five'],
      keyTerms: [null, { term: '' }, { term: 'leaf', signSynonyms: 'nope', glossHint: 5 }],
      visualExample: 7,
    });
    expect(parsed).toEqual({
      simpleLines: ['one', 'two', 'three', 'four'],
      keyTerms: [{ term: 'leaf', signSynonyms: [], glossHint: '' }],
      visualExample: '',
      modelUsed: '',
    });
  });
});

describe('failureFor', () => {
  const api = (status: number, code: string, extra: Record<string, unknown> = {}) =>
    new AccountError(status >= 500 ? 'error' : 'rejected', { api: new ApiError(status, code, code, extra) });

  it('maps server codes to calm reasons', () => {
    expect(failureFor(new AccountError('offline'))).toEqual({ reason: 'offline' });
    expect(failureFor(new AccountError('not-signed-in'))).toEqual({ reason: 'not-signed-in' });
    expect(failureFor(api(503, 'ai_busy', { retryAfterSeconds: 42 }))).toEqual({ reason: 'busy', retryAfterSeconds: 42 });
    expect(failureFor(api(429, 'rate_limited'))).toEqual({ reason: 'busy', retryAfterSeconds: undefined });
    expect(failureFor(api(429, 'ai_quota_exceeded'))).toEqual({ reason: 'quota' });
    expect(failureFor(api(503, 'ai_disabled'))).toEqual({ reason: 'disabled' });
    expect(failureFor(api(502, 'ai_bad_output'))).toEqual({ reason: 'error' });
    expect(failureFor(new Error('boom'))).toEqual({ reason: 'error' });
  });
});

describe('createSimplifyClient', () => {
  it('sends the cleaned request and returns the parsed answer', async () => {
    const send = jest.fn(async () => good);
    const simplify = createSimplifyClient(send);
    await expect(simplify({ text: ' Plants  make food ', lang: 'en' })).resolves.toEqual({ ok: true, result: good });
    expect(send).toHaveBeenCalledWith({ text: 'Plants make food', lang: 'en' });
  });

  it('turns a thrown account error into a reason', async () => {
    const simplify = createSimplifyClient(async () => {
      throw new AccountError('offline');
    });
    await expect(simplify({ text: 'Plants grow', lang: 'en' })).resolves.toEqual({ ok: false, reason: 'offline' });
  });

  it('never calls the server for text that is too short', async () => {
    const send = jest.fn();
    await expect(createSimplifyClient(send)({ text: ' a ', lang: 'en' })).resolves.toEqual({ ok: false, reason: 'error' });
    expect(send).not.toHaveBeenCalled();
  });

  it('treats a malformed answer as an error', async () => {
    await expect(createSimplifyClient(async () => ({ nope: true }))({ text: 'Plants grow', lang: 'en' })).resolves.toEqual({
      ok: false,
      reason: 'error',
    });
  });
});

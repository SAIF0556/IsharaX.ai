import { ApiError, createApiClient, NetworkError, type ApiClientDeps } from '@/features/online/account/apiClient';

const reply = (status: number, body?: unknown) =>
  ({ ok: status >= 200 && status < 300, status, text: async () => (body === undefined ? '' : typeof body === 'string' ? body : JSON.stringify(body)) }) as Response;

function client(impl: (url: string, init: RequestInit) => Promise<Response>) {
  const fetchMock = jest.fn(impl);
  return { fetchMock, api: createApiClient({ baseUrl: 'https://api.example.org/', fetch: fetchMock as unknown as ApiClientDeps['fetch'], timeoutMs: 50 }) };
}

describe('the account API client', () => {
  it('sends JSON with the access and role tokens, and joins the base URL once', async () => {
    const { api, fetchMock } = client(async () => reply(200, { ok: true }));
    const result = await api.request('POST', '/v1/students', { body: { nickname: 'Kid' }, accessToken: 'A', roleToken: 'R' });
    expect(result).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.example.org/v1/students');
    expect(init.method).toBe('POST');
    expect(init.body).toBe('{"nickname":"Kid"}');
    expect(init.headers).toMatchObject({ authorization: 'Bearer A', 'x-role-token': 'R', 'content-type': 'application/json' });
  });

  it('sends no body, content type or tokens when there are none', async () => {
    const { api, fetchMock } = client(async () => reply(200, {}));
    await api.request('GET', '/healthz');
    const init = (fetchMock.mock.calls[0] as [string, RequestInit])[1];
    expect(init.body).toBeUndefined();
    expect(init.headers).toEqual({ accept: 'application/json' });
  });

  it('returns undefined for an empty 204', async () => {
    const { api } = client(async () => reply(204));
    expect(await api.request('POST', '/v1/auth/logout', { body: {} })).toBeUndefined();
  });

  it('turns the server error body into an ApiError with its code and extra fields', async () => {
    const { api } = client(async () => reply(423, { error: { code: 'pin_locked', message: 'Too many', retryAfterSeconds: 120 } }));
    await expect(api.request('POST', '/x')).rejects.toMatchObject({ name: 'ApiError', status: 423, code: 'pin_locked', extra: { retryAfterSeconds: 120 } });
  });

  it('copes with an error that is not our server (a gateway page, an empty body)', async () => {
    const html = client(async () => reply(502, '<html>Bad gateway</html>'));
    await expect(html.api.request('GET', '/x')).rejects.toMatchObject({ code: 'bad_response', status: 502 });
    const empty = client(async () => reply(500));
    await expect(empty.api.request('GET', '/x')).rejects.toMatchObject({ code: 'http_error', status: 500 });
  });

  it('reports no network and a timeout as NetworkError', async () => {
    const down = client(async () => {
      throw new TypeError('Network request failed');
    });
    await expect(down.api.request('GET', '/x')).rejects.toBeInstanceOf(NetworkError);
    const slow = client((_url, init) => new Promise<Response>((_resolve, reject) => init.signal?.addEventListener('abort', () => reject(new Error('aborted')))));
    await expect(slow.api.request('GET', '/x')).rejects.toBeInstanceOf(NetworkError);
  });

  it('keeps ApiError and NetworkError distinct', () => {
    expect(new ApiError(400, 'x', 'm')).not.toBeInstanceOf(NetworkError);
  });
});

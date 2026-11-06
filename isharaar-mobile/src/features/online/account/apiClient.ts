/** A server answered with an error. `code` is the server's stable machine-readable reason. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly extra: Record<string, unknown>;
  constructor(status: number, code: string, message: string, extra: Record<string, unknown> = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.extra = extra;
  }
}

/** No answer at all: offline, DNS, timeout. The offline core carries on; the caller decides what to tell the person. */
export class NetworkError extends Error {
  constructor() {
    super('The account server could not be reached.');
    this.name = 'NetworkError';
  }
}

export interface RequestOptions {
  body?: unknown;
  accessToken?: string;
  roleToken?: string;
}

export interface ApiClient {
  request<T>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, options?: RequestOptions): Promise<T>;
}

export interface ApiClientDeps {
  baseUrl: string;
  fetch: typeof fetch;
  timeoutMs?: number;
}

/** A small JSON client for the account server. It never logs: requests carry tokens and personal details. */
export function createApiClient({ baseUrl, fetch: doFetch, timeoutMs = 15_000 }: ApiClientDeps): ApiClient {
  const root = baseUrl.replace(/\/+$/, '');
  return {
    async request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
      const headers: Record<string, string> = { accept: 'application/json' };
      if (options.body !== undefined) {
        headers['content-type'] = 'application/json';
      }
      if (options.accessToken) {
        headers.authorization = `Bearer ${options.accessToken}`;
      }
      if (options.roleToken) {
        headers['x-role-token'] = options.roleToken;
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      let response: Response;
      let text: string;
      try {
        response = await doFetch(`${root}${path}`, {
          method,
          headers,
          body: options.body === undefined ? undefined : JSON.stringify(options.body),
          signal: controller.signal,
        });
        text = await response.text();
      } catch {
        throw new NetworkError();
      } finally {
        clearTimeout(timer);
      }
      let parsed: unknown;
      try {
        parsed = text ? JSON.parse(text) : undefined;
      } catch {
        // A proxy or gateway answered with something that is not our server.
        throw new ApiError(response.status, 'bad_response', 'The server sent something unreadable');
      }
      if (!response.ok) {
        const error = (parsed as { error?: { code?: unknown; message?: unknown } } | undefined)?.error;
        const { code, message, ...extra } = (error ?? {}) as Record<string, unknown>;
        throw new ApiError(
          response.status,
          typeof code === 'string' ? code : 'http_error',
          typeof message === 'string' ? message : `HTTP ${response.status}`,
          extra,
        );
      }
      return parsed as T;
    },
  };
}

/** The client over the platform's own `fetch`. The only place outside tests that names it. */
export function createFetchApiClient(baseUrl: string, timeoutMs?: number): ApiClient {
  return createApiClient({ baseUrl, fetch: (input, init) => fetch(input, init), timeoutMs });
}


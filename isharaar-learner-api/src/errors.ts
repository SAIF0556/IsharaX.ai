import { z } from 'zod';

export class HttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly extra: Record<string, unknown>;
  constructor(status: number, code: string, message: string = code, extra: Record<string, unknown> = {}) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
    this.extra = extra;
  }
}

/** Validates request data; any problem becomes a 400 with the failing fields listed. */
export function parse<S extends z.ZodType>(schema: S, data: unknown): z.output<S> {
  const result = schema.safeParse(data ?? {});
  if (!result.success) {
    throw new HttpError(400, 'validation_error', 'Request is not valid', {
      issues: result.error.issues.map(i => ({ path: i.path.join('.'), message: i.message })),
    });
  }
  return result.data;
}

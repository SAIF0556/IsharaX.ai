import pino from 'pino';

// The content plane holds no learner data, but logs still ship to the Indian log store with
// 180-day retention (BE-OPS.1), so credentials and signed URLs are redacted by default.
const REDACT_PATHS = [
  '*.password',
  '*.secret',
  '*.token',
  '*.authorization',
  '*.privateKey',
  '*.connectionString',
  '*.signedUrl',
  'req.headers.authorization',
  'req.headers.cookie',
];

export type Logger = pino.Logger;

export function createLogger(level: string = process.env.LOG_LEVEL ?? 'info'): Logger {
  return pino({
    level,
    base: { service: 'isharaar-content-pipeline' },
    redact: { paths: REDACT_PATHS, censor: '[redacted]' },
    timestamp: pino.stdTimeFunctions.isoTime,
  });
}

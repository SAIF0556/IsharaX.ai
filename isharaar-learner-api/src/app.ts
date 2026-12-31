import rateLimit from '@fastify/rate-limit';
import Fastify, { type FastifyInstance } from 'fastify';
import { HttpError } from './errors.ts';
import type { Ctx } from './context.ts';
import { registerAdminRoutes } from './routes/admin.ts';
import { registerAuthRoutes } from './routes/auth.ts';
import { registerConsentRoutes } from './routes/consents.ts';
import { registerMeRoutes } from './routes/me.ts';
import { registerMediaRoutes } from './routes/media.ts';
import { registerParentRoutes } from './routes/parents.ts';
import { registerSignInRoutes } from './routes/signIns.ts';
import { registerStudentRoutes } from './routes/students.ts';
import { createStudyHelp, registerStudyHelpRoutes, type StudyHelp } from './routes/studyHelp.ts';
import { registerTeacherRoutes } from './routes/teachers.ts';
import { registerTutorRoutes } from './routes/tutors.ts';

export interface RateLimits {
  /** Requests per minute per client address, for every route. */
  perMinute: number;
  /** A tighter limit for the sign-in, refresh, PIN and role-unlock routes. */
  authPerMinute: number;
  /** The AI study-help routes, which spend model quota (default 15). */
  studyHelpPerMinute?: number;
}

export const DEFAULT_RATE_LIMITS: RateLimits = { perMinute: 300, authPerMinute: 30, studyHelpPerMinute: 15 };
const DEFAULT_STUDY_HELP_PER_MINUTE = 15;

export interface AppOptions {
  logger?: boolean;
  /** `false` turns throttling off (tests only). */
  rateLimit?: RateLimits | false;
  /**
   * How many proxies sit in front of the server (default 1: the host's load balancer). The client address is read
   * that many hops from the connection, so a client cannot choose its own address with a made-up X-Forwarded-For.
   */
  trustProxyHops?: number;
  /** AI study help (FRD AGENT-01, AGENT-03 Part B). Left out, the routes answer `ai_disabled`. */
  studyHelp?: StudyHelp;
}

export function buildApp(ctx: Ctx, options: AppOptions = {}): FastifyInstance {
  const hops = options.trustProxyHops ?? 1;
  // Hop 0 is the connection itself, hop 1 the proxy behind it, and so on: trust only the first `hops` of them.
  const app = Fastify({ logger: options.logger ?? false, bodyLimit: 64 * 1024, trustProxy: (_address, hop) => hop < hops });
  const limits = options.rateLimit === undefined ? DEFAULT_RATE_LIMITS : options.rateLimit;
  const studyHelp = options.studyHelp ?? createStudyHelp({ enabled: false, router: null });

  app.setErrorHandler((error, req, reply) => {
    if (error instanceof HttpError) {
      return reply.code(error.status).send({ error: { code: error.code, message: error.message, ...error.extra } });
    }
    const status = (error as { statusCode?: number }).statusCode;
    if (status === 429) {
      return reply.code(429).send({ error: { code: 'rate_limited', message: 'Too many requests. Try again shortly.' } });
    }
    if (typeof status === 'number' && status >= 400 && status < 500) {
      return reply.code(status).send({ error: { code: 'bad_request', message: 'Request could not be read' } });
    }
    req.log.error({ err: error }, 'unhandled error');
    return reply.code(500).send({ error: { code: 'internal_error', message: 'Something went wrong' } });
  });
  app.setNotFoundHandler((_req, reply) => reply.code(404).send({ error: { code: 'not_found', message: 'No such route' } }));

  app.get('/healthz', { config: { rateLimit: false } }, async () => {
    await ctx.pool.query('select 1');
    return { ok: true };
  });

  // A client address gets a generous overall limit, and the routes that check secrets get a tighter one.
  // (Behind a proxy the address is taken from X-Forwarded-For: see `trustProxy`.)
  const throttled = async (instance: FastifyInstance, perMinute: number) => {
    if (limits) {
      await instance.register(rateLimit, { max: perMinute, timeWindow: '1 minute', hook: 'onRequest' });
    }
  };
  app.register(async scope => {
    await throttled(scope, limits ? limits.authPerMinute : 0);
    registerAuthRoutes(scope, ctx);
    registerSignInRoutes(scope, ctx);
  });
  app.register(async scope => {
    await throttled(scope, limits ? limits.perMinute : 0);
    registerAdminRoutes(scope, ctx);
    registerMediaRoutes(scope, ctx);
    registerMeRoutes(scope, ctx);
    registerParentRoutes(scope, ctx);
    registerStudentRoutes(scope, ctx);
    registerConsentRoutes(scope, ctx);
    registerTeacherRoutes(scope, ctx);
    registerTutorRoutes(scope, ctx);
  });
  app.register(async scope => {
    await throttled(scope, limits ? (limits.studyHelpPerMinute ?? DEFAULT_STUDY_HELP_PER_MINUTE) : 0);
    registerStudyHelpRoutes(scope, ctx, studyHelp);
  });
  return app;
}

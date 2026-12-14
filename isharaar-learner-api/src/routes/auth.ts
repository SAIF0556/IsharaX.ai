import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { hashPin, isValidPin, verifyPin } from '../auth/pin.ts';
import {
  ACCESS_TTL_SECONDS,
  hashRefreshToken,
  newRefreshToken,
  REFRESH_TTL_SECONDS,
  signAccessToken,
  signRoleToken,
} from '../auth/tokens.ts';
import { audit, tx, type Ctx, type Queryable } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { authenticate, rolesOf, type UserRow } from '../guards.ts';

const MAX_PIN_ATTEMPTS = 5;
const LOCK_MINUTES = 5;

const pinField = z.string().refine(isValidPin, 'PIN must be exactly 6 digits');
const deviceId = z.string().min(1).max(128);

const loginBody = z.object({
  idToken: z.string().min(1),
  deviceId,
  // Technical facts about the install, for support and trends. Not behaviour.
  device: z
    .object({
      platform: z.enum(['ios', 'android', 'web']).optional(),
      appVersion: z.string().max(32).optional(),
      osVersion: z.string().max(32).optional(),
      locale: z.string().max(16).optional(),
    })
    .optional(),
});
const refreshBody = z.object({ refreshToken: z.string().min(1) });
const setPinBody = z.object({ pin: pinField, currentPin: pinField.optional(), idToken: z.string().min(1).optional() });
const unlockBody = z.union([
  z.object({ role: z.enum(['parent', 'teacher', 'admin']), pin: pinField }),
  z.object({ role: z.enum(['parent', 'teacher', 'admin']), idToken: z.string().min(1) }),
]);

async function storeRefreshToken(db: Queryable, userId: string, device: string, familyId: string) {
  const refresh = newRefreshToken();
  await db.query(
    `insert into refresh_tokens (user_id, family_id, token_hash, device_id, expires_at)
     values ($1, $2, $3, $4, now() + make_interval(secs => $5))`,
    [userId, familyId, refresh.hash, device, REFRESH_TTL_SECONDS],
  );
  return refresh.token;
}

async function issueSession(ctx: Ctx, userId: string, device: string, familyId: string = randomUUID(), db: Queryable = ctx.pool) {
  const refreshToken = await storeRefreshToken(db, userId, device, familyId);
  return {
    accessToken: await signAccessToken(ctx.jwtSecret, userId),
    accessTokenExpiresIn: ACCESS_TTL_SECONDS,
    refreshToken,
  };
}

/**
 * Checks a PIN. A wrong PIN counts toward a lockout; reaching the limit locks the PIN for a while.
 * The counter is updated outside any transaction so a failure is never rolled back.
 */
async function checkPin(ctx: Ctx, user: UserRow, pin: string): Promise<void> {
  if (!user.pin_hash) {
    throw new HttpError(409, 'pin_not_set', 'Set a PIN first');
  }
  const reserved = await ctx.pool.query<{ attempts: number }>(
    `update users
     set pin_failed_attempts = pin_failed_attempts + 1
     where id = $1 and (pin_locked_until is null or pin_locked_until <= now())
     returning pin_failed_attempts as attempts`,
    [user.id],
  );
  if (reserved.rowCount === 0) {
    const { rows } = await ctx.pool.query<{ seconds: string | null }>(
      'select extract(epoch from (pin_locked_until - now())) as seconds from users where id = $1',
      [user.id],
    );
    const wait = Number(rows[0]?.seconds ?? 0);
    throw new HttpError(423, 'pin_locked', 'Too many wrong PINs. Try again later.', {
      retryAfterSeconds: Math.max(1, Math.ceil(wait)),
    });
  }
  const attempts = reserved.rows[0]!.attempts;
  if (attempts > MAX_PIN_ATTEMPTS) {
    await ctx.pool.query(
      `update users set
         pin_locked_until = coalesce(pin_locked_until, now() + make_interval(mins => $2)),
         pin_failed_attempts = 0
       where id = $1`,
      [user.id, LOCK_MINUTES],
    );
    throw new HttpError(423, 'pin_locked', 'Too many wrong PINs. Try again later.', {
      retryAfterSeconds: LOCK_MINUTES * 60,
    });
  }
  if (await verifyPin(pin, user.pin_hash)) {
    await ctx.pool.query('update users set pin_failed_attempts = 0, pin_locked_until = null where id = $1', [user.id]);
    return;
  }
  if (attempts >= MAX_PIN_ATTEMPTS) {
    await ctx.pool.query(
      `update users set
         pin_locked_until = now() + make_interval(mins => $2),
         pin_failed_attempts = 0
       where id = $1`,
      [user.id, LOCK_MINUTES],
    );
  }
  throw new HttpError(401, 'wrong_pin', 'That PIN is not correct');
}

/** A fresh Google sign-in for the SAME account counts as proof of identity (PIN recovery, re-auth). */
async function checkFreshGoogle(ctx: Ctx, user: UserRow, idToken: string): Promise<void> {
  const identity = await ctx.google.verify(idToken);
  if (identity.sub !== user.google_sub) {
    throw new HttpError(401, 'invalid_google_token', 'That Google account is not this account');
  }
}

export function registerAuthRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.post('/v1/auth/google', async (req, reply) => {
    const body = parse(loginBody, req.body);
    const identity = await ctx.google.verify(body.idToken);
    if (!identity.emailVerified) {
      throw new HttpError(401, 'email_not_verified', 'Your Google email is not verified');
    }
    const { rows } = await ctx.pool.query<UserRow>(
      `insert into users (google_sub, email, email_verified) values ($1, $2, true)
       on conflict (google_sub) do update set email = excluded.email, updated_at = now()
       returning id, google_sub, email, pin_hash, pin_locked_until, status`,
      [identity.sub, identity.email],
    );
    const user = rows[0]!;
    const session = await issueSession(ctx, user.id, body.deviceId);
    await ctx.pool.query(
      `insert into devices (user_id, device_id, platform, app_version, os_version, locale) values ($1, $2, $3, $4, $5, $6)
       on conflict (user_id, device_id) do update set platform = coalesce(excluded.platform, devices.platform),
         app_version = coalesce(excluded.app_version, devices.app_version), os_version = coalesce(excluded.os_version, devices.os_version),
         locale = coalesce(excluded.locale, devices.locale), last_seen = now()`,
      [user.id, body.deviceId, body.device?.platform ?? null, body.device?.appVersion ?? null, body.device?.osVersion ?? null, body.device?.locale ?? null],
    );
    await audit(ctx.pool, { actor: user.id, action: 'auth.login', meta: { deviceId: body.deviceId }, ip: req.ip });
    return reply.send({
      ...session,
      user: { id: user.id, email: user.email, status: user.status, roles: await rolesOf(ctx, user.id), hasPin: user.pin_hash !== null },
    });
  });

  // Refresh tokens rotate on every use. Presenting one that was already used means it leaked:
  // the whole family (every token descended from that login) is revoked.
  app.post('/v1/auth/refresh', async (req, reply) => {
    const { refreshToken } = parse(refreshBody, req.body);
    const hash = hashRefreshToken(refreshToken);
    const outcome = await tx(ctx, async client => {
      const { rows } = await client.query<{
        id: string;
        user_id: string;
        family_id: string;
        device_id: string;
        revoked: boolean;
        expired: boolean;
      }>(
        `select id, user_id, family_id, device_id, revoked_at is not null as revoked, expires_at <= now() as expired
         from refresh_tokens where token_hash = $1 for update`,
        [hash],
      );
      const row = rows[0];
      if (!row) {
        return { ok: false as const, error: 'invalid_refresh_token' as const };
      }
      if (row.revoked) {
        await client.query('update refresh_tokens set revoked_at = now() where family_id = $1 and revoked_at is null', [row.family_id]);
        await audit(client, { actor: row.user_id, action: 'auth.refresh_reuse_detected', ip: req.ip });
        return { ok: false as const, error: 'refresh_token_reused' as const };
      }
      if (row.expired) {
        return { ok: false as const, error: 'invalid_refresh_token' as const };
      }
      const owner = await client.query<{ status: string }>('select status from users where id = $1', [row.user_id]);
      if (owner.rows[0]?.status !== 'active') {
        return { ok: false as const, error: 'invalid_refresh_token' as const };
      }
      await client.query('update refresh_tokens set revoked_at = now() where id = $1', [row.id]);
      const refreshToken = await storeRefreshToken(client, row.user_id, row.device_id, row.family_id);
      return { ok: true as const, userId: row.user_id, refreshToken };
    });
    if (!outcome.ok) {
      throw new HttpError(401, outcome.error, 'Sign in again');
    }
    return reply.send({
      accessToken: await signAccessToken(ctx.jwtSecret, outcome.userId),
      accessTokenExpiresIn: ACCESS_TTL_SECONDS,
      refreshToken: outcome.refreshToken,
    });
  });

  app.post('/v1/auth/logout', async (req, reply) => {
    const { refreshToken } = parse(refreshBody, req.body);
    await ctx.pool.query(
      `update refresh_tokens set revoked_at = now()
       where family_id = (select family_id from refresh_tokens where token_hash = $1) and revoked_at is null`,
      [hashRefreshToken(refreshToken)],
    );
    return reply.code(204).send();
  });

  // Set the first PIN with just a signed-in device. Changing it needs the current PIN or a fresh Google sign-in.
  app.put('/v1/auth/pin', async (req, reply) => {
    const { user } = await authenticate(req, ctx);
    const body = parse(setPinBody, req.body);
    if (user.pin_hash) {
      if (body.currentPin) {
        await checkPin(ctx, user, body.currentPin);
      } else if (body.idToken) {
        await checkFreshGoogle(ctx, user, body.idToken);
      } else {
        throw new HttpError(403, 'reauth_required', 'Give your current PIN or sign in with Google again');
      }
    }
    await ctx.pool.query(
      'update users set pin_hash = $2, pin_failed_attempts = 0, pin_locked_until = null, updated_at = now() where id = $1',
      [user.id, await hashPin(body.pin)],
    );
    await audit(ctx.pool, { actor: user.id, action: user.pin_hash ? 'auth.pin_changed' : 'auth.pin_set', ip: req.ip });
    return reply.code(204).send();
  });

  // Opens a role for 15 minutes. Student mode never calls this: it needs no PIN and reaches nothing sensitive.
  app.post('/v1/auth/role-unlock', async (req, reply) => {
    const { user } = await authenticate(req, ctx, { allowPendingDeletion: true });
    const body = parse(unlockBody, req.body);
    const held = await ctx.pool.query('select 1 from user_roles where user_id = $1 and role = $2', [user.id, body.role]);
    if (held.rowCount === 0) {
      throw new HttpError(403, 'role_not_granted', `This account is not a ${body.role}`);
    }
    if ('pin' in body) {
      await checkPin(ctx, user, body.pin);
    } else {
      await checkFreshGoogle(ctx, user, body.idToken);
    }
    const { token, expiresAt } = await signRoleToken(ctx.jwtSecret, user.id, body.role);
    const expiresIn = Math.max(0, Math.round((expiresAt.getTime() - Date.now()) / 1000));
    await audit(ctx.pool, { actor: user.id, action: 'auth.role_unlocked', meta: { role: body.role }, ip: req.ip });
    return reply.send({ roleToken: token, role: body.role, expiresAt: expiresAt.toISOString(), expiresIn });
  });
}

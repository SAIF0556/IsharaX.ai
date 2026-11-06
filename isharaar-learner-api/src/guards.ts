import type { FastifyRequest } from 'fastify';
import { verifyAccessToken, verifyRoleToken } from './auth/tokens.ts';
import { audit, type Ctx } from './context.ts';
import { HttpError } from './errors.ts';
import { can, type Capability, type Role } from './rbac.ts';

export interface UserRow {
  id: string;
  google_sub: string;
  email: string;
  pin_hash: string | null;
  pin_locked_until: Date | null;
  status: 'active' | 'deletion_pending';
}

export interface Authed {
  user: UserRow;
}
export interface RoleAuthed extends Authed {
  role: Role;
}

function bearer(req: FastifyRequest): string {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    throw new HttpError(401, 'invalid_token', 'Sign in first');
  }
  return header.slice('Bearer '.length);
}

/** The device is signed in. A pending-deletion account is refused unless the route says it may be used. */
export async function authenticate(req: FastifyRequest, ctx: Ctx, options: { allowPendingDeletion?: boolean } = {}): Promise<Authed> {
  const { userId } = await verifyAccessToken(ctx.jwtSecret, bearer(req));
  const { rows } = await ctx.pool.query<UserRow>(
    'select id, google_sub, email, pin_hash, pin_locked_until, status from users where id = $1',
    [userId],
  );
  const user = rows[0];
  if (!user) {
    throw new HttpError(401, 'invalid_token', 'Account no longer exists');
  }
  if (user.status !== 'active' && !options.allowPendingDeletion) {
    throw new HttpError(403, 'account_pending_deletion', 'This account is scheduled for deletion');
  }
  return { user };
}

/**
 * The device is signed in AND the person passed the PIN gate for a role that grants `capability`.
 * The role is re-read from the database on every call, so removing a role takes effect at once.
 */
export async function requireCapability(
  req: FastifyRequest,
  ctx: Ctx,
  capability: Capability,
  options: { allowPendingDeletion?: boolean } = {},
): Promise<RoleAuthed> {
  const authed = await authenticate(req, ctx, options);
  const raw = req.headers['x-role-token'];
  if (typeof raw !== 'string') {
    throw new HttpError(403, 'role_locked', 'Unlock a role with your PIN first');
  }
  const { userId, role } = await verifyRoleToken(ctx.jwtSecret, raw);
  if (userId !== authed.user.id) {
    throw new HttpError(401, 'invalid_role_token');
  }
  const held = await ctx.pool.query('select 1 from user_roles where user_id = $1 and role = $2', [userId, role]);
  if (held.rowCount === 0) {
    throw new HttpError(403, 'role_not_granted', 'You no longer hold this role');
  }
  if (!can(role, capability)) {
    await audit(ctx.pool, { actor: userId, action: 'rbac.denied', meta: { role, capability }, ip: req.ip });
    throw new HttpError(403, 'forbidden', `Role ${role} may not do this`);
  }
  return { ...authed, role };
}

export async function rolesOf(ctx: Ctx, userId: string): Promise<Role[]> {
  const { rows } = await ctx.pool.query<{ role: Role }>('select role from user_roles where user_id = $1 order by role', [userId]);
  return rows.map(r => r.role);
}

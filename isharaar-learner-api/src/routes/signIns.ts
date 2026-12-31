import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { deviceField, deviceIdField, upsertDevice, upsertGoogleUser } from '../accounts.ts';
import { audit, tx, type Ctx } from '../context.ts';
import { deleteAccount } from '../db/deleteAccount.ts';
import { HttpError, parse } from '../errors.ts';
import { SELF_SERVICE_ROLES } from '../rbac.ts';

const recordBody = z.object({
  idToken: z.string().min(1),
  deviceId: deviceIdField,
  device: deviceField,
  role: z.enum(SELF_SERVICE_ROLES),
  /** Which version of the "save your sign-in online" notice the person agreed to. */
  noticeVersion: z.string().min(1).max(40),
});
const deleteBody = z.object({ idToken: z.string().min(1) });

/**
 * Sign-in records: an adult who agreed is saved as an account with a role, a device and that agreement, and nothing
 * else. There is no PIN and no session here, so these routes open nothing: they only add or erase the record of the
 * person whose fresh Google token was sent. No client address is stored, because the audit log cannot be erased.
 */
export function registerSignInRoutes(app: FastifyInstance, ctx: Ctx): void {
  // Safe to repeat: the phone retries until it gets an answer.
  app.post('/v1/sign-ins', async (req, reply) => {
    const body = parse(recordBody, req.body);
    const identity = await ctx.google.verify(body.idToken);
    if (!identity.emailVerified) {
      throw new HttpError(401, 'email_not_verified', 'Your Google email is not verified');
    }
    await tx(ctx, async client => {
      const user = await upsertGoogleUser(client, identity);
      if (user.status !== 'active') {
        throw new HttpError(403, 'account_pending_deletion', 'This account is scheduled for deletion');
      }
      // The first role only, as in POST /v1/me/roles: adding a second one needs a PIN-unlocked role.
      await client.query(
        `insert into user_roles (user_id, role) select $1, $2
         where not exists (select 1 from user_roles where user_id = $1)`,
        [user.id, body.role],
      );
      await upsertDevice(client, user.id, body.deviceId, body.device);
      const { rows } = await client.query<{ version: string; accepted: boolean }>(
        `select version, accepted from consents where user_id = $1 and type = 'terms' order by created_at desc limit 1`,
        [user.id],
      );
      if (!rows[0]?.accepted || rows[0].version !== body.noticeVersion) {
        await client.query("insert into consents (user_id, type, version, accepted) values ($1, 'terms', $2, true)", [user.id, body.noticeVersion]);
      }
      await audit(client, { actor: user.id, action: 'sign_in.recorded', meta: { role: body.role } });
    });
    return reply.send({ recorded: true });
  });

  // A fresh Google sign-in proves who is asking, as it does for a forgotten PIN. The answer never says whether a
  // record existed.
  app.post('/v1/sign-ins/delete', async (req, reply) => {
    const { idToken } = parse(deleteBody, req.body);
    const identity = await ctx.google.verify(idToken);
    await tx(ctx, async client => {
      const { rows } = await client.query<{ id: string }>('select id from users where google_sub = $1 for update', [identity.sub]);
      if (rows[0]) {
        await deleteAccount(client, rows[0].id);
      }
    });
    return reply.code(204).send();
  });
}

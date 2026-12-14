import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { audit, tx, type Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { authenticate, requireCapability, rolesOf } from '../guards.ts';
import { SELF_SERVICE_ROLES } from '../rbac.ts';
import { toParent, toStudent, toTeacher } from './serializers.ts';
import { PARENT_REQUEST_SELECT, toOwn as toTutorOwn, toParentRequest, toTeacherRequest } from './tutors.ts';

const addRoleBody = z.object({ role: z.enum(SELF_SERVICE_ROLES) });
const DELETION_GRACE_DAYS = 30;

export function registerMeRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.get('/v1/me', async (req, reply) => {
    const { user } = await authenticate(req, ctx, { allowPendingDeletion: true });
    const [roles, parent, teacher, students] = await Promise.all([
      rolesOf(ctx, user.id),
      ctx.pool.query('select * from parent_profiles where user_id = $1', [user.id]),
      ctx.pool.query('select * from teacher_profiles where user_id = $1', [user.id]),
      ctx.pool.query(
        `select count(*)::int as n from student_guardians g join students s on s.id = g.student_id
         where g.user_id = $1 and s.deleted_at is null`,
        [user.id],
      ),
    ]);
    return reply.send({
      id: user.id,
      email: user.email,
      status: user.status,
      hasPin: user.pin_hash !== null,
      roles,
      parentProfile: parent.rows[0] ? toParent(parent.rows[0]) : null,
      teacherProfile: teacher.rows[0] ? toTeacher(teacher.rows[0]) : null,
      studentCount: students.rows[0]?.n ?? 0,
    });
  });

  // The first role needs only a signed-in device. Adding another needs a PIN-unlocked role, so a stolen
  // access token alone cannot turn a parent account into a teacher account. Admin is never self-service.
  app.post('/v1/me/roles', async (req, reply) => {
    const { user } = await authenticate(req, ctx);
    const { role } = parse(addRoleBody, req.body);
    const existing = await rolesOf(ctx, user.id);
    if (existing.length > 0) {
      await requireCapability(req, ctx, 'account.manage');
    }
    await ctx.pool.query('insert into user_roles (user_id, role) values ($1, $2) on conflict do nothing', [user.id, role]);
    await audit(ctx.pool, { actor: user.id, action: 'roles.granted_self', meta: { role }, ip: req.ip });
    return reply.code(existing.includes(role) ? 200 : 201).send({ roles: await rolesOf(ctx, user.id) });
  });

  // Everything the service holds about this account, in one document (DPDP right of access).
  app.get('/v1/me/export', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'account.manage');
    const q = (sql: string) => ctx.pool.query(sql, [user.id]).then(r => r.rows);
    const [parent, teacher, tutor, sentRequests, receivedRequests, students, consents, roles, sessions, devices, log] = await Promise.all([
      q('select * from parent_profiles where user_id = $1'),
      q('select * from teacher_profiles where user_id = $1'),
      q('select * from tutor_profiles where owner_user_id = $1'),
      q(`${PARENT_REQUEST_SELECT} where exists (select 1 from student_guardians g where g.student_id = r.student_id and g.user_id = $1) order by r.created_at desc`),
      q('select r.* from tutor_requests r join tutor_profiles p on p.id = r.tutor_id where p.owner_user_id = $1 order by r.created_at desc'),
      q(`select s.*, g.is_primary from students s join student_guardians g on g.student_id = s.id
         where g.user_id = $1 and s.deleted_at is null`),
      q('select type, version, accepted, student_id, created_at from consents where user_id = $1 order by created_at'),
      rolesOf(ctx, user.id),
      q('select device_id, created_at, expires_at, revoked_at from refresh_tokens where user_id = $1 order by created_at'),
      q('select device_id, platform, app_version, os_version, locale, first_seen, last_seen from devices where user_id = $1'),
      q('select action, target_type, target_id, created_at from audit_log where actor_user_id = $1 order by id'),
    ]);
    await audit(ctx.pool, { actor: user.id, action: 'account.exported', ip: req.ip });
    return reply.send({
      exportedAt: new Date().toISOString(),
      account: { id: user.id, email: user.email, roles },
      parentProfile: parent[0] ? toParent(parent[0]) : null,
      teacherProfile: teacher[0] ? toTeacher(teacher[0]) : null,
      tutorProfile: tutor[0] ? toTutorOwn(tutor[0]) : null,
      tutorRequestsSent: sentRequests.map(toParentRequest),
      tutorRequestsReceived: receivedRequests.map(toTeacherRequest),
      students: students.map(toStudent),
      consents,
      sessions,
      devices,
      activity: log,
    });
  });

  // Deletion is scheduled, not immediate: the account stops working at once, and can be restored for 30 days.
  app.delete('/v1/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'account.manage');
    await tx(ctx, async client => {
      await client.query(
        `update users set status = 'deletion_pending', deletion_requested_at = now(), updated_at = now() where id = $1`,
        [user.id],
      );
      await client.query('update refresh_tokens set revoked_at = now() where user_id = $1 and revoked_at is null', [user.id]);
      await audit(client, { actor: user.id, action: 'account.deletion_requested', ip: req.ip });
    });
    const scheduled = new Date(Date.now() + DELETION_GRACE_DAYS * 24 * 60 * 60 * 1000);
    return reply.code(202).send({ deletionScheduledFor: scheduled.toISOString() });
  });

  app.post('/v1/me/deletion/cancel', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'account.manage', { allowPendingDeletion: true });
    if (user.status !== 'deletion_pending') {
      throw new HttpError(409, 'not_pending_deletion', 'This account is not scheduled for deletion');
    }
    await ctx.pool.query(
      `update users set status = 'active', deletion_requested_at = null, updated_at = now() where id = $1`,
      [user.id],
    );
    await audit(ctx.pool, { actor: user.id, action: 'account.deletion_cancelled', ip: req.ip });
    return reply.send({ status: 'active' });
  });
}

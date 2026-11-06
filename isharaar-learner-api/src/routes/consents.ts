import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { audit, tx, type Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { requireCapability } from '../guards.ts';
import { CONSENT_TYPES_BY_ROLE } from '../rbac.ts';

const CHILD_TYPES = ['child_data', 'teacher_share', 'sensitive_data'];

const consentBody = z.object({
  type: z.enum(['terms', 'child_data', 'analytics', 'teacher_share', 'marketing_contact', 'research', 'sensitive_data']),
  version: z.string().min(1).max(40),
  accepted: z.boolean(),
  studentId: z.uuid().optional(),
});

export function registerConsentRoutes(app: FastifyInstance, ctx: Ctx): void {
  // Append-only ledger. Withdrawing consent is a new row with accepted = false, never an edit.
  app.post('/v1/consents', async (req, reply) => {
    const { user, role } = await requireCapability(req, ctx, 'consents.give');
    const b = parse(consentBody, req.body);
    if (!CONSENT_TYPES_BY_ROLE[role].includes(b.type)) {
      throw new HttpError(403, 'forbidden', `A ${role} cannot give ${b.type} consent`);
    }
    const aboutChild = CHILD_TYPES.includes(b.type);
    if (aboutChild !== (b.studentId !== undefined)) {
      throw new HttpError(400, 'validation_error', aboutChild ? `${b.type} consent needs a studentId` : `${b.type} consent is not about a student`);
    }
    if (b.studentId) {
      const guardian = await ctx.pool.query(
        `select 1 from student_guardians g join students s on s.id = g.student_id
         where g.student_id = $1 and g.user_id = $2 and s.deleted_at is null`,
        [b.studentId, user.id],
      );
      if (guardian.rowCount === 0) {
        throw new HttpError(404, 'not_found', 'Student not found');
      }
    }
    const row = await tx(ctx, async client => {
      const { rows } = await client.query(
        `insert into consents (user_id, student_id, type, version, accepted, ip) values ($1, $2, $3, $4, $5, $6)
         returning id, type, version, accepted, student_id, created_at`,
        [user.id, b.studentId ?? null, b.type, b.version, b.accepted, req.ip],
      );
      // Withdrawing consent for sensitive child data erases that data now, not at some later clean-up.
      if (b.type === 'sensitive_data' && !b.accepted) {
        await client.query('update students set hearing_profile = null, hearing_aid = null, communication_modes = null, updated_at = now() where id = $1', [b.studentId]);
      }
      await audit(client, { actor: user.id, action: 'consent.recorded', targetType: 'consent', targetId: rows[0].id, meta: { type: b.type, accepted: b.accepted }, ip: req.ip });
      return rows[0];
    });
    return reply.code(201).send(present(row));
  });

  // The current state of each consent: the latest ledger row per type and student.
  app.get('/v1/consents', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'consents.give');
    const { rows } = await ctx.pool.query(
      `select distinct on (type, student_id) id, type, version, accepted, student_id, created_at
       from consents where user_id = $1 order by type, student_id, created_at desc`,
      [user.id],
    );
    return reply.send({ consents: rows.map(present) });
  });
}

const present = (r: Record<string, any>) => ({
  id: r['id'],
  type: r['type'],
  version: r['version'],
  accepted: r['accepted'],
  studentId: r['student_id'],
  recordedAt: r['created_at'],
});

import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { audit, tx, type Ctx, type Queryable } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { requireCapability } from '../guards.ts';
import { toStudent } from './serializers.ts';

const MAX_STUDENTS_PER_PARENT = 10;

const idParams = z.object({ id: z.uuid() });
const text = (max: number) => z.string().trim().max(max).nullish();

const studentFields = {
  nickname: z.string().trim().min(1).max(40),
  realName: z.string().trim().min(1).max(100).nullish(),
  ageBand: z.enum(['under_18', 'under_10', '10_12', '13_15', '16_17', '18_plus']),
  studyClass: z.number().int().min(1).max(12).nullish(),
  medium: z.enum(['en', 'hi']).nullish(),
  avatarId: z.string().min(1).max(40),
  gender: z.enum(['girl', 'boy', 'other', 'prefer_not']).nullish(),
  birthYear: z.number().int().min(2000).max(new Date().getFullYear()).nullish(),
  board: text(60),
  schoolName: text(120),
  schoolType: z.enum(['government', 'private', 'special_school', 'home', 'other']).nullish(),
  islLevel: z.enum(['none', 'beginner', 'intermediate', 'fluent']).nullish(),
  interests: z.array(z.string().trim().min(1).max(40)).max(10).nullish(),
  learningGoal: text(300),
  deviceAccess: z.enum(['own', 'shared', 'none']).nullish(),
  // Sensitive (health-related): kept only while the guardian's 'sensitive_data' consent for this student is in force.
  hearingProfile: z.enum(['deaf', 'hard_of_hearing', 'hearing', 'other']).nullish(),
  hearingAid: z.enum(['none', 'hearing_aid', 'cochlear', 'other']).nullish(),
  communicationModes: z.array(z.enum(['isl', 'speech', 'lip_reading', 'writing', 'other'])).max(5).nullish(),
};
type Field = keyof typeof studentFields;
const SENSITIVE: readonly Field[] = ['hearingProfile', 'hearingAid', 'communicationModes'];

const COLUMNS: Record<Field, string> = {
  nickname: 'nickname',
  realName: 'real_name',
  ageBand: 'age_band',
  studyClass: 'study_class',
  medium: 'medium',
  avatarId: 'avatar_id',
  gender: 'gender',
  birthYear: 'birth_year',
  board: 'board',
  schoolName: 'school_name',
  schoolType: 'school_type',
  islLevel: 'isl_level',
  interests: 'interests',
  learningGoal: 'learning_goal',
  deviceAccess: 'device_access',
  hearingProfile: 'hearing_profile',
  hearingAid: 'hearing_aid',
  communicationModes: 'communication_modes',
};

// Sent together with sensitive fields to record the guardian's consent in the same step.
const consentVersion = z.object({ sensitiveConsentVersion: z.string().min(1).max(40).optional() });
const createBody = z.object(studentFields).extend(consentVersion.shape);
const patchBody = z
  .object(studentFields)
  .partial()
  .extend(consentVersion.shape)
  .refine(b => Object.keys(b).some(k => k !== 'sensitiveConsentVersion'), 'Nothing to change');

const OWN_STUDENT = `
  select s.*, g.is_primary from students s
  join student_guardians g on g.student_id = s.id
  where s.id = $1 and g.user_id = $2 and s.deleted_at is null`;

async function sensitiveConsentInForce(db: Queryable, studentId: string): Promise<boolean> {
  const { rows } = await db.query(
    "select accepted from consents where student_id = $1 and type = 'sensitive_data' order by created_at desc limit 1",
    [studentId],
  );
  return rows[0]?.accepted === true;
}

/** Sensitive values can only be written (not cleared) while consent is in force, or when consent comes with the request. */
async function enforceSensitiveConsent(
  client: Queryable,
  args: { studentId: string; userId: string; touched: boolean; version: string | undefined; ip: string },
): Promise<void> {
  if (!args.touched || (await sensitiveConsentInForce(client, args.studentId))) {
    return;
  }
  if (!args.version) {
    throw new HttpError(409, 'consent_required', 'Health-related details need the parent’s consent first', { consent: 'sensitive_data' });
  }
  await client.query(
    "insert into consents (user_id, student_id, type, version, accepted, ip) values ($1, $2, 'sensitive_data', $3, true, $4)",
    [args.userId, args.studentId, args.version, args.ip],
  );
  await audit(client, { actor: args.userId, action: 'consent.recorded', targetType: 'student', targetId: args.studentId, meta: { type: 'sensitive_data', accepted: true }, ip: args.ip });
}

const touchesSensitive = (b: Record<string, unknown>) => SENSITIVE.some(f => b[f] !== undefined && b[f] !== null);

export function registerStudentRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.post('/v1/students', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'students.manage');
    const { sensitiveConsentVersion, ...b } = parse(createBody, req.body) as Record<string, any>;
    if (touchesSensitive(b) && !sensitiveConsentVersion) {
      throw new HttpError(409, 'consent_required', 'Health-related details need the parent’s consent first', { consent: 'sensitive_data' });
    }
    const student = await tx(ctx, async client => {
      // Serialise per parent so two parallel requests cannot both slip past the limit.
      await client.query('select pg_advisory_xact_lock(hashtext($1))', [user.id]);
      const count = await client.query<{ n: number }>(
        `select count(*)::int as n from student_guardians g join students s on s.id = g.student_id
         where g.user_id = $1 and g.is_primary and s.deleted_at is null`,
        [user.id],
      );
      if ((count.rows[0]?.n ?? 0) >= MAX_STUDENTS_PER_PARENT) {
        throw new HttpError(409, 'student_limit_reached', `A parent can add up to ${MAX_STUDENTS_PER_PARENT} students`);
      }
      const keys = (Object.keys(studentFields) as Field[]).filter(k => b[k] !== undefined);
      const { rows } = await client.query(
        `insert into students (${keys.map(k => COLUMNS[k]).join(', ')}) values (${keys.map((_, i) => `$${i + 1}`).join(', ')}) returning *`,
        keys.map(k => (k === 'interests' ? (b[k] ?? []) : b[k])),
      );
      const row = rows[0]!;
      await client.query('insert into student_guardians (student_id, user_id, is_primary) values ($1, $2, true)', [row.id, user.id]);
      await enforceSensitiveConsent(client, { studentId: row.id, userId: user.id, touched: touchesSensitive(b), version: sensitiveConsentVersion, ip: req.ip });
      await audit(client, { actor: user.id, action: 'student.created', targetType: 'student', targetId: row.id, ip: req.ip });
      return { ...row, is_primary: true };
    });
    return reply.code(201).send(toStudent(student));
  });

  app.get('/v1/students', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'students.manage');
    const { rows } = await ctx.pool.query(
      `select s.*, g.is_primary from students s join student_guardians g on g.student_id = s.id
       where g.user_id = $1 and s.deleted_at is null order by s.created_at`,
      [user.id],
    );
    return reply.send({ students: rows.map(toStudent) });
  });

  // A student that is not yours looks exactly like one that does not exist.
  app.get('/v1/students/:id', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'students.manage');
    const { id } = parse(idParams, req.params);
    const { rows } = await ctx.pool.query(OWN_STUDENT, [id, user.id]);
    if (!rows[0]) {
      throw new HttpError(404, 'not_found', 'Student not found');
    }
    return reply.send(toStudent(rows[0]));
  });

  app.patch('/v1/students/:id', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'students.manage');
    const { id } = parse(idParams, req.params);
    const { sensitiveConsentVersion, ...changes } = parse(patchBody, req.body) as Record<string, any>;
    const updated = await tx(ctx, async client => {
      const own = await client.query(OWN_STUDENT, [id, user.id]);
      if (!own.rows[0]) {
        throw new HttpError(404, 'not_found', 'Student not found');
      }
      await enforceSensitiveConsent(client, { studentId: id, userId: user.id, touched: touchesSensitive(changes), version: sensitiveConsentVersion, ip: req.ip });
      const keys = (Object.keys(changes) as Field[]).filter(k => changes[k] !== undefined);
      const { rows } = await client.query(
        `update students set ${keys.map((k, i) => `${COLUMNS[k]} = $${i + 2}`).join(', ')}, updated_at = now() where id = $1 returning *`,
        [id, ...keys.map(k => (k === 'interests' ? (changes[k] ?? []) : (changes[k] ?? null)))],
      );
      await audit(client, { actor: user.id, action: 'student.updated', targetType: 'student', targetId: id, meta: { fields: keys }, ip: req.ip });
      return { ...rows[0], is_primary: own.rows[0].is_primary };
    });
    return reply.send(toStudent(updated));
  });

  // Only the primary guardian can remove a student. Rows are soft-deleted; a purge job erases them later.
  app.delete('/v1/students/:id', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'students.manage');
    const { id } = parse(idParams, req.params);
    const own = await ctx.pool.query(OWN_STUDENT, [id, user.id]);
    if (!own.rows[0]) {
      throw new HttpError(404, 'not_found', 'Student not found');
    }
    if (!own.rows[0].is_primary) {
      throw new HttpError(403, 'primary_guardian_only', 'Only the primary guardian can remove a student');
    }
    // Deleting a learner removes every tutor request made for them, so no teacher keeps anything about them.
    await tx(ctx, async client => {
      await client.query('delete from tutor_requests where student_id = $1', [id]);
      await client.query('update students set deleted_at = now(), updated_at = now() where id = $1', [id]);
    });
    await audit(ctx.pool, { actor: user.id, action: 'student.deleted', targetType: 'student', targetId: id, ip: req.ip });
    return reply.code(204).send();
  });
}

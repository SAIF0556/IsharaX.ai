import type { FastifyInstance } from 'fastify';
import type pg from 'pg';
import { z } from 'zod';
import { audit, tx, type Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { requireCapability } from '../guards.ts';

/**
 * Tutor directory (the server copy of isharaar-mobile/src/features/tutors; rules in docs/tutor-directory.md).
 * Parents browse VERIFIED profiles and ask to get in touch; teachers manage their own profile and answer requests;
 * admins review. Contact details are released only to the parent whose request was accepted.
 */

export const MAX_BIO = 500;
export const MAX_MESSAGE = 300;
export const MAX_FEE = 50000;
export const MAX_OPEN_REQUESTS_PER_LEARNER = 5;

/** A phone number, e-mail address or link. Same test as the mobile app, plus the teacher-profile test. */
export function looksLikeContactDetails(text: string): boolean {
  return (
    /\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d[\s\-.]*\d/.test(text) ||
    /@|https?:|www\.|\.com\b|\.in\b|\.org\b|\.net\b|\.co\b|\.io\b/i.test(text)
  );
}

/** "98765 43210" or "+91 98765 43210" -> "9876543210"; null if it is not an Indian mobile number. */
export function normalisePhone(input: string): string | null {
  const digits = input.replace(/[\s\-()]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

const SLOTS = ['morning', 'afternoon', 'evening'] as const;
const noContact = (v: string) => !looksLikeContactDetails(v);
const NO_CONTACT_MSG = 'Do not put phone numbers, e-mail or links here';

const availability = z
  .array(z.object({ day: z.number().int().min(0).max(6), slots: z.array(z.enum(SLOTS)).max(3) }).strict())
  .max(7)
  .refine(l => new Set(l.map(d => d.day)).size === l.length, 'Each day once');

const profileBody = z.object({
  confirmAdult: z.literal(true, 'Teachers must be 18 or older'),
  displayName: z
    .string()
    .trim()
    .min(2)
    .max(40)
    .refine(v => !/[\d@]/.test(v), 'No digits or @ in the name')
    .refine(noContact, NO_CONTACT_MSG),
  bio: z.string().max(MAX_BIO).refine(noContact, NO_CONTACT_MSG).default(''),
  subjects: z.array(z.string().trim().min(1).max(30).refine(noContact, NO_CONTACT_MSG)).min(1).max(8),
  classes: z.array(z.number().int().min(1).max(12)).min(1).max(8),
  mode: z.enum(['online', 'in_person', 'both']),
  city: z.string().trim().max(40).refine(v => !/\d{4,}/.test(v), 'No postcode or number here').refine(noContact, NO_CONTACT_MSG).default(''),
  monthlyFeeInr: z.number().int().min(0).max(MAX_FEE),
  experienceYears: z.number().int().min(0).max(60),
  availability: availability.default([]),
  accepting: z.boolean().default(true),
  contactMethod: z.enum(['none', 'phone', 'whatsapp']).default('none'),
  contactValue: z.string().trim().max(20).default(''),
});

const requestBody = z.object({
  studentId: z.uuid(),
  childClass: z.number().int().min(1).max(12).optional(),
  message: z.string().trim().max(MAX_MESSAGE, 'Message is too long').refine(noContact, NO_CONTACT_MSG).default(''),
});

const idParams = z.object({ id: z.uuid() });
const directoryQuery = z.object({
  classNumber: z.coerce.number().int().min(1).max(12).optional(),
  mode: z.enum(['online', 'in_person', 'both']).optional(),
  maxFeeInr: z.coerce.number().int().min(0).max(MAX_FEE).optional(),
  acceptingOnly: z.enum(['true', 'false']).optional(),
  status: z.enum(['draft', 'pending', 'verified', 'suspended']).optional(), // admin only
});
const respondBody = z.object({ answer: z.enum(['accepted', 'declined']) });
const reviewBody = z.object({ action: z.enum(['verify', 'suspend', 'send_back']) });

type Row = Record<string, any>;

/** What a parent may see: no contact details and no owner id. The id is the profile's own public id. */
const toPublic = (r: Row) => ({
  id: r['id'],
  displayName: r['display_name'],
  bio: r['bio'],
  subjects: r['subjects'],
  classes: r['classes'],
  mode: r['mode'],
  city: r['city'],
  monthlyFeeInr: r['monthly_fee_inr'],
  experienceYears: r['experience_years'],
  availability: r['availability'],
  accepting: r['accepting'],
  status: r['status'],
  updatedAt: r['updated_at'],
});

/** The teacher's own view: the public fields plus their private contact choice. */
export const toOwn = (r: Row) => ({ ...toPublic(r), contactMethod: r['contact_method'], contactValue: r['contact_value'] });

/** What a teacher sees of a request: the learner's class and the message. No name, id, age or parent. */
export const toTeacherRequest = (r: Row) => ({
  id: r['id'],
  childClass: r['child_class'],
  message: r['message'],
  status: r['status'],
  createdAt: r['created_at'],
  respondedAt: r['responded_at'],
});

/** What a parent sees of their own request. Contact appears only once accepted and while the profile is verified. */
export const toParentRequest = (r: Row) => ({
  id: r['id'],
  tutorId: r['tutor_id'],
  tutorName: r['display_name'],
  studentId: r['student_id'],
  childClass: r['child_class'],
  message: r['message'],
  status: r['status'],
  createdAt: r['created_at'],
  respondedAt: r['responded_at'],
  contact:
    r['status'] === 'accepted' &&
    r['tutor_status'] === 'verified' &&
    r['owner_status'] === 'active' &&
    r['contact_method'] !== 'none'
      ? { method: r['contact_method'], value: r['contact_value'] }
      : null,
});

const sortedUnique = <T extends string | number>(list: T[]): T[] => [...new Set(list)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
const normaliseAvailability = (list: z.output<typeof availability>) =>
  [...list]
    .sort((a, b) => a.day - b.day)
    .map(d => ({ day: d.day, slots: SLOTS.filter(s => d.slots.includes(s)) }));

const dbError = (e: unknown): e is { code: string } => typeof e === 'object' && e !== null && 'code' in e;

export function registerTutorRoutes(app: FastifyInstance, ctx: Ctx): void {
  // ---- Directory (parents: verified only; admin: every status, optionally filtered) ----
  app.get('/v1/tutors', async (req, reply) => {
    const { role } = await requireCapability(req, ctx, 'tutors.browse');
    const q = parse(directoryQuery, req.query);
    if (q.status && role !== 'admin') {
      throw new HttpError(403, 'forbidden', 'Only reviewers can filter by status');
    }
    const { rows } = await ctx.pool.query(
      `select p.* from tutor_profiles p
       join users u on u.id = p.owner_user_id
       where ($1::text is not null and p.status = $1 or $1::text is null and ($2::boolean or (p.status = 'verified' and u.status = 'active')))
         and ($3::int is null or $3 = any(p.classes))
         and ($4::text is null or p.mode = $4 or p.mode = 'both')
         and ($5::int is null or p.monthly_fee_inr <= $5)
         and (not $6::boolean or p.accepting)
       order by p.accepting desc, p.monthly_fee_inr asc, p.display_name asc, p.id asc`,
      [q.status ?? null, role === 'admin', q.classNumber ?? null, q.mode ?? null, q.maxFeeInr ?? null, q.acceptingOnly === 'true'],
    );
    return reply.send({ tutors: rows.map(toPublic) });
  });

  // ---- Teacher: own profile and requests (declared before /:id so "me" is never read as an id) ----
  app.get('/v1/tutors/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.manageOwnProfile');
    const { rows } = await ctx.pool.query('select * from tutor_profiles where owner_user_id = $1', [user.id]);
    if (!rows[0]) {
      throw new HttpError(404, 'not_found', 'No tutor profile yet');
    }
    return reply.send(toOwn(rows[0]));
  });

  app.put('/v1/tutors/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.manageOwnProfile');
    const b = parse(profileBody, req.body);
    let contactValue = '';
    if (b.contactMethod !== 'none') {
      const phone = normalisePhone(b.contactValue);
      if (phone === null) {
        throw new HttpError(400, 'validation_error', 'Request is not valid', { issues: [{ path: 'contactValue', message: 'Enter a 10-digit Indian mobile number' }] });
      }
      contactValue = phone;
    }
    const next = {
      display_name: b.displayName,
      bio: b.bio,
      subjects: sortedUnique(b.subjects.map(s => s.trim())),
      classes: sortedUnique(b.classes),
      mode: b.mode,
      city: b.city,
      monthly_fee_inr: b.monthlyFeeInr,
      experience_years: b.experienceYears,
      availability: normaliseAvailability(b.availability),
    };
    const row = await tx(ctx, async client => {
      const current = (await client.query('select * from tutor_profiles where owner_user_id = $1 for update', [user.id])).rows[0];
      if (current?.status === 'suspended') {
        throw new HttpError(403, 'profile_suspended', 'This profile is suspended and cannot be edited');
      }
      // What parents were shown changes -> review again. The "taking students" switch and the private contact do not.
      const reviewedChange = current !== undefined && (Object.keys(next) as (keyof typeof next)[]).some(k => JSON.stringify(current[k]) !== JSON.stringify(next[k]));
      const status = current === undefined ? 'draft' : current.status === 'verified' && reviewedChange ? 'pending' : current.status;
      const { rows } = await client.query(
        `insert into tutor_profiles (owner_user_id, display_name, bio, subjects, classes, mode, city, monthly_fee_inr, experience_years,
           availability, accepting, contact_method, contact_value, status)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, $13, $14)
         on conflict (owner_user_id) do update set display_name = excluded.display_name, bio = excluded.bio, subjects = excluded.subjects,
           classes = excluded.classes, mode = excluded.mode, city = excluded.city, monthly_fee_inr = excluded.monthly_fee_inr,
           experience_years = excluded.experience_years, availability = excluded.availability, accepting = excluded.accepting,
           contact_method = excluded.contact_method, contact_value = excluded.contact_value, status = excluded.status,
           adult_confirmed_at = now(), updated_at = now()
         returning *`,
        [user.id, next.display_name, next.bio, next.subjects, next.classes, next.mode, next.city, next.monthly_fee_inr, next.experience_years,
          JSON.stringify(next.availability), b.accepting, b.contactMethod, contactValue, status],
      );
      await audit(client, { actor: user.id, action: 'tutor.profile_saved', targetType: 'tutor_profile', targetId: rows[0].id, meta: { status }, ip: req.ip });
      return rows[0];
    });
    return reply.send(toOwn(row));
  });

  // Sends a draft to the reviewers (only a draft can be submitted, like the mobile app).
  app.post('/v1/tutors/me/submit', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.manageOwnProfile');
    const { rows } = await ctx.pool.query('select * from tutor_profiles where owner_user_id = $1', [user.id]);
    const p = rows[0];
    if (!p) {
      throw new HttpError(404, 'not_found', 'No tutor profile yet');
    }
    if (p.status === 'suspended') {
      throw new HttpError(403, 'profile_suspended', 'This profile is suspended');
    }
    if (p.status !== 'draft') {
      throw new HttpError(409, 'not_a_draft', 'Only a draft can be sent for review');
    }
    const updated = await ctx.pool.query(`update tutor_profiles set status = 'pending', updated_at = now() where id = $1 returning *`, [p.id]);
    await audit(ctx.pool, { actor: user.id, action: 'tutor.submitted', targetType: 'tutor_profile', targetId: p.id, ip: req.ip });
    return reply.send(toOwn(updated.rows[0]));
  });

  // Deleting a teacher's profile removes the requests sent to it (cascade).
  app.delete('/v1/tutors/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.manageOwnProfile');
    const res = await ctx.pool.query('delete from tutor_profiles where owner_user_id = $1 returning id', [user.id]);
    if (!res.rows[0]) {
      throw new HttpError(404, 'not_found', 'No tutor profile yet');
    }
    await audit(ctx.pool, { actor: user.id, action: 'tutor.profile_deleted', targetType: 'tutor_profile', targetId: res.rows[0].id, ip: req.ip });
    return reply.code(204).send();
  });

  app.get('/v1/tutors/me/requests', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.respondToRequests');
    const { rows } = await ctx.pool.query(
      `select r.* from tutor_requests r join tutor_profiles p on p.id = r.tutor_id
       where p.owner_user_id = $1 and r.status <> 'withdrawn'
         and exists (select 1 from users ru where ru.id = r.requested_by and ru.status = 'active')
       order by (r.status = 'pending') desc, r.created_at desc`,
      [user.id],
    );
    return reply.send({ requests: rows.map(toTeacherRequest) });
  });

  app.post('/v1/tutors/me/requests/:id/respond', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.respondToRequests');
    const { id } = parse(idParams, req.params);
    const { answer } = parse(respondBody, req.body);
    const updated = await tx(ctx, async client => {
      const found = (
        await client.query(
          `select r.status, p.status as tutor_status from tutor_requests r join tutor_profiles p on p.id = r.tutor_id
           where r.id = $1 and p.owner_user_id = $2 for update of r`,
          [id, user.id],
        )
      ).rows[0];
      if (!found) {
        throw new HttpError(404, 'not_found', 'Request not found');
      }
      if (found.tutor_status === 'suspended') {
        throw new HttpError(403, 'profile_suspended', 'This profile is suspended');
      }
      if (found.status !== 'pending') {
        throw new HttpError(409, 'not_pending', 'This request was already answered or withdrawn');
      }
      const { rows } = await client.query(`update tutor_requests set status = $2, responded_at = now() where id = $1 returning *`, [id, answer]);
      await audit(client, { actor: user.id, action: `tutor.request_${answer}`, targetType: 'tutor_request', targetId: id, ip: req.ip });
      return rows[0];
    });
    return reply.send(toTeacherRequest(updated));
  });

  // ---- Parent: one profile, requests ----
  app.get('/v1/tutors/:id', async (req, reply) => {
    const { role } = await requireCapability(req, ctx, 'tutors.browse');
    const { id } = parse(idParams, req.params);
    const { rows } = await ctx.pool.query(
      'select p.*, u.status as owner_status from tutor_profiles p join users u on u.id = p.owner_user_id where p.id = $1',
      [id],
    );
    if (!rows[0] || (role !== 'admin' && (rows[0].status !== 'verified' || rows[0].owner_status !== 'active'))) {
      throw new HttpError(404, 'not_found', 'Teacher not found');
    }
    return reply.send(toPublic(rows[0]));
  });

  app.post('/v1/tutors/:id/requests', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.requestContact');
    const { id } = parse(idParams, req.params);
    const b = parse(requestBody, req.body);
    try {
      const created = await tx(ctx, async client => {
        // The learner must be the caller's own, and not deleted. Locking the row serialises the "max 5 open" count.
        const student = (
          await client.query(
            `select s.id, s.study_class from students s join student_guardians g on g.student_id = s.id
             where s.id = $1 and g.user_id = $2 and s.deleted_at is null for update of s`,
            [b.studentId, user.id],
          )
        ).rows[0];
        if (!student) {
          throw new HttpError(404, 'not_found', 'Student not found');
        }
        const childClass = b.childClass ?? student.study_class;
        if (childClass === null || childClass === undefined) {
          throw new HttpError(422, 'class_required', "Say which class the learner is in");
        }
        const tutor = (
          await client.query(
            'select p.id, p.status, p.accepting, u.status as owner_status from tutor_profiles p join users u on u.id = p.owner_user_id where p.id = $1',
            [id],
          )
        ).rows[0];
        if (!tutor || tutor.status !== 'verified' || tutor.owner_status !== 'active') {
          throw new HttpError(404, 'not_found', 'Teacher not found');
        }
        if (!tutor.accepting) {
          throw new HttpError(409, 'not_accepting', 'This teacher is not taking new students');
        }
        const open = (await client.query(`select tutor_id from tutor_requests where student_id = $1 and status in ('pending', 'accepted')`, [student.id])).rows;
        if (open.some(r => r.tutor_id === tutor.id)) {
          throw new HttpError(409, 'duplicate_request', 'You already asked this teacher');
        }
        if (open.length >= MAX_OPEN_REQUESTS_PER_LEARNER) {
          throw new HttpError(409, 'too_many_requests', `At most ${MAX_OPEN_REQUESTS_PER_LEARNER} open requests per learner`);
        }
        const { rows } = await client.query(
          `insert into tutor_requests (tutor_id, student_id, requested_by, child_class, message) values ($1, $2, $3, $4, $5) returning id`,
          [tutor.id, student.id, user.id, childClass, b.message],
        );
        await audit(client, { actor: user.id, action: 'tutor.request_created', targetType: 'tutor_request', targetId: rows[0].id, ip: req.ip });
        return rows[0].id as string;
      });
      return reply.code(201).send(toParentRequest(await loadParentRequest(ctx.pool, created, user.id)));
    } catch (e) {
      if (dbError(e) && e.code === '23505') {
        throw new HttpError(409, 'duplicate_request', 'You already asked this teacher');
      }
      throw e;
    }
  });

  app.get('/v1/tutor-requests', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.viewOwnRequests');
    const { rows } = await ctx.pool.query(
      `${PARENT_REQUEST_SELECT}
       where exists (select 1 from student_guardians g where g.student_id = r.student_id and g.user_id = $1)
       order by r.created_at desc`,
      [user.id],
    );
    return reply.send({ requests: rows.map(toParentRequest) });
  });

  app.post('/v1/tutor-requests/:id/withdraw', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.viewOwnRequests');
    const { id } = parse(idParams, req.params);
    const res = await ctx.pool.query(
      `update tutor_requests r set status = 'withdrawn', responded_at = now()
       where r.id = $1 and r.status in ('pending', 'accepted')
         and exists (select 1 from student_guardians g where g.student_id = r.student_id and g.user_id = $2)
       returning r.id`,
      [id, user.id],
    );
    if (!res.rows[0]) {
      throw new HttpError(404, 'not_found', 'Request not found');
    }
    await audit(ctx.pool, { actor: user.id, action: 'tutor.request_withdrawn', targetType: 'tutor_request', targetId: id, ip: req.ip });
    return reply.send(toParentRequest(await loadParentRequest(ctx.pool, id, user.id)));
  });

  // ---- Admin: verify, suspend, send back ----
  app.post('/v1/admin/tutors/:id/review', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'tutors.review');
    const { id } = parse(idParams, req.params);
    const { action } = parse(reviewBody, req.body);
    const target = { verify: 'verified', suspend: 'suspended', send_back: 'draft' }[action];
    const updated = await tx(ctx, async client => {
      const current = (await client.query('select status from tutor_profiles where id = $1 for update', [id])).rows[0];
      if (!current) {
        throw new HttpError(404, 'not_found', 'Teacher not found');
      }
      // Draft profiles were never sent for review; a verified one is already verified.
      const allowed: Record<string, string[]> = {
        verify: ['pending', 'suspended'],
        suspend: ['pending', 'verified', 'draft'],
        send_back: ['pending', 'verified'],
      };
      if (!allowed[action]!.includes(current.status)) {
        throw new HttpError(409, 'invalid_transition', `Cannot ${action.replace('_', ' ')} a ${current.status} profile`);
      }
      const { rows } = await client.query(
        'update tutor_profiles set status = $2, reviewed_by = $3, reviewed_at = now(), updated_at = now() where id = $1 returning *',
        [id, target, user.id],
      );
      await audit(client, { actor: user.id, action: `tutor.${action}`, targetType: 'tutor_profile', targetId: id, meta: { from: current.status, to: target }, ip: req.ip });
      return rows[0];
    });
    return reply.send(toPublic(updated));
  });
}

export const PARENT_REQUEST_SELECT = `
  select r.*, p.display_name, p.status as tutor_status, p.contact_method, p.contact_value, u.status as owner_status
  from tutor_requests r join tutor_profiles p on p.id = r.tutor_id join users u on u.id = p.owner_user_id`;

async function loadParentRequest(db: Pick<pg.Pool, 'query'>, requestId: string, userId: string): Promise<Row> {
  const { rows } = await db.query(
    `${PARENT_REQUEST_SELECT} where r.id = $1
       and exists (select 1 from student_guardians g where g.student_id = r.student_id and g.user_id = $2)`,
    [requestId, userId],
  );
  return rows[0];
}

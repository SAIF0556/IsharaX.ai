import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { audit, tx, type Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { requireCapability } from '../guards.ts';
import { upsertProfile } from './columns.ts';
import { acquisitionSource, phoneField } from './parents.ts';
import { toTeacher } from './serializers.ts';

// Teachers' public text may not carry a way around the platform: phone numbers, e-mail addresses or links.
const CONTACT_DETAILS = /(\+?\d[\d\s-]{7,}\d)|@|https?:\/\/|www\.|\b[a-z0-9-]+\.(com|in|org|net|co|io)\b/i;
const publicText = (max: number) =>
  z.string().trim().max(max).refine(v => !CONTACT_DETAILS.test(v), 'Do not put phone numbers, e-mail or links here');

const teacherBody = z.object({
  fullName: publicText(100).refine(v => v.length > 0, 'Name is required'),
  bio: publicText(1000).default(''),
  phone: phoneField.nullish(),
  city: publicText(80).nullish(),
  subjects: z.array(publicText(60).refine(v => v.length > 0)).max(20).default([]),
  classes: z.array(z.number().int().min(1).max(12)).max(12).default([]),
  teachingMode: z.enum(['online', 'in_person', 'both']).nullish(),
  feeText: publicText(200).default(''),
  yearsExperience: z.number().int().min(0).max(60).nullish(),
  takingStudents: z.boolean().default(true),
  gender: z.enum(['woman', 'man', 'other', 'prefer_not']).nullish(),
  languages: z.array(publicText(40).refine(v => v.length > 0)).max(10).default([]),
  qualification: publicText(200).nullish(),
  islCertification: publicText(120).nullish(),
  affiliation: publicText(120).nullish(),
  whatsappOptIn: z.boolean().default(false),
  acquisitionSource: acquisitionSource.nullish(),
});

/** Changing any of these on a verified profile sends it back for review; the "taking students" switch and phone do not. */
const REVIEWED_FIELDS = ['full_name', 'bio', 'subjects', 'classes', 'teaching_mode', 'city', 'fee_text', 'years_experience', 'languages', 'qualification', 'isl_certification', 'affiliation'] as const;

export function registerTeacherRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.put('/v1/teachers/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'teacher.profile');
    const b = parse(teacherBody, req.body);
    const next = {
      full_name: b.fullName,
      bio: b.bio,
      subjects: [...new Set(b.subjects)],
      classes: [...new Set(b.classes)].sort((x, y) => x - y),
      teaching_mode: b.teachingMode ?? null,
      city: b.city ?? null,
      fee_text: b.feeText,
      years_experience: b.yearsExperience ?? null,
      languages: [...new Set(b.languages)],
      qualification: b.qualification ?? null,
      isl_certification: b.islCertification ?? null,
      affiliation: b.affiliation ?? null,
    };
    const row = await tx(ctx, async client => {
      const current = (await client.query('select * from teacher_profiles where user_id = $1 for update', [user.id])).rows[0];
      if (current?.status === 'suspended') {
        throw new HttpError(403, 'profile_suspended', 'This profile is suspended and cannot be edited');
      }
      const reviewedChange = current !== undefined && REVIEWED_FIELDS.some(f => JSON.stringify(current[f]) !== JSON.stringify(next[f]));
      const status = current === undefined ? 'draft' : current.status === 'verified' && reviewedChange ? 'pending' : current.status;
      const saved = await upsertProfile(client, 'teacher_profiles', user.id, {
        ...next,
        phone: b.phone,
        taking_students: b.takingStudents,
        gender: b.gender,
        whatsapp_opt_in: b.whatsappOptIn,
        acquisition_source: b.acquisitionSource,
        status,
      });
      await audit(client, { actor: user.id, action: 'teacher.profile_saved', meta: { status }, ip: req.ip });
      return saved;
    });
    return reply.send(toTeacher(row));
  });

  app.get('/v1/teachers/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'teacher.profile');
    const { rows } = await ctx.pool.query('select * from teacher_profiles where user_id = $1', [user.id]);
    if (!rows[0]) {
      throw new HttpError(404, 'not_found', 'No teacher profile yet');
    }
    return reply.send(toTeacher(rows[0]));
  });

  // Sends a complete draft to the reviewers (`teacher_profiles` are reviewed in the database for now; contact requests go through `tutor_profiles` in `src/routes/tutors.ts`).
  app.post('/v1/teachers/me/submit', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'teacher.profile');
    const { rows } = await ctx.pool.query('select * from teacher_profiles where user_id = $1', [user.id]);
    const p = rows[0];
    if (!p) {
      throw new HttpError(404, 'not_found', 'No teacher profile yet');
    }
    if (p.status === 'suspended') {
      throw new HttpError(403, 'profile_suspended', 'This profile is suspended');
    }
    if (p.status === 'verified') {
      throw new HttpError(409, 'already_verified', 'This profile is already verified');
    }
    const missing: string[] = [];
    if (p.subjects.length === 0) missing.push('subjects');
    if (p.classes.length === 0) missing.push('classes');
    if (!p.teaching_mode) missing.push('teachingMode');
    if (p.teaching_mode !== 'online' && !p.city) missing.push('city');
    if (p.years_experience === null) missing.push('yearsExperience');
    if (missing.length > 0) {
      throw new HttpError(422, 'profile_incomplete', 'Fill in the missing details first', { missing });
    }
    const updated = await ctx.pool.query(
      `update teacher_profiles set status = 'pending', updated_at = now() where user_id = $1 returning *`,
      [user.id],
    );
    await audit(ctx.pool, { actor: user.id, action: 'teacher.submitted', ip: req.ip });
    return reply.send(toTeacher(updated.rows[0]));
  });
}

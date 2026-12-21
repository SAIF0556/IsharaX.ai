import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { audit, type Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { requireCapability } from '../guards.ts';

/** Groups smaller than this are never shown, so a statistic cannot point at one or two families. */
export const MIN_GROUP_SIZE = 5;

// Fixed queries; nothing here comes from the request. Each returns `key` and `n`.
const ACTIVE = "u.status = 'active'";
const LIVE_STUDENT = `s.deleted_at is null and exists (select 1 from student_guardians g join users u on u.id = g.user_id where g.student_id = s.id and ${ACTIVE})`;
const STATS: Record<string, string> = {
  accountsByRole: `select ur.role as key, count(*)::int as n from user_roles ur join users u on u.id = ur.user_id where ${ACTIVE} group by 1`,
  signupsByWeek: `select to_char(date_trunc('week', u.created_at), 'YYYY-MM-DD') as key, count(*)::int as n from users u where ${ACTIVE} and u.created_at > now() - interval '12 weeks' group by 1`,
  parentsByState: `select coalesce(p.state, 'unknown') as key, count(*)::int as n from parent_profiles p join users u on u.id = p.user_id where ${ACTIVE} group by 1`,
  parentsByLanguage: `select p.language as key, count(*)::int as n from parent_profiles p join users u on u.id = p.user_id where ${ACTIVE} group by 1`,
  parentsByAcquisitionSource: `select coalesce(p.acquisition_source, 'unknown') as key, count(*)::int as n from parent_profiles p join users u on u.id = p.user_id where ${ACTIVE} group by 1`,
  parentsBySigningExperience: `select coalesce(p.family_signing_experience, 'unknown') as key, count(*)::int as n from parent_profiles p join users u on u.id = p.user_id where ${ACTIVE} group by 1`,
  studentsByClass: `select coalesce(s.study_class::text, 'unknown') as key, count(*)::int as n from students s where ${LIVE_STUDENT} group by 1`,
  studentsByMedium: `select coalesce(s.medium, 'unknown') as key, count(*)::int as n from students s where ${LIVE_STUDENT} group by 1`,
  studentsByAgeBand: `select s.age_band as key, count(*)::int as n from students s where ${LIVE_STUDENT} group by 1`,
  studentsBySchoolType: `select coalesce(s.school_type, 'unknown') as key, count(*)::int as n from students s where ${LIVE_STUDENT} group by 1`,
  studentsByIslLevel: `select coalesce(s.isl_level, 'unknown') as key, count(*)::int as n from students s where ${LIVE_STUDENT} group by 1`,
  // Only students whose guardian consented to health-related data have a value here.
  studentsByHearingProfile: `select s.hearing_profile as key, count(*)::int as n from students s where ${LIVE_STUDENT} and s.hearing_profile is not null group by 1`,
  teachersByStatus: `select t.status as key, count(*)::int as n from teacher_profiles t join users u on u.id = t.user_id where ${ACTIVE} group by 1`,
  teachersByMode: `select coalesce(t.teaching_mode, 'unknown') as key, count(*)::int as n from teacher_profiles t join users u on u.id = t.user_id where ${ACTIVE} group by 1`,
  devicesByPlatform: `select coalesce(d.platform, 'unknown') as key, count(*)::int as n from devices d join users u on u.id = d.user_id where ${ACTIVE} group by 1`,
  devicesByAppVersion: `select coalesce(d.app_version, 'unknown') as key, count(*)::int as n from devices d join users u on u.id = d.user_id where ${ACTIVE} group by 1`,
};

const contactsQuery = z.object({
  role: z.enum(['parent', 'teacher']).optional(),
  state: z.string().trim().max(80).optional(),
  after: z.uuid().optional(),
  limit: z.coerce.number().int().min(1).max(500).default(100),
});

const fallbackPlaysQuery = z.object({
  minPlays: z.coerce.number().int().min(1).max(1_000_000).default(1),
  limit: z.coerce.number().int().min(1).max(5000).default(500),
});

export function registerAdminRoutes(app: FastifyInstance, ctx: Ctx): void {
  // Aggregate counts only. Groups under MIN_GROUP_SIZE are suppressed; when only one group
  // falls below the threshold, the next-smallest group is also suppressed so its count is hidden.
  app.get('/v1/admin/stats', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'admin.stats');
    const out: Record<string, { groups: { key: string; count: number }[]; suppressed: number }> = {};
    for (const [name, sql] of Object.entries(STATS)) {
      const { rows } = await ctx.pool.query<{ key: string; n: number }>(sql);
      const below = rows.filter(r => r.n < MIN_GROUP_SIZE);
      const above = rows.filter(r => r.n >= MIN_GROUP_SIZE).sort((a, b) => a.n - b.n || a.key.localeCompare(b.key));
      if (below.length === 1 && above.length > 0) {
        below.push(above.shift()!);
      }
      out[name] = {
        groups: above.map(r => ({ key: r.key, count: r.n })).sort((a, b) => a.key.localeCompare(b.key)),
        suppressed: below.reduce((sum, r) => sum + r.n, 0),
      };
    }
    const totals = await ctx.pool.query(
      `select (select count(*)::int from users where status = 'active') as accounts,
              (select count(*)::int from students s where ${LIVE_STUDENT}) as students`,
    );
    await audit(ctx.pool, { actor: user.id, action: 'admin.stats_viewed', ip: req.ip });
    return reply.send({ generatedAt: new Date().toISOString(), minGroupSize: MIN_GROUP_SIZE, totals: totals.rows[0], ...out });
  });

  // Adults who agreed to be contacted: the latest 'marketing_contact' consent is accepted. Children are never listed.
  // Note: `state` filters parent_profiles only (teacher_profiles has no state column).
  app.get('/v1/admin/contacts', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'admin.contacts');
    const q = parse(contactsQuery, req.query);
    if (q.role === 'teacher' && q.state) {
      throw new HttpError(400, 'validation_error', 'Teachers cannot be filtered by state');
    }
    const { rows } = await ctx.pool.query(
      `with latest as (
         select distinct on (user_id) user_id, accepted from consents
         where type = 'marketing_contact' order by user_id, created_at desc)
       select u.id, u.email,
              array(select role from user_roles r where r.user_id = u.id and r.role <> 'admin' order by role) as roles,
              coalesce(p.full_name, t.full_name) as name,
              coalesce(p.phone, t.phone) as phone,
              p.alt_phone,
              coalesce(p.whatsapp_opt_in, t.whatsapp_opt_in, false) as whatsapp_opt_in,
              p.preferred_contact, p.preferred_contact_time,
              p.language, coalesce(p.city, t.city) as city, p.state
       from users u
       join latest l on l.user_id = u.id and l.accepted
       left join parent_profiles p on p.user_id = u.id
       left join teacher_profiles t on t.user_id = u.id
       where u.status = 'active'
         and ($1::text is null or exists (select 1 from user_roles r where r.user_id = u.id and r.role = $1))
         and ($2::text is null or lower(p.state) = lower($2))
         and ($3::uuid is null or u.id > $3)
       order by u.id limit $4`,
      [q.role ?? null, q.state ?? null, q.after ?? null, q.limit],
    );
    await audit(ctx.pool, { actor: user.id, action: 'admin.contacts_exported', meta: { count: rows.length, role: q.role ?? null, state: q.state ?? null }, ip: req.ip });
    return reply.send({
      contacts: rows.map(r => ({
        userId: r.id,
        email: r.email,
        roles: r.roles,
        name: r.name,
        phone: r.phone,
        altPhone: r.alt_phone,
        whatsappOptIn: r.whatsapp_opt_in,
        preferredContact: r.preferred_contact,
        preferredContactTime: r.preferred_contact_time,
        language: r.language,
        city: r.city,
        state: r.state,
      })),
      next: rows.length === q.limit ? rows[rows.length - 1].id : null,
    });
  });

  // Top Google Drive fallback videos by cumulative play count so admins can mirror the most-used ones to R2.
  app.get('/v1/admin/fallback-plays', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'admin.stats');
    const q = parse(fallbackPlaysQuery, req.query);
    const { rows } = await ctx.pool.query<{
      drive_id: string;
      play_count: string | number;
      first_played_at: Date;
      last_played_at: Date;
    }>(
      `select drive_id, play_count, first_played_at, last_played_at
       from fallback_video_plays
       where play_count >= $1
       order by play_count desc, last_played_at desc, drive_id asc
       limit $2`,
      [q.minPlays, q.limit],
    );
    await audit(ctx.pool, {
      actor: user.id,
      action: 'admin.fallback_plays_viewed',
      meta: { count: rows.length, minPlays: q.minPlays, limit: q.limit },
      ip: req.ip,
    });
    return reply.send({
      generatedAt: new Date().toISOString(),
      items: rows.map(r => ({
        driveId: r.drive_id,
        playCount: Number(r.play_count),
        firstPlayedAt: r.first_played_at.toISOString(),
        lastPlayedAt: r.last_played_at.toISOString(),
      })),
    });
  });
}

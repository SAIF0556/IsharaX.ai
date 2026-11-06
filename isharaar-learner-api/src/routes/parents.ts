import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { audit, type Ctx } from '../context.ts';
import { HttpError, parse } from '../errors.ts';
import { requireCapability } from '../guards.ts';
import { upsertProfile } from './columns.ts';
import { toParent } from './serializers.ts';

export const phoneField = z.string().regex(/^\+?[0-9]{10,13}$/, 'Phone must be 10 to 13 digits');
export const acquisitionSource = z.enum(['friend', 'school', 'social_media', 'search', 'ngo', 'event', 'other']);
const optionalText = (max: number) => z.string().trim().max(max).nullish();

const parentBody = z.object({
  fullName: z.string().trim().min(1).max(100),
  relationship: z.enum(['mother', 'father', 'guardian', 'other']),
  language: z.enum(['en', 'hi']).default('en'),
  phone: phoneField.nullish(),
  altPhone: phoneField.nullish(),
  whatsappOptIn: z.boolean().default(false),
  city: optionalText(80),
  state: optionalText(80),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits').nullish(),
  preferredContact: z.enum(['email', 'phone', 'whatsapp']).nullish(),
  preferredContactTime: z.enum(['morning', 'afternoon', 'evening', 'any']).nullish(),
  ageRange: z.enum(['under_25', '25_34', '35_44', '45_54', '55_plus']).nullish(),
  occupation: optionalText(80),
  familySigningExperience: z.enum(['none', 'basic', 'fluent']).nullish(),
  acquisitionSource: acquisitionSource.nullish(),
  referralCode: optionalText(40),
  goal: optionalText(500),
});

export function registerParentRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.put('/v1/parents/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'parent.profile');
    const b = parse(parentBody, req.body);
    const row = await upsertProfile(ctx.pool, 'parent_profiles', user.id, {
      full_name: b.fullName,
      relationship: b.relationship,
      language: b.language,
      phone: b.phone,
      alt_phone: b.altPhone,
      whatsapp_opt_in: b.whatsappOptIn,
      city: b.city,
      state: b.state,
      pincode: b.pincode,
      preferred_contact: b.preferredContact,
      preferred_contact_time: b.preferredContactTime,
      age_range: b.ageRange,
      occupation: b.occupation,
      family_signing_experience: b.familySigningExperience,
      acquisition_source: b.acquisitionSource,
      referral_code: b.referralCode,
      goal: b.goal,
    });
    await audit(ctx.pool, { actor: user.id, action: 'parent.profile_saved', ip: req.ip });
    return reply.send(toParent(row));
  });

  app.get('/v1/parents/me', async (req, reply) => {
    const { user } = await requireCapability(req, ctx, 'parent.profile');
    const { rows } = await ctx.pool.query('select * from parent_profiles where user_id = $1', [user.id]);
    if (!rows[0]) {
      throw new HttpError(404, 'not_found', 'No parent details saved yet');
    }
    return reply.send(toParent(rows[0]));
  });
}

import { z } from 'zod';
import type { GoogleIdentity } from './auth/google.ts';
import type { Queryable } from './context.ts';
import type { UserRow } from './guards.ts';

export const deviceIdField = z.string().min(1).max(128);

/** Technical facts about the install, for support and trends. Not behaviour. */
export const deviceField = z
  .object({
    platform: z.enum(['ios', 'android', 'web']).optional(),
    appVersion: z.string().max(32).optional(),
    osVersion: z.string().max(32).optional(),
    locale: z.string().max(16).optional(),
  })
  .optional();

/** The account for a verified Google identity: created on the first sign-in, found by its stable id after that. */
export async function upsertGoogleUser(db: Queryable, identity: GoogleIdentity): Promise<UserRow> {
  const { rows } = await db.query<UserRow>(
    `insert into users (google_sub, email, email_verified) values ($1, $2, true)
     on conflict (google_sub) do update set email = excluded.email, updated_at = now()
     returning id, google_sub, email, pin_hash, pin_locked_until, status`,
    [identity.sub, identity.email],
  );
  return rows[0]!;
}

export async function upsertDevice(db: Queryable, userId: string, deviceId: string, device: z.output<typeof deviceField>): Promise<void> {
  await db.query(
    `insert into devices (user_id, device_id, platform, app_version, os_version, locale) values ($1, $2, $3, $4, $5, $6)
     on conflict (user_id, device_id) do update set platform = coalesce(excluded.platform, devices.platform),
       app_version = coalesce(excluded.app_version, devices.app_version), os_version = coalesce(excluded.os_version, devices.os_version),
       locale = coalesce(excluded.locale, devices.locale), last_seen = now()`,
    [userId, deviceId, device?.platform ?? null, device?.appVersion ?? null, device?.osVersion ?? null, device?.locale ?? null],
  );
}

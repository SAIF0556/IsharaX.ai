import { randomBytes, randomUUID } from 'node:crypto';
import pg from 'pg';
import { afterAll, beforeAll, inject } from 'vitest';
import type { Db, DbClient } from '../../src/db/pool.ts';
import { sha256Bytes } from '../../src/storage/hash.ts';

export interface TestDb {
  /** Superuser pool (acts as the database owner). */
  db: Db;
  url: string;
}

/** Clone the migrated template into a fresh database for this test file. */
export function useTestDb(): TestDb {
  const handle = {} as TestDb;
  let name = '';
  beforeAll(async () => {
    const adminUrl = inject('adminUrl');
    name = `isharaar_t_${randomBytes(6).toString('hex')}`;
    const admin = new pg.Client({ connectionString: adminUrl });
    await admin.connect();
    for (let attempt = 0; ; attempt++) {
      try {
        await admin.query(`create database ${name} template ${inject('templateDb')}`);
        break;
      } catch (error) {
        // Cloning fails while another session is briefly attached to the template; retry.
        if (attempt >= 20 || !/being accessed by other users/.test((error as Error).message)) throw error;
        await new Promise((r) => setTimeout(r, 100 * (attempt + 1)));
      }
    }
    await admin.end();
    const u = new URL(adminUrl);
    u.pathname = `/${name}`;
    handle.url = u.toString();
    handle.db = new pg.Pool({ connectionString: handle.url, max: 4 });
  });
  afterAll(async () => {
    await handle.db?.end();
    const admin = new pg.Client({ connectionString: inject('adminUrl') });
    await admin.connect();
    await admin.query(`drop database if exists ${name} with (force)`);
    await admin.end();
  });
  return handle;
}

export type Role = 'anon' | 'authenticated' | 'content_pipeline';

/**
 * Run `fn` the way PostgREST would: SET LOCAL ROLE plus JWT claims, in one transaction that is
 * committed (so later steps see the effects) unless it throws.
 */
export async function as<T>(
  db: Db,
  role: Role,
  sub: string | null,
  fn: (c: DbClient) => Promise<T>,
): Promise<T> {
  const client = await db.connect();
  try {
    await client.query('begin');
    await client.query(`set local role ${role}`);
    await client.query("select set_config('request.jwt.claims', $1, true)", [
      sub ? JSON.stringify({ sub, role }) : '',
    ]);
    const result = await fn(client);
    await client.query('commit');
    return result;
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }
}

export async function createAuthUser(db: Db): Promise<string> {
  const id = randomUUID();
  await db.query('insert into auth.users (id) values ($1)', [id]);
  return id;
}

export async function makeStaff(db: Db, role: 'content_editor' | 'content_admin'): Promise<string> {
  const user = await createAuthUser(db);
  await db.query('insert into public.staff (auth_user_id, role) values ($1, $2)', [user, role]);
  return user;
}

export interface ReviewerOpts {
  deaf: boolean;
  tod?: boolean;
  chair?: boolean;
  verified?: boolean;
  active?: boolean;
}

export async function makeReviewer(db: Db, opts: ReviewerOpts): Promise<{ id: string; user: string }> {
  const user = await createAuthUser(db);
  const { rows } = await db.query<{ id: string }>(
    `insert into public.reviewers (auth_user_id, display_name, is_deaf, is_teacher_of_deaf, is_board_chair, active,
                                   identity_ref_hash, verified_at, verification_evidence)
     values ($1, 'Test reviewer', $2, $3, $4, $5, $6, case when $7 then now() end, case when $7 then 'test founding board' end)
     returning id`,
    [
      user,
      opts.deaf,
      opts.tod ?? false,
      opts.chair ?? false,
      opts.active ?? true,
      sha256Bytes(user),
      opts.verified ?? true,
    ],
  );
  return { id: rows[0]!.id, user };
}

let assetCounter = 0;

export async function makeAsset(
  db: Db,
  rendition: 'sign_480' | 'sign_360_webp' | 'thumb_240' | 'picture_320',
): Promise<string> {
  const sha = sha256Bytes(`asset ${rendition} ${assetCounter++} ${randomUUID()}`);
  const mime = rendition === 'sign_480' ? 'video/mp4' : 'image/webp';
  const { rows } = await db.query<{ id: string }>(
    `insert into public.media_assets (sha256, bytes, mime, rendition, storage_key, qc_status, qc_report)
     values ($1, 100, $2, $3, $4, 'passed', '{}') returning id`,
    [sha, mime, rendition, `derived/${sha}.${mime === 'video/mp4' ? 'mp4' : 'webp'}`],
  );
  return rows[0]!.id;
}

export interface Fixture {
  licenceId: string;
  signerId: string;
  category: string;
}

export async function baseFixture(db: Db): Promise<Fixture> {
  const { rows: l } = await db.query<{ id: string }>(
    `insert into public.licences (kind, spdx, attribution, redistribution_offline, evidence_uri)
     values ('CC_BY_SA_4', 'CC-BY-SA-4.0', 'Test attribution', true, 'test://evidence') returning id`,
  );
  const { rows: s } = await db.query<{ id: string }>(
    `insert into public.signers (display_name, is_deaf, is_native_signer, credit_consent)
     values ('Test signer', true, true, true) returning id`,
  );
  await db.query(
    `insert into public.categories (id, label_en, label_hi) values ('science', 'Science', 'विज्ञान') on conflict do nothing`,
  );
  return { licenceId: l[0]!.id, signerId: s[0]!.id, category: 'science' };
}

/** A lexical draft word with a sign clip and picture attached, ready to submit for review. */
export async function makeDraftWord(db: Db, f: Fixture, lemma = `word${assetCounter}`): Promise<string> {
  const { rows } = await db.query<{ id: string }>(
    `insert into public.words (lemma_en, lemma_hi, category, pos) values ($1, 'शब्द', $2, '{noun}') returning id`,
    [lemma, f.category],
  );
  const id = rows[0]!.id;
  await db.query(
    `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id) values
       ($1, 'sign', $2, $4, $5), ($1, 'thumb', $3, $4, $5)`,
    [id, await makeAsset(db, 'sign_480'), await makeAsset(db, 'thumb_240'), f.signerId, f.licenceId],
  );
  await db.query(
    `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id) values ($1, 'picture', $2, null, $3)`,
    [id, await makeAsset(db, 'picture_320'), f.licenceId],
  );
  return id;
}

export async function review(
  db: Db,
  wordId: string,
  reviewerId: string,
  decision: 'approve' | 'request_change',
): Promise<void> {
  const { rows } = await db.query<{ version: number }>('select version from public.words where id = $1', [
    wordId,
  ]);
  await db.query(
    `insert into public.reviews (word_id, version, reviewer_id, decision, comment_text) values ($1, $2, $3, $4, $5)`,
    [
      wordId,
      rows[0]!.version,
      reviewerId,
      decision,
      decision === 'request_change' ? 'handshape unclear' : null,
    ],
  );
}

export async function setStatus(db: Db, wordId: string, status: string): Promise<void> {
  await db.query('update public.words set status = $2 where id = $1', [wordId, status]);
}

export async function word(
  db: Db,
  wordId: string,
): Promise<{ status: string; version: number; shipping_version: number | null }> {
  const { rows } = await db.query(
    'select status, version, shipping_version from public.words where id = $1',
    [wordId],
  );
  return rows[0] as { status: string; version: number; shipping_version: number | null };
}

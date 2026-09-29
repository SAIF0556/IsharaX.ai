// Access control as the portal (authenticated + JWT) and the pipeline would actually connect.

import { beforeAll, describe, expect, it } from 'vitest';
import { sha256Bytes } from '../../src/storage/hash.ts';
import {
  as,
  baseFixture,
  createAuthUser,
  makeAsset,
  makeDraftWord,
  makeReviewer,
  makeStaff,
  setStatus,
  useTestDb,
  type Fixture,
} from './helpers.ts';

const t = useTestDb();
let f: Fixture;
let editor: string;
let admin: string;
let stranger: string;
let reviewerA: { id: string; user: string };
let chair: { id: string; user: string };
let wordInReview: string;

beforeAll(async () => {
  f = await baseFixture(t.db);
  editor = await makeStaff(t.db, 'content_editor');
  admin = await makeStaff(t.db, 'content_admin');
  stranger = await createAuthUser(t.db);
  reviewerA = await makeReviewer(t.db, { deaf: true });
  chair = await makeReviewer(t.db, { deaf: true, tod: true, chair: true });
  wordInReview = await makeDraftWord(t.db, f);
  await setStatus(t.db, wordInReview, 'in_review');
});

describe('schema hygiene (CI rule)', () => {
  it('has RLS enabled on every table in public', async () => {
    const { rows } = await t.db.query<{ relname: string }>(
      `select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
       where n.nspname = 'public' and c.relkind in ('r', 'p') and not c.relrowsecurity`,
    );
    expect(rows.map((r) => r.relname)).toEqual([]);
  });

  it('gives anon no table privileges at all', async () => {
    const { rows } = await t.db.query(
      `select table_name, privilege_type from information_schema.role_table_grants
       where grantee = 'anon' and table_schema = 'public'`,
    );
    expect(rows).toEqual([]);
  });

  it('exposes no SECURITY DEFINER function in public except can_publish', async () => {
    const { rows } = await t.db.query<{ proname: string }>(
      `select p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
       where n.nspname = 'public' and p.prosecdef order by 1`,
    );
    expect(rows.map((r) => r.proname)).toEqual(['can_publish']);
  });
});

describe('reading', () => {
  it('shows nothing to anon or to signed-in users outside the content team', async () => {
    await expect(as(t.db, 'anon', null, (c) => c.query('select * from public.words'))).rejects.toThrow(
      /permission denied/,
    );
    const rows = await as(
      t.db,
      'authenticated',
      stranger,
      async (c) => (await c.query('select * from public.words')).rows,
    );
    expect(rows).toEqual([]);
  });

  it('lets reviewers and editors read content', async () => {
    for (const user of [reviewerA.user, editor]) {
      const rows = await as(
        t.db,
        'authenticated',
        user,
        async (c) => (await c.query('select id from public.words')).rows,
      );
      expect(rows.length).toBeGreaterThan(0);
    }
  });
});

describe('reviews', () => {
  it('records a reviewer decision under their own identity', async () => {
    await as(t.db, 'authenticated', reviewerA.user, (c) =>
      c.query(`insert into public.reviews (word_id, version, decision) values ($1, 1, 'approve')`, [
        wordInReview,
      ]),
    );
    const { rows } = await t.db.query('select reviewer_id from public.reviews where word_id = $1', [
      wordInReview,
    ]);
    expect(rows).toEqual([{ reviewer_id: reviewerA.id }]);
  });

  it('refuses a review filed in someone else’s name', async () => {
    await expect(
      as(t.db, 'authenticated', reviewerA.user, (c) =>
        c.query(
          `insert into public.reviews (word_id, version, reviewer_id, decision) values ($1, 1, $2, 'approve')`,
          [wordInReview, chair.id],
        ),
      ),
    ).rejects.toThrow(/row-level security/);
  });

  it('refuses reviews from staff who are not reviewers', async () => {
    await expect(
      as(t.db, 'authenticated', editor, (c) =>
        c.query(`insert into public.reviews (word_id, version, decision) values ($1, 1, 'approve')`, [
          wordInReview,
        ]),
      ),
    ).rejects.toThrow(/null value in column "reviewer_id"|row-level security/);
  });

  it('does not let reviewers edit words', async () => {
    const res = await as(t.db, 'authenticated', reviewerA.user, (c) =>
      c.query(`update public.words set region_tag = 'mumbai' where id = $1`, [wordInReview]),
    );
    expect(res.rowCount).toBe(0);
  });
});

describe('editing', () => {
  it('lets editors create drafts but not bypass the quorum', async () => {
    const id = await as(t.db, 'authenticated', editor, async (c) => {
      const { rows } = await c.query<{ id: string }>(
        `insert into public.words (lemma_en, category) values ('editor draft', 'science') returning id`,
      );
      return rows[0]!.id;
    });
    expect(id).toMatch(/^w\d+$/);
    await expect(
      as(t.db, 'authenticated', editor, (c) =>
        c.query(`update public.words set status = 'approved' where id = $1`, [wordInReview]),
      ),
    ).rejects.toThrow(/quorum/);
  });

  it('keeps licences and signers admin-only', async () => {
    const insert = (user: string) =>
      as(t.db, 'authenticated', user, (c) =>
        c.query(
          `insert into public.licences (kind, spdx, attribution, redistribution_offline) values ('CC_BY_SA_4', 'CC-BY-SA-4.0', 'x', true)`,
        ),
      );
    await expect(insert(editor)).rejects.toThrow(/row-level security/);
    await expect(insert(admin)).resolves.toBeDefined();
  });
});

describe('reviewer verification', () => {
  async function onboard(): Promise<string> {
    const user = await createAuthUser(t.db);
    return as(t.db, 'authenticated', admin, async (c) => {
      const { rows } = await c.query<{ id: string }>(
        `insert into public.reviewers (auth_user_id, is_deaf, is_teacher_of_deaf, identity_ref_hash)
         values ($1, true, false, $2) returning id`,
        [user, sha256Bytes(`identity ${user}`)],
      );
      return rows[0]!.id;
    });
  }

  it('lets admins onboard reviewers, but not verify them', async () => {
    const id = await onboard();
    await expect(
      as(t.db, 'authenticated', admin, (c) =>
        c.query(
          `update public.reviewers set verified_at = now(), verification_evidence = 'trust me' where id = $1`,
          [id],
        ),
      ),
    ).rejects.toThrow(/founding-board verification can only be recorded by the database owner/);
    await expect(
      as(t.db, 'authenticated', admin, (c) =>
        c.query(
          `update public.reviewers set verified_by = $2, verified_at = now(), verification_evidence = 'x' where id = $1`,
          [id, chair.id],
        ),
      ),
    ).rejects.toThrow(/verified_by must be the signed-in board chair/);
  });

  it('lets a verified board chair verify, but never themselves', async () => {
    const id = await onboard();
    await as(t.db, 'authenticated', chair.user, (c) =>
      c.query(
        `update public.reviewers set verified_by = $2, verified_at = now(), verification_evidence = 'ISL interview 2026-09-20' where id = $1`,
        [id, chair.id],
      ),
    );
    const { rows } = await t.db.query('select verified_by from public.reviewers where id = $1', [id]);
    expect(rows[0]).toEqual({ verified_by: chair.id });

    await expect(
      t.db.query(
        `update public.reviewers set verified_by = id, verified_at = now(), verification_evidence = 'x' where id = $1`,
        [chair.id],
      ),
    ).rejects.toThrow(/reviewers_not_self_verified/);
  });

  it('refuses verification by a reviewer who is not a chair', async () => {
    const id = await onboard();
    await expect(
      as(t.db, 'authenticated', reviewerA.user, (c) =>
        c.query(
          `update public.reviewers set verified_by = $2, verified_at = now(), verification_evidence = 'x' where id = $1`,
          [id, reviewerA.id],
        ),
      ),
    ).resolves.toMatchObject({ rowCount: 0 });
  });

  it('voids verification when a quorum-relevant fact changes', async () => {
    const r = await makeReviewer(t.db, { deaf: true });
    await as(t.db, 'authenticated', admin, (c) =>
      c.query('update public.reviewers set is_teacher_of_deaf = true where id = $1', [r.id]),
    );
    const { rows } = await t.db.query('select verified_at, verified_by from public.reviewers where id = $1', [
      r.id,
    ]);
    expect(rows[0]).toEqual({ verified_at: null, verified_by: null });
  });
});

describe('pipeline role', () => {
  it('can register media but cannot touch words or reviews', async () => {
    await as(t.db, 'content_pipeline', null, (c) =>
      c.query(
        `insert into public.media_assets (sha256, bytes, mime, rendition, storage_key, qc_status, qc_report)
         values (repeat('e', 64), 1, 'video/mp4', 'sign_480', 'derived/e.mp4', 'passed', '{}')`,
      ),
    );
    await expect(
      as(t.db, 'content_pipeline', null, (c) =>
        c.query(`insert into public.words (lemma_en, category) values ('x', 'science')`),
      ),
    ).rejects.toThrow(/permission denied/);
    await expect(
      as(t.db, 'content_pipeline', null, (c) =>
        c.query(
          `insert into public.reviews (word_id, version, reviewer_id, decision) values ($1, 1, $2, 'approve')`,
          [wordInReview, chair.id],
        ),
      ),
    ).rejects.toThrow(/permission denied/);
  });

  it('can attach assets to drafts only', async () => {
    const draft = await makeDraftWord(t.db, f);
    const asset = await makeAsset(t.db, 'sign_360_webp');
    await as(t.db, 'content_pipeline', null, (c) =>
      c.query(
        `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id) values ($1, 'sign_webp', $2, $3, $4)`,
        [draft, asset, f.signerId, f.licenceId],
      ),
    );
    await expect(
      as(t.db, 'content_pipeline', null, (c) =>
        c.query(
          `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id) values ($1, 'sign_webp', $2, $3, $4)`,
          [wordInReview, asset, f.signerId, f.licenceId],
        ),
      ),
    ).rejects.toThrow(/frozen/);
  });
});

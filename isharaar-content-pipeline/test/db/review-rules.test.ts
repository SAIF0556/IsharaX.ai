// BE-2.4 DoD: tests cover every publish rule. These run as the database owner (superuser), which
// proves there is no owner/admin override: the rules live in triggers, not in API permissions.

import { beforeAll, describe, expect, it } from 'vitest';
import {
  baseFixture,
  makeAsset,
  makeDraftWord,
  makeReviewer,
  review,
  setStatus,
  useTestDb,
  word,
  type Fixture,
} from './helpers.ts';

const t = useTestDb();
let f: Fixture;
let deafTod: string;
let deaf1: string;
let deaf2: string;
let deaf3: string;
let hearingTod: string;
let unverifiedDeaf: string;
let inactiveDeaf: string;

beforeAll(async () => {
  f = await baseFixture(t.db);
  deafTod = (await makeReviewer(t.db, { deaf: true, tod: true })).id;
  deaf1 = (await makeReviewer(t.db, { deaf: true })).id;
  deaf2 = (await makeReviewer(t.db, { deaf: true })).id;
  deaf3 = (await makeReviewer(t.db, { deaf: true })).id;
  hearingTod = (await makeReviewer(t.db, { deaf: false, tod: true })).id;
  unverifiedDeaf = (await makeReviewer(t.db, { deaf: true, verified: false })).id;
  inactiveDeaf = (await makeReviewer(t.db, { deaf: true, active: false })).id;
});

async function inReview(): Promise<string> {
  const id = await makeDraftWord(t.db, f);
  await setStatus(t.db, id, 'in_review');
  return id;
}

const QUORUM = /does not meet the Review Board quorum/;

describe('quorum', () => {
  it('approves with 3 Deaf approvals including a teacher of the deaf', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, deaf2]) await review(t.db, id, r, 'approve');
    await setStatus(t.db, id, 'approved');
    expect(await word(t.db, id)).toEqual({ status: 'approved', version: 1, shipping_version: 1 });
  });

  it('approves with 3 Deaf approvals plus a hearing teacher of the deaf', async () => {
    const id = await inReview();
    for (const r of [deaf1, deaf2, deaf3, hearingTod]) await review(t.db, id, r, 'approve');
    await setStatus(t.db, id, 'approved');
    expect((await word(t.db, id)).status).toBe('approved');
  });

  it('rejects only two Deaf approvals', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, hearingTod]) await review(t.db, id, r, 'approve');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
  });

  it('rejects three Deaf approvals with no teacher of the deaf', async () => {
    const id = await inReview();
    for (const r of [deaf1, deaf2, deaf3]) await review(t.db, id, r, 'approve');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
  });

  it('never lets hearing reviewers publish alone', async () => {
    const id = await inReview();
    await review(t.db, id, hearingTod, 'approve');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
  });

  it('blocks on any outstanding change request', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, deaf2]) await review(t.db, id, r, 'approve');
    await review(t.db, id, deaf3, 'request_change');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
  });

  it("counts a reviewer's latest decision only", async () => {
    const id = await inReview();
    // deaf1 approves twice: still one seat.
    for (const r of [deafTod, deaf1, deaf1]) await review(t.db, id, r, 'approve');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
    // deaf2 asks for a change, then withdraws it by approving.
    await review(t.db, id, deaf2, 'request_change');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
    await review(t.db, id, deaf2, 'approve');
    await setStatus(t.db, id, 'approved');
    expect((await word(t.db, id)).status).toBe('approved');
  });

  it('ignores unverified and inactive reviewers', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, unverifiedDeaf, inactiveDeaf]) await review(t.db, id, r, 'approve');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
  });

  it('shows progress in the review queue', async () => {
    const id = await inReview();
    await review(t.db, id, deafTod, 'approve');
    await review(t.db, id, deaf1, 'approve');
    const { rows } = await t.db.query('select * from public.review_queue where word_id = $1', [id]);
    expect(rows[0]).toMatchObject({
      deaf_approvals: 2,
      teacher_of_deaf_approvals: 1,
      change_requests: 0,
      publishable: false,
    });
  });
});

describe('lifecycle', () => {
  it('needs a sign clip and a picture before review', async () => {
    const { rows } = await t.db.query<{ id: string }>(
      `insert into public.words (lemma_en, category) values ('bare', 'science') returning id`,
    );
    await expect(setStatus(t.db, rows[0]!.id, 'in_review')).rejects.toThrow(
      /missing assets \{picture,sign\}/,
    );
  });

  it('cannot skip review', async () => {
    const id = await makeDraftWord(t.db, f);
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(
      /illegal status transition draft -> approved/,
    );
  });

  it('only accepts reviews for the version currently in review', async () => {
    const id = await makeDraftWord(t.db, f);
    await expect(review(t.db, id, deaf1, 'approve')).rejects.toThrow(/not open for review/);
    await setStatus(t.db, id, 'in_review');
    await expect(
      t.db.query(
        `insert into public.reviews (word_id, version, reviewer_id, decision) values ($1, 2, $2, 'approve')`,
        [id, deaf1],
      ),
    ).rejects.toThrow(/not open for review/);
  });

  it('starts a new version after changes are requested, and old approvals do not carry over', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, deaf2]) await review(t.db, id, r, 'approve');
    await review(t.db, id, deaf3, 'request_change');
    await setStatus(t.db, id, 'draft');
    expect(await word(t.db, id)).toMatchObject({ status: 'draft', version: 2 });
    await setStatus(t.db, id, 'in_review');
    await expect(setStatus(t.db, id, 'approved')).rejects.toThrow(QUORUM);
  });

  it('keeps shipping the approved version while a new one is edited, and stops on retirement', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, deaf2]) await review(t.db, id, r, 'approve');
    await setStatus(t.db, id, 'approved');
    await setStatus(t.db, id, 'draft');
    expect(await word(t.db, id)).toEqual({ status: 'draft', version: 2, shipping_version: 1 });
    await setStatus(t.db, id, 'retired');
    expect(await word(t.db, id)).toEqual({ status: 'retired', version: 2, shipping_version: null });
  });

  it('does not allow version or shipping_version to be set directly', async () => {
    const id = await makeDraftWord(t.db, f);
    await expect(t.db.query('update public.words set version = 5 where id = $1', [id])).rejects.toThrow(
      /managed by the review workflow/,
    );
    await expect(
      t.db.query('update public.words set shipping_version = 1 where id = $1', [id]),
    ).rejects.toThrow(/managed by the review workflow/);
  });
});

describe('content freeze', () => {
  it('freezes the word and its assets outside draft', async () => {
    const id = await inReview();
    await expect(
      t.db.query(`update public.words set lemma_en = 'changed' where id = $1`, [id]),
    ).rejects.toThrow(/move it back to draft/);
    const asset = await makeAsset(t.db, 'sign_480');
    await expect(
      t.db.query(`update public.word_assets set asset_id = $2 where word_id = $1 and kind = 'sign'`, [
        id,
        asset,
      ]),
    ).rejects.toThrow(/frozen while it is in_review/);
    await expect(t.db.query(`delete from public.word_assets where word_id = $1`, [id])).rejects.toThrow(
      /frozen/,
    );
  });

  it('only accepts the right rendition in each slot', async () => {
    const id = await makeDraftWord(t.db, f);
    const webp = await makeAsset(t.db, 'sign_360_webp');
    await expect(
      t.db.query(`update public.word_assets set asset_id = $2 where word_id = $1 and kind = 'sign'`, [
        id,
        webp,
      ]),
    ).rejects.toThrow(/does not fit word asset slot sign/);
  });
});

describe('audit trail', () => {
  it('snapshots exactly what was approved', async () => {
    const id = await inReview();
    for (const r of [deafTod, deaf1, deaf2]) await review(t.db, id, r, 'approve');
    await setStatus(t.db, id, 'approved');
    const { rows } = await t.db.query<{
      snapshot: { reviewers: string[]; assets: { kind: string; sha256: string }[] };
    }>('select snapshot from public.word_versions where word_id = $1 and version = 1', [id]);
    const snapshot = rows[0]!.snapshot;
    expect(snapshot.reviewers).toEqual([deafTod, deaf1, deaf2].sort());
    expect(snapshot.assets.map((a) => a.kind)).toEqual(['picture', 'sign', 'thumb']);
    expect(snapshot.assets.every((a) => /^[0-9a-f]{64}$/.test(a.sha256))).toBe(true);
  });

  it('makes reviews and approved snapshots immutable, even for the owner', async () => {
    await expect(t.db.query(`update public.reviews set decision = 'approve'`)).rejects.toThrow(/append-only/);
    await expect(t.db.query('delete from public.reviews')).rejects.toThrow(/append-only/);
    await expect(t.db.query('truncate public.reviews cascade')).rejects.toThrow(/append-only/);
    await expect(t.db.query(`update public.word_versions set snapshot = '{}'`)).rejects.toThrow(
      /append-only/,
    );
    await expect(t.db.query('delete from public.word_versions')).rejects.toThrow(/append-only/);
  });
});

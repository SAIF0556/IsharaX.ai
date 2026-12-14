// Synthetic content for local development and tests. Every row goes through the real review
// workflow (draft → in_review → quorum → approved), so seeding also smoke-tests the triggers.
// Media are small placeholder files, not videos: the pack builder never decodes media, and no
// real signer's likeness belongs in a dev database. Refuses to run outside dev/test.

import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { Environment } from '../config/env.ts';
import type { Db, DbClient } from '../db/pool.ts';
import { withTransaction } from '../db/pool.ts';
import { sha256Bytes } from '../storage/hash.ts';
import type { ObjectStore } from '../storage/object-store.ts';

export interface SeedWord {
  lemmaEn: string;
  lemmaHi: string;
  category: string;
  pos: string[];
}

export const SEED_CATEGORIES = [
  { id: 'animals', labelEn: 'Animals', labelHi: 'जानवर', sortOrder: 1 },
  { id: 'body', labelEn: 'Body', labelHi: 'शरीर', sortOrder: 2 },
  { id: 'school', labelEn: 'School', labelHi: 'विद्यालय', sortOrder: 3 },
  { id: 'science', labelEn: 'Science', labelHi: 'विज्ञान', sortOrder: 4 },
];

export const SEED_WORDS: SeedWord[] = [
  { lemmaEn: 'plant', lemmaHi: 'पौधा', category: 'science', pos: ['noun', 'verb'] },
  { lemmaEn: 'leaf', lemmaHi: 'पत्ता', category: 'science', pos: ['noun'] },
  { lemmaEn: 'water', lemmaHi: 'पानी', category: 'science', pos: ['noun', 'verb'] },
  { lemmaEn: 'dog', lemmaHi: 'कुत्ता', category: 'animals', pos: ['noun'] },
  { lemmaEn: 'mouse', lemmaHi: 'चूहा', category: 'animals', pos: ['noun'] },
  { lemmaEn: 'hand', lemmaHi: 'हाथ', category: 'body', pos: ['noun'] },
  { lemmaEn: 'tooth', lemmaHi: 'दाँत', category: 'body', pos: ['noun'] },
  { lemmaEn: 'book', lemmaHi: 'किताब', category: 'school', pos: ['noun'] },
  { lemmaEn: 'write', lemmaHi: 'लिखना', category: 'school', pos: ['verb'] },
  { lemmaEn: 'big', lemmaHi: 'बड़ा', category: 'school', pos: ['adj'] },
];

export const FINGERSPELLING = [...'abcdefghijklmnopqrstuvwxyz0123456789'];

export interface SeedResult {
  reviewerIds: string[];
  signerIds: { credited: string; uncredited: string };
  licenceId: string;
  wordIds: string[];
  letterIds: string[];
}

export interface SeedOptions {
  env: Environment;
  words?: SeedWord[];
  fingerspelling?: boolean;
}

function uuidFrom(seed: string): string {
  const h = sha256Bytes(seed);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

async function placeholderAsset(
  client: DbClient,
  derived: ObjectStore,
  work: string,
  rendition: 'sign_480' | 'sign_360_webp' | 'thumb_240' | 'picture_320',
  label: string,
): Promise<string> {
  const mime = rendition === 'sign_480' ? 'video/mp4' : 'image/webp';
  const body = `ISHARAAR DEV PLACEHOLDER - not real media\nrendition=${rendition}\nitem=${label}\n`;
  const sha256 = sha256Bytes(body);
  const storageKey = `derived/${sha256}.${mime === 'video/mp4' ? 'mp4' : 'webp'}`;
  const file = path.join(work, `${sha256}`);
  await writeFile(file, body);
  if (!(await derived.head(storageKey)))
    await derived.putFile(storageKey, file, { contentType: mime, noOverwrite: true });
  const { rows } = await client.query<{ id: string }>(
    `insert into public.media_assets (sha256, bytes, mime, rendition, storage_key, qc_status, qc_report)
     values ($1, $2, $3, $4, $5, 'passed_with_warnings', $6)
     on conflict (sha256) do update set sha256 = excluded.sha256
     returning id`,
    [
      sha256,
      Buffer.byteLength(body),
      mime,
      rendition,
      storageKey,
      JSON.stringify({ placeholder: true, findings: [] }),
    ],
  );
  return rows[0]!.id;
}

async function approve(client: DbClient, wordId: string, reviewerIds: string[]): Promise<void> {
  await client.query(`update public.words set status = 'in_review' where id = $1`, [wordId]);
  const { rows } = await client.query<{ version: number }>('select version from public.words where id = $1', [
    wordId,
  ]);
  for (const reviewerId of reviewerIds) {
    await client.query(
      `insert into public.reviews (word_id, version, reviewer_id, decision) values ($1, $2, $3, 'approve')`,
      [wordId, rows[0]!.version, reviewerId],
    );
  }
  await client.query(`update public.words set status = 'approved' where id = $1`, [wordId]);
}

/** Must run as the database owner (founding-board verification is owner-only by design). */
export async function seedDev(db: Db, derived: ObjectStore, options: SeedOptions): Promise<SeedResult> {
  if (options.env !== 'dev' && options.env !== 'test') {
    throw new Error(`Refusing to seed synthetic content into a ${options.env} database`);
  }
  const words = options.words ?? SEED_WORDS;
  const work = await mkdtemp(path.join(tmpdir(), 'isharaar-seed-'));
  try {
    return await withTransaction(db, async (client) => {
      const already = await client.query('select 1 from public.reviewers where id = $1', [
        uuidFrom('reviewer:Dev Reviewer A'),
      ]);
      if (already.rows.length > 0) {
        throw new Error('dev content already seeded; reset the database first');
      }
      // Founding board: 3 Deaf reviewers (one a teacher of the deaf and chair) + a hearing ToD.
      const reviewers = [
        { name: 'Dev Reviewer A', deaf: true, tod: true, chair: true },
        { name: 'Dev Reviewer B', deaf: true, tod: false, chair: false },
        { name: 'Dev Reviewer C', deaf: true, tod: false, chair: false },
        { name: 'Dev Reviewer D', deaf: false, tod: true, chair: false },
      ];
      const reviewerIds: string[] = [];
      for (const r of reviewers) {
        const id = uuidFrom(`reviewer:${r.name}`);
        await client.query(
          `insert into public.reviewers
             (id, display_name, is_deaf, is_teacher_of_deaf, is_board_chair, identity_ref_hash, verified_at, verification_evidence)
           values ($1, $2, $3, $4, $5, $6, now(), 'dev seed: synthetic founding board')
           on conflict (id) do nothing`,
          [id, r.name, r.deaf, r.tod, r.chair, sha256Bytes(`identity:${r.name}`)],
        );
        reviewerIds.push(id);
      }

      const credited = uuidFrom('signer:credited');
      const uncredited = uuidFrom('signer:uncredited');
      await client.query(
        `insert into public.signers (id, display_name, is_deaf, is_native_signer, region, credit_consent)
         values ($1, 'Dev Signer (credited)', true, true, 'Delhi', true),
                ($2, 'Dev Signer (uncredited)', true, true, 'Delhi', false)
         on conflict (id) do nothing`,
        [credited, uncredited],
      );
      const licenceId = uuidFrom('licence:cc-by-sa');
      await client.query(
        `insert into public.licences (id, kind, spdx, attribution, redistribution_offline, evidence_uri)
         values ($1, 'CC_BY_SA_4', 'CC-BY-SA-4.0', 'IsharaAR dev content, CC BY-SA 4.0', true, 'dev://seed')
         on conflict (id) do nothing`,
        [licenceId],
      );

      for (const c of SEED_CATEGORIES) {
        const picture = await placeholderAsset(client, derived, work, 'picture_320', `category:${c.id}`);
        await client.query(
          `insert into public.categories (id, label_en, label_hi, picture_asset_id, picture_licence_id, sort_order)
           values ($1, $2, $3, $4, $5, $6) on conflict (id) do nothing`,
          [c.id, c.labelEn, c.labelHi, picture, licenceId, c.sortOrder],
        );
      }

      const approvers = reviewerIds.slice(0, 3);
      const wordIds: string[] = [];
      for (const [i, w] of words.entries()) {
        const { rows } = await client.query<{ id: string }>(
          `insert into public.words (lemma_en, lemma_hi, category, pos) values ($1, $2, $3, $4) returning id`,
          [w.lemmaEn, w.lemmaHi.normalize('NFC'), w.category, w.pos],
        );
        const id = rows[0]!.id;
        wordIds.push(id);
        await client.query(`insert into public.word_tags (word_id, tag) values ($1, 'starter')`, [id]);
        const signer = i % 2 === 0 ? credited : uncredited;
        const slots = [
          ['sign', await placeholderAsset(client, derived, work, 'sign_480', w.lemmaEn), signer],
          ['sign_webp', await placeholderAsset(client, derived, work, 'sign_360_webp', w.lemmaEn), signer],
          ['thumb', await placeholderAsset(client, derived, work, 'thumb_240', w.lemmaEn), signer],
          ['picture', await placeholderAsset(client, derived, work, 'picture_320', w.lemmaEn), null],
        ] as const;
        for (const [kind, assetId, signerId] of slots) {
          await client.query(
            `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id) values ($1, $2, $3, $4, $5)`,
            [id, kind, assetId, signerId, licenceId],
          );
        }
        await approve(client, id, approvers);
      }

      const letterIds: string[] = [];
      if (options.fingerspelling ?? true) {
        for (const glyph of FINGERSPELLING) {
          const { rows } = await client.query<{ id: string }>(
            `insert into public.words (kind, glyph) values ('fingerspelling', $1) returning id`,
            [glyph],
          );
          const id = rows[0]!.id;
          letterIds.push(id);
          await client.query(
            `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id) values ($1, 'sign', $2, $3, $4)`,
            [
              id,
              await placeholderAsset(client, derived, work, 'sign_480', `letter:${glyph}`),
              credited,
              licenceId,
            ],
          );
          await approve(client, id, approvers);
        }
      }
      return { reviewerIds, signerIds: { credited, uncredited }, licenceId, wordIds, letterIds };
    });
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}

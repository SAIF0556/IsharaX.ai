// Resolve everything a pack build needs from the content DB into one plain, serialisable object.
// The build itself (build.ts) is a pure function of these inputs plus media bytes, which is what
// makes builds reproducible (BE-2.7): the same PackInputs always produce the same SHA-256s.

import type { Db } from '../db/pool.ts';
import type { PackKind } from '../pack-format/budgets.ts';
import { PACK_ID } from '../pack-format/manifest.ts';
import { normaliseToken } from '../pack-format/normalise.ts';
import { licenceProblems, releaseLicenceProblems, type LicenceRow } from './licences.ts';

export interface PackSpec {
  packId: string;
  kind: PackKind;
  version: number;
  prevVersion: number | null;
  minApp: string;
  /** Lexical words carrying this tag are included ('starter' for BE-2.6). */
  tag: string;
  /** Ship the 36 fingerspelling clips (a–z, 0–9). Starter only: chapter packs rely on it. */
  fingerspelling: boolean;
  /** Ship animated WebP renditions for tier C devices (FE-1.11). Costs budget; off by default. */
  webp: boolean;
  /** Public-release build (Phase 5): refuse any asset whose licence isn't `cleared`. */
  release?: boolean;
}

export interface MediaInput {
  sha256: string;
  bytes: number;
  mime: 'video/mp4' | 'image/webp';
  storageKey: string;
  licenceId: string;
  /** Null when the signer did not consent to credit, or for pictures. */
  signerId: string | null;
}

export interface WordInput {
  id: string;
  version: number;
  lemmaEn: string | null;
  lemmaHi: string | null;
  category: string;
  regionTag: string;
  approvedAt: string;
  sign: string;
  signWebp: string | null;
  thumb: string | null;
  picture: string | null;
  reviewers: string[];
}

export interface FsClipInput {
  glyph: string;
  wordId: string;
  version: number;
  video: string;
  webp: string | null;
  reviewers: string[];
}

export interface PackInputs {
  spec: PackSpec;
  created: string;
  words: WordInput[];
  fsClips: FsClipInput[];
  categories: { id: string; labelEn: string; labelHi: string; picture: string | null; sortOrder: number }[];
  licences: {
    id: string;
    kind: string;
    spdx: string | null;
    attribution: string;
    sourceUrl: string | null;
  }[];
  signers: { id: string; displayName: string }[];
  /** Keyed by sha256; words and clips reference media by sha256. */
  media: MediaInput[];
  lemmas: { lang: 'en' | 'hi'; surfaceForm: string; wordId: string; rank: number }[];
  variants: { wordId: string; variantWordId: string; region: string }[];
}

export class PackInputError extends Error {
  readonly problems: string[];

  constructor(problems: string[]) {
    super(`Pack inputs are not releasable:\n  - ${problems.join('\n  - ')}`);
    this.name = 'PackInputError';
    this.problems = problems;
  }
}

interface SnapshotAsset {
  kind: 'sign' | 'sign_webp' | 'thumb' | 'picture' | 'example';
  asset_id: string;
  sha256: string;
  bytes: number;
  mime: 'video/mp4' | 'image/webp';
  storage_key: string;
  signer_id: string | null;
  licence_id: string;
}

interface Snapshot {
  id: string;
  version: number;
  kind: 'lexical' | 'fingerspelling';
  glyph: string | null;
  lemma_en: string | null;
  lemma_hi: string | null;
  category: string | null;
  region_tag: string;
  assets: SnapshotAsset[];
  reviewers: string[];
}

const FINGERSPELLING_GLYPHS = [...'abcdefghijklmnopqrstuvwxyz0123456789'];

export function isoSeconds(date: Date): string {
  return date.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function byKey<T>(key: (t: T) => string) {
  return (a: T, b: T) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
}

export async function resolvePackInputs(db: Db, spec: PackSpec): Promise<PackInputs> {
  if (!PACK_ID.test(spec.packId)) throw new Error(`Invalid pack id "${spec.packId}"`);
  const problems: string[] = [];

  // Shipping snapshots, never live rows: what ships is exactly what the Board approved.
  const { rows: lexical } = await db.query<{
    id: string;
    status: string;
    snapshot: Snapshot | null;
    approved_at: Date | null;
  }>(
    `select w.id, w.status, wv.snapshot, wv.approved_at
     from public.words w
     join public.word_tags t on t.word_id = w.id and t.tag = $1
     left join public.word_versions wv on wv.word_id = w.id and wv.version = w.shipping_version
     where w.kind = 'lexical'
     order by w.id`,
    [spec.tag],
  );
  const shipped = lexical.filter((r) => r.status !== 'retired');
  for (const r of shipped) {
    if (!r.snapshot)
      problems.push(`${r.id} is tagged "${spec.tag}" but has no approved version (status ${r.status})`);
  }

  const { rows: fs } = spec.fingerspelling
    ? await db.query<{ id: string; glyph: string; snapshot: Snapshot | null; approved_at: Date | null }>(
        `select w.id, w.glyph, wv.snapshot, wv.approved_at
         from public.words w
         left join public.word_versions wv on wv.word_id = w.id and wv.version = w.shipping_version
         where w.kind = 'fingerspelling' and w.status <> 'retired'
         order by w.glyph`,
      )
    : { rows: [] };
  if (spec.fingerspelling) {
    const approved = new Set(fs.filter((r) => r.snapshot).map((r) => r.glyph));
    const missing = FINGERSPELLING_GLYPHS.filter((g) => !approved.has(g));
    if (missing.length) problems.push(`fingerspelling clips not approved for: ${missing.join(' ')}`);
  }

  const media = new Map<string, MediaInput>();
  const addMedia = (a: SnapshotAsset, owner: string): string => {
    const existing = media.get(a.sha256);
    if (existing && (existing.licenceId !== a.licence_id || existing.signerId !== a.signer_id)) {
      problems.push(
        `identical media ${a.sha256.slice(0, 12)}… is attached with different licence/signer (${owner})`,
      );
    }
    if (!existing) {
      media.set(a.sha256, {
        sha256: a.sha256,
        bytes: a.bytes,
        mime: a.mime,
        storageKey: a.storage_key,
        licenceId: a.licence_id,
        signerId: a.signer_id,
      });
    }
    return a.sha256;
  };

  let latestApproval = 0;
  const words: WordInput[] = [];
  for (const r of shipped) {
    const s = r.snapshot;
    if (!s || !r.approved_at) continue;
    latestApproval = Math.max(latestApproval, r.approved_at.getTime());
    const asset = (kind: SnapshotAsset['kind']) => s.assets.find((a) => a.kind === kind);
    const sign = asset('sign');
    const picture = asset('picture');
    if (!sign) problems.push(`${s.id} v${s.version} has no sign clip`);
    if (!picture) problems.push(`${s.id} v${s.version} has no concept picture`);
    if (!s.category) problems.push(`${s.id} v${s.version} has no category`);
    if (!sign || !s.category) continue;
    const webp = spec.webp ? asset('sign_webp') : undefined;
    const thumb = asset('thumb');
    words.push({
      id: s.id,
      version: s.version,
      lemmaEn: s.lemma_en,
      lemmaHi: s.lemma_hi,
      category: s.category,
      regionTag: s.region_tag,
      approvedAt: isoSeconds(r.approved_at),
      sign: addMedia(sign, s.id),
      signWebp: webp ? addMedia(webp, s.id) : null,
      thumb: thumb ? addMedia(thumb, s.id) : null,
      picture: picture ? addMedia(picture, s.id) : null,
      reviewers: [...s.reviewers].sort(),
    });
  }

  const fsClips: FsClipInput[] = [];
  for (const r of fs) {
    const s = r.snapshot;
    if (!s || !r.approved_at) continue;
    latestApproval = Math.max(latestApproval, r.approved_at.getTime());
    const video = s.assets.find((a) => a.kind === 'sign');
    if (!video) {
      problems.push(`fingerspelling ${r.glyph} (${s.id}) has no clip`);
      continue;
    }
    const webp = spec.webp ? s.assets.find((a) => a.kind === 'sign_webp') : undefined;
    fsClips.push({
      glyph: r.glyph,
      wordId: s.id,
      version: s.version,
      video: addMedia(video, s.id),
      webp: webp ? addMedia(webp, s.id) : null,
      reviewers: [...s.reviewers].sort(),
    });
  }
  for (const item of [...words, ...fsClips]) {
    // Belt and braces: the trigger guarantees this, but a pack must never ship an unreviewed item.
    if (item.reviewers.length < 3)
      problems.push(`${'id' in item ? item.id : item.wordId} has fewer than 3 approvals recorded`);
  }

  // Categories used by the shipped words, with their (licensed) pictures.
  const categoryIds = [...new Set(words.map((w) => w.category))].sort();
  const { rows: categoryRows } = await db.query<{
    id: string;
    label_en: string;
    label_hi: string;
    sort_order: number;
    sha256: string | null;
    bytes: string | null;
    mime: 'image/webp' | null;
    storage_key: string | null;
    picture_licence_id: string | null;
  }>(
    `select c.id, c.label_en, c.label_hi, c.sort_order, c.picture_licence_id,
            ma.sha256, ma.bytes::text, ma.mime, ma.storage_key
     from public.categories c
     left join public.media_assets ma on ma.id = c.picture_asset_id
     where c.id = any($1::text[])
     order by c.id`,
    [categoryIds],
  );
  const categories = categoryRows.map((c) => ({
    id: c.id,
    labelEn: c.label_en,
    labelHi: c.label_hi,
    sortOrder: c.sort_order,
    picture:
      c.sha256 && c.storage_key && c.mime && c.picture_licence_id
        ? addMedia(
            {
              kind: 'picture',
              asset_id: '',
              sha256: c.sha256,
              bytes: Number(c.bytes),
              mime: c.mime,
              storage_key: c.storage_key,
              signer_id: null,
              licence_id: c.picture_licence_id,
            },
            `category ${c.id}`,
          )
        : null,
  }));

  // Licence gate (BE-2.5): the build fails on any licence that can't ship offline.
  const licenceIds = [...new Set([...media.values()].map((m) => m.licenceId))].sort();
  const { rows: licenceRows } = await db.query<LicenceRow>(
    'select * from public.licences where id = any($1::uuid[]) order by id',
    [licenceIds],
  );
  for (const l of licenceRows) {
    const found = spec.release ? [...licenceProblems(l), ...releaseLicenceProblems(l)] : licenceProblems(l);
    for (const p of found) problems.push(`licence ${l.id} (${l.kind}): ${p}`);
  }

  // Signer credit only with consent (BE-2.3); without it the clip ships uncredited.
  const signerIds = [
    ...new Set([...media.values()].map((m) => m.signerId).filter((id): id is string => id !== null)),
  ];
  const { rows: signerRows } = await db.query<{ id: string; display_name: string; credit_consent: boolean }>(
    'select id, display_name, credit_consent from public.signers where id = any($1::uuid[]) order by id',
    [signerIds],
  );
  const credited = new Set(signerRows.filter((s) => s.credit_consent).map((s) => s.id));
  for (const m of media.values()) {
    if (m.signerId && !credited.has(m.signerId)) m.signerId = null;
  }

  const wordIds = words.map((w) => w.id);
  const { rows: lemmaRows } = await db.query<{
    lang: 'en' | 'hi';
    surface_form: string;
    word_id: string;
    rank: number;
  }>(
    `select lang, surface_form, word_id, min(rank)::int as rank
     from public.lemma_map
     where not rejected and word_id = any($1::text[])
     group by lang, surface_form, word_id`,
    [wordIds],
  );
  const lemmas = new Map<string, PackInputs['lemmas'][number]>();
  const addLemma = (l: PackInputs['lemmas'][number]) => {
    const key = `${l.lang}\u0000${l.surfaceForm}\u0000${l.wordId}`;
    const prev = lemmas.get(key);
    if (!prev || l.rank < prev.rank) lemmas.set(key, l);
  };
  for (const l of lemmaRows)
    addLemma({ lang: l.lang, surfaceForm: l.surface_form, wordId: l.word_id, rank: l.rank });
  // The approved lemma always resolves to its own sign, even if the generator has not run.
  for (const w of words) {
    const en = w.lemmaEn ? normaliseToken(w.lemmaEn, 'en') : null;
    if (en) addLemma({ lang: 'en', surfaceForm: en, wordId: w.id, rank: 0 });
    const hi = w.lemmaHi ? normaliseToken(w.lemmaHi, 'hi') : null;
    if (hi) addLemma({ lang: 'hi', surfaceForm: hi, wordId: w.id, rank: 0 });
  }

  const { rows: variantRows } = await db.query<{ word_id: string; variant_word_id: string; region: string }>(
    `select word_id, variant_word_id, region from public.variants
     where word_id = any($1::text[]) and variant_word_id = any($1::text[])`,
    [wordIds],
  );

  if (words.length === 0 && fsClips.length === 0) problems.push('pack would be empty');
  if (problems.length) throw new PackInputError(problems);

  return {
    spec,
    created: isoSeconds(new Date(latestApproval)),
    words: words.sort(byKey((w) => w.id)),
    fsClips: fsClips.sort(byKey((c) => c.glyph)),
    categories,
    licences: licenceRows.map((l) => ({
      id: l.id,
      kind: l.kind,
      spdx: l.spdx,
      attribution: (l.attribution ?? '').trim(),
      sourceUrl: l.source_url,
    })),
    signers: signerRows
      .filter((s) => s.credit_consent)
      .map((s) => ({ id: s.id, displayName: s.display_name })),
    media: [...media.values()].sort(byKey((m) => m.sha256)),
    lemmas: [...lemmas.values()].sort(byKey((l) => `${l.lang}\u0000${l.surfaceForm}\u0000${l.wordId}`)),
    variants: variantRows
      .map((v) => ({ wordId: v.word_id, variantWordId: v.variant_word_id, region: v.region }))
      .sort(byKey((v) => `${v.wordId}\u0000${v.variantWordId}`)),
  };
}

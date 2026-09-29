-- 0002 Content schema with provenance and licences (BE-2.1, BE-2.5).
-- Every table enables RLS in the same migration that creates it; policies arrive in 0004.
-- Until then the default is deny-all for API roles, which is the safe failure mode.

create table public.signers (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (length(btrim(display_name)) > 0),
  is_deaf boolean not null,
  is_native_signer boolean not null,
  region text,
  contract_id text,
  -- On-screen credit only when the signer agreed to it (BE-2.3). Without consent the pack
  -- ships the clip with no signer name.
  credit_consent boolean not null,
  created_at timestamptz not null default now()
);
alter table public.signers enable row level security;

create table public.reviewers (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users (id) on delete set null,
  display_name text,
  is_deaf boolean not null,
  is_teacher_of_deaf boolean not null,
  is_board_chair boolean not null default false,
  active boolean not null default true,
  -- One human, one seat (BE-2.4: no approvals from the same person under two accounts). This is a
  -- hash of the identity reference checked at onboarding, never the document or number itself.
  identity_ref_hash text not null unique check (identity_ref_hash ~ '^[0-9a-f]{64}$'),
  -- A reviewer's decisions count toward quorum only once verified: by an existing board chair
  -- (verified_by set), or for the founding board by governance resolution (verified_by null,
  -- evidence required, only settable by the database owner). See 0003 reviewers_guard.
  verified_by uuid references public.reviewers (id),
  verified_at timestamptz,
  verification_evidence text,
  created_at timestamptz not null default now(),
  constraint reviewers_not_self_verified check (verified_by is null or verified_by <> id),
  constraint reviewers_verifier_needs_time check (verified_by is null or verified_at is not null),
  constraint reviewers_verified_needs_evidence check (verified_at is null or verification_evidence is not null)
);
alter table public.reviewers enable row level security;

create table public.licences (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('ISLRTC_MOU', 'DIKSHA_CC', 'CC_BY_SA_4', 'OTHER')),
  spdx text,
  source_url text,
  attribution text,
  redistribution_offline boolean not null,
  evidence_uri text,
  created_at timestamptz not null default now(),
  -- BE-2.5: each DIKSHA item stores its own CC licence and URL, confirmed item by item.
  constraint licences_diksha_per_item check (kind <> 'DIKSHA_CC' or (spdx is not null and source_url is not null)),
  constraint licences_cc_by_sa_spdx check (kind <> 'CC_BY_SA_4' or spdx = 'CC-BY-SA-4.0'),
  -- BE-2.5: ISLRTC items reference the MoU clause.
  constraint licences_islrtc_clause check (kind <> 'ISLRTC_MOU' or evidence_uri is not null)
);
alter table public.licences enable row level security;

-- Transcoded renditions. Content-addressed: the same bytes are one asset, stored once, under
-- derived/<sha256>.<ext>. Only QC-passed renditions are ever inserted (failures stay on the job).
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  sha256 text not null unique check (sha256 ~ '^[0-9a-f]{64}$'),
  bytes bigint not null check (bytes > 0),
  mime text not null check (mime in ('video/mp4', 'image/webp')),
  rendition text not null check (
    rendition in ('sign_480', 'sign_360_webp', 'thumb_240', 'picture_320', 'example_480', 'comment_480')
  ),
  storage_key text not null unique,
  width int check (width > 0),
  height int check (height > 0),
  duration_ms int check (duration_ms > 0),
  fps numeric(6, 3) check (fps > 0),
  master_key text,
  qc_status text not null check (qc_status in ('passed', 'passed_with_warnings')),
  qc_report jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.media_assets enable row level security;

create table public.categories (
  id text primary key check (id ~ '^[a-z][a-z0-9_]{1,31}$'),
  label_en text not null,
  label_hi text not null,
  picture_asset_id uuid references public.media_assets (id),
  picture_licence_id uuid references public.licences (id),
  sort_order int not null default 0,
  constraint categories_picture_licensed check ((picture_asset_id is null) = (picture_licence_id is null))
);
alter table public.categories enable row level security;

-- Word ids are 'w' + a number so the app can base36-encode them into QR assignments (FE-3.6).
create sequence public.word_number_seq;

create table public.words (
  id text primary key default ('w' || nextval('public.word_number_seq')) check (id ~ '^w[0-9]{1,9}$'),
  -- Fingerspelling letters and digits are words too, so the same Board quorum approves them.
  kind text not null default 'lexical' check (kind in ('lexical', 'fingerspelling')),
  glyph text unique,
  lemma_en text,
  lemma_hi text,
  pos text[] not null default '{}',
  category text references public.categories (id),
  region_tag text not null default 'standard',
  status text not null default 'draft' check (status in ('draft', 'in_review', 'approved', 'retired')),
  version int not null default 1 check (version >= 1),
  -- The approved version that packs ship. Set on approval, kept while a newer version is edited
  -- or reviewed, cleared on retirement. Maintained by the words_guard trigger only.
  shipping_version int check (shipping_version is null or shipping_version between 1 and version),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint words_kind_shape check (
    (kind = 'lexical' and glyph is null and category is not null and (lemma_en is not null or lemma_hi is not null))
    or (kind = 'fingerspelling' and glyph ~ '^[a-z0-9]$' and category is null)
  ),
  constraint words_lemma_en_normalised check (lemma_en is null or lemma_en = lower(btrim(lemma_en))),
  constraint words_lemma_hi_nfc check (lemma_hi is null or lemma_hi is nfc normalized),
  constraint words_pos_known check (pos <@ array['noun', 'verb', 'adj', 'adv', 'num', 'pron', 'other']::text[])
);
alter table public.words enable row level security;
create index words_status_idx on public.words (status);

-- Free-form selection tags; 'starter' selects the bundled starter pack (BE-2.6). Not reviewed.
create table public.word_tags (
  word_id text not null references public.words (id),
  tag text not null check (tag ~ '^[a-z][a-z0-9_-]{1,31}$'),
  primary key (word_id, tag)
);
alter table public.word_tags enable row level security;
create index word_tags_tag_idx on public.word_tags (tag);

-- One asset per kind per word. Every asset carries a non-null licence (BE-2.1).
create table public.word_assets (
  word_id text not null references public.words (id),
  kind text not null check (kind in ('sign', 'sign_webp', 'thumb', 'picture', 'example')),
  asset_id uuid not null references public.media_assets (id),
  signer_id uuid references public.signers (id),
  licence_id uuid not null references public.licences (id),
  primary key (word_id, kind),
  constraint word_assets_signed_media_has_signer check (kind = 'picture' or signer_id is not null)
);
alter table public.word_assets enable row level security;
create index word_assets_asset_idx on public.word_assets (asset_id);

-- surface_form is stored already normalised with the same rules the app applies to OCR tokens
-- (src/pack-format/normalise.ts), so lookup on device is a plain equality match.
create table public.lemma_map (
  lang text not null check (lang in ('en', 'hi')),
  surface_form text not null check (length(surface_form) between 1 and 64 and surface_form is nfc normalized),
  word_id text not null references public.words (id),
  origin text not null check (origin in ('lemma', 'rule', 'irregular', 'manual')),
  -- Lower rank wins when one surface form maps to several words ("saw" → saw, see).
  rank smallint not null default 1 check (rank between 0 and 9),
  -- Spot-check rejections are kept, not deleted, so re-running the generator can't resurrect them.
  rejected boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (lang, surface_form, word_id),
  constraint lemma_map_en_shape check (lang <> 'en' or surface_form ~ '^[a-z0-9]+([''-][a-z0-9]+)*$')
);
alter table public.lemma_map enable row level security;
create index lemma_map_word_idx on public.lemma_map (word_id);

create table public.variants (
  word_id text not null references public.words (id),
  variant_word_id text not null references public.words (id),
  region text not null,
  board_decision_uri text not null,
  primary key (word_id, variant_word_id),
  constraint variants_distinct check (word_id <> variant_word_id)
);
alter table public.variants enable row level security;

-- Immutable record of exactly what the Board approved. Pack builds read from here, never from
-- the live words/word_assets rows, so what ships is always what was reviewed.
create table public.word_versions (
  word_id text not null references public.words (id),
  version int not null,
  snapshot jsonb not null,
  approved_at timestamptz not null default now(),
  primary key (word_id, version)
);
alter table public.word_versions enable row level security;

-- Append-only review log. A reviewer's effective decision on a version is their latest entry.
create table public.reviews (
  id bigint generated always as identity primary key,
  word_id text not null references public.words (id),
  version int not null,
  reviewer_id uuid not null references public.reviewers (id),
  decision text not null check (decision in ('approve', 'request_change')),
  comment_text text,
  comment_video_asset_id uuid references public.media_assets (id),
  created_at timestamptz not null default clock_timestamp(),
  constraint reviews_change_needs_comment check (
    decision = 'approve' or comment_text is not null or comment_video_asset_id is not null
  )
);
alter table public.reviews enable row level security;
create index reviews_word_version_idx on public.reviews (word_id, version, reviewer_id, created_at desc, id desc);

-- One row per (pack, version) ever built for release. manifest_sha256 is immutable, so a version
-- can be rebuilt reproducibly but never silently changed (BE-2.7).
create table public.pack_builds (
  pack_id text not null check (pack_id ~ '^[a-z0-9][a-z0-9-]{1,47}$'),
  version int not null check (version >= 1),
  manifest_sha256 text not null check (manifest_sha256 ~ '^[0-9a-f]{64}$'),
  total_bytes bigint not null check (total_bytes > 0),
  key_id text not null,
  inputs jsonb not null,
  built_at timestamptz not null default now(),
  published_at timestamptz,
  primary key (pack_id, version)
);
alter table public.pack_builds enable row level security;

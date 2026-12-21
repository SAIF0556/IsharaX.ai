-- Aggregate play counts for library videos played via the Google Drive fallback (not yet mirrored on R2).
-- Used only to prioritise which larger Drive clips to transcode and upload to R2 next. Contains no PII.

create table fallback_video_plays (
  drive_id        text primary key check (drive_id ~ '^[A-Za-z0-9_-]{10,100}$'),
  play_count      bigint not null default 0 check (play_count >= 0),
  first_played_at timestamptz not null default now(),
  last_played_at  timestamptz not null default now()
);

create index fallback_video_plays_rank_idx
  on fallback_video_plays (play_count desc, last_played_at desc, drive_id asc);

-- Keep the Supabase Data API shut just like every other public table.
alter table fallback_video_plays enable row level security;

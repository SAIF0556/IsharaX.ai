import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v4: Phase 2 "Remember & Play" (PRD Phase 2 local data design; Frontend Tech Doc
 * FE-2.1 to FE-2.5, FE-2.7).
 *
 * - review_state: one FSRS card per (profile, word). `last_review_at` and `scheduled_days`
 *   are kept because ts-fsrs derives elapsed time from them.
 * - quiz_history: raw answers. Rows older than 180 days are folded into quiz_agg and deleted.
 * - rewards: stars, badges, garden and the gentle streak. A streak is `active` or `paused`,
 *   never "broken", and there is no column that could hold a loss-aversion counter.
 * - family_links: a parent profile and a child profile on this device. `child_allows` is the
 *   adult learner's own toggle; under-18 links are created by the parent behind the PIN.
 * - family_marks: "I learned it" (parent) and "Teach Mummy" thumbs (child), one row per event.
 */
export const m004RememberPlay: Migration = {
  version: 4,
  name: 'remember_play',
  up: `
CREATE TABLE review_state(
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  stability REAL NOT NULL,
  difficulty REAL NOT NULL,
  due_at INTEGER NOT NULL,
  last_result TEXT NOT NULL CHECK(last_result IN ('again','hard','good')),
  reps INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  state INTEGER NOT NULL DEFAULT 0,
  learning_steps INTEGER NOT NULL DEFAULT 0,
  scheduled_days INTEGER NOT NULL DEFAULT 0,
  last_review_at INTEGER NOT NULL,
  PRIMARY KEY(profile_id, word_id)
);
CREATE INDEX idx_review_due ON review_state(profile_id, due_at);

CREATE TABLE quiz_history(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  mode TEXT NOT NULL CHECK(mode IN ('sign_picture','print_sign','fingerspell_catch','odd_one_out','memory_pairs')),
  correct INTEGER NOT NULL,
  hinted INTEGER NOT NULL DEFAULT 0,
  response_ms INTEGER NOT NULL,
  ts INTEGER NOT NULL
);
CREATE INDEX idx_quiz_profile_ts ON quiz_history(profile_id, ts);

CREATE TABLE quiz_agg(
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  attempts INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  last_ts INTEGER NOT NULL,
  PRIMARY KEY(profile_id, word_id)
);

CREATE TABLE rewards(
  profile_id TEXT PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  stars INTEGER NOT NULL DEFAULT 0,
  badges_json TEXT NOT NULL DEFAULT '[]',
  garden_state_json TEXT NOT NULL DEFAULT '{}',
  streak_state TEXT NOT NULL DEFAULT 'paused' CHECK(streak_state IN ('active','paused')),
  streak_days INTEGER NOT NULL DEFAULT 0,
  last_active_day INTEGER
);

CREATE TABLE family_links(
  child_profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  parent_profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  child_allows INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL,
  PRIMARY KEY(child_profile_id, parent_profile_id),
  CHECK(child_profile_id <> parent_profile_id)
);
CREATE INDEX idx_family_parent ON family_links(parent_profile_id);

CREATE TABLE family_marks(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  child_profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('parent_learned','taught_up','taught_down')),
  ts INTEGER NOT NULL
);
CREATE INDEX idx_family_marks_child ON family_marks(child_profile_id, ts);
`,
};

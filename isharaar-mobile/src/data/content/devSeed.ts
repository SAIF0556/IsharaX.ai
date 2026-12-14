/**
 * Development seed for the `dev` flavour only (Frontend Tech Doc §5: "dev → Seed DB").
 *
 * Until the pack builder delivers starter.db (BE-2.6), this gives engineers a content DB with
 * the real schema and a handful of words. Words have no media, so the Chain Card shows its
 * "clip unavailable" frame, but letters and digits play the dev-flavour fingerspelling clips
 * (scripts/fingerspelling). Until starter.db ships, openContentDb falls back to this seed in
 * every flavour.
 */
import { CONTENT_SCHEMA_SQL, CONTENT_SCHEMA_VERSION } from '@/data/content/schema';
import type { SqlDb } from '@/data/db/types';

const CATEGORIES: ReadonlyArray<[id: string, en: string, hi: string, sort: number]> = [
  ['animals', 'Animals', 'जानवर', 1],
  ['body', 'Body', 'शरीर', 2],
  ['school', 'School', 'स्कूल', 3],
  ['science', 'Science', 'विज्ञान', 4],
];

const WORDS: ReadonlyArray<[id: string, en: string, hi: string, category: string, forms: string[]]> = [
  ['w_cat', 'cat', 'बिल्ली', 'animals', ['cat', 'cats']],
  ['w_dog', 'dog', 'कुत्ता', 'animals', ['dog', 'dogs']],
  ['w_cow', 'cow', 'गाय', 'animals', ['cow', 'cows']],
  ['w_hand', 'hand', 'हाथ', 'body', ['hand', 'hands']],
  ['w_eye', 'eye', 'आँख', 'body', ['eye', 'eyes']],
  ['w_book', 'book', 'किताब', 'school', ['book', 'books']],
  ['w_teacher', 'teacher', 'शिक्षक', 'school', ['teacher', 'teachers']],
  ['w_read', 'read', 'पढ़ना', 'school', ['read', 'reads', 'reading']],
  ['w_plant', 'plant', 'पौधा', 'science', ['plant', 'plants', 'planted', 'planting']],
  ['w_water', 'water', 'पानी', 'science', ['water', 'waters', 'watered']],
  ['w_leaf', 'leaf', 'पत्ती', 'science', ['leaf', 'leaves']],
  ['w_study', 'study', 'पढ़ाई', 'school', ['study', 'studies', 'studied', 'studying']],
];

/** Matches the clips built by scripts/fingerspelling (dev-only, derived from ISLRTC posters). */
const FS_CLIP_MS = 2800;
/** Length of the dev placeholder sign clips in android/app/src/dev/assets/starter/wp. */
const PLACEHOLDER_CLIP_MS = 1500;
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
const DIGITS = '0123456789'.split('');

export async function seedDevContent(db: SqlDb): Promise<void> {
  await db.transaction(async tx => {
    await tx.execute(CONTENT_SCHEMA_SQL);
    await tx.execute('INSERT INTO meta(key, value) VALUES (?, ?), (?, ?), (?, ?)', [
      'content_schema',
      String(CONTENT_SCHEMA_VERSION),
      'pack_id',
      'starter-dev',
      'version',
      '1',
    ]);
    for (const [id, en, hi, sort] of CATEGORIES) {
      await tx.execute('INSERT INTO categories(id, label_en, label_hi, sort) VALUES (?, ?, ?, ?)', [id, en, hi, sort]);
    }
    for (const [id, en, hi, category, forms] of WORDS) {
      // PLACEHOLDER media (gitignored, dev flavour only, not real signs) so Phase 2 games can run.
      await tx.execute(
        `INSERT INTO words(id, lemma_en, lemma_hi, category_id, pack_id, sign_video, sign_duration_ms, picture, version)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [id, en, hi, category, 'starter-dev', `wp/${id}.mp4`, PLACEHOLDER_CLIP_MS, `wp/${id}.webp`],
      );
      for (const form of forms) {
        await tx.execute('INSERT INTO lemma_map(surface_form, lang, word_id) VALUES (?, ?, ?)', [form, 'en', id]);
      }
      await tx.execute('INSERT INTO lemma_map(surface_form, lang, word_id) VALUES (?, ?, ?)', [hi, 'hi', id]);
    }
    for (const symbol of LETTERS) {
      await tx.execute('INSERT INTO fs_clips(symbol, kind, video, webp, duration_ms) VALUES (?, ?, ?, ?, ?)', [
        symbol,
        'letter',
        `fs/${symbol}.mp4`,
        `fs/${symbol}.webp`,
        FS_CLIP_MS,
      ]);
    }
    for (const symbol of DIGITS) {
      await tx.execute('INSERT INTO fs_clips(symbol, kind, video, webp, duration_ms) VALUES (?, ?, ?, ?, ?)', [
        symbol,
        'digit',
        `fs/${symbol}.mp4`,
        `fs/${symbol}.webp`,
        FS_CLIP_MS,
      ]);
    }
  });
}

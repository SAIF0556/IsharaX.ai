import type { Db } from '../db/pool.ts';
import { withTransaction } from '../db/pool.ts';
import { generateEnglishLemmaMap, type LemmaReport } from './english.ts';
import { generateHindiLemmaMap } from './hindi.ts';

export interface LemmaSyncResult extends LemmaReport {
  words: number;
  upserted: number;
  pruned: number;
}

/**
 * Regenerate English lemma_map rows for every non-retired lexical word. Manual rows are never
 * touched; spot-check rejections survive regeneration (they are matched, not re-inserted).
 */
export async function syncEnglishLemmaMap(db: Db): Promise<LemmaSyncResult> {
  const { rows: words } = await db.query<{ id: string; lemma_en: string | null; pos: string[] }>(
    `select id, lemma_en, pos from public.words
     where kind = 'lexical' and status <> 'retired'
     order by id`,
  );
  return writeLemmaMap(
    db,
    'en',
    words,
    generateEnglishLemmaMap(words),
    words.filter((w) => w.lemma_en !== null).length,
  );
}

/** Same as the English sync, for lang = 'hi': one row per word's Hindi lemma. */
export async function syncHindiLemmaMap(db: Db): Promise<LemmaSyncResult> {
  const { rows: words } = await db.query<{ id: string; lemma_hi: string | null }>(
    `select id, lemma_hi from public.words
     where kind = 'lexical' and status <> 'retired'
     order by id`,
  );
  return writeLemmaMap(
    db,
    'hi',
    words,
    generateHindiLemmaMap(words),
    words.filter((w) => w.lemma_hi !== null).length,
  );
}

async function writeLemmaMap(
  db: Db,
  lang: 'en' | 'hi',
  words: readonly { id: string }[],
  report: LemmaReport,
  activeWords: number,
): Promise<LemmaSyncResult> {
  return withTransaction(db, async (client) => {
    let upserted = 0;
    for (const row of report.rows) {
      const res = await client.query(
        `insert into public.lemma_map (lang, surface_form, word_id, origin, rank)
         values ($5, $1, $2, $3, $4)
         on conflict (lang, surface_form, word_id) do update
           set origin = excluded.origin, rank = excluded.rank
           where lemma_map.origin <> 'manual'
             and (lemma_map.origin, lemma_map.rank) is distinct from (excluded.origin, excluded.rank)`,
        [row.surface_form, row.word_id, row.origin, row.rank, lang],
      );
      upserted += res.rowCount ?? 0;
    }
    const pruned = await client.query(
      `delete from public.lemma_map lm
       where lm.lang = $4 and lm.origin <> 'manual' and not lm.rejected
         and lm.word_id = any($1::text[])
         and not exists (
           select 1 from unnest($2::text[], $3::text[]) as g(surface_form, word_id)
           where g.surface_form = lm.surface_form and g.word_id = lm.word_id
         )`,
      [
        words.map((w) => w.id),
        report.rows.map((r) => r.surface_form),
        report.rows.map((r) => r.word_id),
        lang,
      ],
    );
    return { ...report, words: activeWords, upserted, pruned: pruned.rowCount ?? 0 };
  });
}

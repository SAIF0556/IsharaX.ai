import type { Db } from '../db/pool.ts';
import { withTransaction } from '../db/pool.ts';
import { generateEnglishLemmaMap, type LemmaReport } from './english.ts';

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
     where kind = 'lexical' and status <> 'retired' and lemma_en is not null
     order by id`,
  );
  const report = generateEnglishLemmaMap(words);

  return withTransaction(db, async (client) => {
    let upserted = 0;
    for (const row of report.rows) {
      const res = await client.query(
        `insert into public.lemma_map (lang, surface_form, word_id, origin, rank)
         values ('en', $1, $2, $3, $4)
         on conflict (lang, surface_form, word_id) do update
           set origin = excluded.origin, rank = excluded.rank
           where lemma_map.origin <> 'manual'
             and (lemma_map.origin, lemma_map.rank) is distinct from (excluded.origin, excluded.rank)`,
        [row.surface_form, row.word_id, row.origin, row.rank],
      );
      upserted += res.rowCount ?? 0;
    }
    const pruned = await client.query(
      `delete from public.lemma_map lm
       where lm.lang = 'en' and lm.origin <> 'manual' and not lm.rejected
         and lm.word_id = any($1::text[])
         and not exists (
           select 1 from unnest($2::text[], $3::text[]) as g(surface_form, word_id)
           where g.surface_form = lm.surface_form and g.word_id = lm.word_id
         )`,
      [words.map((w) => w.id), report.rows.map((r) => r.surface_form), report.rows.map((r) => r.word_id)],
    );
    return { ...report, words: words.length, upserted, pruned: pruned.rowCount ?? 0 };
  });
}

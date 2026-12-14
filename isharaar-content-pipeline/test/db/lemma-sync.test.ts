import { describe, expect, it } from 'vitest';
import { syncEnglishLemmaMap, syncHindiLemmaMap } from '../../src/lemma/sync.ts';
import { useTestDb } from './helpers.ts';

const t = useTestDb();

describe('lemma sync pruning', () => {
  it('prunes generated rows when lemma_en or lemma_hi is cleared while keeping manual rows', async () => {
    const inserted = await t.db.query<{ id: string }>(
      `insert into public.words (lemma_en, lemma_hi, category, pos)
       values ('jump', 'कूदना', 'verbs', array['verb'])
       returning id`,
    );
    const wordId = inserted.rows[0]!.id;

    await syncEnglishLemmaMap(t.db);
    await syncHindiLemmaMap(t.db);
    await t.db.query(
      `insert into public.lemma_map (lang, surface_form, word_id, origin, rank)
       values ('en', 'leap', $1, 'manual', 0), ('hi', 'छलांग', $1, 'manual', 0)`,
      [wordId],
    );

    await t.db.query('update public.words set lemma_en = null, lemma_hi = null where id = $1', [wordId]);
    await syncEnglishLemmaMap(t.db);
    await syncHindiLemmaMap(t.db);

    const remaining = await t.db.query<{ lang: string; surface_form: string; origin: string }>(
      `select lang, surface_form, origin from public.lemma_map where word_id = $1 order by lang, surface_form`,
      [wordId],
    );
    expect(remaining.rows).toEqual([
      { lang: 'en', surface_form: 'leap', origin: 'manual' },
      { lang: 'hi', surface_form: 'छलांग', origin: 'manual' },
    ]);
  });
});

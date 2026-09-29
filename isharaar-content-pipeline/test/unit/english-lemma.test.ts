import { describe, expect, it } from 'vitest';
import { generateEnglishLemmaMap, inflectEnglish } from '../../src/lemma/english.ts';

const surfaces = (lemma: string, pos: string[]) =>
  inflectEnglish(lemma, pos)
    .inflections.map((i) => i.surface)
    .sort();

describe('inflectEnglish', () => {
  it('pluralises regular nouns', () => {
    expect(surfaces('plant', ['noun'])).toEqual(['plant', 'plants']);
    expect(surfaces('box', ['noun'])).toEqual(['box', 'boxes']);
    expect(surfaces('city', ['noun'])).toEqual(['cities', 'city']);
    expect(surfaces('boy', ['noun'])).toEqual(['boy', 'boys']);
    expect(surfaces('branch', ['noun'])).toEqual(['branch', 'branches']);
  });

  it('uses irregular plurals', () => {
    expect(surfaces('leaf', ['noun'])).toEqual(['leaf', 'leaves']);
    expect(surfaces('child', ['noun'])).toEqual(['child', 'children']);
    expect(surfaces('sheep', ['noun'])).toEqual(['sheep']);
    expect(surfaces('potato', ['noun'])).toEqual(['potato', 'potatoes']);
  });

  it('conjugates regular verbs with spelling rules', () => {
    expect(surfaces('jump', ['verb'])).toEqual(['jump', 'jumped', 'jumping', 'jumps']);
    expect(surfaces('make', ['verb'])).toContain('makes');
    expect(surfaces('bake', ['verb'])).toEqual(['bake', 'baked', 'bakes', 'baking']);
    expect(surfaces('stop', ['verb'])).toEqual(['stop', 'stopped', 'stopping', 'stops']);
    expect(surfaces('carry', ['verb'])).toEqual(['carried', 'carries', 'carry', 'carrying']);
    expect(surfaces('admit', ['verb'])).toContain('admitted');
    expect(surfaces('see', ['verb'])).toContain('seeing');
  });

  it('uses British -ll- doubling and keeps the US form', () => {
    const forms = surfaces('travel', ['verb']);
    expect(forms).toEqual(expect.arrayContaining(['travelled', 'traveled', 'travelling', 'traveling']));
  });

  it('uses irregular verb tables without inventing regular pasts', () => {
    const forms = surfaces('write', ['verb']);
    expect(forms).toEqual(['write', 'writes', 'writing', 'written', 'wrote']);
    expect(surfaces('go', ['verb'])).toEqual(['go', 'goes', 'going', 'gone', 'went']);
    expect(surfaces('have', ['verb'])).toEqual(['had', 'has', 'have', 'having']);
    expect(surfaces('begin', ['verb'])).not.toContain('begining');
    expect(surfaces('quit', ['verb'])).not.toContain('quiting');
  });

  it('compares short adjectives only', () => {
    expect(surfaces('big', ['adj'])).toEqual(['big', 'bigger', 'biggest']);
    expect(surfaces('happy', ['adj'])).toEqual(['happier', 'happiest', 'happy']);
    expect(surfaces('large', ['adj'])).toEqual(['large', 'larger', 'largest']);
    expect(surfaces('good', ['adj'])).toEqual(['best', 'better', 'good']);
    expect(surfaces('beautiful', ['adj'])).toEqual(['beautiful']);
  });

  it('ranks the lemma itself first', () => {
    const [first] = inflectEnglish('plant', ['noun']).inflections;
    expect(first).toEqual({ surface: 'plant', origin: 'lemma', rank: 0 });
  });

  it('reports rather than guesses for multi-word lemmas and missing POS', () => {
    expect(inflectEnglish('solar system', ['noun'])).toMatchObject({
      inflections: [],
      note: expect.stringMatching(/multi-word/),
    });
    expect(inflectEnglish('plant', []).note).toMatch(/no part of speech/);
  });
});

describe('generateEnglishLemmaMap', () => {
  it('reports surface forms shared by several words', () => {
    const report = generateEnglishLemmaMap([
      { id: 'w2', lemma_en: 'see', pos: ['verb'] },
      { id: 'w1', lemma_en: 'saw', pos: ['noun'] },
    ]);
    expect(report.collisions).toEqual([{ surface_form: 'saw', word_ids: ['w1', 'w2'] }]);
    const saw = report.rows.filter((r) => r.surface_form === 'saw');
    expect(saw).toEqual([
      { surface_form: 'saw', word_id: 'w1', origin: 'lemma', rank: 0 },
      { surface_form: 'saw', word_id: 'w2', origin: 'irregular', rank: 1 },
    ]);
  });
});

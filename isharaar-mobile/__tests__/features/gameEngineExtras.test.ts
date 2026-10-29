import type { Word } from '@/data/repositories/wordsRepo';
import {
  buildBuildWord,
  buildQuestion,
  canAsk,
  interleaveByCategory,
  optionCountFor,
} from '@/features/play/gameEngine';
import { seededRng } from '@/features/play/rng';

function word(id: string, categoryId: string | null): Word {
  return {
    id, lemmaEn: id.replace('w_', ''), lemmaHi: null, categoryId, signVideo: `m/${id}.mp4`, signWebp: null,
    signDurationMs: 2000, picture: `m/${id}.webp`, regionTag: 'standard',
  };
}
const POOL = ['cat', 'dog', 'cow', 'hen', 'fish', 'goat'].map(n => word(`w_${n}`, 'animals'));

describe('answer choices by difficulty', () => {
  it('gives new or shaky words one fewer choice, never below two', () => {
    expect(optionCountFor('sign_picture', false)).toBe(4);
    expect(optionCountFor('sign_picture', true)).toBe(3);
    expect(optionCountFor('print_sign', true)).toBe(2);
  });

  it('builds a question with the requested number of options and the target among them', () => {
    const q = buildQuestion('sign_picture', POOL[0] as Word, POOL, seededRng(1), 3);
    expect(q?.mode).toBe('sign_picture');
    if (q && q.mode !== 'build_word') {
      expect(q.options).toHaveLength(3);
      expect(q.options.map(o => o.id)).toContain('w_cat');
    }
    const odd = buildQuestion('odd_one_out', POOL[0] as Word, [...POOL, word('w_red', 'colours'), word('w_blue', 'colours'), word('w_pink', 'colours'), word('w_green', 'colours')], seededRng(2), 3);
    if (odd && odd.mode !== 'build_word') {
      expect(odd.options).toHaveLength(3);
    }
  });
});

describe('Build the word', () => {
  it('asks for short spellable words only', () => {
    expect(canAsk('build_word', word('w_cat', null), [])).toBe(true);
    expect(canAsk('build_word', word('w_it', null), [])).toBe(false);
    expect(canAsk('build_word', word('w_photosynthesis', null), [])).toBe(false);
    expect(canAsk('build_word', { ...word('w_x', null), lemmaEn: 'ice cream' }, [])).toBe(false);
  });

  it('gives the letters in order plus a shuffled set of the same letters that is not already the answer', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const q = buildBuildWord(word('w_goat', null), seededRng(seed));
      expect(q?.answer).toEqual(['g', 'o', 'a', 't']);
      expect([...(q?.tiles ?? [])].sort()).toEqual([...'goat'].sort());
      expect(q?.tiles.join('')).not.toBe('goat');
    }
    expect(buildBuildWord(word('w_aaa', null), seededRng(1))?.tiles).toEqual(['a', 'a', 'a']);
  });
});

describe('interleaving', () => {
  it('mixes categories so neighbours differ where possible and keeps each category in order', () => {
    const words = [word('a1', 'A'), word('a2', 'A'), word('a3', 'A'), word('b1', 'B'), word('b2', 'B'), word('c1', 'C')];
    expect(interleaveByCategory(words).map(w => w.id)).toEqual(['a1', 'b1', 'c1', 'a2', 'b2', 'a3']);
  });

  it('keeps everything when there is only one category or none', () => {
    expect(interleaveByCategory([word('x', null), word('y', null)]).map(w => w.id)).toEqual(['x', 'y']);
    expect(interleaveByCategory([])).toEqual([]);
  });
});

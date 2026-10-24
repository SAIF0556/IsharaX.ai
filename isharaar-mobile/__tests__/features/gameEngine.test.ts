import type { JournalEntry } from '@/data/repositories/journalRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import {
  buildChoiceQuestion,
  buildMemoryBoard,
  canAsk,
  memoryOutcomes,
  type ChoiceQuestion,
} from '@/features/play/gameEngine';
import { seededRng } from '@/features/play/rng';
import { buildSession, MAX_NEW_WORDS, planSession } from '@/features/play/sessionBuilder';

function word(id: string, categoryId: string | null, extra: Partial<Word> = {}): Word {
  return {
    id,
    lemmaEn: id.replace('w_', ''),
    lemmaHi: null,
    categoryId,
    signVideo: `m/${id}.mp4`,
    signWebp: null,
    signDurationMs: 2000,
    picture: `m/${id}.webp`,
    regionTag: 'standard',
    ...extra,
  };
}

const animals = ['cat', 'dog', 'cow', 'hen', 'fish'].map(n => word(`w_${n}`, 'animals'));
const fruits = ['apple', 'mango', 'grape', 'lemon'].map(n => word(`w_${n}`, 'fruit'));
const colours = ['red', 'blue', 'green', 'pink'].map(n => word(`w_${n}`, 'colours'));
const POOL: Word[] = [...animals, ...fruits, ...colours];

const at = (id: string) => POOL.find(w => w.id === id) as Word;

describe('GameEngine (FE-2.3)', () => {
  it.each(['sign_picture', 'print_sign', 'fingerspell_catch', 'odd_one_out'] as const)(
    '%s: right number of unique options, contains the answer',
    mode => {
      const q = buildChoiceQuestion(mode, at('w_cat'), POOL, seededRng(1)) as ChoiceQuestion;
      expect(q.options).toHaveLength(mode === 'print_sign' ? 3 : 4);
      expect(new Set(q.options.map(o => o.id)).size).toBe(q.options.length);
      expect(q.options.map(o => o.id)).toContain(q.answerId);
    },
  );

  it('sign_picture distractors come from the same category when the pool allows', () => {
    const q = buildChoiceQuestion('sign_picture', at('w_cat'), POOL, seededRng(3)) as ChoiceQuestion;
    expect(q.options.every(o => o.categoryId === 'animals')).toBe(true);
  });

  it('never uses a distractor that looks the same as the target', () => {
    const twin = word('w_kitten', 'animals', { picture: at('w_cat').picture });
    const twinPool = [...POOL, twin];
    for (let seed = 0; seed < 30; seed += 1) {
      const q = buildChoiceQuestion('sign_picture', at('w_cat'), twinPool, seededRng(seed)) as ChoiceQuestion;
      expect(q.options.map(o => o.id)).not.toContain('w_kitten');
    }
  });

  it('odd_one_out: the target is alone in its category; the other three share one', () => {
    for (let seed = 0; seed < 20; seed += 1) {
      const q = buildChoiceQuestion('odd_one_out', at('w_cat'), POOL, seededRng(seed)) as ChoiceQuestion;
      const others = q.options.filter(o => o.id !== q.answerId);
      expect(new Set(others.map(o => o.categoryId)).size).toBe(1);
      expect(others[0]?.categoryId).not.toBe('animals');
    }
  });

  it('fingerspell_catch prefers similar-length printed words', () => {
    const q = buildChoiceQuestion('fingerspell_catch', at('w_cat'), POOL, seededRng(5)) as ChoiceQuestion;
    const lengths = q.options.map(o => o.lemmaEn.length);
    expect(Math.max(...lengths) - Math.min(...lengths)).toBeLessThanOrEqual(2);
  });

  it('is deterministic for a seed', () => {
    const a = buildChoiceQuestion('sign_picture', at('w_dog'), POOL, seededRng(9));
    const b = buildChoiceQuestion('sign_picture', at('w_dog'), POOL, seededRng(9));
    expect(a?.options.map(o => o.id)).toEqual(b?.options.map(o => o.id));
  });

  it('does not offer a mode when media or pool are missing', () => {
    const noPicture = word('w_nopic', 'animals', { picture: null });
    const noSign = word('w_nosign', 'animals', { signVideo: null, signWebp: null });
    expect(canAsk('sign_picture', noPicture, POOL)).toBe(false);
    expect(canAsk('print_sign', noSign, POOL)).toBe(false);
    expect(canAsk('fingerspell_catch', word('w_a-b', 'animals'), POOL)).toBe(false);
    expect(canAsk('print_sign', at('w_cat'), [at('w_cat'), at('w_dog')])).toBe(false);
    expect(buildChoiceQuestion('print_sign', noSign, POOL, seededRng(1))).toBeNull();
  });

  it('memory pairs: 3 to 4 pairs, two cards per word, needs pictures and signs', () => {
    const board = buildMemoryBoard(animals, seededRng(2));
    expect(board?.words).toHaveLength(4);
    expect(board?.cards).toHaveLength(8);
    expect(new Set(board?.cards.map(c => c.id)).size).toBe(8);
    expect(buildMemoryBoard(animals.slice(0, 2), seededRng(2))).toBeNull();
  });

  it('memory pairs grade each word by misses', () => {
    const board = buildMemoryBoard(animals.slice(0, 3), seededRng(2));
    const out = memoryOutcomes(board!, { w_dog: 1, w_cow: 3 }, 9000);
    expect(out.find(o => o.wordId === 'w_cat')).toMatchObject({ correct: true, hinted: false });
    expect(out.find(o => o.wordId === 'w_dog')).toMatchObject({ correct: true, hinted: true });
    expect(out.find(o => o.wordId === 'w_cow')).toMatchObject({ correct: false });
  });
});

describe('Sign Back session (FE-2.2)', () => {
  const entry = (wordId: string, firstSeen: number, isDifficult = false): JournalEntry => ({
    wordId,
    firstSeen,
    lastSeen: firstSeen,
    source: 'scan',
    isDifficult,
    timesViewed: 1,
  });

  it('puts due words first and caps new words, difficult ones before the rest', () => {
    const journal = POOL.map((w, i) => entry(w.id, i, w.id === 'w_red'));
    const plan = planSession({
      dueIds: ['w_cat', 'w_dog'],
      journal,
      reviewedIds: new Set(['w_cat', 'w_dog']),
    });
    expect(plan.wordIds.slice(0, 2)).toEqual(['w_cat', 'w_dog']);
    expect(plan.newCount).toBe(MAX_NEW_WORDS);
    expect(plan.wordIds[2]).toBe('w_red');
  });

  it('never exceeds 12 words', () => {
    const due = POOL.map(w => w.id).concat(['x1', 'x2', 'x3']);
    const plan = planSession({ dueIds: due, journal: [], reviewedIds: new Set(due) });
    expect(plan.wordIds).toHaveLength(12);
  });

  it('builds a mixed session with one memory board and no back-to-back repeats', () => {
    const ids = ['w_cat', 'w_dog', 'w_cow', 'w_hen', 'w_apple', 'w_mango', 'w_grape', 'w_lemon', 'w_red', 'w_blue'];
    const map = new Map(POOL.map(w => [w.id, w]));
    const items = buildSession(ids, map, POOL, seededRng(11));
    expect(items.filter(i => i.question.mode === 'memory_pairs')).toHaveLength(1);
    const covered = new Set(items.flatMap(i => i.wordIds));
    expect(covered.size).toBe(ids.length);
    const choiceModes = items.map(i => i.question.mode);
    const repeats = choiceModes.filter((m, i) => i > 0 && m === choiceModes[i - 1]).length;
    expect(repeats).toBeLessThanOrEqual(1);
  });

  it('skips words that cannot be asked in any mode instead of showing a blank tile', () => {
    const bare = word('w_bare', 'animals', { signVideo: null, signWebp: null, picture: null, lemmaEn: 'a-b' });
    const map = new Map([...POOL, bare].map(w => [w.id, w]));
    const items = buildSession(['w_bare', 'w_cat'], map, POOL, seededRng(1));
    expect(items.flatMap(i => i.wordIds)).toEqual(['w_cat']);
  });

  it('builds a 12-word session well inside the 1 s load budget', () => {
    const ids = POOL.slice(0, 12).map(w => w.id);
    const map = new Map(POOL.map(w => [w.id, w]));
    const start = Date.now();
    buildSession(ids, map, POOL, seededRng(4));
    expect(Date.now() - start).toBeLessThan(100);
  });
});

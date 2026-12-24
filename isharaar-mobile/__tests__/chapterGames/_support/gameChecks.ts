import { unplayableReason } from '@/chapterGames/engine';
import { signMatchId } from '@/chapterGames/signMatch';
import { AUTHORED_KINDS, BLANK, type ChapterGame, type ChapterGames } from '@/chapterGames/types';
import { frameAt } from '@/lineart/frame';
import { chapterCount, chapterIdPrefix, CURRICULUM_CLASSES, topicIdOf } from '@/lineart/lessons/subjects';
import type { Bi, Lang, Scene } from '@/lineart/scene';

const LANGS: Lang[] = ['en', 'hi'];
const DEVANAGARI = /[ऀ-ॿ]/;
const JUNK = /undefined|NaN|\[object|Infinity|\bnull\b/;

/** Class 6 text limits and per-chapter minimums (unchanged since Class 6 was written). */
export const GAME_LIMITS = {
  minGames: 5,
  minKinds: 4,
  minRounds: 5,
  title: 60,
  intro: 160,
  question: 160,
  option: 50,
  why: 200,
  prompt: 120,
  item: 60,
  bin: 30,
} as const;

/**
 * Everything `describeChapterGames` checks a chapter's games against: minimums, the longest text allowed (characters,
 * in each language), the most options or cards a round may have, and the smallest text in a quiz picture.
 */
export type GameLimits = { readonly [K in keyof typeof GAME_LIMITS]: number } & {
  /** Options of a quiz or fill-in-the-blank round (2 at least). */
  readonly maxOptions: number;
  /** Pairs of a match round (3 at least). */
  readonly maxPairs: number;
  /** Cards of an order round (3 at least). */
  readonly maxOrderItems: number;
  /** Bins of a sort round (2 at least). */
  readonly maxBins: number;
  /** Items of a sort round (3 at least). */
  readonly maxSortItems: number;
  /** Smallest text size in a quiz picture. */
  readonly pictureText: number;
};

const CLASS6_GAME_LIMITS: GameLimits = { ...GAME_LIMITS, maxOptions: 4, maxPairs: 5, maxOrderItems: 6, maxBins: 3, maxSortItems: 10, pictureText: 11 };

/** Classes 1 and 2: very short text and few cards (a child of 6 or 7, often just learning to read). Pictures help. */
export const EARLY_GAME_LIMITS: GameLimits = {
  minGames: 5,
  minKinds: 4,
  minRounds: 5,
  title: 40,
  intro: 80,
  question: 80,
  option: 30,
  why: 120,
  prompt: 60,
  item: 30,
  bin: 20,
  maxOptions: 3,
  maxPairs: 4,
  maxOrderItems: 4,
  maxBins: 2,
  maxSortItems: 6,
  pictureText: 12,
};

/** Classes 3 to 5: short text, a few more cards than Classes 1 and 2. */
export const PRIMARY_GAME_LIMITS: GameLimits = {
  minGames: 5,
  minKinds: 4,
  minRounds: 5,
  title: 50,
  intro: 120,
  question: 120,
  option: 40,
  why: 160,
  prompt: 90,
  item: 45,
  bin: 25,
  maxOptions: 4,
  maxPairs: 5,
  maxOrderItems: 5,
  maxBins: 3,
  maxSortItems: 8,
  pictureText: 12,
};

/** The limits a class's games are checked against. */
export const gameLimitsFor = (klass: number): GameLimits => (klass <= 2 ? EARLY_GAME_LIMITS : klass <= 5 ? PRIMARY_GAME_LIMITS : CLASS6_GAME_LIMITS);

/** Text in both languages, not empty, within `max`, with no leaked code values. */
function expectBi(b: Bi | undefined, max: number, where: string, devanagari: boolean): void {
  expect(b).toBeDefined();
  LANGS.forEach(lang => {
    const text = b?.[lang] ?? '';
    if (text.trim() === '' || text.length > max || JUNK.test(text)) {
      throw new Error(`${where} (${lang}) is empty, longer than ${max} or broken: "${text}"`);
    }
  });
  // Words to translate need Hindi; numbers, symbols and names that read the same may stay as they are.
  if (devanagari && /[A-Za-z]{2,}/.test(b?.en ?? '') && b?.en !== b?.hi && !DEVANAGARI.test(b?.hi ?? '')) {
    throw new Error(`${where}: the Hindi text has no Hindi in it: "${b?.hi}"`);
  }
}

function expectDistinct(list: Bi[], where: string): void {
  LANGS.forEach(lang => {
    const texts = list.map(b => b[lang].trim().toLowerCase());
    if (new Set(texts).size !== texts.length) {
      throw new Error(`${where}: two entries read the same in ${lang}: ${texts.join(' | ')}`);
    }
  });
}

function expectScene(scene: Scene, where: string, minText: number): void {
  expect(scene.items.length).toBeGreaterThan(0);
  expect(scene.items.length).toBeLessThanOrEqual(420);
  expect(scene.duration).toBeLessThanOrEqual(14);
  [0, scene.duration / 3, (2 * scene.duration) / 3, scene.duration + 1].forEach(t =>
    LANGS.forEach(lang =>
      frameAt(scene, t, lang).items.forEach(i => {
        i.pts.forEach(([x, y]) => {
          if (!(Number.isFinite(x) && Number.isFinite(y) && x >= -2 && x <= scene.w + 2 && y >= -2 && y <= scene.h + 2)) {
            throw new Error(`${where}: a point (${x}, ${y}) is outside the picture`);
          }
        });
        if (i.kind === 'text') {
          expect(i.text.trim()).not.toBe('');
          if (i.size < minText) {
            throw new Error(`${where}: text "${i.text}" is size ${i.size}; the smallest allowed is ${minText}`);
          }
        }
      }),
    ),
  );
}

/**
 * The checks every chapter's games must pass (call inside a Jest file, like `describeChapter`), for any class:
 * both languages present and clean, ids unique and prefixed (`chapterIdPrefix`: `science-ch4-` in Class 6,
 * `c3-maths-ch4-` in Class 3), answers in range, options distinct, match pairs unique, every sort bin used, at
 * least 5 games of at least 4 kinds with at least 5 rounds each, quiz pictures inside the frame and within the
 * size and time limits, and the class's text and card limits (`gameLimitsFor`).
 *
 * A Class 1 to 5 chapter with no games yet (its stub) is only checked for its wiring.
 *
 * English (Poorvi, Mridang, Santoor) games may keep English sentences in the Hindi text (the learner reads
 * English there); their titles and reasons must still be in Hindi.
 */
export function describeChapterGames(chapter: ChapterGames, opts: { minGames?: number } = {}): void {
  const { klass } = chapter;
  const limits = gameLimitsFor(klass);
  const prefix = chapterIdPrefix(klass, chapter.subject, chapter.chapter);
  const translate = chapter.subject !== 'english';
  const minGames = opts.minGames ?? limits.minGames;
  const stub = klass !== 6 && chapter.games.length === 0;

  describe(`${klass === 6 ? '' : `class ${klass} `}${chapter.subject} chapter ${chapter.chapter} games`, () => {
    it('is wired to its class, subject, chapter and Signs Library topic', () => {
      expect(CURRICULUM_CLASSES).toContain(klass);
      expect(chapter.topicId).toBe(topicIdOf(klass, chapter.subject, chapter.chapter));
      expect(chapter.chapter).toBeGreaterThanOrEqual(1);
      expect(chapter.chapter).toBeLessThanOrEqual(chapterCount(klass, chapter.subject));
    });

    if (stub) {
      it('is still a stub: no games yet', () => expect(chapter.games).toEqual([]));
      return;
    }

    it(`has at least ${minGames} games of at least ${limits.minKinds} kinds, with unique prefixed ids`, () => {
      expect(chapter.games.length).toBeGreaterThanOrEqual(minGames);
      const kinds = new Set(chapter.games.map(g => g.kind));
      expect(kinds.size).toBeGreaterThanOrEqual(Math.min(limits.minKinds, minGames));
      const ids = chapter.games.map(g => g.id);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach(id => {
        expect(id.startsWith(prefix)).toBe(true);
        expect(id).toMatch(/^[a-z0-9-]+$/);
        expect(id).not.toBe(signMatchId(chapter.subject, chapter.chapter, klass));
      });
    });

    chapter.games.forEach((game: ChapterGame) => {
      describe(game.id, () => {
        it('is a known kind with enough rounds, a title and an intro in both languages', () => {
          expect(AUTHORED_KINDS).toContain(game.kind);
          expect(game.rounds.length).toBeGreaterThanOrEqual(limits.minRounds);
          expectBi(game.title, limits.title, `${game.id} title`, true);
          if (game.intro) {
            expectBi(game.intro, limits.intro, `${game.id} intro`, true);
          }
          expect(unplayableReason(game)).toBeNull();
        });

        it('has fair, well-formed rounds in both languages', () => {
          game.rounds.forEach((round, r) => {
            const at = `${game.id} round ${r + 1}`;
            switch (game.kind) {
              case 'quiz': {
                const q = game.rounds[r]!;
                expectBi(q.question, limits.question, `${at} question`, translate);
                expect(q.options.length).toBeGreaterThanOrEqual(2);
                expect(q.options.length).toBeLessThanOrEqual(limits.maxOptions);
                q.options.forEach((o, i) => expectBi(o, limits.option, `${at} option ${i}`, false));
                expectDistinct(q.options, `${at} options`);
                expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length).toBe(true);
                expectBi(q.why, limits.why, `${at} why`, true);
                if (q.scene) {
                  expectScene(q.scene, `${at} picture`, limits.pictureText);
                }
                break;
              }
              case 'fill_blank': {
                const q = game.rounds[r]!;
                expectBi(q.sentence, limits.question, `${at} sentence`, translate);
                LANGS.forEach(lang => expect(q.sentence[lang].split(BLANK).length - 1).toBe(1));
                expect(q.options.length).toBeGreaterThanOrEqual(2);
                expect(q.options.length).toBeLessThanOrEqual(limits.maxOptions);
                q.options.forEach((o, i) => expectBi(o, limits.option, `${at} option ${i}`, false));
                expectDistinct(q.options, `${at} options`);
                expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length).toBe(true);
                expectBi(q.why, limits.why, `${at} why`, true);
                break;
              }
              case 'true_false': {
                const q = game.rounds[r]!;
                expectBi(q.statement, limits.question, `${at} statement`, translate);
                expect(typeof q.isTrue).toBe('boolean');
                expectBi(q.why, limits.why, `${at} why`, true);
                break;
              }
              case 'match': {
                const q = game.rounds[r]!;
                if (q.prompt) {
                  expectBi(q.prompt, limits.prompt, `${at} prompt`, translate);
                }
                expect(q.pairs.length).toBeGreaterThanOrEqual(3);
                expect(q.pairs.length).toBeLessThanOrEqual(limits.maxPairs);
                q.pairs.forEach((p, i) => {
                  expectBi(p.left, limits.option, `${at} left ${i}`, false);
                  expectBi(p.right, limits.option, `${at} right ${i}`, false);
                });
                expectDistinct(q.pairs.map(p => p.left), `${at} left cards`);
                expectDistinct(q.pairs.map(p => p.right), `${at} right cards`);
                if (q.why) {
                  expectBi(q.why, limits.why, `${at} why`, true);
                }
                break;
              }
              case 'order': {
                const q = game.rounds[r]!;
                expectBi(q.prompt, limits.prompt, `${at} prompt`, translate);
                expect(q.items.length).toBeGreaterThanOrEqual(3);
                expect(q.items.length).toBeLessThanOrEqual(limits.maxOrderItems);
                q.items.forEach((it, i) => expectBi(it, limits.item, `${at} item ${i}`, false));
                expectDistinct(q.items, `${at} items`);
                if (q.why) {
                  expectBi(q.why, limits.why, `${at} why`, true);
                }
                break;
              }
              case 'sort': {
                const q = game.rounds[r]!;
                expectBi(q.prompt, limits.prompt, `${at} prompt`, translate);
                expect(q.bins.length).toBeGreaterThanOrEqual(2);
                expect(q.bins.length).toBeLessThanOrEqual(limits.maxBins);
                q.bins.forEach((b, i) => expectBi(b, limits.bin, `${at} bin ${i}`, false));
                expectDistinct(q.bins, `${at} bins`);
                expect(q.items.length).toBeGreaterThanOrEqual(3);
                expect(q.items.length).toBeLessThanOrEqual(limits.maxSortItems);
                q.items.forEach((it, i) => {
                  expectBi(it.text, limits.option, `${at} item ${i}`, false);
                  expect(Number.isInteger(it.bin) && it.bin >= 0 && it.bin < q.bins.length).toBe(true);
                });
                expectDistinct(q.items.map(i => i.text), `${at} items`);
                q.bins.forEach((_, b) => expect(q.items.some(i => i.bin === b)).toBe(true));
                if (q.why) {
                  expectBi(q.why, limits.why, `${at} why`, true);
                }
                break;
              }
            }
          });
          if (game.kind === 'true_false') {
            // Both answers turn up, so always tapping "True" does not win.
            expect(game.rounds.some(q => q.isTrue)).toBe(true);
            expect(game.rounds.some(q => !q.isTrue)).toBe(true);
          }
          if ((game.kind === 'quiz' || game.kind === 'fill_blank') && game.rounds.length >= 4) {
            // Display order is shuffled, but the questions should not all have the same answer either.
            const answers = new Set(game.rounds.map(q => q.options[q.answer]?.en));
            expect(answers.size).toBeGreaterThan(1);
          }
        });
      });
    });
  });
}

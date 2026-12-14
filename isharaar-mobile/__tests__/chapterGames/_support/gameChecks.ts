import { unplayableReason } from '@/chapterGames/engine';
import { signMatchId } from '@/chapterGames/signMatch';
import { AUTHORED_KINDS, BLANK, type ChapterGame, type ChapterGames } from '@/chapterGames/types';
import { frameAt } from '@/lineart/frame';
import type { Bi, Lang, Scene } from '@/lineart/scene';

const LANGS: Lang[] = ['en', 'hi'];
const DEVANAGARI = /[ऀ-ॿ]/;
const JUNK = /undefined|NaN|\[object|Infinity|\bnull\b/;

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

function expectScene(scene: Scene, where: string): void {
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
          expect(i.size).toBeGreaterThanOrEqual(11);
        }
      }),
    ),
  );
}

/**
 * The checks every chapter's games must pass (call inside a Jest file, like `describeChapter`):
 * both languages present and clean, ids unique and prefixed, answers in range, options distinct, match
 * pairs unique, order 3-6 items, every sort bin used, at least 5 games of at least 4 kinds with at least
 * 5 rounds each, quiz pictures inside the frame and within the size and time limits.
 *
 * English (Poorvi) games may keep English sentences in the Hindi text (the learner reads English there);
 * their titles and reasons must still be in Hindi.
 */
export function describeChapterGames(chapter: ChapterGames, opts: { minGames?: number } = {}): void {
  const prefix = `${chapter.subject}-ch${chapter.chapter}-`;
  const translate = chapter.subject !== 'english';
  const minGames = opts.minGames ?? GAME_LIMITS.minGames;

  describe(`${chapter.subject} chapter ${chapter.chapter} games`, () => {
    it('is wired to its class, subject, chapter and Signs Library topic', () => {
      expect(chapter.klass).toBe(6);
      expect(chapter.topicId).toBe(`class6.${chapter.subject}.${chapter.chapter}`);
    });

    it(`has at least ${minGames} games of at least ${GAME_LIMITS.minKinds} kinds, with unique prefixed ids`, () => {
      expect(chapter.games.length).toBeGreaterThanOrEqual(minGames);
      const kinds = new Set(chapter.games.map(g => g.kind));
      expect(kinds.size).toBeGreaterThanOrEqual(Math.min(GAME_LIMITS.minKinds, minGames));
      const ids = chapter.games.map(g => g.id);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach(id => {
        expect(id.startsWith(prefix)).toBe(true);
        expect(id).toMatch(/^[a-z0-9-]+$/);
        expect(id).not.toBe(signMatchId(chapter.subject, chapter.chapter));
      });
    });

    chapter.games.forEach((game: ChapterGame) => {
      describe(game.id, () => {
        it('is a known kind with enough rounds, a title and an intro in both languages', () => {
          expect(AUTHORED_KINDS).toContain(game.kind);
          expect(game.rounds.length).toBeGreaterThanOrEqual(GAME_LIMITS.minRounds);
          expectBi(game.title, GAME_LIMITS.title, `${game.id} title`, true);
          if (game.intro) {
            expectBi(game.intro, GAME_LIMITS.intro, `${game.id} intro`, true);
          }
          expect(unplayableReason(game)).toBeNull();
        });

        it('has fair, well-formed rounds in both languages', () => {
          game.rounds.forEach((round, r) => {
            const at = `${game.id} round ${r + 1}`;
            switch (game.kind) {
              case 'quiz': {
                const q = game.rounds[r]!;
                expectBi(q.question, GAME_LIMITS.question, `${at} question`, translate);
                expect(q.options.length).toBeGreaterThanOrEqual(2);
                expect(q.options.length).toBeLessThanOrEqual(4);
                q.options.forEach((o, i) => expectBi(o, GAME_LIMITS.option, `${at} option ${i}`, false));
                expectDistinct(q.options, `${at} options`);
                expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length).toBe(true);
                expectBi(q.why, GAME_LIMITS.why, `${at} why`, true);
                if (q.scene) {
                  expectScene(q.scene, `${at} picture`);
                }
                break;
              }
              case 'fill_blank': {
                const q = game.rounds[r]!;
                expectBi(q.sentence, GAME_LIMITS.question, `${at} sentence`, translate);
                LANGS.forEach(lang => expect(q.sentence[lang].split(BLANK).length - 1).toBe(1));
                expect(q.options.length).toBeGreaterThanOrEqual(2);
                expect(q.options.length).toBeLessThanOrEqual(4);
                q.options.forEach((o, i) => expectBi(o, GAME_LIMITS.option, `${at} option ${i}`, false));
                expectDistinct(q.options, `${at} options`);
                expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length).toBe(true);
                expectBi(q.why, GAME_LIMITS.why, `${at} why`, true);
                break;
              }
              case 'true_false': {
                const q = game.rounds[r]!;
                expectBi(q.statement, GAME_LIMITS.question, `${at} statement`, translate);
                expect(typeof q.isTrue).toBe('boolean');
                expectBi(q.why, GAME_LIMITS.why, `${at} why`, true);
                break;
              }
              case 'match': {
                const q = game.rounds[r]!;
                if (q.prompt) {
                  expectBi(q.prompt, GAME_LIMITS.prompt, `${at} prompt`, translate);
                }
                expect(q.pairs.length).toBeGreaterThanOrEqual(3);
                expect(q.pairs.length).toBeLessThanOrEqual(5);
                q.pairs.forEach((p, i) => {
                  expectBi(p.left, GAME_LIMITS.option, `${at} left ${i}`, false);
                  expectBi(p.right, GAME_LIMITS.option, `${at} right ${i}`, false);
                });
                expectDistinct(q.pairs.map(p => p.left), `${at} left cards`);
                expectDistinct(q.pairs.map(p => p.right), `${at} right cards`);
                if (q.why) {
                  expectBi(q.why, GAME_LIMITS.why, `${at} why`, true);
                }
                break;
              }
              case 'order': {
                const q = game.rounds[r]!;
                expectBi(q.prompt, GAME_LIMITS.prompt, `${at} prompt`, translate);
                expect(q.items.length).toBeGreaterThanOrEqual(3);
                expect(q.items.length).toBeLessThanOrEqual(6);
                q.items.forEach((it, i) => expectBi(it, GAME_LIMITS.item, `${at} item ${i}`, false));
                expectDistinct(q.items, `${at} items`);
                if (q.why) {
                  expectBi(q.why, GAME_LIMITS.why, `${at} why`, true);
                }
                break;
              }
              case 'sort': {
                const q = game.rounds[r]!;
                expectBi(q.prompt, GAME_LIMITS.prompt, `${at} prompt`, translate);
                expect(q.bins.length).toBeGreaterThanOrEqual(2);
                expect(q.bins.length).toBeLessThanOrEqual(3);
                q.bins.forEach((b, i) => expectBi(b, GAME_LIMITS.bin, `${at} bin ${i}`, false));
                expectDistinct(q.bins, `${at} bins`);
                expect(q.items.length).toBeGreaterThanOrEqual(3);
                expect(q.items.length).toBeLessThanOrEqual(10);
                q.items.forEach((it, i) => {
                  expectBi(it.text, GAME_LIMITS.option, `${at} item ${i}`, false);
                  expect(Number.isInteger(it.bin) && it.bin >= 0 && it.bin < q.bins.length).toBe(true);
                });
                expectDistinct(q.items.map(i => i.text), `${at} items`);
                q.bins.forEach((_, b) => expect(q.items.some(i => i.bin === b)).toBe(true));
                if (q.why) {
                  expectBi(q.why, GAME_LIMITS.why, `${at} why`, true);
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

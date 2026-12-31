/**
 * The chapter-game format and its rules, used to check model drafts before people review them.
 *
 * MIRRORS the app. Keep it in step with these files, and change it in the same commit when they change:
 *  - isharaar-mobile/src/chapterGames/types.ts: the six authored kinds, `Bi`, `BLANK`, `ChapterGames`;
 *  - isharaar-mobile/src/chapterGames/engine.ts `unplayableReason`: what the app drops at load (ported below
 *    as `appUnplayableReason`);
 *  - isharaar-mobile/__tests__/chapterGames/_support/gameChecks.ts (`describeChapterGames`) and section 3 of
 *    isharaar-mobile/docs/chapter-games-authoring.md: the stricter build-time rules (counts, lengths, distinct
 *    options, Hindi present, both answers in a true/false game).
 * test/unit/authoring-games.test.ts reads the app's files as text and pins the kinds, the blank and the limits.
 *
 * Drafts are text only: an unknown key such as a line-art `scene` is stripped, never kept.
 */
import { z } from 'zod';

export const AUTHORED_KINDS = ['quiz', 'true_false', 'match', 'order', 'sort', 'fill_blank'] as const;
export type AuthoredKind = (typeof AUTHORED_KINDS)[number];

/** The blank in a `fill_blank` sentence: exactly once in each language. */
export const BLANK = '___';

/** The app's `SUBJECT_IDS` (isharaar-mobile/src/lineart/lessons/subjects.ts). */
export const SUBJECT_IDS = [
  'maths',
  'science',
  'social',
  'hindi',
  'english',
  'arts',
  'physical',
  'vocational',
] as const;
export type Subject = (typeof SUBJECT_IDS)[number];

/** gameChecks.ts `GAME_LIMITS`, name for name. */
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

/** Section 2 of the authoring guide: how many options, pairs, items and bins a round has. */
export const COUNTS = {
  options: [2, 4],
  pairs: [3, 5],
  orderItems: [3, 6],
  bins: [2, 3],
  sortItems: [3, 10],
} as const;

const LANGS = ['en', 'hi'] as const;
const DEVANAGARI = /[ऀ-ॿ]/;
const JUNK = /undefined|NaN|\[object|Infinity|\bnull\b/;

export const gamePrefix = (subject: string, chapter: number): string => `${subject}-ch${chapter}-`;
/** The app builds `<subject>-ch<N>-signs` itself (signMatch.ts); an authored game never takes it. */
export const signMatchId = (subject: string, chapter: number): string => `${subject}-ch${chapter}-signs`;
export const chapterTopicId = (klass: number, subject: string, chapter: number): string =>
  `class${klass}.${subject}.${chapter}`;

type Ctx = z.RefinementCtx;
type Path = Array<string | number>;
const issue = (ctx: Ctx, path: Path, message: string) => ctx.addIssue({ code: 'custom', message, path });

/**
 * One bilingual text: both languages filled, within `max`, no leaked code values, and (when `devanagari`) Hindi
 * in the `hi` text unless it reads the same as the English (numbers, symbols and names may stay as they are).
 */
function bi(max: number, devanagari: boolean) {
  return z.object({ en: z.string(), hi: z.string() }).superRefine((b, ctx) => {
    for (const lang of LANGS) {
      const text = b[lang];
      if (text.trim() === '') issue(ctx, [lang], 'is empty');
      else if (text.length > max) issue(ctx, [lang], `is longer than ${max} characters (${text.length})`);
      if (JUNK.test(text)) issue(ctx, [lang], `has a leaked code value: "${text}"`);
    }
    if (devanagari && /[A-Za-z]{2,}/.test(b.en) && b.en !== b.hi && !DEVANAGARI.test(b.hi)) {
      issue(ctx, ['hi'], `has no Hindi in it: "${b.hi}"`);
    }
  });
}
type BiSchema = ReturnType<typeof bi>;
export type Bi = z.infer<BiSchema>;

/** Options, cards, items and bins never read the same twice, in either language. */
function distinct(ctx: Ctx, list: readonly Bi[], path: Path, what: string): void {
  for (const lang of LANGS) {
    const seen = new Set<string>();
    for (const b of list) {
      const key = b[lang].trim().toLowerCase();
      if (seen.has(key)) issue(ctx, path, `two ${what} read the same in ${lang}: "${b[lang].trim()}"`);
      seen.add(key);
    }
  }
}

const count = (text: string, part: string): number => text.split(part).length - 1;

function answerInRange(ctx: Ctx, answer: number, options: number): void {
  if (answer < 0 || answer >= options) {
    issue(ctx, ['answer'], `is ${answer}, but it must index the options (0 to ${options - 1})`);
  }
}

function listOf<T extends z.ZodType>(item: T, what: string, [min, max]: readonly [number, number]) {
  const message = `needs ${min} to ${max} ${what}`;
  return z.array(item).min(min, message).max(max, message);
}

/** The round and game schemas. `translate` is false only for English (Poorvi), whose `hi` may keep English. */
function schemas(translate: boolean) {
  const L = GAME_LIMITS;
  const option = bi(L.option, false);

  const quizRound = z
    .object({
      question: bi(L.question, translate),
      options: listOf(option, 'options', COUNTS.options),
      answer: z.int(),
      why: bi(L.why, true),
    })
    .superRefine((r, ctx) => {
      answerInRange(ctx, r.answer, r.options.length);
      distinct(ctx, r.options, ['options'], 'options');
    });

  const trueFalseRound = z.object({
    statement: bi(L.question, translate),
    isTrue: z.boolean(),
    why: bi(L.why, true),
  });

  const matchRound = z
    .object({
      prompt: bi(L.prompt, translate).optional(),
      pairs: listOf(z.object({ left: option, right: option }), 'pairs', COUNTS.pairs),
      why: bi(L.why, true).optional(),
    })
    .superRefine((r, ctx) => {
      distinct(
        ctx,
        r.pairs.map((p) => p.left),
        ['pairs'],
        'left cards',
      );
      distinct(
        ctx,
        r.pairs.map((p) => p.right),
        ['pairs'],
        'right cards',
      );
    });

  const orderRound = z
    .object({
      prompt: bi(L.prompt, translate),
      items: listOf(bi(L.item, false), 'items', COUNTS.orderItems),
      why: bi(L.why, true).optional(),
    })
    .superRefine((r, ctx) => distinct(ctx, r.items, ['items'], 'items'));

  const sortRound = z
    .object({
      prompt: bi(L.prompt, translate),
      bins: listOf(bi(L.bin, false), 'bins', COUNTS.bins),
      items: listOf(z.object({ text: option, bin: z.int() }), 'items', COUNTS.sortItems),
      why: bi(L.why, true).optional(),
    })
    .superRefine((r, ctx) => {
      distinct(ctx, r.bins, ['bins'], 'bins');
      distinct(
        ctx,
        r.items.map((i) => i.text),
        ['items'],
        'items',
      );
      r.items.forEach((it, i) => {
        if (it.bin < 0 || it.bin >= r.bins.length) {
          issue(
            ctx,
            ['items', i, 'bin'],
            `is ${it.bin}, but it must index the bins (0 to ${r.bins.length - 1})`,
          );
        }
      });
      r.bins.forEach((_, b) => {
        if (!r.items.some((it) => it.bin === b)) issue(ctx, ['bins', b], 'has no item (every bin is used)');
      });
    });

  const fillBlankRound = z
    .object({
      sentence: bi(L.question, translate),
      options: listOf(option, 'options', COUNTS.options),
      answer: z.int(),
      why: bi(L.why, true),
    })
    .superRefine((r, ctx) => {
      for (const lang of LANGS) {
        const n = count(r.sentence[lang], BLANK);
        if (n !== 1) issue(ctx, ['sentence', lang], `must contain ${BLANK} exactly once (found ${n})`);
      }
      answerInRange(ctx, r.answer, r.options.length);
      distinct(ctx, r.options, ['options'], 'options');
    });

  const base = {
    id: z.string(),
    title: bi(L.title, true),
    intro: bi(L.intro, true).optional(),
  };
  const rounds = <T extends z.ZodType>(round: T) => z.array(round).min(1, 'needs at least one round');

  /** Display order is shuffled, but the answers should not all be the same either (gameChecks). */
  const answersVary = (g: { rounds: Array<{ options: Bi[]; answer: number }> }, ctx: Ctx) => {
    if (g.rounds.length >= 4 && new Set(g.rounds.map((r) => r.options[r.answer]?.en)).size <= 1) {
      issue(ctx, ['rounds'], 'every round has the same right answer');
    }
  };

  return {
    quiz: z.object({ ...base, kind: z.literal('quiz'), rounds: rounds(quizRound) }).superRefine(answersVary),
    true_false: z
      .object({ ...base, kind: z.literal('true_false'), rounds: rounds(trueFalseRound) })
      .superRefine((g, ctx) => {
        // Both answers turn up, so always tapping "True" does not win.
        if (!g.rounds.some((r) => r.isTrue) || !g.rounds.some((r) => !r.isTrue)) {
          issue(ctx, ['rounds'], 'needs both true and false statements');
        }
      }),
    match: z.object({ ...base, kind: z.literal('match'), rounds: rounds(matchRound) }),
    order: z.object({ ...base, kind: z.literal('order'), rounds: rounds(orderRound) }),
    sort: z.object({ ...base, kind: z.literal('sort'), rounds: rounds(sortRound) }),
    fill_blank: z
      .object({ ...base, kind: z.literal('fill_blank'), rounds: rounds(fillBlankRound) })
      .superRefine(answersVary),
  } satisfies Record<AuthoredKind, z.ZodType>;
}

type Schemas = ReturnType<typeof schemas>;
export type QuizGame = z.infer<Schemas['quiz']>;
export type TrueFalseGame = z.infer<Schemas['true_false']>;
export type MatchGame = z.infer<Schemas['match']>;
export type OrderGame = z.infer<Schemas['order']>;
export type SortGame = z.infer<Schemas['sort']>;
export type FillBlankGame = z.infer<Schemas['fill_blank']>;
export type ChapterGame = QuizGame | TrueFalseGame | MatchGame | OrderGame | SortGame | FillBlankGame;

/** One chapter's games, as `isharaar-mobile/src/chapterGames/types.ts` `ChapterGames`. */
export interface ChapterGames {
  klass: number;
  subject: Subject;
  chapter: number;
  /** The chapter's Signs Library topic, `class<K>.<subject>.<chapter>`. */
  topicId: string;
  games: ChapterGame[];
}

const SCHEMAS = { translate: schemas(true), english: schemas(false) };

// -------------------------------------------------------------------------------------------------------------
// engine.ts `unplayableReason`, ported line for line: the app drops a game for which this is not null.

const filled = (b: { en: string; hi: string } | undefined): boolean =>
  Boolean(b && b.en.trim() && b.hi.trim());

export function appUnplayableReason(game: ChapterGame): string | null {
  if (
    !game ||
    typeof game.id !== 'string' ||
    !game.id ||
    !(AUTHORED_KINDS as readonly string[]).includes(game.kind)
  ) {
    return 'malformed';
  }
  if (!filled(game.title) || !Array.isArray(game.rounds) || game.rounds.length === 0) {
    return 'empty';
  }
  for (const round of game.rounds as unknown[]) {
    const r = round as Record<string, unknown>;
    switch (game.kind) {
      case 'quiz':
      case 'fill_blank': {
        const options = r.options as unknown[] | undefined;
        const answer = r.answer as number;
        if (
          !Array.isArray(options) ||
          options.length < 2 ||
          options.length > 4 ||
          !Number.isInteger(answer) ||
          answer < 0 ||
          answer >= options.length
        ) {
          return 'answer';
        }
        if (game.kind === 'fill_blank') {
          const sentence = r.sentence as { en: string; hi: string } | undefined;
          if (!sentence || count(sentence.en, BLANK) !== 1 || count(sentence.hi, BLANK) !== 1) {
            return 'blank';
          }
        }
        break;
      }
      case 'true_false':
        if (typeof r.isTrue !== 'boolean' || !filled(r.statement as never)) {
          return 'statement';
        }
        break;
      case 'match': {
        const pairs = r.pairs as unknown[] | undefined;
        if (!Array.isArray(pairs) || pairs.length < 2 || pairs.length > 5) {
          return 'pairs';
        }
        break;
      }
      case 'order': {
        const items = r.items as unknown[] | undefined;
        if (!Array.isArray(items) || items.length < 2 || items.length > 6) {
          return 'items';
        }
        break;
      }
      case 'sort': {
        const bins = r.bins as unknown[] | undefined;
        const items = r.items as Array<{ bin: number }> | undefined;
        if (
          !Array.isArray(bins) ||
          bins.length < 2 ||
          bins.length > 3 ||
          !Array.isArray(items) ||
          items.length === 0 ||
          items.some((i) => !Number.isInteger(i.bin) || i.bin < 0 || i.bin >= bins.length)
        ) {
          return 'bins';
        }
        break;
      }
    }
  }
  return null;
}

// -------------------------------------------------------------------------------------------------------------
// Checking drafts.

export interface CheckContext {
  subject: Subject;
  chapter: number;
  /** Kinds that were asked for; a game of another kind fails. All six when absent. */
  kinds?: readonly AuthoredKind[];
  /** Ids already used by games that passed (a repaired game must not take one). */
  taken?: Iterable<string>;
}

/** A game that broke the rules, with every reason found. `game` is what the model sent, if anything. */
export interface Failure {
  id: string | null;
  kind: string | null;
  reasons: string[];
  game?: unknown;
}

export type GameCheck = { ok: true; game: ChapterGame } | ({ ok: false } & Failure);

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Models write `"why": null` for an optional field; an absent key is what the format means. */
export function dropNulls(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(dropNulls);
  if (!isObj(value)) return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, v]) => v !== null)
      .map(([k, v]) => [k, dropNulls(v)]),
  );
}

/** `['rounds', 1, 'options', 0, 'hi']` -> `rounds[1].options[0].hi`. */
export function formatPath(path: ReadonlyArray<PropertyKey>): string {
  return path.reduce<string>(
    (out, p) => (typeof p === 'number' ? `${out}[${p}]` : out ? `${out}.${String(p)}` : String(p)),
    '',
  );
}

function idReasons(id: unknown, ctx: CheckContext, taken: ReadonlySet<string>): string[] {
  if (typeof id !== 'string' || id === '') return ['id: is missing'];
  const prefix = gamePrefix(ctx.subject, ctx.chapter);
  const out: string[] = [];
  if (!/^[a-z0-9-]+$/.test(id)) out.push(`id: "${id}" must be lower-case letters, digits and hyphens`);
  if (!id.startsWith(prefix) || id.length === prefix.length) {
    out.push(`id: "${id}" must be "${prefix}<slug>"`);
  }
  if (id === signMatchId(ctx.subject, ctx.chapter)) out.push(`id: "${id}" is kept for the app's sign game`);
  if (taken.has(id)) out.push(`id: "${id}" repeats an id already used in this chapter`);
  return out;
}

/** Checks one game the model sent. `taken` holds the ids of games that already passed. */
export function checkGame(
  raw: unknown,
  ctx: CheckContext,
  taken: ReadonlySet<string> = new Set(),
): GameCheck {
  const value = dropNulls(raw);
  if (!isObj(value)) return { ok: false, id: null, kind: null, reasons: ['is not a JSON object'], game: raw };
  const id = typeof value.id === 'string' ? value.id : null;
  const kindValue = typeof value.kind === 'string' ? value.kind : null;
  const fail = (reasons: string[]): GameCheck => ({ ok: false, id, kind: kindValue, reasons, game: raw });

  const kind = AUTHORED_KINDS.find((k) => k === kindValue);
  if (!kind) return fail([`kind: "${String(value.kind)}" is not one of ${AUTHORED_KINDS.join(', ')}`]);
  const reasons = idReasons(value.id, ctx, taken);
  if (ctx.kinds && !ctx.kinds.includes(kind)) reasons.push(`kind: "${kind}" was not asked for`);

  const schema = (ctx.subject === 'english' ? SCHEMAS.english : SCHEMAS.translate)[kind];
  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    for (const i of parsed.error.issues) {
      const where = formatPath(i.path);
      reasons.push(where ? `${where}: ${i.message}` : i.message);
    }
  }
  if (reasons.length > 0 || !parsed.success) return fail(reasons);
  const game: ChapterGame = parsed.data;
  const unplayable = appUnplayableReason(game);
  if (unplayable) return fail([`the app would drop this game at load (unplayableReason: ${unplayable})`]);
  return { ok: true, game };
}

/** Checks the games of one reply, in order: what passed, and what failed with its reasons. */
export function checkGames(
  raws: readonly unknown[],
  ctx: CheckContext,
): { kept: ChapterGame[]; failed: Failure[] } {
  const taken = new Set(ctx.taken ?? []);
  const kept: ChapterGame[] = [];
  const failed: Failure[] = [];
  for (const raw of raws) {
    const result = checkGame(raw, ctx, taken);
    if (result.ok) {
      kept.push(result.game);
      taken.add(result.game.id);
    } else {
      failed.push({ id: result.id, kind: result.kind, reasons: result.reasons, game: result.game });
    }
  }
  return { kept, failed };
}

/** Every rule broken by a whole chapter file (empty when it is valid): its wiring and each game. */
export function chapterProblems(chapter: ChapterGames): string[] {
  const out: string[] = [];
  if (!(SUBJECT_IDS as readonly string[]).includes(chapter.subject))
    out.push(`subject: "${chapter.subject}"`);
  const topic = chapterTopicId(chapter.klass, chapter.subject, chapter.chapter);
  if (chapter.topicId !== topic) out.push(`topicId: "${chapter.topicId}" must be "${topic}"`);
  const { failed } = checkGames(chapter.games, { subject: chapter.subject, chapter: chapter.chapter });
  for (const f of failed) out.push(...f.reasons.map((r) => `${f.id ?? '(no id)'}: ${r}`));
  return out;
}

/** Section 3 rule 1 and the asked round count: worth a reviewer's note, never a reason to drop a game. */
export function chapterNotes(games: readonly ChapterGame[], roundsAsked: number): string[] {
  const notes: string[] = [];
  const kinds = new Set(games.map((g) => g.kind)).size;
  const fewest = games.length ? Math.min(...games.map((g) => g.rounds.length)) : 0;
  const L = GAME_LIMITS;
  if (games.length < L.minGames || kinds < L.minKinds || fewest < L.minRounds) {
    notes.push(
      `Section 3 rule 1: the app's test wants at least ${L.minGames} games of at least ${L.minKinds} kinds, ` +
        `each with at least ${L.minRounds} rounds. This draft has ${games.length} game(s) of ${kinds} kind(s), ` +
        `the shortest with ${fewest} round(s). Add games or rounds before copying it into the app.`,
    );
  }
  for (const g of games) {
    if (g.rounds.length < roundsAsked)
      notes.push(`${g.id} has ${g.rounds.length} round(s); ${roundsAsked} were asked for.`);
  }
  return notes;
}

import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { Complete } from '../../src/picturemeaning/llm.ts';
import {
  DRAFT_GAMES_USAGE,
  GAMES_COMMANDS,
  parseChapters,
  parseDraftArgs,
  parseKinds,
} from '../../src/authoring/games/commands.ts';
import {
  assertOutsideApp,
  cacheKey,
  draftGames,
  type ChapterSummary,
  type DraftOptions,
} from '../../src/authoring/games/draft.ts';
import {
  PROMPT_VERSION,
  REPAIR_MARKER,
  buildDraftPrompt,
  readGames,
} from '../../src/authoring/games/prompt.ts';
import { mdText, renderReview, renderTs, tsString } from '../../src/authoring/games/render.ts';
import {
  AUTHORED_KINDS,
  BLANK,
  GAME_LIMITS,
  SUBJECT_IDS,
  appUnplayableReason,
  chapterNotes,
  chapterProblems,
  checkGame,
  checkGames,
  type AuthoredKind,
  type ChapterGame,
  type ChapterGames,
  type CheckContext,
} from '../../src/authoring/games/schema.ts';
import { cleanChapterText, loadChapterSources, trimToBudget } from '../../src/authoring/games/source.ts';

const tmp = () => mkdtemp(path.join(tmpdir(), 'games-'));
const b = (en: string, hi: string) => ({ en, hi });
const P = 'science-ch4-';
const CTX = { subject: 'science' as const, chapter: 4 };

/** One valid game of each kind for Class 6 Science chapter 4 (a fresh copy each call). */
function good(): Record<AuthoredKind, Record<string, unknown>> {
  return {
    quiz: {
      id: `${P}magnet-quiz`,
      kind: 'quiz',
      title: b('Magnet quiz', 'चुंबक प्रश्नोत्तरी'),
      intro: b('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: b('Which of these does a magnet pull?', 'चुंबक इनमें से किसे खींचता है?'),
          options: [b('Iron nail', 'लोहे की कील'), b('Wooden spoon', 'लकड़ी का चम्मच'), b('Rubber', 'रबड़')],
          answer: 0,
          why: b('Iron is a magnetic material.', 'लोहा चुंबकीय पदार्थ है।'),
        },
        {
          question: b('What are the two ends of a magnet called?', 'चुंबक के दो सिरों को क्या कहते हैं?'),
          options: [b('Middle', 'मध्य भाग'), b('Poles', 'ध्रुव')],
          answer: 1,
          why: b('Most filings stick at the poles.', 'ध्रुवों पर सबसे अधिक लोहरेतन चिपकता है।'),
        },
      ],
    },
    true_false: {
      id: `${P}true-false`,
      kind: 'true_false',
      title: b('True or false: magnets', 'सही या गलत: चुंबक'),
      rounds: [
        {
          statement: b('Like poles repel each other.', 'समान ध्रुव एक-दूसरे को प्रतिकर्षित करते हैं।'),
          isTrue: true,
          why: b('N pushes N away.', 'N ध्रुव N को दूर धकेलता है।'),
        },
        {
          statement: b('A magnet pulls a rubber eraser.', 'चुंबक रबड़ को खींचता है।'),
          isTrue: false,
          why: b('Rubber is not magnetic.', 'रबड़ अचुंबकीय है।'),
        },
      ],
    },
    match: {
      id: `${P}match-words`,
      kind: 'match',
      title: b('Match the words', 'शब्दों का मिलान करो'),
      rounds: [
        {
          prompt: b('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: b('Lodestone', 'चुंबक पत्थर'), right: b('A natural magnet', 'प्राकृतिक चुंबक') },
            { left: b('Compass', 'दिक्सूचक'), right: b('Finds directions', 'दिशा बताता है') },
            { left: b('Poles', 'ध्रुव'), right: b('Two ends of a magnet', 'चुंबक के दो सिरे') },
          ],
        },
      ],
    },
    order: {
      id: `${P}steps-order`,
      kind: 'order',
      title: b('Put the steps in order', 'चरणों को क्रम में रखो'),
      rounds: [
        {
          prompt: b('Make a magnet from a needle.', 'सुई से चुंबक बनाओ।'),
          items: [
            b('Put the needle on a table', 'सुई मेज पर रखो'),
            b('Rub a pole along it, one way', 'एक ध्रुव एक ही दिशा में रगड़ो'),
            b('Bring pins near', 'पास में पिनें लाओ'),
          ],
          why: b('Rubbing one way makes a magnet.', 'एक दिशा में रगड़ने से चुंबक बनता है।'),
        },
      ],
    },
    sort: {
      id: `${P}sort-materials`,
      kind: 'sort',
      title: b('Magnetic or not?', 'चुंबकीय या अचुंबकीय?'),
      rounds: [
        {
          prompt: b('Is it pulled by a magnet?', 'क्या यह चुंबक की ओर खिंचता है?'),
          bins: [b('Magnetic', 'चुंबकीय'), b('Non-magnetic', 'अचुंबकीय')],
          items: [
            { text: b('Iron', 'लोहा'), bin: 0 },
            { text: b('Wood', 'लकड़ी'), bin: 1 },
            { text: b('Nickel', 'निकेल'), bin: 0 },
          ],
        },
      ],
    },
    fill_blank: {
      id: `${P}fill`,
      kind: 'fill_blank',
      title: b('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: b('Like poles ___ each other.', 'समान ध्रुव एक-दूसरे को ___ हैं।'),
          options: [b('repel', 'प्रतिकर्षित करते'), b('attract', 'आकर्षित करते')],
          answer: 0,
          why: b('Like poles push away.', 'समान ध्रुव दूर धकेलते हैं।'),
        },
      ],
    },
  };
}

const allGood = () => AUTHORED_KINDS.map((k) => good()[k]);
/* eslint-disable @typescript-eslint/no-explicit-any -- test mutations reach into untyped game objects */
const round0 = (g: Record<string, unknown>): any => (g.rounds as any[])[0];
/* eslint-enable @typescript-eslint/no-explicit-any */

function reasonsOf(raw: unknown, ctx: CheckContext = CTX, taken: Set<string> = new Set()): string[] {
  const r = checkGame(raw, ctx, taken);
  return r.ok ? [] : r.reasons;
}

describe('game validator (schema.ts)', () => {
  it('passes one good game of each kind, strips a scene and treats null optionals as absent', () => {
    const { kept, failed } = checkGames(allGood(), CTX);
    expect(failed).toEqual([]);
    expect(kept.map((g) => g.kind)).toEqual([...AUTHORED_KINDS]);
    const quiz = good().quiz;
    round0(quiz).scene = { items: [] };
    quiz.intro = null;
    const r = checkGame(quiz, CTX);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect('scene' in r.game.rounds[0]!).toBe(false);
      expect('intro' in r.game).toBe(false);
    }
  });

  type Case = [string, AuthoredKind, (g: Record<string, unknown>) => void, string];
  const cases: Case[] = [
    ['empty English text', 'quiz', (g) => (g.title = b(' ', 'चुंबक')), 'title.en: is empty'],
    [
      'empty Hindi text',
      'true_false',
      (g) => (round0(g).why = b('Because.', '')),
      'rounds[0].why.hi: is empty',
    ],
    [
      'no blank in the Hindi',
      'fill_blank',
      (g) => (round0(g).sentence.hi = 'समान ध्रुव दूर हटते हैं।'),
      'rounds[0].sentence.hi: must contain ___ exactly once (found 0)',
    ],
    [
      'two blanks in the English',
      'fill_blank',
      (g) => (round0(g).sentence.en = 'Like ___ repel ___.'),
      'rounds[0].sentence.en: must contain ___ exactly once (found 2)',
    ],
    [
      'answer out of range',
      'quiz',
      (g) => (round0(g).answer = 3),
      'rounds[0].answer: is 3, but it must index the options (0 to 2)',
    ],
    ['negative answer', 'fill_blank', (g) => (round0(g).answer = -1), 'rounds[0].answer: is -1'],
    ['answer not a whole number', 'quiz', (g) => (round0(g).answer = 0.5), 'rounds[0].answer: Invalid input'],
    [
      'repeated option in Hindi only',
      'quiz',
      (g) => (round0(g).options[2] = b('Steel pin', 'लोहे की कील ')),
      'two options read the same in hi: "लोहे की कील"',
    ],
    [
      'repeated option in English (case aside)',
      'fill_blank',
      (g) => (round0(g).options[1] = b('Repel', 'दूर करते')),
      'two options read the same in en: "Repel"',
    ],
    [
      'one quiz option',
      'quiz',
      (g) => (round0(g).options = [b('Iron', 'लोहा')]),
      'rounds[0].options: needs 2 to 4 options',
    ],
    [
      'five fill_blank options',
      'fill_blank',
      (g) => (round0(g).options = ['a', 'b', 'c', 'd', 'e'].map((x) => b(x, `${x} हि`))),
      'rounds[0].options: needs 2 to 4 options',
    ],
    [
      'two match pairs',
      'match',
      (g) => (round0(g).pairs as unknown[]).pop(),
      'rounds[0].pairs: needs 3 to 5 pairs',
    ],
    [
      'six match pairs',
      'match',
      (g) =>
        (round0(g).pairs = [1, 2, 3, 4, 5, 6].map((i) => ({
          left: b(`L${i}`, `बा${i}`),
          right: b(`R${i}`, `दा${i}`),
        }))),
      'rounds[0].pairs: needs 3 to 5 pairs',
    ],
    [
      'repeated right card',
      'match',
      (g) => (round0(g).pairs[2].right = b('Finds directions', 'दिशा')),
      'two right cards read the same in en',
    ],
    [
      'two order items',
      'order',
      (g) => (round0(g).items as unknown[]).pop(),
      'rounds[0].items: needs 3 to 6 items',
    ],
    [
      'seven order items',
      'order',
      (g) => (round0(g).items = [1, 2, 3, 4, 5, 6, 7].map((i) => b(`Step ${i}`, `चरण ${i}`))),
      'rounds[0].items: needs 3 to 6 items',
    ],
    [
      'repeated order item',
      'order',
      (g) => (round0(g).items[1] = b('Bring pins near', 'पिनें')),
      'two items read the same in en',
    ],
    [
      'one sort bin',
      'sort',
      (g) => (round0(g).bins = [b('Magnetic', 'चुंबकीय')]),
      'rounds[0].bins: needs 2 to 3 bins',
    ],
    [
      'four sort bins',
      'sort',
      (g) => (round0(g).bins = ['A', 'B', 'C', 'D'].map((x) => b(x, `${x} डिब्बा`))),
      'rounds[0].bins: needs 2 to 3 bins',
    ],
    [
      'a sort bin with no item',
      'sort',
      (g) => (round0(g).items[1].bin = 0),
      'rounds[0].bins[1]: has no item (every bin is used)',
    ],
    [
      'a sort item in no bin',
      'sort',
      (g) => (round0(g).items[0].bin = 2),
      'rounds[0].items[0].bin: is 2, but it must index the bins (0 to 1)',
    ],
    [
      'repeated sort bin',
      'sort',
      (g) => (round0(g).bins[1] = b('magnetic', 'अलग')),
      'two bins read the same in en',
    ],
    [
      'id without the chapter prefix',
      'quiz',
      (g) => (g.id = 'maths-ch4-quiz'),
      'id: "maths-ch4-quiz" must be "science-ch4-<slug>"',
    ],
    ['id that is only the prefix', 'quiz', (g) => (g.id = P), 'must be "science-ch4-<slug>"'],
    [
      'id with capitals',
      'quiz',
      (g) => (g.id = `${P}Quiz`),
      'must be lower-case letters, digits and hyphens',
    ],
    ['the sign game id', 'quiz', (g) => (g.id = `${P}signs`), "is kept for the app's sign game"],
    ['missing id', 'quiz', (g) => delete g.id, 'id: is missing'],
    ['unknown kind', 'quiz', (g) => (g.kind = 'crossword'), 'kind: "crossword" is not one of'],
    [
      'true_false with only true statements',
      'true_false',
      (g) => (g.rounds as Array<{ isTrue: boolean }>).forEach((r) => (r.isTrue = true)),
      'needs both true and false statements',
    ],
    [
      'option over 50 characters',
      'quiz',
      (g) => (round0(g).options[1] = b('W'.repeat(51), 'लकड़ी')),
      'is longer than 50 characters (51)',
    ],
    [
      'Hindi text with no Hindi',
      'quiz',
      (g) => (round0(g).why = b('Iron is magnetic.', 'Iron is magnetic, yes.')),
      'rounds[0].why.hi: has no Hindi in it',
    ],
    [
      'leaked code value',
      'match',
      (g) => (round0(g).pairs[0].right = b('undefined', 'अपरिभाषित')),
      'has a leaked code value',
    ],
    ['missing why', 'quiz', (g) => delete round0(g).why, 'rounds[0].why: Invalid input'],
    ['no rounds', 'order', (g) => (g.rounds = []), 'rounds: needs at least one round'],
  ];

  it.each(cases)('fails: %s', (_name, kind, mutate, reason) => {
    const g = good()[kind];
    mutate(g);
    const reasons = reasonsOf(g);
    expect(reasons.join('\n')).toContain(reason);
  });

  it('fails a repeated id, a kind not asked for, and every quiz answer the same', () => {
    const [first, second] = [good().quiz, good().quiz];
    const { kept, failed } = checkGames([first, second], CTX);
    expect(kept).toHaveLength(1);
    expect(failed[0]?.reasons).toContain(`id: "${P}magnet-quiz" repeats an id already used in this chapter`);
    expect(reasonsOf(good().sort, { ...CTX, kinds: ['quiz'] })).toContain('kind: "sort" was not asked for');
    const same = good().quiz;
    const r = round0(same);
    same.rounds = [r, r, r, r].map((x: unknown) => structuredClone(x));
    expect(reasonsOf(same)).toContain('rounds: every round has the same right answer');
  });

  it('lets English (Poorvi) keep English in hi for questions, never for titles or reasons', () => {
    const g = { ...good().quiz, id: 'english-ch2-quiz' };
    round0(g).question = b('Which word rhymes with cat?', 'Which word is a rhyme for cat?');
    const ctx = { subject: 'english' as const, chapter: 2 };
    expect(reasonsOf(g, ctx)).toEqual([]);
    round0(g).why = b('Hat and cat rhyme.', 'Hat and cat sound alike.');
    expect(reasonsOf(g, ctx).join()).toContain('why.hi: has no Hindi in it');
  });

  it('ports the app unplayableReason', () => {
    const quiz = checkGame(good().quiz, CTX);
    const fill = checkGame(good().fill_blank, CTX);
    if (!quiz.ok || !fill.ok) throw new Error('fixtures must pass');
    expect(appUnplayableReason(quiz.game)).toBeNull();
    const broken = structuredClone(fill.game) as Extract<ChapterGame, { kind: 'fill_blank' }>;
    broken.rounds[0]!.sentence.hi = 'कोई खाली जगह नहीं';
    expect(appUnplayableReason(broken)).toBe('blank');
    const outOfRange = structuredClone(quiz.game) as Extract<ChapterGame, { kind: 'quiz' }>;
    outOfRange.rounds[0]!.answer = 9;
    expect(appUnplayableReason(outOfRange)).toBe('answer');
    expect(appUnplayableReason({ ...quiz.game, rounds: [] })).toBe('empty');
  });

  it("is in step with the app's kinds, blank, subjects and build-time limits (app files read as text)", async () => {
    const read = (p: string) => readFile(new URL(`../../../isharaar-mobile/${p}`, import.meta.url), 'utf8');
    const [types, subjects, checks] = await Promise.all([
      read('src/chapterGames/types.ts'),
      read('src/lineart/lessons/subjects.ts'),
      read('__tests__/chapterGames/_support/gameChecks.ts'),
    ]);
    const list = (src: string, name: string) =>
      [...(new RegExp(`${name} = \\[([^\\]]*)\\]`).exec(src)?.[1] ?? '').matchAll(/'([^']+)'/g)].map(
        (m) => m[1],
      );
    expect(list(types, 'AUTHORED_KINDS')).toEqual([...AUTHORED_KINDS]);
    expect(/BLANK = '([^']*)'/.exec(types)?.[1]).toBe(BLANK);
    expect(list(subjects, 'SUBJECT_IDS')).toEqual([...SUBJECT_IDS]);
    const block = /GAME_LIMITS = \{([^}]*)\}/.exec(checks)?.[1] ?? '';
    const limits = Object.fromEntries([...block.matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]));
    expect(limits).toEqual(GAME_LIMITS);
  });

  it('notes section 3 rule 1 and short games without failing them', () => {
    const { kept } = checkGames(allGood(), CTX);
    const notes = chapterNotes(kept, 4);
    expect(notes[0]).toMatch(/^Section 3 rule 1/);
    expect(notes).toContain(`${P}fill has 1 round(s); 4 were asked for.`);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// A textbook folder like books:extract writes, with made-up text.

const EN_TEXT = `Chapter 4
Exploring Magnets

Reprint 2026-27

Chapter 4.indd 61

10/4/2024 3:16:10 PM
\fEN-MARKER A magnet pulls iron. Like poles repel.
Unlike   poles attract.`;
const HI_TEXT =
  'अध्याय 4\nचुंबकों को जानें\nHI-MARKER चुंबक लोहे को खींचता है। समान ध्रुव प्रतिकर्षित करते हैं।';

async function textbooks(): Promise<string> {
  const root = await tmp();
  const files: Array<[string, string, string, string, string]> = [
    ['en', 'Science', 'Curiosity', 'fecu1ps.pdf', 'Preface'],
    ['en', 'Science', 'Curiosity', 'fecu102.pdf', 'EN chapter two text.'],
    ['en', 'Science', 'Curiosity', 'fecu104.pdf', EN_TEXT],
    ['hi', 'Science', 'Jigyasa', 'fhcu103.pdf', 'केवल हिंदी अध्याय तीन।'],
    ['hi', 'Science', 'Jigyasa', 'fhcu104.pdf', HI_TEXT],
  ];
  const entries: Record<string, unknown> = {};
  for (const [medium, subject, book, file, text] of files) {
    entries[`6/${medium}/${subject}/${book}/${file}`] = {
      klass: 6,
      medium,
      subject,
      book,
      file,
      driveId: 'x',
      status: 'done',
      words: 10,
    };
    const dir = path.join(root, 'class6', medium, subject, book);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, file.replace('.pdf', '.txt')), text);
  }
  await writeFile(path.join(root, 'manifest.json'), JSON.stringify({ updated: '', entries }));
  return root;
}

/** A fake model: the draft reply, then the repair reply; every prompt is kept. */
function fakeModel(draft: string, repair?: string) {
  const prompts: string[] = [];
  const complete: Complete = (prompt) => {
    prompts.push(prompt);
    if (!prompt.includes(REPAIR_MARKER)) return Promise.resolve(draft);
    if (repair === undefined) return Promise.reject(new Error('no repair reply in this test'));
    return Promise.resolve(repair);
  };
  return { complete, prompts };
}

const NOW = () => new Date('2026-12-20T10:00:00Z');
const reply = (games: unknown[]) => JSON.stringify({ topicId: 'class6.science.4', games });

async function run(root: string, out: string, complete: Complete, extra: Partial<DraftOptions> = {}) {
  return draftGames({
    textbooks: root,
    klass: 6,
    subject: 'science',
    chapters: [4],
    kinds: [...AUTHORED_KINDS],
    rounds: 4,
    out,
    force: false,
    complete,
    backend: 'claude',
    model: 'fake',
    now: NOW,
    sleep: () => Promise.resolve(),
    ...extra,
  });
}

const files = (out: string) => ({
  json: path.join(out, 'class6/science/ch4.json'),
  ts: path.join(out, 'class6/science/ch4.ts'),
  review: path.join(out, 'class6/science/ch4.review.md'),
});

describe('chapter source', () => {
  it('numbers chapters as the topic build does and reads both media without page furniture', async () => {
    const root = await textbooks();
    const sources = await loadChapterSources(root, 6, 'science', [2, 3, 4, 9]);
    expect([...sources.keys()]).toEqual([2, 3, 4]);
    const ch4 = sources.get(4)!;
    expect(ch4.topicId).toBe('class6.science.4');
    expect(ch4.en?.file).toBe('fecu104.txt');
    expect(ch4.en?.text).toContain('EN-MARKER');
    expect(ch4.en?.text).toContain('Unlike poles attract.');
    expect(ch4.en?.text).not.toMatch(/Reprint|indd|3:16:10|\f/);
    expect(ch4.hi?.text).toContain('HI-MARKER');
    expect(sources.get(3)?.en).toBeUndefined();
    expect(sources.get(3)?.missing.en).toMatch(/no English-medium file/);
    expect(sources.get(2)?.hi).toBeUndefined();
  });

  it('cleans and trims text to the budget at a break', () => {
    expect(cleanChapterText('a\r\n\n\n\nb  c\nReprint 2026-27\n12')).toBe('a\n\nb c\n12');
    const text = `${'x'.repeat(70)}\n\n${'y'.repeat(20)}\n${'z'.repeat(20)}`;
    expect(trimToBudget(text, 200)).toEqual({ text, trimmed: false });
    expect(trimToBudget(text, 100)).toEqual({ text: 'x'.repeat(70), trimmed: true });
  });

  it('puts the shapes, rules, ids, topic id and both texts in a versioned prompt', async () => {
    const root = await textbooks();
    const source = (await loadChapterSources(root, 6, 'science', [4])).get(4)!;
    const prompt = buildDraftPrompt({ source, kinds: ['quiz', 'fill_blank'], rounds: 4 });
    expect(prompt).toContain('{"topicId":"class6.science.4","games":[GAME,...]}');
    expect(prompt).toContain('- quiz: {"question":BI');
    expect(prompt).toContain('- fill_blank: {"sentence":BI');
    expect(prompt).not.toContain('- sort:');
    expect(prompt).toContain('"science-ch4-<slug>"');
    expect(prompt).toContain('Never "science-ch4-signs"');
    expect(prompt).toMatch(/Exactly one right answer/);
    expect(prompt).toMatch(/never jokes/);
    expect(prompt).toContain("Hindi-medium book's own words");
    expect(prompt).toContain('no facts beyond the chapter');
    expect(prompt).toContain('EN-MARKER');
    expect(prompt).toContain('HI-MARKER');
    expect(cacheKey('class6.science.4', 'draft', 'claude', 'fake', prompt)).toContain(
      `games-v${PROMPT_VERSION}`,
    );
  });

  it('reads games from an object, a bare array or a fenced reply', () => {
    expect(readGames('{"games":[{"id":"a"}]}')).toEqual([{ id: 'a' }]);
    expect(readGames('Here:\n```json\n[{"id":"b"}]\n```')).toEqual([{ id: 'b' }]);
    expect(readGames('no json here')).toBeUndefined();
  });
});

describe('curriculum:draft-games', () => {
  it('writes a valid draft from a clean reply with no repair', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const model = fakeModel(reply(allGood()));
    const [summary] = await run(root, out, model.complete);
    expect(model.prompts).toHaveLength(1);
    expect(summary).toMatchObject({
      topicId: 'class6.science.4',
      status: 'drafted',
      kept: 6,
      dropped: 0,
      repaired: false,
      backend: 'claude',
      model: 'fake',
      cache: 'fresh',
      calls: { fresh: 1, cached: 0 },
    });
    const chapter = JSON.parse(await readFile(files(out).json, 'utf8')) as ChapterGames;
    expect(chapter).toMatchObject({ klass: 6, subject: 'science', chapter: 4, topicId: 'class6.science.4' });
    expect(chapterProblems(chapter)).toEqual([]);
  });

  it('sends the exact reasons back once and keeps the fixed game (repair round)', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const games = allGood();
    const broken = games[5]!;
    round0(broken).sentence = b('Like poles ___ each other.', 'समान ध्रुव एक-दूसरे को दूर करते हैं।');
    const model = fakeModel(reply(games), reply([good().fill_blank]));
    const [summary] = await run(root, out, model.complete);
    expect(model.prompts).toHaveLength(2);
    const repair = model.prompts[1]!;
    expect(repair.startsWith(model.prompts[0]!)).toBe(true);
    expect(repair).toContain(`Game "${P}fill" (fill_blank) was rejected for:`);
    expect(repair).toContain('- rounds[0].sentence.hi: must contain ___ exactly once (found 0)');
    expect(repair).toContain(JSON.stringify(broken));
    expect(repair).toContain(`do not use them): ${P}magnet-quiz, ${P}true-false`);
    expect(summary).toMatchObject({ kept: 6, dropped: 0, repaired: true, calls: { fresh: 2, cached: 0 } });
    const chapter = JSON.parse(await readFile(files(out).json, 'utf8')) as ChapterGames;
    expect(chapter.games.map((g) => g.kind)).toEqual([...AUTHORED_KINDS]);
    expect(chapterProblems(chapter)).toEqual([]);
  });

  it('drops what still fails after the repair, keeps the reasons, and asks only once', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const games = allGood().filter((g) => g.kind !== 'order');
    round0(games[4]!).sentence.hi = 'कोई खाली जगह नहीं।';
    const stillBroken = good().fill_blank;
    round0(stillBroken).answer = 5;
    const model = fakeModel(reply(games), reply([stillBroken]));
    const [summary] = await run(root, out, model.complete);
    expect(model.prompts).toHaveLength(2);
    expect(model.prompts[1]).toContain('No usable game of kind "order" came back: write one (4 rounds).');
    expect(summary?.kept).toBe(4);
    expect(summary?.droppedGames).toEqual([
      {
        id: `${P}fill`,
        kind: 'fill_blank',
        reasons: ['rounds[0].answer: is 5, but it must index the options (0 to 1)'],
      },
      {
        id: null,
        kind: 'order',
        reasons: ['the reply had no game of this kind', 'no fixed version came back in the repair reply'],
      },
    ]);
    const chapter = JSON.parse(await readFile(files(out).json, 'utf8')) as ChapterGames;
    expect(chapter.games.map((g) => g.id)).not.toContain(`${P}fill`);
    expect(chapterProblems(chapter)).toEqual([]);
    const review = await readFile(files(out).review, 'utf8');
    expect(review).toContain('## Dropped games');
    expect(review).toContain(`### \`${P}fill\` (fill_blank)`);
    expect(review).toContain('rounds\\[0\\].answer: is 5, but it must index the options (0 to 1)');
    expect(review).toContain('### (no id) (order)');
    expect(await readFile(files(out).ts, 'utf8')).not.toContain(`${P}fill'`);
  });

  it('asks for every kind again when the first reply has no JSON', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const model = fakeModel('Sorry, I cannot help with that.', reply(allGood()));
    const [summary] = await run(root, out, model.complete);
    for (const kind of AUTHORED_KINDS) expect(model.prompts[1]).toContain(`No usable game of kind "${kind}"`);
    expect(model.prompts[1]).toContain('the reply had no JSON');
    expect(summary).toMatchObject({ kept: 6, dropped: 0, repaired: true });
  });

  it('resumes from the cache with no model call, and --force asks again', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const games = allGood();
    round0(games[0]!).answer = 7;
    const model = fakeModel(reply(games), reply([good().quiz]));
    await run(root, out, model.complete);
    const before = await Promise.all(Object.values(files(out)).map((f) => readFile(f, 'utf8')));

    let calls = 0;
    const never: Complete = () => {
      calls += 1;
      return Promise.reject(new Error('the model must not be called on a re-run'));
    };
    const [again] = await run(root, out, never);
    expect(calls).toBe(0);
    expect(again).toMatchObject({
      status: 'drafted',
      kept: 6,
      cache: 'cached',
      calls: { fresh: 0, cached: 2 },
    });
    const after = await Promise.all(Object.values(files(out)).map((f) => readFile(f, 'utf8')));
    expect(after).toEqual(before);

    const fresh = fakeModel(reply(allGood()));
    const [forced] = await run(root, out, fresh.complete, { force: true });
    expect(fresh.prompts).toHaveLength(1);
    expect(forced).toMatchObject({ cache: 'fresh', repaired: false, kept: 6 });
  });

  it('resumes at the repair when a run stopped after the draft', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const games = allGood();
    round0(games[1]!).isTrue = 'yes';
    const stopped = fakeModel(reply(games)); // no repair reply: the repair call fails
    const [first] = await run(root, out, stopped.complete);
    expect(first).toMatchObject({ status: 'failed', calls: { fresh: 1 } });
    const resumed = fakeModel('unused draft', reply([good().true_false]));
    const [second] = await run(root, out, resumed.complete);
    expect(resumed.prompts).toHaveLength(1);
    expect(resumed.prompts[0]).toContain(REPAIR_MARKER);
    expect(second).toMatchObject({
      status: 'drafted',
      kept: 6,
      cache: 'mixed',
      calls: { fresh: 1, cached: 1 },
    });
  });

  it('says so and skips a chapter with no English text, and fails one missing from the manifest', async () => {
    const [root, out] = await Promise.all([textbooks(), tmp()]);
    const model = fakeModel(reply(allGood()));
    const seen: ChapterSummary[] = [];
    const summaries = await run(root, out, model.complete, {
      chapters: [3, 9],
      onSummary: (s) => seen.push(s),
    });
    expect(model.prompts).toHaveLength(0);
    expect(seen).toEqual(summaries);
    expect(summaries[0]).toMatchObject({ topicId: 'class6.science.3', status: 'skipped', cache: 'none' });
    expect(summaries[0]?.reason).toMatch(/^no English-medium text/);
    expect(summaries[1]).toMatchObject({ topicId: 'class6.science.9', status: 'failed' });
    expect(summaries[1]?.reason).toMatch(/not in the textbook manifest/);
  });

  it('never writes into isharaar-mobile', async () => {
    expect(() => assertOutsideApp('../isharaar-mobile/src/chapterGames')).toThrow(/never go into the app/);
    expect(() => assertOutsideApp('.local/authoring/chapter-games')).not.toThrow();
    const root = await textbooks();
    await expect(run(root, path.join(root, 'isharaar-mobile'), fakeModel('').complete)).rejects.toThrow(
      /inside isharaar-mobile/,
    );
  });
});

describe('rendering', () => {
  const tricky: ChapterGames = {
    klass: 6,
    subject: 'science',
    chapter: 4,
    topicId: 'class6.science.4',
    games: [
      {
        id: `${P}tricky-quiz`,
        kind: 'quiz',
        title: b('Ravi\'s "magnet" quiz', "रवि की 'चुंबक' प्रश्नोत्तरी"),
        intro: b('Back\\slash, `tick` and ${x} */', 'पंक्ति एक\nपंक्ति दो\ttab'),
        rounds: [
          {
            question: b("Isn't iron magnetic?", 'क्या लोहा चुंबकीय है?'),
            options: [b("It's magnetic", 'चुंबकीय'), b('Not *magnetic*', 'अचुंबकीय')],
            answer: 0,
            why: b('Iron is pulled.', 'लोहा खिंचता है।'),
          },
        ],
      },
      good().true_false as ChapterGame,
      good().match as ChapterGame,
      good().order as ChapterGame,
      good().sort as ChapterGame,
      good().fill_blank as ChapterGame,
    ],
  };
  const meta = { promptVersion: PROMPT_VERSION, backend: 'claude', model: 'fake', date: '2026-12-20' };

  it('escapes quotes, backslashes and control characters in TS strings', () => {
    expect(tsString("It's")).toBe("'It\\'s'");
    expect(tsString('a\\b')).toBe("'a\\\\b'");
    expect(tsString('one\ntwo\r\t\u0001\u2028')).toBe("'one\\ntwo\\r\\t\\u0001\\u2028'");
    expect(tsString('"${x}" `y` राम')).toBe('\'"${x}" `y` राम\'');
  });

  it('renders the authored style under a DRAFT header, and the file imports back to the same games', async () => {
    const src = renderTs(tricky, meta);
    expect(src.startsWith('/**\n * DRAFT, UNREVIEWED.')).toBe(true);
    expect(src).toContain('`curriculum:draft-games`');
    expect(src).toContain('A Deaf reviewer and a teacher must sign it off');
    expect(src).toContain('copied to isharaar-mobile/src/chapterGames/class6/science/ch4.ts.');
    expect(src).toContain(
      "import { bi } from '@/chapterGames/build';\nimport type { ChapterGames } from '@/chapterGames/types';",
    );
    expect(src).toContain('export const CHAPTER_4_GAMES: ChapterGames = {');
    expect(src).toContain("title: bi('Ravi\\'s \"magnet\" quiz', 'रवि की \\'चुंबक\\' प्रश्नोत्तरी'),");
    expect(src).toContain("options: [bi('It\\'s magnetic', 'चुंबकीय'), bi('Not *magnetic*', 'अचुंबकीय')],");

    // Import the rendered file for real (no eval): the app alias points at a stub `bi`.
    const dir = await tmp();
    await writeFile(
      path.join(dir, 'build.ts'),
      'export const bi = (en: string, hi: string) => ({ en, hi });\n',
    );
    await writeFile(path.join(dir, 'ch4.ts'), src.replace("'@/chapterGames/build'", "'./build.ts'"));
    const mod = (await import(pathToFileURL(path.join(dir, 'ch4.ts')).href)) as { CHAPTER_4_GAMES: unknown };
    expect(mod.CHAPTER_4_GAMES).toEqual(tricky);
  });

  it('writes a review with both languages, the right answers marked, and the dropped games', () => {
    const md = renderReview({
      chapter: tricky,
      dropped: [
        { id: `${P}x`, kind: 'order', reasons: ['rounds[0].items: needs 3 to 6 items'], game: { id: 'x' } },
      ],
      notes: ['A note.'],
      sources: { en: 'Curiosity/fecu104.txt', hi: 'Jigyasa/fhcu104.txt' },
      meta,
    });
    expect(md).toMatch(/^# DRAFT chapter games: Class 6 Science, chapter 4/);
    expect(md).toContain('- [ ] Deaf reviewer');
    expect(md).toContain('- [ ] Teacher');
    expect(md).toContain("1. It's magnetic / चुंबकीय **← right answer**");
    expect(md).toContain('2. Not \\*magnetic\\* / अचुंबकीय\n');
    expect(md).toContain('- Answer: **True / सही**');
    expect(md).toContain('- Answer: **False / गलत**');
    expect(md).toContain('1. Lodestone / चुंबक पत्थर ↔ A natural magnet / प्राकृतिक चुंबक');
    expect(md).toContain('- **Magnetic / चुंबकीय**: Iron / लोहा; Nickel / निकेल');
    expect(md).toContain(`Sentence (en): Like poles ${mdText(BLANK)} each other.`);
    expect(md).toContain('1. repel / प्रतिकर्षित करते **← right answer**');
    expect(md).toContain('- rounds\\[0\\].items: needs 3 to 6 items');
    expect(md).toContain('- A note.');
  });
});

describe('command arguments', () => {
  it('is registered with a usage line', () => {
    expect(GAMES_COMMANDS['curriculum:draft-games']?.summary).toMatch(/chapter games/);
    expect(DRAFT_GAMES_USAGE).toMatch(/^curriculum:draft-games --class <N> --subject/);
  });

  it('parses classes, subjects, chapters, kinds and rounds', () => {
    expect(parseDraftArgs({ class: '6', subject: 'science', chapter: '4' })).toEqual({
      textbooks: '.local/textbooks',
      klass: 6,
      subject: 'science',
      chapters: [4],
      kinds: [...AUTHORED_KINDS],
      rounds: 5,
      out: path.join('.local/authoring', 'chapter-games'),
      force: false,
    });
    expect(parseChapters('1-3,6,2')).toEqual([1, 2, 3, 6]);
    expect(parseKinds('quiz, sort,quiz')).toEqual(['quiz', 'sort']);
    const args = parseDraftArgs({ class: '7', subject: 'maths', chapters: '2-3', rounds: '6', force: true });
    expect(args).toMatchObject({ klass: 7, chapters: [2, 3], rounds: 6, force: true });
  });

  it('refuses bad arguments before any model is chosen', () => {
    expect(() => parseDraftArgs({ subject: 'science', chapter: '1' })).toThrow(/--class is required/);
    expect(() => parseDraftArgs({ class: '6', subject: 'sanskrit', chapter: '1' })).toThrow(
      /--subject must be/,
    );
    expect(() => parseDraftArgs({ class: '6', subject: 'science' })).toThrow(/--chapter <N> or --chapters/);
    expect(() => parseDraftArgs({ class: '6', subject: 'science', chapter: '1', chapters: '1-2' })).toThrow(
      /not both/,
    );
    expect(() => parseDraftArgs({ class: 'six', subject: 'science', chapter: '1' })).toThrow(
      /--class must be/,
    );
    expect(() => parseChapters('3-1')).toThrow(/backwards/);
    expect(() => parseKinds('quiz,crossword')).toThrow(/"crossword" is not one of/);
  });
});

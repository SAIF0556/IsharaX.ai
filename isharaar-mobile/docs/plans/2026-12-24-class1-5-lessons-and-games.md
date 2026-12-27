# Classes 1 to 5: picture lessons and chapter games (plan and status)

Started 2026-12-24 on branch `feat/class1-5-lessons-and-games` (cut from `main`). This page is the plan, the
contract for whoever writes a chapter, the status of every chapter, and the open questions. All Hindi is a draft for
a Hindi-literate Deaf educator to review.

## Contract for content authors

One author (person or agent) writes one class and subject. You touch **only your own chapter files** and the test
files you create for them. Everything else is shared: do not edit it (if something shared is wrong, say so in your
report instead).

**Never edit:** `src/chapterGames/index.ts`, `src/lineart/lessons/index.ts`, `src/lineart/lessons/subjects.ts`,
`src/lineart/lessons/primaryBooks.ts`, anything in `__tests__/**/_support/`, the drawing kit (`src/lineart/*.ts`,
`src/lineart/gen/*.ts`, `src/lineart/gen/figures.ts`), the docs, or another author's chapter.

### Files and exports (paths from `isharaar-mobile/`)

| What | Path | Export | You change |
|---|---|---|---|
| Chapter games | `src/chapterGames/class<K>/<subject>/ch<N>.ts` (stub exists) | `CHAPTER_<N>_GAMES: ChapterGames` | `games` only; keep `klass`, `subject`, `chapter`, `topicId` |
| Picture lessons | `src/lineart/lessons/class<K>/<subject>/ch<N>.ts` (stub exists) | `CHAPTER_<N>: Chapter` | `sections` and `lessons` only; keep `klass`, `subject`, `number`, `topicId`, `title: chapterTitle(...)` |
| Games test (you create it) | `__tests__/chapterGames/class<K>/<subject>/ch<N>.test.ts` | calls `describeChapterGames(CHAPTER_<N>_GAMES)` | yours |
| Lessons test (you create it) | `__tests__/lineart/class<K>/<subject>/chapter<N>.test.ts` | calls `describeChapter(CHAPTER_<N>)` | yours |
| Drawing helpers only your subject needs | a **new** file `src/lineart/gen/class<K>/<subject>/<name>.ts`, or the top of your chapter file | anything | yours |

- `<K>` is 1 to 5. `<subject>`: Classes 1 and 2: `maths`, `hindi`, `english`. Classes 3 to 5: `maths`, `evs` (The
  World Around Us), `hindi`, `english`, `arts`, `physical`. `<N>` is the chapter, which is the NCERT file number
  (`cemm104.pdf` is Class 3 Maths chapter 4). The table at the end lists every chapter with its files.
- Signs Library topic (already in each stub): `class<K>.<subject>.<N>`, except EVS, which the library files under
  `world`: `class3.world.4`. Do not change it.
- The registries already load every stub. Once your file has games or lessons, the app shows them; nothing else
  to wire.

### Ids (saved stars and lesson progress are keyed by them, so never rename one once shipped)

| Id | Form | Example |
|---|---|---|
| Game | `c<K>-<subject>-ch<N>-<slug>` | `c3-maths-ch4-shapes-quiz` |
| Lesson | `c<K>-<subject>-ch<N>-<slug>` (every subject, Maths too) | `c3-evs-ch4-leaf-shapes` |
| Step | unique within its lesson | `draw`, `count` |
| Section | unique within its chapter; `ref` is the chapter number (`'4'`) or the book's section number | `shapes` |
| Reserved | `c<K>-<subject>-ch<N>-signs` is the automatic sign game: never use it | |

Slugs: lower case, digits and hyphens. Ids must be unique across the whole app; a registry test checks.

### Limits (characters, checked in each language) and minimums

Chapter games (`describeChapterGames`, `__tests__/chapterGames/_support/gameChecks.ts`, `gameLimitsFor(klass)`):

| | Classes 1 and 2 | Classes 3 to 5 | Class 6 (unchanged) |
|---|---|---|---|
| Games per chapter | at least 5, of at least 4 kinds | same | same |
| Rounds per game | at least 5 | same | same |
| Title / intro | 40 / 80 | 50 / 120 | 60 / 160 |
| Question, statement, sentence | 80 | 120 | 160 |
| Option, match card, sort item | 30 | 40 | 50 |
| Reason (`why`) | 120 | 160 | 200 |
| Prompt / order item / bin | 60 / 30 / 20 | 90 / 45 / 25 | 120 / 60 / 30 |
| Quiz and fill-blank options | 2 to 3 | 2 to 4 | 2 to 4 |
| Match pairs / order cards | 3 to 4 / 3 to 4 | 3 to 5 / 3 to 5 | 3 to 5 / 3 to 6 |
| Sort bins / items | 2 / 3 to 6 | 2 to 3 / 3 to 8 | 2 to 3 / 3 to 10 |
| Smallest text in a quiz picture | 12 | 12 | 11 |

Picture lessons (`describeChapter`, `__tests__/lineart/_support/chapterChecks.ts`, `lessonLimitsFor(klass)`):

| | Classes 1 and 2 | Classes 3 to 5 | Class 6 (unchanged) |
|---|---|---|---|
| Lessons per written chapter | at least 5 | at least 5 | no minimum |
| Steps per lesson | 2 to 5 | 2 to 6 | 1 to 8 |
| Quick check | in every lesson | in every lesson | in a third of lessons (guide) |
| Lesson title | 40 | 50 | no limit |
| Caption | 100 | 140 | 190 |
| Check question / option / why | 80 / 30 / 120 | 100 / 35 / 140 | 120 / 40 / 160 |
| Smallest text in a picture | 12 | 12 | 11 |

- A stub (no games, or no lessons) passes as a stub; the limits and minimums apply as soon as it has content.
- A very short chapter (a four-line poem, say) may lower the lesson minimum to 3, never lower:
  `describeChapter(CHAPTER_7, { minLessons: 3 }); // why: the poem has only two ideas`.
- Everything else in `docs/chapter-games-authoring.md` and `docs/line-art-authoring.md` still applies (both
  languages, fair options, a reason for every answer, numbers from code, colour never the only signal, at most 420
  items and 14 seconds per picture, your own words and drawings, at most a line or two quoted from the book).
- For young readers: one fact per sentence, words they know, and a picture wherever it helps. Quiz rounds may
  carry a `scene`; use them.

### Where the books are (read only, copyrighted: never commit or quote beyond a line or two)

- Text, one file per chapter (Hindi extracts as Unicode, with occasional broken matras):
  `/Users/saipher256/Personal/Projects/IsharaAR/isharaar-content-pipeline/.local/ncert-text/class<K>/<file>.txt`,
  e.g. `class3/cemm104.txt` (English medium) and `class3/chmm104.txt` (Hindi medium). `…1ps.txt` holds the contents.
- PDFs, to look at a page (Read tool with `pages`, or `pdftoppm -r 70 -f P -l P -png <pdf> <out>`):
  `/Users/saipher256/Personal/Projects/NCERT/Class <K>/<English|Hindi>/<Subject>/<Book>/<file>.pdf`, e.g.
  `Class 3/English/Mathematics/Maths Mela/cemm104.pdf`.
- Sign chips (`terms`) must be titles in the Signs Library. In a worktree the library is not checked out; read the
  main checkout's copy, read-only:
  `sqlite3 -readonly /Users/saipher256/Personal/Projects/IsharaAR/isharaar-mobile/android/app/src/main/assets/starter/library.db "select v.title, v.lang from lib_videos v join lib_video_topics t on t.video_id = v.id where t.topic_id = 'class3.maths.4'"`.

### Test files (exact content to start from)

`__tests__/chapterGames/class3/maths/ch4.test.ts`:

```ts
import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_4_GAMES } from '@/chapterGames/class3/maths/ch4';

describeChapterGames(CHAPTER_4_GAMES);
```

`__tests__/lineart/class3/maths/chapter4.test.ts`:

```ts
import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_4 } from '@/lineart/lessons/class3/maths/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 maths chapter 4 pictures', () => {
  // assert the book's printed answers from the constants your chapter exports
});
```

A registry test fails if a chapter has games or lessons but no test file at these paths.

### Commands for one chapter (run from `isharaar-mobile/`; Class 3 Maths chapter 4 shown)

```sh
# your chapter's checks
npx jest __tests__/chapterGames/class3/maths/ch4.test.ts __tests__/lineart/class3/maths/chapter4.test.ts
# registry: wiring, ids unique across every class, a test file for every written chapter
npx jest __tests__/chapterGames/allClasses.test.ts __tests__/lineart/allClasses.test.ts
# types and lint (zero warnings)
npx tsc --noEmit
npx eslint src/chapterGames/class3/maths/ch4.ts src/lineart/lessons/class3/maths/ch4.ts \
  __tests__/chapterGames/class3/maths/ch4.test.ts __tests__/lineart/class3/maths/chapter4.test.ts --max-warnings 0
# look at the pictures (prints PNG paths; open them and look). Add PREVIEW_LANG=hi for Hindi.
PREVIEW_CLASS=3 PREVIEW_SUBJECT=maths PREVIEW_CHAPTER=4 npx jest __tests__/lineart/preview.test.ts
PREVIEW_CLASS=3 PREVIEW_SUBJECT=maths PREVIEW_CHAPTER=4 PREVIEW_GAMES=1 npx jest __tests__/lineart/preview.test.ts
```

Before you hand back, the whole suite must pass: `npm run check` (lint, typecheck, Jest).

### A tiny filled game file

Abridged: a real chapter needs 5 games of 4 kinds with 5 rounds each. The full version of this example is
`__tests__/chapterGames/_support/fixturePrimary.ts`, which passes `describeChapterGames` as Class 3 and as Class 1.

```ts
/** Chapter games for Class 3 Maths, chapter 5: Fun with Shapes (आकृतियों के साथ आनंद). */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';

const circle = bi('Circle', 'वृत्त');
const square = bi('Square', 'वर्ग');
const triangle = bi('Triangle', 'त्रिभुज');

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 5,
  topicId: 'class3.maths.5',
  games: [
    {
      id: 'c3-maths-ch5-shape-quiz',
      kind: 'quiz',
      title: bi('Shape quiz', 'आकृति प्रश्नोत्तरी'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which shape is this?', 'यह कौन-सी आकृति है?'),
          options: [circle, square, triangle],
          answer: 0,
          why: bi('It is round. It has no corners.', 'यह गोल है। इसका कोई कोना नहीं।'),
          scene: picture(d => {
            d.circle([160, 110], 60);
          }),
        },
        {
          question: bi('How many corners does a triangle have?', 'त्रिभुज के कितने कोने होते हैं?'),
          options: [same('3'), same('4'), same('2')],
          answer: 0,
          why: bi('A triangle has 3 sides and 3 corners.', 'त्रिभुज की 3 भुजाएँ और 3 कोने होते हैं।'),
        },
        // ...3 more rounds
      ],
    },
    {
      id: 'c3-maths-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: shapes', 'सही या गलत: आकृतियाँ'),
      rounds: [
        { statement: bi('A circle has corners.', 'वृत्त के कोने होते हैं।'), isTrue: false, why: bi('A circle is round. It has no corners.', 'वृत्त गोल है। उसका कोई कोना नहीं।') },
        { statement: bi('A triangle has 3 sides.', 'त्रिभुज की 3 भुजाएँ होती हैं।'), isTrue: true, why: bi('Count them: 1, 2, 3.', 'गिनो: 1, 2, 3।') },
        // ...3 more rounds
      ],
    },
    // ...a match, a sort and an order game
  ],
};
```

### A tiny filled lesson file

Abridged: a real chapter needs at least 5 lessons, each with 2 to 6 steps and a quick check. The full version is
`__tests__/lineart/_support/fixturePrimary.ts`, which passes `describeChapter` as Class 3 and as Class 1.

```ts
/** Picture lessons for Class 3 Maths, chapter 5: Fun with Shapes (आकृतियों के साथ आनंद). */
import type { Draw } from '@/lineart/draw';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = (en: string, hi: string): Bi => ({ en, hi });

/** The triangle the lesson draws; the number of corners in the text and the check come from it. */
export const TRIANGLE: Pt[] = [
  [160, 50],
  [240, 180],
  [80, 180],
];

function countCorners(d: Draw, corners: readonly Pt[]): void {
  corners.forEach(([x, y], i) => {
    d.after(0.4);
    d.circle([x, y], 6, { role: 'accent' });
    d.text([x, y - 14], String(i + 1), { size: 16 });
  });
}

const triangle: Lesson = {
  id: 'c3-maths-ch5-triangle',
  section: 'shapes',
  title: T('A triangle', 'त्रिभुज'),
  steps: [
    step('draw', T('Look: this shape has 3 sides.', 'देखो: इस आकृति की 3 भुजाएँ हैं।'), d => {
      d.poly(TRIANGLE);
    }),
    step(
      'count',
      T(`Count the corners: ${TRIANGLE.length}.`, `कोने गिनो: ${TRIANGLE.length}।`),
      d => {
        d.poly(TRIANGLE);
        countCorners(d, TRIANGLE);
      },
      ['triangle'],
      {
        question: T('How many corners does a triangle have?', 'त्रिभुज के कितने कोने हैं?'),
        options: [2, 3, 4].map(n => T(String(n), String(n))),
        answer: [2, 3, 4].indexOf(TRIANGLE.length),
        why: T('We counted 1, 2, 3.', 'हमने गिना: 1, 2, 3।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 5,
  topicId: 'class3.maths.5',
  title: chapterTitle(3, 'maths', 5),
  sections: [{ id: 'shapes', title: T('Shapes', 'आकृतियाँ'), ref: '5' }],
  lessons: [triangle /* , ...at least 4 more */],
};
```

## What this branch adds

- **Curriculum data for Classes 1 to 5** (`src/lineart/lessons/primaryBooks.ts`): each class's books, NCERT book
  codes, the names the catalog downloads them under, and every chapter's title in English and Hindi. 313 chapters:

  | Class | Subjects (chapters) | Total |
  |---|---|---|
  | 1 | maths 13, hindi 19, english 9 | 41 |
  | 2 | maths 11, hindi 26, english 13 | 50 |
  | 3 | maths 14, evs 12, hindi 18, english 12, arts 20, physical 7 | 83 |
  | 4 | maths 14, evs 10, hindi 13, english 12, arts 18, physical 3 | 70 |
  | 5 | maths 15, evs 10, hindi 12, english 10, arts 19, physical 3 | 69 |

- **Class-aware lookups** in `src/lineart/lessons/subjects.ts`: `subjectsOfClass`, `bookOf`, `chapterCount(klass,
  subject)`, `chapterTitle(klass, subject, n)`, `topicIdOf(klass, subject, n)`, `parseTopicId`, `subjectForCode(code,
  klass)`, `chapterIdPrefix`, `subjectName`. The old Class 6 call forms (`chapterTitle(subject, n)`, `topicIdOf(subject,
  n)`) still work and mean Class 6.
- **Registries for every class.** Games: `BY_CLASS` 1 to 6 in `src/chapterGames/index.ts`. Lessons: `LESSONS_BY_CLASS`
  1 to 6, `classChapter(klass, subject, n)`, `classChapters`, `ALL_CLASS_CHAPTERS` in `src/lineart/lessons/index.ts`.
  `chapterForTopic`, `subjectOfTopic`, `chapterForBook`, `lessonById` and `chapterOfLesson` look across every class.
- **626 stub files**: one games file and one lessons file per chapter, already registered, so no author has to touch
  a shared file.
- **Class-aware test helpers** with limits by age (`gameLimitsFor`, `lessonLimitsFor`), a cross-class registry test
  (`__tests__/chapterGames/allClasses.test.ts`, `__tests__/lineart/allClasses.test.ts`), and `PREVIEW_CLASS` in the
  picture preview tool.
- **Screens that follow the class.** Play -> Chapter games -> Class 1 to 5 lists the class's subjects (EVS included)
  and every chapter, with "Coming soon" on a chapter that has nothing yet. A chapter's games, its sign game, its
  picture lessons and the links between them all carry the class (`ConceptList` takes `klass`; `PictureLessonsCard`
  reports it). Picture lessons of a Class 1 to 5 chapter open from its downloaded book ("Learn using visuals"), its
  Signs Library topic and its games, the same three ways as Class 6. Tested end to end for Class 3
  (`__tests__/chapterGames/class3Path.test.tsx`).
- **Guides:** section 7, "Classes 1 to 5", in `docs/chapter-games-authoring.md` and `docs/line-art-authoring.md`,
  each with a worked Class 3 example from stub to filled.

## Status (2026-12-27)

- **All 313 chapters are filled**: every Class 1 to 5 chapter has its games and picture lessons, each passing its own
  tests, the typecheck, lint and the copy check (no string shares 8 or more words with the book).
- **Merged into `development`** book by book, then finally at `34be20a`. The full `npm run check` on that merge passed:
  961 test suites and 23,529 tests (3 suites and 8 tests skipped, as before this work).
- **Still to do by people, not tests**: try the app on a phone, and review the doubts listed below (Hindi wording,
  facts the book does not state, and answer keys the authors chose).

## Decisions

Each of these was a judgement call made while the user was away. Change any of them freely before content ships;
none is hard to undo.

1. **EVS is `evs` in the app and `world` in the Signs Library.** The library already has a topic for every Class 1
   to 5 chapter (`class3.world.4`, "Chapter 4 · Our Wondrous World") and calls EVS "The World Around Us", key
   `world`. The app's subject id is `evs` (shorter, and what teachers call it); `topicKeyOf('evs')` maps it to
   `world`, and `parseTopicId('class3.world.4')` gives back `evs`. So the "gap" we expected in the library is not
   there: the topics exist; what is thin is their titles and, for a few chapters, their signs (see Doubts).
2. **Class 6 is untouched.** `SUBJECT_IDS` and `SUBJECTS_INFO` are still the eight Class 6 subjects;
   `ALL_SUBJECT_IDS` adds `evs`. `ALL_CHAPTERS` is still Class 6 only; `ALL_CLASS_CHAPTERS` covers every class. No
   Class 6 file, game id or lesson id moved or changed.
3. **Ids carry the class: `c<K>-<subject>-ch<N>-`** for games and lessons alike, Maths included (Class 6 Maths
   lessons kept their older `chN-`). Ids stay unique across the app, saved stars and progress cannot collide, and a
   chapter's games and lessons share one prefix. The automatic sign game is `c<K>-<subject>-ch<N>-signs`.
4. **A chapter is an NCERT file.** Chapter N is file N (`cemm104.pdf`, `chmm104.pdf`: Class 3 Maths chapter 4),
   in both media. Prelims (`…1ps`) and extras (`…1wc`) are not chapters. Some Hindi and Arts files hold one
   numbered lesson plus an unnumbered "for reading only" piece; the title is the numbered lesson's.
5. **Titles come from the books' contents pages, in both media.** Where a book exists in one medium only (Mridang
   and Santoor are English-only; Sarangi and Veena Hindi-only; Class 5 Khel Yoga English-only) the other language
   is our own translation, marked "ours" in the table. Printed book names win over folder names: "Maths Mela" (the
   catalog says "Math-Mela"), "Our Wondrous World" (folder "Our Wonderous World"), "Bansuri – I". The catalog's
   spellings stay in `downloadNames`, so downloaded books still match.
6. **Every chapter is stubbed and registered now.** Six authors work in parallel; with stubs in place each one edits
   only their own chapter files and nobody edits a registry, so there are no merge conflicts. The registry loads a
   stub as an empty chapter, which the app shows as "coming soon" (step 2 of this branch).
7. **Limits by age.** Classes 1 and 2 (age 6 to 7): shorter text, at most 3 options, 4 pairs, 4 cards, 2 bins, 2 to
   5 steps a lesson. Classes 3 to 5: in between. Class 6 limits are unchanged. Minimums are the same for every class
   (5 games of 4 kinds, 5 rounds each), and a written Class 1 to 5 chapter needs 5 lessons (3 at the least, with a
   reason) with a quick check in every lesson, because young learners need to try each idea at once. The numbers
   are a first guess; see Doubts.
8. **A stub passes the checks as a stub.** The minimums apply as soon as a chapter has any content, so a half-done
   chapter cannot ship.
9. **Every written chapter must have its own test file**, at a fixed path (`allClasses.test.ts` checks), so no
   chapter's content goes unchecked.
10. **Books of Classes 1 to 6 open their own chapter's lessons.** `chapterForBook` reads the class from the file
    name (`a` to `f` = Class 1 to 6) or the download folder; Classes 7 to 10 never match. A Class 1 to 5 book card
    now shows its chapter title.
11. **Textbook text and PDFs stay out of git.** Authors read them from the paths in the contract; only chapter
    titles are in the code.
12. **EVS in lists: name and order only.** The app has no translation keys or icons per subject: subject names are
    data (`SUBJECT_NAMES`, both languages: "The World Around Us" / "हमारे आसपास की दुनिया", as the Signs Library
    names it) and every subject row shares the books icon. So "adding EVS everywhere" meant its name
    and its place in `ALL_SUBJECT_IDS`: second, after Maths, as NCERT lists the Class 3 to 5 books. A per-subject
    icon set is in Further improvements.
13. **The sign game follows the class.** Its id is the chapter's prefix + `signs` (`c3-maths-ch5-signs`), so stars
    for Class 3 Maths 5 and Class 6 Maths 5 never mix. A chapter whose topic is missing from the library, or has too
    few signs in the learner's medium, simply has no sign game: nothing is logged and nothing breaks (tested).
14. **A stub chapter still opens.** Its chapter-games page offers the sign game when the library has enough signs,
    and otherwise says "Games for this chapter are coming soon."; it shows no picture-lessons link until the
    chapter has lessons.

## Every chapter

Title source: "book" means printed in that medium's book; "ours" means our translation (no book in that medium).
Files: English medium / Hindi medium (a single file means one medium only). The games and lessons files are
`src/chapterGames/class<K>/<subject>/ch<N>.ts` and `src/lineart/lessons/class<K>/<subject>/ch<N>.ts`. Status is
filled in by the coordinator as chapters land.

| Class | Subject | Ch | English title | Hindi title | Title source (en/hi) | Book files | Games | Lessons |
|---|---|---|---|---|---|---|---|---|
| 1 | maths | 1 | Finding the Furry Cat! (Pre-number Concepts) | मेरी प्यारी बिल्ली ढूँढ़ो (संख्या पूर्व अवधारणाएँ) | book/book | aejm101.pdf / ahjm101.pdf | 6 games | 8 lessons |
| 1 | maths | 2 | What is Long? What is Round? (Shapes) | क्या है लंबा? क्या है गोल? (आकृतियाँ) | book/book | aejm102.pdf / ahjm102.pdf | 6 games | 4 lessons |
| 1 | maths | 3 | Mango Treat (Numbers 1 to 9) | स्वादिष्ट आम (1 से 9 तक की संख्याएँ) | book/book | aejm103.pdf / ahjm103.pdf | 6 games | 6 lessons |
| 1 | maths | 4 | Making 10 (Numbers 10 to 20) | 10 बनाएँ (10 से 20 तक की संख्याएँ) | book/book | aejm104.pdf / ahjm104.pdf | 6 games | 10 lessons |
| 1 | maths | 5 | How Many? (Addition and Subtraction of Single Digit Numbers) | कितने? (एक अंक वाली संख्याओं का जोड़ और घटाव) | book/book | aejm105.pdf / ahjm105.pdf | 6 games | 8 lessons |
| 1 | maths | 6 | Vegetable Farm (Addition and Subtraction up to 20) | सब्ज़ियों की खेती (20 तक के जोड़ और घटाव) | book/book | aejm106.pdf / ahjm106.pdf | 6 games | 6 lessons |
| 1 | maths | 7 | Lina’s Family (Measurement) | लीना का परिवार (मापन) | book/book | aejm107.pdf / ahjm107.pdf | 7 games | 6 lessons |
| 1 | maths | 8 | Fun with Numbers (Numbers 21 to 99) | संख्याओं के साथ खेल (21 से 99 तक की संख्याएँ) | book/book | aejm108.pdf / ahjm108.pdf | 6 games | 7 lessons |
| 1 | maths | 9 | Utsav (Patterns) | उत्सव (पैटर्न) | book/book | aejm109.pdf / ahjm109.pdf | 5 games | 7 lessons |
| 1 | maths | 10 | How do I Spend my Day? (Time) | मेरी दिनचर्या (समय) | book/book | aejm110.pdf / ahjm110.pdf | 5 games | 6 lessons |
| 1 | maths | 11 | How Many Times? (Multiplication) | कितनी बार? (गुणा) | book/book | aejm111.pdf / ahjm111.pdf | 5 games | 5 lessons |
| 1 | maths | 12 | How Much Can We Spend? (Money) | हम कितना खर्च कर सकते हैं? (रुपये और पैसे) | book/book | aejm112.pdf / ahjm112.pdf | 6 games | 7 lessons |
| 1 | maths | 13 | So Many Toys (Data Handling) | खिलौने ही खिलौने (आँकड़ों के साथ कार्य) | book/book | aejm113.pdf / ahjm113.pdf | 6 games | 6 lessons |
| 1 | hindi | 1 | Meena’s Family | मीना का परिवार | ours/book | ahsr101.pdf | 6 games | 10 lessons |
| 1 | hindi | 2 | Grandpa and Grandma | दादा-दादी | ours/book | ahsr102.pdf | 6 games | 7 lessons |
| 1 | hindi | 3 | Reena’s Day | रीना का दिन | ours/book | ahsr103.pdf | 6 games | 7 lessons |
| 1 | hindi | 4 | Rani Too | रानी भी | ours/book | ahsr104.pdf | 6 games | 8 lessons |
| 1 | hindi | 5 | Sweets | मिठाई | ours/book | ahsr105.pdf | 6 games | 8 lessons |
| 1 | hindi | 6 | Three Friends | तीन साथी | ours/book | ahsr106.pdf | 6 games | 9 lessons |
| 1 | hindi | 7 | Wow, My Horse! | वाह, मेरे घोड़े! | ours/book | ahsr107.pdf | 6 games | 5 lessons |
| 1 | hindi | 8 | Snake in Danger | खतरे में साँप | ours/book | ahsr108.pdf | 6 games | 7 lessons |
| 1 | hindi | 9 | The Potato Road | आलू की सड़क | ours/book | ahsr109.pdf | 6 games | 7 lessons |
| 1 | hindi | 10 | Jhoolam-Jhooli | झूलम-झूली | ours/book | ahsr110.pdf | 6 games | 7 lessons |
| 1 | hindi | 11 | Corn Cobs | भुट्टे | ours/book | ahsr111.pdf | 6 games | 7 lessons |
| 1 | hindi | 12 | The Puffed-up Roti | फूली रोटी | ours/book | ahsr112.pdf | 6 games | 12 lessons |
| 1 | hindi | 13 | The Fair | मेला | ours/book | ahsr113.pdf | 6 games | 10 lessons |
| 1 | hindi | 14 | Barkha and Megha | बरखा और मेघा | ours/book | ahsr114.pdf | 6 games | 7 lessons |
| 1 | hindi | 15 | Holi | होली | ours/book | ahsr115.pdf | 6 games | 8 lessons |
| 1 | hindi | 16 | Plant a Tree on Your Birthday | जन्मदिवस पर पेड़ लगाओ | ours/book | ahsr116.pdf | 6 games | 5 lessons |
| 1 | hindi | 17 | The Wind | हवा | ours/book | ahsr117.pdf | 6 games | 5 lessons |
| 1 | hindi | 18 | How Lovely This World Is | कितनी प्यारी है ये दुनिया | ours/book | ahsr118.pdf | 6 games | 7 lessons |
| 1 | hindi | 19 | The Moon’s Baby | चाँद का बच्चा | ours/book | ahsr119.pdf | 6 games | 8 lessons |
| 1 | english | 1 | Two Little Hands | दो छोटे हाथ | book/ours | aemr101.pdf | 7 games | 15 lessons |
| 1 | english | 2 | Greetings | अभिवादन | book/ours | aemr102.pdf | 8 games | 18 lessons |
| 1 | english | 3 | Picture Time | चित्रों का समय | book/ours | aemr103.pdf | 7 games | 10 lessons |
| 1 | english | 4 | The Cap-seller and the Monkeys | टोपीवाला और बंदर | book/ours | aemr104.pdf | 7 games | 17 lessons |
| 1 | english | 5 | A Farm | एक खेत | book/ours | aemr105.pdf | 7 games | 10 lessons |
| 1 | english | 6 | Fun with Pictures | चित्रों के साथ मज़ा | book/ours | aemr106.pdf | 7 games | 10 lessons |
| 1 | english | 7 | The Food we Eat | हमारा भोजन | book/ours | aemr107.pdf | 7 games | 9 lessons |
| 1 | english | 8 | The Four Seasons | चार ऋतुएँ | book/ours | aemr108.pdf | 7 games | 8 lessons |
| 1 | english | 9 | Anandi’s Rainbow | आनंदी का इंद्रधनुष | book/ours | aemr109.pdf | 7 games | 7 lessons |
| 2 | maths | 1 | A Day at the Beach (Counting in Groups) | समुद्र किनारे एक दिन (समूह में गिनना) | book/book | bejm101.pdf / bhjm101.pdf | 7 games | 10 lessons |
| 2 | maths | 2 | Shapes Around Us (3D Shapes) | आस-पास की आकृतियाँ (त्रि-आयामी आकृतियाँ) | book/book | bejm102.pdf / bhjm102.pdf | 6 games | 6 lessons |
| 2 | maths | 3 | Fun with Numbers (Numbers 1 to 100) | संख्याओं का आनंद (100 तक की संख्याएँ) | book/book | bejm103.pdf / bhjm103.pdf | 7 games | 9 lessons |
| 2 | maths | 4 | Shadow Story (Togalu) (2D Shapes) | कहानी परछाइयों से (टोगालू) (द्वि-आयामी आकृतियाँ) | book/book | bejm104.pdf / bhjm104.pdf | 7 games | 8 lessons |
| 2 | maths | 5 | Playing with Lines (Orientations of a line) | रेखाओं से खेल | book/book | bejm105.pdf / bhjm105.pdf | 5 games | 6 lessons |
| 2 | maths | 6 | Decoration for Festival (Addition and Subtraction) | त्यौहार पर सजावट (जोड़ना और घटाना) | book/book | bejm106.pdf / bhjm106.pdf | 7 games | 12 lessons |
| 2 | maths | 7 | Rani’s Gift (Measurement) | रानी का उपहार (मापन) | book/book | bejm107.pdf / bhjm107.pdf | 6 games | 7 lessons |
| 2 | maths | 8 | Grouping and Sharing (Multiplication and Division) | समूह एवं बँटवारा (गुणा और भाग) | book/book | bejm108.pdf / bhjm108.pdf | 6 games | 8 lessons |
| 2 | maths | 9 | Which Season is it? (Measurement of Time) | मौसम का आनंद (समय) | book/book | bejm109.pdf / bhjm109.pdf | 7 games | 6 lessons |
| 2 | maths | 10 | Fun at the Fair (Money) | मेले का आनंद (रुपये और पैसे) | book/book | bejm110.pdf / bhjm110.pdf | 7 games | 7 lessons |
| 2 | maths | 11 | Data Handling | आँकड़ों के साथ कार्य | book/book | bejm111.pdf / bhjm111.pdf | 6 games | 6 lessons |
| 2 | hindi | 1 | Neema’s Grandmother | नीमा की दादी | ours/book | bhsr101.pdf | 6 games | 9 lessons |
| 2 | hindi | 2 | Home | घर | ours/book | bhsr102.pdf | 6 games | 5 lessons |
| 2 | hindi | 3 | Mala’s Silver Anklet | माला की चाँदी की पायल | ours/book | bhsr103.pdf | 6 games | 7 lessons |
| 2 | hindi | 4 | Mother | माँ | ours/book | bhsr104.pdf | 6 games | 6 lessons |
| 2 | hindi | 5 | Thathu and Me | थाथू और मैं | ours/book | bhsr105.pdf | 6 games | 8 lessons |
| 2 | hindi | 6 | The Ant | चींटा | ours/book | bhsr106.pdf | 6 games | 7 lessons |
| 2 | hindi | 7 | Tillu Ji | टिल्लू जी | ours/book | bhsr107.pdf | 6 games | 6 lessons |
| 2 | hindi | 8 | Three Friends | तीन दोस्त | ours/book | bhsr108.pdf | 6 games | 7 lessons |
| 2 | hindi | 9 | A Colourful World | दुनिया रंग-बिरंगी | ours/book | bhsr109.pdf | 6 games | 7 lessons |
| 2 | hindi | 10 | Who? | कौन | ours/book | bhsr110.pdf | 6 games | 7 lessons |
| 2 | hindi | 11 | Purple Jojo | बैंगनी जोजो | ours/book | bhsr111.pdf | 6 games | 7 lessons |
| 2 | hindi | 12 | Tosiya’s Dream | तोसिया का सपना | ours/book | bhsr112.pdf | 6 games | 6 lessons |
| 2 | hindi | 13 | The Pond | तालाब | ours/book | bhsr113.pdf | 6 games | 7 lessons |
| 2 | hindi | 14 | The Seed | बीज | ours/book | bhsr114.pdf | 6 games | 6 lessons |
| 2 | hindi | 15 | The Farmer | किसान | ours/book | bhsr115.pdf | 6 games | 7 lessons |
| 2 | hindi | 16 | The Radish | मूली | ours/book | bhsr116.pdf | 6 games | 6 lessons |
| 2 | hindi | 17 | The Rain and the Frog | बरसात और मेंढक | ours/book | bhsr117.pdf | 6 games | 8 lessons |
| 2 | hindi | 18 | The Friendship of the Lion and the Mouse | शेर और चूहे की दोस्ती | ours/book | bhsr118.pdf | 6 games | 8 lessons |
| 2 | hindi | 19 | Out | आउट | ours/book | bhsr119.pdf | 6 games | 6 lessons |
| 2 | hindi | 20 | Hide and Seek | छुपन-छुपाई | ours/book | bhsr120.pdf | 6 games | 7 lessons |
| 2 | hindi | 21 | The Elephant Was Riding a Bicycle | हाथी साइकिल चला रहा था | ours/book | bhsr121.pdf | 6 games | 6 lessons |
| 2 | hindi | 22 | Four Directions | चार दिशाएँ | ours/book | bhsr122.pdf | 6 games | 6 lessons |
| 2 | hindi | 23 | Uncle Moon | चंदा मामा | ours/book | bhsr123.pdf | 6 games | 6 lessons |
| 2 | hindi | 24 | Uncle Moon Fell into the Pond | गिरे ताल में चंदा मामा | ours/book | bhsr124.pdf | 6 games | 6 lessons |
| 2 | hindi | 25 | The Biggest Umbrella | सबसे बड़ा छाता | ours/book | bhsr125.pdf | 6 games | 8 lessons |
| 2 | hindi | 26 | Clouds | बादल | ours/book | bhsr126.pdf | 6 games | 10 lessons |
| 2 | english | 1 | My Bicycle | मेरी साइकिल | book/ours | bemr101.pdf | 7 games | 9 lessons |
| 2 | english | 2 | Picture Reading | चित्र पठन | book/ours | bemr102.pdf | 7 games | 8 lessons |
| 2 | english | 3 | It is Fun | यह मज़ेदार है | book/ours | bemr103.pdf | 7 games | 9 lessons |
| 2 | english | 4 | Seeing without Seeing | बिना देखे देखना | book/ours | bemr104.pdf | 7 games | 8 lessons |
| 2 | english | 5 | Come Back Soon | जल्दी लौट आना | book/ours | bemr105.pdf | 7 games | 8 lessons |
| 2 | english | 6 | Between Home and School | घर और स्कूल के बीच | book/ours | bemr106.pdf | 6 games | 7 lessons |
| 2 | english | 7 | This is My Town | यह मेरा शहर है | book/ours | bemr107.pdf | 7 games | 9 lessons |
| 2 | english | 8 | A Show of Clouds | बादलों का तमाशा | book/ours | bemr108.pdf | 7 games | 8 lessons |
| 2 | english | 9 | My Name | मेरा नाम | book/ours | bemr109.pdf | 7 games | 9 lessons |
| 2 | english | 10 | The Crow | कौआ | book/ours | bemr110.pdf | 7 games | 9 lessons |
| 2 | english | 11 | The Smart Monkey | चतुर बंदर | book/ours | bemr111.pdf | 7 games | 9 lessons |
| 2 | english | 12 | Little Drops of Water | पानी की नन्ही बूँदें | book/ours | bemr112.pdf | 7 games | 9 lessons |
| 2 | english | 13 | We are all Indians | हम सब भारतीय हैं | book/ours | bemr113.pdf | 7 games | 12 lessons |
| 3 | maths | 1 | What’s in a Name? | नाम में क्या है? | book/book | cemm101.pdf / chmm101.pdf | 6 games | 8 lessons |
| 3 | maths | 2 | Toy Joy | खिलौनों का आनंद | book/book | cemm102.pdf / chmm102.pdf | 6 games | 8 lessons |
| 3 | maths | 3 | Double Century | दोहरा शतक | book/book | cemm103.pdf / chmm103.pdf | 6 games | 9 lessons |
| 3 | maths | 4 | Vacation with My Nani Maa | नानी माँ के साथ छुट्टियाँ | book/book | cemm104.pdf / chmm104.pdf | 7 games | 12 lessons |
| 3 | maths | 5 | Fun with Shapes | आकृतियों के साथ आनंद | book/book | cemm105.pdf / chmm105.pdf | 5 games | 10 lessons |
| 3 | maths | 6 | House of Hundreds – I | सैकड़ों का घर-1 | book/book | cemm106.pdf / chmm106.pdf | 6 games | 10 lessons |
| 3 | maths | 7 | Raksha Bandhan | रक्षाबंधन | book/book | cemm107.pdf / chmm107.pdf | 6 games | 13 lessons |
| 3 | maths | 8 | Fair Share | उचित हिस्सा | book/book | cemm108.pdf / chmm108.pdf | 7 games | 10 lessons |
| 3 | maths | 9 | House of Hundreds – II | सैकड़ों का घर-2 | book/book | cemm109.pdf / chmm109.pdf | 7 games | 12 lessons |
| 3 | maths | 10 | Fun at Class Party! | कक्षा उत्सव का आनंद | book/book | cemm110.pdf / chmm110.pdf | 6 games | 7 lessons |
| 3 | maths | 11 | Filling and Lifting | भरना और उठाना | book/book | cemm111.pdf / chmm111.pdf | 7 games | 7 lessons |
| 3 | maths | 12 | Give and Take | लेन-देन | book/book | cemm112.pdf / chmm112.pdf | 7 games | 9 lessons |
| 3 | maths | 13 | Time Goes On | समय-समय की बात | book/book | cemm113.pdf / chmm113.pdf | 7 games | 7 lessons |
| 3 | maths | 14 | The Surajkund Fair | सूरजकुंड मेला | book/book | cemm114.pdf / chmm114.pdf | 6 games | 6 lessons |
| 3 | evs | 1 | Family and Friends | मेरा परिवार और मित्र | book/book | ceev101.pdf / chev101.pdf | 6 games | 11 lessons |
| 3 | evs | 2 | Going to the Mela | मेले में हम | book/book | ceev102.pdf / chev102.pdf | 6 games | 10 lessons |
| 3 | evs | 3 | Celebrating Festivals | त्योहार मनाएँ एक साथ | book/book | ceev103.pdf / chev103.pdf | 6 games | 9 lessons |
| 3 | evs | 4 | Getting to Know Plants | कुछ खोज पेड़-पौधों की | book/book | ceev104.pdf / chev104.pdf | 6 games | 11 lessons |
| 3 | evs | 5 | Plants and Animals Live Together | पेड़-पौधे और पशु-पक्षी हैं साथ | book/book | ceev105.pdf / chev105.pdf | 6 games | 7 lessons |
| 3 | evs | 6 | Living in Harmony | निर्भरता एक-दूसरे पर | book/book | ceev106.pdf / chev106.pdf | 6 games | 10 lessons |
| 3 | evs | 7 | Water — A Precious Gift | पानी है अनमोल | book/book | ceev107.pdf / chev107.pdf | 6 games | 10 lessons |
| 3 | evs | 8 | Food We Eat | हमारा भोजन | book/book | ceev108.pdf / chev108.pdf | 6 games | 8 lessons |
| 3 | evs | 9 | Staying Healthy and Happy | स्वस्थ रहो, प्रसन्न रहो | book/book | ceev109.pdf / chev109.pdf | 6 games | 9 lessons |
| 3 | evs | 10 | This World of Things | वस्तुओं की दुनिया | book/book | ceev110.pdf / chev110.pdf | 6 games | 11 lessons |
| 3 | evs | 11 | Making Things | कैसे बनीं ये वस्तुएँ? | book/book | ceev111.pdf / chev111.pdf | 6 games | 11 lessons |
| 3 | evs | 12 | Taking Charge of Waste | क्या और कैसे करें इसका? | book/book | ceev112.pdf / chev112.pdf | 6 games | 10 lessons |
| 3 | hindi | 1 | Learn | सीखो | ours/book | chve101.pdf | 7 games | 11 lessons |
| 3 | hindi | 2 | The Ant | चींटी | ours/book | chve102.pdf | 6 games | 9 lessons |
| 3 | hindi | 3 | How Many Legs? | कितने पैर? | ours/book | chve103.pdf | 7 games | 14 lessons |
| 3 | hindi | 4 | Baya, Our Bird Queen! | बया हमारी चिड़िया रानी! | ours/book | chve104.pdf | 7 games | 12 lessons |
| 3 | hindi | 5 | The Mango Tree | आम का पेड़ | ours/book | chve105.pdf | 7 games | 14 lessons |
| 3 | hindi | 6 | Birbal’s Khichdi | बीरबल की खिचड़ी | ours/book | chve106.pdf | 7 games | 15 lessons |
| 3 | hindi | 7 | A Letter to a Friend | मित्र को पत्र | ours/book | chve107.pdf | 7 games | 11 lessons |
| 3 | hindi | 8 | The Clever Jackal | चतुर गीदड़ | ours/book | chve108.pdf | 7 games | 10 lessons |
| 3 | hindi | 9 | Festival of Nature — Phooldei | प्रकृति पर्व — फूलदेई | ours/book | chve109.pdf | 7 games | 12 lessons |
| 3 | hindi | 10 | Tug of War | रस्साकशी | ours/book | chve110.pdf | 7 games | 13 lessons |
| 3 | hindi | 11 | A Magic Box | एक जादुई पिटारा | ours/book | chve111.pdf | 7 games | 12 lessons |
| 3 | hindi | 12 | Everyone’s Own Work | अपना-अपना काम | ours/book | chve112.pdf | 7 games | 9 lessons |
| 3 | hindi | 13 | ‘Timmakka’, Mother of Trees | पेड़ों की अम्मा ‘तिमक्का’ | ours/book | chve113.pdf | 7 games | 13 lessons |
| 3 | hindi | 14 | The Farmer’s Cleverness | किसान की होशियारी | ours/book | chve114.pdf | 7 games | 7 lessons |
| 3 | hindi | 15 | India | भारत | ours/book | chve115.pdf | 7 games | 12 lessons |
| 3 | hindi | 16 | Chandrayaan (A Dialogue) | चंद्रयान (संवाद) | ours/book | chve116.pdf | 7 games | 9 lessons |
| 3 | hindi | 17 | The Talking Cave | बोलने वाली माँद | ours/book | chve117.pdf | 7 games | 13 lessons |
| 3 | hindi | 18 | We Are Many, Yet One | हम अनेक किंतु एक | ours/book | chve118.pdf | 7 games | 11 lessons |
| 3 | english | 1 | Colours | रंग | book/ours | cesa101.pdf | 7 games | 10 lessons |
| 3 | english | 2 | Badal and Moti | बादल और मोती | book/ours | cesa102.pdf | 7 games | 10 lessons |
| 3 | english | 3 | Best Friends | सबसे अच्छे दोस्त | book/ours | cesa103.pdf | 7 games | 9 lessons |
| 3 | english | 4 | Out in the Garden | बगीचे में | book/ours | cesa104.pdf | 7 games | 9 lessons |
| 3 | english | 5 | Talking Toys | बोलते खिलौने | book/ours | cesa105.pdf | 8 games | 11 lessons |
| 3 | english | 6 | Paper Boats | कागज़ की नावें | book/ours | cesa106.pdf | 7 games | 9 lessons |
| 3 | english | 7 | The Big Laddoo | बड़ा लड्डू | book/ours | cesa107.pdf | 7 games | 9 lessons |
| 3 | english | 8 | Thank God! | भगवान का शुक्रिया! | book/ours | cesa108.pdf | 7 games | 10 lessons |
| 3 | english | 9 | Madhu’s Wish | मधु की इच्छा | book/ours | cesa109.pdf | 7 games | 9 lessons |
| 3 | english | 10 | Night | रात | book/ours | cesa110.pdf | 7 games | 8 lessons |
| 3 | english | 11 | Chanda Mama Counts the Stars | चंदा मामा तारे गिनते हैं | book/ours | cesa111.pdf | 7 games | 9 lessons |
| 3 | english | 12 | Chandrayaan | चंद्रयान | book/ours | cesa112.pdf | 7 games | 9 lessons |
| 3 | arts | 1 | Objects in Art | कला एवं वस्तुएँ | book/book | cebu101.pdf / chbu101.pdf | 7 games | 10 lessons |
| 3 | arts | 2 | Plants in Art | कला एवं पेड़-पौधे | book/book | cebu102.pdf / chbu102.pdf | 7 games | 7 lessons |
| 3 | arts | 3 | Animals in Art | कला एवं जीव-जंतु | book/book | cebu103.pdf / chbu103.pdf | 6 games | 7 lessons |
| 3 | arts | 4 | People Around Us | हमारे आस-पास के लोग | book/book | cebu104.pdf / chbu104.pdf | 6 games | 6 lessons |
| 3 | arts | 5 | Festivals, Occasions, and Celebrations | त्यौहार, उत्सव और समारोह | book/book | cebu105.pdf / chbu105.pdf | 6 games | 6 lessons |
| 3 | arts | 6 | Our National Anthem | हमारा राष्ट्रगान | book/book | cebu106.pdf / chbu106.pdf | 6 games | 6 lessons |
| 3 | arts | 7 | Feel the Rhythm ta ka ta ki Ta | लय का अनुभव करें – त क त कि ट | book/book | cebu107.pdf / chbu107.pdf | 6 games | 7 lessons |
| 3 | arts | 8 | Travel Around | विभिन्न गीत गाएँ | book/book | cebu108.pdf / chbu108.pdf | 6 games | 5 lessons |
| 3 | arts | 9 | Musical Instruments | वाद्ययंत्र | book/book | cebu109.pdf / chbu109.pdf | 6 games | 5 lessons |
| 3 | arts | 10 | Celebratory Notes | उत्सव मनाएँ | book/book | cebu110.pdf / chbu110.pdf | 6 games | 7 lessons |
| 3 | arts | 11 | Let us Dance | आइए, नृत्य करें | book/book | cebu111.pdf / chbu111.pdf | 7 games | 11 lessons |
| 3 | arts | 12 | Dance for Joy | आनंद के लिए नृत्य | book/book | cebu112.pdf / chbu112.pdf | 6 games | 8 lessons |
| 3 | arts | 13 | I Play and Dance | आइए, नृत्य करते हुए खेलें | book/book | cebu113.pdf / chbu113.pdf | 7 games | 8 lessons |
| 3 | arts | 14 | Dance with Nature | प्रकृति के साथ नृत्य | book/book | cebu114.pdf / chbu114.pdf | 6 games | 8 lessons |
| 3 | arts | 15 | Explore | आइए, पता लगाएँ | book/book | cebu115.pdf / chbu115.pdf | 6 games | 8 lessons |
| 3 | arts | 16 | Imagine | कल्पना करें | book/book | cebu116.pdf / chbu116.pdf | 6 games | 6 lessons |
| 3 | arts | 17 | Let’s Create | आइए, सृजन करें | book/book | cebu117.pdf / chbu117.pdf | 6 games | 7 lessons |
| 3 | arts | 18 | Look Around | आस-पास देखें | book/book | cebu118.pdf / chbu118.pdf | 6 games | 6 lessons |
| 3 | arts | 19 | Activities | गतिविधियाँ | book/book | cebu119.pdf / chbu119.pdf | 6 games | 6 lessons |
| 3 | arts | 20 | Integrating All Art Forms | कला-विधाओं का एकीकरण | book/book | cebu120.pdf / chbu120.pdf | 6 games | 7 lessons |
| 3 | physical | 1 | Throwing and Catching | फेंकना व लपकना | book/book | ceky101.pdf / chky101.pdf | 6 games | 10 lessons |
| 3 | physical | 2 | Kicking and Receiving | किकिंग और रिसीविंग | book/book | ceky102.pdf / chky102.pdf | 6 games | 9 lessons |
| 3 | physical | 3 | Strike the Ball | हिटिंग (गेंद पर प्रहार) | book/book | ceky103.pdf / chky103.pdf | 6 games | 9 lessons |
| 3 | physical | 4 | Little Steps | नन्हे कदम | book/book | ceky104.pdf / chky104.pdf | 6 games | 10 lessons |
| 3 | physical | 5 | Local and Traditional Games | स्थानीय और परंपरागत खेल | book/book | ceky105.pdf / chky105.pdf | 6 games | 12 lessons |
| 3 | physical | 6 | Yoga for Daily Life | दैनिक जीवन के लिए योग | book/book | ceky106.pdf / chky106.pdf | 6 games | 10 lessons |
| 3 | physical | 7 | Yogic Practices (Yoga Sadhana) | योग का अभ्यास (योग साधना) | book/book | ceky107.pdf / chky107.pdf | 6 games | 14 lessons |
| 4 | maths | 1 | Shapes Around Us | हमारे आस-पास की आकृतियाँ | book/book | demm101.pdf / dhmm101.pdf | 7 games | 17 lessons |
| 4 | maths | 2 | Hide and Seek | लुका-छिपी | book/book | demm102.pdf / dhmm102.pdf | 7 games | 8 lessons |
| 4 | maths | 3 | Patterns Around Us | हमारे चारों ओर पैटर्न (प्रतिरूप) | book/book | demm103.pdf / dhmm103.pdf | 7 games | 8 lessons |
| 4 | maths | 4 | Thousands Around Us | हमारे आस-पास हजार | book/book | demm104.pdf / dhmm104.pdf | 7 games | 11 lessons |
| 4 | maths | 5 | Sharing and Measuring | बाँटना और मापना | book/book | demm105.pdf / dhmm105.pdf | 7 games | 9 lessons |
| 4 | maths | 6 | Measuring Length | लंबाई मापन | book/book | demm106.pdf / dhmm106.pdf | 7 games | 8 lessons |
| 4 | maths | 7 | The Cleanest Village | स्वच्छतम गाँव | book/book | demm107.pdf / dhmm107.pdf | 7 games | 8 lessons |
| 4 | maths | 8 | Weigh It, Pour It | तौलना और उड़ेलना | book/book | demm108.pdf / dhmm108.pdf | 6 games | 14 lessons |
| 4 | maths | 9 | Equal Groups | समान समूह | book/book | demm109.pdf / dhmm109.pdf | 6 games | 16 lessons |
| 4 | maths | 10 | Elephants, Tigers, and Leopards | हाथी, बाघ और तेंदुए | book/book | demm110.pdf / dhmm110.pdf | 6 games | 12 lessons |
| 4 | maths | 11 | Fun with Symmetry | सममिति के साथ आनंद | book/book | demm111.pdf / dhmm111.pdf | 7 games | 8 lessons |
| 4 | maths | 12 | Ticking Clocks and Turning Calendar | टिक-टिक करती घड़ियाँ और बदलते कैलेंडर (तिथिपत्र) | book/book | demm112.pdf / dhmm112.pdf | 6 games | 11 lessons |
| 4 | maths | 13 | The Transport Museum | परिवहन संग्रहालय | book/book | demm113.pdf / dhmm113.pdf | 7 games | 10 lessons |
| 4 | maths | 14 | Data Handling | आँकड़ों का प्रबंधन | book/book | demm114.pdf / dhmm114.pdf | 7 games | 6 lessons |
| 4 | evs | 1 | Living Together | मिलकर साथ रहना | book/book | deev101.pdf / dhev101.pdf | 6 games | 12 lessons |
| 4 | evs | 2 | Exploring Our Neighbourhood | अपने परिवेश को जानना | book/book | deev102.pdf / dhev102.pdf | 6 games | 12 lessons |
| 4 | evs | 3 | Nature Trail | प्रकृति की पाठशाला | book/book | deev103.pdf / dhev103.pdf | 6 games | 12 lessons |
| 4 | evs | 4 | Growing up with Nature | प्रकृति की गोद में | book/book | deev104.pdf / dhev104.pdf | 6 games | 12 lessons |
| 4 | evs | 5 | Food for Health | स्वास्थ्य के लिए भोजन | book/book | deev105.pdf / dhev105.pdf | 6 games | 11 lessons |
| 4 | evs | 6 | Happy and Healthy Living | स्वस्थ रहो, प्रसन्न रहो | book/book | deev106.pdf / dhev106.pdf | 6 games | 11 lessons |
| 4 | evs | 7 | How Things Work | वस्तुएँ कैसे कार्य करती हैं? | book/book | deev107.pdf / dhev107.pdf | 6 games | 8 lessons |
| 4 | evs | 8 | How Things are Made | वस्तुओं का निर्माण | book/book | deev108.pdf / dhev108.pdf | 6 games | 9 lessons |
| 4 | evs | 9 | Different Lands, Different Lives | जैसा देश, वैसा भेष | book/book | deev109.pdf / dhev109.pdf | 6 games | 8 lessons |
| 4 | evs | 10 | Our Sky | हमारा आकाश | book/book | deev110.pdf / dhev110.pdf | 6 games | 11 lessons |
| 4 | hindi | 1 | The Bird’s Song | चिड़िया का गीत | ours/book | dhve101.pdf | 8 games | 16 lessons |
| 4 | hindi | 2 | The Garden Snail | बगीचे का घोंघा | ours/book | dhve102.pdf | 7 games | 13 lessons |
| 4 | hindi | 3 | Neem | नीम | ours/book | dhve103.pdf | 7 games | 15 lessons |
| 4 | hindi | 4 | Our Food | हमारा आहार | ours/book | dhve104.pdf | 7 games | 13 lessons |
| 4 | hindi | 5 | The Sky Fell | आसमान गिरा | ours/book | dhve105.pdf | 7 games | 12 lessons |
| 4 | hindi | 6 | A Letter from Jaipur | जयपुर से पत्र | ours/book | dhve106.pdf | 7 games | 14 lessons |
| 4 | hindi | 7 | Fake Diamonds | नकली हीरे | ours/book | dhve107.pdf | 7 games | 12 lessons |
| 4 | hindi | 8 | Colours of Onam | ओणम के रंग | ours/book | dhve108.pdf | 7 games | 16 lessons |
| 4 | hindi | 9 | The Sweets’ Conference | मिठाइयों का सम्मेलन | ours/book | dhve109.pdf | 7 games | 15 lessons |
| 4 | hindi | 10 | The Camera | कैमरा | ours/book | dhve110.pdf | 7 games | 16 lessons |
| 4 | hindi | 11 | The Magic of a Poem | कविता का कमाल | ours/book | dhve111.pdf | 7 games | 16 lessons |
| 4 | hindi | 12 | Beaten at Chess | शतरंज में मात | ours/book | dhve112.pdf | 7 games | 16 lessons |
| 4 | hindi | 13 | Our Aditya | हमारा आदित्य | ours/book | dhve113.pdf | 7 games | 17 lessons |
| 4 | english | 1 | Together We Can | मिलकर हम कर सकते हैं | book/ours | desa101.pdf | 7 games | 11 lessons |
| 4 | english | 2 | The Tinkling Bells | खनकती घंटियाँ | book/ours | desa102.pdf | 8 games | 12 lessons |
| 4 | english | 3 | Be Smart, Be Safe | समझदार बनो, सुरक्षित रहो | book/ours | desa103.pdf | 7 games | 12 lessons |
| 4 | english | 4 | One Thing at a Time | एक समय में एक काम | book/ours | desa104.pdf | 7 games | 10 lessons |
| 4 | english | 5 | The Old Stag | बूढ़ा हिरन | book/ours | desa105.pdf | 7 games | 10 lessons |
| 4 | english | 6 | Braille | ब्रेल | book/ours | desa106.pdf | 7 games | 9 lessons |
| 4 | english | 7 | Fit Body, Fit Mind, Fit Nation | स्वस्थ तन, स्वस्थ मन, स्वस्थ राष्ट्र | book/ours | desa107.pdf | 6 games | 9 lessons |
| 4 | english | 8 | The Lagori Champions | लगोरी के चैंपियन | book/ours | desa108.pdf | 6 games | 9 lessons |
| 4 | english | 9 | Hekko | हेक्को | book/ours | desa109.pdf | 6 games | 10 lessons |
| 4 | english | 10 | The Swing | झूला | book/ours | desa110.pdf | 6 games | 8 lessons |
| 4 | english | 11 | A Journey to the Magical Mountains | जादुई पहाड़ों की यात्रा | book/ours | desa111.pdf | 6 games | 9 lessons |
| 4 | english | 12 | Maheshwar | महेश्वर | book/ours | desa112.pdf | 6 games | 9 lessons |
| 4 | arts | 1 | Arrangements of Objects | वस्तुओं की व्यवस्था | book/book | debu101.pdf / dhbu101.pdf | 7 games | 11 lessons |
| 4 | arts | 2 | Textures in Nature | प्रकृति में बनावटें | book/book | debu102.pdf / dhbu102.pdf | 6 games | 6 lessons |
| 4 | arts | 3 | Aqua World | जलीय जीवन | book/book | debu103.pdf / dhbu103.pdf | 6 games | 6 lessons |
| 4 | arts | 4 | People in Action | व्यक्तियों द्वारा की जाने वाली गतिविधियाँ | book/book | debu104.pdf / dhbu104.pdf | 6 games | 5 lessons |
| 4 | arts | 5 | Explore! | अन्वेषण! | book/book | debu105.pdf / dhbu105.pdf | 6 games | 5 lessons |
| 4 | arts | 6 | Imagine | कल्पना | book/book | debu106.pdf / dhbu106.pdf | 6 games | 5 lessons |
| 4 | arts | 7 | Let’s Create | आइए सृजन करें | book/book | debu107.pdf / dhbu107.pdf | 6 games | 5 lessons |
| 4 | arts | 8 | Look Around | आस-पास देखें | book/book | debu108.pdf / dhbu108.pdf | 6 games | 5 lessons |
| 4 | arts | 9 | Sing and Play | गाओ और बजाओ | book/book | debu109.pdf / dhbu109.pdf | 6 games | 8 lessons |
| 4 | arts | 10 | Making Music | संगीत बनाना | book/book | debu110.pdf / dhbu110.pdf | 6 games | 7 lessons |
| 4 | arts | 11 | Songs and Stories | गीत और कहानियाँ | book/book | debu111.pdf / dhbu111.pdf | 6 games | 6 lessons |
| 4 | arts | 12 | Think, Feel, Create | सोचें, अनुभव करें, सृजन करें | book/book | debu112.pdf / dhbu112.pdf | 6 games | 6 lessons |
| 4 | arts | 13 | Sounds and Instruments | ध्वनियाँ और वाद्ययंत्र | book/book | debu113.pdf / dhbu113.pdf | 6 games | 7 lessons |
| 4 | arts | 14 | My Body in Dance | मेरा शरीर और नृत्य | book/book | debu114.pdf / dhbu114.pdf | 6 games | 6 lessons |
| 4 | arts | 15 | My Dance Tells Stories | कहानियाँ कहता मेरा नृत्य | book/book | debu115.pdf / dhbu115.pdf | 6 games | 5 lessons |
| 4 | arts | 16 | Creating My Dance | मेरी नृत्य रचना | book/book | debu116.pdf / dhbu116.pdf | 6 games | 5 lessons |
| 4 | arts | 17 | Emotion and Expression in Dance | नृत्य में भाव और अभिव्यक्ति | book/book | debu117.pdf / dhbu117.pdf | 6 games | 4 lessons |
| 4 | arts | 18 | Dances Around Me | नृत्य मेरे आस-पास | book/book | debu118.pdf / dhbu118.pdf | 6 games | 4 lessons |
| 4 | physical | 1 | Basic Motor Movements | आधारभूत गत्यात्मक क्रियाएँ | book/book | deky101.pdf / dhky101.pdf | 6 games | 31 lessons |
| 4 | physical | 2 | Local and Traditional Games | स्थानीय एवं पारंपरिक खेल | book/book | deky102.pdf / dhky102.pdf | 6 games | 13 lessons |
| 4 | physical | 3 | Yoga | योग | book/book | deky103.pdf / dhky103.pdf | 6 games | 30 lessons |
| 5 | maths | 1 | We the Travellers — I | हम हैं यात्री – 1 | book/book | eemm101.pdf / ehmm101.pdf | 8 games | 15 lessons |
| 5 | maths | 2 | Fractions | भिन्न | book/book | eemm102.pdf / ehmm102.pdf | 8 games | 11 lessons |
| 5 | maths | 3 | Angles as Turns | घुमाव के रूप में कोण | book/book | eemm103.pdf / ehmm103.pdf | 8 games | 6 lessons |
| 5 | maths | 4 | We the Travellers — II | हम हैं यात्री – 2 | book/book | eemm104.pdf / ehmm104.pdf | 8 games | 10 lessons |
| 5 | maths | 5 | Far and Near | दूर और पास | book/book | eemm105.pdf / ehmm105.pdf | 8 games | 11 lessons |
| 5 | maths | 6 | The Dairy Farm | दुग्धशाला (डेयरी फार्म) | book/book | eemm106.pdf / ehmm106.pdf | 9 games | 9 lessons |
| 5 | maths | 7 | Shapes and Patterns | आकार और प्रतिरूप | book/book | eemm107.pdf / ehmm107.pdf | 6 games | 7 lessons |
| 5 | maths | 8 | Weight and Capacity | भार और धारिता | book/book | eemm108.pdf / ehmm108.pdf | 10 games | 10 lessons |
| 5 | maths | 9 | Coconut Farm | नारियल का खेत | book/book | eemm109.pdf / ehmm109.pdf | 9 games | 14 lessons |
| 5 | maths | 10 | Symmetrical Designs | सममितीय अभिकल्पनाएँ | book/book | eemm110.pdf / ehmm110.pdf | 7 games | 8 lessons |
| 5 | maths | 11 | Grandmother’s Quilt | दादी माँ की रजाई | book/book | eemm111.pdf / ehmm111.pdf | 7 games | 8 lessons |
| 5 | maths | 12 | Racing Seconds | दौड़ते सेकंड | book/book | eemm112.pdf / ehmm112.pdf | 7 games | 8 lessons |
| 5 | maths | 13 | Animal Jumps | जानवरों की छलाँग | book/book | eemm113.pdf / ehmm113.pdf | 7 games | 8 lessons |
| 5 | maths | 14 | Maps and Locations | मानचित्र और अवस्थितियाँ | book/book | eemm114.pdf / ehmm114.pdf | 7 games | 6 lessons |
| 5 | maths | 15 | Data Through Pictures | चित्रों के माध्यम से आँकड़े | book/book | eemm115.pdf / ehmm115.pdf | 7 games | 7 lessons |
| 5 | evs | 1 | Water — The Essence of Life | जल — जीवन का आधार | book/book | eeev101.pdf / ehev101.pdf | 6 games | 15 lessons |
| 5 | evs | 2 | Journey of a River | एक नदी की यात्रा | book/book | eeev102.pdf / ehev102.pdf | 6 games | 14 lessons |
| 5 | evs | 3 | The Mystery of Food | भोजन का रहस्य | book/book | eeev103.pdf / ehev103.pdf | 6 games | 15 lessons |
| 5 | evs | 4 | Our School — A Happy Place | हमारा विद्यालय — एक आनंदमय स्थान | book/book | eeev104.pdf / ehev104.pdf | 6 games | 13 lessons |
| 5 | evs | 5 | Our Vibrant Country | हमारा जीवंत देश | book/book | eeev105.pdf / ehev105.pdf | 6 games | 14 lessons |
| 5 | evs | 6 | Some Unique Places | कुछ अनूठे स्थान | book/book | eeev106.pdf / ehev106.pdf | 6 games | 13 lessons |
| 5 | evs | 7 | Energy — How Things Work | ऊर्जा — वस्तुएँ कैसे कार्य करती हैं? | book/book | eeev107.pdf / ehev107.pdf | 6 games | 13 lessons |
| 5 | evs | 8 | Clothes — How Things are Made | वस्त्र — वस्तुएँ कैसे निर्मित होती हैं? | book/book | eeev108.pdf / ehev108.pdf | 6 games | 13 lessons |
| 5 | evs | 9 | Rhythms of Nature | प्रकृति की लय | book/book | eeev109.pdf / ehev109.pdf | 6 games | 13 lessons |
| 5 | evs | 10 | Earth — Our Shared Home | पृथ्वी — हम सबका घर | book/book | eeev110.pdf / ehev110.pdf | 6 games | 12 lessons |
| 5 | hindi | 1 | The Sunbeam | किरन | ours/book | ehve101.pdf | 7 games | 14 lessons |
| 5 | hindi | 2 | The Seat of Justice | न्याय की कुर्सी | ours/book | ehve102.pdf | 7 games | 15 lessons |
| 5 | hindi | 3 | The Moon’s Kurta | चाँद का कुरता | ours/book | ehve103.pdf | 7 games | 15 lessons |
| 5 | hindi | 4 | Sangken | साङकेन | ours/book | ehve104.pdf | 7 games | 18 lessons |
| 5 | hindi | 5 | Sundariya | सुंदरिया | ours/book | ehve105.pdf | 7 games | 16 lessons |
| 5 | hindi | 6 | The Clever Painter | चतुर चित्रकार | ours/book | ehve106.pdf | 7 games | 17 lessons |
| 5 | hindi | 7 | My Childhood | मेरा बचपन | ours/book | ehve107.pdf | 7 games | 15 lessons |
| 5 | hindi | 8 | A Trip to Kaziranga National Park | काजीरंगा राष्ट्रीय उद्यान की यात्रा | ours/book | ehve108.pdf | 7 games | 16 lessons |
| 5 | hindi | 9 | Justice | न्याय | ours/book | ehve109.pdf | 7 games | 17 lessons |
| 5 | hindi | 10 | The Three Fish | तीन मछलियाँ | ours/book | ehve110.pdf | 7 games | 16 lessons |
| 5 | hindi | 11 | Our Temples of Art | हमारे ये कलामंदिर | ours/book | ehve111.pdf | 7 games | 17 lessons |
| 5 | hindi | 12 | The Story of the Ganga | गंगा की कहानी | ours/book | ehve112.pdf | 7 games | 16 lessons |
| 5 | english | 1 | Papa’s Spectacles | पापा का चश्मा | book/ours | eesa101.pdf | 9 games | 13 lessons |
| 5 | english | 2 | Gone with the Scooter | स्कूटर के साथ गायब | book/ours | eesa102.pdf | 7 games | 14 lessons |
| 5 | english | 3 | The Rainbow | इंद्रधनुष | book/ours | eesa103.pdf | 7 games | 13 lessons |
| 5 | english | 4 | The Wise Parrot | बुद्धिमान तोता | book/ours | eesa104.pdf | 7 games | 13 lessons |
| 5 | english | 5 | The Frog | मेंढक | book/ours | eesa105.pdf | 7 games | 11 lessons |
| 5 | english | 6 | What a Tank! | क्या टंकी है! | book/ours | eesa106.pdf | 7 games | 11 lessons |
| 5 | english | 7 | Gilli Danda | गिल्ली डंडा | book/ours | eesa107.pdf | 6 games | 12 lessons |
| 5 | english | 8 | The Decision of the Panchayat | पंचायत का फ़ैसला | book/ours | eesa108.pdf | 7 games | 11 lessons |
| 5 | english | 9 | Vocation | व्यवसाय | book/ours | eesa109.pdf | 7 games | 11 lessons |
| 5 | english | 10 | Glass Bangles | काँच की चूड़ियाँ | book/ours | eesa110.pdf | 6 games | 11 lessons |
| 5 | arts | 1 | Objects on the Move | गतिशील वस्तुएँ | book/book | eebu101.pdf / ehbu101.pdf | 6 games | 8 lessons |
| 5 | arts | 2 | Peeping Out of the Window | झरोखे से | book/book | eebu102.pdf / ehbu102.pdf | 6 games | 9 lessons |
| 5 | arts | 3 | Picturing Stories | कथाओं का चित्रांकन | book/book | eebu103.pdf / ehbu103.pdf | 6 games | 10 lessons |
| 5 | arts | 4 | Imaginary Beings | काल्पनिक जीव | book/book | eebu104.pdf / ehbu104.pdf | 6 games | 6 lessons |
| 5 | arts | 5 | Spreading the Message | संदेश का प्रचार-प्रसार | book/book | eebu105.pdf / ehbu105.pdf | 6 games | 8 lessons |
| 5 | arts | 6 | Create a Scene | दृश्य की परिकल्पना | book/book | eebu106.pdf / ehbu106.pdf | 6 games | 9 lessons |
| 5 | arts | 7 | Stitch it for a Story | इसे एक कहानी का रूप दें | book/book | eebu107.pdf / ehbu107.pdf | 6 games | 7 lessons |
| 5 | arts | 8 | Time, Team, Technique | समय, समूह और तकनीक | book/book | eebu108.pdf / ehbu108.pdf | 6 games | 8 lessons |
| 5 | arts | 9 | View and Review | देखें और समीक्षा करें | book/book | eebu109.pdf / ehbu109.pdf | 6 games | 8 lessons |
| 5 | arts | 10 | Sing and Play | गायन एवं वादन | book/book | eebu110.pdf / ehbu110.pdf | 6 games | 7 lessons |
| 5 | arts | 11 | Music Around Me | कण-कण में संगीत | book/book | eebu111.pdf / ehbu111.pdf | 6 games | 6 lessons |
| 5 | arts | 12 | Sounds and Instruments | ध्वनियाँ एवं वाद्ययंत्र | book/book | eebu112.pdf / ehbu112.pdf | 6 games | 6 lessons |
| 5 | arts | 13 | Building Blocks | स्वर-संरचना | book/book | eebu113.pdf / ehbu113.pdf | 6 games | 7 lessons |
| 5 | arts | 14 | Ideas and Inspiration | विचार और प्रेरणा | book/book | eebu114.pdf / ehbu114.pdf | 6 games | 6 lessons |
| 5 | arts | 15 | My Everyday Activities in Modes of Dance | नृत्य के विभिन्न रंगों में मेरी दिनचर्या | book/book | eebu115.pdf / ehbu115.pdf | 6 games | 6 lessons |
| 5 | arts | 16 | Dancing with Rhythm and Tempos | लय के साथ नृत्य | book/book | eebu116.pdf / ehbu116.pdf | 6 games | 6 lessons |
| 5 | arts | 17 | Dances of My Nation | राष्ट्रीय नृत्य | book/book | eebu117.pdf / ehbu117.pdf | 6 games | 6 lessons |
| 5 | arts | 18 | My Dance Expresses Emotions and Narrates Stories | नृत्य द्वारा भावाभिव्यक्ति एवं कथावाचन | book/book | eebu118.pdf / ehbu118.pdf | 6 games | 6 lessons |
| 5 | arts | 19 | My Dance and Your Dance | अपना एवं दूसरों का नृत्य | book/book | eebu119.pdf / ehbu119.pdf | 6 games | 6 lessons |
| 5 | physical | 1 | Basic Motor Movements | आधारभूत गत्यात्मक क्रियाएँ | book/ours | eeky101.pdf | 6 games | 33 lessons |
| 5 | physical | 2 | Local and Traditional Games | स्थानीय एवं पारंपरिक खेल | book/ours | eeky102.pdf | 6 games | 13 lessons |
| 5 | physical | 3 | Yoga | योग | book/ours | eeky103.pdf | 6 games | 35 lessons |


## Doubts

For the user and a Hindi-literate Deaf educator. None blocks the work.

**Choices of ours to confirm**

- The age limits (Decision 7) are a guess. Watch a few children of 6 to 10 play before tightening or loosening them.
- Every Hindi line, including the Hindi chapter titles we translated ("ours" in the table), is a draft.
- `evs` (app) versus `world` (Signs Library): two names for one subject. Renaming the library key would need the
  content pipeline and a library rebuild; mapping was cheaper.
- Arts (Bansuri) and Physical Education (Khel Yoga) are about doing: singing, drawing, playing, yoga. Picture lessons
  and games can teach the ideas and words in them, not the doing. Authors should say in their report where a chapter
  gave little to work with.
- Language books (Mridang, Santoor, Sarangi, Veena, and Hindi in general) teach reading. Games for them are about
  the story's facts and words, as in Class 6; English games may keep English sentences in their Hindi text.

**From reading the books' contents pages** (where a title or translation needed judgement)

- Class 1 hindi (Sarangi) ch 1, 5, 8, 19: besides the numbered lesson, each file also holds one unnumbered starred piece marked 'for reading only' in the contents (चंदा मामा दूर के, मुर्गा बोला कुकड़ू-कूँ, कबरी झबरी बकरी, अक्षर गीत). I used the numbered lesson's title, not the unit theme, and listed the extra piece in note. In ch 5 the starred song comes first in the file (p. 25), before मिठाई (p. 28).
- Class 1 hindi (Sarangi) ch 10: 'झूलम-झूली' is a playful rhyming word (from झूला, swing) with no clean English equivalent, so the English title is the transliteration 'Jhoolam-Jhooli'.
- Class 1 hindi (Sarangi) ch 17: हवा can be 'The Wind' or 'Air'. I chose 'The Wind' because the poem is about moving air.
- Class 1 maths ch 12 (Hindi): pdftotext dropped 'रु' ('(पये और पैसे)'). Confirmed from the PDF contents page as '(रुपये और पैसे)'.
- Class 1 maths ch 13: the file also contains the end-of-book Puzzles / पहेलियाँ section, which the contents page lists separately without a number.
- Class 2 hindi ch 7, 17, 19, 21, 26: each file also holds a starred ‘read only’ piece (नटखट दिवाकर, उठो उठो, खेल सन्ध्या, डरो मत!, फिर फुर्र!) besides its numbered lesson. I used the numbered lesson’s title, not the unit theme, because the starred pieces are extras the contents marks as read-only. The extras are listed in note. Switch to unit themes if the app should treat these files as multi-lesson.
- Class 2 hindi ch 6: ‘चींटा’ is the masculine/large form of ‘ant’ (a big black ant); translated simply as ‘The Ant’.
- Class 2 hindi ch 23/24: ‘चंदा मामा’ translated as ‘Uncle Moon’ (literal sense of the Hindi nickname); could be left as ‘Chanda Mama’.
- Class 2 maths ch 5: the Hindi-medium contents has no bracketed topic, while the English one has ‘(Orientations of a line)’. Checked on the PDF page, so the hi title has no topic.
- Class 2 maths ch 11: file 111 (both media) also contains the end-of-book Puzzles / पहेलियाँ section.
- Class 3 english ch 8: contents page prints 'Thank God' (no '!'), the chapter opener and the story print 'Thank God!'; used 'Thank God!'.
- Class 3 physical ch 2 (hi): contents page prints 'किकिंग और रिसीविंग', the chapter opener prints 'किकिंग व रिसीविंग'; used the contents wording.
- Class 3 physical ch 3: the media differ in meaning-level wording ('Strike the Ball' vs 'हिटिंग (गेंद पर प्रहार)'); each book's own title kept.
- Class 3 arts (hi) ch 1-19: the extracted chapter text is in a legacy (non-Unicode) font and unreadable, and the Hindi chapter PDFs are not on disk; Hindi titles come from the Hindi contents page (checked on the PDF image) and file-to-chapter mapping was confirmed by page numbers only, not by the chapter openers.
- Class 3 arts ch 8: media differ ('Travel Around' vs 'विभिन्न गीत गाएँ' = 'Sing Different Songs'); each book's own title kept.
- Class 3 arts book name: English book prints 'Bansuri – I' / 'Bansuri–I' (the catalog says 'Bansuri I'); Hindi prints 'बाँसुरी-1'. Used 'Bansuri – I'.
- Class 3 hindi ch 4, 12, 13, 15: English titles are judgment-call translations ('Baya, Our Bird Queen!', 'Everyone’s Own Work', '‘Timmakka’, Mother of Trees', 'India' for 'भारत').
- Class 4 maths ch 3: contents page prints ‘Pattern Around Us’ but the chapter page (checked in the PDF) prints ‘Patterns Around Us’; used the chapter page.
- Class 4 maths book name: the catalog says ‘Math-Mela’ (its folder name) but the book prints ‘Maths Mela’ (cover, ISBN line, foreword); used ‘Maths Mela’.
- Class 4 maths ch 8: contents prints ‘Weigh it, Pour it’, chapter page ‘Weigh It, Pour It’; capitalisation only.
- Class 4 physical ch 2: file is Unit 2 ‘Our Games’ / ‘हमारे खेल’ with a single lesson (Ch 5), so the lesson title ‘Local and Traditional Games’ was used (a unit with a single lesson takes that lesson's title); switch to the unit name if all three Khel Yoga entries should be unit names.
- Class 4 physical ch 3: unit name is just ‘Yoga’ / ‘योग’ as printed; it may look thin as a chapter title.
- Class 4 english: Hindi titles are translations; ‘The Old Stag’ rendered as ‘बूढ़ा हिरन’ (stag = male deer; ‘बूढ़ा बारहसिंगा’ is the more literal option).
- Class 4 hindi: English titles are translations; ch 12 ‘शतरंज में मात’ could also be ‘Checkmate’; ch 13 ‘हमारा आदित्य’ kept as ‘Our Aditya’ (Aditya = the Sun, lesson is about the Sun / Aditya-L1).
- Class 4 evs: PDF folder is spelled ‘Our Wonderous World’ but the book prints ‘Our Wondrous World’; used the printed spelling.
- Class 5 maths book name: the catalog says ‘Math-Mela’ (its folder name) but the book prints ‘Maths Mela’ (cover, ISBN line); used ‘Maths Mela’.
- Class 5 maths ch 14: contents prints ‘Maps and Locations’, chapter page ‘Maps And Locations’; capitalisation only, used the contents form.
- Class 5 physical ch 2: file is Unit 2 ‘Our Games’ / ‘हमारे खेल’ with a single lesson (Ch 5), so the lesson title ‘Local and Traditional Games’ was used (a unit with a single lesson takes that lesson's title); switch to the unit name if all three Khel Yoga entries should be unit names.
- Class 5 physical ch 3: unit name is just ‘Yoga’ / ‘योग’ as printed; it may look thin as a chapter title.
- Class 5 physical: no Hindi-medium edition, so Hindi titles are marked translation but reuse the Class 4 Hindi Khel Yoga terms; lesson ‘Strike the Object’ (Class 4 had ‘Strike the Shuttlecock’) has no printed Hindi, translated as ‘वस्तु पर प्रहार करना’ in the note.
- Class 5 hindi ch 1: ‘किरन’ is a personified sunbeam, translated ‘The Sunbeam’; could also be left as the name ‘Kiran’.
- Class 5 hindi ch 4 and 5: ‘साङकेन’ (a festival) and ‘सुंदरिया’ (a cow’s name) are proper nouns, so the English is a transliteration (‘Sangken’, ‘Sundariya’); spelling ‘साङकेन’ confirmed in the PDF contents page.
- Class 5 hindi: files 1, 3, 4, 5, 6, 8 and 12 also hold an unnumbered supplementary reading; titles use only the numbered lesson, the extra piece is listed in note.
- Class 5 english ch 6 ‘What a Tank!’ (about house water tanks) translated ‘क्या टंकी है!’; ch 9 ‘Vocation’ (poem about jobs a child dreams of) translated ‘व्यवसाय’, ‘पेशा’ is an alternative.
- Class 5 english/hindi book names: Santoor and Veena have no counterpart-language edition, so ‘संतूर’ and ‘Veena’ are transliterations.

**From the content authors** (one block per book or part, added as each is merged)

- *Class 1 English (Mridang), ch 1–9.*
  - All Hindi is the author's own draft.
  - Songs and animal calls depend on sound. They are shown as written words or pictures (lightning for "I hear
    thunder"). It is unclear whether written calls mean anything to a Deaf child.
  - Some pictures exist only in the PDF: the ch 3 forest, and the ch 8 umbrella story and monsoon picture. The author
    drew their own versions. The ch 8 story was recalled from a first look at the PDF, so check it against the book.
  - Colour cannot be drawn reliably, because role colours change with the theme (green turns yellow in high
    contrast). So the colour lessons in ch 5, 6 and 9 (rainbow, flag) name each colour in words or use well-known
    pairs such as "sun = yellow".
  - Left out: folding crafts (paper hat, cat mask), colouring, outdoor watching (sky, clouds) and opinion-only
    questions.
- *Class 1 Hindi (Sarangi), ch 1–10.*
  - Hindi to check:
    - letter-shape descriptions (for example "ऊ = उ with an extra tail");
    - the matra rule wording ("म becomes मी");
    - our short meanings: बोरा "बड़ा थैला", मचान "खेत में ऊँचा चबूतरा", सुराही "पानी का मटका";
    - whether सराही is a real word (used only as the book's step to सुराही);
    - the book spells the game both छुप्पम-छुप्पी and छुपन-छुपाई.
  - Facts that are ours, not the book's: why a machan stands in a field; the roti chain (grow, cut, grind, knead,
    cook, plate); our readings of wordless picture stories; the hidden-object and leaf counts.
  - Every sound task (rhyme by ear, read aloud) was dropped or turned into a letter-shape or picture task.
- *Class 2 Maths (Joyful Mathematics), ch 1–11.*
  - Some numbers are read from book pictures, not printed in the text: Gargi's times from the clock faces (ch 9),
    ride prices ₹10, ₹20 and ₹15 from the coins under each ride (ch 10), and the colour and picnic counts (ch 11).
  - The English and Hindi books put Shivratri in different seasons, and the Hindi book adds Diwali (ch 9). Only
    festivals both books agree on are used.
  - Hindi with no book source: colour and item names (ch 10); गोला for circle (ch 11), which may need to be वृत्त.
    Two desk names in ch 9 follow the Hindi book (अंजली, हीती).
  - Skipped: the transport and games charts in ch 11 (only "on foot 8" is printed, so invented counts would look like
    the book's); rectangles on the 3×3 dots (no printed answer: 9, or 10 if the tilted square counts); "how long does
    it take" items with no clear answer (ch 9).
- *Class 3 Maths (Maths Mela), ch 1–7.*
  - The books differ on ch 7 p. 105: the English has 127 pebbles shared by 3, the Hindi 129 shells. Neither is used.
    In ch 7 the Hindi book also renames Roro and Toto (राम, मोनू). We keep रोरो and टोटो in both languages.
  - Hindi words not found in the book (its text dump is garbled): मंज़िल for "floor", मिलने के बिंदु for Mithu's
    stick "crossings". Ch 6 uses the book's सैकड़े for hundreds, but ch 3 still says सौ in its H/T/O labels; make
    them one.
  - Not printed, so skipped: Gopal's skip number (p. 97) and the ch 6 "who am I" riddles other than 159. Ch 7 p. 94
    counts the chicks in twos; the book's picture may be counting legs.
  - Sign chips 'house' and 'opposite' are not in the library, so they were dropped or replaced.

- *Class 1 Hindi (Sarangi), ch 11–19.*
  - Hindi to check: our glosses (जुगत = तरकीब, "मन में नहीं समाये फूले" = so happy the joy will not fit, बेलन = "रोटी
    बेलने की लकड़ी"); our retold lines such as "बच्चे को अपना परिवार भी प्यारा है"; the letter-shape cues ("ठ गोल और
    बंद है, ट खुला है", and the य/व/ष cue), which are a teacher's simplification. Matras are shown on a dotted circle
    (◌ु, ◌ू); check that it renders with Android fonts.
  - Facts that are ours: the number of bags (from the p. 67 picture), the example foods for each way of cooking, the
    four toys at the fair, the scene around मुन्नी (p. 96), the poster scenes (p. 101), and the usual thirsty-crow
    story for the p. 106 pictures. Ch 14 never shows how the hen crossed, because the book does not say.
  - Rhyme and "first sound" tasks are taught as matching written endings and first letters. The कौन परिंदा poem (bird
    calls) and the long अक्षर गीत were left out.
  - Ch 17 has fewer than six library signs, so it has no automatic sign game.
- *Class 2 English (Mridang), ch 1–13.*
  - Hindi to check: transliterations (ट्राइसाइकिल, व्हीलचेयर), "pan" = कड़ाही, trot = "दुलकी चाल चलना", आवा kept for
    Onshangla's word for mother (ch 4).
  - Teaching choices to check: sound words such as caw and quack are kept as written words matched to pictures (ch 9);
    "write it, fingerspell it, or use your name sign" was added for ISL users (ch 9); the ch 10 note on skin tones
    became "Only fair people are beautiful: false"; ch 13 adds "Indian Sign Language is a language too".
  - Book doubts: ch 12 pairs "deeds of" with "kindness" in an exercise while the poem says "acts of kindness", and we
    follow the poem; ch 6 treats cars and trains as not seen on Ravi's way, though a main road would have cars.
  - Not drawn on purpose: an India map (ch 13). Skipped: the home address page (ch 7, privacy), listening tasks, and
    personal or open talk. The bicycle is drawn gold because the kit has no red (see item 9 below).

- *Class 3 EVS (Our Wondrous World), ch 1–12.*
  - The English and Hindi books differ in many small ways, and each choice is listed in the author's notes. Examples:
    sugar from sugarcane in English, गुड़ in Hindi (ch 4, kept different on purpose); camels in English, camels and
    goats in Hindi (ch 5); "one of the first" waste-free villages in English, "the first" in Hindi (ch 12, we follow
    the English in both).
  - Hindi to check: शरद for winter (the Hindi book's word; many readers expect शीत or सर्दी); festival spellings
    (सद्या, होलिगे, उगादि, ईद-उल-फ़ित्र); "पानी का डिब्बा" for a watering can (perhaps झारा).
  - One book claim was dropped: Rafflesia "seen in Mizoram" (it grows in South-East Asia). The lesson keeps "biggest
    flower, as big as an umbrella".
  - Answers the book does not print were filled with common knowledge and are marked as ours in the notes:
    festival foods, tastes of foods, leg counts, indoor and outdoor games, and the clear waste-bin items.
  - The kit has no blue, so water is drawn in the kit's water colour and the blue dustbin is grey with a band and
    the label "Blue bin" (see item 9).
  - Skipped: questions about the learner's own family, home or relatives; going outside to observe; drawing and
    hands-on tasks; sound activities (Orchestra).

- *Class 1 Maths (Joyful Mathematics), ch 1–13.*
  - Numbers read from book pictures: the ₹10 toy in ch 12 looks like sticks and is read as flutes (बाँसुरी); the ch 13
    flower counts cannot be read from the picture, so the counts are ours, and "4 elephants" counts the small one on
    top.
  - Colour: the kit has no red, blue or purple, so each ch 13 flower colour has its own flower shape plus the colour
    word, and the ch 1 red bogie is drawn gold with the label "red" (see item 9).
  - The book misprints "29 Twenty one" on p. 89 (ch 8); our content uses the right pairing.
  - Hindi words that are ours, not the book's: थाली (tray), क्रेट, पैकेट, बड़ा झूला, and oblique plurals such as गाड़ियों
    before से.
  - Skipped in the ch 13 puzzles: the log illusion (ambiguous on purpose), the word search (spelling, not maths), the
    4×4 object grid (same idea as an earlier puzzle), mirror numbers (the text renderer cannot flip digits), pot
    pieces and shadow match (need detailed art), and hexagons (same skill as Gillu's sort). Project work is skipped in
    every chapter.

- *Class 2 Hindi (Sarangi), ch 1–9.*
  - Colour (ch 8, 9): the kit has no red, yellow or blue, and high contrast swaps colours, so each colour word is tied
    to one object (लाल टमाटर, पीला सूरज, नीला आसमान, हरा पत्ता, बैंगनी बैंगन) and nothing asks the child to see a colour.
    Please confirm this approach (see item 9).
  - The ch 9 odd-one-out reasons are ours, because the book gives none (a fish lives in water; लड्डू is eaten while
    the others are drunk).
  - Hindi to check: our glosses, such as "खुशी से फूल गए" = bursting with joy; सफ़ेद added as a colour word without ा
    (ch 8).
  - Ch 7's starred extra piece (नटखट दिवाकर) is covered lightly.
  - Signs missing from the library: caterpillar, bee, earthworm, brinjal, peacock feather, pillow.

- *Class 2 Hindi (Sarangi), ch 10–18.*
  - Sound words in the book (टर्र-टर्र, सन-सन, the lion's roar and the mouse's squeak) are taught as written words
    matched to pictures. Ch 17's "do ढ ड ड़ द sound different?" became a letter-shape task (the dot under ड़, the curl
    in ढ).
  - Lists that are ours, not the book's: crops, warm clothes, paratha and lassi items, games played alone, in pairs
    and in groups; riddle answer 2 is आसमान. Some short meanings in the match games need a Hindi teacher's look.
  - Pictures that are ours: the bullock in ch 15 is the kit's cow with the label बैल (no ox drawing); in ch 13 the
    children with a hearing aid and with glasses are our own drawing, because the poster does not say which child is
    which.
  - Ch 18's pictures were committed without a visual check, because usage was running out. Look at them first.
- *Class 3 Maths (Maths Mela), ch 8–14.*
  - Skipped in ch 14: p. 185 Let us Explore Q2 (4 red and 3 blue boxes mirrored works only if a box sits on the mirror
    line), the giant-wheel guessing game and the maze (both need a large picture close to tracing the book's).
  - Hindi: सममित is used where the book says सममितीय (both are correct); "2वें छेद" for "2nd hole".
  - The ch 14 loudspeaker announcement about the missing grandparents is shown as a notice-board message.
  - Page-level doubts for ch 8 to 13 are in the author's notes.
  - Two copies of the Maths Mela games helpers now exist (`melaGames.ts` for ch 1–7, `ch8to14-games.ts` for ch 8–14,
    with the same names). Merge them into one file.

- *Class 3 Hindi (Veena), ch 1–9.*
  - Ch 7: the word chain takes a word's last syllable and skips half letters, so रस्सी ends in सी; please check this
    rule. The game-hunt grid is ours, not the book's.
  - Ch 8: the preview font draws a lone भ oddly (words containing भ look fine); check it on a device. The coded
    sentence ("मगरमच्छ बलुत सूखा लै।") is ours.
  - Ch 9: the kit has no red, so बुरांस's red is given only in words (see item 9). क्रिसमस was chosen as the हेमंत
    festival; the book leaves it open.
  - Signs missing from the library: jackal, tail, stamp, jaggery, comma, full stop, bee, money.

- *Class 4 Maths (Maths Mela), ch 1–7.*
  - Numbers taken only from the book's pictures: ch 6's bus (15 m) and cricket bat (1 m), Ashwin's broken scale
    (8 to 14 and 16 to 12), and ch 3's four unreadable coins (taken as ₹1 each). Check these against the printed book.
  - Ch 6 asks what two stacked ostriches equal ("the height of ___"); the book probably means the giraffe, but it
    was taught as 6 m, the crocodile's length. Please confirm.
  - Some Hindi is ours, not the book's: the सै / द / इ column heads, book titles, क्यारी, परत, बिस्कुट.
  - Ch 5 "Sharing and Measuring" covers fractions only; it has no length work. Ch 6's dot-grid shapes are ours,
    except the book's labelled 10 cm example.
  - Signs missing from the library: whole, fold, rope, boundary, breadth, money, rupee, buy, vegetable, fruit,
    estimate, difference.

- *Class 3 English (Santoor), ch 1–12.*
  - a/an: the book teaches it by sound; the lessons use the first-letter rule (a, e, i, o, u take "an") because
    learners work from the written word. Teachers should add exceptions such as "an hour".
  - Sound tasks made visual: blends, listening lists, hiccups and wind chimes. Each change is in the author's notes
    and needs a teacher review.
  - Colours are named in words (wet/dry bins, red/yellow paper bits) because the kit has no true colours (item 9).
  - About 75 words have no sign video yet (for example palace, hiccups, tears, brother, week). Some step sign lists
    name them; those steps show no video until the signs are added.

- *Class 4 EVS (Our Wondrous World), ch 1–10.*
  - All Hindi is a draft for a Hindi-literate Deaf educator to review: for example 'अभिनंदन पत्र' (greeting card),
    the Hindi 5R names in ch 8, and 'धूपघड़ी' (sundial) and 'पंचांग' (calendar) in ch 10. Ch 9's book prints
    Ritika as 'ॠतिका', which looks like a font slip, so the lessons use 'ऋतिका'.
  - Answers that are the author's judgement, not printed in the book: which R fits Maya, Sara and Kabir (ch 8;
    the book answers only the cloth-bag row), the float/sink results (ch 7), and shadow directions read from the
    book's pictures (ch 10).
  - Facts taken only from pictures or teacher notes: the grain journey (ch 6), Odissi dance and Sambalpuri saree
    from Chandni's scrapbook (ch 9), and Saptarshi from a teacher note (ch 10).
  - Ch 10 draws East on the left. Chhath Puja, Karva Chauth and Pongal are left out because the book gives no Sun
    or Moon fact for them.

- *Class 4 Maths (Maths Mela), ch 8–14.*
  - Ch 14 numbers read from pictures only; re-count against the print: golas 8/5/7/10; Rohan's figures, boys
    4/4/3/6 and girls 4/1/4/4; Bal Mela chaats 7/12/9 and sandwiches 12/16/18.
  - Ch 14 asks "Which colour did girls eat the most?" (p. 207), but the picture shows a three-way tie (4 each). It
    is taught as a tie, and only the boys' question is asked. The chess and cricket numbers are an example class,
    labelled as such, because the book asks each class to collect its own.
  - Ch 13's vehicle table (p. 202) has "15 sleeper coaches = 864", which cannot work (864 ÷ 15 is not whole); that
    row is left out. The Punjab Mail age differs between books ("106 years" vs "100 से अधिक") and is not used.
  - Book differences in earlier chapters: Chotu's year (2019 in English, 2024 in Hindi), the doctor's hours read
    from a picture, and Raghu's 07:07 misprint. Each language keeps its own book's names (Bujji/भुवन,
    Balu/बलदेव, Sansu/सिद्धार्थ). Hindi terms such as मिलान चिह्न, तिकोनी फ्रॉक and कुंजी are ours; all Hindi
    needs an educator's review.

- *Class 5 Maths (Maths Mela), ch 1–8.*
  - Ch 8: the ticks on Anu's weight list (almirah 40 g, sofa 30 g and fridge 50 g marked wrong) are the author's
    reading; the book leaves them to the learner. The book's six scale readings are picture-only, so the lessons use
    their own dial readings. One milligram comparison differs between the English and Hindi books and is left out.
  - Ch 7: अष्टभुज (octagon) is our word. The name-the-shape quiz avoids wrong options that also fit (a square is
    also a rectangle, rhombus, parallelogram and kite). Tanu's 7-shape row puzzle is skipped because its clues
    allow more than one answer.
  - Ch 5: the race-count rule and the statue heights come only from the book's picture. Ch 6: the king's reward
    story needs a teacher's reading. Ch 5 had a fix commit: the km/m double number line's "×1,000" arrow pointed
    the wrong way.

- *Class 4 English (Santoor), ch 1–12.*
  - Ch 8: the story says Deepa took the first shot, but exercise E says Nidhi; the lessons follow the story.
  - Ch 12: the book lists sing and king among the silent-g words to check; the lessons treat their g as spoken.
  - Facts from general knowledge, not the book, to be checked: Santosh Yadav climbed Everest in 1992 and 1993; the
    Hornbill Festival is held each December; people swing at Teej (in Sawan) and at Onam; Deaf athletes have their
    own games, the Deaflympics.
  - Signs missing from the library include tiger, cousin, referee, Himalayas, Sherpa, and the joining words and,
    or, but, because; each chapter's list is in the author's notes.

- *Class 2 Hindi (Sarangi), ch 19–26.*
  - Ch 23: the first mixed-up word is त, रा, so its answer is रात (checked on the PDF). The story spells अँधेरा but
    the word game prints अं; the lessons use अँधेरा throughout. गपशप is split as the book does (ग, प, शप), because a
    split with two प tiles fails the shared game check.
  - Ch 24 calls the moon's image in the water परछाईं, which also means shadow; प्रतिबिंब is the exact word. "The real
    moon stays in the sky" is our own explanation of the poem's riddle.
  - Sound tasks changed: ch 25's palm-tapping game is a touch game; ch 26's sound words (सर-सर, गड़गड़, छूम छननछन)
    are drawn, not taught; ch 26's story section is titled "मज़े की कहानी" instead of "सुनें कहानी". Ch 26's umbrella
    riddle names six colours; the lessons say "many colours".

- *Class 5 EVS (Our Wondrous World), ch 1–10.*
  - The Godavari's length differs between editions: the English book says 1,465 km, the Hindi book 1456 km. The
    lessons use 1,465 km in both languages; check which is right.
  - Facts taken only from the book's pictures: some rivers and seas (ch 1) and some state names (ch 6).
  - Answers that are the author's judgement, not printed in the book: the ghee question (ch 3), the months of each
    season (ch 9), and "all the oceans join up" (ch 10).
  - All Hindi is a draft for a Hindi-literate Deaf educator to review. Plain words are used where the book is
    formal, such as मीठा/खारा पानी for fresh and salt water. Check the breed spellings कांकरेज and ओंगोल.

- *Class 3 Hindi (Veena), ch 10–18.*
  - The copy check cannot catch a poem with very short lines, such as ch 18's. It was checked by hand: only the
    title and the exercise phrases are quoted.
  - Our own content, not from the book: the endings of the यदि…तो sentences and the extra gender words (ch 17), the
    rhymes, the extra word जन्मभूमि and the list of "hello" in five languages (ch 18; केम छो really means "how are
    you"), the vegetable list (ch 14) and the moon names (ch 16). Some ch 13 facts come from outside the book.
  - Ch 15's flag colours were fitted to the app palette.
  - Skipped on purpose in ch 17: counting how often माँद appears (it needs the full text, and it is unclear whether
    the title counts) and the mask craft.

- *Class 5 Maths (Maths Mela), ch 9–15.*
  - Numbers counted by hand from book pictures: the TV-time bubbles in ch 15 (two stacked "1 / 2 hr" labels are read
    as ½ hour; if either is 1½ hours, two counts change by 1), the icons in ch 15's two pictographs, and the zoo grid
    positions in ch 14 (the lion at (3,3) is approximate).
  - Ch 13's trail picture shows a red 26 but the text says 14; the lessons use 14. The Hindi ch 12 prints
    "पूर्वाह्न 01:35" in one place, which looks like a misprint for 01:30; the lessons use 01:30.
  - Hindi words chosen by the author: राजहंस (flamingo), and मंगलवार/गुरुवार for the day names.
  - Left out: the Delhi metro map (ch 14; too dense for 320×240), and ch 15's finger strips, "Day in my life" and
    the "more balanced routine" question (they need each child's own data or an opinion). Ch 15's picture of
    children is replaced by eight drawn children, with true/false statements computed from that data. Ch 13's
    "only by 10" sort bin is shown empty with a reason, since no number fits it.

- *Class 4 Hindi (Veena), ch 1–7.*
  - Answers that are the author's judgement, where the book leaves the child to fill in: the greetings for a
    teacher, friend and sister (ch 6), and "they cared about its price" for why the courtiers rushed the diamond to
    a jeweller (ch 7).
  - Ch 6 states as a fact that post boxes are red; it never asks the child to see the colour.
  - Sign chips: pigeon, palace, stamp, ghee, adviser, wise, lie and comic have no sign video, so nearby terms are
    used (see item 11).
  - Poems are retold briefly, never reproduced. The book's grids and pictures are replaced by our own; free-writing
    tasks are left out.

- *Class 4 Hindi (Veena), ch 8–13.*
  - Ch 13's rainbow arcs cannot show real colours (item 9), so the colour names sit beside the arcs. The author
    assumed the ch 13 discussion picture is a rainbow without checking the PDF image.
  - Ch 13's Lagrange-point drawing is not to scale, and its caption says so (the real L1 is about 1% of the
    sun–earth distance).
  - Ch 12's "who said it" lines are shortened quotes, to pass the copy check and the 40-character card limit. Its
    chess pawn moves only one step forward; the two-step first move and captures are left out.
  - Skipped on purpose: open discussion, writing, drawing and library tasks, and ch 13's closing poem
    "हम सब सुमन एक उपवन के".

- *Class 5 English (Santoor), ch 1–10.*
  - Facts from common knowledge, not the book: the craft locations (ch 10), Visvesvaraya building dams, Salim Ali as
    "Birdman of India", "froglet" as a life-cycle stage, and the sea-animal facts (ch 5).
  - Sound tasks changed: tongue twisters became "same first letter" lines, listen-and-repeat became spelling
    patterns (-tion/-sion/-shion), and listening passages became reading lessons. Ch 6's words that sound alike
    were skipped.
  - Ch 9's poem's "red eye" became "one glowing eye", so colour is never the only signal. The rupee sign is written
    "Rs" in case the font lacks it.
  - Left out: personal and open-ended prompts, drawing and colouring, tasks that need the book's own pictures
    (spot the differences, picture stories), self-assessment 2 and "books I read".

- *Class 5 Hindi (Veena), ch 1–6.*
  - Old units in ch 5 come from common knowledge, not the book: 1 सेर is about 933 g, 40 सेर make 1 मन, and
    16 छटाँक make 1 सेर.
  - Ch 4's greetings, and Arunachal Pradesh as "land of the rising sun", are also from common knowledge.
  - Ch 6's painter-and-lion comparison has no answer key in the book. The author picked 3 clear qualities for each
    and left out डरपोक and जिज्ञासु.
  - Every idiom gloss in ch 5 and ch 6 is in our own words. Poems are retold briefly, never reproduced.

- *Class 5 Hindi (Veena), ch 7–12.*
  - Word meanings in our own words need a Hindi teacher's review: the ch 10 dictionary words, ch 11 phrases such as
    दंग रह जाना, and the ch 12 होना sentences.
  - The गगनयान facts in ch 12 are kept as the reading states them, with no dates, because the mission's status may
    have changed. Ch 12 says "the story names four states"; the river also crosses Jharkhand briefly.
  - The river name वाघोरा comes only from the book's map label.
  - A task about a friend who cannot see or hear became pointing and signing for a Deaf friend, plus touch.
  - Left out: open writing (बातचीत, सोचिए-लिखिए), describing a book photo (चित्र का वर्णन), the colour task
    (रंगों का संसार keeps only "paint was made from plants") and classroom measuring (आइए मापें). The book's maps
    and word grids are replaced by our own drawings.

- *Class 3 Physical Education (Khel Yoga), ch 1–7.*
  - Om chanting is a religious practice for some families, so it is shown only as a breathing hum you can feel:
    A in the tummy, U in the chest, M in the head.
  - Aankh Micholi (blindfold play) needs close teacher watching; the caption says so.
  - The ch 6 hand-washing steps (wet, soap, rinse, dry) are our own simplification; the book lists only when to wash.
  - No sound cues anywhere: a teacher's flag up means start, flag down means stop, and cards replace spoken calls.
    Yoga poses are named in English and Hindi, with one "how it helps" line and no medical claims.
  - Left out: ch 5 games OG 2, 4, 8, 10, 13 and 17 (spoken calls or chants, near-repeats of another game, or injury
    risk such as cockfighting); ch 7's Shabda Grahi and Sundar-Uttam, which work only by sound; and the prayers and
    annual plan, which are teacher material. The side-view kneeling and knee-hug figures are rough stick drawings.

- *Class 3 Arts (Bansuri I), ch 1–10 (visual art and music).*
  - Music is shown, never heard. Beats are dots or boxes, claps are counted pictures, bols are labels under beat
    boxes, notes are stairs, and vibration is felt (a hand on a drum). The child is never asked to listen, sing or
    name a sound.
  - Ch 6, the national anthem: no lyric words anywhere, and a test blocks them. Its 52-second length is common
    knowledge; the book does not print it. Ch 10 songs appear only as titles, with meanings in our own words.
  - Ch 8's louder and softer became big and small claps; ch 9's "listen to the sounds" became "look at how each is
    played" (blow, pluck, bow, hit, press), and the kitchen orchestra follows a leader's hand to start and stop.
  - Hindi music terms were read from page images because the Hindi text layer is unreadable; a Hindi reviewer
    should check the spellings.
  - Left out: QR-code listening tasks. Drawing and pasting tasks became steps plus a check, not a scored game.

- *Class 3 Arts (Bansuri I), ch 11–20 (dance and theatre).*
  - The English book spells "Bandh Pather"; we use Bhand Pather, which matches the Hindi book (भांड पाथेर).
  - Ch 13's four instrument photos are read as dholak, harmonium, manjira and tabla; the first may be a pakhawaj.
  - Ch 19's focus-ring ball counts are unclear in the scan, so our own rings (5, 4 and 3 balls) are drawn.
  - Ch 17 names "the cat's judgement" but does not draw it, because the book's version of the story is unclear.
  - Ch 20's Abhinaya Darpana verse is neither shown nor recited; only its meaning is given, in our own words, as are
    the simple meanings of swara, laya, bhava and taala.
  - Hindi word choices to review: पंजा (toe), सामग्री (prop), जोड़ी (duet), and ठुड्डी where the book prints टुड्डी.
  - Left out: tasks that need hearing ("which instrument was played", music from your voice, recorded music,
    whistles and the ektara), the QR video, and writing tasks. Spoken words become cards to read.

- *Class 4 Arts (Bansuri), ch 1–8 (visual art and theatre).*
  - Ch 8 keeps the book's placement of Huli Vesha in Karnataka and Andhra Pradesh. The Olympic founder is not named.
    For "oasis" the Hindi book says मरुस्थल (desert); we use मरुद्यान.
  - Ch 4's toy materials differ between the English and Hindi books; we follow the English list.
  - Our own examples: the animal qualities in ch 6's Activity 6.1, the fish and snake kolams in ch 3, Vidushaka's
    jester cap as his sign in ch 5, and a bear glyph hung upside down for the sloth.
  - Hindi wording to align: ch 1 uses परछाईं for reflection, ch 3 uses प्रतिबिंब.
  - Sound became sight: spoken calls became cards (Ram says, FREEZE, STATUE, PAUSE, SWITCH), a waved cloth wakes the
    lion instead of a loud sound, waving hands replace clapping, and body movement and props replace sound effects
    and voice changes. The bottle's "mic" and "phone" uses became a telescope and a rolling pin.

- *Class 5 Arts (Bansuri), ch 1–9 (visual art and theatre).*
  - Ch 4: the book leaves the Navagunjara part blanks empty, so each part's animal comes from the common Odisha
    telling. The right back leg (deer or horse) is never scored.
  - Ch 9: the book prints Maach (Madhya Pradesh) after the East list; we place it in Central India and never score
    its region. The English list says Koodiyattam but the photo caption says Kutiyattam.
  - Hard Hindi book words kept: उत्कीर्ण and मात्रा; पुनर्निर्माण became मरम्मत.
  - Several answers to the book's open questions are ours, such as ch 6's yawn meaning night and ch 7's storyboard
    versus comic.
  - Sound became sight: speech became signs and written bubbles, music and sound effects became drum beats you can
    feel and light or flag cues, and ch 8's Sanskrit prayer and saying are given by meaning only.

- *Class 4 Arts (Bansuri), ch 9–18 (music and dance).*
  - Answer keys are ours where the book leaves the choice to the child: instrument families (violin, sitar, shehnai,
    dhol, khartal), ch 14's Lion and the Hare feelings worksheet, ch 16's vigorous and gentle animals, and ch 17's
    situations and animal feelings.
  - States and looks the book does not give: Pulikkali (Kerala), Mayilattam (Tamil Nadu), Purulia Chhau (West
    Bengal), and how ch 18's dances look; Chirmi's look is the least certain.
  - Hand gestures are our own simplified drawings, not traced from the book; 6 of its 14 animal gestures are drawn.
  - Hindi to review: फूँक, खाल and ठोस वाद्य as plain family names beside the Sanskrit names, चील for Garuda's animal,
    नृत्य-रचना for choreography, and ch 17's "index of the mind" retold as a mirror (दर्पण).
  - Ch 17 and ch 18 have 4 lessons, not 5, because the book chapters are very short; their tests say why.
  - Left out: listening and singing tasks (naming instruments by sound, recordings, lyrics, QR-code songs). The
    teacher-led parts that need music (dancing to a festival song, the live-show outing) stay as caption prompts.

- *Class 5 Arts (Bansuri), ch 10–19 (music and dance).* A dance teacher should check these facts.
  - Ch 17: the book only lists dance names. Region, costume, props and meaning for the nine dances are ours;
    Chhapeli and Jhumar are left out because their details are uncertain. Dances are placed around a compass by
    direction, not on a map of India.
  - Ch 19's example cards are ours: Bihu with a gamosa prop, Cheraw with a puan skirt and gongs. "Divided into 4 or
    5 groups" is read as the class splitting into 4 or 5 groups.
  - Ch 16: the Hindi book renders "Cross" as पैरों पर घूमना (turn on the feet); we follow the English and write क्रॉस.
  - The hasta drawings (Tripataka, Trishula, Katakamukha, Suchi, Pushpaputa, Samputa) are simplified.
  - Ch 18's Activity 18.7 story is told only in the book's pictures, which could not be read; the lesson asks for
    the child's own story instead.

- *Class 4 and Class 5 Physical Education (Khel Yoga), ch 1–3 each.* A Deaf PE teacher should check the cues.
  - Our own visual cues replace spoken ones: Akkad is hands up and Bakkad is hands on hips; the Kabaddi chant becomes
    patting the chest on one breath; the Om chant and the Simha Garjana roar become a breath or hum you feel.
  - Bindu Trataka (staring without blinking) and Ghar Pehchano (eyes covered) may need softening or to be optional.
  - Class 5 has no Hindi edition, so all its Hindi is ours; every term is listed in the unit notes for review.
  - The book lists "Satya" as a Niyama; we use Tapas, as the Class 4 book does.
  - Rough stick figures: Utkatasana, Matsyasana, Matsya Kridasana, and Class 5 ch 1's crab and crouch.
  - Left out: the book's medical benefit claims (thyroid, constipation, speech problems) and the Apana Mudra
    "use it for tummy pain" activity, plus Class 5 ch 3's self-assessment rubrics, recap list of 15 asanas, mudra
    journal and "Did you know" boxes.

## Further improvements

Not needed for this branch; worth doing next, roughly in order.

1. **Real chapter titles in the Signs Library.** Its Class 1 to 5 topics are called "Chapter 4 · Our Wondrous World".
   The content pipeline could take the titles from `primaryBooks.ts`, so the library's chapter list reads like the
   book.
2. **More signs for thin chapters.** The sign game needs 4 signs in the learner's medium. A few chapters have fewer
   than 6 in both media together: Class 1 Hindi 17; Class 2 Hindi 9, 11, 20, 22; Class 3 Arts 19, English 10;
   Class 4 Arts 18. They simply show no sign game.
3. **Educator review** of the Hindi (titles included), the age limits, and a sample of chapters per class, then a
   short test with Deaf children of 6 to 10, before the content leaves the closed test.
4. **Re-extract Class 3 Arts (Hindi medium).** Its text came out in a legacy font and is unreadable; titles were taken
   from page images. OCR or a Unicode conversion would let authors use the Hindi book.
5. **Younger-child screens.** Classes 1 and 2 may want bigger buttons, fewer words on the chapter list, and a picture
   on each chapter card. A small icon per subject (EVS a leaf, Arts a flute, Physical Education a ball) would help
   children who read slowly; today every subject row shows the same books icon.
6. **Lazy loading by class**, if start-up time suffers: today every class's chapter files load with the registry
   (626 small modules in Classes 1 to 5). Loading a class's files the first time that class is opened would cut
   this.
7. **A picture in every Class 1 and 2 quiz.** The checks encourage pictures but do not require them; once chapters
   exist, count how many quiz rounds have one and decide whether to require it.
8. **Regenerate rather than hand-edit if NCERT revises a book.** The stubs and `primaryBooks.ts` were generated
   once; if a book gains or loses a chapter, update `primaryBooks.ts`, add or remove the two stub files and their
   registry lines, and `allClasses.test.ts` will show anything missed (it checks the catalog's chapter counts).
9. **True colours in the drawing kit.** Add a small fixed set (red, blue, yellow, violet, saffron...) that stays
   the same in every theme. Then rainbow, flag and colour-name lessons can show colour, with a label still alongside.
   (Raised by Class 1 English.)
10. **A solid-fill pen, and more poses** in `figures.ts`: lying down, plus clearer clap, jump and eat. Authors
    drew workarounds in their own folders (for example `lineart/gen/class1/english/`). A shared helper would let
    later books reuse them.
11. **Signs Library gaps met by authors.** Missing signs: frock, pants, t-shirt, mud, puddle, saffron and crow.
    Plurals are also missing (clouds, flowers, stars). Each could be a sign chip. Class 4 Hindi 1–7 adds pigeon, palace, stamp, ghee,
    adviser, wise, lie and comic; Class 4 Hindi 8–13 adds space, near, opposite, and the numbers five, seven and
    eleven; Class 5 English adds bird, crow, house, money, buy, tired and the small words at, by, with, for and to;
    Class 5 Hindi 1–6 adds coward, brave, angry, tears, traffic light, idiom, painter, poem and story;
    Class 5 Hindi 7–12 adds tiger, bee, swan, prince, brother, field, lazy, wise, danger, clean, dirty, ice,
    robot, woman, and place names such as Ganga, Brahmaputra and Uttarakhand; Class 3 Physical Education adds
    chest, finger, stretch, hum, swan, count, partner and start; Class 3 Arts 1–10 adds design, clay, anthem,
    tempo, note, instrument, orchestra, pluck, string, leader, celebrate, peace, unity, kind, rangoli and mehendi;
    Class 3 Arts 11–20 adds toe, act, pretend, statue, posture, costume, jewellery, observe, imagine and goodbye;
    Class 4 Arts 1–8 adds puppy, prop, feedback, scene and swap; Class 5 Arts 1–9 adds stitch, poster, review,
    bow, comic, shadow, turtle, make-up, mistake and understand; Class 4 Arts 9–18 adds vibrate, tube, rubber band,
    anger, bravery, earring, pigeon, hunter, formation, choreography, tail, decorate, breeze, emoji, tradition,
    horn, feather and painting; Class 5 Arts 10–19 adds snap and stamp; Class 4–5 Physical Education adds elbow,
    teeth, hop, squat, chase, tag, dodge, jog, bounce, racquet, rope, diary, week, healthy, fruit and table.
12. **Shared picture helpers.** Each content author keeps its own helpers under `lineart/gen/class<K>/<subject>/`
    (food, seasons, colours, letters...), so as not to clash with the others. Once all books are in, merge the
    overlapping ones into shared kit files and point the chapters at them. Candidates so far: a flag, umbrella,
    bridge and machan (`class1/hindi/ch1to10-glyphs.ts`); a monkey that does not look like a person; an elephant
    that stays readable when small.
13. **Picture cards in games.** Match and sort games take text only, so matching a picture to a word happens only in
    lessons, where the child watches rather than does. An optional picture on match pairs and sort items, plus a
    "tap the letter (akshar)" check kind, would suit Classes 1 and 2 best. (Raised by Class 1 Hindi.)
14. **The "two entries read the same" game check is too strict for Hindi.** It rejects words with a repeated akshar
    such as टमाटर, so authors picked other words. Compare whole entries rather than the letters inside them.
15. **Signs for common Class 1 words** that have none in the library: bird, house, roti, brother and others (the
    notes per chapter list them).
16. **Kit fixes the maths authors worked around** (shared files, so left alone):
    - `jump` in `lineart/gen/numberline.ts` always arcs below the line for a leftward jump, covering the tick
      numbers; it needs an "above" option.
    - `coin()` takes only a plain-string label, so paise coins need the word written under them in each language;
      it should take a bilingual label.
    - The kit docs should say that `balance()` tilt is in degrees.
    - Pictograph helpers (balloons, face charts) and missing figures (orange, guava, camel, giraffe) are drawn
      inside chapter files for now.
17. **The games preview shows only rounds with a picture**, so text-only rounds are never seen in review. Render
    every round, text-only ones as a plain card.
18. **Interactive maths scenes.** Drag sweets onto plates to share them, a number slider to tap, frog jumps one tap
    at a time, a playable flag game. Today a learner only watches and answers. (Raised by Class 3 Maths.)
19. **Run the copy check in CI.** Content authors ran a script that flags any string sharing 8 or more consecutive
    words (numbers ignored) with the chapter's NCERT text. It caught near-copied story and poem lines in four books,
    which were reworded before merge; four short maths questions remain and were accepted. The book text is not in
    the repo, so CI cannot run it today: either keep the check as a local pre-merge step for content, or store
    n-gram hashes of the book text (not the text) so the check can run anywhere.
20. **Mirror and flip for text in the drawing kit.** Class 1 Maths has a mirror-numbers puzzle that could not be
    drawn because the text renderer cannot flip a digit. A flip transform on `text` would make it possible.
21. **A shared colour-word table.** Colour chapters in Hindi, English and Maths each tie colour words to objects in
    their own way. One shared table (word, object, and a hatch or dot pattern per colour) would make them match
    across subjects until the kit has true colours (item 9).
22. **An odd-one-out game with four options.** Quiz rounds allow at most 3 options in Classes 1 and 2, which is too
    few for "pick the odd one out".
23. **Arm span in `figures.ts`.** The arms-out pose spans about 0.8 of the figure's height, but a child's arm span is
    about equal to their height. Class 3 Maths ch 10 ("your height equals your arms wide") looks wrong because of it.
24. **Shared helpers raised by several authors:** mala and pattern strings, a mirror grid, Hindi ordinals, and kit
    drawings for an ox, a lizard and a pulling pose.
25. **Shared maths drawing helpers.** Move fraction pies and bars, a dot grid with perimeter counting, and column
    sums with regrouping marks into the shared kit. Class 4 Maths 1–7 built its own copies in `ch1to7-kit.ts`.
26. **Bilingual unit text.** Add a text helper that writes units as m/cm in English and मी./से.मी. in Hindi, so
    authors stop spelling them out by hand in each string.
27. **Shared English glyphs and poses.** Move common drawings from `gen/class3/english/glyphs.ts` into the shared
    kit (rabbit, tortoise, mango, jug, TV, rocket, crescent moon, dustbin), and add a person `sit` pose without the
    bench and a `holding` option for front-view figures.
28. **`markedWord` letter spacing.** Narrow letters such as i and l leave uneven gaps; space letters by their width.
29. **Authoring guide: adapting sound tasks.** Add a short section on turning "say aloud" and "listen" tasks into
    reading, letter-pattern or picture tasks, with the patterns the authors have used so far.
30. **Shadow helper and a lying pose.** Add a proper shadow helper and a 'lying' person pose to the shared
    figures; Class 4 EVS draws shadows as flat ground polygons. Its boat, fan, charkha, camel, yak, cactus, torch,
    sundial and `moonShape` drawings are also good candidates for the shared kit.
31. **Small kit fixes.** Document that `arc(...)`'s `ry` argument is an absolute radius, not a ratio (it caused a
    Class 4 EVS ch 7 bug), and let `named()` accept an empty label instead of failing the picture test.
32. **Interactive maths games.** A live class survey (children tap an answer and the app builds the tally,
    table and pictograph), a drag-the-part-products grid and a take-away division stepper (Class 4 ch 13),
    tap-to-fold symmetry (ch 11) and a set-the-clock game (ch 12). A shared `table()` drawing helper in
    `lineart/gen/` would also help several maths chapters.
33. **Fill-in-grid game kind.** Add a game kind for the book's 3x3 grids and number-line blanks; Class 5 Maths
    skipped these in ch 4, 5 and 8. Also add a dial-scale and measuring-jug drawing to the shared kit, size story
    bars to the amounts they show, and add pictures to the liquid-story rounds.
34. **Lip-reading lesson pattern.** Class 4 English ch 10 teaches watching the lips for W and V in place of a
    read-aloud task. Make this a reusable pattern for Deaf learners, and keep working rules out in code with tests
    (past tense with -ed, a/an, unscrambled words) as language chapters do now.
35. **Rain and moon visuals.** Add a shared rain-strokes helper and a filled cloud (Class 2 Hindi ch 23, 25 and
    26 each carry a copy), photos or a short video of the moon's phases for ch 23, and kit poses for casting a net
    and sitting on bicycle pedals. A phone version of the ch 25 palm game could give a vibration for each of 1 to 4
    finger taps.
36. **Journey and globe glyphs.** Move Class 5 EVS ch 10's dashed "journey" arc (place A to place B) and its
    `planet()` globe with simple land shapes into the shared kit, and add a world map outline so travel lessons can
    draw real routes.
37. **Copy check for poems.** Add a check that flags poem lines quoted in order, since the 8-word check misses
    poems with very short lines (Class 3 Hindi ch 18).
38. **Link the sign-language lesson to sign videos.** Class 3 Hindi ch 18 has a lesson on गुरप्रीत, who talks in sign
    language; link it to the app's own sign videos. Also draw better shared paw-print and open-hand glyphs, which
    are crude at small sizes.
39. **Reviewer pass on picture-read numbers.** Have a reviewer check the numbers that authors counted from book
    pictures (Class 5 Maths ch 14 and 15, and the facts-from-pictures doubts above) against the printed books. Also
    move Class 5 Maths' compass, pictograph and tally helpers into the shared kit (see item 25), and make the games
    preview show rounds that have no picture.
40. **Earth, spacecraft and king glyphs.** Add shared earth and spacecraft glyphs (Class 4 Hindi ch 13 drew its
    own). Let the `king` helper take the `armsUp` pose, and keep the king's crown in the sit and bend poses, where
    it disappears today.
41. **Elder figure, more glyphs and a `d.dot` note.** The shared figure kit has only boy, girl, adult and woman, so
    Class 5 English ch 8's elderly teacher is a plain adult; add an elder look. Add shared bird, well and pot glyphs.
    Note in the drawing guide that `d.dot` takes a path, not a single point.
42. **Kit notes and new shared glyphs.** Write down in the drawing guide that Glyph Pen text size is absolute
    (picture text must be at least 12), that `ry` in `figures.arc()` is an absolute radius, not a ratio, that the
    `dash` option is a boolean, and that an order-game round takes at most 5 items. Move the lion, upright frog,
    city, traffic light, helmet, boat and tortoise glyphs from Class 5 Hindi 1–6 into the shared kit.
43. **Body language and greeting lessons.** Class 5 Hindi ch 5 reads an animal's feelings from its body; this could
    grow into a body-language and Deaf-culture lesson. Ch 4 could carry a sign-language note on greeting without
    words.
44. **Check sign chips against the Signs Library.** The chapter tests do not check that each sign chip names a
    sign in the library. Class 5 Hindi ch 11 used `animal` and `bird`, which do not exist, and was fixed by hand to
    `animals` and `birds`. Add this check to `chapterChecks` and run it over every chapter already merged.
    An audit on 2026-12-27 checked all 1,767 distinct chip words (18,695 uses) against the starter `library.db`:
    37 words (59 uses) have no matching sign. The app drops such a chip quietly, so nothing breaks, but the
    word shows no sign. Most have a library variant to switch to: story (storytelling), watch (observe watch),
    home and house (house home), bird (birds), animal (animals), seven (7 seven), clean (clean tidy), again
    (again repeat), wish (want desire wish for), count (count maths), winner (winner victor champion), mistake
    (mistake error), opponent (adversary or opponent), always (always every time), start (start begin), angry
    (angry enraged furious), hide (hide conceal), fruit (fruits), jungle (forest), rat (mouse), children
    (child), clothes (dress), outdoor (outdoor games). These have no sign at all and should be dropped or
    recorded: act, money, tears, crow, pigeon, tiger, plant, chest, song, and, spy, fourth and finger. Most
    are in Class 1 English, Class 3 English and Arts, Class 4 English and Class 5 Hindi.
45. **Shared river and map kit, and a duplicate-question check.** Class 5 Hindi ch 11 and ch 12 each built their own
    map helper; a shared river-and-map kit would serve EVS and geography lessons too. Add a games-preview check
    that flags two near-identical questions in one chapter's games.
46. **Card-held-up helper and side-view poses.** Class 3 Physical Education replaces spoken cues with cards held up;
    a shared helper for that would serve the Class 4–5 books too. Add real side-view sitting and kneeling poses to
    the shared figure kit.
47. **Music signs and a shared beat-row helper.** The Signs Library lacks most music words (clap, beat, song, sound,
    instrument, orchestra), and number words exist only as titles such as "1 One", so Class 3 Arts music chips are
    thin. Add those signs and plain number-word entries. Move the `matraRow` helper with bol labels into the shared
    Class 1–5 kit, and keep the preview contact sheet as a standing tool.
48. **Shared arts helpers and a missing-sign count.** Class 3 Arts 11–20 built a "beat you can see" helper (dots,
    blocks, a raised hand), mood faces and a Vidushaka figure; move them into a shared kit for the Class 4 and 5
    theatre and dance chapters. Count missing signs across every unit's notes and send the most common for
    recording; in Class 3 Arts these were count, three, toe, fingers, story, act, pretend, think, statue, posture,
    costume, jewellery, observe, imagine and goodbye.
49. **Full-screen signal cards and more shared helpers.** Class 4 Arts ch 4–7 games use cards (FREEZE, STATUE,
    PAUSE, SWITCH) in place of spoken calls; a teacher-facing full-screen "signal card" screen would let classes play
    them together. Move the Class 4 Arts 1–8 helpers for reflection flip, oval figure, thought cloud, stage frame,
    tiger mask, medal and swap arrows into the shared kit.
50. **India outline glyph and theatre signs.** Class 5 Arts ch 9's "Map the Drama" uses a five-box region diagram;
    a simple India outline glyph would let it use a real map. Add library signs for core theatre words (scene,
    costume, poster, review, feedback, bow, make-up) and a shared shadow-fill helper. Sign chips must be lowercase
    (`'india'` works, `'India'` fails the test); say so in the authoring guide.
51. **Hand-gesture set and more glyphs.** Build a shared Class 4 hand-gesture glyph set reviewed by a dance teacher
    (Class 4 Arts draws 6 of the book's 14 animal gestures). Add squirrel and bird-in-flight glyphs to the shared kit.
52. **Hindi note names, haptic beats and dance signs.** Switch Class 5 Arts ch 11 to the kit's note-stair helpers so
    note names show in Hindi. Add a vibration (haptic) beat to beat-line steps, so a child can feel the rhythm. Add
    Signs Library entries for the dance words that keep coming up: clap, snap, stamp, tempo, costume, instrument,
    prop, story, angry and brave.
53. **More shared poses and a card-answer pattern.** Add a front-view seated twist and a side-view arms-up pose that
    does not draw through the head; both Physical Education units needed them. Make "sign or point at a card" a
    reusable answer pattern for every game that used to call out words (see also items 46 and 49).
54. **Measure the Play download after Class 1–5.** The test APK built from `development` on 2026-12-27
    (`assembleDevRelease`, universal) is 130.7 MB, up from 115.6 MB on 2026-12-21. Users do not download that file:
    Play serves split APKs from the AAB, with one ABI's native code, compressed. Build 5 measured about 34 MiB for an
    arm64 phone. Re-measure the `prodRelease` AAB with `bundletool get-size total` now that every Class 1–5 chapter
    is in, and keep the 80 MB size gate in CI.
55. **Arm64-only APKs for side-loaded testing.** A universal APK carries native code for both ABIs: arm64-v8a is
    48.3 MiB and armeabi-v7a is 32.7 MiB, stored uncompressed for 16 KB page alignment. Test phones need only
    arm64. Build test APKs with `-PreactNativeArchitectures=arm64-v8a` (about 92 MiB) and keep both ABIs in Play
    builds.
56. **Move chapter content out of the JS bundle.** The Hermes bundle (`assets/index.android.bundle`) is 27.7 MiB
    and stored uncompressed, because every lesson and game is TypeScript code. Keep the drawing helpers in code, but
    store each chapter's data (captions, game rounds and picture scenes) as compressed assets or SQLite rows loaded
    one chapter at a time. This shrinks the app and the memory it needs at start-up.

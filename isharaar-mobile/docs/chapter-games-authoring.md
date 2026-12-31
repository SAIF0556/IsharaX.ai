# Writing chapter games (the authoring guide)

Chapter games are short games about one textbook chapter, organised **class -> subject -> chapter**. Class 6 has
content; Classes 1 to 5 have every chapter set up and are being written (section 7); Classes 7 to 10 show "coming
soon". A learner reaches them from **Play -> Chapter games** (the class
picker starts on their study class) or from a chapter's picture lessons (**Chapter games** link). This page is for
whoever writes a chapter's games. Picture lessons have their own guide: `docs/line-art-authoring.md`.

## 1. Where things go

| What | Path |
|---|---|
| Games of subject S, chapter N | `src/chapterGames/class6/<S>/chN.ts` (stub exists), exports `CHAPTER_N_GAMES: ChapterGames` |
| Types | `src/chapterGames/types.ts` |
| Helpers for writing | `src/chapterGames/build.ts`: `bi(en, hi)`, `same(text)`, `picture(d => ...)` |
| Rules of play (pure) | `src/chapterGames/engine.ts` |
| Registry (do not edit) | `src/chapterGames/index.ts`: already loads every chapter file, defensively |
| Test | `__tests__/chapterGames/class6/<S>/chN.test.ts` with `describeChapterGames` |

Subjects: `maths`, `science`, `social`, `hindi`, `english`, `arts`, `physical`, `vocational`. Keep the stub's `klass`
(6), `subject`, `chapter` and `topicId` (`class6.<S>.N`); fill `games`.

## 2. The data

```ts
interface ChapterGames { klass: 6; subject; chapter; topicId; games: ChapterGame[] }

// Every game: { id, kind, title: Bi, intro?: Bi, rounds: [...] }
// id: `<S>-ch<N>-<slug>`, lower case, digits and hyphens (`science-ch4-poles-quiz`). Unique in the app.
// Bi = { en: string; hi: string }
```

| kind | One round | Notes |
|---|---|---|
| `quiz` | `{ question, options: Bi[2..4], answer, why, scene? }` | `answer` indexes `options`. `scene` is an optional line-art picture made with `picture(d => ...)` |
| `true_false` | `{ statement, isTrue, why }` | each game has both true and false statements |
| `match` | `{ prompt?, pairs: [{ left, right }] (3..5), why? }` | the right column is shown shuffled; lefts unique, rights unique |
| `order` | `{ prompt, items: Bi[3..6], why? }` | write `items` in the **right** order; the player shuffles them |
| `sort` | `{ prompt, bins: Bi[2..3], items: [{ text, bin }] (3..10), why? }` | every bin gets at least one item |
| `fill_blank` | `{ sentence, options: Bi[2..4], answer, why }` | `sentence` has exactly one `___` (three underscores) in **each** language |
| `sign_match` | (not written) | built by the app from the chapter's Signs Library topic, see section 5 |

Quiz and fill-in-the-blank options are shown in a fixed shuffled order (from the game id), so the right answer's
position in your list does not matter; still, do not make every round's answer the same word.

## 3. Rules every chapter's games follow (the test checks them)

1. **At least 5 games, of at least 4 different kinds, each with at least 5 rounds.** More is welcome (6 to 8 games,
   5 to 8 rounds each is a good size).
2. **Both languages, clean:** no empty text, no `undefined`/`NaN`; titles 60 characters at most, questions and
   sentences 160, options and cards 50, order items 60, bins 30, reasons (`why`) 200. Hindi text has Hindi in it
   (numbers, symbols and names may stay the same in both). English (Poorvi) games may keep the English sentence in
   the `hi` text, because the learner is reading English; their titles and reasons are still in Hindi.
3. **Fair questions:** exactly one right answer; wrong options are the plausible mistakes, never jokes; options,
   cards and bins never read the same twice (in either language).
4. **A reason for every answer:** `why` says in one short sentence why the right answer is right. It is shown
   when the learner gets it, or after two wrong tries (nothing is lost; no timers).
5. **From the chapter:** every round tests something the chapter teaches, in its own words (the Hindi book's terms
   in `hi`). Your own sentences: quote at most a line or two of the book (a poem's line in a "what does this
   mean" round is fine; whole stanzas or paragraphs are not).
6. **Colour is never the only signal** in a picture (section 3 of the line-art guide); a quiz `scene` stays inside
   the frame, at most 420 items and 14 seconds. Draw people, animals and things with `lineart/gen/figures.ts`.
7. **Plain words for a Deaf child who may read slowly:** short sentences, one fact each. All Hindi is a draft for
   a Hindi-literate Deaf educator; list your doubts in your report.

## 4. Worked example (Science chapter 4, Exploring Magnets; abridged)

```ts
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 4,
  topicId: 'class6.science.4',
  games: [
    {
      id: 'science-ch4-magnet-quiz',
      kind: 'quiz',
      title: bi('Magnet quiz', 'चुंबक प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which of these does a magnet pull?', 'चुंबक इनमें से किसे खींचता है?'),
          options: [bi('An iron nail', 'लोहे की कील'), bi('A wooden spoon', 'लकड़ी का चम्मच'), bi('A rubber', 'रबड़')],
          answer: 0,
          why: bi('Iron is a magnetic material.', 'लोहा चुंबकीय पदार्थ है।'),
          scene: picture(d => {
            thing(d, 'magnet', { at: [110, 120], size: 40 });
            d.after(0.6);
            thing(d, 'ball', { at: [230, 140], size: 14 });
          }),
        },
        // ...4 more rounds
      ],
    },
    {
      id: 'science-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: magnets', 'सही या गलत: चुंबक'),
      rounds: [
        { statement: bi('A magnet pulls a plastic pen.', 'चुंबक प्लास्टिक के पेन को खींचता है।'), isTrue: false, why: bi('Plastic is not magnetic.', 'प्लास्टिक चुंबकीय नहीं है।') },
        { statement: bi('Unlike poles attract.', 'असमान ध्रुव एक-दूसरे को आकर्षित करते हैं।'), isTrue: true, why: bi('North and south pull each other.', 'उत्तर और दक्षिण ध्रुव एक-दूसरे को खींचते हैं।') },
        // ...
      ],
    },
    {
      id: 'science-ch4-sort',
      kind: 'sort',
      title: bi('Magnetic or not?', 'चुंबकीय या नहीं?'),
      rounds: [
        {
          prompt: bi('Sort the things.', 'वस्तुओं को बाँटो।'),
          bins: [bi('Magnetic', 'चुंबकीय'), bi('Not magnetic', 'अचुंबकीय')],
          items: [{ text: bi('Iron key', 'लोहे की चाबी'), bin: 0 }, { text: bi('Glass', 'काँच'), bin: 1 }, { text: bi('Steel pin', 'स्टील की पिन'), bin: 0 }],
        },
        // ...
      ],
    },
    {
      id: 'science-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Like poles ___ each other.', 'समान ध्रुव एक-दूसरे को ___ हैं।'), options: [bi('repel', 'प्रतिकर्षित करते'), bi('attract', 'आकर्षित करते')], answer: 0, why: bi('Like poles push away.', 'समान ध्रुव दूर धकेलते हैं।') },
        // ...
      ],
    },
    // plus a `match` and an `order` game
  ],
};
```

The full version (six games, five rounds each) is the test fixture `__tests__/chapterGames/_support/fixture.ts`;
it passes `describeChapterGames`.

Test file `__tests__/chapterGames/class6/science/ch4.test.ts`:

```ts
import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_4_GAMES } from '@/chapterGames/class6/science/ch4';

describeChapterGames(CHAPTER_4_GAMES);
```

Run it: `npx jest __tests__/chapterGames/class6/science/ch4.test.ts`. See the quiz pictures:
`PREVIEW_SUBJECT=science PREVIEW_CHAPTER=4 PREVIEW_GAMES=1 npx jest __tests__/lineart/preview.test.ts` (prints PNG
paths; open them and look). Lint your files: `npx eslint src/chapterGames/class6/science/ch4.ts __tests__/chapterGames/class6/science/ch4.test.ts --max-warnings 0`.

## 5. How the games play (for reference)

- One round at a time, a progress bar, **no timers**. A wrong tap marks that choice with a cross and "Not quite.
  Try again."; nothing is taken away. After **two** wrong tries (one, when only two options exist) the right answer
  is shown with its reason. Match, order and sort count wrong tries per card. **Next** waits until the round is
  answered or shown.
- Stars at the end: 3 when (nearly) every round was right first time, 2 for most, 1 for finishing. The best stars
  per game are kept for each learner on the phone (`settings.getGameStars`); a weaker replay never lowers them.
  A small celebration plays at the end, none when motion is off (system setting or calm mode); quiz pictures then
  show finished at once.
- Colour is never the only signal: ticks and crosses, words ("Right!", "selected", "matched"), position numbers
  on matched pairs and placed cards, and a dashed border on a selected card.
- **The sign game** (`sign_match`, id `<S>-ch<N>-signs`) is added automatically to any chapter whose Signs
  Library topic has at least 4 signs in the learner's medium (Hindi medium: Hindi-titled signs only, English
  medium: English titles; never mixed, `docs/class-aware-learning.md` section 5). A sign plays and the learner
  picks its word from four, up to 8 rounds. Many Class 6 topics have few Hindi-titled signs yet, so in Hindi
  medium it shows for only some chapters until more Hindi signs are mapped.
- Content language: the learner's study medium, or the app language when none is set. Buttons and labels stay in
  the app language.
- A chapter file that throws while loading shows as "no games yet"; a game that cannot be played (an answer out
  of range, a missing blank) is dropped and logged. Tests import every chapter file directly, so such a mistake
  still fails the build.


## 6. Coverage (Class 6)

Every chapter has at least 5 authored games, of at least 4 kinds, with at least 5 rounds per game (checked by `describeChapterGames` and by a registry audit). Totals per subject:

| Subject | Lessons | Steps | Checks | Games | Rounds |
|---|---|---|---|---|---|
| maths | 210 | 638 | 242 | 71 | 383 |
| science | 170 | 504 | 177 | 75 | 432 |
| social | 194 | 525 | 197 | 88 | 501 |
| hindi | 133 | 382 | 129 | 79 | 449 |
| english | 79 | 235 | 78 | 33 | 190 |
| arts | 181 | 476 | 164 | 131 | 704 |
| physical | 81 | 230 | 85 | 30 | 168 |
| vocational | 77 | 228 | 66 | 36 | 209 |

Per-chapter counts are in the table in `docs/line-art-lessons.md` section 8. The sign game (`<subject>-chN-signs`) is added automatically and is not in these counts. Games are shown for chapters with no authored games only as the sign game, or "no games" if the medium has too few signs.

## 7. Classes 1 to 5

Every Class 1 to 5 chapter already has a games file (a stub with `games: []`), registered and shown in the app as
"coming soon" until it has games. Everything in sections 1 to 5 applies, with the differences below. The full
contract (also for picture lessons) is at the top of `docs/plans/2026-12-24-class1-5-lessons-and-games.md`.

### 7.1 Where things go

| What | Path |
|---|---|
| Games of class K, subject S, chapter N | `src/chapterGames/class<K>/<S>/ch<N>.ts` (stub exists), exports `CHAPTER_<N>_GAMES: ChapterGames` |
| Test (you create it) | `__tests__/chapterGames/class<K>/<S>/ch<N>.test.ts`, calling `describeChapterGames(CHAPTER_<N>_GAMES)` |
| Registry (do not edit) | `src/chapterGames/index.ts` already loads every Class 1 to 5 chapter file |

Subjects: Classes 1 and 2 have `maths`, `hindi` and `english`. Classes 3 to 5 have `maths`, `evs` (The World Around
Us), `hindi`, `english`, `arts` and `physical`. Chapter N is the NCERT file number: `cemm105.pdf` (English medium) and
`chmm105.pdf` (Hindi medium) are Class 3 Maths chapter 5. Keep the stub's `klass`, `subject`, `chapter` and
`topicId`; fill `games`. The Signs Library topic is `class<K>.<S>.<N>`, except EVS, which the library files under
`world` (`class3.world.4`); the stub has it right.

### 7.2 Ids

Game ids start with `c<K>-<S>-ch<N>-` (`c3-maths-ch5-shape-quiz`), so they never clash with Class 6's
`maths-ch5-...` or another class's. `c<K>-<S>-ch<N>-signs` is the automatic sign game's: do not use it.

### 7.3 Rules for young learners (the test checks the numbers)

The rules of section 3 hold, with the minimums unchanged (5 games of 4 kinds, 5 rounds each) and shorter text:

| | Classes 1 and 2 | Classes 3 to 5 |
|---|---|---|
| Title / intro | 40 / 80 | 50 / 120 |
| Question, statement, sentence | 80 | 120 |
| Option, match card, sort item | 30 | 40 |
| Reason (`why`) | 120 | 160 |
| Prompt / order item / bin | 60 / 30 / 20 | 90 / 45 / 25 |
| Quiz and fill-blank options | 2 to 3 | 2 to 4 |
| Match pairs / order cards | 3 to 4 / 3 to 4 | 3 to 5 / 3 to 5 |
| Sort bins / items | 2 / 3 to 6 | 2 to 3 / 3 to 8 |
| Smallest text in a quiz picture | 12 | 12 |

- Write for a child of 6 to 10 who is Deaf and may read slowly: one fact per sentence, words from the book, no
  idioms. Questions about what the learner can see or count work best.
- **Pictures help most here.** Give quiz rounds a `scene` wherever a drawing says it better than words (shapes,
  counting, animals, plants, the weather).
- Keep numbers within what the chapter teaches (a Class 1 chapter on numbers up to 9 asks nothing about 15).
- Language books (Mridang, Santoor, Sarangi, Veena) are about reading a story or poem: ask about its facts and its
  words. English games may keep the English sentence in the `hi` text (section 3, rule 2).
- Arts (Bansuri) and Physical Education (Khel Yoga) are about doing. Games can ask about the ideas and words in
  the chapter (instruments, colours, body parts, rules of a game), not the doing itself.
- A stub passes its test as a stub; as soon as the file has any games, all the rules apply.

### 7.4 The books (read only; never commit them or quote more than a line or two)

- Text, one file per chapter: `/Users/saipher256/Personal/Projects/IsharaAR/isharaar-content-pipeline/.local/ncert-text/class<K>/<file>.txt`
  (`class3/cemm105.txt`, `class3/chmm105.txt`; `…1ps.txt` is the contents). Git-ignored.
- PDFs, to look at a page: `/Users/saipher256/Personal/Projects/NCERT/Class <K>/<English|Hindi>/<Subject>/<Book>/<file>.pdf`
  (`pdftoppm -r 70 -f P -l P -png <pdf> <out>`, then open the PNG).

### 7.5 Commands (from `isharaar-mobile/`)

```sh
npx jest __tests__/chapterGames/class3/maths/ch5.test.ts        # your chapter
npx jest __tests__/chapterGames/allClasses.test.ts              # ids unique across classes, a test per chapter
npx tsc --noEmit
npx eslint src/chapterGames/class3/maths/ch5.ts __tests__/chapterGames/class3/maths/ch5.test.ts --max-warnings 0
PREVIEW_CLASS=3 PREVIEW_SUBJECT=maths PREVIEW_CHAPTER=5 PREVIEW_GAMES=1 npx jest __tests__/lineart/preview.test.ts   # quiz pictures
```

### 7.6 Worked example: Class 3 Maths chapter 5 (Fun with Shapes), from stub to filled

The stub, as it comes:

```ts
export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 5,
  topicId: 'class3.maths.5',
  games: [],
};
```

Filled (abridged: two of the five games, two rounds of each; the full file, which passes the checks as Class 3 and
as Class 1, is `__tests__/chapterGames/_support/fixturePrimary.ts`):

```ts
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
      id: 'c3-maths-ch5-sort',
      kind: 'sort',
      title: bi('Sort the things', 'चीज़ें बाँटो'),
      rounds: [
        {
          prompt: bi('Can it roll?', 'क्या यह लुढ़क सकता है?'),
          bins: [bi('Rolls', 'लुढ़कता है'), bi('Does not roll', 'नहीं लुढ़कता')],
          items: [
            { text: bi('Ball', 'गेंद'), bin: 0 },
            { text: bi('Book', 'किताब'), bin: 1 },
            { text: bi('Wheel', 'पहिया'), bin: 0 },
            { text: bi('Brick', 'ईंट'), bin: 1 },
          ],
          why: bi('Round things roll. Flat things do not.', 'गोल चीज़ें लुढ़कती हैं। सपाट चीज़ें नहीं।'),
        },
        // ...4 more rounds
      ],
    },
    // ...a true/false, a match and an order game
  ],
};
```

The test, `__tests__/chapterGames/class3/maths/ch5.test.ts`:

```ts
import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_5_GAMES } from '@/chapterGames/class3/maths/ch5';

describeChapterGames(CHAPTER_5_GAMES);
```

Then run the commands in 7.5. In the app: Play -> Chapter games -> Class 3 -> Maths -> chapter 5 shows the five games,
plus the sign game when the learner's medium has at least 4 signs in `class3.maths.5`.

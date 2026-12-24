# Writing picture lessons (the authoring guide)

For anyone adding line-art lessons to a Class 6 chapter: Maths (sections 1 to 5) and every other subject
(section 6: Science, Social Science, Hindi, English, Arts, Physical Education, Vocational Education); and to a
Class 1 to 5 chapter (section 7). Read
`docs/line-art-lessons.md` (what exists and why) and the "Rules" in section 3.3 there first. This page is the
practical part. Chapter games have their own guide: `docs/chapter-games-authoring.md`.

## 1. What you are writing

A **chapter** (`src/lineart/lessons/chN.ts`, exports `CHAPTER_N`) holds **sections** (the textbook's 7.1, 7.2...) and
**lessons**. A lesson teaches one idea in 2 to 6 **steps**. A step is **one drawing + one or two sentences** in English
and Hindi, optionally a **quick check** (a question about what the drawing showed).

```ts
import { step, type Lesson } from '@/lineart/lessons/types';

const meaning: Lesson = {
  id: 'ch7-fraction-meaning',            // unique, always starts with the chapter prefix chN-
  section: 'what-is-a-fraction',         // one of the chapter's section ids
  title: { en: 'What a fraction is', hi: 'भिन्न क्या है' },
  steps: [
    step(
      'cut',                              // unique within the lesson
      { en: 'Cut a roti into 4 equal parts. Each part is 1 of 4 equal parts.', hi: '...' },
      d => { /* draw with d (a Draw) */ },
      ['fraction', 'equal'],              // sign titles to link as chips (lower case, must exist in the library)
      { question: {...}, options: [{en:'1/4', hi:'1/4'}, ...], answer: 0, why: {...} },   // optional check
    ),
  ],
};
```

The chapter file exports `CHAPTER_N: Chapter = { number, topicId, title, sections: [...], lessons: [...] }`.
The stub that exists already has the right `number`, `topicId` and `title`; fill `sections` and `lessons`.

## 2. The kit you draw with (read the source, it is short)

| File | What it gives you |
|---|---|
| `lineart/scene.ts` | Types. The scene is **320 × 240**. `Role` = `ink`, `grid`, `primary`, `accent`, `tint`, `glow` |
| `lineart/draw.ts` | `Draw`: `line`, `path`, `poly`, `rect`, `circle`, `dot` (moving marker), `text`, `sideLabel`, `grid`, `cells`. `d.at(t)` / `d.after(s)` move the time cursor. `View` maps world units (cm, cells) into a box. |
| `lineart/frame.ts` | `frameAt(scene, t, lang)` is the picture at time t. Moves: `rotate`, `translate`, `flip` (a fold: a shape travels to its mirror image over a line) |
| `lineart/geometry.ts` | Area, perimeter, `pointAlong`, `reflectPoint`, `arcPoints`, `factorPairs`, `group` (Indian digit grouping), `num` |
| `lineart/gen/shapes.ts` | `View`, `FIT`, `equation`, `place`, `rectCorners`, `triangleFromSides`, `regularPolygon`, `cornerNames`, `rigidFit`, and for side labels **`clearLabel` / `clearLabels`** (anchored on the text's near edge, so a wide label such as "8 cm" never crosses an upright side; prefer them to `outsideLabel` / `sideTexts`, which centre the text on a point) |
| `lineart/gen/numberline.ts` | `numberLine`, `markValue`, `jump`, `signed` (a true minus sign) |
| `lineart/gen/fractions.ts` | `fractionBar`, `fractionCircle`, `fractionLabel`, `mixedLabel` |
| `lineart/gen/angles.ts` | `polar`, `ray`, `angleMark`, `rightAngleMark` |
| `lineart/gen/charts.ts` | `barChart`, `tally` |
| `lineart/lessons/units.ts` | `q(12, 'cm')` writes "12 cm" / "12 सेमी"; `rupees` |
| `lineart/lessons/more.ts`, `perimeter.ts` | Worked examples of lessons: copy their structure |

If you need a drawing helper nobody has written (a clock, a balance, a ruler, a compass...), put it in a **new file** named
for it (for example `lineart/gen/clock.ts`) or at the top of your chapter file. **Do not edit** the shared files above.
The kit stays pure TypeScript: no React, no `react-native` imports, no network, no randomness (a lesson must draw the same
picture every time).

## 3. Rules every step follows

1. **Numbers come from code.** Compute areas, sums, positions, angles from the same variables the picture uses; write them
   into the text with template strings. Never type a result you could compute. Use the textbook's example numbers so a
   learner can check the book, and assert the textbook's printed answers in your chapter test.
2. **One idea per step.** The drawing shows the idea happening: draw-on, shade, move, fold, count. A step is at most 14
   seconds and 420 items. Sequence with `d.at(t)` / `at:` options so things appear in reading order.
3. **Colour is never the only signal.** Use roles, not hex. Emphasise with `stroke` width, `dash`, a label or a shape too.
   `primary` is green, `accent` is gold: both read as text and lines on white.
4. **Text is at least 11 units (use 14+), centred on what it names, never over a line or off the picture.** Give labels
   room: keep drawings inside `FIT` (x 28 to 292, y 22 to 188) or a `View` box with at least 26 units of margin on every
   side where labels go, and leave the bottom strip (y 205 to 235) for `equation(...)`. Check this by looking (section 5).
5. **Captions: one or two sentences, at most 190 characters in each language,** written for a Deaf child who may read
   slowly: short words, one fact per sentence, say what to look at ("Look at the shaded part"). No jargon before it has
   been drawn. Do not rely on a sound or on the learner having read the book.
6. **Hindi follows the textbook's own words** (open the Hindi PDF and reuse its terms: परिमाप, क्षेत्रफल, भिन्न, अंश, हर,
   कोण, सममिति, पूर्णांक...). Use Western digits (0 to 9) as the book does. Write natural, simple Hindi, not a word-for-word
   translation. All Hindi is a **draft for a Hindi-literate Deaf educator to review**; say so in your report, never hide a doubt.
7. **Sign chips (`terms`)** are English sign titles in lower case. Only list a term that exists in the Signs Library. Check:
   `sqlite3 android/app/src/main/assets/starter/library.db "select title from lib_videos where lower(title)='angle' limit 1"`.
   At most 4 per step; list the words the step is about.
8. **Quick checks** (`check`): add one to the step where the idea lands, in at least a third of the lessons. A question about
   the picture just shown, two to four short options (a number, a word, a fraction), exactly one right, the right answer
   computed in code (`answer` is an index; never hard-code a result the code can compute), and a `why` that says the reason in
   one short sentence. Wrong options should be the plausible mistakes (adding instead of multiplying, using the wrong side).
   The learner never loses anything for a wrong answer: after two wrong tries the app shows the right one.
9. **Your own drawings, your own words.** Reuse the textbook's example *numbers and situations*, but draw them yourself in the
   kit's plain line-art style. Do not trace or copy figures from the PDF.
10. **Coverage:** teach every concept, worked example and "Figure it Out"-style idea in the chapter that a picture can teach, in
    textbook order. Skip what a picture cannot teach (cutting and pasting activities, measuring around the school, long
    exercises that repeat an idea already covered) and **list what you skipped and why** in your report.

## 4. Tests

Create `__tests__/lineart/chapterN.test.ts`:

```ts
import { describeChapter } from './_support/chapterChecks';
import { CHAPTER_7 } from '@/lineart/lessons/ch7';

describeChapter(CHAPTER_7);          // both languages, bounds, limits, ids, check validity

describe('the numbers behind the chapter 7 pictures', () => {
  // assert the textbook's printed answers using your own exported helpers/constants
});
```

Export from your chapter file whatever numbers or data a test needs (like `chapter 6` exports `NINE`, `TANGRAM`...), and assert
the textbook's facts from them. Run only your file: `npx jest __tests__/lineart/chapterN.test.ts`.
Also keep `npx tsc --noEmit` free of errors in your files and `npx eslint src/lineart/lessons/chN.ts <other files you made> __tests__/lineart/chapterN.test.ts --max-warnings 0` clean (the project lints with zero warnings).

## 5. Look at your drawings (do not skip this)

Passing tests does not mean the picture is clear. Render it and look:

```
PREVIEW_CHAPTER=7 PREVIEW_LESSON=ch7-fraction-meaning npx jest __tests__/lineart/preview.test.ts
```

(`PREVIEW_LESSON` is an id prefix; leave it out for the whole chapter. `PREVIEW_LANG=hi` for Hindi, `PREVIEW_AT=mid` for the
half-drawn picture.) It prints PNG sheet paths; open each with the Read tool. Check every step for: labels overlapping lines or
each other, text clipped at the frame edge, a drawing too small or too crowded, shading that hides a line, unclear numbering.
Fix and re-render until each picture reads at a glance on a phone. Check at least one Hindi sheet per lesson group too (Hindi
captions are often longer).

Textbook source for a chapter (Hindi book, Unicode text):

```
pdftotext -layout Class_6_Books/Maths/fhgp107.pdf -          # all the text
pdftoppm -r 70 -f 5 -l 5 -png Class_6_Books/Maths/fhgp107.pdf /tmp/ch7p   # a page as an image, then Read it
```
(paths are relative to the repo root `IsharaAR/`, one level above `isharaar-mobile/`).


## 6. Other subjects (Science, Social Science, Hindi, English, Arts, Physical Education, Vocational)

Everything in sections 1 to 5 applies. What is different:

### 6.1 Where things go

| What | Path | Export / rule |
|---|---|---|
| Chapter N of subject S | `src/lineart/lessons/<S>/chN.ts` (stub exists) | `CHAPTER_N: Chapter` with `subject: '<S>'` |
| Lesson ids | inside the chapter | start with `<S>-chN-`, e.g. `science-ch4-poles` (unique across the app; lesson progress is keyed by id) |
| Section ids | inside the chapter | unique within the chapter; `ref` is the book's section number ("4.2") or the chapter number ("4") when the book has none |
| Drawing helpers only you need | top of your chapter file, or a **new** file `src/lineart/gen/<S>/<name>.ts` | never edit shared kit files |
| Test | `__tests__/lineart/<S>/chapterN.test.ts` | `describeChapter(CHAPTER_N)` (prefix and topic are checked from `subject`) |
| Preview | `PREVIEW_SUBJECT=<S> PREVIEW_CHAPTER=N npx jest __tests__/lineart/preview.test.ts` | add `PREVIEW_LANG=hi` for Hindi |

Subjects: `maths`, `science`, `social`, `hindi`, `english`, `arts`, `physical`, `vocational`. The chapter's
`number`, `topicId` (`class6.<S>.N`, the Signs Library topic) and bilingual `title` are already in the stub;
keep them. The registry (`src/lineart/lessons/index.ts`) already loads every chapter file; you never touch it.
Once a chapter has lessons, "Learn using visuals" in Books and the Picture lessons card in the Signs Library
open it automatically.

Books (Hindi medium, Unicode text): `Class_6_Books/Science/fhcu1NN.pdf`, `SST/fhes1NN.pdf`, `Hindi/fhml1NN.pdf`,
`English/fepr1NN.pdf` (English only), `Arts/fhkr1NN.pdf`, `Physical/fhky1NN.pdf`, `vocational/fhkb1NN.pdf`
(`NN` = chapter, two digits). `pdftotext -layout <pdf> -` gives the text; `pdftoppm -r 70 -f P -l P -png <pdf> <out>`
a page image to look at.

### 6.2 Language and the Hindi medium

- Lessons and games show the learner's **study medium** (Hindi medium shows `hi`), or the app language when no
  medium is set (`useContentLanguage`). Write both languages for everything; the Hindi is what most learners see.
- Hindi follows the Hindi book's own words (प्रकाश संश्लेषण, महाद्वीप, ध्रुव, स्थलरूप, लय, ताल, आसन...). Short, plain
  sentences; Western digits. All Hindi is a **draft** for a Hindi-literate Deaf educator: list your doubts.
- Sign chips (`terms`) are sign titles that exist in the library, in lower case (section 3, rule 7): English titles,
  or a Hindi title exactly as the library writes it. Check with
  `sqlite3 android/app/src/main/assets/starter/library.db "select v.title, v.lang from lib_videos v join lib_video_topics t on t.video_id = v.id where t.topic_id = 'class6.science.4'"`
  (or search one title as in rule 7).

### 6.3 Drawing people, animals and things: `lineart/gen/figures.ts`

```ts
import { animal, front, ground, person, personMoves, thing, glyph } from '@/lineart/gen/figures';

step('greet', caption, d => {
  ground(d);                                                     // grid line at y 196
  person(d, { at: [80, 196], pose: 'wave', look: 'girl', height: 110 });   // side view, feet at (80, 196)
  front(d, { at: [170, 196], pose: 'namaste', height: 110 });     // front view (yoga, dance, greeting)
  animal(d, 'cow', { at: [260, 196], scale: 0.9, facing: 'left' });
  thing(d, 'sun', { at: [285, 40], size: 18 });                   // centred on `at`
});
```

- **People:** `person` (side view, poses `stand walk run jump sit eat hold throw say kick bend squat armsUp point
  wave catch push dig`, `look: 'boy' | 'girl' | 'adult' | 'woman'`, `holding: <thing>`) and `front` (front view,
  poses `stand armsUp armsOut wave star tree sitCrossed namaste handsOnHips squat sideBend triangle oneLeg clap`).
  Your own pose: pass a `Pose` (side; joint angles, see `lineart/figure/rig.ts`) or a `FrontPose`
  (`{ arms: [[shoulder, elbow], [shoulder, elbow]], legs: [[hip, knee], [hip, knee]], hipY?, tilt? }`, degrees
  from straight down, positive opens outward; start from `frontPose('stand')`).
- **Movement:** `personMoves(d, { at, poses: ['stand', 'squat', 'jump'], every: 0.6 })` is a flip-book (each
  pose shown in turn, the last stays). Or a `move` (slide, turn) on any placement: `{ move: { at: 1, dur: 1,
  translate: [80, 0] } }`. `rotate: 90` lays a figure down.
- **Animals:** `dog cat horse lamb` (they can `action: 'walk' | 'run' | 'jump' | 'sit' | 'eat'`, `time` picks the
  moment) and `cow bird fish butterfly ant snail frog elephant hen` (still).
- **Things** (`thing(d, name, { at, size })`, `size` is half the width): kit objects `ball bag book flower banana
  glass basket bell food`, places `tree house school table bed mat hut mountain` (these stand on `at`), sky and
  land `sun moon star cloud rain drop water river globe compass`, plants `plant leaf seed`, home `pot diya bowl
  spoon apple carrot bottle bucket`, school, science and art `magnet thermometer ruler pencil brush palette
  scissors paper seal mask kite`, music `drum flute sitar tabla`, sport `pole goal whistle`, and `arrow`. See them
  all: `PREVIEW_FIGURES=1 npx jest __tests__/lineart/preview.test.ts`.
- **Missing something?** Write a `Glyph` (a function that draws with a `Pen` in a -1..1 box, y down) in your own
  file and draw it with `glyph(d, myGlyph, { at, size })`. Example: `const veena: Glyph = p => { p.ring([-0.5, 0.4],
  0.45); p.line([[-0.1, 0.2], [1, -0.9]]); };`
- Every placement takes `start`, `dur`, `every` (parts one after another), `role`, `far`, `dash`, `hideAt`, `move`.
  Keep the 26-unit margin of rule 4: people are about 135 units tall at `scale: 1`, so use `height: 90..120`.

### 6.4 What a lesson looks like, by kind of chapter

The drawing still shows one idea happening; the caption still says what to look at. Teach the chapter's ideas
in the book's order, then list what you skipped and why.

- **Science** (magnets, states of water, separation, living things): the process as a sequence. Draw the setup,
  then the change (`move`, `personMoves`, things appearing one after another): ice -> water -> vapour with
  `thermometer` and arrows; a `magnet` pulling a pin (`move.translate`); a sieve or winnowing with a `person`.
  Numbers (temperatures, lengths) come from code as in Maths.
- **Social Science** (maps, landforms, history, democracy): simple maps you draw yourself (a `globe` with the
  equator, a `compass` rose, a grid of latitude and longitude lines), landforms with `mountain`, `river`,
  `water`; a timeline as a number line of years (`gen/numberline.ts`); a panchayat or ward as people in a
  row with labels. Never trace the book's maps; label only what the lesson needs.
- **Hindi (Malhar) and English (Poorvi): stories and poems.** One step per moment of the story: who, where, what
  happens, how it ends, and what the word or line means. Draw the characters with `person`/`animal` (Baba
  Bharati and Sultan the horse; the crow and the fox; the boy and the tree). Quote at most a line or two of the
  text, never whole stanzas or paragraphs (copyright, and reading load). For a poem, show its picture and its
  feeling (the first drop of rain on dry earth: `cloud`, `rain`, `plant` sprouting), then one step on a key
  word's meaning. In English chapters the `en` caption may quote the English word or line; the `hi` caption
  explains it in Hindi (and may repeat the English word in quotes).
- **Arts** (drawing, crafts, printing, music, dance, theatre): show the technique as steps: a shape becoming a
  drawing, a paper fold (`flip` move), a `seal` print stamped (`move`), a rhythm as beats on a line (taal: claps
  as dots in time, `d.at`), an instrument with its name, a dance or theatre pose with `front`, a `mask`.
- **Physical Education** (games, motor skills, kho-kho, handball, yoga): the movement as a flip-book of
  `person` or `front` poses on a `ground` line; the field from above as a plan (rectangles, `pole`s, `goal`s)
  with players as dots or small people; for yoga name the asana in both languages and show the start and end
  pose. Never show anything unsafe.
- **Vocational Education** (kitchen garden, biodiversity register, maker skills, animation, museum, cooking
  without fire): the project as a sequence of steps with the tools it uses (`plant`, `bucket`, `scissors`,
  `bowl`, `spoon`); no knives or flames.

## 7. Classes 1 to 5

Every Class 1 to 5 chapter already has a lessons file (a stub with no sections or lessons), registered. Everything in
sections 1 to 6 applies, with the differences below. The full contract (also for chapter games) is at the top of
`docs/plans/2026-12-24-class1-5-lessons-and-games.md`.

### 7.1 Where things go

| What | Path | Export / rule |
|---|---|---|
| Chapter N of class K, subject S | `src/lineart/lessons/class<K>/<S>/ch<N>.ts` (stub exists) | `CHAPTER_<N>: Chapter`; keep `klass`, `subject`, `number`, `topicId` and `title: chapterTitle(K, S, N)` |
| Lesson ids | inside the chapter | start with `c<K>-<S>-ch<N>-` for every subject, Maths too: `c3-maths-ch5-triangle` |
| Section ids | inside the chapter | unique within the chapter; `ref` is the chapter number (`'5'`) when the book has no numbered sections |
| Drawing helpers only you need | top of your chapter file, or a **new** file `src/lineart/gen/class<K>/<S>/<name>.ts` | never edit shared kit files |
| Test (you create it) | `__tests__/lineart/class<K>/<S>/chapter<N>.test.ts` | `describeChapter(CHAPTER_<N>)` |
| Preview | `PREVIEW_CLASS=<K> PREVIEW_SUBJECT=<S> PREVIEW_CHAPTER=<N> npx jest __tests__/lineart/preview.test.ts` | add `PREVIEW_LANG=hi` for Hindi |

Subjects: Classes 1 and 2 have `maths`, `hindi` and `english`. Classes 3 to 5 have `maths`, `evs` (The World Around
Us), `hindi`, `english`, `arts` and `physical`. Chapter N is the NCERT file number (`cemm105.pdf` and `chmm105.pdf`
are Class 3 Maths chapter 5). The Signs Library topic is `class<K>.<S>.<N>`, except EVS: `class<K>.world.<N>`. Once a
chapter has lessons, "Learn using visuals" on its downloaded book, the Picture lessons card on its library topic and
the link from its chapter games all open it.

### 7.2 Rules for young learners (the test checks the numbers)

| | Classes 1 and 2 | Classes 3 to 5 |
|---|---|---|
| Lessons per written chapter | at least 5 | at least 5 |
| Steps per lesson | 2 to 5 | 2 to 6 |
| Quick check | in every lesson | in every lesson |
| Lesson title | 40 | 50 |
| Caption | 100 | 140 |
| Check question / option / why | 80 / 30 / 120 | 100 / 35 / 140 |
| Smallest text in a picture | 12 | 12 |

- Lengths are characters, in each language. A stub passes as a stub; as soon as the file has lessons, all the rules
  apply.
- A very short chapter (a four-line poem, say) may ask for fewer lessons, never below 3, with the reason in the
  test: `describeChapter(CHAPTER_7, { minLessons: 3 }); // the poem has two ideas`.
- One idea per lesson and one fact per caption. The picture carries the idea; the caption names what to look at.
  Use words from the book, Western digits, no idioms.
- Every lesson ends with a quick check the child can answer from the picture.
- Language books (Mridang, Santoor, Sarangi, Veena): draw the story's scenes and its new words. Arts (Bansuri) and
  Physical Education (Khel Yoga): draw the ideas, the things and the poses (`front`, `personMoves` in
  `lineart/gen/figures.ts`).
- Sign chips (`terms`) must be titles in the Signs Library. A worktree has no copy of the library; read the main
  checkout's, read-only: `sqlite3 -readonly /Users/saipher256/Personal/Projects/IsharaAR/isharaar-mobile/android/app/src/main/assets/starter/library.db "select v.title, v.lang from lib_videos v join lib_video_topics t on t.video_id = v.id where t.topic_id = 'class3.maths.5'"`.

### 7.3 The books (read only; never commit them or quote more than a line or two)

- Text, one file per chapter: `/Users/saipher256/Personal/Projects/IsharaAR/isharaar-content-pipeline/.local/ncert-text/class<K>/<file>.txt`
  (`class3/cemm105.txt`, `class3/chmm105.txt`; `…1ps.txt` is the contents). Git-ignored.
- PDFs, to look at a page: `/Users/saipher256/Personal/Projects/NCERT/Class <K>/<English|Hindi>/<Subject>/<Book>/<file>.pdf`
  (`pdftoppm -r 70 -f P -l P -png <pdf> <out>`, then open the PNG).

### 7.4 Commands (from `isharaar-mobile/`)

```sh
npx jest __tests__/lineart/class3/maths/chapter5.test.ts        # your chapter
npx jest __tests__/lineart/allClasses.test.ts                   # wiring, ids unique across classes, a test per chapter
npx tsc --noEmit
npx eslint src/lineart/lessons/class3/maths/ch5.ts __tests__/lineart/class3/maths/chapter5.test.ts --max-warnings 0
PREVIEW_CLASS=3 PREVIEW_SUBJECT=maths PREVIEW_CHAPTER=5 npx jest __tests__/lineart/preview.test.ts   # then look at every sheet
```

### 7.5 Worked example: Class 3 Maths chapter 5 (Fun with Shapes), from stub to filled

The stub, as it comes:

```ts
import { chapterTitle } from '@/lineart/lessons/subjects';
import type { Chapter } from '@/lineart/lessons/types';

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 5,
  topicId: 'class3.maths.5',
  title: chapterTitle(3, 'maths', 5),
  sections: [],
  lessons: [],
};
```

Filled (abridged: one of the five lessons; the full file, which passes the checks as Class 3 and as Class 1, is
`__tests__/lineart/_support/fixturePrimary.ts`). The number of corners in the caption and in the check come from
the drawing, so they cannot disagree:

```ts
import type { Draw } from '@/lineart/draw';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = (en: string, hi: string): Bi => ({ en, hi });

export const TRIANGLE: Pt[] = [
  [160, 50],
  [240, 180],
  [80, 180],
];

/** Numbers each corner, one after another. */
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
  lessons: [triangle /* , and at least 4 more: circle, square, what rolls, shapes around us */],
};
```

The test, `__tests__/lineart/class3/maths/chapter5.test.ts`:

```ts
import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, TRIANGLE } from '@/lineart/lessons/class3/maths/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 maths chapter 5 pictures', () => {
  it('draws a triangle with 3 corners', () => expect(TRIANGLE.length).toBe(3));
});
```

Then run the commands in 7.4 and look at every preview sheet, in English and in Hindi.

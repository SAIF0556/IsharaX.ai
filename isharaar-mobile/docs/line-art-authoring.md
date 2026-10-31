# Writing picture lessons (the authoring guide)

For anyone adding line-art lessons to a Class 6 Maths chapter. Read `docs/line-art-lessons.md` (what exists and
why) and the "Rules" in section 3.3 there first. This page is the practical part.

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

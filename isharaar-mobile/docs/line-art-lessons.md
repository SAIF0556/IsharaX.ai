# Picture lessons: line-art explanations for Class 6 Maths

> **Update 2026-10-31: all ten chapters.** This page began as the chapter 6 write-up (sections 1 to 6 below still
> describe it and the kit). Since then the lessons grew to **all ten Class 6 Maths chapters: 210 lessons, 638 steps and
> 242 quick checks** (section 7), reached from the Books tab ("Learn using visuals", section 7.1). How to write more
> lessons: `docs/line-art-authoring.md`.

# Chapter 6 write-up

**Status:** implemented, not yet run on a device. **All Hindi text is a draft** and needs review by a
Hindi-literate Deaf educator (see "Review"). **Repo:** `isharaar-mobile` only.
Background: `docs/design-notes/maths-module-and-line-art-kit.md` (the discussion that led here).

## 1. What it is

Short animated drawings that explain every concept of NCERT Class 6 Maths chapter 6, *Perimeter and
Area* (Hindi book `fhgp106`). There are **31 lessons and 84 steps**. Each step is one drawing plus one
or two sentences in English or Hindi. There is no audio and no video file: the app draws each picture
itself from a few hundred bytes of data, so the lessons work offline and add almost nothing to the app size.

Where it shows up:

- Library → Class 6 → Mathematics → *Chapter 6 · Perimeter and Area* shows a **Picture lessons** card at
  the top. It opens the lesson list, grouped as the textbook groups it (Perimeter, More or less, Area,
  Area of a triangle).
- A lesson plays one step at a time: Previous / Play again / Next at the bottom, dots for progress.
- Under each sentence, **sign chips** link to the ISLRTC sign for the step's key words (perimeter, area,
  rectangle...) when the Signs Library has one. Words without a sign show no chip.

## 2. Coverage of the chapter

Every row is a lesson (`lineart/lessons/*.ts`). Numbers in the pictures are computed by code, and a test
checks each worked example against the textbook's printed answer.

| Textbook | Concept | Lesson id |
|---|---|---|
| 6.1 | What perimeter is, sum of the sides | `perimeter-meaning` |
| 6.1 | Rectangle: 2 × (l + w) | `perimeter-rectangle` |
| 6.1 | Square: 4 × side (photo frame) | `perimeter-square` |
| 6.1 | Triangle: sum of three sides | `perimeter-triangle` |
| 6.1 | Laps round a park (Usha, 3 × 300 m) | `perimeter-laps` |
| 6.1 | Missing side from the perimeter (rectangle, triangle) | `perimeter-missing-side` |
| 6.1 | Same wire or thread, different shapes (16 cm; 36 cm into square, triangle, hexagon) | `perimeter-wire` |
| 6.1 | Cost of a fence (540 m × ₹40) | `perimeter-fence` |
| 6.1 | Akshi and Toshi's tracks, laps, and the A/B/C and X/Y/Z marks | `perimeter-race` |
| 6.1 | "Think deeper": 350 m race with different loops, staggered start | `perimeter-staggered` |
| 6.1 | Triangle on dots: a slanting side is longer | `perimeter-dot-grid` |
| 6.1 | Nine squares: smallest 12, largest 20, two shapes with 18 | `nine-squares` |
| 6.1 | Adding a square: +2, 0 or −2 | `add-square` |
| 6.2 | What area is; counting unit squares | `area-meaning` |
| 6.2 | Rectangle l × w, square s × s | `area-rectangle-square` |
| 6.2 | Floor minus carpet (20 − 9 = 11) | `area-carpet` |
| 6.2 | Plot minus four flower beds (120 − 64 = 56) | `area-flower-beds` |
| 6.2 | Splitting a shape into rectangles | `area-split` |
| 6.2 | Missing side from the area; area puzzles | `area-find-side` |
| 6.2 | How many fit (200 coconut trees) | `area-how-many-fit` |
| 6.2 | Cost per 100 sq m (₹8,000) | `area-cost` |
| 6.2 | House plan: missing measures, areas add up to the plot | `area-floor-plan` |
| 6.2 | Tangram: comparing areas (D = C + E, whole = 16 C) | `area-tangram` |
| 6.2 | Estimating area by counting squares (the four counting rules) | `area-estimate` |
| 6.2 | Why squares, not circles | `area-why-squares` |
| 6.2 | Same area, different perimeter (24 and 32) | `area-same-perimeter-differs` |
| 6.3 | A diagonal halves a rectangle; turn one half onto the other | `triangle-half-rectangle` |
| 6.3 | Triangle on a grid as half a rectangle | `triangle-on-grid` |
| 6.3 | Any triangle: ½ × base × height | `triangle-general` |
| 6.3 | Slide the top corner: different triangles, same area | `triangle-slide-apex` |
| 6.3 | Shapes of rectangles and triangles | `triangle-composite` |

**Not drawn** (and why):

- Hands-on activities that need paper, a tape measure or the school grounds: cutting and measuring
  random shapes, "find the area of the corridor / playground", cutting the tangram from the book.
- Worked examples that repeat a concept already covered (the table-cloth lace is the rectangle
  perimeter again).
- The second floor plan (Charan's house). Sharan's plan is covered because every missing measure follows
  from the given ones; Charan's figure is not fully legible in the PDF.
- Textbook questions that are exercises with no new idea.

**Where a picture is our own example, not the book's figure:** the dot-grid triangle (two sides of 3
units), the nine-square shapes with perimeter 18, the C-shape for "adding a square", the L-shaped plot,
the house roof, the traced shape for counting squares, and the 4 × 4 tangram layout (the pieces and their
areas match the book's A to G; the layout is checked to tile the square exactly).

## 3. Design

### 3.1 The kit (`src/lineart/`)

Pure TypeScript. **Nothing in it imports React or react-native**, so it can later move into its own
package without changes, and the same scenes can be drawn on the phone, in a test, or in the pipeline.

| File | Job |
|---|---|
| `scene.ts` | Types: `Scene`, `Item`, `Frame`, `Bi` (English + Hindi text), `Role` (colour roles) |
| `geometry.ts` | Area, perimeter, points along a path, squares on a grid, exact cell coverage, factor pairs, Indian digit grouping |
| `draw.ts` | `Draw` (builds a scene top to bottom; `at`/`after` set the time) and `View` (maps metres or cells into the 320 × 240 picture) |
| `frame.ts` | `frameAt(scene, t, lang)`: **the picture at time t, a pure function.** `toSvg` writes a frame as SVG text |
| `gen/shapes.ts` | Generators: rectangles, triangles from side lengths, regular polygons, side and corner labels, running-track loops, `rigidFit` (the turn that lays one triangle on another) |
| `lessons/` | The content: `perimeter.ts`, `more.ts`, `area.ts`, `triangle.ts`, `index.ts` (`CHAPTER_6`) |

A scene is a list of items (path, circle, text, moving dot). Each item has a start time and a duration;
paths draw on, text fades in, a `move` turns or slides an item. Animation is only `frameAt`, so a test or
a golden file can ask for any frame.

### 3.2 The app (`src/features/concepts/`)

`LineArtView` draws a frame with `react-native-svg`. `useSceneClock` advances time at about 24 frames a
second and stops at the end; unchanged items are not redrawn. `ConceptLessonScreen`, `ConceptListScreen`
and `PictureLessonsCard` are the screens; routes `ConceptList` and `ConceptLesson` were added.

### 3.3 Rules the content follows

- **Colour is never the only signal.** Colours are roles (`ink`, `grid`, `primary`, `accent`, `tint`,
  `glow`) mapped to the current theme, with a separate high-contrast mapping. Emphasis also changes the
  stroke width or makes the line dashed, and counted squares carry a label (1, ½, ×).
- **Numbers come from code.** Perimeters, areas and positions on a track are computed, then written into
  the picture and the sentence. The textbook's printed answers are asserted in tests.
- **Reduced motion:** when the system setting or calm mode is on, the finished picture shows at once and
  the Play again button is hidden.
- **Cost limits** (tested for every step): at most 420 items, at most 14 seconds, all points inside the
  picture (checked at four moments of each step), text at least 11 units (about 12 dp).
- **Offline:** no network access; the only database read is the sign lookup for the chips.

### 3.4 Adding a lesson

1. Add a `Lesson` to the right file under `lineart/lessons/` using `step(id, caption, draw, terms)`.
   Compute every number in the picture from the geometry; write the English and Hindi sentence together.
2. Add it to the list at the bottom of that file (the order is the order learners see).
3. Run `npm test`. The chapter test checks both languages, the picture bounds, the size limits and the
   textbook numbers you add.

## 4. Tests (`__tests__/lineart/`)

- `geometry.test.ts`, `frame.test.ts`: the maths, `frameAt` (draw-on, hide, move, language, purity) and a
  golden `toSvg` string.
- `chapter6.test.ts`: for every lesson and step, both languages are present and clean, and every frame is
  in bounds. It also proves facts about the content: the tangram pieces tile the square, the house plan
  tiles its plot, the nine-square perimeters, the +2/0/−2 rule, the four counting rules in the estimate
  lesson, and the printed answers of the worked examples.
- `conceptScreens.test.tsx`: stepping, Hindi, sign chips, finishing, reduced motion, the list, the card
  and the clock.

## 5. Review

1. **Hindi text** (captions, titles, labels) was written to follow the book's vocabulary (परिमाप,
   क्षेत्रफल, आयत, वर्ग, भुजा) but is unreviewed. It must be checked by a Hindi-literate Deaf educator
   before release (the same rule as the UI strings).
2. **Pedagogy:** a maths teacher should check the order and wording of each lesson against how the
   chapter is taught; the lessons follow the textbook order but compress several pages into a step.
3. **Reading level:** captions are one or two sentences, but several are long (up to about 190
   characters). A Deaf educator may want shorter sentences.
4. **Not verified on a device:** frame rate on a low-end phone, TalkBack reading of the drawings, and how
   Devanagari looks inside the drawing text.

## 6. Next steps

- Show a lesson's pictures inside the book reader when a learner taps a chapter 6 page.
- Remember which lessons a learner has finished (a `settings` key, like the Hindi fallback's data).
- A preview page that lists every step (the `toSvg` output) for reviewers.
- Extract `src/lineart/` into its own package when a second consumer (the explainers or the content
  pipeline) needs it; the kit is already free of app imports.
- The other nine chapters: chapter 7 (Fractions) and chapter 10 (The Other Side of Zero) are the next
  candidates from the design note.


## 7. Learn using visuals (all chapters)

### 7.1 How a learner gets there

In **Books**, tapping a book opens a sheet with two choices: **Show the PDF** (the page reader with tappable words,
unchanged) and **Learn using visuals** (the book's chapter as picture lessons, with "N of M lessons done"). The second is
switched off, with "coming soon", for a book that has no lessons (any book that is not a Class 6 Maths chapter). A book is
matched to its chapter by its stored file name (`books/bundled-fhgp106.pdf` or the `fegp` English code) or, for a downloaded
book, by its title "Maths – Chapter 6" (`chapterForBook`). The chapter's lessons can also be opened from the Signs Library
(Class 6 > Mathematics > a chapter > "Picture lessons").

**The path** (`ConceptListScreen`): a chapter card with a progress bar and Start / Continue / Do again, then each textbook
section as a header with its lessons on a numbered rail (a tick once finished). **The lesson** (`ConceptLessonScreen`): a
progress bar, the animated drawing, the sentence in a bubble, sign chips for its key words, and Continue. A step can carry a
**quick check** (`CheckCard`): the learner taps an answer; a right answer turns green with a tick, a wrong one red with a cross
and "Not quite. Try again."; after two wrong tries the right answer is shown, so nobody is stuck; Continue waits for the
check. The last step shows "Lesson complete!" with a celebration (not when motion is off), the chapter progress and the next
lesson. Finished lessons are remembered per learner on the phone (`settings.getLessonsDone`).

### 7.2 What is in each chapter

| Ch | Title | Sections | Lessons | Steps | Quick checks |
|---|---|---|---|---|---|
| 1 | Patterns in Mathematics | 6 | 16 | 41 | 16 |
| 2 | Lines and Angles | 11 | 22 | 71 | 28 |
| 3 | Number Play | 12 | 15 | 60 | 23 |
| 4 | Data Handling and Presentation | 5 | 20 | 57 | 23 |
| 5 | Prime Time | 6 | 19 | 62 | 29 |
| 6 | Perimeter and Area | 4 | 31 | 84 | 29 |
| 7 | Fractions | 10 | 24 | 67 | 28 |
| 8 | Playing with Constructions | 6 | 19 | 61 | 19 |
| 9 | Symmetry | 5 | 20 | 53 | 22 |
| 10 | The Other Side of Zero | 6 | 24 | 82 | 25 |

Each chapter lives in `src/lineart/lessons/chN.ts` (chapter 6 in four files). Chapter-specific drawing helpers:
`gen/numberplay.ts` (3), `gen/lineAngleTools.ts` (2), `gen/datahandling.ts` (4), `gen/primetime.ts` (5),
`gen/fractionStrips.ts` (7), `gen/ch8tools.ts` (8), `gen/symmetry.ts` (9), `gen/integers.ts` (10); shared ones:
`gen/numberline.ts`, `fractions.ts`, `angles.ts`, `charts.ts`. A new `flip` move folds a shape over a line (symmetry).
The registry (`lessons/index.ts`) loads each chapter defensively: a data mistake in one chapter shows it as "coming soon"
and is logged, rather than crashing the app; the tests import chapters directly so such a mistake still fails the build.

Notes from the writers worth knowing:

- **Ch 3:** by the book's own rule the supercell table has five supercells (5785 too); the book colours four. The lesson says 5 and the test records it.
- **Ch 4:** the tiger graph is drawn as an exact swap (3000 and 2200); the book's bars are about 2900 and 2200.
- **Ch 8:** the book has no perpendicular bisector or compass-built 60°/90° angle; none were invented.
- **Ch 9:** the book never defines "order of rotation"; lessons use its term "angles of symmetry".
- **Ch 10:** the sea-level cross-section uses our own heights (the book's figure prints none), and says so.
- **Ch 6** was re-laid out after a visual review (about 45 steps had clipped or colliding labels), then given 29 quick checks in 28 of its 31 lessons. The three without: `area-why-squares` (its answer cannot be computed) and `perimeter-rectangle` / `triangle-composite` (the screen test walks through them with Next, which an unanswered check blocks). Several older drawings still use typed-in numbers; the checks use constants with the same values, not yet shared with the drawing code.

### 7.3 Review before release

1. **All Hindi is a draft** for a Hindi-literate Deaf educator. Phrases the writers were unsure about: ch1 छलाँग, घेरा, उभार, परत, रूपरेखा, सुनहरा/धूसर, क्रमागत; ch2 प्रतिच्छेदी रेखाएँ, मध्य-बिंदु, घूर्णन भुजा, कब्जा, प्राप्तांक, अंतराल; ch3 हर कदम, खाना, धारीदार स्तंभ, जीत, the place-value abbreviations tth/th/h/t/u (as printed in the Hindi book); ch4 सतोलिया, चेहरा, विविध, डैश रेखा; ch5 कोई नहीं, खूँटी, छायांकित, सार्व अभाज्य; ch7 भाग/योग/गुणन विधि, न्यूनतम पदों में; ch8 छूट गया, सहायक रेखा, चाँदे, खुलाव; ch9 परितः, संपाती रहता है, खाँचों, पंचभुज/अष्टभुज; ch10 भूत घर, अंतरिक्ष (floor names), दोनों नहीं, कम गर्म दिन, ऋणात्मक (the PDF text shows ॠणात्मक).
2. **Pedagogy** by a maths teacher: order, wording and the choice of what was left out (each chapter writer listed what it skipped and why: hands-on activities, repeats, open-ended questions).
3. **Sign chips**: each step lists only English sign titles that exist in `library.db` (checked when written); re-check after a library rebuild.
4. **On a real low-end phone:** frame rate of the longest drawings (Number Play, Prime Time sieve), TalkBack reading of the drawings, and Devanagari inside the pictures.

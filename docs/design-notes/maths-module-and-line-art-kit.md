# Design notes: Maths module and the shared line-art kit

**Status:** discussion recorded 2026-10-30. Sections 1–7 are the original discussion. **Update 2026-10-31:**
the first part is built (see section 8): a line-art kit inside the mobile app, with picture lessons
for Class 6 Maths chapter 6. Decisions marked "open" still need an answer.
Related: `IsharaAR — Picture Meaning Technical Document.md` (root), `isharaar-explainers/`,
`isharaar-mobile/docs/hindi-sign-fallback.md`.

## 1. Maths module (Class 6)

### Starting facts (checked in the project)

- Book: NCERT Class 6 Maths, `Class_6_Books/Maths/fhgp101–110.pdf`. Ten chapters: Patterns in
  Mathematics, Lines and Angles, Number Play, Data Handling and Presentation, Prime Time, Perimeter
  and Area, Fractions, Playing with Constructions, Symmetry, The Other Side of Zero.
- `library.db` already has topics `class6.maths.1`–`.10` with 299 videos mapped (673 in the wider
  `maths` area).
- Spot-check: most core terms already have ISLRTC English videos (prime number, composite number,
  factor, multiple, perimeter, area, fraction, numerator, denominator, angle, symmetry, integer,
  negative number, number line, mean, pictograph, bar graph, decimal, place value, equation,
  expression, variable and more).
- Number videos exist for 0–20, tens, hundred, thousand, lakh and crore.
- Not yet checked: videos for operators (plus, minus, times, divided by, equals).

### Idea

The maths module is mostly **not** about new videos (no emotions or adjectives needed). It is about
numbers, symbols and terms. Three kinds of content, three approaches:

| Kind | Examples | Approach |
|---|---|---|
| Terms | prime number, perimeter, numerator | Existing ISLRTC videos grouped by chapter; mostly data wiring. |
| Numbers and symbols | 247, 3/4, +, ×, =, 90° | Shown as print; read in sign by chaining digit and place-value videos (like fingerspelling is composed from letter clips). |
| Ideas | factors of 24, area of a rectangle, equivalent fractions | Interactive pictures drawn by the app (number line, fraction bars, grids, angles); numbers computed by code. |

### Proposed order

1. Chapter vocabulary: a Maths section with each chapter's terms as cards.
2. Number and expression reader: tap `3 × 4 = 12` on a book page and see it signed as a chain.
3. Interactive pictures for three chapters first: Perimeter and Area, Fractions, The Other Side of Zero.
4. Practice: reuse the existing games with maths items (number ↔ sign ↔ picture).

### Open decisions

1. How are multi-digit numbers signed in ISL (digit by digit or by place value)? A Deaf educator must confirm before the number composer is built.
2. Do ISLRTC videos exist for the operators? Check the library; any gaps are the only likely new recordings.
3. In-app interactive drawings (recommended: offline, small, work for any numbers) versus video explainers.
4. Devanagari numerals (०१२३) as an option in Hindi mode?

## 2. Shared line-art kit

### Idea

One kit of line-art serves: Picture Meaning (sentence animations), maths pictures, explainer videos
and Chain Card concept pictures. Otherwise three renderers get built separately.

**Draw once, render twice.** The app already has `react-native-svg` and `reanimated`; the explainers
use Remotion (React drawing SVG). If drawings are stored as data and animation is a pure function of
time (`frameAt(scene, t)`), two thin renderers draw identically: live on the phone, and in the
pipeline (to mp4/WebP only where a file is needed).

This changes the Picture Meaning plan: it assumes about 100 KB mp4 clips per sentence, but a scene
is about 1 KB of JSON. If the app draws on device, the kit ships once (a few hundred KB) and packs
shrink about 100×. Risk: frame rate on low-end phones; pre-rendered WebP stays as the tier-C fallback.

### Four layers

1. **Style and engine:** one stroke width, round caps, monochrome plus one emphasis colour (never colour alone), timeline primitives (draw-on, move, scale, highlight, count, fold, shade), a separate text layer for English/Hindi labels and digit style.
2. **Maths generators (code-drawn, no artist):** number line, fraction bars and circles, grids and arrays, angles, shapes with measurements, symmetry fold lines, bar graphs and pictographs, place-value blocks. Drawn from the numbers, so always correct (the explainers' rule: the model proposes, code computes).
3. **Rigged figures and action loops:** boy, girl and so on, with poses and a cycle per verb. The only layer needing real design work; serves Picture Meaning.
4. **Objects and nouns:** open outline icon sets (for example Tabler, MIT; Lucide, ISC) give thousands of consistent-stroke objects; verify licences; hand-make what is missing.

### Why this is better

One visual grammar; golden-file SVG snapshot tests in CI; reviewers approve a cue or figure once for
every consumer; small packs; vectors stay sharp at any zoom.

### Risks

Style consistency (write the style guide first); figure design effort (the corpus study shows which
figures and actions matter); performance on a real 2 GB phone must be measured; Remotion's licence has a
company-size threshold, so check it before commercial use of the pipeline renderer.

## 3. Packaging: separate project

User preference: build it as a separate project and integrate it as a package.

### Facts about this repo

One git repo with sibling projects (`isharaar-mobile`, `-content-pipeline`, `-explainers`, `-infra`).
Mobile already takes `@isharaar/ocr` from a `file:./modules/isharaar-ocr` link. Mobile pins every
dependency exactly and a guardrail test fails CI if a version floats. Mobile runs on Metro (React
Native); the pipeline and explainers run TypeScript on Node 22 and Remotion.

### Suggestion

- Own repo `isharaar-lineart` with its own CI and releases; published privately (GitHub Packages or a private npm scope); consumers pin exact versions.
- Ship **compiled ESM plus type files**, not TypeScript source (Metro and Node both load compiled JS reliably).
- Entry points: `@isharaar/lineart` (core: style, scene types, timeline, maths generators; pure TS, no React, no runtime dependencies), `/react-native` (react-native-svg + reanimated), `/dom` (react-dom, for Remotion and the pipeline), `/schema` (shared scene validation).
- Peer dependencies match the app's pins (RN 0.86.3, react-native-svg 15.15.4, reanimated 4.5.1; react 19.3.0 on the Remotion side).
- Rules: offline and pure; scenes record kit and grammar version, and the app refuses a pack needing a newer kit; every asset has a review status (`draft` → `approved`) and release builds bundle only approved ones; a credits file lists every third-party asset's licence and source; assets import individually (tree-shakeable) to protect the 80 MB budget.
- Quality tooling: golden SVG tests, property tests for the generators (a 3/4 bar always has 4 parts, 3 shaded), and a preview gallery web page for reviewers and Deaf educators.
- Dev workflow: Metro does not always follow symlinked packages outside the app, so use a `file:` link to the built package, add its folder to Metro `watchFolders`, and a one-command build-and-relink script; switch to normal versioned installs once the API settles.
- Consumers: mobile (maths visuals, Picture Meaning playback, concept pictures); explainers (replace hand-written scenes like `Pythagoras.tsx`, keep `src/verify/`); content pipeline (validates scenes, renders WebP for low-end phones).

### Open decisions

Registry (GitHub Packages vs private npm scope); licence and ownership (Apache-2.0 like the
explainers, or private); repo name and location; first milestone (core engine, style guide, number
line + fraction bar + rectangle area generators with golden tests and a preview gallery).

## 4. Language choice: TypeScript, with Python for offline tools

The runtime kit must be **TypeScript**: React Native only runs JavaScript (a Python runtime would be
far too heavy for the 80 MB budget); one codebase gives two renderers without drift; it matches the
existing TypeScript projects and lets the scene schema and `src/verify/` checks be shared; Zod
validation on scenes fits the "fail closed" rule.

**Python's computer-vision libraries are useful for offline authoring**, where the input is an image
or video and the output is data:

- Tracing raster art to clean line-art (OpenCV, scikit-image skeletonising, potrace).
- Extracting character motion from reference video (MediaPipe Pose) for the rig's pose cycles; the strongest use of CV in this plan.
- Extracting figures and Hindi text from PDFs (PyMuPDF, Tesseract/EasyOCR) for the corpus study.
- Quality checks such as SSIM comparison against a reference.

They do **not** help the kit itself (drawing from numbers is geometry, not image analysis), the
phone runtime, or the maths module. JS has partial equivalents (vtracer/potrace WASM, opencv.js,
MediaPipe web) but they are less complete.

Structure: Python `tools/` in the same repo with its own environment, never shipped; they output SVG
paths and rig JSON which the TypeScript side validates with the shared schema.

Cautions: auto-traced art is messy (simplify, standardise the stroke, add a style check that rejects
off-style paths); pose extraction is noisy (smooth it and have a person tidy the final poses);
copyright (do not trace NCERT textbook art or use videos without rights).

## 5. Where poses and motions come from

1. **Film ourselves:** phone video of a team member doing each action for 5–10 s, then MediaPipe. No licence problem. Best for everyday actions (eat, drink, write, read, give, jump).
2. **Hand-author key poses:** a walk, run or jump is only a few key poses; often as fast as extraction and cleaner.
3. **Open mocap data:** the CMU Motion Capture Database (skeleton data; terms as recalled: free use with credit, **check the current licence**); Mixamo is free but its terms limit redistributing raw files, so read them first.
4. **Stock or Creative Commons video:** only keypoints would be kept, but licences vary (attribution, share-alike), so each clip needs checking. Riskiest.

Plan: hand-author about 10 core loops (walk, run, jump, sit and so on), film ourselves for actions
that are hard to pose, use CMU data only if hand-made running looks stiff. Every extracted result
needs a person's review before it enters the library.

## 6. Ideas borrowed from game animation

| Game technique | Use in the kit |
|---|---|
| Skeletal rig (bones with art attached) | The rigged line-art figure |
| Keyframe clips and cycles (a walk cycle is about 4 key poses) | One clip per verb |
| Playback rate and stride (speed = stride × steps per second; avoids foot sliding) | The `manner.fast` cue: speed 2×, stride 1.3, lean 8 |
| Blend spaces (blend walk and run by a speed number) | One speed parameter for slow, normal, fast |
| Animation layers (face, arms, legs animate independently) | Emotion layered on any action |
| State machines | Step-through playback of multi-clause sentences; interactive maths steps |
| Inverse kinematics (hand reaches an object; two-bone arm is a small formula) | Eat, give, take, write |
| Procedural cycles (leg angle = amplitude × sin(speed × time + offset)) | A stick-figure walk with almost no authoring |
| Effects (speed lines, dust, emote bubbles, squash and stretch) | Visual cues for fast, effort and emotion that need no text |
| Retargeting (map mocap onto another skeleton) | Applying extracted poses to our figure |

Ready-made libraries considered: **Rive** (editor, state machines with number inputs, offline React
Native runtime; but canvas/WASM, awkward in Remotion and not snapshot-testable as SVG text), **Lottie**
(no real parameters beyond playback speed), **Spine / DragonBones / Live2D** (Spine's commercial
licence needs checking; DragonBones less maintained), and tween libraries (`reanimated` already has
easing).

**Conclusion:** borrow the ideas and write a small engine in TypeScript that draws SVG (rig, clips,
parameters, layers, a little IK, effects). It keeps "draw once, render in app and pipeline" and the
golden tests. Rive stays an option if artists later need a visual editor. The Picture Meaning "visual
grammar" is the same idea as game animation parameters: a cue is a number or a layer applied to a clip.

## 7. Suggested next steps (none started)

1. Check the library for operator videos (plus, minus, times, divided by, equals).
2. Sketch the rig and cue format: a few bones, one run clip, the speed parameter.
3. Scaffold `isharaar-lineart` (style guide, core engine, three maths generators, golden tests, preview gallery).
4. Write a design doc for maths step 1 (chapter vocabulary) and the number composer, after a Deaf educator answers the number-signing question.

## 8. Decision update (2026-10-31): build inside the app first

After weighing what game-industry tools save, the plan changed from section 3:

- **Game tech saves effort in one layer only**, the animated rigged figures (Picture Meaning). It does
  nothing for maths pictures, which are drawn from numbers.
- **No separate package yet.** Maths has one consumer, the app. The kit is built in
  `isharaar-mobile/src/lineart/`, pure TypeScript with no React or react-native imports, so extracting it
  later is a folder move plus a `package.json`. Extract when a second consumer (the explainers or the
  content pipeline) actually needs it.
- **Figures later:** choose between Rive (if a designer joins) and a small engine of our own when Picture
  Meaning starts.

Built so far: the scene model, `frameAt`, geometry, builders and generators, and 31 picture lessons
covering every concept of chapter 6. See `isharaar-mobile/docs/line-art-lessons.md`.

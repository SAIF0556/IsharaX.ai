# Picture Meaning: sentence line-art pipeline, Class 2 English (overnight report)

Date: 2026-11-09. Nothing is committed: all changes are in the working tree on `auto/remaining-features`.

## 1. Result in one paragraph

The pipeline is built and works end to end: PDF text → clean sentences → census → LLM extraction (via the `claude` CLI, no
API key) → validation against the app's own vocabulary → coverage report with a ranked library backlog → export into the
app's `extracted.json`. It ran on all of **Mridang (Class 2 English)**: 703 sentences, 335 eligible. **0 of 335 are
drawable today.** That is a correct outcome, not a bug: the figure library only had one stick boy with run and walk, and
Class 2 sentences are mostly about animals, groups, objects, places or two actions at once. The report shows exactly what to
add; adding the top 80 library items would make about 66 sentences (about 20% of the eligible ones) drawable. Before I
extended the library the count was also 0, so I grew the engine (section 4). Probe sentences written by hand ("Ram is
running fast.", "I am sitting.") do come out as valid scenes, so the path works; the corpus just needs a bigger library.

## 2. What exists now

### Content pipeline (`isharaar-content-pipeline`)

| File | Role |
|---|---|
| `src/picturemeaning/sentences.ts` | Stage 1. Strips page furniture (Reprint, `.indd`, time stamps, "Mridang 19"), headings, speaker labels, exercise blanks; splits sentences; dedupes; keeps provenance (source file, ordinal); `eligible()` picks short plain statements and drops exercise instructions. |
| `src/picturemeaning/census.ts` | Stage 5.2 of the spec: length, structure (question, negation, modal, multi-clause, passive, speech...), tense, function-word census, content words and verb candidates. |
| `src/picturemeaning/extract.ts` | Stage 3 and 4. Batch prompt with the closed vocabulary, tolerant parser, validator, append-only JSONL cache keyed by normalised sentence, vocabulary fingerprint so only still-unsupported sentences are re-asked after the library grows. |
| `src/picturemeaning/llm.ts` | `claude -p` backend (tools, skills, MCP, settings off; runs from the temp dir) and `withPatience`, which waits out a usage-limit reset (1, 2, 4... up to 15 min steps, up to 6 h). |
| `src/picturemeaning/report.ts` | Coverage report, ranked backlog (`needs`), "if the top k were added" curve, export to the app file. |
| `src/picturemeaning/commands.ts` | CLI: `picturemeaning:analyse / extract / report / export`, wired into `src/cli/commands.ts` (two-line change). |
| `src/picturemeaning/vendor/schema.ts` | Verbatim copy of the app's `schema.ts` (see decisions). `npm run picturemeaning:sync-schema` refreshes it. |
| `test/unit/picturemeaning.test.ts` | 21 tests (cleaning, splitting, census, parsing, cache/resume, rate-limit waiting, report, export, parity with the app). |
| `docs/picture-meaning-pipeline.md` | How to run it, decisions, the library-growth loop, known limits. |

### App engine (`isharaar-mobile/src/lineart/figure`)

- `schema.ts`: figures `boy`, `girl`, `child`; actions `run`, `walk`, `jump`, `sit`, `eat`; optional `tense` (`past | present | future`); new failure reason `tense`.
- `cycles.ts`: pose functions for jump, sit and eat (numbers in `visual-grammar.json`), `poseForScene` and `loopPeriod` dispatch; run and walk are unchanged.
- `frame.ts`: **timeline strip** cue for tense (marker at before, now or after), girl (plait and skirt line), bench for sit, food in hand for eat. Scenes without a tense draw exactly as before (the golden snapshot is unchanged).
- `__tests__/lineart/figure.test.ts`: 7 new tests (segment lengths, periodicity, feet never below the ground, motion really happens, tense marker order, girl vs boy vs child, validation). The ground test caught a real jump bug (hip dropped without the knees bending), fixed.

## 3. How it was done

1. Read the spec, the existing mobile engine (`schema.ts`, `extract.ts`, `extracted.json`, the API-key script) and the NCERT catalog.
2. Found Class 2 books through the shared NCERT Drive folder already referenced by `ncert-catalog.mjs` (my Drive search tool only returned personal files). Downloaded Mridang's 14 PDFs into `.local/textbooks/class2/english/` and ran `pdftotext` into `book-text/class2/`. Both folders are git-ignored (copyrighted).
3. Built stage 1 and the census; checked output against real pages; fixed noise (teacher notes, exercise instructions, poem titles glued to sentences, `___` blanks).
4. Built the extractor on the `claude` CLI. Checked it works isolated (about 2 s per call, about 12 sentences per call).
5. Ran the full corpus three times as the vocabulary and prompt changed (all cached in `.local/picturemeaning/class2/cache.jsonl`, 1005 lines across runs; the last entry per sentence wins).
6. Grew the engine with the items with the best value/cost, looked at a rendered contact sheet (strip, sit, eat read well; the jump had overlapping legs and the arrowhead overlapped the future marker, both fixed), and re-ran.
7. A probe of five hand-written sentences showed the model returns `aspect: null` for non-progressive sentences, which the validator rejects; the pipeline now sets aspect itself (test added).

Verification at the end: pipeline `vitest` unit 176 passed (16 files); `tsc --noEmit` clean; mobile `jest __tests__/lineart` 1519 passed (1 skipped, pre-existing preview); mobile lint clean on the files I touched. One lint error remains in `test/unit/hi-en.test.ts`: it was there before and is not mine.

## 4. Decisions I made (revisit if you disagree)

| Decision | Reason |
|---|---|
| Used the `claude` CLI, not the API | You asked for no API key. The backend is one function, so an API or Batch backend can replace it for CI and the later user-PDF job. |
| Vendored `schema.ts` into the pipeline with a byte-equality test | The mobile package has no `"type": "module"`, so Node and `tsc` cannot import it from the pipeline. Drift fails a test. |
| Reports and cache live under `.local/` | They contain textbook sentences, which must not be committed. |
| Skipped the preface/glossary/appendix files | Teacher-facing text, not learner text. |
| Gender: use `child` when unclear; `girl`/`boy` only on a pronoun or an obvious name | A wrong gendered picture is worse than a neutral one. |
| Forced `aspect: "ongoing"` in the parser | The engine only draws loops; the model's value has no meaning. |
| Kept the model at `haiku` for the first pass | Spec says small model first. No escalation to a stronger model on low confidence yet. |
| Did not export to the app | Nothing drawable came from the book, and I did not want hand-written probe sentences in the bundled file. |

## 5. What is left (priority order)

1. **Library growth, the real bottleneck.** From the backlog, in rough order of value: a **group** figure (they, everybody, children), **object and place glyphs** (ball, bag, bench, tree, school, house, bicycle), more **animals** (cat, dog, monkey), then verbs with objects (take, pick, throw ball, catch, see, say). Then `negation` (cross over the action) and `question` cues from the spec table.
2. **Multi-clause scenes** (spec Phase 4: "and", "but", "because") are the second largest block (about 55 sentences plus most poem lines).
3. **Review gate.** All cues are `draft`. Spot-check the first real scenes against their sentences, and have a Deaf educator review the tense strip, sit, eat, jump and the girl/child figures before anything is bundled.
4. **Quality of the sentence splitter on poems and tables**, and an optional second model pass (stronger model) on `unsupported` sentences that look drawable, to measure model-side false refusals. I did not measure that.
5. **Higher classes and Hindi.** The code is class-neutral: point `analyse` at another folder. The catalog also lists Class 2 Maths and Hindi (Sarangi), and other classes. Hindi needs its own parser (spec open decision 1). Running other classes before the library grows would mostly add more `unsupported`.
6. **Phase 5 integration**: per-chapter clip index in the pack format and the reader UI (spec section 6). Not started.
7. **Later, user PDFs** (queue, 24-hour batch): the extraction core takes sentences in and returns scenes out, so the job only adds a backend with a key (or the Batch API), consent, limits and a queue. Nothing here blocks it.

## 6. How to reproduce

```
cd isharaar-content-pipeline
npm run cli -- picturemeaning:analyse --books book-text/class2 --name class2
npm run cli -- picturemeaning:extract --name class2        # cached; add --limit 24 for a quick try
npm run cli -- picturemeaning:report  --name class2        # .local/picturemeaning/class2/reports/coverage.md
npm run cli -- picturemeaning:export  --name class2
```

Reports to read (git-ignored, contain book text): `.local/picturemeaning/class2/reports/census.md` and `coverage.md`.

## 7. Things to know

- Node prints a harmless `MODULE_TYPELESS_PACKAGE_JSON` warning only if you import mobile files directly; the pipeline no longer does.
- The existing `isharaar-mobile/scripts/picturemeaning/extract-scenes.mjs` (API-key version) is untouched and still works; its prompt picks up the new figures and actions from the vocabulary lists but has no rule for tense or for choosing girl/child, so prefer the new pipeline.
- I did not commit anything. The working tree already had many uncommitted changes from before; mine are only the files listed in section 2 plus `package.json` (one script), `.prettierignore` (vendor folder) and `src/cli/commands.ts` (import and one spread).

## 8. Round 2: objects, places, hold and throw (after "please proceed")

What I added, because the backlog said composition (one figure + action + object or place) was the next biggest block:

- **Vocabulary** (`schema.ts`): actions `hold` and `throw`; `HELD_OBJECTS` (ball, bag, book, flower, banana, glass, basket, bell, food); `PLACES` (tree, house, school, table, bed); optional `object` and `place` on a scene; word role `place`. `hold` and `throw` fail closed without an object.
- **Drawings** (`objects.ts`, new): plain line-art glyphs in the same stroke style as the figure, one description scaled for a hand-held object or a backdrop. A look at a rendered sheet led to a better banana (crescent, not an arc).
- **Poses** (`cycles.ts`, `frame.ts`): hold (arm out, small sway), throw (wind back, release, ball flies in an arc and lands, loops), eat can now carry a banana or food; a place is drawn behind the figure and walk/run on the spot with it ahead reads as "going to it". All numbers are in `visual-grammar.json`.
- **Tests**: glyph bounds, validation, periodicity, ground contact, the throw really leaves the hand and lands. They caught two real bugs (lean did not return to its start value; the throw pose was not wrapped into one cycle).
- **Prompt (version 5)**: rules for what counts as `hold` (literally holding or taking, not "have a bicycle"), `throw`, `eat` + `food`, and `place` (only "walk or run to <place>").
- **Filter**: teacher notes ("Interact with children...", "Provide them the materials...") were counted as eligible; the filter is stricter now (eligible 335 to 300, corpus 703 to 648 after also dropping exercise blanks `___`).
- **Export**: now writes drawable scenes only. The first version also copied 330 unsupported book sentences into the app file; the app never reads them, so that was removed and a test pins it.
- **App**: a test checks that every bundled scene is found by its sentence and renders finite frames over a whole loop.

### Result

**5 of 300 eligible sentences are drawable (1.7%)**, and they are exported to `extracted.json` (the first real book sentences in the app). I checked each against its sentence:

| Sentence | Scene |
|---|---|
| Jeet threw the ball. | boy, throw, ball, past |
| Babli threw the ball. | girl, throw, ball, past |
| Suresh went to school. | boy, walk, place school, past |
| Gopal went to school. | boy, walk, place school, past |
| Then Ava took a glass in her hand. | girl, hold, glass, past |

This is low, and I do not want to oversell it. The top 80 backlog items together would unlock about 72 sentences (24% of the eligible ones), and a large part of the rest is structure, not vocabulary: multi-clause (71), groups and "they" (31), negation (19), and sentences about states or places ("There is a bed in my room"). Single-figure scenes only fit a minority of Class 2 text.

### What I would do next (updated)

1. **Group figure** ("they", "everybody", "children") and a few **animals** (monkey, cat, dog): about 45 sentences.
2. **Negation** (cross over the action, in the spec table) and **question** cues: about 20 and a few.
3. **Multi-clause scenes** (two panels with an "and", "but", "because" marker, spec Phase 4): the largest block (71).
4. **State and location sentences** ("There is a bed in my room", "The seat is blue") need a different scene kind (a figure-less picture of a place with objects), not more actions.
5. Review gate with a Deaf educator before any of this ships (all cues are `draft`).

Checks after this round: pipeline unit tests 177 passed, `tsc` clean; mobile `jest __tests__/lineart __tests__/features` 2084 passed (7 skipped, pre-existing), `tsc` clean, lint clean on the files I touched.

## 9. Round 3: groups, animals, negation, speech (autonomous, while you slept)

**Engine** (`isharaar-mobile/src/lineart/figure`):

- **Groups and pairs**: `actor.count` 1 to 3 draws that many figures side by side doing the same action, each a little later in time so they do not move in lock step. They move left of a place so they never overlap it; long animals are spaced by body length.
- **Animals** (`animals.ts`, new): one four-legged body plan with four silhouettes (dog, cat, horse, lamb) and a gait for walk, run, jump, sit, eat and say. Fast and slow change period and stride. A horse cannot sit (it looked wrong, so it fails closed). Animals cannot hold or throw, and eat only banana or food.
- **Mat**: a flat mat, only valid under a sitting animal.
- **Negation**: `negated: true` draws a bold accent-colour cross over the whole action ("did not", "never").
- **Speech**: action `say` draws a speech bubble beside the (rightmost) speaker carrying the quoted words, at most 16 characters, or three dots when there is no quotation. Works for people, animals and groups.
- A visual check of rendered sheets drove fixes: flatter mat, no horse sitting, muzzle never below the ground, bubble clear of the tense strip.
- Tests: mobile `jest` 2357 passed (7 skipped, pre-existing); they caught a muzzle that went through the ground.

**Pipeline** (`isharaar-content-pipeline`):

- Prompt version 8: rules for animals, counts, negation, speech, and `go/come to a place` as walk.
- Safety: quoted text must really appear in the sentence (the model may not invent text that ends up in a picture), is cleaned of quote marks and trailing commas, and cache entries stored before that cleaning are asked again.
- Sentence cleaning now strips exercise numbering glued to sentences ("... the mat. 4.").
- Export only writes sentences that are in the current corpus (a stale duplicate from before the numbering fix had slipped in).
- Tests: 181 passed; `tsc` clean; lint clean for the new code.

**Result on Class 2 English: 19 of 297 eligible sentences drawable (6.4%), up from 5 (1.7%).** All are exported to the app. I checked each against its sentence, for example:

- "Suresh and Gopal went to school." (two boys, walk, school, past)
- "The cat sat on the mat." (cat, sit, mat)
- "The horse trots." (horse, walk, fast)
- "Good girl!" she said. (girl, say, bubble)
- "My friend and I go to school on foot." (two neutral figures; "on foot" is not drawn)

Known imprecision (all fail-safe, not wrong): adjectives and details are dropped ("a small bell"), "on foot" is not shown, and an unterminated opening quote stays in the stored sentence text.

## 10. Round 4: other classes and the review sheet

Ran the same pipeline, unchanged, on the other English books to see whether it generalises (all scenes checked by eye against their sentences):

| Book | Sentences | Eligible | Drawable | Share of eligible |
|---|---:|---:|---:|---:|
| Class 1 English (Mridang) | 555 | 242 | 7 | 2.9% |
| Class 2 English (Mridang) | 643 | 297 | 19 | 6.4% |
| Class 3 English (Santoor) | 967 | 429 | 3 | 0.7% |

The pipeline generalises (no changes needed); the library does not, as expected. Class 1 gains from simple "I walk to school", "She is jumping", "They are walking". Class 3 is dominated by multi-clause (85) and abstract/state sentences ("This is a green crayon", "Yasmeen and Yana are friends"), which no action vocabulary can draw. All 29 scenes (19 + 7 + 3, deduplicated) are exported to the app.

Added `__tests__/lineart/previewScenes.test.ts` (skipped unless `PREVIEW_SCENES=1`): renders review sheets of every bundled scene for teachers and Deaf educators. Usage in `isharaar-content-pipeline/docs/picture-meaning-pipeline.md`.

### Where the ceiling is, honestly

Across three classes the top blockers are the same: multi-clause sentences (38 / 54 / 85), state and identity sentences ("be", "have"), then verbs of perception and play (see, look, play). The remaining work is therefore structural, in this order:

1. **State and identity scene kind** ("This is a dog", "X has a bat and a ball"): a picture of the thing(s), with the word shown. Needs a larger noun glyph library, so it is the best candidate for a corpus-driven art backlog reviewed by an illustrator, not for more hand-coded glyphs.
2. **Multi-clause scenes** (two panels with a relation marker): only pays once the clauses themselves are drawable, so it follows (1) and more verbs.
3. **Perception and play verbs** (see, look, play), each a pose cycle: cheap, about 40 sentences across the three books.
4. Everything else in section 5 of this report (review gate, Hindi, Phase 5 clip index, user-PDF job) is unchanged and still open.

# IsharaAR — Picture Meaning (Sentence Line-Art) Technical Document

Status: **Draft for review.** Nothing in this document is built yet. Date: 2026-10-30.

## 1. Goal

Let a learner tap a sentence in a textbook and see a short, silent, black-and-white line-art animation that shows what the sentence **means**, including its grammar: who acts, what the action is, how fast, when (tense), whether it is negated, how the people feel, and how clauses connect.

The picture is a **comprehension aid**. It is not an ISL sign and is never labelled as one. It sits next to the existing sign and fingerspelling steps, it does not replace them.

Why: deaf learners understand pictures well and learn by repetition, but sentences carry meaning through grammar (action, emotion, time, manner, negation). This feature bridges the two by giving each grammar feature **one fixed, repeatable visual cue**.

### Non-goals

- Generating ISL signing (avatar or video). Out of scope.
- Photo-real or colour illustration. Style stays monochrome line-art, matching the dev fingerspelling clips.
- Live LLM calls on the phone during reading. Generation happens offline in the content pipeline (Phases 1 to 4) and only later through a backend (Phase 5).

## 2. Principles

1. **Cover the whole language.** Every part of speech, article, modal, question form, tense and clause type gets a cue. Anything related to the language is in scope. Unrelated topics wait.
2. **One cue per grammar feature, used the same way everywhere.** The cue is the lesson. Do not vary it for artistic reasons.
3. **Conventions are data, not code.** All cues live in one versioned table (the *visual grammar*). Changing a cue after review means editing a row and re-rendering.
4. **The LLM extracts meaning, it does not draw.** It outputs validated structured JSON (a *scene*). A deterministic renderer draws from a reviewed figure library. This keeps style consistent and output safe.
5. **Fail closed.** If a sentence cannot be represented, show no picture. A wrong picture is worse than none.
6. **Coverage is measured.** "Nothing left out" is a number from a corpus analysis, not an assumption.
7. **Offline-first.** Clips are stored on the device; once present they never need the network.

## 3. Scope: language coverage

Coverage matrix (every row must reach `drafted` in Phase 2, `reviewed` in Phase 6):

| Class | Includes | Draft cue |
|---|---|---|
| Verb (action) | run, eat, write | action loop from the figure library |
| Verb (state / "be") | is, seem, know, like | subject shown in the state with an equals or label mark |
| Modal | can, must, may, should | check mark (can), firm marker (must), faint half-drawn action (may) |
| Tense | past, present, future | timeline strip with the figure placed at before, now or after |
| Aspect | ongoing, completed | looping motion vs motion that ends in a finished pose |
| Adverb (manner) | fast, slowly, carefully | animation rate and posture, from a fixed label-to-speed table |
| Adverb (time, degree, frequency) | yesterday, very, often | timeline position, exaggeration, repeat count |
| Noun (concrete) | boy, ball, tree, school | figure/object library |
| Noun (abstract) | honesty, freedom | labelled symbol or small example scene; hand-authored |
| Pronoun | I, you, he, she, we, they, who | consistent who-marker (same figure and marker each time) |
| Possessive | my, his, their | link marker between owner and object |
| Adjective | happy, big, tall, two | face and posture (emotion), scale (size), count (number); colour via label or pattern |
| Article / determiner | a, the, some, every, this, that | single figure (a), pointer (the, this, that), group size (some, many, all) |
| Preposition (spatial) | in, on, under, to, from | figure placed relative to a simple object |
| Preposition (other) | for, of, about, with | link or label marker |
| Conjunction | and, but, because, if, when, or | two-scene layout: plus (and), contrast (but), arrow (because), dotted frame (if/when), choice mark (or) |
| Interjection | oh, wow, ouch | exaggerated face and burst mark |
| Negation | not, never, no | cross over the action |
| Question | is, what, where, who, why | question mark, pause, and a wh-cue per question word |
| Voice | passive | agent and patient arrows reversed |
| Reported speech | said that | speech bubble containing the inner scene |

Sentence structures: simple (one clause) in Phase 2; compound and complex (multi-scene) in Phase 4.

Out of scope until later: idioms, poetry and figurative language (show print only), and non-language topics.

### 3.1 Teaching grammar words: cue, then letters, then print (draft)

> **Status: draft, written from a proposed sequence and not yet reviewed.** The original discussion was not recorded in the repo, so
> this section is a reconstruction. Confirm or correct it before Phase 1 relies on it.

Grammar words (a, the, is, in, and, because, not...) have no natural picture, and some have no ISLRTC sign. So that the learner
connects the cue to the **printed English word**, each grammar word is taught as a short fixed sequence, reusing the Chain Card pattern
(PRD, Chain Card) for words that are not nouns or verbs:

1. **Cue plays.** The visual-grammar cue for the word (section 3 table) plays once on a small scene, for example a pointer for "the" or a
   cross over the action for "not".
2. **Fingerspell.** The word is fingerspelled from the letter clips, letter by letter, at the same speed as the Chain Card.
3. **Print with letter highlight.** The printed word appears large. Each letter is highlighted in step with the fingerspelling.
4. **Cue replays on the word.** The cue plays again with the printed word shown beside it, and the word is highlighted in the sentence
   (`wordMap`, section 4.1).

Rules:

- If the Signs Library has an ISLRTC sign for the word, a sign chip is offered after step 1. It is never shown in place of the cue,
  and the cue is never labelled as a sign (section 1).
- Words with the same cue family (a, the, this, that) reuse the same step 1 scene, so only the letters and the cue variant change.
- Single-letter or very short words ("a", "I", "is") skip step 2 if the fingerspelling would be shorter than the cue.
- The sequence runs the first time a learner meets the word in Picture Meaning, then collapses to step 4 on later encounters. Learners can
  replay the full sequence.
- Fingerspelling and letter highlight use the existing clips and highlight logic, so this adds no new media.

Open points for review: whether step 2 is shown for every grammar word or only unfamiliar ones, how the sequence interacts with the
spaced-retrieval journal, and the exact "collapse" rule for repeats.

### Open scope question: Hindi

The Class 6 books include Hindi (`Class_6_Books/Hindi`). Hindi grammar differs (postpositions, gender agreement, different tense forms). The visual grammar is language-neutral at the scene level, but the **parser** is not. Decision needed: English first, then Hindi in Phase 6, or both from the start.

## 4. Architecture

```
PDF / book text
   |
   v
[1 Sentence splitter + cleaner]            deterministic
   |
   v
[2 Linguistic analysis]                    POS tags, tense, clauses (rules + LLM)
   |
   v
[3 Scene JSON extraction]                  LLM, schema-constrained
   |
   v
[4 Validator]                              schema + vocabulary + safety checks
   |            \__ fail -> "no picture" + logged to coverage report
   v
[5 Renderer]                               scene JSON + visual grammar + figure library -> mp4 / Lottie
   |
   v
[6 Pack builder]                           clips + index added to the chapter pack
   |
   v
[Mobile app]                               tap sentence -> play clip (offline)
```

Steps 1 to 6 run in `isharaar-content-pipeline` (a new `src/picturemeaning/` module and CLI commands). The mobile app only plays results.

### 4.1 Scene JSON (draft schema)

One scene per clause. Multi-clause sentences are an ordered list of scenes plus a `relation`.

```json
{
  "sentenceId": "sha256 of normalised text",
  "text": "Ram is running fast.",
  "lang": "en",
  "scenes": [
    {
      "subject": { "kind": "person", "figure": "boy", "name": "Ram" },
      "action":  { "verb": "run", "loop": "run" },
      "object": null,
      "location": null,
      "grammar": {
        "tense": "present",
        "aspect": "progressive",
        "negated": false,
        "question": null,
        "modal": null,
        "manner": "fast",
        "emotion": null,
        "quantity": 1,
        "voice": "active"
      },
      "wordMap": [
        { "word": "Ram", "role": "subject" },
        { "word": "running", "role": "action" },
        { "word": "fast", "role": "manner" }
      ]
    }
  ],
  "relation": null,
  "confidence": 0.93,
  "cuesUsed": ["tense.present", "aspect.progressive", "manner.fast"]
}
```

`relation` is `null` for one scene, or one of `and`, `but`, `because`, `if`, `when`, `or`, `then`.

`wordMap` links each word to the grammar role it triggers. The app uses it to highlight the word while its cue plays (same idea as the printed-word letter highlight on the Chain Card).

### 4.2 Visual grammar table

A single versioned file, `visual-grammar.json`, with one entry per cue:

```json
{
  "id": "manner.fast",
  "appliesTo": "action",
  "render": { "speedMultiplier": 2.0, "strideScale": 1.3, "lean": 8 },
  "status": "draft",
  "reviewedBy": null,
  "notes": "Fast maps to run when verb is generic 'move'."
}
```

- `status`: `draft` then `reviewed` then `approved`.
- The label-to-number mapping (fast = 2x, slow = 0.5x) lives **here**, not in the LLM output, so "fast" always means the same thing across all books.
- Each rendered clip stores the list of cue ids and the grammar version it used, so a cue change triggers a targeted re-render and reviewers can see which clips a cue affects.

### 4.3 Figure library and renderer

- **Figures:** a small set of line-art characters (boy, girl, man, woman, child; later animals) built as rigged vector parts (head, torso, arms, legs) with named poses.
- **Action loops:** cycles of poses per verb (walk, run, eat, drink, sleep, jump, write, read, give, take, and so on). Speed, stride and lean are parameters, so one loop serves slow, normal and fast.
- **Objects and places:** a reviewed line-art library, tagged with the nouns they represent. A noun with no library entry causes a fail-closed result and is counted in the coverage report (this is how the library grows toward the corpus).
- **Output:** monochrome, 480p, short (2 to 4 s per scene), looping where the aspect is ongoing. Two formats: small mp4 (same encoding spec as the fingerspelling clips) and an animated WebP fallback. Vector (Lottie) is an option to evaluate in Phase 3 for size.
- **Size target:** under 100 KB per scene clip; the sentence layer budget per chapter pack to be agreed with the size budget (`scripts/check-size-budget.sh`).

### 4.4 LLM usage

- **Model:** a small, fast model for extraction; a stronger model only for sentences the first pass flags low-confidence. Use the latest Claude models (see model IDs in the project environment).
- **Constrained output:** JSON schema enforced by the API; on invalid output, one repair retry, then fail closed.
- **Closed vocabularies:** the prompt gives the allowed `loop`, `figure`, `manner`, `emotion`, etc. lists. The LLM must choose from them or return `unsupported` with a reason. This is how gaps are discovered instead of hidden.
- **Caching:** key = hash(normalised sentence, grammar version, prompt version). Results are reused across books and builds.
- **Determinism and audit:** store prompt version, model id and raw response next to every scene so reviews can trace a bad clip back to its cause.
- **Privacy (textbooks, build time):** only licensed textbook text is sent, never learner data.

## 5. The "training" step: corpus study before building

There is **no model training** in this feature. "Training" here means studying the real books first so the visual grammar and the figure library are built from the language the learners actually meet, and so nothing related is left out. This is Phase 1 and it gates everything else.

### 5.1 Corpus

- Source: textbooks under `Class_6_Books/` and the extracted text in `isharaar-content-pipeline/book-text` and `.local/textbooks`, by subject (English, Hindi, Maths, Science, SST, Arts, Physical, vocational).
- Start with English (all subjects), then extend by class and by Hindi.
- Extract text from PDFs with the existing ingest path where possible; record the page and book for every sentence.

### 5.2 Analysis passes

1. **Sentence census:** split and count sentences; length distribution; clause counts; share of questions, negations, passives, conditionals, reported speech.
2. **POS and function-word census:** frequency table of every word class, plus a full list of articles, determiners, modals, prepositions, conjunctions and interjections actually used. Compare against the coverage matrix in section 3.
3. **Verb and noun census:** every verb (visible action vs state vs abstract), every concrete noun, ranked by frequency. This sets the action-loop and figure/object library backlog.
4. **Tense and aspect census:** which tenses and aspects occur, with counts.
5. **Adverb, adjective and quantity census:** manner words, emotion words, size/number words, to fill the manner and emotion tables.
6. **Hard-case list:** idioms, figurative language, poetry, abstract nouns, long multi-clause sentences, textbook-specific forms (math word problems, instructions like "Match the following", science definitions).
7. **Gap check against the matrix:** every class and structure found in the corpus must map to a matrix row. Anything without a row is a **gap**: either add a cue (related) or park it (unrelated), with a written decision.

### 5.3 Pilot extraction run

Run the Phase 2 extractor on a representative sample (for example 500 sentences stratified by subject and length) and record:

- how many sentences produce a valid scene;
- the reasons for `unsupported` (missing verb loop, missing object, unsupported structure, abstract);
- LLM confidence versus a manual spot check by a reviewer.

### 5.4 Deliverables

- `docs/picture-meaning/corpus-report.md`: the censuses and the gap decisions.
- `docs/picture-meaning/coverage-matrix.csv`: class × structure × corpus count × cue status.
- Prioritised backlogs: action loops, figures, objects, cues.
- A **coverage score** tracked per release: share of corpus sentences that render, and share of word classes with a reviewed cue.

**Exit criteria:** every word class and structure present in the corpus has a matrix row and a decision; the top verbs and nouns covering an agreed share of the corpus (target 90% of tokens in the first pass) are in the backlog.

## 6. Phases

### Phase 1: Corpus study and visual grammar v0 (analysis, no rendering)

- Build the corpus extraction and analysis scripts (section 5); produce the report, matrix and backlogs.
- Write `visual-grammar.json` v0 covering every matrix row with draft cues.
- Draft the scene JSON schema and closed vocabularies from the censuses.
- **Review gate:** you review the report, matrix and cues. Resolve the Hindi question.

### Phase 2: Extractor and renderer prototype (simple sentences)

- Sentence splitter, scene extractor (LLM, schema-constrained), validator, fail-closed path.
- Renderer MVP: two figures, around 10 action loops, speed/stride/lean parameters, emotions on the face, negation cross, tense strip.
- CLI: `picturemeaning:analyse`, `picturemeaning:extract`, `picturemeaning:render`.
- Demo set: minimal pairs (runs / ran / will run / does not run / runs fast / runs slowly).
- **Exit:** the pilot set renders; coverage report shows pass rate and failure reasons; side-by-side clips ready for a teacher to review.

### Phase 3: Library growth and full word-class coverage (single clause)

- Grow action loops, figures and objects from the Phase 1 backlog.
- Add articles/determiners, pronouns and possessives, adjectives (size, number, emotion), spatial prepositions, modals, questions, voice (passive).
- Evaluate vector (Lottie) vs mp4 for size.
- Batch render for one full book; cache and incremental re-render when `visual-grammar.json` changes.
- **Exit:** coverage score on one English book at the agreed threshold; all single-clause matrix rows implemented.

### Phase 4: Multi-clause sentences and abstract/related remainder

- Multi-scene layouts for conjunctions (and, but, because, if, when, or), reported speech, relative clauses.
- Interjections, abstract nouns (hand-authored symbols), remaining prepositions.
- Step-through playback for long sentences.
- **Exit:** every matrix row implemented; coverage score on all English books.

### Phase 5: App integration (offline playback)

- Pack format: per-chapter sentence-clip index (`sentenceId` to clip hash, `cuesUsed`, `wordMap`), signed like other pack content (see `docs/pack-format.md`).
- Mobile: sentence view in the book reader (`features/books`, `features/sentence`) with tap-to-play, a "Picture meaning" label, word highlight from `wordMap`, replay, and saved-offline behaviour. Reuse `SignPlayer`.
- Settings: show/hide Picture meaning; fall back to print when no clip exists.
- **Exit:** a downloaded chapter pack plays picture meanings offline on a low-end Android device within the size budget.

### Phase 6: Review, Hindi, and (optional) on-device-PDF generation

- **Review:** Deaf Content Review Board and ISL linguists review every cue (`draft` to `approved`). Replace cues that do not match how learners already think (for example, ISL timelines and non-manual markers). Re-render affected clips.
- **Hindi:** parser and prompts for Devanagari; Hindi-specific cues (postpositions, gender) added to the visual grammar.
- **Optional "Generate Picture meaning" button for user-imported PDFs:** app sends sentences (never the whole file) to a backend that holds the LLM key, applies per-user rate and cost limits, requires explicit consent and a privacy-policy entry, returns scene JSON, and the app renders on device; results cached locally. Hidden when offline.
- **Exit:** approved cues only in pilot builds; Hindi decision implemented or deferred in writing.

## 7. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Wrong or misleading picture for a learner | Fail closed; closed vocabularies; validator; label as "Picture meaning" and machine-made; review gate before pilot |
| Cues do not match how deaf learners understand grammar (ISL differs from English) | Early review by Deaf educators and linguists; cues are data and cheap to change |
| Figure and object library becomes a huge manual effort | Corpus frequency drives the backlog; fail-closed report shows exactly what is missing |
| Abstract words and idioms have no natural picture | Taught symbol convention or print only; park idioms |
| Size growth in packs | Short clips, monochrome, Lottie evaluation, per-pack budget and check script |
| LLM drift or cost | Pinned prompt/model versions, caching by sentence hash, small model first |
| Privacy and licensing of textbook text | Build-time only on licensed books; consent and backend design for Phase 6 |
| Hindi grammar differs | Explicit decision gate; language-specific parser, shared visual grammar |

## 8. Open decisions for review

1. Hindi: parallel with English, or after Phase 4?
2. Which grades and subjects are the first target (corpus scope for Phase 1)?
3. Sentence-clip size budget per chapter pack.
4. mp4 vs Lottie as the default output (decide after Phase 3 evaluation).
5. Which Deaf educators or linguists review cues, and when (before Phase 3 is ideal).
6. LLM provider and model tiers for build-time extraction.
7. Whether the Phase 6 in-app PDF button ships in the pilot or later.

## 9. First steps once approved

1. Create `isharaar-content-pipeline/src/picturemeaning/` and `docs/picture-meaning/`.
2. Write the corpus extraction and analysis scripts; run them over the English books.
3. Produce the corpus report and coverage matrix; review together.
4. Finalise `visual-grammar.json` v0 and the scene schema, then begin Phase 2.

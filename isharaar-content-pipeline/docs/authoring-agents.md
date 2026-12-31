# Authoring agents (FRD AGENT-04)

Build-time commands that use a language model to draft content, so offline learners get richer lessons
at no runtime cost. **They only write drafts.** Nothing here changes `library.db`, a pack, `data/` or the
app. A person reviews every draft and promotes it by hand.

All three write under `.local/authoring/` (git-ignored: prompts and drafts quote copyrighted textbook text),
cache each model call in a JSONL file so an interrupted run resumes, and wait out usage limits.

## Model backend

Every command takes `--backend claude|gemini` and `--model <name>` (`src/authoring/llm.ts`):

| Backend  | Needs                                  | Default model      |
| -------- | -------------------------------------- | ------------------ |
| `claude` | the signed-in `claude` CLI, no API key | `sonnet`           |
| `gemini` | `GEMINI_API_KEY` in `.env`             | `gemini-3.8-flash` |

Without `--backend`, Gemini is used when `GEMINI_API_KEY` is set, otherwise the claude CLI.

## Commands

### `topics:enrich-hi-en`: Hindi words that no sign reaches yet

    npm run cli -- topics:enrich-hi-en --library <library.db> --classes 6 --min-count 5 --limit 200

Finds Hindi words in Hindi-medium textbooks that no Hindi sign title, `lib_hi_en` meaning or generated
pair reaches, asks the model for simple English meanings, and keeps only meanings that are real English
sign titles in the library. Writes `candidates.tsv` (`english<TAB>hindi`) and `review.md`.

**Promote:** a reviewer keeps the right lines (at most one per Hindi word), moves them into a file in
`data/hi-en-generated/`, and re-runs `lemma:hi-en ... --generated data/hi-en-generated`. Those pairs are
stored as generated (basis 4: unreviewed meanings) until a review pass upgrades them.

Classes 1-10 at `--min-count 2` is about 28,000 words (about 700 calls at `--batch 40`); start with
`--limit` or a higher `--min-count`.

### `curriculum:draft-games`: chapter game drafts

    npm run cli -- curriculum:draft-games --class 6 --subject science --chapter 4

Reads the chapter's English text (and the Hindi edition, for the book's own Hindi terms) and drafts one
bilingual game per kind (`--kinds`, default all six; `--rounds`, default 5). Every game is checked against
the app's rules (`src/authoring/games/schema.ts` mirrors `isharaar-mobile/src/chapterGames/types.ts`,
`engine.ts` and the chapter tests); failures go back to the model once, then are dropped with reasons.
Writes `ch<N>.json`, `ch<N>.ts` (in the authored style, with a DRAFT header) and `ch<N>.review.md`.

**Promote:** a Deaf reviewer and a teacher read `ch<N>.review.md`; the approved `ch<N>.ts` is copied to
`isharaar-mobile/src/chapterGames/class<K>/<subject>/ch<N>.ts`, registered in
`src/chapterGames/index.ts`, and given its chapter test like the hand-written chapters. The app's chapter
test needs at least 5 games of 4+ kinds with 5+ rounds each.

### `explainers:draft`: explainer topics and storyboards

    npm run cli -- explainers:draft --source-file <chapter.txt> --source-label "NCERT Science Class 7, ch. 2" --class 7 [--generate]

Picks up to `--topics` (default 2) ideas in the chapter that one of the isharaar-explainers templates can
draw (`pythagoras`, `chemEquation`, `physicsLaw`, `processLoop`) and writes `plan.json` / `plan.md`.
With `--generate` each topic goes to isharaar-explainers' own generator and checker
(`node src/generate/cli.ts`, which needs `ANTHROPIC_API_KEY` or an `ant auth login` profile); storyboards
land in `storyboards/` next to the plan, stamped `reviewStatus: "unreviewed"`.

**Promote:** a reviewed storyboard is copied into `isharaar-explainers/samples/` and rendered there.

## What review means here

The Review Board database rules (3+ Deaf approvals and a teacher of the deaf) guard sign words in the
content database only. These drafts are files, so their review is the pull request that promotes them:
the reviewer named in the PR is accountable for the content, and no draft reaches learners any other way.

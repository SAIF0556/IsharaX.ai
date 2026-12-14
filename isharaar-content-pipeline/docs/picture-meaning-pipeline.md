# Picture Meaning pipeline (sentence to line-art scene)

Implements stages 1 to 4 of the [Picture Meaning technical document](../../IsharaAR%20—%20Picture%20Meaning%20Technical%20Document.md)
(section 4): book text, sentences, scene JSON, validation, coverage report, export to the app. Rendering is done on the
phone by the figure engine in `isharaar-mobile/src/lineart/figure/`; this pipeline only decides **what** to draw.

```
book PDF ──pdftotext──> book-text/classN/*.txt
   │
   ▼  picturemeaning:analyse   clean + split (deterministic), census report
.local/picturemeaning/<name>/sentences.jsonl, reports/census.md
   │
   ▼  picturemeaning:extract   LLM via the `claude` CLI (no API key), closed vocabulary, cached
.local/picturemeaning/<name>/cache.jsonl      (scene | unsupported + needs | invalid)
   │
   ├─▶ picturemeaning:report   coverage + ranked library backlog  → reports/coverage.md
   └─▶ picturemeaning:export   drawable scenes → isharaar-mobile/src/lineart/figure/extracted.json
```

Everything under `.local/` and `book-text/` is git-ignored: it contains textbook sentences (copyrighted).

## Run it

```
# 1. text (PDFs are not committed; Class 2 came from the shared NCERT Drive folder, see isharaar-mobile/scripts/ncert-catalog.mjs)
mkdir -p book-text/class2 && for f in .local/textbooks/class2/english/*.pdf; do pdftotext "$f" book-text/class2/$(basename "$f" .pdf).txt; done

npm run cli -- picturemeaning:analyse --books book-text/class2 --name class2
npm run cli -- picturemeaning:extract --name class2 [--model haiku] [--limit 50] [--batch 12] [--concurrency 3]
npm run cli -- picturemeaning:report  --name class2
npm run cli -- picturemeaning:export  --name class2        # then run the mobile tests
```

`analyse` skips preface, glossary and appendix files (`*ps.txt`, `*gl.txt`, `*ax.txt`): teacher-facing text.

## Decisions (made autonomously; revisit in review)

| Decision                                                                                                                                                                                            | Why                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Extractor backend is `claude -p` (the signed-in Claude Code), not the API                                                                                                                           | No key to manage on a developer machine. It runs from the temp dir with tools, skills, MCP and settings disabled, so each call is a plain completion. The backend is one function (`Complete`), so an API/Batch backend slots in for CI or the later user-PDF job without touching the rest. |
| Waits out usage limits (`withPatience`: 1, 2, 4... up to 15 min, up to 6 h)                                                                                                                         | A long run survives the 5-hour window resetting.                                                                                                                                                                                                                                             |
| Cache is an append-only JSONL, last entry per key wins                                                                                                                                              | Safe to interrupt; a torn last line is ignored. Key is the normalised sentence (`sentenceKey`), the same function the app uses.                                                                                                                                                              |
| `unsupported` results are reused only while the vocabulary fingerprint and prompt version are unchanged; `scene` results are reused while they still validate; `invalid` replies are always retried | Growing the library re-evaluates only what could now be drawable, and never re-pays for what is already drawn.                                                                                                                                                                               |
| The app's `schema.ts` is **vendored verbatim** into `src/picturemeaning/vendor/schema.ts` and a test pins the two byte for byte                                                                     | The app package has no `"type": "module"`, so Node and `tsc` cannot import it from here. After changing the app schema run `npm run picturemeaning:sync-schema`.                                                                                                                             |
| Only short plain statements are sent (`eligible`: 3 to 12 words, ends with `.` or `!`, not an exercise instruction)                                                                                 | Questions, multi-clause and long sentences wait for Phase 4. They are still counted in the census.                                                                                                                                                                                           |
| Unsupported replies carry `needs` (kind + lemma)                                                                                                                                                    | The backlog and the "if the top k needs were added" curve come straight from these, which is how the figure library grows toward the corpus.                                                                                                                                                 |

## Reviewing the pictures

```
cd isharaar-mobile
PREVIEW_SCENES=1 [PREVIEW_FRAMES=4] [PREVIEW_PER_SHEET=6] npx jest __tests__/lineart/previewScenes.test.ts
```

Writes one HTML and PNG sheet per few scenes (sentence, the cues used, frames across one loop) to the temp folder and prints the
paths. This is the "side-by-side clips for a teacher to review" of the technical document, phase 2. Skipped in normal test runs.

## Growing the library (the loop)

1. `picturemeaning:report` shows the top needs and how many sentences the top _k_ would unlock.
2. Add the cheapest high-value items to the app: a figure, an action cycle (`cycles.ts` + a `visual-grammar.json` cue), a scene kind.
3. Add them to `schema.ts` (the vocabulary lists), `npm run picturemeaning:sync-schema`, update the prompt text in `extract.ts` if the rule for using the new item is not obvious, bump `PROMPT_VERSION` only if the wording changed.
4. Re-run `extract`: only previously unsupported sentences are asked again (the vocabulary fingerprint changed).
5. Look at the drawings (the authoring guide's section 5) and spot-check scenes against their sentences before `export`.

## Known limits

- Picture quality is a stick figure with a few cues; every cue is `draft` in `visual-grammar.json` and needs Deaf educator review.
- Pronoun/name gender is taken from the sentence only; the prompt says to fail closed when unclear.
- Verb "eat" draws food in general, not a specific food. Objects, places and animals are a small fixed set; adjectives and extra details ("a small bell", "on foot") are dropped, never contradicted.
- State and identity sentences ("This is a dog", "Basu has a bat") and multi-clause sentences are the biggest unsupported blocks and need new scene kinds, not more vocabulary.
- Sentence splitting works on pdftotext output. Poetry and tables are split imperfectly; the model then fails closed.
- English only. Hindi books need their own parser (technical document, open decision 1).

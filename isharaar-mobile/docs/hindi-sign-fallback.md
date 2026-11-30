# Hindi sign fallback: Hindi words use English ISLRTC signs

**Status:** implemented, not yet run on a device. **Data is unreviewed** (see "Review and licence").
**Repos:** `isharaar-mobile` (app), `isharaar-content-pipeline` (data import).

## 1. Why

The Signs Library (`library.db`, videos streamed from Drive) holds 13,987 English videos (12,031
distinct titles) and only 1,476 Hindi videos. A Hindi book page therefore had few highlighted words.
This feature lets a Hindi word with no Hindi sign of its own show the sign of its **English meaning**,
clearly labelled, so Hindi pages reach almost the whole English library.

## 2. Behaviour

For each Hindi word (or short phrase) on a book page, the first step that finds a video wins:

| Step | Looks up | Example |
|---|---|---|
| 1. Exact Hindi title | the word as printed | पौधा → Hindi video "पौधा" |
| 2. Dictionary form | the word reduced by the Hindi lemmatiser | खेलती → खेलना, किताबों → किताब |
| 3. English meaning | `lib_hi_en` (or the curated list), then the English title | पेड़ → "tree" → English video "Tree" |
| 4. (not built) | fingerspell the English word with the letter clips | |

- A direct Hindi sign is never replaced by an English one.
- A step-3 match is highlighted like any sign. Its pop-up shows a line above the video:
  "Sign for the English word “tree”" (Hindi: "अंग्रेज़ी शब्द “tree” का संकेत").
- Phrases of 2–3 Hindi words are tried as printed before their single words (दूध पाउडर → "milk powder").
- Common English words (for example "go", "make") are highlighted only if a textbook uses their sign
  (`worthHighlighting`), so step 3 does not colour half a page.
- Only highlighted words are tappable for this; there is no separate tap path.

## 3. Data: `lib_hi_en`

Table in the bundled `library.db`:

```sql
lib_hi_en (hindi TEXT, english TEXT, rank INTEGER, source TEXT, PRIMARY KEY (hindi, english)) WITHOUT ROWID
lib_meta  (key TEXT PRIMARY KEY, value TEXT)   -- 'hi_en_source' records where the data came from
```

`hindi` is one word or a phrase of up to three words, NFC. `english` is the lower-case title of an
English sign, so every row leads to a video. Several English titles can share a Hindi spelling.

| rank | `source` | What it is | Pairs (Oct 2026 build) |
|---|---|---|---|
| 0 | `wiktionary-first-sense` | Hindi Wiktionary: the English title is one of the first two translations of the **first** sense; form-of, variant, archaic, dated and rare senses skipped | 6,722 |
| 1 | `wiktionary-english` | English Wiktionary pages: Hindi translations listed for a title (up to 3 each) | 696 |
| 2 | `wiktionary-any-sense` | Hindi Wiktionary: any sense or translation that is a title | 6,218 |
| 3 | `generated` | Translations produced by a model for titles nothing else reached | 8,364 |

Coverage of the 12,031 English titles: **11,891 (98.8%)**. 140 are left over: unreadable fragments and
misspellings ("ccur"), and long titles that do not fit in three Hindi words.

If a Hindi spelling has several meanings, the app takes the **lowest rank**. The size grew from
2.0 MB to 3.5 MB.

Curated overrides live in `src/features/books/hindiEnglish.ts` (about 50 words, one clear meaning
each). They win over `lib_hi_en` for single words. Ambiguous spellings are left out on purpose
(सोना: gold or sleep; खाना: eat or food).

## 4. App design

Files in `isharaar-mobile/src/`:

- `features/books/signSpans.ts`: `signSpans(words)` returns the spans to highlight. It runs steps 1–2
  (`findHighlights`), then `pendingRuns` builds the uncovered Hindi runs (3-word, 2-word, then single
  words with their dictionary forms), and one query (`hindiMeanings`) translates them all. Resolved
  English titles are looked up with `byLowerTitles`, then spans are chosen longest-first, left to
  right, never overlapping. A span carries `viaEnglish` when it came from step 3.
- `features/books/signHighlights.ts`: `hindiForms(word)` gives the word's own spelling, then
  word + ना, then the lemmatiser's candidates (at most 6 extra). `keysFor` uses it for step 2.
- `data/repositories/libraryRepo.ts`: `hindiMeanings(forms)` reads `lib_hi_en` in chunks of 400
  (SQLite variable limit), worst rank first so the best rank is the one left in the map. It returns an
  empty map if the table does not exist, so an older `library.db` still works.
- `features/books/BookPageView.tsx`, `BookReaderScreen.tsx`, `SignPopup.tsx`: pass `viaEnglish`
  through and show the label (`library.viaEnglish` in `en.json` and `hi.json`).

Cost: at most one extra library query for the page's meanings plus one for the English titles. No
network and no new permission; the videos themselves stream or load from the offline cache as before.

## 5. Pipeline: building the table

In `isharaar-content-pipeline` (`src/lemma/hi-en.ts`, command `lemma:hi-en`):

```bash
# inputs: kaikki.org Wiktionary dumps (Hindi ~170 MB, English ~3.4 GB) and the generated TSVs
npm run cli -- lemma:hi-en \
  --library <library.db> \
  --wiktionary-hi hindi.jsonl --wiktionary-en english.jsonl \
  --generated data/hi-en-generated \
  --todo-out uncovered-titles.txt
```

- The titles come from `lib_videos` (English). Only pairs whose English side is a title are kept.
- `mergePairs` keeps one row per (hindi, english) with the best source. `writeHiEn` drops and
  recreates `lib_hi_en` in one transaction, so a re-run replaces, never duplicates.
- `--todo-out` lists the titles still unreached: the list to generate or review next.
- Generated translations are TSV lines `english<TAB>hindi` in `data/hi-en-generated/` (Devanagari,
  1–3 words). `parseGenerated` drops lines that are not a title or not in that shape.
- The app's bundled `android/app/src/main/assets/starter/library.db` is the output; copy the rebuilt
  file there.

## 6. Tests

- `__tests__/features/signSpansFallback.test.ts`: English-meaning fallback, dictionary-form route,
  imported meanings and the curated override, phrase before single words, best rank wins, a direct
  Hindi sign is kept, and ambiguous spellings are never translated.
- `__tests__/features/signHighlights.test.ts`: step 2 (dictionary form), exact title preferred.
- `isharaar-content-pipeline/test/unit/hi-en.test.ts`: the strict and wide extractors, English-page
  translations (cap of 3, phrases), generated TSV parsing, merge by source rank, uncovered titles,
  and `writeHiEn` being re-runnable.

## 7. Review and licence (open items)

1. **Review.** Every pair is unreviewed. The 8,364 `generated` pairs and the `wiktionary-any-sense`
   pairs are the weakest (wrong senses, plural forms, odd pairings such as क्षेत्र → "territories").
   The spec requires Deaf Content Review Board and educator sign-off before release. Review by
   `source`, lowest-quality sources first. A wrong-sense sign teaches the wrong thing, which is why
   the pop-up always says the sign is for the English word.
2. **Licence.** Wiktionary data is CC BY-SA 4.0 and needs a credit line. **Done in the pop-up:** whenever a
   Hindi word shows an English-meaning sign, `SignPopup` shows `library.wiktionaryCredit` under the
   "Sign for the English word" line ("Hindi–English meanings: Wiktionary contributors, CC BY-SA 4.0";
   Hindi string in `hi.json`). It is shown for every step-3 sign, including `generated` pairs, which is
   more than the licence needs. The app has no credits/about screen; if one is added, repeat the line
   there with a link to the licence (https://creativecommons.org/licenses/by-sa/4.0/) and say the data
   was filtered and merged. The ShareAlike part applies to the `lib_hi_en` table itself if it is
   redistributed (it is only inside the app's library.db).
3. **One meaning per spelling.** A Hindi word with several senses shows only its best-ranked English
   meaning. Alternative senses are not offered.
4. **Reproducibility.** The Wiktionary dumps are downloaded on demand and are not stored in the repo.

## 8. Not built (later)

- **Step 4:** fingerspell the English word with the letter clips (`fs_clips`) when nothing matches.
- A separate marker for "via English" highlights on the page (today they look like direct signs; only the
  pop-up says so).
- The `gloss` column (English meaning of the 1,476 Hindi videos) is not used for this direction.
- The review tool and sign-off flow for `lib_hi_en`.

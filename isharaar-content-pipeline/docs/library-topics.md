# Signs Library topics (Classes 1 to 10)

How the ISL dictionary videos get filed under NCERT chapters, how to rebuild the topic database and
the `library.db` the Android app bundles, and what the result can and cannot be trusted for.

Everything here runs on a developer machine. The textbook text is copyrighted: it lives only in
`.local/textbooks` (git-ignored) and nothing from it is committed, copied elsewhere or embedded in
app data. Only topic names, ids and video links leave the machine.

## 1. Topic id contract (the mobile app depends on this)

```
class{N}                         Class 1 .. 10        e.g. class6
class{N}.{subjectId}             subject of a class   e.g. class6.maths
class{N}.{subjectId}.{chapter}   chapter              e.g. class6.maths.7
```

- Existing ids are frozen. `class6.maths.7` (Fractions) is used by the picture lessons.
- `class6.ncert` (the 156 NCERT key terms) stays as it was; the taxonomy topics (`science.*`,
  `daily.*` ...) are unchanged.
- **The medium does not split topics.** A chapter topic holds signs matched from the English-medium
  text and the Hindi-medium text. A video's `lang`, title and `gloss` tell the app which language to
  show.
- `subjectId` per Drive subject folder (`src/topics/taxonomy.ts`, `SUBJECT_DEFS`):
  `science`, `social` (Social Science), `maths`, `english`, `hindi`, `sanskrit`, `arts`
  (Kriti / Bansuri), `physical` (Physical Education and Well Being, and Health and Physical
  Education), `skill` (Skill Education), `world` (The World Around Us), `vocational`. A new Drive
  folder name gets a slug id (lower case, letters and digits) and a warning-free fallback name; add
  it to `SUBJECT_DEFS` with a Hindi name.
- **Chapter numbers** come from the NCERT file code, e.g. `gegp107`: class letter, language letter
  (`e`/`h`, ignored so both media agree), two-letter book code, part digit, chapter `07`. Files that
  end in letters (`ps` preface, `gl` glossary, `ax`, `a1`, `an` ...) are not chapters.
- **Multi-part subjects** (Mathematics I / II, Social Science parts, the Hindi readers, English
  with several books) are numbered continuously in one subject: part 2 starts after the highest
  chapter number of part 1 (gaps count, so numbers never collide). Parts are ordered by part digit,
  then book code. The topic _name_ shows the number printed in the book plus the book name:
  `Chapter 3 · Ganita Prakash II`. When the Drive book folder is only a code (`Social Science
jess2`) the name uses `Part 2` / `भाग 2`.
- Names: `name_en` / `name_hi`. Class 6 keeps the curated titles (`data/curriculum/class6.json`);
  every other chapter is `Chapter n · Book` / `अध्याय n · Book` (no chapter titles are read from
  the books). Book names are the Drive folder names (the Hindi-medium folder name for `name_hi`),
  which are Latin-script transliterations such as "Jigyasa".

`library.db` keeps its schema (`lib_topics`, `lib_videos`, `lib_video_topics`, `meta`,
`library_schema = 1`). The only change is **one additive column**, `lib_video_topics.basis`
(default 0), which the app can ignore:

| basis | meaning                                                                                                                    |
| ----- | -------------------------------------------------------------------------------------------------------------------------- |
| 0     | curated list (Class 6) or keyword/AI topic                                                                                 |
| 1     | English sign word found in English-medium text                                                                             |
| 2     | Hindi sign title found in Hindi-medium text                                                                                |
| 3     | Hindi word in Hindi-medium text, mapped to an English sign through a Wiktionary first-sense meaning (`lib_hi_en` rank 0-1) |
| 4     | same, through a looser meaning: Wiktionary any-sense (rank 2) or model-generated (rank 3); **unreviewed**                  |

## 2. Rerun

```bash
cd isharaar-content-pipeline

# 1. Text of every NCERT PDF (Drive folder 1uX5yetaZqMjYlLksDNV8-BRnTgO5i820), one PDF at a time:
#    download, pdftotext, delete the PDF. Resumable; writes .local/textbooks/manifest.json.
npm run cli -- books:extract --concurrency 4          # re-run to resume or retry failures
npm run cli -- books:extract --plan-only              # just list the PDFs (writes plan.json)
npm run cli -- books:extract --classes 7,8            # only these classes (reuses plan.json if present)

# 2. Topic database (+ review CSVs in the --out folder)
npm run cli -- topics:build \
  --inventory .local/inventory/isl-inventory-ids.csv --textbooks .local/textbooks \
  --out .local/topics --labels .local/topics/ai-labels.json \
  --curriculum data/curriculum/class6.json --chapter-signs data/curriculum/class6-signs.json \
  --hi-en <a library.db that has lib_hi_en>

# 3. The small database the app bundles. --keep-from copies lib_hi_en / lib_meta (the Hindi to
#    English fallback table) from an earlier library.db: without it the Hindi sign fallback is lost.
npm run cli -- topics:export-app --db .local/topics/isl-topics.db --out .local/topics/library.db \
  --keep-from <the previous library.db>

# 4. Install into the app (existing, documented path)
cd ../isharaar-mobile && scripts/install-library.sh ../isharaar-content-pipeline/.local/topics/library.db
```

`books:extract` needs `pdftotext` (`/opt/homebrew/bin/pdftotext`) and keeps at most `concurrency`
PDFs on disk. If Drive answers 429/403 or sends a web page instead of a PDF, the run stops, saves
the manifest and exits with code 2; run it again later. `--hi-en` is only read; the ranks it holds
decide the `basis` (see above).

Backups: before replacing `.local/topics/library.db`, copy it (this run kept
`library.before-all-classes.db`, `isl-topics.before-all-classes.db` and
`library.app-before-all-classes.db`, the app's old file with `lib_hi_en`, in `.local/topics/`).

## 3. How a chapter finds its signs

1. **Curated (Class 6 only, basis 0):** `data/curriculum/class6-signs.json` lists signs per chapter.
   English text of those subjects is _not_ matched again, except the English subject.
2. **English text (basis 1):** an English sign headword (one word, or a phrase) that occurs in the
   chapter, at least twice for a single word. Words found in more than half of a class's chapters
   are ignored. Each sign goes to its best three chapters per class.
3. **Hindi text (basis 2-4):** the extracted Hindi is normalised (below). A verified word finds a
   Hindi sign with that title (2) and, through `lib_hi_en`, the English sign it means (3 or 4).
   Basis 3 needs 2 occurrences in the chapter, basis 4 needs 3. Only the best meaning rank of a
   Hindi word is used. Class 6 curated subjects take only Hindi-titled signs from Hindi text.
4. Each chapter keeps at most 40 words from text matching (curated lists are not capped), after
   dropping exercise wording ("listen", "sentence" ...) and English words shorter than 4 letters.
   Every link is also recorded on the subject topic so "Class 7 > Science" lists its chapters' signs.

### Hindi normaliser (`src/topics/hindi.ts`)

`pdftotext` gives readable Unicode with damage: detached signs (`वश ं ी`), signs on the wrong letter
(`मातृभमि ू`), lost conjunct letters (`प्ेम`, `जयादा`). The normaliser rejoins detached signs, puts
sign order right, then tries **one** repair (move a sign, restore a dropped `र`/`य`/`व`/`त` after a
virama, drop a stray virama). A word is kept only if it is, or repairs to exactly one, known Hindi
word: a Hindi sign title or a Hindi word of `lib_hi_en`. Everything else is dropped.

## 4. Known limits (read before trusting the data)

- **Hindi accuracy.** Roughly a third to a half of Hindi tokens cannot be verified and are dropped,
  so Hindi chapters are matched on a subset of their words. A repair can in principle turn a damaged
  word into a _different_ known word; the "exactly one candidate" rule makes this rare, not
  impossible.
- **Legacy-font Hindi books.** Some Hindi-medium PDFs are set in an old non-Unicode font; their text
  extracts as Latin-looking garbage (`ekrk dk v¡py` for `माता का आँचल`). They are listed in the
  manifest as `legacy-font` and are **not converted** (that would be guessing). Those chapters have
  topics but no Hindi-text matches (they can still get English-medium matches when the English
  edition exists; Hindi-only subjects such as Hindi and Sanskrit stay empty). A Kruti Dev to Unicode
  converter would recover them.
- **Empty folders / scans.** Image-only PDFs have no text layer and are listed as `empty`; no OCR.
  Folders on Drive with no PDF are reported by `books:extract --plan-only` (`skipped`). Class 9 has
  no Hindi-medium Arts, Skill Education or Physical Education folders on Drive at the time of the
  run, and Class 8 Hindi-medium Social Science part II is missing, so those chapters rely on the
  English text only.
- **Unreviewed matches.** Nothing in `basis` 1-4 was reviewed by a person. A word occurring twice in
  a chapter is not the same as the chapter teaching it: expect plausible but loose matches
  (a sign for "run" under a story that mentions running). Basis 3 depends on Wiktionary's first
  sense; basis 4 on model-generated meanings. The app should present these as "words in this
  chapter", not as a curriculum list, and a review pass should prefer basis 0 / 1 / 2.
- **No chapter titles.** Outside Class 6 a chapter is named by number and book. Reading titles from
  the PDFs would be a good follow-up.
- **Classes 1 to 5** have short, picture-led books, so their chapters have few matched signs.
- **Size.** `library.db` grows with the number of links; see the export report in the run notes.
  If it ever needs trimming: drop the roll-up links on subject and class topics (the app walks the
  tree anyway) or lower the per-chapter cap.

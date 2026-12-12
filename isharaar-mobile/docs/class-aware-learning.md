# Class-aware learning: games and learning screens follow the learner's class

**Status:** implemented, tests pass, not yet run on a device. Needs the regenerated `library.db`
(Classes 1-10) to show anything beyond Class 6; until then other classes fall back (section 4).

## 1. The rule

The learner saves a **class** and a **medium** in the study-choice form (`features/library/studyChoice.ts`,
`settings.getStudyClass/getStudyMedium`; unchanged). Games and learning screens take their words from that
class, **separately for each subject**, in that medium. The subject is chosen on the Play tab and remembered
**per profile** (`settings.getPlaySubject/setPlaySubject`, stored with the class so a Class 6 choice is
ignored once the learner is in Class 7). No class chosen: nothing changes from before.

## 2. The study scope (`src/features/study/`)

| File | Job |
|---|---|
| `studyScope.ts` | `StudyScope {klass, medium, subjectId}`, `readStudyScope`, `listSubjects`, `loadPool`, `downloadedChapters`, `POOL_MINIMUM` |
| `gamePool.ts` | pool -> what each game needs: `spellableWords`, `matchPackWords`, `scopedCandidates` (fallback), `buildLibraryChoices`, `poolProgress` |
| `useStudyScope.ts` | hook for screens: scope, subjects (app language), label "Class 7 · Science", `setSubject` |
| `SubjectChooser.tsx` | the "All subjects / Science / Mathematics..." chooser |

**Reading the topic tree.** `class{N}` -> `class{N}.{subject}` -> `class{N}.{subject}.{chapter}` through
`libraryRepo.topics()` / `videos()` only, so it works unchanged on the new `library.db`. Subjects are the
children of `class{N}` that have videos; names come from `name_en` / `name_hi` in the **app language**.
At most 150 signs are read per topic.

**Medium.** The topics do not split by medium, so the pool keeps the videos whose `lang` equals the medium:
English medium = English titles; Hindi medium = Hindi titles (the English `gloss` is the spelling for the
fingerspelling games). An English-titled sign has no Hindi word to print, so Hindi medium leaves it out rather
than mixing scripts. (The Hindi-to-English sign fallback in `hindi-sign-fallback.md` stays a Books feature:
it needs a Hindi word to look up, which a pool entry does not have in the other direction.)

**Downloaded chapters.** If the learner has downloaded chapters of a subject (books table: `folder` = subject,
`fileName` contains "Chapter N"), the pool is cut to those chapters, provided that leaves at least
`MIN_RESTRICTED_POOL` (8) words; otherwise every chapter of the subject is used. No downloads: all chapters.

**Minimum pool per game** (`POOL_MINIMUM`). Below it the game falls back to the learner's own words and the
starter pack, exactly as before classes existed (`poolFallback` is set and the screen says "starter words for now").

| Game | Uses | Minimum |
|---|---|---|
| Sign to picture | sign-to-word over the pool (`library_choice`: the sign plays, four printed words) | 4 different words |
| Fingerspell catch | pool words that can be fingerspelled (one word, a-z/0-9, 2-12 letters) | 4 |
| Build the word | same, 3-8 letters | 3 |
| Word to sign, Odd one out, Memory pairs | pool words that are also in an installed pack (they need a local picture or clip) | 3 / 4 / 3 |
| Daily review (Sign Back) | the learner's due and new words, plus up to 3 new class signs as library cards | none (pool may be empty) |

## 3. Audit: what each screen used, and what it uses now

| Screen | Before | Now |
|---|---|---|
| Play tab | one list of games for everyone | subject chooser "Class 7 · Science" (remembered per profile), shown once a class is chosen and the class has subjects |
| Sign Back (daily review) | due + new words from the journal and library words | same, plus up to 3 unseen signs of the class and subject (scheduled like any library word); label of the scope on the screen; Hindi/English in the medium |
| Sign to picture | journal words with pictures | sign-to-word over the class pool (works for any class, needs only the sign video); falls back to the picture game |
| Fingerspell catch, Build the word | journal words | pool words (spelling clips are bundled, so these work offline) |
| Word to sign, Odd one out, Memory pairs | journal words | pool words that are in installed packs first, then the learner's words, then the starter pack |
| Garden | stars, streak, flowers | also "N of M words from Class 7 · Science have grown" (mastered pool words) |
| Scan hunt | journal words, then the starter pack | pool words that are in installed packs first; labels in the medium |
| Chapter quest (page words) | the page's own words | unchanged: plays exactly those words |
| Chapter games (new) | - | class -> subject -> chapter; the class picker starts on the study class; text in the medium; the sign game uses the chapter topic's signs in the medium only (at least 4), see `chapter-games-authoring.md` |
| Home | no class shown | "Class 7 · Hindi medium" under the tab title |
| Browse | picture categories | "Class 7 · Your subjects" buttons that open that subject in the Signs Library, above the categories |
| My Words | everything the learner opened | unchanged: it is the learner's own record, not class content |
| Family (Teach Mummy, family week) | journal words | unchanged: journal-based, class-neutral |
| Sentence help | looks words up in the packs | unchanged; the comment that said "Class 6 text" no longer assumes a class |
| Reminders, Scanner | do not pick class words | unchanged |

Class 6 assumptions removed from these areas: the stop-word comment in `sentenceHelp.ts`; the only other
Class 6 mentions in scope were comments and test fixtures. There were no hard-coded `class6` topic ids in the
play, home, browse or journal code.

## 4. What depends on the new `library.db` and the NCERT catalog

- Without the new `library.db`: classes other than 6 have no topics, so `listSubjects` is empty, no chooser is
  shown, `loadPool` returns an empty pool, and every game runs as before (journal / starter words).
- Hindi medium pools are small until the content agent's Hindi videos are mapped to subjects; below the minimum
  the game falls back (never a mixed-script option).
- Picture-based games (Word to sign, Odd one out, Memory pairs) only use class words once chapter packs contain
  them; the starter pack has 10 words, of which about 3 appear in Class 6 topics.
- Chapter restriction reads the `books` table only; it works for whatever the chapter-picker downloads as long as
  the file name keeps "Chapter N" and the folder is the subject name.

## 5. Medium and script rules

- Printed words in a question or its options are in one script: the medium's. With a class chosen the
  "Word to sign" prompt shows only that language's word (before: English and Hindi together).
- Fingerspelling games print English letters in both media (the clips are Latin letters); in Hindi medium their
  words come from the Hindi title's English gloss.
- Hindi text goes through `AppText`, which already handles Devanagari line height.

## 6. Hindi strings (drafts, need review by a Hindi speaker)

| Key | Hindi draft |
|---|---|
| `study.playingFrom` | {{scope}} से खेल रहे हैं |
| `study.subjectTitle` | विषय चुनें |
| `study.allSubjects` | सभी विषय |
| `study.fallback` | {{scope}} · अभी शुरुआती शब्द |
| `study.yourSubjects` | आपके विषय |
| `study.classLine` | {{class}} · {{medium}} |
| `study.gardenProgress` | {{scope}} के {{total}} में से {{done}} शब्द उग चुके हैं |
| `study.openSubject` | {{subject}} के संकेत |
| `play.ask.library_choice` | यह संकेत किस शब्द का है? |

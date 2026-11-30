# Download the NCERT books of a class

**Status:** built and tested with fakes; **not run on a device**. The catalog covers **Classes 1 to 10**
(1449 chapter PDFs), read from the shared Drive folder on 8 Nov 2026 (`generatedAt` 2026-11-08T19:07Z in the
JSON). The folder may still change: re-run `npm run ncert:catalog` (see "Refreshing the book list"). The learner
chooses which subjects, books and chapters to download in a tree picker. Repo: `isharaar-mobile`.

## What the learner sees

1. In the **Books** tab, the app first asks **"Which class are you in?"** and **"Medium of study"**
   (Hindi or English medium), and **Show my books**. The same choice is in the Signs Library and in
   onboarding; all save the same setting. The class list is **every class that has books in the catalog**
   (Classes 1 to 10 today), not a fixed pair.
2. Right after saving, once for each class and medium, the **book picker** opens (it is also behind the
   **Choose books** button of the card under the class). It is an **expandable tree: Subject, then Book, then
   Chapters**. Everything starts **closed and unticked**. Every row has a checkbox and a size; tapping a
   subject or a book ticks all its chapters (partly ticked shows a dash; tapping again clears). Chapters already
   on the phone say *downloaded*, cannot be ticked and are not counted. The footer shows the running total
   ("12 chapters, 85 MB") and a **Download** button, which stays off while nothing is ticked. The advice to use
   Wi-Fi is shown above the list.
3. On *Download*, only the ticked chapters are fetched one after another and appear in **My Books, folder by
   folder**: one folder per subject, each opening to its chapters as cards with a first-page preview. With many
   books the folders start closed. Books the learner added from their own files are in *My own books*, last.
4. A card under the class shows *Downloading books 12 of 71* with a stop button, then *NCERT books of Class N
   are on this phone* once every chapter of the class and medium is there. After a stop or a failure it shows
   why (no internet, not enough space, stopped, some failed), a **Continue** button that resumes the same
   selection (the app remembers the ticked chapters, `ncertSelection.<class>.<medium>`, until the run
   finishes cleanly) and **Choose books** to pick more.

Nothing opens, and the card is hidden, when the catalog has no books for the class and medium.

The picker is a full-screen modal (no new navigation route). The list is a virtualised `FlatList` with a
fixed 64 dp row height (`getItemLayout`), only the open rows exist, so a class with hundreds of chapters is
light on a low-end phone. Each checkbox is a 48 dp wide, 64 dp tall target with the role *checkbox*, its state
(checked, mixed, disabled) and a spoken label such as "Ganita Prakash, 12 chapters, 85 MB, 3 of 12 chosen"; the
open/close part of a subject or book is a separate button with the *expanded* state. Texts are in `ncert.*`
(English and Hindi, singular and plural).

## The Drive folder

```
NCERT/
└── Class N/
    └── English | Hindi/          <- the medium of study
        └── <Subject>/
            └── <Book title>/
                └── chapter PDFs   (e.g. fhgp106.pdf)
```

The medium is taken from the folder, not guessed from the file name. Cover images and `.DS_Store` are ignored.

## Which books a learner gets

A learner can pick from the books under **their own class and medium**, nothing else: English medium reads from
`Class N/English/...`, Hindi medium from `Class N/Hindi/...`.

| Class | Chapters | English medium | Hindi medium | Size |
|---|---|---|---|---|
| 1 | 58 | 24 | 34 | 258 MB |
| 2 | 65 | 26 | 39 | 262 MB |
| 3 | 146 | 70 | 76 | 1115 MB |
| 4 | 127 | 63 | 64 | 831 MB |
| 5 | 123 | 63 | 60 | 579 MB |
| 6 | 174 | 83 | 91 | 1812 MB |
| 7 | 202 | 98 | 104 | 2150 MB |
| 8 | 181 | 93 | 88 | 2093 MB |
| 9 | 150 | 96 | 54 | 899 MB |
| 10 | 223 | 99 | 124 | 516 MB |

- No book folder was empty in the 8 Nov run (the empty ones of 7 Nov were filled). One file was uploaded twice
  to the Class 6 Hindi *Kriti I* folder (`fhkr120.pdf`); the catalog keeps one copy.
- A textbook that already ships inside the app (the Class 6 Maths book) is **not added twice**: it shows as
  *downloaded* in the picker.
- The class chooser (Books tab, Signs Library, onboarding) offers every class in the catalog. The Signs
  Library topics and the picture lessons exist for Class 6 Maths only; other classes just have their books,
  with no placeholder screens. Picture lessons find a chapter by the Class 6 file code (`f[eh]gp1NN`) or the
  title "Maths – Chapter N"; no other class's file matches (tested on the whole catalog).

## Where the files are kept

On the phone, folder by folder: `books/ncert/class<N>/<subject>/<file>.pdf`, for example
`books/ncert/class6/mathematics/fhgp106.pdf` (unchanged from before, so earlier downloads still work). A test checks
that no two chapters of a class share a path. Each row in My Books also records its subject folder (`books.folder`,
migration 010), which is what My Books groups by.

## How it works

| Part | File |
|---|---|
| Catalog of files per class (data) | `src/features/books/ncertCatalog.json`, read by `ncertCatalog.ts` |
| Builds the catalog from the Drive folder | `scripts/ncert-catalog.mjs` (`npm run ncert:catalog`) |
| Download, check, record (testable core) | `src/features/books/ncertDownload.ts` |
| Real file system, shared progress | `src/features/books/ncertStore.ts` |
| The card (progress, Choose books, Continue) | `src/features/books/NcertDownloadCard.tsx` |
| The tree picker | `src/features/books/NcertPicker.tsx` |
| Selection model (tick, partial, totals) | `src/features/books/ncertSelection.ts` |
| Class and medium form | `src/features/library/StudyChoiceForm.tsx` (Books tab and Library) |
| Folders in My Books | `src/features/books/folders.ts`, `BooksPane.tsx`, `BookCard.tsx` |
| Check a downloaded PDF, page count | native `describePdf` in `IsharaBooksModule.kt` |

For each book: download to `<path>.part` from
`drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`, check the file starts with `%PDF`,
rename, ask the native module for the page count (it also rejects unreadable or password-protected files),
and add it to the learner's books with its folder. Hindi books are marked Hindi so word taps use the
Devanagari recogniser. Pages are read (OCR) when first opened, not at download time.

Safety rules:

- **Resumable.** Books already in My Books are skipped; a file already on the phone is registered without
  downloading again; a half file (`.part`) is deleted and started again.
- **A web page is never kept.** If Drive answers with HTML (folder not shared, quota), the file is dropped and
  counts as a failure. Each book is tried twice; three failures in a row stop the run.
- **Space check.** The run does not start unless the books plus 200 MB would fit. Offline, it does not start
  unless the files are already there.
- **Only the app's own folder.** Files go under `books/`, which the native module already limits reads to;
  file names in the catalog must match `[A-Za-z0-9_-]{1,40}.pdf`.
- **The picker opens once per class and medium** after saving the choice (`ncertAsked.<class>.<medium>`), and only
  when there are books. Space, Wi-Fi advice, resume and the PDF check apply to the chosen chapters only.

## Refreshing the book list

The folder must be shared as *Anyone with the link: Viewer* (it is). Then, with no key or login:

```bash
npm run ncert:catalog
```

It reads `Class N/<English|Hindi>/<Subject>/<Book>/*.pdf` through Drive's public folder page, takes each
file's size from the download headers, and rewrites `ncertCatalog.json` (sizes are fetched 6 at a time with retry and backoff; about 25 minutes for 1,450 files, much less when sizes are cached from an earlier run in `$TMPDIR/ncert-sizes.json` or the old catalog; set `NCERT_CONCURRENCY` to change). Set
`DRIVE_API_KEY` to use the Drive API instead (faster, steadier). It prints each class's counts and a
`skipped:` line for every book folder that holds no PDF, so an unfinished upload shows up. Commit the JSON
and rebuild the app. The folder walker is tested by `npm run test:scripts`.

Each catalog row now has the book's own title (`book`, e.g. "Ganita Prakash") and its title reads
"Ganita Prakash – Chapter 6". My Books folders are the **subject**, not the book. Picture lessons still find
Class 6 Maths chapters by the file name (`fhgp1NN.pdf`).

## Limits and open points

- **Foreground only.** Downloads run while the app is open; leaving the app may pause them. Reopen and tap
  Download to continue. A background service (WorkManager) is not built.
- **Wi-Fi only is not enforced.** The prompt only advises it; the app can read "online" but not the type of
  connection. The existing `wifiOnly` setting is not used here yet.
- **Google's limits.** Anonymous Drive downloads can be refused ("too many downloads"). Hosting the PDFs in the
  project's own storage would be more dependable; only `ncertUrl` would change.
- **The Drive folder also holds the test APKs.** Anyone with the link can see them; consider moving them.
- **The Hindi strings of the picker are a draft** and need review by a Hindi-literate Deaf educator, like the rest of `hi.json`.
- **Picker not tried on a device** (modal, 64 dp rows, screen reader order); only Jest with fakes.
- **Downloaded status** is judged from My Books: a chapter the learner removed shows as not downloaded again.
- **Book and subject names are English** ("Ganita Prakash – Chapter 6"); folder names too.
- **Many entries.** A whole class can add 100-200 PDFs to My Books, inside one folder per subject; learners now choose.
- **A failure stops the catalog run.** If a size cannot be fetched after retries, nothing is written (no partial catalog); run again and the cached sizes resume it.
- **Old downloads.** Files saved by the earlier catalog sit under `class6/maths/` etc. and use the old Drive ids,
  so they are not recognised; a learner who already downloaded would get the books again.
- **Removing a book** deletes its file only when no other profile on the phone uses it.
- **Not verified on a device:** the expo-file-system calls (download into new folders, move, read header),
  `Paths.document` being the same folder the books module reads, the first-page previews of dozens of books, and
  real download speed.

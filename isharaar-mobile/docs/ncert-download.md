# Download the NCERT books of a class

**Status:** built and tested with fakes; **not run on a device**. The Class 6 book list is filled in
(97 books, 817 MB) from the shared Drive folder. Repo: `isharaar-mobile`.

## What the learner sees

1. In the **Books** tab, the app first asks **"Which class are you in?"** and **"Medium of study"**
   (Hindi or English medium), and **Show my books**. The same choice is in the Signs Library; both save the
   same setting.
2. Right after saving, it asks, once for each class and medium: **"Do you want to download your Class 6
   NCERT books? 97 books, about 817 MB. Use Wi-Fi if you can."** with *Not now* and *Download*.
3. On *Download*, the books are fetched one after another and appear in **My Books, folder by folder**: one
   folder per subject (Arts, English, Hindi, Maths, Physical Education, Science, Social Science,
   Vocational), each opening to its chapters as cards with a first-page preview. With many books the
   folders start closed; tap a folder to open it. Books the learner added from their own files are in
   *My own books*, last.
4. A card under the class shows *Downloading books 12 of 97* with a stop button, then *NCERT books of Class 6
   are on this phone*. After *Not now* or a failure it shows a **Download** button (it asks the same
   question) and, after a failed run, why: no internet, not enough space, stopped, or some books failed.

Nothing asks, and the card is hidden, when the catalog has no books for the class and medium.

## Which books a learner gets

- **Hindi medium:** all 97 Class 6 books (the Hindi-medium textbooks plus the English and Hindi language books).
- **English medium:** only the English (6) and Hindi (14) language books, **20 in all**, because the shared
  folder holds Hindi-medium textbooks only. English-medium textbooks for the other subjects are not there
  yet; add them to the folder and run the catalog script again.
- A textbook that already ships inside the app (the Maths book) is **not added twice**.

## Where the files are kept

On the phone, folder by folder: `books/ncert/class6/<subject>/<file>.pdf`, for example
`books/ncert/class6/maths/fhgp106.pdf`. Each row in My Books also records its subject folder (`books.folder`,
migration 010), which is what My Books groups by.

## How it works

| Part | File |
|---|---|
| Catalog of files per class (data) | `src/features/books/ncertCatalog.json`, read by `ncertCatalog.ts` |
| Builds the catalog from the Drive folder | `scripts/ncert-catalog.mjs` (`npm run ncert:catalog`) |
| Download, check, record (testable core) | `src/features/books/ncertDownload.ts` |
| Real file system, shared progress | `src/features/books/ncertStore.ts` |
| The question and the card | `src/features/books/NcertDownloadCard.tsx` |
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
- **Asked once per class and medium** (`ncertAsked.<class>.<medium>` in settings), and only when there are
  books to download.

## Refreshing the book list

The folder must be shared as *Anyone with the link: Viewer* (it is). Then, with no key or login:

```bash
npm run ncert:catalog
```

It reads `Class_<n>_Books/<Subject>/*.pdf` through Drive's public folder page, takes each file's size from
the download headers, and rewrites `ncertCatalog.json`. This takes a few minutes (about 3 s a file). Set
`DRIVE_API_KEY` to use the Drive API instead (faster, steadier). Commit the JSON and rebuild the app.

## Limits and open points

- **Foreground only.** Downloads run while the app is open; leaving the app may pause them. Reopen and tap
  Download to continue. A background service (WorkManager) is not built.
- **Wi-Fi only is not enforced.** The prompt only advises it; the app can read "online" but not the type of
  connection. The existing `wifiOnly` setting is not used here yet.
- **Google's limits.** Anonymous Drive downloads can be refused ("too many downloads"). Hosting the PDFs in the
  project's own storage would be more dependable; only `ncertUrl` would change.
- **The Drive folder also holds the test APKs.** Anyone with the link can see them; consider moving them.
- **Only Class 6 has books.** The class chooser lists Class 6 only, as that is all the folder has.
- **Book titles are English** ("Maths – Chapter 6"); folder names too.
- **Many entries.** A Hindi-medium class adds 97 PDFs to My Books, inside 8 folders.
- **Removing a book** deletes its file only when no other profile on the phone uses it.
- **Not verified on a device:** the expo-file-system calls (download into new folders, move, read header),
  `Paths.document` being the same folder the books module reads, the first-page previews of 97 books, and
  real download speed.

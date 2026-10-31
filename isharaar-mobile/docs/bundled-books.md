# Textbooks bundled in the app

**Status:** built and tested with fakes; the Kotlin compiles. **Not run on a device**, and **the app
size with the book has not been measured** (see "Size").

## What the learner sees

The Class 6 Maths book (ten chapters, *Maths – Chapter 1* to *Chapter 10*, and *Maths – Preface*) is in
My Books from the first time the Books tab opens, with no download and no internet. A short "Adding your
textbooks…" line shows while the files are copied. Chapter 1 is listed first. The books are Hindi books,
so tapping a word works like any other Hindi book.

## How it works

- `scripts/install-bundled-books.sh <folder>` copies the PDFs into `android/app/src/main/assets/books/`
  (git-ignored). Today: `scripts/install-bundled-books.sh ../Class_6_Books/Maths` (done on this machine).
  `--clear` builds without books.
- Native `listBundledBooks` and `installBundledBook` (in `IsharaBooksModule.kt`) copy one bundled PDF to
  the app's private `books/bundled-<name>.pdf` and check it (page count; unreadable files are rejected).
- `src/features/books/bundledBooks.ts` adds each book to the learner's books, named from its NCERT code.
  `BooksPane` runs it when the tab opens.
- **Once per learner.** The names already added are remembered per profile (`bundledBooks.<profileId>`
  in settings), so a book the learner deletes stays deleted, a new profile gets the books, and a book
  added in a later app version is added to existing profiles. A book that failed to copy is tried again
  next time.
- **Shared file.** All profiles use the same PDF copy. Deleting a book now removes the file only when no
  other book (any profile) uses it. This also covers downloaded NCERT books.

## Copyright and git

The repo's `.gitignore` says the NCERT textbooks are never to be committed or bundled. This feature
bundles one on request, so the PDFs are kept **out of git**: the folder `assets/books/` is ignored and
the script copies from your local copy at build time. Anyone building the app must run the script, or the
app has no bundled books. Check that NCERT's terms allow shipping the book inside an app before a public
release.

## Size

The Class 6 Maths PDFs are about **39 MB**. The install budget is 80 MB (`scripts/check-size-budget.sh`,
on the release bundle), and the current debug APKs are already about 98 MB. Measure a release build before
shipping. If it is over budget, options are to bundle only some chapters, or to download them on first use
instead (the NCERT download feature can do that once its list is filled in).

## Not covered

- Only Maths is bundled. Other subjects are added by running the script on their folder (but each adds its size).
- Titles are English only.

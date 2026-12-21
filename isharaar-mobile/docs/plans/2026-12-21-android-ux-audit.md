# Android UX best-practice audit: screens, camera and Back handling

_2026-12-21 · branch `feat/ai-study-agents` · owner: S M Saif. Status lines are updated as work lands._

## Goal

Bring the IsharaX.ai Android app's screens up to what Android users expect from apps of this kind,
starting with the camera screens (zoom, a way in when the camera cannot read a word, photo import)
and with the system Back gesture (predictive Back is on, so a stray swipe must never throw away an
unfinished game, lesson or form). Each gap below is tied to a real file and line. Items that need
native code, a new dependency, or a product call are listed as open decisions, not tasks.

## Brief for the implementer

- **Design rule (owner):** icon first; no visible text on navigation controls. Every icon-only
  control keeps a bilingual `accessibilityLabel`. Content tiles (category, subject, topic names) keep
  their names.
- **Scope, in order:** W-1, W-2, W-3 (TypeScript only, no new dependency), then W-4, then W-10. W-5 to W-8 wait
  for the open decisions below.
- **Hard constraints**
  - No new npm dependency and no `npm install`: `node_modules` is shared with another checkout.
  - The ESLint network ban applies: offline features must not import network clients.
  - Every `t()` key must exist in both `src/i18n/en.json` and `src/i18n/hi.json` (a guardrail test
    checks this). Keys are typed, so use `as const satisfies Record<...>` maps, never built strings.
  - `hi.json` copy is a draft until a Hindi-literate Deaf educator reviews it.
  - Do not edit `src/features/parent/**`, `src/features/teacher/**`, `src/features/online/**` or the
    learner API while other work there is open (W-6 is blocked on this).
  - No inline literal styles: lint runs with `--max-warnings 0` and `react-native/no-inline-styles`.
  - Camera frames and photos stay on the phone, in memory or the app's private cache; never upload.
- Do not commit unless the owner asks.

## Baseline (before this work)

| Project | Lint | Typecheck | Tests | Notes |
|---|---|---|---|---|
| isharaar-mobile | `npx eslint . --max-warnings 0`: exit 0 | `npx tsc --noEmit`: exit 0 | Targeted suites only; the owner runs the full suite | No known failures |

## How to verify

From `isharaar-mobile/`:

```bash
npx tsc --noEmit
npx eslint --max-warnings 0 <changed files>
npx jest <changed test files>
```

Green means exit 0 for all three. Then on a real Android phone (budget 4 GB device is the target):
open each changed screen, try the system Back gesture, and for camera items try dim light and small print.

## Audit method and coverage

1. Every route in `src/app/navigation/types.ts` and every `*Screen.tsx` / `*Pane.tsx` under
   `src/features` was swept for the affordances below (text search, file by file).
2. The camera screens, the game and lesson screens, and the forms were then read line by line.
3. Other screens had the sweep only. A line-by-line pass over them is W-9.

Checklist: camera controls (torch, zoom, focus, freeze, photo import, permission rationale and
"open settings"); Back and predictive Back (unsaved work); empty, loading, error and offline states;
search with a clear button; pull to refresh; keyboard handling; share; video speed and landscape;
notification permission (Android 13+).

### Per-screen findings

| Screen (file) | Already good | Gap → item |
|---|---|---|
| Scanner (`scanner/ScanPane.tsx`) | Torch (`:314-327`), freeze frame (`:338-349`), tap to focus (`:174-176`), Back pauses instead of exiting (`:122-135`), 60 s idle sleep (`:106-118`), camera off when backgrounded (`:58-65`), permission with "open settings" (`:213-245`), Hindi/English script switch | No zoom for small textbook print → **W-1**. No way in when the camera cannot read the word (glare, handwriting, curved page) → **W-4**. No scanning from a photo already in the gallery → **W-5** |
| Mirror (`mirror/MirrorScreen.tsx`) | Permission with "open settings", video speed 0.5/0.75/1×, pause, self-judging buttons, camera off when not focused | Front cameras have no torch; nothing actionable without a new dependency (see Out of scope) |
| Assignment QR scanner (`teacher/ReceiveAssignmentScreen.tsx`) | Permission request, multi-part QR progress | No torch or tap to focus for a QR shown in a dim classroom; no reading a QR from a photo or screenshot → **W-6** (blocked) |
| Chapter game (`chapterGames/ChapterGamePlayScreen.tsx`) | Progress bar, no timers, play again | Stars saved only when the game ends (`:107-115`); a Back swipe mid-game loses every answered round → **W-2** |
| Concept lesson (`concepts/ConceptLessonScreen.tsx`) | Keeps the screen awake, progress bar | Lesson marked done only at the end; Back mid-lesson loses the steps solved → **W-2** |
| Word hunt (`play/HuntScreen.tsx`) | Load error state, celebration | Words found so far are lost on Back (`:34`, `:86-99`) → **W-2** |
| Sign back (`play/SignBackScreen.tsx`) | Empty, loading and error states | None: each answer is saved as it is given (`:155`) |
| Feedback (`feedback/FeedbackScreen.tsx`) | Keyboard handling, form checks, "no email app" fallback | A half-written message is dropped on Back → **W-3** |
| Signs library (`library/LibraryScreen.tsx`) | Search with clear button, pull to refresh, offline state, empty state | None found in sweep |
| Library video (`library/LibraryVideoScreen.tsx`) | Speed, landscape while playing, share, offline state | None found in sweep |
| Browse (`browse/BrowsePane.tsx`), category words | Categories, empty and loading states | Starter-pack words cannot be found by typing (only the Signs Library has search) → **W-8** |
| Chain card (`chaincard/ChainCardScreen.tsx`) | Share, error state, zoomable video | None found in sweep |
| Books (`books/BooksPane.tsx`, `BookReaderScreen.tsx`) | Import, delete with confirm, pinch zoom, error states | None found in sweep |
| Packs (`packs/PacksScreen.tsx`) | Pull to refresh, empty and loading states | None found in sweep |
| Reminders (`reminders/notifyKitBackend.ts`) | Asks for notification permission (Android 13+) | None |
| Onboarding, profiles, consent, PIN, sign-in, role choice | Error states; PIN confirms | Sweep only → **W-9** |
| Tutors, parent area, log export, teacher | Error states, share, confirm on delete | Sweep only → **W-9**; parent and teacher are blocked while other work is open |
| Garden, play pane, picture meaning demo, sentence, sign name, family | Video speed where video plays | Sweep only → **W-9** |

## Work items

### W-1 · P1 · Camera: zoom on the scanner

- **Status:** Done (2026-12-21): checks green
- **Where:** `src/features/scanner/ScanPane.tsx:280-291` (the `<Camera>`), controls at `:312-350`
- **Problem:** The `<Camera>` has no `zoom`. Textbook footnotes and small print need the phone held
  very close, where it cannot focus.
- **Impact:** OCR misses small words; learners give up on footnotes and captions.
- **Fix:** A round "1×" / "2×" chip in the top corner of the preview, cycling through zoom levels
  inside the device's range (`useCameraDevice('back')` → `minZoom` / `maxZoom`). The chip is hidden
  when the device cannot reach 2×. Zoom goes back to 1× when the camera sleeps. Pinch-to-zoom was
  rejected (see Out of scope).
- **Test:** `__tests__/features/scanPane.test.tsx`: the chip cycles 1× → 2× → 1× and passes `zoom`
  to the camera; the chip is hidden when `maxZoom < 2`.
- **Files:** `ScanPane.tsx`, `scanPane.test.tsx`, `en.json`, `hi.json`
- **Effort:** small

### W-2 · P1 · Navigation: confirm before leaving an unfinished game or lesson

- **Status:** Done (2026-12-21): checks green
- **Where:** `chapterGames/ChapterGamePlayScreen.tsx:66-68`, `concepts/ConceptLessonScreen.tsx:45-48`,
  `play/HuntScreen.tsx:34`
- **Problem:** None of these screens intercept Back. Predictive Back is on
  (`android:enableOnBackInvokedCallback="true"`), so an edge swipe by a child leaves at once.
- **Impact:** Every round, step or found word of the current session is lost, with no warning.
- **Fix:** A shared hook `src/lib/useConfirmLeave.ts` built on React Navigation's
  `usePreventRemove`. While a session is under way it shows a calm two-button dialog: "Keep going"
  (the default) and "Leave". It covers the header back button, the hardware button and the gesture.
  - Chapter game: active once a round is answered and before the end screen.
  - Lesson: active once past the first step or a check is solved, until finished.
  - Hunt: active once a word is found, until all are found.
- **Test:** `__tests__/lib/useConfirmLeave.test.tsx`: the dialog appears only while active, "Leave"
  dispatches the blocked action, "Keep going" does nothing. Existing screen tests get
  `usePreventRemove` in their navigation mock.
- **Files:** `src/lib/useConfirmLeave.ts`, the three screens, `en.json`, `hi.json`, the new test,
  `__tests__/chapterGames/screens.test.tsx`, `__tests__/lineart/conceptScreens.test.tsx`
- **Effort:** small

### W-3 · P2 · Navigation: confirm before discarding a half-filled Feedback form

- **Status:** Done (2026-12-21): checks green
- **Where:** `feedback/FeedbackScreen.tsx:55-63`
- **Problem:** Message, reply address and choices are dropped silently on Back.
- **Fix:** The same hook with form copy ("Discard your message?"). Active while anything has been
  entered and the email has not yet been handed to the mail app.
- **Test:** `__tests__/features/feedbackScreen.test.tsx`: no dialog on an empty form; a dialog after
  typing.
- **Files:** `FeedbackScreen.tsx`, `feedbackScreen.test.tsx`, `en.json`, `hi.json`
- **Effort:** small

### W-4 · P1 · Camera: "Type the word" when the camera cannot read it

- **Status:** Done (2026-12-21): checks green
- **Where:** `scanner/ScanPane.tsx` controls `:312-350`; resolver `scanner/resolveWord.ts`
- **Problem:** When OCR fails (glare, handwriting, a curved page or a word on the board), the
  scanner has no other way in. The Signs Library search is the only typed lookup.
- **Fix:** A "Type it" button under the controls opens a small sheet with one text field (keyboard
  "go" key submits; the language follows the scan script). It runs the same `resolveScannedWord` and
  Signs Library lookup as a tapped box, so the result opens exactly as a scanned word would.
- **Test:** typing "plant" and submitting calls `onOpenWord` with the resolved target; empty input
  does nothing.
- **Files:** `ScanPane.tsx` (or a new `scanner/TypeWordSheet.tsx`), its test, `en.json`, `hi.json`
- **Effort:** medium

### W-5 · P1 · Camera: scan words from a photo in the gallery

- **Status:** Done in code (2026-12-21): JS checks green, Kotlin compiles (`:app:compileDevDebugKotlin`); device test pending
- **Where:** new scanner action; native `android/app/src/main/java/org/isharaar/books/IsharaBooksModule.kt:342-370`
- **Verified facts:**
  - The live OCR module only reads camera frames (`modules/isharaar-ocr/src/specs/TextRecognizer.nitro.ts:41`).
  - The Books module already OCRs a still image (`recognizeWords(imagePath, script)`), but on purpose
    only for images it rendered itself (`IsharaBooksModule.kt:347`).
  - No image picker is installed.
- **Fix (proposed):** a new native method `pickImageForOcr()` that:
  - opens the Android Photo Picker (no storage permission needed);
  - copies the chosen image into the module's private render folder, downscaled (longest side about
    2000 px), with EXIF rotation applied and metadata stripped;
  - returns `{ path, width, height }`.
  JS then calls the existing `recognizeWords` and shows the photo with tappable word boxes, reusing
  the book page view. The copy is deleted when the screen closes. Nothing leaves the phone.
- **Test:** JS: the picker result flows to `recognizeWords` and a tapped box opens the word; a
  cancelled pick does nothing. Native: manual test on a device (portrait and landscape photos, a
  large photo, a cancelled pick).
- **Effort:** large (native plus JS)

### W-6 · P2 · Camera: torch, focus and photo import on the assignment QR scanner

- **Status:** Done for torch and tap to focus (2026-12-21): checks green. Reading a QR from a photo
  is still open (native, after W-5).
- **Where:** `teacher/ReceiveAssignmentScreen.tsx:116`
- **Fix:** Reuse the scanner's torch button and tap to focus. Reading a QR from a screenshot needs
  ML Kit barcode scanning on a still image (native) and shares the picker from W-5.
- **Effort:** small (torch and focus); medium (photo, after W-5)

### W-8 · P2 · Search: find a starter-pack word by typing

- **Status:** Done (2026-12-21): checks green (D-3: top of Browse)
- **Where:** `browse/BrowsePane.tsx` (no text input); Signs Library search in `library/LibraryScreen.tsx`
- **Fix:** A search field at the top of Browse that runs the W-4 resolver as you type, listing
  starter-pack words first, then Signs Library matches. It has a clear button.
- **Effort:** medium

### W-9 · P3 · Audit: line-by-line pass over the remaining screens

- **Status:** Planned
- **Scope:** Onboarding, profiles, consent, PIN, sign-in, tutors, garden, sentence, sign name, family,
  and parent and teacher once their work is merged. Check: TalkBack order and labels, 200% font,
  high contrast, keyboard "next" and "done" keys and autofill hints on forms, empty and error states.
- **Effort:** medium

### W-10 · P1 · Design: icon-only navigation controls

- **Status:** Done (2026-12-21): checks green. Icon-only now: scanner zoom chip, keyboard and go;
  coach Skip, Finish and Start again; Mirror "Coach (Beta)"; Sign back's Back, Play more and Done;
  lesson All lessons, Next lesson and Continue/Done; chapter game All games, Play again and
  Next/Finish; Chain card's mirror button; the parent area's navigation buttons (Packs, find a
  teacher, my teacher profile, requests, teacher mode, feedback, ask a question, export log, privacy
  policy); the assignment scanner's "Open My Words". Kept as text on purpose: the AskParent choice
  cards (they answer a consent question, like the role and age cards); setting values (language,
  yes/no, speed, video mode); Mirror's "Looks right" / "Try again" (the learner's answer); permission
  buttons; "Ask teacher"; delete profile; the dev-only picture meaning button; torch and script
  toggles (camera controls, matching the scanner).
- **Fix:** Drop the visible `label` and keep `icon` and `accessibilityLabel`. Update tests that find
  these buttons by their text so they use testIDs.
- **Effort:** small

## Open decisions

| ID | Question | Options | Recommended |
|---|---|---|---|
| D-1 | May W-5 add a native method to the Books module? It needs an Android build and a device test. | Yes / defer | Yes: it reuses the existing on-device OCR and needs no new dependency |
| D-2 | Which picker for W-5? | Android Photo Picker (no permission, backported to Android 11+) / system document picker | Photo Picker, falling back to the document picker on old devices |
| D-3 | Where does starter-word search live (W-8)? | Top of Browse / Home header / both | Top of Browse |
| D-4 | Who reviews the new dialog copy, in Hindi and for tone with Deaf children? | Deaf educator review before pilot | Review with the rest of `hi.json` |
| D-5 | The leave dialog (W-2, W-3) is the system dialog, so its buttons are text. Should it become an icon-first in-app dialog to match the design rule? | Keep the system dialog / build an icon dialog | Icon dialog (stay = the current screen's icon, leave = back arrow), with the text kept as its accessibility label |

**D-5 status:** Decided (build it) and done (2026-12-21): checks green. `useConfirmLeave` now returns
state for `design/components/LeaveDialog.tsx`, which each screen renders. Stay icons: games (chapter
game), picture (lesson), scan (hunt), message (feedback). A tap outside or Back while it is open stays.

## Out of scope / rejected

- **Pinch-to-zoom on the scanner:** the whole preview is a tap surface (tap a word, tap to focus).
  VisionCamera's native pinch gesture cannot run under it, and a JS pinch would fight word taps.
  A zoom chip is also easier for young children and works with TalkBack.
- **Torch or "screen flash" for Mirror:** front cameras have no torch. Raising screen brightness
  needs a new dependency, and the learner can raise it from quick settings.
- **Guard on Sign back:** each answer is already saved as it is given, so leaving loses nothing.

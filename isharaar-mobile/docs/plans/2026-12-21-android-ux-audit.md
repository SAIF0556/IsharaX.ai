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
    learner API while other work there is open (W-6 is blocked on this). The three feature folders
    were unblocked for W-9 (2026-12-21); the learner API stays off limits.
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
3. Other screens had the sweep only at first. W-9 then read them line by line (findings under W-9).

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
| Onboarding, profiles, consent, PIN, sign-in, role choice | Error states; PIN confirms | Read line by line in **W-9** (small fixes done there; open gaps → W-11, W-12, W-14, W-16, D-6) |
| Tutors, parent area, log export, teacher | Error states, share, confirm on delete | Read line by line in **W-9** (open gaps → W-11 to W-16, D-8) |
| Garden, play pane, picture meaning demo, sentence, sign name, family | Video speed where video plays | Read line by line in **W-9** (open gaps → W-11, W-14, D-6) |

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

- **Status:** Done (2026-12-21): findings below, small fixes in, checks green. Larger gaps are
  W-11 to W-16; product calls are D-6 to D-8.
- **Scope:** Onboarding, profiles, consent, PIN, sign-in, tutors, garden, play pane, sentence, sign
  name, family, parent and teacher (the parent, teacher and online folders were unblocked for this
  pass). Check: TalkBack order and labels, 200% font, high contrast, keyboard "next" and "done" keys
  and autofill hints on forms, empty, loading and error states, and the icon-first rule.
- **Method:** each file read top to bottom against the checklist, with the shared components it
  uses (`IconButton`, `Tile`, `PinPad`, `Screen`, `Chip`, `AvailabilityGrid`). Line numbers are for
  the files after the fixes.
- **Effort:** medium

**What was already right everywhere.** All text goes through `AppText`, which scales to 200%
(`AppText.tsx:20-21`). Icons, avatars, flowers and the logo are hidden from TalkBack (`icons/Icon.tsx:80`,
`icons/avatars.tsx:30`, `GardenView.tsx:42`, `Logo.tsx:16`), and every pressable in scope has a spoken
label and a role. Every colour comes from the theme, so high contrast covers these screens. The two
fixed colours are on purpose: the QR code is black on white in every theme, and the flowers are
decorative art.

**Shared components (each fix reaches every screen that uses them)**

| Component | Fixed in W-9 | Open → item |
|---|---|---|
| `IconButton` | The label was cut to two lines. At 200% a consent or action label ("I am the parent or guardian. I agree.", "You may contact me about IsharaX.ai") ended in "…". It now wraps in full (`IconButton.tsx:92`) | None |
| `PinPad` | The dots had an untranslated "2 / 6" label on a view that was not marked accessible. They are now one accessible stop that is read again after each key ("2 of 6 numbers entered", never the digits) (`PinPad.tsx:47`). The 32 sp digits could overflow their fixed 72 dp keys at 200%, so they are capped at 1.5× (`:93`) | None |
| `Tile` | New `selected` prop that reports state to TalkBack and draws nothing (`Tile.tsx:53`), for tiles that toggle | Label capped at two lines (`:76`) → **W-13** |
| `Screen` | None | Title capped at two lines (`Screen.tsx:42`): long titles are cut at 200% → **W-13** |
| `Chip` (tutors, feedback, crash reports) | Optional spoken label, so a bare "6" is read as "Class 6" (`Chip.tsx:27`). The selected tick and border used the light button green, about 2:1 on white. They now use the dark green text colour, above 3:1 (`:33-35`) | Role is "button", not checkbox or radio → **W-14** |
| `AvailabilityGrid` | The tick and border on a free slot now use the dark green, above 3:1 (`AvailabilityGrid.tsx:44`, `:55`, `:59`) | Slot headings are cut to one line and the day column is a fixed 48 dp (`:30`, `:74`): "Afternoon" is cut at 200%. Read-only grid reads headings and days as separate stops and says "Mon Morning" without "free" → **W-13** |

**Per-screen findings**

| Screen (file) | Already good | Fixed in W-9 | Open → item |
|---|---|---|---|
| Role choice (`onboarding/RoleChoiceScreen.tsx`) | Choice cards read label and subtitle as one stop, with button role (`ChoiceCard.tsx:23-24`); answers keep their words | The logo and three cards did not scroll and could run off the screen at 200%. They now sit in a scroll view that keeps the bottom-aligned layout when they fit (`:30`) | None |
| Ask a parent (`onboarding/AskParentScreen.tsx`) | Two choice cards with words | Same scroll fix (`:18`) | None |
| Sign-in (`onboarding/SignInScreen.tsx`) | "Setting up" and notices are read out (`:90`, `:92`); dev-only error code; "continue without saving online" when the server is down (`:114-123`) | Scrolls at 200% (`:86`) | "Continue for now", "Continue without saving online" and "Read the Privacy Policy" keep visible words (`:120`, `:131`, `:141`) → **D-6** |
| PIN (`onboarding/PinScreen.tsx`) | Its own keypad that never shows digits, so no `secureTextEntry` is needed; wrong, locked and offline messages are read out (`:76`); "forgot PIN"; offline way on | Nothing showed while the server checked the PIN; "Checking…" now appears and is read out (`:81`). Scrolls at 200% (`:73`). Keypad fixes above | Back on the "enter it again" step leaves the screen instead of returning to the first entry (`:33`) → **W-11**. "Wait 300 seconds" (`:62`) would read better in minutes → **W-16** |
| Parent details (`onboarding/ParentDetailsScreen.tsx`) | Every field has a visible label and the same spoken label; problem message is read out (`:223`); offline way on (`:246`) | With edge-to-edge on, `adjustResize` no longer resizes the window, so the keyboard covered the lower fields. A `KeyboardAvoidingView` now wraps the form and Next, as on Feedback (`:88`). Autofill hints for name, phone, city and state (`:118`, `:141`, `:164`, `:182`). The "next" key goes name → phone → city → state, then "done" (`:121`, `:143`, `:166`, `:184`). The question is a heading (`:90`). The phone error is read out (`:149`). "Setting up your account…" shows while saving (`:218`) | The relationship, source and contact-consent choices are buttons with a "selected" state, not radio or checkbox (`:94-101`, `:192-200`, `:209-211`) → **W-14**. A half-filled form is lost on Back → **W-12** |
| Personalise (`onboarding/PersonaliseScreen.tsx`) | Class and medium values keep words; medium question is a heading (`:91`); skip | Nickname field: keyboard avoidance (`:74`), "done" key, and autofill off so a child's nickname is never offered the phone owner's saved name (`:122-124`) | Saving to the account can take up to 10 s with both buttons disabled and nothing on screen (`:47-50`, `:137`, `:147`) → **W-16** |
| Profile picker (`profiles/ProfilePickerScreen.tsx`) | Avatar tiles say "Open learner 1", no names (`:100`); language toggle in its own script, kept as a setting value (`:64-69`); limit message (`:111`) | The "New learner" tile showed, and could be tapped, before the profiles loaded (`:56`) | None |
| Choose avatar (`profiles/CreateAvatarScreen.tsx`) | Used avatars are disabled and say so (`:32-34`); the grid scrolls | TalkBack heard a bare "1", "2"; it now hears "Picture 1" (`:32`, new key `create.avatarN`) | None |
| Age (`profiles/CreateAgeScreen.tsx`) | Three answer cards with words | Scrolls at 200% (`:29`) | None |
| Adult confirm (`profiles/CreateAdultConfirmScreen.tsx`) | Scrolls; Yes and No keep words and report "selected"; icons hidden | The question is a heading (`:34`) | The hint and the two cards appear below after Yes or No without being announced; minor, no item |
| Consent, parent and self (`consent/ConsentParentScreen.tsx`, `ConsentSelfScreen.tsx`) | Points scroll and the agree button stays visible outside the scroll (`ConsentParentScreen.tsx:18-33`); errors are read out (`:20`, `ConsentSelfScreen.tsx:27`); agree buttons keep their words; point icons hidden (`ConsentPoints.tsx:17`) | The parent's agree label was cut to two lines at 200% (fixed in `IconButton`) | None |
| Tutor directory (`tutors/TutorDirectoryScreen.tsx`, `TutorCard.tsx`) | Filter groups have headings (`:80`, `:95`, `:104`); "no teachers match" (`:114-116`); demo banner; a selected chip shows a tick and a thicker border | Class chips are read as "Class 6" (`:89`). "No requests" showed before the list loaded (`:126`). A failed withdraw was silent; it now shows a toast (`:64`). The card read only name, fee and status; it now also reads the "Sample" badge, subjects, mode and city (`TutorCard.tsx:21-34`). Long names wrap instead of ending in "…" (`TutorCard.tsx:38`) | Withdraw has no confirm (`:144`) → **D-8** |
| Tutor detail (`tutors/TutorDetailScreen.tsx`) | Headings (`:130`, `:135`); request problems are read out; contact hidden until accepted; keyboard avoidance | The WhatsApp button was read as "Call" (`:152`). Class chips read "Class N" (`:173`). A failed send was silent; it now shows a toast (`:88`) | The message box is labelled only by its placeholder, which disappears once typing starts (`:185-187`) → **W-16**. Availability grid → **W-13**. The message is lost on Back → **W-12** |
| Tutor profile (`tutors/TutorProfileScreen.tsx`) | Each field has a visible label that matches its spoken label (`:358`); problems are read out; keyboard avoidance; toast on save | Autofill hints for name, city and phone. The "next" key goes name → about, then subjects → city → fee → years (→ contact), then "done" (`:191-320`). Class chips read "Class N" (`:230`). A failed save was silent, and a failed submit was an unhandled rejection; both now show a toast (`:155`, `:162-168`) | While the profile is suspended, the chips, the availability grid and the taking-students toggle still respond, though nothing can be saved (`:226-300`, `:333`) → **W-16**. The form is lost on Back → **W-12** |
| Tutor requests (`tutors/TutorRequestsScreen.tsx`) | Shows the class and message only; Accept and Decline keep their words | "No requests yet" showed before the list loaded (`:52`). A failed answer was silent; it now shows a toast (`:38`) | Accept shares the teacher's phone number without a confirm (`:63`) → **D-8** |
| Garden (`play/GardenScreen.tsx`, `rewards/GardenView.tsx`) | Scrolls; badges are a star plus words; flowers differ by shape; the garden picture is one TalkBack stop | The star count was read as a bare "12"; it is now "12 stars" (`GardenScreen.tsx:42`). The garden picture now says how many flowers it has (`GardenView.tsx:78`) | Blank while loading (`:39`); local and fast, no item |
| Play pane (`play/PlayPane.tsx`) | Scrolls; cards keep their names; length choices include the group name in their spoken label (`:82`) | Star and flower counts were bare numbers; they are now read as "12 stars" and "3 flowers" (`:94-102`) | The length group is a `radiogroup` of plain buttons (`:74`) → **W-14** |
| Sentence (`sentence/SentenceScreen.tsx`) | "Not a translation" note; the sentence is read in its own language (`:120`); the current word is marked by fill and weight, not colour alone; error with retry (`:197-210`); empty state (`:193`); word chips are numbered and say when there is no sign (`:225`); "Watch again" keeps its words, like every replay button in the app | Nothing showed while the word help loaded; "Getting ready…" now does (`:186`) | None |
| Picture meaning demo (`sentence/PictureMeaningDemoScreen.tsx`) | Picks speak their text | None | Developer-only (`__DEV__` button) with hard-coded English (`:35`); out of scope until it ships |
| Sign name (`signname/SignNameScreen.tsx`) | Keyboard avoidance; "done" submits (`:97`); English-only warning is read out (`:102`); letter tiles have minimum sizes and grow (`NameLetters.tsx:56`); no-clips message (`:121`); "not saved" note | Autofill off, because the name is never saved (`:95`) | None. "Again" and "Slow" keep their words as player controls |
| Teach Mummy (`family/TeachMummyScreen.tsx`) | The thumbs keep their words (the child's judgement, like Mirror); toast on save failure | "Open a few words first" showed before the words loaded (`:88`). The sign view now scrolls so the thumbs stay reachable at 200% (`:58`) | Back on the sign view leaves the screen instead of returning to the word list → **W-11** |
| Family week (`family/FamilyWeekScreen.tsx`) | Hidden-by-learner and empty-week messages; Next is icon-only (`:119-120`); toast on save failure | Learned words were marked only by a drawn star; TalkBack now hears "plant, Learned" (`:148`). The practice view scrolls (`:81`) | Back during practice leaves the screen → **W-11**. "Practise this week's words" keeps its words (`:157-166`) → **D-6** |
| Parent area (`parent/ParentAreaScreen.tsx`, with `FamilySection`, `ReminderSection`, `AccountRow`, `StudySummaryCard`) | Sections have headings (`:36`); setting values keep their words and report "selected"; navigation buttons are icon-only (W-10); delete asks first (`:54`); reminder failures show a toast and the time is read out (`ReminderSection.tsx:28`, `:74`); the plan's loading, failed and result states are read out (`StudySummaryCard.tsx:86-110`) | A failed delete was silent; it now shows a toast (`:81`) | Yes/no toggles are buttons with "selected" (`:121-187`) → **W-14**. The family link and unlink avatar buttons do not say which adult (`FamilySection.tsx:131`, `:140`) and sign-out can fail without a message (`AccountRow.tsx:33-39`) → **W-16**. Unlink does not ask first (`FamilySection.tsx:132`) → **D-8**. "Practise this week's words" keeps its words (`FamilySection.tsx:86-90`) → **D-6**. The share icon means both "sharing" (`:176`) and "export log" (`:271`); a distinct icon for the log would help |
| Log export (`parent/LogExportScreen.tsx`) | PIN messages and share status are read out (`:61`, `:134`); Cancel is icon-only (`:86`); Share is disabled when there is nothing to share | The PIN and adult-confirm steps did not scroll; at 200% the long explanation pushed the confirm button off the screen (`:57`, `:74`) | Clear does not ask first (`:128`) → **D-8** |
| Teacher mode (`teacher/TeacherScreen.tsx`) | The QR code is black on white in every theme (`:313`); chapter names and "Make QR code" keep their words; Cancel is icon-only (`:193`) | The setup keypad's tick did nothing; it now does what the button does (`:142`). Setup, chapter loading and region failures were silent; they now show a toast (`:113`, `:76`, `:239`). The PIN error is read out (`:188`). The PIN and code steps scroll (`:186`, `:311`). Chosen words now report "selected" to TalkBack (`:285`). "Next code" and "Done" are icon-only, by the W-10 rule (`:325`) | Back from the word or code step leaves teacher mode and loses the selection → **W-11**. The setup PIN is typed once (onboarding asks twice) → **W-15**. The QR image has no spoken label (`:313`) → **W-16** |
| Assignment scanner (`teacher/ReceiveAssignmentScreen.tsx`) | Torch, tap to focus and part progress (W-6); "Open My Words" is icon-only (W-10) | The status ("part 2 of 3", "received", "not a class code") is now read out (`:156`). A failed save after a good read was silent; it now shows a toast (`:74`) | The permission view is a lone button with no reason given (`:113-127`) → **W-16** |

- **New copy (draft Hindi, pending review):** `create.avatarN`, `pin.entered`, `rewards.stars_one/_other`,
  `rewards.flowers_one/_other`. Failure toasts reuse `boot.fatal`, as `FamilySection` already does.
- **Tests:** `__tests__/design/components.test.tsx` (label wraps, `Tile` selected, PIN dots);
  `__tests__/features/onboarding.test.tsx` (avatar labels, details heading and hints);
  `accountOnboarding.test.tsx` ("Checking…", field hints and next chain, phone error read out);
  `tutorScreens.test.tsx` (class chip and card labels, WhatsApp label, setup keypad tick);
  `familyScreens.test.tsx` (learned label); `chapterGames/screens.test.tsx` (play pane counts);
  `sentenceScreen.test.tsx` (loading); `receiveAssignmentScreen.test.tsx` (status read out).
- **Files:** `design/components/IconButton.tsx`, `PinPad.tsx`, `Tile.tsx`; `features/tutors/Chip.tsx`,
  `AvailabilityGrid.tsx`, `TutorCard.tsx`, the four tutor screens; the six onboarding screens; four
  profile screens; `family/TeachMummyScreen.tsx`, `FamilyWeekScreen.tsx`; `play/GardenScreen.tsx`,
  `PlayPane.tsx`; `rewards/GardenView.tsx`; `sentence/SentenceScreen.tsx`;
  `signname/SignNameScreen.tsx`; `parent/ParentAreaScreen.tsx`, `LogExportScreen.tsx`;
  `teacher/TeacherScreen.tsx`, `ReceiveAssignmentScreen.tsx`; `en.json`, `hi.json`; the tests above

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

### W-11 · P2 · Navigation: Back steps back through a screen's own stages

- **Status:** Planned (from W-9)
- **Where:** `teacher/TeacherScreen.tsx:59-92` (PIN → chapters → words → codes),
  `family/TeachMummyScreen.tsx:56-87` (sign view), `family/FamilyWeekScreen.tsx:76-127` (practice),
  `onboarding/PinScreen.tsx:33` ("enter it again")
- **Problem:** These screens switch between stages inside one route. Back (header, button or
  gesture) leaves the whole screen. A teacher who picked words and pressed Back to change the chapter
  loses the selection and has to enter the PIN again.
- **Fix:** While an inner stage is showing, catch Back with `usePreventRemove` (as `useConfirmLeave`
  does) and go to the previous stage instead. The first stage leaves as now.
- **Test:** for each screen, Back from the inner stage shows the outer stage and does not navigate.
- **Effort:** small to medium (behaviour change, so it is a work item and not part of W-9)

### W-12 · P2 · Navigation: confirm before discarding the other half-filled forms

- **Status:** Planned (from W-9)
- **Where:** `tutors/TutorProfileScreen.tsx` (a long form), `onboarding/ParentDetailsScreen.tsx`
  (when online), `tutors/TutorDetailScreen.tsx:179-189` (request message)
- **Fix:** The W-3 form guard (`useConfirmLeave` with the `form` kind and `LeaveDialog`), active
  while anything has been typed and not saved.
- **Effort:** small

### W-13 · P2 · 200% font: header titles, tile labels and the availability grid

- **Status:** Planned (from W-9); needs **D-7**
- **Where:** `design/components/Screen.tsx:42` (title, two lines), `design/components/Tile.tsx:76`
  (label, two lines), `features/tutors/AvailabilityGrid.tsx:30` and `:74`
- **Problem:** At 200% a title like "Choose a picture for the learner" needs three or four lines and
  is cut with "…". Word tiles in three columns cut long words. The grid's slot headings are cut to
  one line ("Aftern…"), and the 48 dp day column is too narrow for "Wed" at 64 sp. The read-only
  grid reads headings and days as separate stops, skips busy slots, and says "Mon Morning" without
  "free".
- **Fix (proposed):** let the title wrap; keep the tile cap but rely on the full word in the spoken
  label (already there); above a 1.3 font scale, show the read-only grid as a list ("Monday: morning,
  evening") and hide the visual headings from TalkBack.
- **Effort:** medium

### W-14 · P3 · TalkBack: switch, checkbox and radio roles for toggles and choice groups

- **Status:** Planned (from W-9)
- **Where:** `IconButton` and `Chip` always report `button` with `selected`. Yes/no settings
  (`parent/ParentAreaScreen.tsx:121-187`, `feedback/CrashReportingSection.tsx`), contact consent
  (`onboarding/ParentDetailsScreen.tsx:209-211`), single choices (relationship, class, medium, mode,
  tutor filters) and the `radiogroup` of buttons in `play/PlayPane.tsx:74`.
- **Fix:** add an optional `role` to `IconButton` and `Chip` (`switch`, `checkbox`, `radio`) that
  reports `checked` instead of `selected`, and use it on these controls. TalkBack then says
  "switch, on" or "radio button, 2 of 3".
- **Effort:** medium (shared components, and many tests read `accessibilityState.selected`)

### W-15 · P3 · Teacher PIN: type it twice at setup

- **Status:** Planned (from W-9)
- **Where:** `teacher/TeacherScreen.tsx:95-156`
- **Problem:** The teacher PIN is typed once. A typo locks the teacher out of their own teacher mode.
  The account PIN in onboarding is typed twice (`onboarding/PinScreen.tsx:37-48`).
- **Fix:** the same "enter it again" step, with the mismatch message.
- **Effort:** small

### W-16 · P3 · Copy and polish found in W-9 (new strings, Hindi review)

- **Status:** Planned (from W-9)
- **Items:**
  - Personalise: say "Saving…" while the account call runs, up to 10 s (`onboarding/PersonaliseScreen.tsx:47-50`).
  - PIN lockout: say minutes, not "300 seconds" (`pin.locked`; `onboarding/PinScreen.tsx:62`).
  - Tutor detail: a visible label above the message box, which now has only a placeholder (`tutors/TutorDetailScreen.tsx:185-187`).
  - Tutor profile: when suspended, disable the chips, the grid and the toggle as well as the text
    fields (`tutors/TutorProfileScreen.tsx:226-300`). `Chip` has no `disabled` prop yet.
  - Family: numbered labels for the link and unlink avatar buttons ("Link adult 2", "Remove link to
    adult 2"), as "Open learner 2" does (`family/FamilySection.tsx:131`, `:140`).
  - Account: catch a failed sign-out and say so (`auth/AccountRow.tsx:33-39`). Product question:
    still sign out of Google if the account server cannot be reached?
  - Teacher mode: a spoken label for the QR code, e.g. "Class code, part 1 of 3" (`teacher/TeacherScreen.tsx:313`).
  - Assignment scanner: one line saying why the camera is needed, above "Allow camera", as on the
    word scanner (`teacher/ReceiveAssignmentScreen.tsx:113-127`).
- **Effort:** small each

## Open decisions

| ID | Question | Options | Recommended |
|---|---|---|---|
| D-1 | May W-5 add a native method to the Books module? It needs an Android build and a device test. | Yes / defer | Yes: it reuses the existing on-device OCR and needs no new dependency |
| D-2 | Which picker for W-5? | Android Photo Picker (no permission, backported to Android 11+) / system document picker | Photo Picker, falling back to the document picker on old devices |
| D-3 | Where does starter-word search live (W-8)? | Top of Browse / Home header / both | Top of Browse |
| D-4 | Who reviews the new dialog copy, in Hindi and for tone with Deaf children? | Deaf educator review before pilot | Review with the rest of `hi.json` |
| D-5 | The leave dialog (W-2, W-3) is the system dialog, so its buttons are text. Should it become an icon-first in-app dialog to match the design rule? | Keep the system dialog / build an icon dialog | Icon dialog (stay = the current screen's icon, leave = back arrow), with the text kept as its accessibility label |
| D-6 | Which text buttons found in W-9 should become icon-only? Onboarding: "Continue for now", "Continue without saving online" and "Read the Privacy Policy" (`SignInScreen.tsx:120-141`); "Skip for now" (`PersonaliseScreen.tsx:148`); "Next" (`ParentDetailsScreen.tsx:229-239`); "Forgot your PIN?" (`PinScreen.tsx:95`). Family: "Practise this week's words" (`FamilySection.tsx:86-90`, `FamilyWeekScreen.tsx:157-166`) | Keep words / icon only | Keep words in onboarding: these are choices about an account and data, made once by an adult before any icon is familiar, and the privacy link belongs with the words of consent. Make the two family buttons icon-only: they navigate or start practice like W-10's "Play again" (W-9 left all of these unchanged) |
| D-7 | At 200% font, what should a long header title or tile label do (W-13)? | Wrap in full / shrink to fit / cap growth at 1.5× | Wrap titles in full (truncated text is worse than a taller header); keep tile labels at two lines, because the full word is already in their spoken label |
| D-8 | Which actions should ask before acting? Accepting a parent's request shares the teacher's phone number (`TutorRequestsScreen.tsx:63`); withdrawing a request, which also hides an accepted contact (`TutorDirectoryScreen.tsx:144`); unlinking a family member (`FamilySection.tsx:132`); clearing the log (`LogExportScreen.tsx:128`) | Ask for each / ask only for accept / none | Ask before Accept (it shares personal contact details) and before unlinking; withdraw and clear can stay one tap. Use the in-app dialog pattern from D-5 |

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

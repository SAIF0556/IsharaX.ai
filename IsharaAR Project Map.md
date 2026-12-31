Project map · as of 4 Nov 2026

# IsharaAR

An Android, offline-first learning app for deaf students. Point the camera at a word in a textbook, and the app shows the sign, the fingerspelling, the print and a picture. This page maps every part of the project, what runs today and what is still placeholder.

React Native app Works offline Class 6 NCERT first Hindi + English Package `org.isharaar.app`

Start up Set-up Inside the app

1 · The whole system

## Five folders, three planes

The app is the only part learners touch. Everything else exists to build the content it shows, or to host optional online features later.

App

### isharaar-mobile

- React Native, 3 flavours
- 25+ feature folders
- SQLCipher via op-sqlite

Content

### isharaar-content-pipeline

- Node 22 + Postgres + FFmpeg
- Review rules in DB triggers
- Builds the starter pack

Online

### isharaar-learner-api

- Fastify, deploys to Render
- Google sign-in, consent
- Kept apart from content data

Infra

### isharaar-infra

- OpenTofu, two planes
- Content: Cloudflare + Supabase
- Learner plane: India only

Docs

### isharaar-explainers

- Picture Meaning documents
- Technical docs at repo root
- Brand sources in brand-source

2 · What a learner sees

## From install to the home screen

These are the screens I stepped through on the emulator with the production build. Every step worked.

Choose your language

English

हिन्दी

Language

Who is using IsharaAR?

Student

Parent

Teacher

Role

Choose your picture

Avatar

How old are you?

Under 18

18 or older

Not sure

Age

Sign in

Optional

Continue with Google

Continue for now

Your choice

Saved on this phone, delete anytime

I agree

Consent

Which class?

Class 6

Hindi / English

Start learning

Home

Camera reads words in your book

**Scan** Words Browse Books Play

### The five tabs

TAB

### Scan

Camera and OCR on a textbook word.

TAB

### My Words

Journal of saved words and stars.

TAB

### Browse

Categories, words, Signs Library.

TAB

### Books

NCERT chapters, line-art lessons.

TAB

### Play

Sign Back, five games, daily review.

3 · The core lesson

## The Chain Card

One word becomes five linked clips. Fingerspelling is built from letter clips at run time, so the app ships 26 letters and 10 digits instead of a spelling video for every word.

1

### Sign

Sign video for the whole word.

→

2

### Fingerspell

d → o → g, one letter clip at a time.

→

3

### Print

Word shown, current letter highlighted.

→

4

### Picture

An image of the thing.

→

5

### Sign again

Repeat to lock it in.

### Letters for "dog", as the app composes them

fs/d

### d

letter clip

fs/o

### o

letter clip

fs/g

### g

letter clip

Verified on the emulator: the line-art hand shapes play and the matching letter highlights in the printed word.

4 · Data on the phone

## Three databases, three jobs

The app never mixes lesson content with learner data. Content is read-only and replaceable; progress is encrypted and stays.

read-only

### starter.db

Words, categories, sign clips. Copied from the app's assets on first run and on update.

words categories fs_clips lemma_map credits word_reviews meta

encrypted

### learner.db

Profiles, saved words, stars, review schedule. SQLCipher, key kept in the Android Keystore.

profiles journal reviews (FSRS) settings

replaced each start

### library.db

Signs Library index: titles and Drive ids only. About 3.4 MB. Optional; hidden if absent.

titles drive ids

5 · What went wrong, and the fix

## Why production showed "Something went wrong"

The same startup code behaves differently per flavour. Production used to refuse to start without a real starter pack, and the pack did not exist.

Cause

Prod build had no `starter.db` and the code refused to continue without it.

Fix 1

Removed the flavour gate in `connection.ts`. Every flavour can fall back to placeholder content.

Fix 2

Copied the test pack to `src/prod/assets/starter` so prod ships real file paths and letter clips.

6 · Release history

## Three Play builds

The version you have installed explains what you see.

code 1

### Crashes at start

No `starter.db`, prod refuses to run. Shows "Something went wrong".

code 2

### Starts, no fingerspelling

Falls back to the seed, which points at `fs/` files that prod did not bundle.

code 3

### Works on the emulator

Includes `starter.db`, letter clips and library. Fingerspelling plays for "dog". Pictures are blank placeholders.

7 · Builds

## Flavours and how to ship

| Flavour | Package | Name on phone | Use |
| --- | --- | --- | --- |
| dev | `org.isharaar.app.dev` | IsharaAR Dev | Daily development, test APKs |
| pilot | `org.isharaar.app.pilot` | IsharaAR Pilot | Small group trials |
| prod | `org.isharaar.app` | IsharaAR | Play Store. Enter this package name in Play Console. |

### Build and upload steps

1

### Bump version

`versionCode` up by one each upload.

→

2

### Load signing

Set the `ISHARA_UPLOAD_*` variables.

→

3

### Build

`./gradlew bundleProdRelease` on a JDK that allows native access.

→

4

### Upload

Release name like `3 (0.1.0)`, then test on the track.

8 · The complete map

## Built, partly built, and planned

Every screen tab now ends with its own roadmap. This is the whole project in four groups. Percentages are my estimates from the README status table, the docs and the code. They are not measured.

Built Partly built, with % remaining Planned, not started (dotted)

Built

### Phase 1 offline core

- Scan, Chain Card, My Words, Browse
- Profiles, consent, encrypted database
- Books reader and sign popup
- Picture lessons for all ten Class 6 Maths chapters
- Play: Sign Back, games, garden, family mode

Partly built

### Needs content or a server

- Real starter pack and signs: about 95% remaining
- Account server and PIN: about 50% remaining
- Google sign-in setup: about 35% remaining
- Chapter packs: about 50% remaining
- Tutor directory: about 70% remaining

Planned · Phase 2

### Remember and connect

- Cloud sync across phones
- Video homework with human feedback
- Full streaming library

Planned · Phase 3

### Community and curriculum

- Ask a Deaf Tutor (live video)
- Live Story Hour and quiz shows
- Family ISL classes
- Class Sign Wall
- Teacher dashboard

9 · Where things stand

## Done, placeholder, not started

### Readiness

App startup works

Onboarding works

Fingerspelling works

Word content 10 words

Sign videos stubs

Pictures blank

Online features not live

### Open items

key Bundle is signed with the internal-test key, not a Play upload key.

content Real reviewed `starter.db` and media have not been delivered.

version `versionName` stays 0.1.0, so changed starter content will not refresh on phones.

backend Learner API and infra are written but not deployed.

tooling JDK 25 needs `--enable-native-access=ALL-UNNAMED` to build.

Start up

## Startup and splash

The gate in front of everything. It opens the databases, plays the opening clip and explains any failure with a picture.

**route** BootGate **files** src/app/BootGate.tsx · src/app/bootstrap.ts · src/data/db/connection.ts

IsharaAR

Logo clip

Skip

Splash

Navigation

Startup → Language choice

How it is built

1. **BootGate mounts** and calls `boot()` once. While the state is `booting` it shows the logo and a spinner.
2. **boot()** classifies the device tier from the device profile, then starts crash reporting only if a parent opted in and a key is set. Then it opens the databases and resets the repositories.
3. **openDatabases** opens three files: `starter.db` is copied from `assets/starter` and opened read-only; `library.db` is replaced on every start and is optional; `learner.db` is opened with a SQLCipher key from the Android Keystore, checked with one read, then migrated.
4. **Starter copy rule:** the file is re-copied only when the stored app version differs from the running one (`starterInstalledFor`). This is why changed starter content needs a new `versionName`.
5. **Housekeeping never blocks boot:** quiz retention, reminder sync and a silent Google sign-in check run in the background and only log failures.
6. **Four results:** `ready`, `keyLost` (offer a fresh start that deletes `learner.db` and its key), `schemaTooNew`, and `fatal` (the "Something went wrong" screen with Try again).
7. **Opening clip:** the first launch plays the whole clip; later launches cut it at 2.5 s. A Skip button is always shown. A boot problem is shown straight away, never behind the clip.

Roadmap and what remains

Real starter pack: words, clips and pictures 95% remaining

The test pack has 10 words. The teacher-selected list is about 200 words with approved media.

Partly built · BE-2.6 · README

Play Asset Delivery pack for the starter media planned

Not configured. Media currently ships inside the app file.

Not started · FE-1.8

Database backup before a migration planned

Only schema version 1 exists, so it has not been needed yet.

Not started · FE-1.6

Saved local log with a PIN-gated export 60% remaining

An in-memory log works. Saving it to a file and exporting it are still to build.

Partly built · FE-Q.1

Percentages are estimates from the README, the docs and the code.

Key facts

Cold-start budget

under 3 s on a 2 GB phone; an empty shell under 1.2 s

This week’s change

the flavour gate was removed, so a missing starter pack falls back to the seed in every flavour

Network

none at boot

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3). The log showed the JavaScript bundle running and no crash.

Set-up

## Choose your language

Asked once, before anything else, until a language is picked.

**route** LanguageChoice (inside BootGate) **files** src/app/BootGate.tsx · src/i18n/en.json · src/i18n/hi.json

Choose your language\
अपनी भाषा चुनें

English

हिन्दी

Language

Navigation

Startup → Language → Role choice

How it is built

1. **Shown only if needed:** `settings.getLanguageChosen()` is read when the gate mounts. After a choice the app renders its normal navigation.
2. **Two buttons, both languages on screen,** so a reader of either can choose without understanding the other.
3. **All text lives in two files,** `en.json` and `hi.json`, loaded through i18next. Strings such as `boot.fatal` and `boot.tryAgain` are keys, never literals.
4. **Change later** from the Parent area, which lists language as its first setting.

Roadmap and what remains

Hindi text review and Devanagari font 30% remaining

Every Hindi string exists and a parity test passes. A Hindi-literate Deaf educator has not reviewed them, and the font subset is not bundled.

Partly built · FE-1.4

Percentages are estimates from the README, the docs and the code.

Key facts

Stored in

the on-phone settings store (key-value)

Back button

none: this is the first question

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Set-up

## Who is using IsharaAR?

The first question. It decides which steps follow. It is not a login.

**route** RoleChoice **files** src/features/onboarding/RoleChoiceScreen.tsx · src/features/profiles/draft.ts

Who is using IsharaAR?

Student

Parent

Teacher

Role

Navigation

Language → Role → Avatar (student) or Sign in (parent, teacher)

How it is built

1. **Three ChoiceCards** with test ids `role-student`, `role-parent`, `role-teacher`.
2. **The choice is saved into an in-memory draft** (`useProfileDraft`, a zustand store). The draft is thrown away if the flow is abandoned.
3. **Student** goes straight to Avatar.
4. **Parent** goes to Sign in with `next: ParentDetails` and `afterDetails: CreateAvatar`, so the parent enters their details and then picks the learner’s picture.
5. **Teacher** goes to Sign in with `next: CreateAvatar`.
6. **Layout:** the choices sit in the lower half for one-handed use, with the logo above.

Roadmap and what remains

Admin role planned

The role list includes admin, but no screen or server uses it yet.

Not started · docs/tutors-and-roles.md

Teacher dashboard: class mastery and assigned homework planned

Teachers would see progress and assign work without QR codes.

Not started · PRD · Phase 3

Percentages are estimates from the README, the docs and the code.

Key facts

Draft fields

role, avatar, ageAnswer, adultConfirmation

Types

OnboardingRole = student | parent | teacher

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Set-up

## Choose your picture

Step 1 of 4. A learner is shown as a picture, never a name or a photo.

**route** CreateAvatar **files** src/features/profiles/CreateAvatarScreen.tsx

Choose your picture

12 avatars

Navigation

Role / Sign in → Avatar → Age or Adult confirm (teacher)

How it is built

1. **Grid of 12 avatars** from `AVATAR_IDS`, three columns, drawn by an `Avatar` component.
2. **Taken avatars are disabled.** The screen loads the saved profiles with `repos().profiles.list()` and greys out any avatar already used on this phone.
3. **Title changes by role:** a parent sees a "learner’s picture" title, everyone else sees "Choose your picture".
4. **Student or parent:** the choice is saved to the draft and the app goes to Age.
5. **Teacher:** a teacher is an adult, so the screen also sets `ageAnswer = 18plus` and skips Age, going to the adult confirmation.

Roadmap and what remains

Final illustrated avatars 90% remaining

The 12 avatar ids are fixed. The illustrator has not delivered the artwork, so simple icon avatars are used.

Partly built · README · needed from other teams

Percentages are estimates from the README, the docs and the code.

Key facts

Accessibility

taken tiles say so in their label; others read their position number

Stored in

the draft, then the profiles table when consent is given

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Set-up

## How old are you?

Step 2. One question that decides who gives consent.

**route** CreateAge **files** src/features/profiles/CreateAgeScreen.tsx · src/features/consent/consentRules.ts

How old are you?

Under 18

18 or older

Not sure

Age band

Navigation

Avatar → Age → Adult confirm (18+) or Ask parent (student under 18) or Parent consent

How it is built

1. **Three answers:** `u18`, `18plus`, `unsure`. Test ids `age-u18`, `age-18plus`, `age-unsure`.
2. **"Not sure" counts as under 18.** Any doubt resolves to the safer band.
3. **18 or older** goes to the adult confirmation. Choosing it clears any earlier confirmation.
4. **Under 18 or not sure:** a student setting up alone goes to Ask parent; a parent setting up for a learner goes straight to the parent consent.
5. **Never assumes:** being a student does not imply being a child. The rules file notes that learners can be 19 and in Class 6.

Roadmap and what remains

Nothing further is planned for this screen in the project documents.

Key facts

Rule source

PRD section 11 and Frontend Tech Doc FE-1.5

Type

AgeAnswer = u18 | 18plus | unsure

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Set-up

## You chose 18 or older

A picture-based confirmation. No ID is ever asked for.

**route** CreateAdultConfirm **files** src/features/profiles/CreateAdultConfirmScreen.tsx · src/features/consent/consentRules.ts

You chose 18 or older

You decide for yourself.

In school with a class teacher?

Yes

No

Yes, I am 18 or older

I am not sure

Confirm

Navigation

Age → Adult check → Sign in (then self consent) or Self consent or Parent consent (not sure)

How it is built

1. **Plain explanation first:** "This means you decide for yourself. A parent does not decide for you."
2. **Optional hint:** answering Yes to "Are you in school with a class teacher?" shows an "ask your teacher if you are not sure of your age" line (`shouldShowAgeHint`). It is a nudge only, never a decision.
3. **Two final answers:** "Yes, I am 18 or older" saves `adultConfirmation = confirmed`; "I am not sure" saves `unsure`.
4. **resolveAgeBand** returns `18plus` only for the pair `18plus` + `confirmed`. Everything else becomes `u18`.
5. **Confirmed adults are never overridden.** A parent cannot consent for them, because the RPwD Act 2016 gives equal legal capacity.
6. **Next step:** a confirmed adult continues to Sign in with `next: ConsentSelf`, or straight to self consent; "not sure" goes to the parent consent.

Roadmap and what remains

Nothing further is planned for this screen in the project documents.

Key facts

Legal basis

RPwD Act 2016, equal legal capacity

Age data kept

only the resulting band, u18 or 18plus

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Set-up

## A parent should help

Shown to a student under 18 who is setting up alone.

**route** AskParent **files** src/features/onboarding/AskParentScreen.tsx

Ask a parent

A parent signs in

Continue without

Under 18

Navigation

Age → Ask parent → Sign in then Parent details or Parent consent

How it is built

1. **Two choices.** The parent can sign in, or the learner continues without an account.
2. **Parent signs in:** goes to Sign in with `next: ParentDetails` and `afterDetails: ConsentParent`.
3. **Continue:** goes directly to the parent consent screen. The learner never needs an account.
4. **Parent details** (`ParentDetailsScreen`, 210 lines) collect the adult’s details, then continue to Avatar or the parent consent depending on the route that led here.

Roadmap and what remains

Nothing further is planned for this screen in the project documents.

Key facts

Why it exists

under-18 consent must come from a parent

Account needed

no

Checked

Source only

Not reached in the emulator run, because I chose "18 or older". Described from the source.

Set-up

## Sign in

Google sign-in for the adult who looks after the app. Optional for a student.

**route** SignIn **files** src/features/onboarding/SignInScreen.tsx · src/features/auth/googleAuth.ts · src/features/onboarding/PinScreen.tsx

Sign in

Signing in is optional.

Continue with Google

Continue for now

Google or skip

Navigation

Role / Adult check / Ask parent → Sign in → Parent details or Avatar or Self consent or PIN (when server is on)

How it is built

1. **Why-text depends on role** (`signInWhyStudent`, `signInWhyParent`, `signInWhyTeacher`).
2. **Google not configured?** `GOOGLE_SIGN_IN_CONFIGURED` is false in this build, so tapping the button shows "sign in not ready" and everyone may use "Continue for now". Test builds therefore work.
3. **Skip rule:** `canSkip = !configured || role === student`. Once Google is set up, parents and teachers must sign in.
4. **googleAuth().signIn()** returns `signed-in`, `cancelled` or `failed`. Only the account id and email are stored; Google’s SDK keeps the tokens.
5. **Restore at launch:** a silent sign-in confirms the saved login. Only a definite "no grant" signs out; no network keeps the learner signed in.
6. **With the account server on,** a parent or teacher calls `account().begin(role)` and goes to the PIN screen (create or enter). If the server cannot be reached, "Continue offline" is offered.
7. **Provider is injected,** so the logic runs unchanged in tests. The real provider needs the Google OAuth web client id, which is not set yet.

Roadmap and what remains

Google sign-in set-up 35% remaining

Code and tests are done. The OAuth web client id and the matching signing key in Google Cloud are not set.

Partly built · googleAuth.ts

Account server and PIN screen 50% remaining

The learner API is written but not deployed. It waits for approval BE-OP.1.

Partly built · isharaar-learner-api

Cloud sync across phones planned

Progress would survive a broken or shared phone. A parent or adult learner turns it on.

Not started · PRD · Phase 2

Percentages are estimates from the README, the docs and the code.

Key facts

Stored

account id and email only

Needs

Google OAuth web client id (missing)

Offline core

never waits for sign-in

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3). The "Continue for now" path worked.

Set-up

## Your choice

Three plain points, then one button. Agreeing creates the profile.

**route** ConsentSelf · ConsentParent **files** src/features/consent/ConsentSelfScreen.tsx · ConsentParentScreen.tsx · ConsentPoints.tsx · src/features/profiles/useFinishProfile.ts · createProfile.ts

Your choice

We save the words you look at, and your stars.

It stays on this phone.

You can delete it all with one tap.

I agree

Notice local-core-v1

Navigation

Sign in / Adult check → Consent → Personalise or Tutor profile (teacher)

How it is built

1. **Three points** shown with icons and text by `ConsentPoints`: what is saved, that it stays on the phone, and that it can be deleted in one tap.
2. **Two versions:** `ConsentSelf` for adults who consent for themselves, `ConsentParent` for a parent consenting for a learner under 18.
3. **"I agree" runs useFinishProfile.** A busy flag blocks double taps.
4. **createProfileFromDraft** needs an avatar and an age answer, resolves the age band, builds a consent record (`consentBy` self or parent, time, notice version `local-core-v1`) and stores the profile through the profiles repository.
5. **No PIN step.** An under-18 profile stores the inert `NO_PIN` marker because the database needs a value there.
6. **Server sync is best effort.** If the account server is on, `syncAfterConsent` sends the learner and consent; failure is logged and never fatal.
7. **Finish:** the draft is cleared, the profile becomes the current one, and navigation is reset. A teacher lands on Home with the Tutor profile on top; everyone else goes to Personalise.
8. **Errors:** a `ProfileLimitError` shows the "limit reached" message; anything else shows the generic "something went wrong" line.

Roadmap and what remains

Consent video in Indian Sign Language planned

The Review Board has not delivered consent/isl_consent_v1.mp4. It is needed to finish the profile task.

Not started · FE-1.5

Privacy policy and pre-launch approvals 60% remaining

Policy drafts exist in English and Hindi. The list of approvals needed before launch is still open.

Partly built · docs/legal

Percentages are estimates from the README, the docs and the code.

Key facts

Notice version

local-core-v1, saved with every consent

Data location

on the phone only

Delete

one-tap delete in the Parent area

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Set-up

## Make it yours

Class and reading medium. Both can be skipped and changed later.

**route** Personalise **files** src/features/onboarding/PersonaliseScreen.tsx · src/data/kv/settings.ts

Which class?

Class 6

Reading medium

Hindi

English

Start learning

Skip for now

Optional

Navigation

Consent → Personalise → Home

How it is built

1. **Class buttons** come from `AVAILABLE_CLASSES`. Only Class 6 exists, with a "more classes are coming soon" line.
2. **Medium:** Hindi or English, shown as selectable buttons.
3. **Save** writes `setStudyClass` and `setStudyMedium` to settings. These decide which textbooks the library shows first.
4. **Skip** still goes home and leaves both values empty.
5. **Nickname field** appears only when the account server is on and this learner was registered with it.
6. **On finish,** the class, medium and nickname are sent to the account (best effort), the PIN is forgotten, and navigation resets to Home.

Roadmap and what remains

Classes other than Class 6 planned

Only Class 6 content exists. The screen already says more classes are coming.

Not started · AVAILABLE_CLASSES

Chapter packs by class planned

Downloadable curriculum packs with story signs and sentences.

Not started · PRD · Phase 3

Percentages are estimates from the README, the docs and the code.

Key facts

Stored in

settings (study class, study medium)

Editable later

My Books

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Inside the app

## Home shell

Five tabs, Scan first. No drawer, no hamburger, no hidden menus.

**route** Home **files** src/features/home/HomeScreen.tsx

Scan

Camera area

**Scan** Words Browse Books Play

Bottom tabs

Navigation

Personalise → Home → Any tab or Parent area (lock icon)

How it is built

1. **Tabs in order:** Scan, My Words, Browse, Books, Play. Scan is the default.
2. **Large labelled icons** sit at the bottom. Nothing is hidden behind a menu.
3. **Avatar, top left,** returns to the learner picker to switch learner.
4. **Lock icon, top right,** opens the Parent area behind a PIN.
5. **Other routes** from here include Chain Card, Category words, Book reader, Sign Back, Garden, Hunt, Mirror, Library, Sign Name, Concept lessons, Feedback, Tutor directory and Teacher screens.

Roadmap and what remains

Class Sign Wall planned

A closed, teacher-moderated space for short sign videos.

Not started · PRD · Phase 3

Live Story Hour and quiz shows planned

A weekly signed story or quiz by Deaf presenters.

Not started · PRD · Phase 3

Online Plus entry points with a "needs internet" icon planned

Connected features sit beside the offline core and say clearly when they need a network.

Not started · PRD section 8

Percentages are estimates from the README, the docs and the code.

Key facts

Navigator

native stack of 40+ routes in src/app/navigation/types.ts

Switching learners

back to the avatar picker

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3).

Inside the app

## Scan

The camera reads the words on a textbook page and boxes them live.

**route** Home tab: Scan **files** src/features/scanner/ScanPane.tsx · useOcrFrameOutput.ts · boxTracker.ts · ocrRate.ts · resolveWord.ts

Scan

The camera reads words in your book

Allow camera

Permission state

Navigation

Home → Scan → Chain Card

How it is built

1. **Camera permission first.** Until it is granted the tab shows an "Allow camera" button.
2. **Frames never reach JavaScript.** A worklet on the frame thread throttles by timestamp, runs the ML Kit recogniser on the YUV frame and always disposes the frame. Only compact results (up to 120 words) cross over, about 5 times a second. Frames are never stored.
3. **Boxes stay steady.** An IoU tracker matches each new box to the previous box with the same text, smooths it, and keeps a vanished box briefly to avoid flicker. The target is jitter under 8 px.
4. **Adaptive rate:** about 5 reads a second; 3 if the p95 latency passes 150 ms; 2 under severe heat.
5. **Tap a box:** press-in resolves the lemma and prefetches the Chain Card; letting go opens it. Tap elsewhere to focus.
6. **Torch and Freeze** are large buttons. Freeze keeps an in-memory snapshot and the last boxes so a worn page can be steadied. It is never written to disk.
7. **Auto-pause** after 60 s without a tap. Android back pauses the camera. It also stops when the app is backgrounded.
8. **Misses stay on the phone.** A word that cannot be found is never sent anywhere.

Roadmap and what remains

Real-phone test matrix 60% remaining

Verified on the emulator with a printed page. Frame rate, latency, battery and the 50-page worn-textbook set are not run on real phones.

Partly built · FE-1.9

500-word NCERT test set for lookup 100% remaining

Content Ops has not supplied it, so lookup accuracy is not measured.

Partly built · FE-1.12

Handshape and location hints planned

Opt-in, on-device hand tracking that gently shows if the hand is in the right place. Never a score.

Not started · PRD

Percentages are estimates from the README, the docs and the code.

Key facts

Libraries

VisionCamera + a Nitro module for ML Kit

Fallback

Browse when OCR cannot read a page

Checked

Source only

Opened on the emulator and it shows the permission state. Live OCR was not tested because the emulator has no real textbook in front of it.

Inside the app

## Chain Card

One word, played as a chain of clips: sign, spelling, print, picture, sign again.

**route** ChainCard { target, source } **files** src/features/chaincard/ChainCardScreen.tsx · chainMachine.ts · ChainPlayer.tsx · playerSlots.ts · loadChainCard.ts · prefetch.ts · fingerspelling.ts

dog

hand shape

Fingerspelling

dog

कुत्ता

Seen on emulator

Navigation

Scan / Browse / My Words / Books → Chain Card → Mirror mode or Back

How it is built

1. **chainMachine** is a pure reducer over a flat list of steps. Found word: SIGN, then FINGERSPELL (one step per letter), PRINT, PICTURE, SIGN_REPLAY, then done or loop. Not found: FINGERSPELL, PRINT.
2. **Players only report** that a step ended. They never choose the next one, so a Deaf reviewer’s pacing notes become data changes, not code changes.
3. **Fingerspelling is composed at run time** from 26 letter clips and 10 digit clips. `spellableSymbols` keeps a to z and 0 to 9 and skips spaces, hyphens and apostrophes. Each clip keeps its character index so the printed letter highlights exactly.
4. **Two warm video players** alternate slots, so the next clip is already buffered when the current one ends. Only two hardware decoders are ever held, which matters on 2 GB phones. TextureView is required so mirroring and opacity swaps work.
5. **Tier C devices** use animated WebP through expo-image, advanced by clip duration. Print and picture steps are timed stills, scaled by playback speed.
6. **Fast open:** pressing a word starts the lemma lookup and card query. By the time the finger lifts, media URIs are usually resolved. The target is under 150 ms to first frame.
7. **Controls sit below the frame:** previous, play and pause, next, replay, 0.5x, 0.75x, 1x, loop and mirror. Nothing is drawn over the video.
8. **Media paths** resolve to `file:///android_asset/starter/` plus the relative path stored in the database.

Roadmap and what remains

Real sign clips and pictures 95% remaining

Today the clips are line-art test files and the pictures are stubs.

Partly built · BE-2.6

Speed and frame-step on tier C phones 15% remaining

Animated WebP phones get playback but no speed control or frame-step.

Partly built · FE-1.11

Regional sign variant toggle planned

Switch between regional versions of a sign.

Not started · PRD

Percentages are estimates from the README, the docs and the code.

Key facts

Letter clips

fs_clips table: symbol, kind, video, webp, duration

Today

placeholder line-art hand shapes from the test pack

Speeds

0.5x, 0.75x, 1x

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3). The word "dog" played its fingerspelling with the letter d highlighted.

Inside the app

## My Words

The learner’s journal of saved words.

**route** Home tab: My Words **files** src/features/journal/MyWordsPane.tsx · src/data/repositories/journalRepo.ts

My Words

dog

leaf

star = difficult

Picture tiles

Navigation

Home → My Words → Chain Card

How it is built

1. **Picture tiles** for every saved word, with a star for "difficult" and icon filters.
2. **No counts anywhere,** so a slow week cannot shame a learner.
3. **Words arrive from** scanning, browsing, books and the library. Each entry records its source (`JournalSource`).
4. **Stored in learner.db,** encrypted. This list is also the pool the games and Sign Back draw from.
5. **Tap a tile** to open its Chain Card.

Roadmap and what remains

Carry-over to a school tablet planned

Cloud sync would move the journal between phones.

Not started · PRD · Phase 2

Percentages are estimates from the README, the docs and the code.

Key facts

Database

learner.db (SQLCipher)

Feeds

Sign Back and all games

Checked

Source only

Not opened in this session. Described from the source comments and routes.

Inside the app

## Browse

Words by picture category. Also the fallback when OCR cannot read a page.

**route** Home tab: Browse → CategoryWords **files** src/features/browse/BrowsePane.tsx · CategoryWordsScreen.tsx

Browse

Signs Library

Animals

Body

School

Science

4 categories today

Navigation

Home → Browse → Category words → Chain Card or Signs Library

How it is built

1. **Category, then word, then Chain Card.** Every starter word is within three taps of Home.
2. **Reads categories** from `starter.db` (labels in English and Hindi, a picture, a sort order).
3. **Signs Library** is a large button at the top and opens the library.
4. **Category screen** lists the words as tiles; Animals shows dog and mouse.
5. **Blank pictures today:** the test pack’s images are tiny stubs, so tiles show grey placeholders until real artwork is supplied.

Roadmap and what remains

Full category set and artwork 95% remaining

Four test categories with blank pictures today.

Partly built · BE-2.6

Chapter pack downloads 50% remaining

The installer, signature checks and tests exist. Publishing from the pipeline and delta updates are not built.

Partly built · BE-2.8 · Phase 3

Percentages are estimates from the README, the docs and the code.

Key facts

Categories

Animals, Body, School, Science (test pack)

Words

10 in the test pack

Checked

Run

Stepped through on an Android emulator with the prod build (version code 3). Animals showed dog and mouse; dog opened its Chain Card.

Inside the app

## Books and reader

Read a textbook on the phone, tap any word, and see its sign without leaving the page.

**route** Home tab: Books → BookReader · ConceptList · ConceptLesson **files** src/features/books/ (BooksPane, BookReaderScreen, BookPageView, SignPopup, importBook, ncertDownload, signHighlights) · src/features/concepts/ConceptLessonScreen.tsx

Books

Add a PDF

Class 6 Maths

Class 6 Science

Books stay on the phone

Navigation

Home → Books → Book reader → Sign popup or Picture lessons

How it is built

1. **Add a PDF** from the phone: `importBook` keeps a private copy, records it, and detects English or Hindi by running OCR on a few early pages. If detection fails the book is added as `other`: readable, without word taps. Recognised pages are cached.
2. **NCERT download** fetches a class’s textbooks one PDF at a time into `books/ncert-<id>.pdf.part`, checks it is a PDF, renames it, measures it with the native books module and records it. A stopped run continues next time.
3. **The APK also bundles 11 Class 6 PDFs** (`fhgp101` to `fhgp110` and `fhgp1ps`) in `assets/books`.
4. **Reader:** pages top to bottom, fit to width, last page remembered per book.
5. **Tap a word:** `BookPageView` finds the nearest recognised word and outlines it with a box and underline, never colour alone. Nothing moves while reading.
6. **Sign popup:** the sign loops over the page, with slow and mirror, other signs for the same word, and a way to keep it in My Words.
7. **Which words get highlighted** (`signHighlights`): runs of one to three words, longest first. English also tries singular and plural; Hindi tries the exact spelling, then dictionary forms.
8. **Picture lessons ("Learn using visuals"):** tapping a book offers Show the PDF or Learn using visuals. The lessons are animated line drawings with a sentence, Previous and Next, linked signs for key words and quick checks. They cover all ten Class 6 Maths chapters: 210 lessons, 638 steps and 242 quick checks. A book with no lessons shows "coming soon".

Roadmap and what remains

NCERT download switch-on 40% remaining

The downloader works. The shared Drive folder and the file list still have to be set up.

Partly built · docs/ncert-download.md

Picture lessons review 50% remaining

All ten chapters exist. Hindi text, teaching order, reading level and low-end phone checks are unreviewed.

Partly built · docs/line-art-lessons.md

Hindi sign fallback 50% remaining

Meanings reach 98.8% of titles, but every pair is unreviewed and the Wiktionary credit line is missing.

Partly built · docs/hindi-sign-fallback.md

Visuals for other books and classes planned

Any book that is not Class 6 Maths shows "coming soon".

Not started · docs

Show lesson pictures inside the reader planned

Tapping a chapter page would open its picture lesson.

Not started · docs next steps

Percentages are estimates from the README, the docs and the code.

Key facts

Privacy

books never leave the phone; no account or network needed to read

Native module

org.isharaar books module checks paths stay inside books/

Checked

Source only

Not opened in this session. Described from the source comments.

Inside the app

## Play and Sign Back

A daily five-minute review, five games, a sign garden and family practice.

**route** Home tab: Play → SignBack · Garden · Hunt · TeachMummy · FamilyWeek **files** src/features/play/ (PlayPane, SignBackScreen, sessionBuilder, gameEngine, playSession, MemoryBoardView, ChoiceQuestionView, BuildWordView, HuntScreen) · src/features/rewards · src/features/reminders

Play

Sign Back

Memory pairs

Build a word

Scan hunt

No timers

Navigation

Home → Play → Sign Back or Games or Garden or Teach Mummy

How it is built

1. **Sign Back** is the daily session. `sessionBuilder` takes due words first, then a few new ones, capped to about five minutes, in chunks of four.
2. **One chunk becomes a Memory Pairs board;** every other word gets a recognition question, rotating modes so a task never repeats back to back. It never asks learners to recall an ordered list.
3. **gameEngine** is pure and deterministic given a random source. It never touches the database or the UI.
4. **Distractors** come from the same category when possible but must look different: never the same picture or printed form.
5. **Media check:** a mode is offered for a word only if its media exist; otherwise another mode is used. No blank tiles.
6. **No pressure:** no timers, no scores that fall, no red wrong state, no overdue counts or streak-loss wording. The pane shows stars and flowers, never what is owed.
7. **Scheduling** uses FSRS through `playSession`, which takes repositories as arguments so it runs against real in-memory SQLite in tests.
8. **Extras:** the sign garden, Teach Mummy, a family week view for a parent, and local reminders.

Roadmap and what remains

Video homework with human feedback planned

The learner records a sign and a teacher or Deaf mentor replies with a short video.

Not started · PRD · Phase 2

Percentages are estimates from the README, the docs and the code.

Key facts

Session length

about 5 minutes

Data

words come from the journal; progress in learner.db

Network

none

Checked

Source only

Not opened in this session. Described from the source comments.

Inside the app

## Signs Library

A browsable index of signs, played from Google Drive or from a saved copy.

**route** Library · LibraryVideo **files** src/features/library/ (LibraryScreen, LibraryVideoScreen, libraryCache, SignPlayer) · starter/library.db

Library

Subject

Topic

A to Z

Search every sign

library.db

Navigation

Browse / Books popup → Signs Library → Library video

How it is built

1. **Three ways in:** subject, then topic, then sub-topic; search across every sign; or A to Z.
2. **library.db** is a roughly 3.4 MB index of titles and Drive ids. It is replaced from the APK on every start so it never points at changed videos.
3. **Optional:** a build without it still runs and the Library entry is hidden.
4. **Playback streams from Google Drive.** A small disposable cache makes repeat plays instant.
5. **Offline copies** are saved for good only when the learner asks, in the app’s private files.
6. **Caution from the code:** the offline-copy code is marked "not yet exercised on a device". Test download, list and delete on a phone before relying on it.

Roadmap and what remains

Offline copies tested on a phone 50% remaining

The save, list and delete code is written but marked as not yet run on a device.

Partly built · libraryCache.ts

Full streaming library 70% remaining

Drive streaming and a browsable index exist. The whole ISLRTC dictionary needs a written licence for offline use.

Partly built · PRD · Phase 2

Percentages are estimates from the README, the docs and the code.

Key facts

Index size

about 3.4 MB

Streaming

Google Drive

Status flag

offline copies unverified on a device

Checked

Source only

Not opened in this session. Described from the source comments.

Inside the app

## Parent area

Settings and safety controls for the adult, behind the lock icon.

**route** ParentArea · TutorDirectory · Teacher **files** src/features/parent/ParentAreaScreen.tsx · src/features/tutors/ · src/features/teacher/

Parent area

Language

High contrast

Sign speed

Video mode

Delete this learner

PIN gated

Navigation

Home (lock icon) → Parent area → Tutor directory or Teacher screens

How it is built

1. **Settings:** language, high contrast, default sign speed and a video mode override (the device tier, FE-1.11).
2. **One-tap delete** of a learner and all their data (FE-1.5 step 5).
3. **Roles and access:** `tutors/rbac.ts` decides who may browse. Parents see a directory of reviewed sign language teachers; teachers aged 18 or over manage their own profile and answer requests.
4. **Feedback and inquiry forms** are sent through the person’s own email app.
5. **Not live yet:** the tutor and account features depend on the learner API, which is not deployed.

Roadmap and what remains

Tutor directory 70% remaining

Screens and roles exist with sample teachers. There is no server behind them.

Partly built · docs/tutors-and-roles.md

Ask a Deaf Tutor by live video planned

Homework help from a vetted Deaf tutor.

Not started · PRD · Phase 3

Family ISL classes planned

Live group classes for hearing parents, built around the words in the child’s journal.

Not started · PRD · Phase 3

Data saver and daily data limit planned

Large downloads default to Wi-Fi and a parent can cap daily data.

Not started · PRD

Cloud sync switch planned

A parent or adult learner turns sync on. Off by default.

Not started · PRD · Phase 2

Percentages are estimates from the README, the docs and the code.

Key facts

Access

PIN, when the account server is on

Related routes

TutorDirectory, TutorDetail, TutorProfile, TutorRequests, ScanAssignment

Checked

Source only

Not opened in this session. Described from the source comments and routes.

Built from the repository and from running the production build on an Android emulator. Counts such as 10 words, 36 clips and 117 MB come from the files in the project on 4 Nov 2026.
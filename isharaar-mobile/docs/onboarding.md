# Onboarding: who is using the app, sign-in, and "make it yours"

**Status:** built and unit-tested; **tried on the emulator for the parent path** (language, role, sign-in, details,
avatar, age, consent, personalise). Not tried on a real phone. **Google sign-in is not connected yet** (section 3).
**The old local PIN is gone** (section 5). A parent or teacher gets a different, 6-digit **account PIN** once the account server is on (section 6); it is off, and onboarding is unchanged, until then.

## 1. The flow

```
Language (existing)
  └─ Who is using IsharaX.ai?  [Student | Parent | Teacher]            (shown on first run, and by "+" in the picker)
       ├─ Student ── avatar ── age
       │               ├─ 18 or older ── "18 or older" check ── sign in (optional) ── consent (self) ──┐
       │               └─ under 18 / not sure ── "Please ask a parent"                                │
       │                      ├─ ask a parent to sign in ── sign in ── about you ── consent (parent) ──┤
       │                      └─ continue without an account ── consent (parent) ──────────────────────┤
       ├─ Parent ── sign in ── about you (relationship, optional name) ── avatar (the learner) ── age ──┤
       │              ── consent (parent, or self if the learner is an adult) ─────────────────────────┤
       └─ Teacher ── sign in ── avatar ── "18 or older" check ── consent (self) ─────────────────────┐ │
                                                                                                      ▼ ▼
   consent agreed → profile is created (no PIN) ──► teacher: Home, then "My teacher profile" (sent for review)
                                                └─► everyone else: "make it yours" (class, medium; both skippable) ► Home
```

- The role is a **choice that shapes the steps, not proof of who someone is** (`rbac.ts`: a role is the capacity someone
  acts in; admin can only ever come from a server).
- A learner never needs an account. Under 18 either a parent signs in, or the learner carries on without one.
- "Not sure" about age counts as under 18 (unchanged).
- The class and medium are the existing study choice (`settings.studyClass`, `studyMedium`), editable later in My Books.
  Only Class 6 exists today.
- The parent's name and relationship are kept **on the phone only** (`settings.guardian`); the learner profile still has
  no name, phone or photo.

## 2. Code map

| Part | File (`src/features/…`) |
|---|---|
| Role choice, sign in, ask a parent, parent details, personalise | `onboarding/RoleChoiceScreen`, `SignInScreen`, `AskParentScreen`, `ParentDetailsScreen`, `PersonaliseScreen` |
| Steps branch by `draft.role` | `profiles/CreateAvatarScreen`, `CreateAgeScreen`, `CreateAdultConfirmScreen` |
| Creating the profile (replaces the PIN step) | `profiles/useFinishProfile`, called from `consent/ConsentParentScreen` and `ConsentSelfScreen` |
| First-run redirect to the role question | `profiles/ProfilePickerScreen` (no profiles → `RoleChoice`) |
| Google sign-in (logic and the placeholder provider) | `auth/googleAuth.ts` (logic, tested), `auth/index.ts` (`GOOGLE_SIGN_IN_CONFIGURED`) |
| Tests | `__tests__/features/onboarding.test.tsx`, `finishProfile.test.tsx`, `consent.test.ts`, `consentSelfScreen.test.tsx` |

## 3. Google sign-in: not connected yet

`auth/index.ts` has `GOOGLE_SIGN_IN_CONFIGURED = false` and a placeholder provider. Until it is set up the sign-in screen
says "Google sign-in is not set up in this build yet" and **everyone can continue**, so test builds work. To connect it:

1. Create the Google Cloud project, the OAuth consent screen (app name, privacy policy) and an Android and a Web client ID.
2. Register the SHA-1 of every signing key that will be used (internal test key, Play upload key, Play app-signing key).
3. Write the real `GoogleProvider` with Credential Manager (`signIn`, `signInSilently`, `signOut`) and put it in `auth/index.ts`.
4. Set `GOOGLE_SIGN_IN_CONFIGURED = true`: parents and teachers then **must** sign in (a student may still skip).
5. A server must verify the ID token and issue roles; nothing here is enforced until it exists.

## 4. Decisions worth reviewing

- Teachers sign in (when Google is on) and confirm they are 18+, then write their profile; it stays hidden from parents
  until a reviewer verifies it (needs the server; see `tutors-and-roles.md`).
- The consent notice still says nothing leaves the phone. That is true of the **learner's** data; signing in sends only the
  adult's Google login to Google. Re-check the wording with a lawyer before real use (India's DPDP Act).
- Hindi for all new screens (`onboarding.*`) is a draft for a Hindi-literate Deaf educator.

## 5. The PIN was removed

The PIN setup and PIN gate screens, and every gate that used them, are gone:

- Consent now creates the profile directly. The profile picker opens a learner with one tap (no lock icon). The
  **Parent Area opens without a PIN**, so a child who finds the lock icon can open it. It holds the delete-learner action,
  the teacher tools and the teacher directory. If that is a concern, the intended replacement is the parent's Google sign-in
  (once connected) or a simple "grown-up check" that is not a PIN.
- **The database is unchanged.** Under-18 profiles still need a non-null `pin_hash` (a CHECK from migration 001); rebuilding
  the `profiles` table would cascade-delete every learner's data (foreign keys are on). So a profile with no PIN stores the
  inert marker `NO_PIN` (`profilesRepo.ts`), and `has_pin` reports false for it. Profiles that already have a real PIN keep it
  in the table but nothing asks for it any more.
- Kept for later: `features/pin/pinService`, the `PinPad` component and the teacher assignment PIN (`teacher/teacherPin`).

## 6. The account server (parent and teacher accounts)

**Status:** built and tested against the real `isharaar-learner-api` (`__tests__/features/accountE2E.test.ts`, opt-in; see
below). **Switched off in this build**: `ACCOUNT_API_BASE_URL` in `src/features/online/account/config.ts` is empty. While it
is empty the app never contacts a server, and everything above works exactly as before.

There are **two separate switches** in that file:

| Switch | Turns on | State |
|---|---|---|
| `ACCOUNT_API_BASE_URL` set | Sign-in records only (section 7) | Empty. Set it only through W-12 in `plans/2026-12-31-account-sign-in-sync.md` |
| `FULL_ACCOUNT_ENABLED` as well | Everything in this section: PIN, parent details, learner records, teacher profiles | `false`. Needs its own policy, consent and hosting in India first |

With both on, a **parent or teacher** (not a student) goes through two extra steps and their details are saved to their
account:

```
RoleChoice ─ Parent ─ SignIn (Google, then the server) ─ Pin ─ ParentDetails ─ Avatar ─ Age ─ Consent ─ Personalise ─ Home
                                   │                    │            │                       │            │
                                   │                    │            └ saves name, phone,    └ sends the  └ sends class, medium,
                                   │                    │              city, state, source,    learner +     nickname
                                   │                    │              "may contact me"        consents
                                   │                    └ create (typed twice) or enter; "Forgot PIN?" re-proves via Google
                                   └ signs in to the server with a fresh Google ID token; a new account takes the role
 Teacher ─ SignIn ─ Pin ─ Avatar ─ Adult check ─ Consent (terms) ─ My teacher profile (each save and "submit" is sent too)
```

**Rules the code follows**

- **The offline core never waits for the server.** Every call can fail; the person is told once, may "Continue without
  saving online", and the phone carries on. Nothing is queued: if a call fails, the server simply learns nothing yet.
- **Nothing is stored.** The server session, the unlocked role and the typed PIN live in memory only. The server session is
  rebuilt from a fresh Google ID token (`googleAuth().idToken()`, asked of Google each time and never stored), so no refresh
  token or secret is written to the phone. The PIN is held in memory for at most 30 minutes (and dropped at the end of
  "make it yours") so one visit does not ask for it at every step.
- **A student is never a server account.** A learner is a profile owned by the parent's account. Student mode needs no PIN and
  reaches nothing on the server.
- **Network only under `src/features/online/`** (the lint guardrail); the account module lives there.
- The learner is sent with a placeholder nickname (`Learner`) and "under 18" / "18+" (the app never asks more); class and
  medium arrive at the last step, and a parent may type a nickname there.

| Part | File |
|---|---|
| Server session, PIN, role unlock, calls | `features/online/account/accountService.ts` (+ `apiClient.ts`, `config.ts`, `index.ts`) |
| Learner + consents after consent | `features/online/account/onboardingSync.ts`, called by `profiles/useFinishProfile` |
| Teacher profile to the server | `features/online/account/teacherSync.ts`, called by `tutors/TutorProfileScreen` |
| PIN screen, flow helper | `onboarding/PinScreen.tsx`, `onboarding/flow.ts` |
| Google ID token | `auth/googleAuth.ts` (`idToken()`), `auth/nativeProvider.ts` |

**Not done yet**

- **Unlocking later.** After onboarding the PIN is forgotten, so a teacher's later edits are only sent while the teacher role
  is still unlocked (about 15 minutes), and the Parent Area, teacher directory and requests do not ask for the PIN or use the
  server yet. The next piece is an unlock screen (the `Pin` screen in `enter` mode) in front of those.
- The launch-time "Parent / Student / Teacher" picker and a PIN gate on the Parent Area.
- Editing parent or learner details after onboarding, and a second guardian.
- Retrying a failed sync later (nothing is queued, by design, so a failed first attempt means re-entering the details).

**Trying it against the real server (opt-in test)**

```
cd isharaar-learner-api && PORT=18090 npm run e2e-server          # scratch database + fake Google verifier
cd isharaar-mobile      && ACCOUNT_E2E_URL=http://127.0.0.1:18090 npx jest accountE2E
```

To turn the full account on for real: deploy `isharaar-learner-api` in India (learner plane, after BE-OP.1), set the real
`GOOGLE_WEB_CLIENT_ID` in both the app and the server's `GOOGLE_CLIENT_IDS`, fill in `ACCOUNT_API_BASE_URL`, and set
`FULL_ACCOUNT_ENABLED`.

## 7. Saving an adult's sign-in online

**Status:** built and tested, including against the real server code. Switched off (see section 6). Not seen on a phone yet.

After Google sign-in, a parent or teacher is asked once whether the sign-in may be saved online. *Agree and save* and *Not now*
both go straight on; nothing waits for the server. A student is never asked here.

- **Sent:** a fresh Google token, the role, the notice version, a random install id, platform, app and Android version,
  language. **Never sent:** anything about a learner.
- **Kept on the phone:** the answer for this Google account (`signInRecord` in `src/data/kv/settings.ts`): `declined`,
  `pending` or `sent`. It is removed when the account signs out or changes. The token is never stored or logged.
- **Sending:** in the background after *Agree*, after Google confirms the login at app start, and when the Parent Area opens.
  Up to 3 tries each time, 60 seconds per request, because the free server needs about 20 seconds to wake.
- **Parent Area → Google account** shows the state, asks people who signed in before this existed (they pick parent or teacher),
  and deletes the online record. Agreeing and deleting there ask for the phone's screen lock when it has one.
- **Changing the card's text?** Change `SIGN_IN_NOTICE_VERSION` in `signInSync.ts` too. Everyone is then asked again.

| Part | File (`src/features/online/account/`) |
|---|---|
| Answer, sending, retries, deletion | `signInSync.ts` |
| The question | `SignInConsentCard.tsx`, shown by `onboarding/SignInScreen.tsx` |
| State and deletion in the Parent Area | `SignInRecordSection.tsx`, shown by `auth/AccountRow.tsx` |
| Server side | `isharaar-learner-api/src/routes/signIns.ts`, `src/db/deleteAccount.ts` |


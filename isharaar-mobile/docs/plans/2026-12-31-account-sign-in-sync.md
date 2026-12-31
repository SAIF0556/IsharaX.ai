# Save adult Google sign-ins on the account server

_2026-12-31 · branch `feat/account-sign-in-sync`, cut from `origin/main` at `9d747ce` · owner: S M Saif. Status lines are
updated as work lands._

## Goal

When a parent or teacher signs in with Google and agrees, one record of that sign-in reaches the production database.
Today none does: `ACCOUNT_API_BASE_URL` is empty in every release, so sign-in finishes on the phone. On 2026-12-31 the
production tables `users`, `parent_profiles`, `students`, `devices` and `audit_log` all had 0 rows.

**Saved:** Google id, email, role, one consent row, and one device row (random install id, platform, app version, Android
version, language).
**Not saved:** anything about a learner, the adult's name, phone, city or state, a teacher's profile, or a PIN.

## Decisions already made by the owner (2026-12-31)

1. Save the sign-in only, not the full account.
2. The API stays on Render (Singapore). The database stays on Supabase (Mumbai).
3. Adults who signed in before this release are asked through a card in the Parent Area.

## Approaches considered

| Approach | Trade-off | Result |
|---|---|---|
| **A. New single-request route** that records user, role, device and consent together | New server code, but no PIN, no session tokens and nothing half-saved | **Chosen** |
| B. Set the URL and use the existing flow | No new code, but it switches on the PIN, name, phone, city and learner record. The owner chose against that | Rejected |
| C. Existing `POST /v1/auth/google`, then `POST /v1/consents` | The consent route needs a PIN-unlocked role (`isharaar-learner-api/src/routes/consents.ts:20`), and a failure between the calls leaves a user with no consent | Rejected |

## Brief for the implementer

- Order: W-1 to W-3 (server), W-4 to W-8 (app), W-9 to W-11 (documents), then W-12 (switch-on) last.
- **Do not set `ACCOUNT_API_BASE_URL` before W-12.** `__tests__/features/accountServerOff.test.ts` guards it.
- The offline core never waits for the server. No screen may block on a request made by this work.
- Never write a Google ID token to storage or to a log.
- Network code stays under `src/features/online/` (lint rule).
- Do not edit applied migrations (`isharaar-learner-api/db/migrations/0001` to `0006`). This work needs no migration.
- Do not edit `isharaar-learner-api/src/rbac.ts`. This work needs no new capability.
- Add no dependencies. Add every string to both `src/i18n/en.json` and `src/i18n/hi.json`.
- Work in a separate worktree, commit locally with Conventional Commits, and never push. Do not `git add -A`: the
  worktree holds `node_modules` symlinks.

## Baseline

Run on `9d747ce`, 2026-12-31.

| Project | Lint | Typecheck | Tests | Notes |
|---|---|---|---|---|
| isharaar-mobile | exit 0 | exit 0 | 974 suites passed, 3 skipped; 23,635 tests passed, 8 skipped | About 3.5 minutes with 6 workers |
| isharaar-learner-api | none configured | exit 0 | 138 passed, **3 failed** | Needs local Postgres |

Known server failures before this work. They repeat on every run and are not caused by load:

- `test/auth.test.ts:61` sets `status = 'suspended'`, which `users_status_check` does not allow.
- `test/connection.test.ts:88` expects two arguments on the pool's error listener; it receives one.
- `test/tutors.test.ts:385` gets 404, not 200, after a deletion is cancelled.

## How to verify

```bash
cd isharaar-learner-api && npm run typecheck && npm test
```

```bash
cd isharaar-mobile && npm run lint && npm run typecheck && npm test -- --ci
```

Green means exit 0, except for the three known server failures above. No new failure is allowed.

## Work items

### W-1 · high · server: record a sign-in in one request

- **Status:** Done. The account and device writes it shares with `src/routes/auth.ts` are in the new `src/accounts.ts`
- **Where:** new `isharaar-learner-api/src/routes/signIns.ts`, registered next to `registerAuthRoutes` in `src/app.ts`
  so that it gets the tighter `authPerMinute` limit
- **Problem:** no route can record a consent without a PIN.
- **Fix:** `POST /v1/sign-ins`, body `{ idToken, deviceId, device?, role: 'parent' | 'teacher', noticeVersion }`.
  1. Verify the token with `ctx.google.verify`. Refuse an unverified email with 401 `email_not_verified`.
  2. In one `tx`: upsert `users`; refuse `deletion_pending` with 403; add the role **only if the account holds none**
     (the same rule as `POST /v1/me/roles`, `src/routes/me.ts:40`); upsert `devices`; add a `terms` consent with
     `noticeVersion` unless the latest `terms` row already accepts that version; write audit action `sign_in.recorded`.
  3. Answer 200 `{ recorded: true }`. Issue no access or refresh token.
  4. Do not store the client address in `consents.ip` or `audit_log.ip`. `audit_log` is append-only
     (`db/migrations/0001_accounts.sql`), so an address stored there could never be erased.
- **Test:** new `test/signIns.test.ts`: first call creates exactly one row in each of `users`, `user_roles`, `devices`
  and `consents`; repeating it adds no user, role, device or consent row; an account with a role does not gain a second;
  a bad token, an unverified email and an unknown role are refused; a failure part-way leaves no rows; no address stored.
- **Effort:** medium

### W-2 · blocker · server: delete a sign-in record

- **Status:** Done
- **Where:** new `src/db/deleteAccount.ts`; route in `src/routes/signIns.ts`
- **Problem:** `DELETE /v1/me` (`src/routes/me.ts:88`) needs a PIN and only marks the account `deletion_pending`. A comment
  at `src/routes/students.ts:174` mentions a purge job, but none exists, so nothing is ever erased.
- **Impact:** the app would promise a deletion that does not happen. Google Play also expects an app that creates accounts
  to offer deletion in the app and on the web.
- **Fix:** `POST /v1/sign-ins/delete`, body `{ idToken }`. A fresh Google sign-in is already accepted as proof of identity
  (`checkFreshGoogle`, `src/routes/auth.ts:117`). In one `tx`, delete learners whose only guardian is this user, then the
  `users` row; the foreign keys cascade to roles, tokens, devices, consents and profiles. Audit `account.deleted` with no
  actor, email or address. Answer 204 whether or not a record existed.
- **Test:** every table holding the user's id is empty afterwards except `audit_log`; another user is untouched; a learner
  with a second guardian survives; a second call is 204; someone else's token deletes nothing of this user.
- **Effort:** medium

### W-3 · medium · server: delete on an email request

- **Status:** Done
- **Where:** new `src/db/delete-account-cli.ts`; script `delete-account` in `package.json`; model on
  `src/db/grant-admin-cli.ts`
- **Problem:** someone who has uninstalled the app can only ask by email.
- **Fix:** `npm run delete-account -- someone@example.com` finds exactly one account, asks the operator to type the email
  again, then calls the W-2 function. It stops if none or more than one account matches.
- **Test:** the shared function is covered by W-2; add tests for no match and for two matches.
- **Effort:** small

### W-4 · blocker · app: separate this from the full account

- **Status:** Done
- **Where:** `src/features/online/account/config.ts:12-13`; `src/features/library/fallbackPlays.ts:89`
- **Problem:** one constant turns on everything: the PIN, parent details, learner records, teacher profiles and the
  Drive-fallback play counts. `fallbackPlays.ts:89` reads the URL directly, so it would start sending even with the rest off.
- **Fix:**
  - `FULL_ACCOUNT_ENABLED = false`, and `ACCOUNT_API_CONFIGURED = FULL_ACCOUNT_ENABLED && URL is set`. Its current uses then
    stay off with no edits.
  - `SIGN_IN_SYNC_CONFIGURED = URL is set`, used only by this work.
  - `FALLBACK_PLAY_COUNTS_ENABLED = false`, checked in `resolveClient`. The policy does not mention these counts.
- **Test:** with a URL set and the other switches off, no PIN screen appears, no learner is sent, and `fallbackPlays` never
  calls `fetch`.
- **Effort:** small

### W-5 · high · app: send it in the background and retry

- **Status:** Done. Also checked against the real server code with the opt-in `accountE2E` test
- **Where:** new `src/features/online/account/signInSync.ts`; new keys in `src/data/kv/settings.ts`; start-up call beside
  `src/app/bootstrap.ts:82`
- **Problem:** the client gives up after 15 s (`src/features/online/account/apiClient.ts:40`), but the sleeping Render server
  took 19.1 s to answer on 2026-12-31. The current flow never tries again.
- **Fix:** store the choice for the signed-in account: `{ googleId, role, noticeVersion, state }`, where `state` is
  `declined`, `pending` or `sent`.
  - `agree(role)` stores `pending` and starts a send. It returns at once.
  - `flush()` runs after `agree`, at app start (after `googleAuth().restore()`), and when the Parent Area opens. One at a
    time. It asks Google for a fresh token and allows 60 s for the request.
  - No token, no network, 429 or 5xx: stay `pending`, and try up to 3 times per send (after 5 and then 30 seconds).
    Any other 4xx: stay `pending`, log only the error code, and wait for the next app start or Parent Area visit.
  - Clear the stored choice when the account signs out or changes, so the "sign out removes the saved ID" promise stays
    true. A reply that arrives after the account changed is ignored.
- **Test:** success; offline then success at next start; a 20 s reply succeeds; account change during a request; two
  flushes make one request; nothing is sent when `declined`; no token in storage or logs.
- **Effort:** medium

### W-6 · high · app: ask for agreement

- **Status:** Done, tested in Jest only. Not seen on a phone or emulator, so the 200% font size check is still open
- **Where:** new `src/features/online/account/SignInConsentCard.tsx`; `src/features/onboarding/SignInScreen.tsx:35`
- **Problem:** the policy promises to ask for agreement before any of this is used.
- **Fix:** after Google succeeds for a parent or teacher, show the card, then continue whichever button is pressed.
  Never show it to someone in the student role. Neither choice is preselected.

  ```text
  Save your sign-in online?
  We keep your Google email and ID, whether you are a parent or
  teacher, and this phone's app version, Android version and language.
  Our server is in Singapore and our database is in India.
  Nothing about your learner is sent.
  You can delete it any time in the Parent Area.
  [ Agree and save ]   [ Not now ]   Read the Privacy Policy
  ```

- **Test:** Agree stores `pending` and moves on without waiting; Not now stores `declined`, sends nothing and moves on; the
  student role never sees it; layout holds at 200% font size.
- **Effort:** medium

### W-7 · high · app: Parent Area card, status and deletion

- **Status:** Done, tested in Jest only. Not seen on a phone or emulator
- **Where:** `src/features/auth/AccountRow.tsx`, shown at `src/features/parent/ParentAreaScreen.tsx:229`
- **Problem:** existing sign-ins only pass through onboarding once, so they would never be asked.
- **Fix:**
  - Signed in with no choice stored: show the W-6 card with a parent / teacher choice. The role of an old sign-in was not
    kept, so the adult picks it.
  - `declined`: one quiet "Save my sign-in online" button. `pending`: "Waiting to save". `sent`: "Saved online".
  - "Delete my online record", with a confirmation. It stays available for `declined` too, because a reinstall forgets the
    choice but the server record remains. On failure say so and keep the button; never claim a deletion that did not happen.
  - The Parent Area has no PIN. Before Agree and before Delete, when the phone has a screen lock, ask for it with
    `confirmDeviceCredential` (used by `src/features/studyTime/grownUpGate.ts`). Without a screen lock, continue.
- **Test:** each state renders; a failed check sends nothing; a failed deletion keeps the record and shows a message; after
  deletion the choice becomes `declined`, so the app does not save it again.
- **Effort:** medium

### W-8 · medium · app: correct the consent notice

- **Status:** Done. The third point of the notice changed too: uninstalling removes everything "from this phone"
- **Where:** `consent.parentPoint2` and `consent.selfPoint2` in both language files; `CONSENT_NOTICE_VERSION` in
  `src/features/consent/consentRules.ts:16`
- **Problem:** the notice says the app goes online "only" for videos, books and Google sign-in.
- **Fix:** add "and, if a parent or teacher agrees, to save their sign-in", then set the version to `local-core-v2`.
  Existing learners are not asked again: what is kept about them does not change.
- **Test:** consent tests use the constant; the check that both languages have the same keys passes.
- **Effort:** small

### W-9 · blocker · policy: privacy and deletion pages

- **Status:** Written in this repository. **Not published**
- **Where:** `pages-site/isharaAR/privacy/index.html:57-65`, `:71`, `:92` and `:95`;
  `pages-site/isharaAR/delete-account/index.html:41`
- **Problem:** the pages say no Google details reach a server and that there is no account to delete.
- **Fix:** replace "Account service (not switched on yet)" with what is saved, why, where (Render in Singapore, Supabase in
  Mumbai), that it is optional, how to delete it, and that request logs include an internet address. Add Render and Supabase
  to the third parties. Keep "no server that stores learner information", which stays true. Add in-app and email steps to the
  deletion page. Change the date.
- **Already wrong today:** the live page is dated 9 November 2026 and does not mention Cloudflare. The page in this
  repository is dated 23 December 2026 and does. Released builds play videos from Cloudflare, so the live page needs
  publishing even if this work stops.
- **Test:** owner reads both live pages after publishing and compares them with this repository.
- **Effort:** small

### W-10 · blocker · policy: Play Data safety answers

- **Status:** Drafted. **Not submitted**
- **Where:** `docs/legal/pages-site-CHECKLIST.md`, section (c)
- **Fix:** draft: Email address, User IDs, and Device or other IDs (the random install id) are collected, optional, for
  account management, encrypted in transit, and can be deleted. The owner checks each answer against the live form.
- **Effort:** small

### W-11 · medium · docs: hosting exception and guides

- **Status:** Done. ADR-0002 is **not signed**
- **Where:** new `isharaar-infra/docs/adr/0002-sign-in-records-on-render.md` (status Proposed); `docs/onboarding.md`;
  `isharaar-learner-api/README.md` and `docs/deploy-supabase-render.md`; the PRD
- **Problem:** ADR-0001 allows learner-plane hosting in Mumbai only, and the deploy guide calls this setup a test setup.
- **Fix:** record the exception: adult sign-in records only, no learner data, and the full account must not be switched on
  while the API is outside India. Note that the free Supabase project pauses after a week without use; sign-ins then stay
  `pending` until it is restored.
- **Effort:** small

### W-12 · blocker · release: switch it on

- **Status:** Planned. Starts only when the owner confirms steps 1 to 4.
- **Steps, in this order:**
  1. Owner signs ADR-0002 and settles D-1.
  2. Owner pushes and deploys the server. Check `/healthz`, and that `POST /v1/sign-ins` with an empty body answers 400,
     not 404.
  3. Owner publishes both web pages (W-9).
  4. Owner updates the Play Data safety form (W-10).
  5. Set `ACCOUNT_API_BASE_URL = 'https://isharax-ai.onrender.com'` and change `accountServerOff.test.ts` in the same
     commit: the URL is set, and the full account and play counts stay off.
  6. Build with the next `versionCode` (8), after installing `library.db` in the worktree.
  7. On a real phone, also at 200% font size and in Hindi: agree, see one new row in `public.users`; delete, see it gone; repeat the first save after the server
     has slept.
- **Undo:** set the URL back to `''` and ship a build. Already installed builds keep sending until updated, so to stop
  them at once, suspend the Render service. The app then keeps working and leaves sign-ins `pending`.

## Found while building

- The test server for `accountE2E` throttled its own tests: 30 sign-in calls a minute is fewer than one run makes, so two
  older tests failed before this work. It now runs without throttling. The real limit is unchanged.
- Google can end a login at app start before the sender exists. The old answer, which holds a Google id, is now removed then.
- "Your sign-in is kept on this phone only" could be false after a reinstall or a failed deletion, so the Parent Area says
  "You chose not to save your sign-in online".

## Open decisions

| ID | Question | Options | Recommended |
|---|---|---|---|
| D-1 | Is saving adult sign-ins through a server in Singapore acceptable under the DPDP Act and the CERT-In log rule that ADR-0001 cites? | Get legal advice first; accept the risk; move to Mumbai | Get advice before W-12. Building W-1 to W-11 does not depend on it |
| D-2 | Who checks the new Hindi text? | Owner; another fluent reader | A fluent reader, before W-12 |

## Out of scope / rejected

- The full account (PIN, parent details, learner records, teacher profiles). It needs its own policy, consent and hosting work.
- Drive-fallback play counts. They stay off until the policy covers them.
- Adding past sign-ins without asking. The server never received them, and the policy promises to ask.
- The three known server test failures, and purging `deletion_pending` full accounts, which nobody can create yet.
- `docs/legal/privacy-policy.md` and `.hi.md`. They are old drafts and are not published.

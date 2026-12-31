# ADR-0002: Adult sign-in records on Render (Singapore)

- **Status:** Proposed. Awaiting sign-off; see the table at the end. The app must not be switched on before it is signed.
- **Date:** 2026-12-31
- **Changes:** a limited exception to [ADR-0001](0001-two-plane-architecture.md), decision 1 (learner plane in `ap-south-1`
  only) and decision 7 (nothing in the learner plane runs before BE-OP.1 is approved)
- **Related:** `isharaar-mobile/docs/plans/2026-12-31-account-sign-in-sync.md`, BE-OP.1, BE-SEC.2

## Context

Parents and teachers sign in with Google, but no release has sent a sign-in to a server, so the owner cannot see who uses the
app or help someone who writes in. The account API is already deployed on Render's free plan for testing. Render offers no
region in India; the nearest is Singapore. Its database is a free Supabase project in Mumbai.

ADR-0001 keeps everything in the learner plane inside India, because that plane holds children's data and because the CERT-In
Directions of 28 April 2022 ask for 180 days of logs kept in India.

## Decision

The API may run on Render in Singapore **for adult sign-in records only**. The database stays in Mumbai.

| Allowed | Not allowed while the API is outside India |
|---|---|
| Google id, email, role (parent or teacher), the version of the notice agreed to, a random install id, app and Android version, language | Anything about a learner; an adult's name, phone, city or state; an account PIN; teacher profiles and requests; Drive play counts |

The limits are held in place by:

1. **The app.** `FULL_ACCOUNT_ENABLED` and `FALLBACK_PLAY_COUNTS_ENABLED` in
   `isharaar-mobile/src/features/online/account/config.ts` stay `false`. `__tests__/features/accountServerOff.test.ts` fails
   if setting the server address turns either of them on.
2. **Consent.** Nothing is sent until an adult chooses *Agree and save*. Learners are never asked.
3. **Deletion.** The person can erase the record in the app at any time, and the operator can do it after an email.
4. **No address in the database.** The sign-in routes do not store the client's internet address.

The server still contains the routes for the full account. The limits above are on what the app sends, not on what the server
would accept.

## Consequences

- Adults' emails and Google ids pass through Singapore, and the request log with internet addresses is kept there. The privacy
  policy says so.
- **The CERT-In log rule is not met.** Render's Hobby plan keeps logs for 7 days, in its own systems, not for 180 days in
  India. Whether the rule applies to this service is an open legal question.
- Render's free service sleeps after 15 idle minutes, and waking it took 19 seconds on 2026-12-31. The app waits up to 60
  seconds in the background and tries again later, so no screen waits for it.
- Supabase pauses a free project after a week without use. Sign-ins then wait on the phones until the owner restores it.
- The free plans have no backups to rely on. A lost record is not recreated: a phone that has saved its sign-in does not send
  it again. If backups are added, the privacy policy must say how long a deleted record stays in them.
- The offline core still depends on no server (ADR-0001, decision 5).

## Alternatives rejected

1. **Move the API to Mumbai now** (for example AWS or Google Cloud `ap-south-1` / `asia-south1`). It satisfies ADR-0001 with no
   exception, but it adds cost and work that the owner chose not to take on for this step. It is **required** before the full
   account is switched on.
2. **Keep everything on the phone.** No exception needed, but the owner cannot see or help any account.
3. **Call Supabase from the app without an API.** The public Data API is switched off for these tables on purpose, and
   opening it would replace server checks with table rules on personal data.

## When this exception ends

It ends when the API runs in India, or when the owner wants to save anything in the "not allowed" column, whichever is first.

## Sign-off

| Role | Name | Decision | Date | Signature |
|---|---|---|---|---|
| Tech Lead | | Unsigned | | |
| Privacy Lead | | Unsigned | | |

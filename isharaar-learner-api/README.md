# isharaar-learner-api

Learner-plane API for IsharaX.ai: accounts, roles, parent / student / teacher details and the consent ledger.
It is a separate package on purpose. Under [ADR-0001](../isharaar-infra/docs/adr/0001-two-plane-architecture.md)
it must never share code, a database or credentials with `isharaar-content-pipeline`, and it is deployed to
India (`ap-south-1`) only. **Nothing here is deployed**, and the `learner-*` infra roots must not be applied
until BE-OP.1 is approved.

Node 22.18+, TypeScript (run natively), Fastify, Postgres, `jose`, `zod`.

```
npm install                         # .npmrc sets legacy-peer-deps (npm's resolver trips on vitest's peers); vite is pinned
npm test                            # needs a local Postgres; set TEST_DATABASE_URL if the default is wrong
DATABASE_URL=… npm run migrate
DATABASE_URL=… JWT_SECRET=<32+ chars> GOOGLE_CLIENT_IDS=<web client id>[,…] npm start
```

`TEST_DATABASE_URL` defaults to `postgres://<you>@localhost:5432/postgres`. The role must be allowed to create databases.

## Deploying

`docs/deploy-supabase-render.md` has the steps for a free test setup (Supabase Postgres + a Render web service, `render.yaml`).
Environment variables are listed in `.env.example`. The server connects to hosted Postgres over TLS (`DATABASE_SSL`), keeps a
small pool, throttles requests per client address (`TRUST_PROXY_HOPS` says how many proxies to believe), and its migrations
switch off Supabase's public "Data API" for these tables (a test fails if a future migration adds a table without row-level
security).

## Used by the mobile app

`isharaar-mobile` talks to this API from `src/features/online/account/` (see its `docs/onboarding.md`, section 6). To try
the two together without Google, run `PORT=18090 npm run e2e-server` (a scratch database and a fake Google verifier: the
"ID token" is `sub|email|verified`), then `ACCOUNT_E2E_URL=http://127.0.0.1:18090 npx jest accountE2E` in the mobile project.
Never run the e2e server anywhere real.

## How a person gets in

1. **Google sign-in** (`POST /v1/auth/google`): the server verifies the ID token (signature, issuer, audience, expiry)
   and returns a 15-minute access token and a rotating 30-day refresh token. The account is keyed on Google's `sub`.
2. **Pick a role** (`POST /v1/me/roles`): `parent` or `teacher`. `admin` can never be self-granted; an operator inserts it
   into `user_roles`. A **student is a profile, not an account or a role**.
3. **Set a 6-digit PIN** (`PUT /v1/auth/pin`). This is the "password" for Parent and Teacher; there is no separate password.
4. **Unlock a role** (`POST /v1/auth/role-unlock`) with the PIN or a fresh Google sign-in. The result is a 15-minute
   role token, sent as `X-Role-Token`. Five wrong PINs lock it for 5 minutes.
5. **Student mode** needs no PIN, and so no role token. It can reach nothing under `/v1/students`, `/v1/parents`,
   `/v1/teachers` or `/v1/consents`.

Every protected call re-reads the role from the database, so removing a role takes effect at once. The permission table
is in `src/rbac.ts` (the mobile copy in `isharaar-mobile/src/features/tutors/rbac.ts` mirrors the tutor rows).

## Endpoints

| | Needs | |
|---|---|---|
| `POST /v1/auth/google`, `/refresh`, `/logout` | – | Refresh reuse revokes the whole token family |
| `PUT /v1/auth/pin` | access | First PIN: access only. Change: current PIN or fresh Google |
| `POST /v1/auth/role-unlock` | access | → `roleToken` |
| `GET /v1/me` | access | Account, roles, profiles |
| `POST /v1/me/roles` | access (+ any unlocked role if one is held) | `parent` / `teacher` |
| `GET /v1/me/export`, `DELETE /v1/me`, `POST /v1/me/deletion/cancel` | role | Deletion is scheduled (30 days); the account stops working at once |
| `PUT/GET /v1/parents/me` | parent | |
| `POST/GET /v1/students`, `GET/PATCH/DELETE /v1/students/:id` | parent | Own students only; others look like 404. Only the primary guardian can delete. Max 10 per parent |
| `POST/GET /v1/consents` | parent, teacher | Append-only ledger; child consents need a `studentId` |
| `PUT/GET /v1/teachers/me`, `POST /v1/teachers/me/submit` | teacher | Contact details refused in public text; verified edits go back to review |
| `GET /v1/tutors`, `GET /v1/tutors/:id` | parent, admin | Tutor directory: parents see only `verified` profiles; admin may add `?status=`. See `docs/tutor-directory.md` |
| `PUT/GET/DELETE /v1/tutors/me`, `POST /v1/tutors/me/submit`, `GET /v1/tutors/me/requests`, `POST /v1/tutors/me/requests/:id/respond` | teacher | Own tutor profile (adults only) and requests |
| `POST /v1/tutors/:id/requests`, `GET /v1/tutor-requests`, `POST /v1/tutor-requests/:id/withdraw` | parent | Ask a teacher to get in touch; contact is released only after acceptance |
| `POST /v1/admin/tutors/:id/review` | admin | `verify`, `suspend` or `send_back` |
| `GET /v1/admin/stats` | admin | Aggregate counts only (by state, class, medium, source, platform, …); groups under 5 are hidden and counted as `suppressed` |
| `GET /v1/admin/contacts` | admin | Adults whose latest `marketing_contact` consent is yes. Never children. Each export is audit-logged. Filters: `role`, `state`, `limit`, `after` |
| `GET /healthz` | – | |

## What is collected, and the limits on it

The aim is to understand the user base and trends and to reach people later, so profiles are rich and almost all
extra fields are optional. The limits are deliberate (DPDP Act s.9: no tracking, behavioural monitoring or targeted
advertising aimed at children; consent per purpose; withdrawal as easy as giving):

- **Parents and teachers (adults):** contact details, WhatsApp opt-in, preferred contact channel and time, location,
  age range, occupation, how they heard about IsharaX.ai, their goal. Being contacted later needs the separate
  `marketing_contact` consent, and it can be withdrawn at any time.
- **Students:** profile facts only (class, medium, school type, ISL level, interests, goal, birth year). No behavioural
  tracking, and students never appear in contact lists or in any marketing consent.
- **Health-related student details** (`hearingProfile`, `hearingAid`, `communicationModes`): stored only while a
  per-student `sensitive_data` consent is in force. They are refused with `409 consent_required` otherwise, and
  **erased the moment the consent is withdrawn**.
- **Devices:** platform, app and OS version and locale at login (technical, for support and trends).
- **Statistics** are aggregates with a minimum group size of 5. Only the contact list names individuals, and only
  consenting adults.

To make someone an admin (no API does this): they sign in once, then
`DATABASE_URL=… npm run grant-admin -- their@email`. They still need a PIN to unlock the role.

Errors are `{ "error": { "code", "message", … } }`.

## Not built yet

Second-guardian invites (the table supports two guardians), an admin review API for `teacher_profiles` (`tutor_profiles` already have `/v1/admin/tutors/:id/review`; see [docs/tutor-directory.md](docs/tutor-directory.md)), a purge job for deleted accounts (30 days) and soft-deleted students, an OpenAPI spec, and the mobile app's use of the tutor directory. Schools, seats and password logins are a later phase and are additive to this schema.

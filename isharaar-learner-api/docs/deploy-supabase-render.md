# Deploying for testing: Supabase (database) + Render (API), both on free plans

For **development and test data**. Free plans sleep or pause, and neither is promised to be in India. Do not put real
learners' data here without deciding hosting, region and compliance first.

**One exception is proposed:** adult sign-in records, under [ADR-0002](../../isharaar-infra/docs/adr/0002-sign-in-records-on-render.md).
It must be signed before a released app is pointed here.

The API is a Node server, so it needs a host; Supabase only provides the Postgres database.

## 1. Supabase (database)

1. supabase.com > **New project**. Region: **South Asia (Mumbai)**. Save the database password.
2. **Project settings > Database > Connection string**. Choose **Session pooler** (port 5432). Copy it and put your password in.
   - Not "Direct": on the free plan it is IPv6 only, and Render connects over IPv4.
   - Not the "Transaction pooler" (port 6543): the migrations hold a session-level lock.
3. Nothing to create by hand: the API creates its tables on start. Its first migrations switch off Supabase's public "Data API"
   for these tables (row-level security on, no access for the `anon` and `authenticated` roles), so the public key in
   `Project settings > API` cannot read or change anything here. Leave the Data API settings alone.
4. Optional, stricter TLS: download the CA certificate (**Database > SSL configuration**), set `DATABASE_SSL=verify` and
   `DATABASE_CA_CERT` to its contents (a literal `\n` for each newline works).

Free plan facts to expect (check supabase.com/pricing): about 500 MB of database, and a project that sits unused for a week is
paused until you restore it.

## 2. Render (API)

1. Push this repository to GitHub. render.com > **New > Blueprint**, pick the repo. Render reads `render.yaml` in
   `isharaar-learner-api/` (set the service's **Root Directory** to `isharaar-learner-api` if asked).
2. Fill in the two values it asks for:
   - `DATABASE_URL`: the Supabase session-pooler string from step 1.
   - `GOOGLE_CLIENT_IDS`: your Google **web** client id (see the mobile app's `docs/google-sign-in-setup.md`).
   `JWT_SECRET` is generated for you (keep it: changing it signs everyone out).
3. Deploy. The log should show `applied: 0001_…` and so on, then the server listening. Open `https://<name>.onrender.com/healthz`:
   `{"ok":true}`. The first request after a sleep takes a while.

## 3. Point the app at it

For a released app, follow W-12 in `isharaar-mobile/docs/plans/2026-12-31-account-sign-in-sync.md`: the privacy policy, the
Play Data safety form and ADR-0002 come first. The address turns on sign-in records only; the full account has its own switch
in the same file and must stay off while this server is outside India.

In `isharaar-mobile/src/features/online/account/config.ts` set
`ACCOUNT_API_BASE_URL = 'https://<name>.onrender.com'` (release builds only allow HTTPS, which Render provides), and rebuild.
The app's `GOOGLE_WEB_CLIENT_ID` must be the same id as the server's `GOOGLE_CLIENT_IDS`.

## 4. Operating it

- **Make yourself an admin** (no API does this): sign in once from the app, then, from your computer:
  `DATABASE_URL='<the same string>' npm run grant-admin -- you@example.com`
- **Delete someone who asks by email**: check that the email came from the same address, then run
  `DATABASE_URL='<the same string>' npm run delete-account -- them@example.com`. It cannot be undone.
- **A paused database** (a free project unused for a week) makes `/healthz` fail. Restore it in Supabase. Phones keep waiting
  sign-ins and send them at a later start of the app.
- **Throttling** is on: 300 requests a minute per client address, 30 for sign-in, sign-in records, refresh, PIN and role-unlock.
  Schools sharing one address could hit it; raise `DEFAULT_RATE_LIMITS` in `src/app.ts` if so.
- **Backups**: the free plan has none you can rely on. Export what matters.
- **Moving later**: nothing here is tied to Supabase or Render. Any Postgres 15+ and any Node 22.18+ host will do; set the same
  environment variables (`.env.example`).

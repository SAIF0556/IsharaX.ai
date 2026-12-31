# Publishing the IsharaX.ai pages (keep this file OUT of the GitHub repo)

**Live host (decided 11 Nov 2026): `https://saif-in-the-showcase.lovable.app/`** (Lovable). Privacy: `/isharaAR/privacy`, delete data: `/isharaAR/delete-account`, support: `/isharaAR/support`. The GitHub Pages steps below are the unused fallback (that site never built).

Site folder: `isharaar-mobile/pages-site/`. Published URLs will be under `https://saif0556.github.io/isharaAR/`.
URL paths on GitHub Pages are **case-sensitive**: it is `isharaAR` (capital A, R), not `isharaar`.

## (a) First app on the site: create the repo and turn on Pages

1. On github.com, signed in as `SAIF0556`: **New repository**. Name it exactly `saif0556.github.io`, set it to **Public**,
   leave "Add a README" off. (GitHub treats the name case-insensitively.)
2. Push the folder's contents (the repo root must contain `index.html`, `.nojekyll`, `assets/`, `isharaAR/`):
   ```sh
   cd isharaar-mobile/pages-site
   git init -b main
   git add -A
   git commit -m "Add IsharaX.ai pages"
   git remote add origin https://github.com/SAIF0556/saif0556.github.io.git
   git push -u origin main
   ```
3. Repo **Settings → Pages**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
   Wait a minute or two, then open the URLs below in a private window and on mobile data.
4. For later apps: copy only the new `<slug>/` folder in, add a card to the root `index.html`, commit, push.

## (b) URLs to paste

| Where | Field | URL |
|---|---|---|
| Play Console → App content → Privacy policy | Privacy policy | `https://saif-in-the-showcase.lovable.app/isharaAR/privacy` |
| Play Console → App content → Data safety → Delete data | Account/data deletion URL | `https://saif-in-the-showcase.lovable.app/isharaAR/delete-account` |
| Play Console → Store settings / listing | Website | `https://saif-in-the-showcase.lovable.app/` |
| Play Console → Store settings / listing | Contact email | `smsaif767@gmail.com` |
| App Store Connect | not applicable (Android only today). If iOS comes: Privacy `.../privacy/`, Support `https://saif-in-the-showcase.lovable.app/isharaAR/support` | |

**Google OAuth consent screen:** use the home page and privacy URLs above. `github.io` is a shared domain you cannot verify
in Search Console, so I expect Google not to accept it as an *Authorised domain*; check what the console says. Fallback: a
subdomain of a domain you own (for example under `carrum.co.in`, pointed at GitHub Pages).

## (c) Draft answers for the Play "Data safety" form (check each against the live form)

Consistent with the policy dated 31 December 2026. Confirm the wording in Play Console; Google's categories change.
These answers are for the first release that has the account server address set (W-12 in
`docs/plans/2026-12-31-account-sign-in-sync.md`). **Submit them before that release.** Builds up to versionCode 7 send no
sign-in to us.

- **Does the app collect or share user data?** Yes (optional crash reports and optional online sign-in records; see below).
- **Can people create an account in the app?** Yes, with Google (OAuth), from that release on. Give the deletion URL below.
- **Data collected:**
  - *App info and performance → Crash logs, Diagnostics:* collected **only if a parent turns on** crash reports; processed by
    Sentry as a service provider; not shared for ads; optional; purpose **App functionality / Analytics (diagnostics)**.
  - *Personal info → Email address, User IDs:* **Yes, optional.** A parent's or teacher's Google email and account id are
    saved on our server only after *Agree and save*. Purpose **Account management**. Not processed "ephemerally".
  - *Personal info → Other info:* **Yes, optional**, for the role (parent or teacher). Purpose **Account management**.
    Check whether the live form expects it here.
  - *Device or other IDs:* **Yes, optional.** A random id made for this installation is saved with the sign-in. It is not an
    advertising id or a hardware id. Purpose **Account management**.
  - The app version, Android version and language are saved with the sign-in too. Check whether the live form wants them
    under *App info and performance → Diagnostics*.
  - *Approximate location:* **No.** The server's request log has the internet address for about 7 days, and we do not work
    out a location from it. Check Google's current wording on internet addresses.
  - *Photos and videos / Audio / Location / Contacts / Messages (by app):* **No**. The camera is processed on the phone only.
- **Data shared with third parties:** none for ads or marketing. Sentry (crash reports), Render and Supabase (the server and
  database for sign-in records) are service providers, which is not "sharing" under Google's definition, but double-check.
- **Is all data encrypted in transit?** Yes (HTTPS).
- **Can users request data deletion?** Yes: in-app *Delete my online record* (the account), *Delete this learner* and
  *Sign out*, uninstall, by email, and the web page
  `https://saif-in-the-showcase.lovable.app/isharaAR/delete-account`.
- **Families / target audience:** includes children under 13 (you said from about age 5). Select the Families policy
  declarations honestly. Google Sign-In and Sentry in an app for children get extra scrutiny: check the Families policy and
  whether Sentry is acceptable as an SDK there, or leave the Sentry key empty for the first release.

## (d) In-app items I found missing (I have NOT changed any app code; tell me which to do)

1. **No in-app link to the privacy policy.** Play requires one. Suggested: a "Privacy Policy" row in the Parent Area and on
   the sign-in screen that opens the URL above with `Linking.openURL`.
2. **Consent text says nothing leaves the phone** (`src/i18n/en.json` / `hi.json` consent strings). With Google sign-in on
   and optional crash reports, that needs a line saying sign-in uses Google and crash reports are optional.
3. **`src/features/feedback/supportConfig.json` has `"email": ""`.** Set it to `smsaif767@gmail.com`, or the feedback forms
   cannot send.
4. **`src/lib/crash/config.json` has `"dsn": ""`.** You said you are enabling Sentry now: put the DSN there. Before
   shipping, the DSN points to Sentry's US region (`ingest.us.sentry.io`), which the policy now says. Confirm that IP storage and server-side scrubbing are switched off
   (see `docs/crash-and-feedback.md`, "To switch it on"). If you move to the EU region, update the policy page.
5. **Hindi policy.** `docs/legal/privacy-policy.hi.md` is the old draft and now disagrees with the English page. Not
   published. If you want a Hindi page, I need to redo it from the new English text.
6. **Policy promises to keep true:** "reply within 30 days", "Sentry keeps about 90 days", "the server's request log
   is kept for about 7 days" (Render's Hobby plan; a paid plan keeps it for longer), "features not switched on yet", "we will
   not send you marketing messages because of it", and "learners under 18 cannot use the teacher directory". Change the page first if any of these stop being true.
7. **Requests to delete by email.** Check that the request came from the same Google address, then run
   `npm run delete-account -- <their email>` in `isharaar-learner-api` with the production `DATABASE_URL`. It asks you to type
   the address again, and it cannot be undone.
8. **Release blockers from `pre-launch-approvals.md`** (ISLRTC and NCERT permissions, Deaf educator review) are separate
   from this site but still apply.

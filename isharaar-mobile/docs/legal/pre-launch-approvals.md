# Approvals needed before the Play Store launch

For a **free, personal, non-commercial** app (no ads, no payments, no accounts), whose videos stay on
Google Drive. This lists only what is **necessary**; anything optional is left out. It is not legal advice, and
Google's rules change, so check each item in Play Console and on the cited pages before you rely on it.

Version 1 is assumed to be the offline core: **the tutor directory and Google sign-in are switched off**, and
the privacy policy (`privacy-policy.md`) describes exactly that. Turning either on needs a new policy and new
approvals first.

## Must have (launch is blocked without these)

| # | Approval | From whom | Why it is necessary | What to do |
|---|---|---|---|---|
| 1 | **Developer identity verification** | Google Play | No app can be published from an unverified account | Create the personal account, pay the one-time fee (about $25), verify with a government ID, phone and address. Allow several days |
| 2 | **Closed test completed** | Google Play (a rule for new personal accounts) | A new personal account cannot go to production until a closed test has run: as I recall about **12 testers for 14 days in a row**. Confirm the current numbers in Play Console | Recruit 12 or more adult testers (teachers, parents, volunteers) with Google accounts; they opt in through the test link and keep the app installed |
| 3 | **Play app review** | Google Play (automatic and human) | Every release is reviewed. A children's app is reviewed more closely | Complete honestly: Target audience (includes children under 13, so the **Families policy** applies), Content rating questionnaire, Data safety form, Ads declaration ("no ads"), App access ("no login needed"), and a public **privacy policy URL** |
| 4 | **Permission to show the sign videos** | **ISLRTC** (the owner of the ISL videos) | The videos are their copyrighted work. Streaming them from your Drive is not the same as having permission, and Google can remove an app or disable a Drive link after a copyright complaint | Write to ISLRTC asking for permission to show the videos inside a free, non-commercial student-welfare app, and keep the reply. If the Drive folder is owned by someone else, get **their consent** to public streaming too |
| 5 | **Permission for the NCERT PDFs, or drop them from version 1** | **NCERT** | The books are copyrighted. NCERT's terms allow free reading and educational use, but putting copies inside an app, or serving them from your Drive, is **redistribution** and needs their written permission | Either ask NCERT in writing, **or** remove the bundled Maths book and the book download from version 1 and link to NCERT's own site instead. The second route needs no approval and also saves 39 MB |
| 6 | **Sign-off of the Hindi text and sign content by a Deaf educator** | A Hindi-literate Deaf educator (or a small review panel) | Your own project rule (PRD), not Google's. Wrong signs or wrong Hindi teach children the wrong thing, and the word pairs and lesson captions are machine-written | Have them review the Hindi screens, the picture-lesson captions, and the Hindi to English word pairs, and record their approval in writing |

## Obligations (no approval to ask for, but you must do them)

- **Credits:** add a credits screen for Wiktionary (CC BY-SA 4.0 requires attribution), NCERT and ISLRTC, and
  the open-source libraries. This is a licence condition, not a permission.
- **Accurate Data safety form:** it must match the policy: nothing is collected or shared by you. Streaming
  from Google Drive means Google sees the phone's IP address; declare it the way Play Console asks.
- **Testers under 18:** use adult testers for the closed test, so no child's consent is needed.
- **Sentry in a children's app:** check Google's current Families and SDK rules and Sentry's statement on children's
  data before shipping a Sentry key. The safest version 1 leaves the key empty (`src/lib/crash/config.json`), and
  the app then cannot send crash reports; Google Play's own Android vitals still show crashes and ANRs from
  users who share diagnostics. Add the key only after you have checked.
- **Support email:** set `src/features/feedback/supportConfig.json`, or the feedback forms cannot send. Use an address
  you are happy to publish; replies and the senders' addresses arrive there, so keep that inbox private.

## Not needed (as far as I know)

- A lawyer's review, a company, GST or a trademark: not required for a free personal app.
- A **D-U-N-S number**: only for organisation accounts.
- **Registration with the Data Protection Board** or any government: the DPDP Act has no app registration.
  Its main duties for companies that collect personal data start on **13 May 2027** (per your tech doc), and
  this app collects none on any server. Re-check if you add accounts, teachers or chat.
- **CERT-In** reporting, an Apple developer account, or Play Billing: nothing here applies to an offline app with no
  payments and no iOS version.

## Quick answers for the Play forms (from the policy)

| Form | Answer |
|---|---|
| Data collected or shared with others | **Nothing by default.** Videos and books are requested from Google Drive, so Google receives the IP address and requested file. **Only if a Sentry key is set and a parent opts in:** crash logs, app start-up timing (diagnostics/performance) and device model/OS version, shared with Sentry as a service provider, optional, not linked to a person, not used for ads. If you ship without a Sentry key, declare nothing for crash logs |
| Encryption in transit | Yes (HTTPS to Google Drive) |
| Can users ask for data to be deleted | Yes: *Delete this learner* in the parent area, or uninstall; the data exists only on the phone |
| Ads | None |
| Target audience | Includes under 13 (Class 6 learners are about 11–12) and teenagers and adults |
| Category | Education |
| App access | All features work without a login |
| Permissions to explain | Camera (read printed words, Mirror mode; nothing saved or sent), Notifications (reminders set on the phone), Internet (Google Drive videos and books) |

## Order to do it

1. Start **#1** (verification) today: it has the longest wait.
2. Write to ISLRTC (**#4**) and NCERT (**#5**) now: replies can take weeks. Decide whether version 1 ships the NCERT books.
3. Get the Deaf educator review (**#6**) while you build the signed bundle.
4. Host the privacy policy, fill the Play forms (**#3**), recruit testers and run the closed test (**#2**).
5. Publish with a staged rollout.

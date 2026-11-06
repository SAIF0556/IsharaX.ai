# Sign language teachers and roles (foundation)

**Status:** built and tested on this phone only, **not run on a device**. There is **no server yet**: the
directory shows three clearly marked **sample teachers**, and a teacher's own profile can never become
visible to parents until a reviewer verifies it (which needs the online service). Chat is not built.
Repo: `isharaar-mobile`.

## Why

Sign language teachers are hard to find. Teachers can show what they teach, when they are free and their
monthly fee; parents can find them and ask to get in touch.

## What works today

| Who | Where | What they can do |
|---|---|---|
| **Parent** (Parent Area; there is no PIN any more, see `docs/onboarding.md`) | *Sign language teachers → Find a teacher* | Browse reviewed teachers; filter by class, online / in person, fee and "taking students"; open a profile (subjects, classes, fee, years, weekly times); **ask to get in touch** (learner's class and a short message); see and withdraw their requests; see the teacher's contact **only after the teacher accepts**. |
| **Teacher** (an adult 18+ profile, Parent Area) | *My teacher profile*, *Requests* | Create and edit their profile (name, about, subjects, classes, how they teach, city, fee, years, weekly times, taking students, how parents reach them); send it for review; accept or decline requests. |
| **Student** (learner) | none | A learner under 18 has no access to teachers. |
| **Admin** | none in the app | Verify, suspend or send back a profile. The code and tests exist (`setStatus`), but **nothing in the app can become an admin**: the role will come only from a signed server login. |

## Roles and permissions (RBAC)

Defined once in `src/features/tutors/rbac.ts`. Every tutor repository call takes an `Actor`
(`role`, `profileId`, `ageBand`) and checks it first, so a server can enforce the same table.

| Capability | student | parent | teacher | admin |
|---|---|---|---|---|
| browse the directory (verified profiles) | – | yes | – | yes (every status) |
| request contact | – | yes | – | – |
| see own requests | – | yes | – | – |
| manage own profile | – | – | yes (18+ only) | – |
| answer requests | – | – | yes (18+ only) | – |
| review / verify / suspend profiles | – | – | – | yes |

Until accounts exist, a role is the capacity someone is acting in on the phone, not a stored account: the
Parent Area acts as *parent*; the teacher screens act as *teacher* and refuse a profile under 18. Roles
are not stored on the profile yet.

## Safety rules built in (and tested)

- **Review first.** A new profile is a draft, then *pending*. Parents see only *verified* profiles. Changing a
  verified profile's name, fee, subjects, classes, how it is taught, city, years or times sends it back to
  *pending*; the "taking students" switch does not. A suspended profile cannot be edited.
- **No contact details in public text.** Phone numbers, e-mail and links are refused in a teacher's name and
  about text and in a parent's message, so contact cannot bypass the review.
- **Contact is released by consent.** A teacher's phone or WhatsApp number (their choice, or none) is
  shown only to the parent whose request they accepted, and not after a decline, a withdrawal or a
  suspension.
- **Minimal data to the teacher.** A teacher sees only the learner's **class** and the message: no name,
  photo, age or profile. Parents see no internal ids or contact details in the directory.
- **Limits.** At most 5 open requests per learner, no duplicate request to the same teacher, fees 0 to
  ₹50,000 a month, bio 500 characters, message 300.
- **Deleting a learner** removes their requests, and a teacher's profile with the requests sent to it.

## Data

Two tables in the encrypted `learner.db` (migration 009): `tutor_profiles` and `tutor_requests`. The
sample teachers (`is_demo = 1`) are added the first time the directory opens. Nothing leaves the phone:
there is no network code.

## What is missing (the next phases)

1. **Server and accounts.** The app is offline by design and has no accounts, so teachers on different
   phones cannot see each other yet. The next step is a hosted service (the architecture plans Supabase)
   behind the same repository interface: `listDirectory`, `getPublic`, `saveMyProfile`, `submitForReview`,
   `createRequest`, `respond`, `contactFor`, `setStatus` become API calls; the `Actor` becomes a signed login.
2. **Teacher verification.** Decide what a reviewer checks (identity, Deaf community reference, ISL
   qualification, police verification for adults who teach children). A real admin tool is needed.
3. **Chat.** Not built. Before it is, decide: who may message whom (parent and teacher only, never the child);
   moderation and reporting; blocking; message retention; no media at first; and whether chat opens only
   after a request is accepted.
4. **Safeguarding and law.** Children's data and chats fall under India's Digital Personal Data Protection
   Act (verifiable parental consent, no tracking or targeted ads for children). Get a legal review and a
   privacy notice before any real teacher or family data is collected. Add a report-a-teacher flow.
5. **Payments and fees.** Fees are information only; nothing is paid in the app. Online payments need a
   payment provider, refunds and terms.
6. **Admin role.** Grant it only from the server; add the review queue (pending profiles, approve, suspend).
7. **Also:** photos for profiles (with review), reviews and ratings, languages spoken, distance search, and
   push notifications for new requests.

## Code map

| Part | File |
|---|---|
| Roles and permissions | `src/features/tutors/rbac.ts` |
| Validation (profile, request, no contact details) | `src/features/tutors/tutorRules.ts` |
| Types | `src/features/tutors/tutorTypes.ts` |
| Repository (authorised, SQL) | `src/data/repositories/tutorsRepo.ts` |
| Migration | `src/data/db/migrations/learner/009_tutors.ts` |
| Screens | `TutorDirectoryScreen`, `TutorDetailScreen`, `TutorProfileScreen`, `TutorRequestsScreen` in `src/features/tutors/` |
| Entry points | Parent Area (`ParentAreaScreen`) |
| Tests | `__tests__/features/tutorsRbac.test.ts`, `__tests__/data/tutorsRepo.test.ts`, `__tests__/features/tutorScreens.test.tsx` |

## Review needed

The Hindi text is a draft for a Hindi-literate Deaf educator. The wording of the demo banner and the review
note should be checked with a lawyer and a Deaf educator before real use.

# Tutor directory API

Server side of the mobile tutor feature (`isharaar-mobile/docs/tutors-and-roles.md`). Code: `src/routes/tutors.ts`,
migration `db/migrations/0005_tutor_directory.sql`, tests `test/tutors.test.ts`. Roles come from `src/rbac.ts`
(`tutors.*` capabilities); every call needs `Authorization` and `X-Role-Token`, like the other role routes.
Errors use the usual `{ error: { code, message } }` shape.

## RBAC

| Capability | parent | teacher | admin |
|---|---|---|---|
| `tutors.browse` (verified profiles; admin: every status) | yes | – | yes |
| `tutors.requestContact`, `tutors.viewOwnRequests` | yes | – | – |
| `tutors.manageOwnProfile`, `tutors.respondToRequests` | – | yes (adult confirmed) | – |
| `tutors.review` | – | – | yes |

Student mode has no role token and so reaches nothing here.

## Endpoints

| Call | Who | Notes |
|---|---|---|
| `GET /v1/tutors?classNumber&mode&maxFeeInr&acceptingOnly&status` | parent, admin | `{ tutors: [...] }`. `status` is admin only (403 for parents). Parents get verified only. |
| `GET /v1/tutors/:id` | parent, admin | 404 for a non-verified profile (parents). |
| `GET /v1/tutors/me`, `PUT /v1/tutors/me`, `DELETE /v1/tutors/me` | teacher | `PUT` replaces the whole profile; body fields as in the mobile `TutorDraft` plus `confirmAdult: true` (required: accounts have no age, so the teacher confirms 18+ on each save). Delete removes the profile and its requests. |
| `POST /v1/tutors/me/submit` | teacher | draft -> pending (409 `not_a_draft` otherwise). |
| `GET /v1/tutors/me/requests` | teacher | Pending first, withdrawn hidden. Each item: `id, childClass, message, status, createdAt, respondedAt` only. |
| `POST /v1/tutors/me/requests/:id/respond` `{ answer: accepted\|declined }` | teacher | 409 `not_pending` if already answered; 403 `profile_suspended`. |
| `POST /v1/tutors/:id/requests` `{ studentId, message?, childClass? }` | parent | 201. Learner must be the caller's own (else 404). `childClass` defaults to the learner's class (422 `class_required` if neither). Teacher must be verified (404) and accepting (409 `not_accepting`). 409 `duplicate_request`, 409 `too_many_requests`. |
| `GET /v1/tutor-requests` | parent | Requests for the parent's learners, with `contact` (`{method, value}`) only when accepted. |
| `POST /v1/tutor-requests/:id/withdraw` | parent | pending or accepted -> withdrawn. |
| `POST /v1/admin/tutors/:id/review` `{ action }` | admin | `verify` (from pending or suspended), `suspend` (from draft, pending, verified), `send_back` (pending or verified -> draft). Else 409 `invalid_transition`. Audit-logged. |

## Rules enforced (all tested)

- Parents see only `verified` profiles; the listing has the profile's own public `id`, never the owner's user id, and never contact details.
- Fee 0 to 50000 (whole rupees), bio 500, message 300, 1-8 subjects and classes (1-12), max 5 open (pending or accepted) requests per learner, one open request per learner and teacher (also a partial unique index).
- Phone numbers, e-mail and links are refused in display name, bio, subjects, city and message (same regex as the app, plus `.org/.net/.co/.io`). Contact is a private field: an Indian mobile number, normalised to 10 digits.
- Editing name, bio, subjects, classes, mode, city, fee, years or availability on a verified profile sets it to `pending`; the accepting switch and contact do not. A suspended profile cannot be edited, submitted or answer requests.
- A teacher sees the learner's class and the message only. The parent sees the teacher's contact only while the request is `accepted` and the profile is `verified` (not after decline, withdrawal or suspension).
- Deleting a learner (`DELETE /v1/students/:id`) deletes their requests; deleting a teacher account or profile cascades to theirs.

## Decisions

- Own tables (`tutor_profiles`, `tutor_requests`) rather than reusing `teacher_profiles`, which has a different shape (free-text fee, no review of contact). The two coexist; the mobile app should use only the tutor routes for the directory.
- Teachers' age: the API has no age on accounts, so `confirmAdult: true` is required on every save (timestamp stored).
- `teacher_share` consent is NOT required to send a request (the mobile rules do not). A request shares only class and message; revisit with legal review.
- `send_back` returns a profile to `draft` so the teacher edits and re-submits.

## Switching the mobile app from local-only to this server (not done)

1. Implement the `tutorsRepo` interface (`listDirectory, getPublic, saveMyProfile, submitForReview, createRequest, listMyRequests, withdrawRequest, listRequestsForMe, respond, contactFor, setStatus`) over these endpoints, using the existing signed-in session and role token (`src/features/online/account/`).
2. `Actor` becomes the server login role; drop `profileId`/`ageBand` actors. Teacher screens must send `confirmAdult: true` after asking the person.
3. Requests reference the server student id (`POST /v1/students`) as `studentId`, so a learner must be synced online first; map the local profile id to it.
4. `contactFor` becomes the `contact` field of `GET /v1/tutor-requests`; the directory `id` is the server profile id; remove sample teachers (`is_demo`) when online.
5. Map errors: `duplicate_request`, `too_many_requests`, `not_accepting`, `not_pending`, `profile_suspended`, `validation_error` (issues list).
6. Keep an offline fallback (read-only cached directory) and the empty-state/Hindi strings; add an admin review UI or call `/v1/admin/tutors/:id/review` from an operator tool (admin is granted only in the database).

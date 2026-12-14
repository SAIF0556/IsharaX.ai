import { describe, expect, it } from 'vitest';
import { createHarness, type Session } from './support/harness.ts';

const h = await createHarness();

const profile = (over: object = {}) => ({
  confirmAdult: true,
  displayName: 'Ravi Kumar',
  bio: 'ISL teacher for school students.',
  city: 'Delhi',
  subjects: ['Indian Sign Language', 'Maths'],
  classes: [7, 6, 6],
  mode: 'both',
  monthlyFeeInr: 2000,
  experienceYears: 5,
  availability: [{ day: 2, slots: ['evening', 'morning'] }, { day: 0, slots: ['morning'] }],
  accepting: true,
  contactMethod: 'whatsapp',
  contactValue: '+91 98765 43210',
  ...over,
});

/** A teacher with a profile in the given status, set by the "reviewer" or directly in the database. */
async function teacher(sub: string, status: 'draft' | 'pending' | 'verified' | 'suspended' = 'verified', over: object = {}) {
  const t = await h.signInAs(sub, 'teacher');
  const saved = await h.call('PUT', '/v1/tutors/me', { session: t, body: profile(over) });
  expect(saved.status).toBe(200);
  await h.pool.query('update tutor_profiles set status = $2 where owner_user_id = $1', [t.userId, status]);
  return { session: t, id: saved.body.id as string };
}

async function parent(sub: string, studentClass: number | null = 6) {
  const p = await h.signInAs(sub, 'parent');
  const s = await h.call('POST', '/v1/students', {
    session: p,
    body: { nickname: 'Asha', ageBand: '10_12', medium: 'en', avatarId: 'a1', ...(studentClass ? { studyClass: studentClass } : {}) },
  });
  expect(s.status).toBe(201);
  return { session: p, studentId: s.body.id as string };
}

const ask = (p: { session: Session; studentId: string }, tutorId: string, body: object = {}) =>
  h.call('POST', `/v1/tutors/${tutorId}/requests`, { session: p.session, body: { studentId: p.studentId, message: 'Weekend classes?', ...body } });

describe('tutor profile (teacher)', () => {
  it('saves a normalised draft, readable only by its teacher, with private contact', async () => {
    const t = await h.signInAs('tu-1', 'teacher');
    expect((await h.call('GET', '/v1/tutors/me', { session: t })).status).toBe(404);
    const saved = await h.call('PUT', '/v1/tutors/me', { session: t, body: profile() });
    expect(saved.status).toBe(200);
    expect(saved.body).toMatchObject({
      status: 'draft',
      classes: [6, 7],
      subjects: ['Indian Sign Language', 'Maths'],
      contactValue: '9876543210',
      availability: [{ day: 0, slots: ['morning'] }, { day: 2, slots: ['morning', 'evening'] }],
    });
    expect(saved.body.ownerUserId).toBeUndefined();
    const p = await h.signInAs('tu-1-parent', 'parent');
    expect((await h.call('GET', '/v1/tutors/me', { session: p })).status).toBe(403);
  });

  it('is for adults only', async () => {
    const t = await h.signInAs('tu-2', 'teacher');
    expect((await h.call('PUT', '/v1/tutors/me', { session: t, body: profile({ confirmAdult: false }) })).status).toBe(400);
    const { confirmAdult: _omit, ...without } = profile();
    expect((await h.call('PUT', '/v1/tutors/me', { session: t, body: without })).status).toBe(400);
  });

  it('refuses phone numbers, e-mail and links in public text, and enforces the limits', async () => {
    const t = await h.signInAs('tu-3', 'teacher');
    for (const over of [
      { bio: 'Call me on 98765 43210' },
      { bio: 'mail ravi@example.com' },
      { bio: 'see https://ravi.me' },
      { bio: 'see www.ravi.net' },
      { subjects: ['call 98765 43210'] },
      { city: 'a@b.in' },
      { displayName: 'Ravi 99' },
      { displayName: 'ravi.com' },
      { bio: 'x'.repeat(501) },
      { monthlyFeeInr: 50001 },
      { monthlyFeeInr: -1 },
      { monthlyFeeInr: 10.5 },
      { subjects: [] },
      { classes: [13] },
      { contactMethod: 'phone', contactValue: '12345' },
      { availability: [{ day: 1, slots: ['morning'] }, { day: 1, slots: ['evening'] }] },
    ]) {
      expect((await h.call('PUT', '/v1/tutors/me', { session: t, body: profile(over) })).status, JSON.stringify(over)).toBe(400);
    }
    const edge = await h.call('PUT', '/v1/tutors/me', { session: t, body: profile({ monthlyFeeInr: 50000, bio: 'x'.repeat(500), contactMethod: 'none', contactValue: '' }) });
    expect(edge.status).toBe(200);
    expect((await h.call('PUT', '/v1/tutors/me', { session: t, body: profile({ monthlyFeeInr: 0 }) })).status).toBe(200);
  });

  it('can be submitted only from draft', async () => {
    const t = await h.signInAs('tu-4', 'teacher');
    expect((await h.call('POST', '/v1/tutors/me/submit', { session: t })).status).toBe(404);
    await h.call('PUT', '/v1/tutors/me', { session: t, body: profile() });
    expect((await h.call('POST', '/v1/tutors/me/submit', { session: t })).body.status).toBe('pending');
    expect((await h.call('POST', '/v1/tutors/me/submit', { session: t })).body.error.code).toBe('not_a_draft');
  });

  it('sends a verified profile back to pending for sensitive edits, but not for the switch or contact', async () => {
    const { session } = await teacher('tu-5');
    const keep = await h.call('PUT', '/v1/tutors/me', { session, body: profile({ accepting: false, contactMethod: 'phone', contactValue: '9123456789' }) });
    expect(keep.body.status).toBe('verified');
    const same = await h.call('PUT', '/v1/tutors/me', { session, body: profile({ classes: [6, 7], accepting: false }) });
    expect(same.body.status).toBe('verified');
    for (const [i, over] of [
      { displayName: 'Ravi K' },
      { bio: 'Changed bio' },
      { monthlyFeeInr: 2500 },
      { subjects: ['Maths'] },
      { classes: [6] },
      { mode: 'online' },
      { city: 'Pune' },
      { experienceYears: 6 },
      { availability: [] },
    ].entries()) {
      await h.pool.query("update tutor_profiles set status = 'verified' where owner_user_id = $1", [session.userId]);
      const res = await h.call('PUT', '/v1/tutors/me', { session, body: profile({ accepting: false, ...over }) });
      expect(res.body.status, `edit ${i}`).toBe('pending');
      await h.call('PUT', '/v1/tutors/me', { session, body: profile({ accepting: false }) }); // restore (pending stays pending)
    }
  });

  it('cannot be edited, submitted or answer requests while suspended', async () => {
    const { session, id } = await teacher('tu-6');
    const p = await parent('tu-6-p');
    const r = await ask(p, id);
    await h.pool.query("update tutor_profiles set status = 'suspended' where id = $1", [id]);
    const edit = await h.call('PUT', '/v1/tutors/me', { session, body: profile({ bio: 'Changed' }) });
    expect(edit.status).toBe(403);
    expect(edit.body.error.code).toBe('profile_suspended');
    expect((await h.call('POST', '/v1/tutors/me/submit', { session })).status).toBe(403);
    const answer = await h.call('POST', `/v1/tutors/me/requests/${r.body.id}/respond`, { session, body: { answer: 'accepted' } });
    expect(answer.status).toBe(403);
  });

  it('deleting the profile removes the requests sent to it', async () => {
    const { session, id } = await teacher('tu-7');
    const p = await parent('tu-7-p');
    await ask(p, id);
    expect((await h.call('DELETE', '/v1/tutors/me', { session })).status).toBe(204);
    expect((await h.pool.query('select count(*)::int as n from tutor_requests where tutor_id = $1', [id])).rows[0].n).toBe(0);
  });
});

describe('directory (parents and admin)', () => {
  it('shows parents only verified profiles, with no owner id or contact details', async () => {
    const v = await teacher('td-v', 'verified', { displayName: 'Verified Vera' });
    await teacher('td-d', 'draft', { displayName: 'Draft Dan' });
    await teacher('td-p', 'pending', { displayName: 'Pending Pia' });
    await teacher('td-s', 'suspended', { displayName: 'Suspended Sam' });
    const p = await parent('td-parent');
    const list = await h.call('GET', '/v1/tutors', { session: p.session });
    expect(list.status).toBe(200);
    const names = list.body.tutors.map((t: any) => t.displayName);
    expect(names).toContain('Verified Vera');
    for (const hidden of ['Draft Dan', 'Pending Pia', 'Suspended Sam']) expect(names).not.toContain(hidden);
    const text = JSON.stringify(list.body);
    for (const leak of ['9876543210', 'contactValue', 'contactMethod', 'ownerUserId', 'owner_user_id', v.session.userId]) expect(text).not.toContain(leak);
    const one = await h.call('GET', `/v1/tutors/${v.id}`, { session: p.session });
    expect(one.status).toBe(200);
    expect(JSON.stringify(one.body)).not.toContain('9876543210');
    const hidden = await h.pool.query("select id from tutor_profiles where status <> 'verified' limit 1");
    expect((await h.call('GET', `/v1/tutors/${hidden.rows[0].id}`, { session: p.session })).status).toBe(404);
    expect((await h.call('GET', '/v1/tutors?status=pending', { session: p.session })).status).toBe(403);
  });

  it('filters by class, mode, fee and accepting', async () => {
    await teacher('tf-1', 'verified', { displayName: 'Filter Cheap', classes: [3], mode: 'online', monthlyFeeInr: 100 });
    await teacher('tf-2', 'verified', { displayName: 'Filter Pricey', classes: [3, 9], mode: 'in_person', monthlyFeeInr: 9000, accepting: false });
    const p = await parent('tf-parent');
    const names = async (qs: string) =>
      (await h.call('GET', `/v1/tutors?${qs}`, { session: p.session })).body.tutors.map((t: any) => t.displayName).filter((n: string) => n.startsWith('Filter'));
    expect(await names('classNumber=9')).toEqual(['Filter Pricey']);
    expect(await names('classNumber=3&maxFeeInr=500')).toEqual(['Filter Cheap']);
    expect(await names('classNumber=3&mode=online')).toEqual(['Filter Cheap']);
    expect(await names('classNumber=3&acceptingOnly=true')).toEqual(['Filter Cheap']);
    expect(await names('classNumber=3')).toEqual(['Filter Cheap', 'Filter Pricey']);
  });

  it('lets only an admin see other statuses', async () => {
    await teacher('ta-p', 'pending', { displayName: 'Admin Sees Pending' });
    const admin = await h.signInAsAdmin('ta-admin');
    const all = await h.call('GET', '/v1/tutors?status=pending', { session: admin });
    expect(all.body.tutors.map((t: any) => t.displayName)).toContain('Admin Sees Pending');
    expect(all.body.tutors.every((t: any) => t.status === 'pending')).toBe(true);
    const t = await h.signInAs('ta-teacher', 'teacher');
    expect((await h.call('GET', '/v1/tutors', { session: t })).status).toBe(403);
  });

  it('keeps the roles apart: teachers cannot request, parents cannot manage profiles, students have no access', async () => {
    const t = await teacher('tr-t');
    const p = await parent('tr-p');
    expect((await h.call('POST', `/v1/tutors/${t.id}/requests`, { session: t.session, body: { studentId: p.studentId } })).status).toBe(403);
    expect((await h.call('PUT', '/v1/tutors/me', { session: p.session, body: profile() })).status).toBe(403);
    expect((await h.call('GET', '/v1/tutors/me/requests', { session: p.session })).status).toBe(403);
    expect((await h.call('GET', '/v1/tutor-requests', { session: t.session })).status).toBe(403);
    const admin = await h.signInAsAdmin('tr-admin');
    expect((await h.call('POST', `/v1/tutors/${t.id}/requests`, { session: admin, body: { studentId: p.studentId } })).status).toBe(403);
    expect((await h.call('PUT', '/v1/tutors/me', { session: admin, body: profile() })).status).toBe(403);
    // No role token (what student mode has) and no sign-in at all
    const noRole = { ...p.session, roleToken: undefined };
    expect((await h.call('GET', '/v1/tutors', { session: noRole })).status).toBe(403);
    expect((await h.call('GET', '/v1/tutors')).status).toBe(401);
  });
});

describe('admin review', () => {
  it('verifies, suspends and sends back, only along valid steps, only for admins', async () => {
    const { session, id } = await teacher('rv-t', 'pending');
    const admin = await h.signInAsAdmin('rv-admin');
    const review = (action: string, s: Session = admin) => h.call('POST', `/v1/admin/tutors/${id}/review`, { session: s, body: { action } });
    expect((await review('verify', session)).status).toBe(403);
    expect((await review('verify')).body.status).toBe('verified');
    expect((await review('verify')).status).toBe(409);
    expect((await review('send_back')).body.status).toBe('draft');
    expect((await review('verify')).status).toBe(409); // a draft was never submitted
    expect((await review('suspend')).body.status).toBe('suspended');
    expect((await review('suspend')).status).toBe(409);
    expect((await review('verify')).body.status).toBe('verified'); // reinstated
    expect((await review('nonsense')).status).toBe(400);
    expect((await h.call('POST', `/v1/admin/tutors/00000000-0000-4000-8000-000000000000/review`, { session: admin, body: { action: 'verify' } })).status).toBe(404);
    const audited = await h.pool.query("select count(*)::int as n from audit_log where action in ('tutor.verify', 'tutor.suspend', 'tutor.send_back')");
    expect(audited.rows[0].n).toBe(4);
  });

  it('a suspended profile leaves the directory and stops releasing contact', async () => {
    const { session, id } = await teacher('rs-t');
    const p = await parent('rs-p');
    const r = await ask(p, id);
    await h.call('POST', `/v1/tutors/me/requests/${r.body.id}/respond`, { session, body: { answer: 'accepted' } });
    const admin = await h.signInAsAdmin('rs-admin');
    const before = (await h.call('GET', '/v1/tutor-requests', { session: p.session })).body.requests[0];
    expect(before.contact).toEqual({ method: 'whatsapp', value: '9876543210' });
    await h.call('POST', `/v1/admin/tutors/${id}/review`, { session: admin, body: { action: 'suspend' } });
    expect((await h.call('GET', '/v1/tutor-requests', { session: p.session })).body.requests[0].contact).toBeNull();
    expect((await h.call('GET', `/v1/tutors/${id}`, { session: p.session })).status).toBe(404);
  });
});

describe('requests', () => {
  it('needs a verified, accepting teacher and the parent’s own learner; class defaults from the learner', async () => {
    const t = await teacher('rq-t');
    const p = await parent('rq-p', 8);
    const ok = await ask(p, t.id);
    expect(ok.status).toBe(201);
    expect(ok.body).toMatchObject({ childClass: 8, status: 'pending', contact: null, tutorName: 'Ravi Kumar' });
    const other = await parent('rq-other');
    expect((await ask({ session: other.session, studentId: p.studentId }, t.id)).status).toBe(404); // not their learner
    const draft = await teacher('rq-d', 'draft');
    expect((await ask(p, draft.id)).status).toBe(404);
    const closed = await teacher('rq-c', 'verified', { accepting: false });
    expect((await ask(p, closed.id)).body.error.code).toBe('not_accepting');
    const noClass = await parent('rq-nc', null);
    expect((await ask(noClass, t.id)).body.error.code).toBe('class_required');
    expect((await ask(noClass, t.id, { childClass: 5 })).status).toBe(201);
  });

  it('refuses contact details and long text in the message, and a bad class', async () => {
    const t = await teacher('rm-t');
    const p = await parent('rm-p');
    for (const body of [
      { message: 'call 98765 43210' },
      { message: 'me@x.com' },
      { message: 'https://wa.me/1' },
      { message: 'x'.repeat(301) },
      { childClass: 13 },
    ]) {
      expect((await ask(p, t.id, body)).status, JSON.stringify(body)).toBe(400);
    }
    expect((await ask(p, t.id, { message: 'x'.repeat(300) })).status).toBe(201);
  });

  it('allows no duplicate open request to one teacher, but a new one after withdrawing or a decline', async () => {
    const t = await teacher('rd-t');
    const p = await parent('rd-p');
    const first = await ask(p, t.id);
    expect((await ask(p, t.id)).body.error.code).toBe('duplicate_request');
    expect((await h.call('POST', `/v1/tutor-requests/${first.body.id}/withdraw`, { session: p.session })).body.status).toBe('withdrawn');
    const second = await ask(p, t.id);
    expect(second.status).toBe(201);
    await h.call('POST', `/v1/tutors/me/requests/${second.body.id}/respond`, { session: t.session, body: { answer: 'declined' } });
    expect((await ask(p, t.id)).status).toBe(201);
  });

  it('allows at most 5 open requests per learner', async () => {
    const p = await parent('r5-p');
    const tutors = [];
    for (let i = 0; i < 6; i++) tutors.push(await teacher(`r5-t${i}`));
    for (let i = 0; i < 5; i++) expect((await ask(p, tutors[i]!.id)).status).toBe(201);
    expect((await ask(p, tutors[5]!.id)).body.error.code).toBe('too_many_requests');
    const mine = (await h.call('GET', '/v1/tutor-requests', { session: p.session })).body.requests;
    await h.call('POST', `/v1/tutor-requests/${mine[0].id}/withdraw`, { session: p.session });
    expect((await ask(p, tutors[5]!.id)).status).toBe(201);
    // another learner of the same parent has their own allowance
    const second = await h.call('POST', '/v1/students', { session: p.session, body: { nickname: 'Bo', ageBand: '10_12', medium: 'en', avatarId: 'a2', studyClass: 5 } });
    expect((await ask({ session: p.session, studentId: second.body.id }, tutors[0]!.id)).status).toBe(201);
  });

  it('shows a teacher only the learner’s class and the message', async () => {
    const t = await teacher('rt-t');
    const p = await parent('rt-p', 9);
    await ask(p, t.id, { message: 'Need help with signs' });
    const list = await h.call('GET', '/v1/tutors/me/requests', { session: t.session });
    expect(list.body.requests).toHaveLength(1);
    expect(Object.keys(list.body.requests[0]).sort()).toEqual(['childClass', 'createdAt', 'id', 'message', 'respondedAt', 'status']);
    expect(list.body.requests[0]).toMatchObject({ childClass: 9, message: 'Need help with signs' });
    const text = JSON.stringify(list.body);
    for (const leak of [p.studentId, p.session.userId, 'Asha', 'studentId', 'requestedBy']) expect(text).not.toContain(leak);
  });

  it('releases the teacher’s contact only to the parent whose request was accepted', async () => {
    const t = await teacher('rc-t');
    const p = await parent('rc-p');
    const other = await parent('rc-o');
    const req = await ask(p, t.id);
    const contactOf = async (s: Session) => (await h.call('GET', '/v1/tutor-requests', { session: s })).body.requests.map((r: any) => r.contact);
    expect(await contactOf(p.session)).toEqual([null]);
    expect(req.body.contact).toBeNull();
    expect((await h.call('POST', `/v1/tutors/me/requests/${req.body.id}/respond`, { session: other.session, body: { answer: 'accepted' } })).status).toBe(403);
    const someoneElse = await teacher('rc-t2');
    expect((await h.call('POST', `/v1/tutors/me/requests/${req.body.id}/respond`, { session: someoneElse.session, body: { answer: 'accepted' } })).status).toBe(404);
    const accepted = await h.call('POST', `/v1/tutors/me/requests/${req.body.id}/respond`, { session: t.session, body: { answer: 'accepted' } });
    expect(accepted.body.status).toBe('accepted');
    expect(JSON.stringify(accepted.body)).not.toContain('9876543210');
    expect(await contactOf(p.session)).toEqual([{ method: 'whatsapp', value: '9876543210' }]);
    expect(await contactOf(other.session)).toEqual([]);
    expect((await h.call('POST', `/v1/tutors/me/requests/${req.body.id}/respond`, { session: t.session, body: { answer: 'declined' } })).body.error.code).toBe('not_pending');
    // never after a withdrawal
    await h.call('POST', `/v1/tutor-requests/${req.body.id}/withdraw`, { session: p.session });
    expect(await contactOf(p.session)).toEqual([null]);
    expect((await h.call('GET', '/v1/tutors/me/requests', { session: t.session })).body.requests).toEqual([]);
  });

  it('gives no contact after a decline, or when the teacher chose none', async () => {
    const t = await teacher('rn-t', 'verified', { contactMethod: 'none', contactValue: '' });
    const t2 = await teacher('rn-t2');
    const p = await parent('rn-p');
    const a = await ask(p, t.id);
    const b = await ask(p, t2.id);
    await h.call('POST', `/v1/tutors/me/requests/${a.body.id}/respond`, { session: t.session, body: { answer: 'accepted' } });
    await h.call('POST', `/v1/tutors/me/requests/${b.body.id}/respond`, { session: t2.session, body: { answer: 'declined' } });
    const list = (await h.call('GET', '/v1/tutor-requests', { session: p.session })).body.requests;
    expect(list.map((r: any) => [r.status, r.contact])).toEqual(expect.arrayContaining([['accepted', null], ['declined', null]]));
  });

  it('removes a learner’s requests when the learner is deleted', async () => {
    const t = await teacher('rl-t');
    const p = await parent('rl-p');
    await ask(p, t.id);
    expect((await h.call('GET', '/v1/tutors/me/requests', { session: t.session })).body.requests).toHaveLength(1);
    expect((await h.call('DELETE', `/v1/students/${p.studentId}`, { session: p.session })).status).toBe(204);
    expect((await h.pool.query('select count(*)::int as n from tutor_requests where student_id = $1', [p.studentId])).rows[0].n).toBe(0);
    expect((await h.call('GET', '/v1/tutors/me/requests', { session: t.session })).body.requests).toEqual([]);
    expect((await ask(p, t.id)).status).toBe(404);
  });

  it('hides a tutor profile and stops releasing contact immediately when the teacher requests deletion', async () => {
    const t = await teacher('del-t');
    const p = await parent('del-p');
    const req = await ask(p, t.id);
    await h.call('POST', `/v1/tutors/me/requests/${req.body.id}/respond`, {
      session: t.session,
      body: { answer: 'accepted' },
    });

    await h.call('DELETE', '/v1/me', { session: t.session });

    const dir = await h.call('GET', '/v1/tutors', { session: p.session });
    expect(dir.body.tutors.some((x: { id: string }) => x.id === t.id)).toBe(false);
    expect((await h.call('GET', `/v1/tutors/${t.id}`, { session: p.session })).status).toBe(404);
    const secondParent = await parent('del-p2');
    expect((await ask(secondParent, t.id)).status).toBe(404);
    const parentReqs = await h.call('GET', '/v1/tutor-requests', { session: p.session });
    expect(parentReqs.body.requests[0].contact).toBeNull();

    // Re-sign-in / cancel deletion restores visibility and contact.
    const freshT = await h.signIn('del-t');
    await h.call('POST', '/v1/me/deletion/cancel', { session: freshT });
    expect((await h.call('GET', `/v1/tutors/${t.id}`, { session: p.session })).status).toBe(200);
    const restoredReqs = await h.call('GET', '/v1/tutor-requests', { session: p.session });
    expect(restoredReqs.body.requests[0].contact).toEqual({ method: 'whatsapp', value: '9876543210' });
  });
});

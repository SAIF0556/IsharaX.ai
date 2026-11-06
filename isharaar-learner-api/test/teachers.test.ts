import { describe, expect, it } from 'vitest';
import { createHarness } from './support/harness.ts';

const h = await createHarness();

const profile = (over: object = {}) => ({
  fullName: 'Ravi Kumar',
  bio: 'ISL teacher for school students.',
  city: 'Delhi',
  subjects: ['Indian Sign Language'],
  classes: [6, 7],
  teachingMode: 'both',
  feeText: '₹2000 per month',
  yearsExperience: 5,
  ...over,
});

describe('teacher profile', () => {
  it('saves a draft and reads it back; only the teacher can', async () => {
    const t = await h.signInAs('t-1', 'teacher');
    expect((await h.call('GET', '/v1/teachers/me', { session: t })).status).toBe(404);
    const saved = await h.call('PUT', '/v1/teachers/me', { session: t, body: profile({ classes: [7, 6, 6] }) });
    expect(saved.status).toBe(200);
    expect(saved.body).toMatchObject({ status: 'draft', classes: [6, 7], takingStudents: true, phone: null });
    expect((await h.call('GET', '/v1/teachers/me', { session: t })).body.fullName).toBe('Ravi Kumar');
  });

  it('refuses phone numbers, e-mail and links in public text, and bad numbers', async () => {
    const t = await h.signInAs('t-2', 'teacher');
    for (const over of [
      { bio: 'Call me on 98765 43210' },
      { bio: 'mail ravi@example.com' },
      { fullName: 'Ravi www.ravi.in' },
      { feeText: 'pay at https://pay.me' },
      { subjects: ['ISL (WhatsApp +91 9876543210)'] },
      { classes: [0] },
      { yearsExperience: 99 },
      { teachingMode: 'telepathy' },
    ]) {
      expect((await h.call('PUT', '/v1/teachers/me', { session: t, body: profile(over) })).status).toBe(400);
    }
    // A private phone field is fine: it is never part of the public profile.
    expect((await h.call('PUT', '/v1/teachers/me', { session: t, body: profile({ phone: '9876543210' }) })).status).toBe(200);
  });

  it('is submitted for review only when complete', async () => {
    const t = await h.signInAs('t-3', 'teacher');
    await h.call('PUT', '/v1/teachers/me', { session: t, body: { fullName: 'Ravi Kumar' } });
    const incomplete = await h.call('POST', '/v1/teachers/me/submit', { session: t });
    expect(incomplete.status).toBe(422);
    expect(incomplete.body.error.missing).toEqual(['subjects', 'classes', 'teachingMode', 'city', 'yearsExperience']);
    await h.call('PUT', '/v1/teachers/me', { session: t, body: profile({ teachingMode: 'online', city: null }) });
    const ok = await h.call('POST', '/v1/teachers/me/submit', { session: t });
    expect(ok.status).toBe(200);
    expect(ok.body.status).toBe('pending');
  });

  it('goes back to review when a verified profile changes, but not for the taking-students switch', async () => {
    const t = await h.signInAs('t-4', 'teacher');
    await h.call('PUT', '/v1/teachers/me', { session: t, body: profile() });
    await h.pool.query("update teacher_profiles set status = 'verified' where user_id = $1", [t.userId]);
    const toggle = await h.call('PUT', '/v1/teachers/me', { session: t, body: profile({ takingStudents: false, phone: '9876543210' }) });
    expect(toggle.body.status).toBe('verified');
    const edit = await h.call('PUT', '/v1/teachers/me', { session: t, body: profile({ feeText: '₹3000 per month' }) });
    expect(edit.body.status).toBe('pending');
    expect((await h.call('POST', '/v1/teachers/me/submit', { session: t })).body.status).toBe('pending');
    await h.pool.query("update teacher_profiles set status = 'verified' where user_id = $1", [t.userId]);
    expect((await h.call('POST', '/v1/teachers/me/submit', { session: t })).body.error.code).toBe('already_verified');
  });

  it('cannot be edited while suspended', async () => {
    const t = await h.signInAs('t-5', 'teacher');
    await h.call('PUT', '/v1/teachers/me', { session: t, body: profile() });
    await h.pool.query("update teacher_profiles set status = 'suspended' where user_id = $1", [t.userId]);
    const res = await h.call('PUT', '/v1/teachers/me', { session: t, body: profile({ bio: 'Changed' }) });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('profile_suspended');
  });
});

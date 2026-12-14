import { describe, expect, it } from 'vitest';
import { createHarness, googleToken } from './support/harness.ts';

const h = await createHarness();

const kid = (over: object = {}) => ({ nickname: 'Kid', ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl', ...over });

describe('richer parent and teacher details', () => {
  it('stores the extra parent fields and reads them back', async () => {
    const p = await h.signInAs('rd-1', 'parent');
    const body = {
      fullName: 'Asha Rao', relationship: 'mother', phone: '9876543210', altPhone: '9123456780', whatsappOptIn: true,
      city: 'Pune', state: 'Maharashtra', pincode: '411001', preferredContact: 'whatsapp', preferredContactTime: 'evening',
      ageRange: '35_44', occupation: 'Teacher', familySigningExperience: 'basic', acquisitionSource: 'school', referralCode: 'DPS-12', goal: 'Help my son learn ISL',
    };
    const res = await h.call('PUT', '/v1/parents/me', { session: p, body });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ ...body, language: 'en' });
    for (const bad of [{ pincode: '123' }, { preferredContact: 'pigeon' }, { ageRange: '99' }, { acquisitionSource: 'tv' }, { altPhone: '1' }]) {
      expect((await h.call('PUT', '/v1/parents/me', { session: p, body: { ...body, ...bad } })).status).toBe(400);
    }
  });

  it('stores the extra teacher fields, and sends a verified profile back to review when qualifications change', async () => {
    const t = await h.signInAs('rd-2', 'teacher');
    const body = {
      fullName: 'Ravi Kumar', bio: 'ISL teacher', city: 'Delhi', subjects: ['ISL'], classes: [6], teachingMode: 'both', yearsExperience: 4,
      gender: 'man', languages: ['Hindi', 'English', 'Hindi'], qualification: 'B.Ed Special Education', islCertification: 'ISLRTC Diploma',
      affiliation: 'Delhi Deaf Society', whatsappOptIn: true, acquisitionSource: 'ngo',
    };
    const res = await h.call('PUT', '/v1/teachers/me', { session: t, body });
    expect(res.body).toMatchObject({ gender: 'man', languages: ['Hindi', 'English'], qualification: 'B.Ed Special Education', whatsappOptIn: true, acquisitionSource: 'ngo' });
    await h.pool.query("update teacher_profiles set status = 'verified' where user_id = $1", [t.userId]);
    const again = await h.call('PUT', '/v1/teachers/me', { session: t, body: { ...body, islCertification: 'Other body' } });
    expect(again.body.status).toBe('pending');
    expect((await h.call('PUT', '/v1/teachers/me', { session: t, body: { ...body, qualification: 'call 9876543210' } })).status).toBe(400);
  });
});

describe('student details and the sensitive-data consent', () => {
  it('stores non-sensitive extras freely', async () => {
    const p = await h.signInAs('sd-1', 'parent');
    const res = await h.call('POST', '/v1/students', {
      session: p,
      body: kid({ gender: 'girl', birthYear: 2015, schoolType: 'private', islLevel: 'beginner', interests: ['drawing', 'cricket'], learningGoal: 'Read faster', deviceAccess: 'shared' }),
    });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ gender: 'girl', birthYear: 2015, schoolType: 'private', islLevel: 'beginner', interests: ['drawing', 'cricket'], hearingProfile: null, communicationModes: null });
  });

  it('refuses health-related details without consent, and does not create the student', async () => {
    const p = await h.signInAs('sd-2', 'parent');
    const res = await h.call('POST', '/v1/students', { session: p, body: kid({ hearingProfile: 'deaf' }) });
    expect(res.status).toBe(409);
    expect(res.body.error).toMatchObject({ code: 'consent_required', consent: 'sensitive_data' });
    expect((await h.call('GET', '/v1/students', { session: p })).body.students).toHaveLength(0);
  });

  it('records consent together with the details, and later edits need no repeat', async () => {
    const p = await h.signInAs('sd-3', 'parent');
    const created = await h.call('POST', '/v1/students', {
      session: p,
      body: kid({ hearingProfile: 'hard_of_hearing', hearingAid: 'hearing_aid', communicationModes: ['isl', 'lip_reading'], sensitiveConsentVersion: '2026-11' }),
    });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ hearingProfile: 'hard_of_hearing', hearingAid: 'hearing_aid', communicationModes: ['isl', 'lip_reading'] });
    const consents = (await h.call('GET', '/v1/consents', { session: p })).body.consents;
    expect(consents).toEqual([expect.objectContaining({ type: 'sensitive_data', accepted: true, version: '2026-11', studentId: created.body.id })]);
    const edit = await h.call('PATCH', `/v1/students/${created.body.id}`, { session: p, body: { hearingProfile: 'deaf' } });
    expect(edit.body.hearingProfile).toBe('deaf');
  });

  it('erases the health-related details when consent is withdrawn, and refuses new ones', async () => {
    const p = await h.signInAs('sd-4', 'parent');
    const created = await h.call('POST', '/v1/students', { session: p, body: kid({ hearingProfile: 'deaf', hearingAid: 'cochlear', communicationModes: ['isl'], sensitiveConsentVersion: 'v1', islLevel: 'fluent' }) });
    const id = created.body.id;
    const withdraw = await h.call('POST', '/v1/consents', { session: p, body: { type: 'sensitive_data', version: 'v1', accepted: false, studentId: id } });
    expect(withdraw.status).toBe(201);
    const after = (await h.call('GET', `/v1/students/${id}`, { session: p })).body;
    expect(after).toMatchObject({ hearingProfile: null, hearingAid: null, communicationModes: null, islLevel: 'fluent' });
    const retry = await h.call('PATCH', `/v1/students/${id}`, { session: p, body: { hearingProfile: 'deaf' } });
    expect(retry.status).toBe(409);
    // Clearing a value never needs consent.
    expect((await h.call('PATCH', `/v1/students/${id}`, { session: p, body: { hearingProfile: null } })).status).toBe(200);
  });

  it('validates the new student fields and treats null interests as empty array', async () => {
    const p = await h.signInAs('sd-5', 'parent');
    for (const bad of [{ gender: 'x' }, { birthYear: 1990 }, { schoolType: 'castle' }, { interests: Array(11).fill('a') }, { communicationModes: ['telepathy'], sensitiveConsentVersion: 'v1' }]) {
      expect((await h.call('POST', '/v1/students', { session: p, body: kid(bad) })).status).toBe(400);
    }
    const createdNull = await h.call('POST', '/v1/students', { session: p, body: kid({ interests: null }) });
    expect(createdNull.status).toBe(201);
    expect(createdNull.body.interests).toEqual([]);
    const patchedNull = await h.call('PATCH', `/v1/students/${createdNull.body.id}`, { session: p, body: { interests: null } });
    expect(patchedNull.status).toBe(200);
    expect(patchedNull.body.interests).toEqual([]);
  });
});

describe('devices', () => {
  it('records technical install facts at login and keeps them current', async () => {
    const login = (appVersion: string) =>
      h.call('POST', '/v1/auth/google', { body: { idToken: googleToken('dv-1'), deviceId: 'phone-1', device: { platform: 'android', appVersion, osVersion: '15', locale: 'hi-IN' } } });
    const first = await login('1.0.0');
    await login('1.1.0');
    const { rows } = await h.pool.query('select platform, app_version, locale from devices where user_id = $1', [first.body.user.id]);
    expect(rows).toEqual([{ platform: 'android', app_version: '1.1.0', locale: 'hi-IN' }]);
    expect((await h.call('POST', '/v1/auth/google', { body: { idToken: googleToken('dv-1'), deviceId: 'p', device: { platform: 'symbian' } } })).status).toBe(400);
  });
});

describe('admin: contacts', () => {
  it('lists only adults whose latest marketing consent is yes, and never children', async () => {
    const admin = await h.signInAsAdmin('ac-admin');
    const yes = await h.signInAs('ac-yes', 'parent');
    const changed = await h.signInAs('ac-changed', 'parent');
    const never = await h.signInAs('ac-never', 'parent');
    const teacher = await h.signInAs('ac-teacher', 'teacher');
    for (const [s, name, extra] of [[yes, 'Yes Parent', { phone: '9876543210', state: 'Kerala', preferredContact: 'phone' }], [changed, 'Changed Mind', {}], [never, 'Never Asked', {}]] as const) {
      await h.call('PUT', '/v1/parents/me', { session: s, body: { fullName: name, relationship: 'mother', ...extra } });
    }
    await h.call('PUT', '/v1/teachers/me', { session: teacher, body: { fullName: 'Yes Teacher', phone: '9000000001' } });
    const consent = (s: typeof yes, accepted: boolean) => h.call('POST', '/v1/consents', { session: s, body: { type: 'marketing_contact', version: 'v1', accepted } });
    await consent(yes, true);
    await consent(teacher, true);
    await consent(changed, true);
    await consent(changed, false);
    await h.call('POST', '/v1/students', { session: yes, body: kid({ nickname: 'ChildName' }) });

    const res = await h.call('GET', '/v1/admin/contacts', { session: admin });
    expect(res.status).toBe(200);
    expect(res.body.contacts.map((c: any) => c.name).sort()).toEqual(['Yes Parent', 'Yes Teacher']);
    expect(res.body.contacts.find((c: any) => c.name === 'Yes Parent')).toMatchObject({ phone: '9876543210', state: 'Kerala', preferredContact: 'phone', roles: ['parent'] });
    expect(JSON.stringify(res.body)).not.toContain('ChildName');

    const teachers = await h.call('GET', '/v1/admin/contacts?role=teacher', { session: admin });
    expect(teachers.body.contacts.map((c: any) => c.name)).toEqual(['Yes Teacher']);
    const badFilter = await h.call('GET', '/v1/admin/contacts?role=teacher&state=Kerala', { session: admin });
    expect(badFilter.status).toBe(400);
    const kerala = await h.call('GET', '/v1/admin/contacts?state=kerala', { session: admin });
    expect(kerala.body.contacts.map((c: any) => c.name)).toEqual(['Yes Parent']);
    const page = await h.call('GET', '/v1/admin/contacts?limit=1', { session: admin });
    expect(page.body.contacts).toHaveLength(1);
    expect(page.body.next).toBe(page.body.contacts[0].userId);
    const { rows } = await h.pool.query("select count(*)::int as n from audit_log where action = 'admin.contacts_exported'");
    expect(rows[0].n).toBe(4);
  });

  it('drops people who delete their account', async () => {
    const admin = await h.signInAsAdmin('ac2-admin');
    const p = await h.signInAs('ac2-p', 'parent');
    await h.call('PUT', '/v1/parents/me', { session: p, body: { fullName: 'Soon Gone', relationship: 'father' } });
    await h.call('POST', '/v1/consents', { session: p, body: { type: 'marketing_contact', version: 'v1', accepted: true } });
    expect((await h.call('GET', '/v1/admin/contacts', { session: admin })).body.contacts.map((c: any) => c.name)).toContain('Soon Gone');
    await h.call('DELETE', '/v1/me', { session: p });
    expect((await h.call('GET', '/v1/admin/contacts', { session: admin })).body.contacts.map((c: any) => c.name)).not.toContain('Soon Gone');
  });

  it('is for admins only', async () => {
    const parent = await h.signInAs('ac3-p', 'parent');
    const teacher = await h.signInAs('ac3-t', 'teacher');
    for (const s of [parent, teacher]) {
      for (const path of ['/v1/admin/contacts', '/v1/admin/stats']) {
        expect((await h.call('GET', path, { session: s })).status).toBe(403);
      }
    }
    expect((await h.call('GET', '/v1/admin/stats')).status).toBe(401);
  });
});

describe('new consent types', () => {
  it('lets adults give marketing and research consent; students are never part of them', async () => {
    const p = await h.signInAs('nc-1', 'parent');
    const t = await h.signInAs('nc-2', 'teacher');
    for (const s of [p, t]) {
      for (const type of ['marketing_contact', 'research']) {
        expect((await h.call('POST', '/v1/consents', { session: s, body: { type, version: 'v1', accepted: true } })).status).toBe(201);
      }
    }
    expect((await h.call('POST', '/v1/consents', { session: t, body: { type: 'sensitive_data', version: 'v1', accepted: true, studentId: '00000000-0000-4000-8000-000000000000' } })).status).toBe(403);
    expect((await h.call('POST', '/v1/consents', { session: p, body: { type: 'marketing_contact', version: 'v1', accepted: true, studentId: '00000000-0000-4000-8000-000000000000' } })).status).toBe(400);
  });
});

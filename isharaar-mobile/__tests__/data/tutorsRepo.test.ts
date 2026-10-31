import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createTutorsRepo, InvalidInputError, publicView } from '@/data/repositories/tutorsRepo';
import { ForbiddenError, type Actor, type Role } from '@/features/tutors/rbac';
import type { TutorDraft } from '@/features/tutors/tutorTypes';
import { openTestDb } from '../../test/sqlite';

let clock = 1000;
let counter = 0;

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const profiles = createProfilesRepo(db);
  for (const [id, ageBand] of [['child', 'u18'], ['teacherA', '18plus'], ['teacherB', '18plus'], ['child2', 'u18']] as const) {
    await profiles.create({ id, avatar: 'sun', grade: 6, ageBand, consentBy: ageBand === 'u18' ? 'parent' : 'self', consentAt: 1, consentNotice: 'v', pin: { hash: 'h', salt: 's', iterations: 1 }, now: 1 });
  }
  const repo = createTutorsRepo(db, () => `id${++counter}`, () => ++clock);
  return { db, repo, profiles };
}

const as = (role: Role, profileId: string, ageBand: Actor['ageBand'] = '18plus'): Actor => ({ role, profileId, ageBand });
const parent = (childId = 'child') => as('parent', childId, 'u18');
const teacher = (id = 'teacherA') => as('teacher', id);
const admin = as('admin', 'nobody');

const draft = (over: Partial<TutorDraft> = {}): TutorDraft => ({
  displayName: 'Anita Rao',
  bio: 'I teach ISL.',
  subjects: ['Indian Sign Language'],
  classes: [6, 7],
  mode: 'online',
  city: 'Pune',
  monthlyFeeInr: 900,
  experienceYears: 5,
  availability: [{ day: 0, slots: ['evening'] }, { day: 2, slots: [] }],
  accepting: true,
  contactMethod: 'phone',
  contactValue: '9876543210',
  ...over,
});

/** A teacher whose profile an admin has verified. */
async function verifiedTeacher(repo: Awaited<ReturnType<typeof setup>>['repo'], id = 'teacherA', over: Partial<TutorDraft> = {}) {
  const saved = await repo.saveMyProfile(teacher(id), draft(over));
  await repo.submitForReview(teacher(id));
  await repo.setStatus(admin, saved.id, 'verified');
  return saved.id;
}

describe('the directory', () => {
  it('shows the sample teachers to a parent, taking students first and cheapest first', async () => {
    const { repo } = await setup();
    await repo.seedDemo();
    await repo.seedDemo(); // idempotent
    const list = await repo.listDirectory(parent());
    expect(list.map(t => t.displayName)).toEqual(['Sample Teacher A', 'Sample Teacher B', 'Sample Teacher C']);
    expect(list.every(t => t.isDemo && t.status === 'verified')).toBe(true);
    expect(list[0]).not.toHaveProperty('contactValue');
  });

  it('filters by class, mode, fee and whether the teacher is taking students', async () => {
    const { repo } = await setup();
    await repo.seedDemo();
    const names = async (f: Parameters<typeof repo.listDirectory>[1]) => (await repo.listDirectory(parent(), f)).map(t => t.displayName);
    expect(await names({ classNumber: 8 })).toEqual(['Sample Teacher A']);
    expect(await names({ mode: 'in_person' })).toEqual(['Sample Teacher B', 'Sample Teacher C']); // "both" matches too
    expect(await names({ maxFeeInr: 1200 })).toEqual(['Sample Teacher A', 'Sample Teacher C']);
    expect(await names({ acceptingOnly: true })).toEqual(['Sample Teacher A', 'Sample Teacher B']);
  });

  it('hides draft, pending and suspended profiles from parents, and shows them to an admin', async () => {
    const { repo } = await setup();
    const saved = await repo.saveMyProfile(teacher(), draft());
    expect(await repo.listDirectory(parent())).toEqual([]);
    await repo.submitForReview(teacher());
    expect(await repo.listDirectory(parent())).toEqual([]);
    expect(await repo.getPublic(parent(), saved.id)).toBeNull();
    expect((await repo.listDirectory(admin)).map(t => t.status)).toEqual(['pending']);
    await repo.setStatus(admin, saved.id, 'verified');
    expect((await repo.listDirectory(parent())).map(t => t.displayName)).toEqual(['Anita Rao']);
    await repo.setStatus(admin, saved.id, 'suspended');
    expect(await repo.listDirectory(parent())).toEqual([]);
  });

  it('refuses everyone who is not allowed to browse', async () => {
    const { repo } = await setup();
    await expect(repo.listDirectory(as('student', 'child', 'u18'))).rejects.toBeInstanceOf(ForbiddenError);
    await expect(repo.listDirectory(teacher())).rejects.toBeInstanceOf(ForbiddenError);
  });
});

describe('a teacher\'s own profile', () => {
  it('starts as a draft, cleans the input, and needs review before it is shown', async () => {
    const { repo } = await setup();
    expect(await repo.myProfile(teacher())).toBeNull();
    const saved = await repo.saveMyProfile(teacher(), draft({ classes: [7, 6, 6], contactValue: '+91 98765 43210' }));
    expect(saved).toMatchObject({ status: 'draft', classes: [6, 7], contactValue: '9876543210', ownerProfileId: 'teacherA', availability: [{ day: 0, slots: ['evening'] }] });
    expect((await repo.submitForReview(teacher())).status).toBe('pending');
    await expect(repo.submitForReview(teacher())).rejects.toMatchObject({ problems: ['notPending'] });
  });

  it('rejects an invalid profile and tells why', async () => {
    const { repo } = await setup();
    await expect(repo.saveMyProfile(teacher(), draft({ bio: 'call 98765 43210', monthlyFeeInr: -5 }))).rejects.toMatchObject({ problems: expect.arrayContaining(['bioContact', 'fee']) });
    await expect(repo.saveMyProfile(teacher(), draft({ displayName: '' }))).rejects.toBeInstanceOf(InvalidInputError);
  });

  it('sends a verified profile back for review when what parents see changes, but not for the "taking students" switch', async () => {
    const { repo } = await setup();
    const id = await verifiedTeacher(repo);
    expect((await repo.saveMyProfile(teacher(), draft({ accepting: false }))).status).toBe('verified');
    expect((await repo.saveMyProfile(teacher(), draft({ accepting: false, monthlyFeeInr: 2000 }))).status).toBe('pending');
    expect(await repo.listDirectory(parent())).toEqual([]);
    expect(id).toBeTruthy();
  });

  it('cannot be edited once suspended, and cannot be touched by a parent, a student, a minor or another teacher', async () => {
    const { repo } = await setup();
    const id = await verifiedTeacher(repo);
    await expect(repo.saveMyProfile(parent(), draft())).rejects.toBeInstanceOf(ForbiddenError);
    await expect(repo.saveMyProfile(as('teacher', 'child', 'u18'), draft())).rejects.toBeInstanceOf(ForbiddenError);
    await expect(repo.setStatus(teacher(), id, 'verified')).rejects.toBeInstanceOf(ForbiddenError);
    await expect(repo.setStatus(parent(), id, 'verified')).rejects.toBeInstanceOf(ForbiddenError);
    // Another teacher gets their own profile, not this one.
    const other = await repo.saveMyProfile(teacher('teacherB'), draft({ displayName: 'Ravi Kumar' }));
    expect(other.id).not.toBe(id);
    await repo.setStatus(admin, id, 'suspended');
    await expect(repo.saveMyProfile(teacher(), draft({ bio: 'new' }))).rejects.toBeInstanceOf(ForbiddenError);
  });
});

describe('contact requests', () => {
  it('lets a parent ask a verified teacher, who answers; contact details are released only after accepting', async () => {
    const { repo } = await setup();
    const tutorId = await verifiedTeacher(repo);
    const req = await repo.createRequest(parent(), { tutorId, childClass: 6, message: 'Can my child join the evening batch?' });
    expect(req).toMatchObject({ status: 'pending', fromProfileId: 'child', childClass: 6 });
    expect(await repo.contactFor(parent(), req.id)).toBeNull();
    expect((await repo.listRequestsForMe(teacher())).map(r => r.id)).toEqual([req.id]);
    await repo.respond(teacher(), req.id, 'accepted');
    expect(await repo.contactFor(parent(), req.id)).toEqual({ method: 'phone', value: '9876543210' });
    // Another family never gets it.
    expect(await repo.contactFor(parent('child2'), req.id)).toBeNull();
    await expect(repo.respond(teacher(), req.id, 'declined')).rejects.toMatchObject({ problems: ['notPending'] });
  });

  it('keeps contact details back after a decline, a withdrawal, a suspension, or when the teacher shares none', async () => {
    const { repo } = await setup();
    const tutorId = await verifiedTeacher(repo);
    const declined = await repo.createRequest(parent(), { tutorId, childClass: 6, message: '' });
    await repo.respond(teacher(), declined.id, 'declined');
    expect(await repo.contactFor(parent(), declined.id)).toBeNull();

    const second = await repo.createRequest(parent(), { tutorId, childClass: 6, message: '' });
    await repo.respond(teacher(), second.id, 'accepted');
    await repo.withdrawRequest(parent(), second.id);
    expect(await repo.contactFor(parent(), second.id)).toBeNull();

    const third = await repo.createRequest(parent(), { tutorId, childClass: 6, message: '' });
    await repo.respond(teacher(), third.id, 'accepted');
    await repo.setStatus(admin, tutorId, 'suspended');
    expect(await repo.contactFor(parent(), third.id)).toBeNull();

    await repo.setStatus(admin, tutorId, 'verified');
    await repo.saveMyProfile(teacher(), draft({ contactMethod: 'none', contactValue: '' }));
    await repo.setStatus(admin, tutorId, 'verified');
    expect(await repo.contactFor(parent(), third.id)).toBeNull();
  });

  it('refuses unverified teachers, teachers not taking students, duplicates, too many, phone numbers in the message, and the wrong roles', async () => {
    const { repo } = await setup();
    const pending = (await repo.saveMyProfile(teacher('teacherB'), draft({ displayName: 'Ravi Kumar' }))).id;
    await expect(repo.createRequest(parent(), { tutorId: pending, childClass: 6, message: '' })).rejects.toMatchObject({ problems: ['notFound'] });
    await expect(repo.createRequest(parent(), { tutorId: 'missing', childClass: 6, message: '' })).rejects.toMatchObject({ problems: ['notFound'] });

    const closed = await verifiedTeacher(repo, 'teacherA', { accepting: false });
    await expect(repo.createRequest(parent(), { tutorId: closed, childClass: 6, message: '' })).rejects.toMatchObject({ problems: ['notAccepting'] });

    await repo.seedDemo();
    await repo.createRequest(parent(), { tutorId: 'demo-tutor-1', childClass: 6, message: '' });
    await expect(repo.createRequest(parent(), { tutorId: 'demo-tutor-1', childClass: 6, message: '' })).rejects.toMatchObject({ problems: ['duplicate'] });
    await expect(repo.createRequest(parent('child2'), { tutorId: 'demo-tutor-2', childClass: 6, message: 'call 98765 43210' })).rejects.toMatchObject({ problems: ['messageContact'] });
    await expect(repo.createRequest(teacher(), { tutorId: 'demo-tutor-1', childClass: 6, message: '' })).rejects.toBeInstanceOf(ForbiddenError);
    await expect(repo.createRequest(as('student', 'child', 'u18'), { tutorId: 'demo-tutor-1', childClass: 6, message: '' })).rejects.toBeInstanceOf(ForbiddenError);
  });

  it('caps the open requests per learner', async () => {
    const { repo, db } = await setup();
    await repo.seedDemo();
    for (let i = 0; i < 4; i++) {
      await db.execute("INSERT INTO tutor_profiles(id, display_name, status, updated_at, accepting) VALUES (?, 'T', 'verified', 1, 1)", [`extra${i}`]);
    }
    const ids = ['demo-tutor-1', 'demo-tutor-2', 'extra0', 'extra1', 'extra2'];
    for (const tutorId of ids) {
      await repo.createRequest(parent(), { tutorId, childClass: 6, message: '' });
    }
    await expect(repo.createRequest(parent(), { tutorId: 'extra3', childClass: 6, message: '' })).rejects.toMatchObject({ problems: ['tooMany'] });
  });

  it('shows a teacher only their own requests, without any profile of the family', async () => {
    const { repo } = await setup();
    const a = await verifiedTeacher(repo, 'teacherA');
    const b = await verifiedTeacher(repo, 'teacherB', { displayName: 'Ravi Kumar' });
    await repo.createRequest(parent(), { tutorId: a, childClass: 6, message: 'hello' });
    await repo.createRequest(parent('child2'), { tutorId: b, childClass: 7, message: '' });
    const mine = await repo.listRequestsForMe(teacher('teacherA'));
    expect(mine).toHaveLength(1);
    expect(mine[0]).toMatchObject({ tutorId: a, childClass: 6, message: 'hello' });
    await expect(repo.respond(teacher('teacherA'), (await repo.listRequestsForMe(teacher('teacherB')))[0]?.id ?? '', 'accepted')).rejects.toMatchObject({ problems: ['notFound'] });
    expect(await repo.listRequestsForMe(teacher('teacherB'))).toHaveLength(1);
    expect((await repo.listMyRequests(parent())).map(r => r.tutorId)).toEqual([a]);
    await expect(repo.listRequestsForMe(parent())).rejects.toBeInstanceOf(ForbiddenError);
  });
});

describe('deleting a learner', () => {
  it('removes their requests, and a teacher\'s profile with the requests sent to it', async () => {
    const { repo, db, profiles } = await setup();
    const a = await verifiedTeacher(repo, 'teacherA');
    await repo.createRequest(parent(), { tutorId: a, childClass: 6, message: '' });
    await profiles.deleteProfileData('child');
    expect(await db.count('tutor_requests')).toBe(0);
    const again = await repo.createRequest(parent('child2'), { tutorId: a, childClass: 6, message: '' });
    expect(again.status).toBe('pending');
    await profiles.deleteProfileData('teacherA');
    expect(await db.count('tutor_profiles')).toBe(0);
    expect(await db.count('tutor_requests')).toBe(0);
  });

  it('hides contact details in the public view', () => {
    const p = publicView({ id: 'x', ownerProfileId: null, displayName: 'n', bio: '', subjects: [], classes: [], mode: 'online', city: '', monthlyFeeInr: 0, experienceYears: 0, availability: [], accepting: true, contactMethod: 'phone', contactValue: '9876543210', status: 'verified', isDemo: false, updatedAt: 1 });
    expect(JSON.stringify(p)).not.toContain('9876543210');
    expect(p).not.toHaveProperty('ownerProfileId');
  });
});

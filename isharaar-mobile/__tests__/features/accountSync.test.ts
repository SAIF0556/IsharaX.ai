import { AccountError, type AccountService } from '@/features/online/account/accountService';
import { DEFAULT_NICKNAME, syncAfterConsent } from '@/features/online/account/onboardingSync';
import { syncTeacherProfile, toServerTeacher } from '@/features/online/account/teacherSync';
import { CONSENT_NOTICE_VERSION } from '@/features/consent/consentRules';
import type { TutorDraft } from '@/features/tutors/tutorTypes';

function fakeAccount(overrides: Partial<Record<keyof AccountService, jest.Mock>> = {}) {
  return {
    isConnected: jest.fn(() => true),
    recordConsent: jest.fn(async () => ({})),
    createStudent: jest.fn(async () => 'server-student-1'),
    deleteStudent: jest.fn(async () => ({})),
    saveTeacher: jest.fn(async () => ({})),
    submitTeacher: jest.fn(async () => ({})),
    ...overrides,
  } as unknown as AccountService & Record<string, jest.Mock>;
}

function fakeSettings(existing?: string) {
  const mapping = new Map<string, string>(existing ? [['p1', existing]] : []);
  return {
    getServerStudentId: (id: string) => mapping.get(id),
    setServerStudentId: jest.fn((id: string, serverId: string) => mapping.set(id, serverId)),
    removeServerStudentId: jest.fn((id: string) => {
      mapping.delete(id);
    }),
    getStudyClass: () => 6,
    getStudyMedium: () => 'hi' as const,
  };
}

const profile = { id: 'p1', ageBand: 'u18' as const, avatar: 'sun' };

describe('syncing after the consent notice is agreed to', () => {
  it('sends a parent’s learner (with what is known) and both consents, and remembers the server id', async () => {
    const account = fakeAccount();
    const settings = fakeSettings();
    expect(await syncAfterConsent({ account, settings }, { role: 'parent', profile })).toBe('synced');
    expect(account.createStudent).toHaveBeenCalledWith({ nickname: DEFAULT_NICKNAME, ageBand: 'under_18', avatarId: 'sun', studyClass: 6, medium: 'hi' });
    expect(settings.setServerStudentId).toHaveBeenCalledWith('p1', 'server-student-1');
    expect(account.recordConsent).toHaveBeenCalledWith('parent', { type: 'terms', version: CONSENT_NOTICE_VERSION, accepted: true });
    expect(account.recordConsent).toHaveBeenCalledWith('parent', { type: 'child_data', version: CONSENT_NOTICE_VERSION, accepted: true, studentId: 'server-student-1' });
  });

  it('maps an adult learner to the 18+ band', async () => {
    const account = fakeAccount();
    await syncAfterConsent({ account, settings: fakeSettings() }, { role: 'parent', profile: { ...profile, ageBand: '18plus' } });
    expect(account.createStudent).toHaveBeenCalledWith(expect.objectContaining({ ageBand: '18_plus' }));
  });

  it('never creates the same learner twice', async () => {
    const account = fakeAccount();
    await syncAfterConsent({ account, settings: fakeSettings('already-there') }, { role: 'parent', profile });
    expect(account.createStudent).not.toHaveBeenCalled();
    expect(account.recordConsent).toHaveBeenCalledWith('parent', expect.objectContaining({ type: 'child_data', studentId: 'already-there' }));
  });

  it('sends only the terms for a teacher', async () => {
    const account = fakeAccount();
    expect(await syncAfterConsent({ account, settings: fakeSettings() }, { role: 'teacher', profile })).toBe('synced');
    expect(account.createStudent).not.toHaveBeenCalled();
    expect(account.recordConsent).toHaveBeenCalledTimes(1);
    expect(account.recordConsent).toHaveBeenCalledWith('teacher', expect.objectContaining({ type: 'terms' }));
  });

  it('does nothing for a student or when not signed in to the server', async () => {
    const account = fakeAccount();
    expect(await syncAfterConsent({ account, settings: fakeSettings() }, { role: 'student', profile })).toBe('skipped');
    expect(await syncAfterConsent({ account, settings: fakeSettings() }, { role: undefined, profile })).toBe('skipped');
    const offline = fakeAccount({ isConnected: jest.fn(() => false) });
    expect(await syncAfterConsent({ account: offline, settings: fakeSettings() }, { role: 'parent', profile })).toBe('skipped');
    expect(account.recordConsent).not.toHaveBeenCalled();
  });

  it('never throws: a failure is reported and nothing is half-remembered', async () => {
    const account = fakeAccount({ createStudent: jest.fn(async () => Promise.reject(new AccountError('offline'))) });
    const settings = fakeSettings();
    expect(await syncAfterConsent({ account, settings }, { role: 'parent', profile })).toBe('failed');
    expect(settings.setServerStudentId).not.toHaveBeenCalled();
  });

  it('gives up after the time limit instead of holding up the offline core', async () => {
    const account = fakeAccount({ recordConsent: jest.fn(() => new Promise(() => undefined)) });
    expect(await syncAfterConsent({ account, settings: fakeSettings(), timeoutMs: 20 }, { role: 'parent', profile })).toBe('failed');
  });

  it('deletes a freshly created server student and clears the local mapping if child_data consent fails', async () => {
    const recordConsent = jest
      .fn()
      .mockResolvedValueOnce({})
      .mockRejectedValueOnce(new AccountError('offline'));
    const account = fakeAccount({ recordConsent });
    const settings = fakeSettings();
    expect(await syncAfterConsent({ account, settings }, { role: 'parent', profile })).toBe('failed');
    expect(account.deleteStudent).toHaveBeenCalledWith('server-student-1');
    expect(settings.removeServerStudentId).toHaveBeenCalledWith('p1');
    expect(settings.getServerStudentId('p1')).toBeUndefined();
  });

  it('does not delete an existing server student when a subsequent consent retry fails', async () => {
    const recordConsent = jest
      .fn()
      .mockResolvedValueOnce({})
      .mockRejectedValueOnce(new AccountError('offline'));
    const account = fakeAccount({ recordConsent });
    const settings = fakeSettings('already-there');
    expect(await syncAfterConsent({ account, settings }, { role: 'parent', profile })).toBe('failed');
    expect(account.deleteStudent).not.toHaveBeenCalled();
    expect(settings.removeServerStudentId).not.toHaveBeenCalled();
  });
});

const draft = (over: Partial<TutorDraft> = {}): TutorDraft => ({
  displayName: 'Ravi Kumar',
  bio: 'ISL teacher',
  subjects: ['ISL'],
  classes: [6, 7],
  mode: 'both',
  city: 'Delhi',
  monthlyFeeInr: 2000,
  experienceYears: 4,
  availability: [],
  accepting: true,
  contactMethod: 'whatsapp',
  contactValue: '98765 43210',
  ...over,
});

describe('a teacher’s profile for the server', () => {
  it('maps the local profile, with a plain phone number kept private and WhatsApp only when chosen', () => {
    expect(toServerTeacher(draft())).toEqual({
      fullName: 'Ravi Kumar', bio: 'ISL teacher', phone: '9876543210', city: 'Delhi', subjects: ['ISL'], classes: [6, 7],
      teachingMode: 'both', feeText: '₹2000 per month', yearsExperience: 4, takingStudents: true, whatsappOptIn: true,
    });
    expect(toServerTeacher(draft({ contactMethod: 'phone' })).whatsappOptIn).toBe(false);
  });

  it('normalises parenthesised +91 phone numbers for the server', () => {
    const out = toServerTeacher(draft({ contactValue: '(+91) 98765 43210' }));
    expect(out.phone).toBe('9876543210');
    expect(out.whatsappOptIn).toBe(true);
  });

  it('leaves out a phone that is not a plain number, or when no contact method is chosen', () => {
    expect(toServerTeacher(draft({ contactValue: 'call me' })).phone).toBeNull();
    expect(toServerTeacher(draft({ contactMethod: 'none' })).phone).toBeNull();
    expect(toServerTeacher(draft({ contactValue: '' })).whatsappOptIn).toBe(false);
  });

  it('sends the profile, and submits it when asked; says false when it could not', async () => {
    const account = fakeAccount();
    expect(await syncTeacherProfile(account, draft())).toBe(true);
    expect(account.submitTeacher).not.toHaveBeenCalled();
    expect(await syncTeacherProfile(account, draft(), { submit: true })).toBe(true);
    expect(account.submitTeacher).toHaveBeenCalledTimes(1);
    const locked = fakeAccount({ saveTeacher: jest.fn(async () => Promise.reject(new AccountError('locked'))) });
    expect(await syncTeacherProfile(locked, draft(), { submit: true })).toBe(false);
    expect(locked.submitTeacher).not.toHaveBeenCalled();
    expect(await syncTeacherProfile(fakeAccount({ isConnected: jest.fn(() => false) }), draft())).toBe(false);
  });
});

import { assertCan, can, ForbiddenError, visibleStatuses, type Actor, type Capability, type Role } from '@/features/tutors/rbac';
import { looksLikeContactDetails, normalisePhone, validateDraft, validateRequest } from '@/features/tutors/tutorRules';
import type { TutorDraft } from '@/features/tutors/tutorTypes';

const actor = (role: Role, ageBand: Actor['ageBand'] = '18plus'): Actor => ({ role, profileId: 'p1', ageBand });

const ALL: Capability[] = ['tutors.browse', 'tutors.requestContact', 'tutors.viewOwnRequests', 'tutors.manageOwnProfile', 'tutors.respondToRequests', 'tutors.reviewProfiles'];

describe('roles', () => {
  it.each([
    ['student', []],
    ['parent', ['tutors.browse', 'tutors.requestContact', 'tutors.viewOwnRequests']],
    ['teacher', ['tutors.manageOwnProfile', 'tutors.respondToRequests']],
    ['admin', ['tutors.browse', 'tutors.reviewProfiles']],
  ] as const)('%s may do exactly these things', (role, allowed) => {
    expect(ALL.filter(c => can(actor(role), c))).toEqual(ALL.filter(c => (allowed as readonly string[]).includes(c)));
  });

  it('never lets a profile under 18 act as a teacher', () => {
    expect(ALL.some(c => can(actor('teacher', 'u18'), c))).toBe(false);
    expect(() => assertCan(actor('teacher', 'u18'), 'tutors.manageOwnProfile')).toThrow(ForbiddenError);
  });

  it('keeps teachers out of the directory and parents out of teacher tools and review', () => {
    expect(can(actor('teacher'), 'tutors.browse')).toBe(false);
    expect(can(actor('parent'), 'tutors.manageOwnProfile')).toBe(false);
    expect(can(actor('parent'), 'tutors.reviewProfiles')).toBe(false);
    expect(can(actor('student', 'u18'), 'tutors.browse')).toBe(false);
  });

  it('shows parents verified teachers only, and admins every status', () => {
    expect(visibleStatuses(actor('parent'))).toEqual(['verified']);
    expect(visibleStatuses(actor('admin'))).toHaveLength(4);
    expect(visibleStatuses(actor('student'))).toEqual([]);
    expect(visibleStatuses(actor('teacher'))).toEqual([]);
  });
});

const draft = (over: Partial<TutorDraft> = {}): TutorDraft => ({
  displayName: 'Anita Rao',
  bio: 'I teach ISL to school children.',
  subjects: ['Indian Sign Language'],
  classes: [6],
  mode: 'online',
  city: 'Pune',
  monthlyFeeInr: 1000,
  experienceYears: 4,
  availability: [{ day: 0, slots: ['evening'] }],
  accepting: true,
  contactMethod: 'whatsapp',
  contactValue: '98765 43210',
  ...over,
});

describe('profile rules', () => {
  it('accepts a good profile', () => {
    expect(validateDraft(draft())).toEqual([]);
  });

  it.each([
    [{ displayName: 'A' }, 'name'],
    [{ displayName: 'Anita 98765' }, 'name'],
    [{ bio: 'x'.repeat(501) }, 'bio'],
    [{ bio: 'Call me on 98765 43210' }, 'bioContact'],
    [{ bio: 'mail anita@example.com' }, 'bioContact'],
    [{ bio: 'see www.anita.in' }, 'bioContact'],
    [{ subjects: [] }, 'subjects'],
    [{ classes: [] }, 'classes'],
    [{ classes: [13] }, 'classes'],
    [{ monthlyFeeInr: -1 }, 'fee'],
    [{ monthlyFeeInr: 50001 }, 'fee'],
    [{ monthlyFeeInr: 10.5 }, 'fee'],
    [{ experienceYears: 61 }, 'experience'],
    [{ contactValue: '12345' }, 'contact'],
    [{ availability: [{ day: 9, slots: ['evening'] }] }, 'availability'],
    [{ availability: [{ day: 1, slots: ['night' as never] }] }, 'availability'],
    [{ availability: [{ day: 1, slots: [] }, { day: 1, slots: [] }] }, 'availability'],
  ] as Array<[Partial<TutorDraft>, string]>)('rejects %j (%s)', (over, problem) => {
    expect(validateDraft(draft(over))).toContain(problem);
  });

  it('needs no phone number when the teacher shares no contact', () => {
    expect(validateDraft(draft({ contactMethod: 'none', contactValue: '' }))).toEqual([]);
  });

  it('reads Indian mobile numbers in common forms', () => {
    expect(normalisePhone('98765 43210')).toBe('9876543210');
    expect(normalisePhone('+91 98765-43210')).toBe('9876543210');
    expect(normalisePhone('09876543210')).toBe('9876543210');
    expect(normalisePhone('5876543210')).toBeNull();
    expect(normalisePhone('98765')).toBeNull();
  });

  it('spots phone numbers, e-mail and links in free text', () => {
    expect(looksLikeContactDetails('my number 9 8 7 6 5 4 3')).toBe(true);
    expect(looksLikeContactDetails('class 6, 8 years')).toBe(false);
    expect(looksLikeContactDetails('whatsapp me at a@b')).toBe(true);
    expect(looksLikeContactDetails('I teach classes 6 7 8 9 10')).toBe(true);
    expect(looksLikeContactDetails('Trained at isharaar.org')).toBe(true);
  });

  it('checks a contact request', () => {
    expect(validateRequest(6, 'Can my daughter join the evening batch?')).toEqual([]);
    expect(validateRequest(0, 'hi')).toEqual(['class']);
    expect(validateRequest(6, 'x'.repeat(301))).toEqual(['message']);
    expect(validateRequest(6, 'call 98765 43210')).toEqual(['messageContact']);
  });
});

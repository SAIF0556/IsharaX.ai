import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createTutorsRepo, type TutorsRepo } from '@/data/repositories/tutorsRepo';
import { TeacherScreen } from '@/features/teacher/TeacherScreen';
import { AvailabilityGrid } from '@/features/tutors/AvailabilityGrid';
import { TutorDetailScreen } from '@/features/tutors/TutorDetailScreen';
import { TutorDirectoryScreen } from '@/features/tutors/TutorDirectoryScreen';
import { TutorProfileScreen } from '@/features/tutors/TutorProfileScreen';
import { TutorRequestsScreen } from '@/features/tutors/TutorRequestsScreen';
import { initI18n } from '@/i18n';
import { openTestDb } from '../../test/sqlite';

let mockProfile = { id: 'child', ageBand: 'u18' as 'u18' | '18plus' };
let mockTutors: TutorsRepo;
let mockTeacherRepo: Record<string, jest.Mock> = {};
let mockPinVerify = jest.fn();
let counter = 0;

jest.mock('expo-image', () => ({
  Image: (p: Record<string, unknown>) => require('react').createElement('Image', p),
}));
jest.mock('@/app/session', () => ({
  useCurrentProfile: () => mockProfile,
  useSession: (sel: (s: { language: 'en' }) => unknown) => sel({ language: 'en' }),
}));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: jest.fn() }),
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    tutors: mockTutors,
    teacher: mockTeacherRepo,
    packs: { list: jest.fn().mockResolvedValue([]) },
  }),
}));
jest.mock('@/features/teacher/teacherPin', () => ({
  teacherPinService: () => ({ verify: (...args: unknown[]) => mockPinVerify(...args) }),
}));
const mockHashNewPin = jest.fn();
jest.mock('@/features/pin', () => ({
  pinService: () => ({ hashNewPin: (...args: unknown[]) => mockHashNewPin(...args) }),
}));
jest.mock('@/data/kv/settings', () => ({ settings: { getStudyClass: () => 6 } }));

const admin = { role: 'admin' as const, profileId: 'admin', ageBand: '18plus' as const };

beforeAll(() => initI18n('en'));
beforeEach(async () => {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const profiles = createProfilesRepo(db);
  for (const [id, ageBand] of [['child', 'u18'], ['teacherA', '18plus']] as const) {
    await profiles.create({ id, avatar: 'sun', grade: 6, ageBand, consentBy: ageBand === 'u18' ? 'parent' : 'self', consentAt: 1, consentNotice: 'v', pin: { hash: 'h', salt: 's', iterations: 1 }, now: 1 });
  }
  mockTutors = createTutorsRepo(db, () => `id${++counter}`, Date.now);
  mockTeacherRepo = { get: jest.fn().mockResolvedValue({ profileId: 'teacherA', defaultRegion: 'standard' }) };
  mockPinVerify = jest.fn();
  mockProfile = { id: 'child', ageBand: 'u18' };
});

const props = <T,>(extra: object = {}) => ({ navigation: { navigate: mockNavigate }, route: { params: {} }, ...extra }) as unknown as T;
const mockNavigate = jest.fn();
const settle = () => act(async () => {});

describe('directory (parent)', () => {
  it('lists the sample teachers under a clear demo notice, and narrows them with filters', async () => {
    await render(<TutorDirectoryScreen {...props<ComponentProps<typeof TutorDirectoryScreen>>()} />);
    await settle();
    expect(screen.getByTestId('tutors-demo-banner')).toBeTruthy();
    // The class filter starts on the learner's class (6): all three teach Class 6.
    expect(screen.getAllByText(/Sample Teacher/)).toHaveLength(3);
    await fireEvent.press(screen.getByTestId('filter-class-8'));
    await settle();
    expect(screen.getAllByText(/Sample Teacher/)).toHaveLength(1);
    expect(screen.getByText('Sample Teacher A')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('filter-class-8'));
    await fireEvent.press(screen.getByTestId('filter-taking'));
    await settle();
    expect(screen.queryByText('Sample Teacher C')).toBeNull();
    await fireEvent.press(screen.getByTestId('filter-fee-500'));
    await settle();
    expect(screen.getByText(/No teachers match/)).toBeTruthy();
  });

  it('reads a bare class number chip as "Class 6", and gives each teacher card everything it shows', async () => {
    await render(<TutorDirectoryScreen {...props<ComponentProps<typeof TutorDirectoryScreen>>()} />);
    await settle();
    expect(screen.getByTestId('filter-class-6').props.accessibilityLabel).toBe('Class 6');
    const card = screen.getByTestId('tutor-demo-tutor-1').props.accessibilityLabel as string;
    expect(card).toMatch(/^Sample Teacher A, Sample, /);
    expect(card).toMatch(/Online|In person/);
  });

  it('opens a teacher', async () => {
    await render(<TutorDirectoryScreen {...props<ComponentProps<typeof TutorDirectoryScreen>>()} />);
    await settle();
    await fireEvent.press(screen.getByTestId('tutor-demo-tutor-1'));
    expect(mockNavigate).toHaveBeenCalledWith('TutorDetail', { tutorId: 'demo-tutor-1' });
  });
});

describe('request and answer, end to end', () => {
  it('a teacher builds a profile, it is reviewed, a parent asks, the teacher accepts and the parent gets the contact', async () => {
    // 1. The teacher fills in the profile and sends it for review.
    mockProfile = { id: 'teacherA', ageBand: '18plus' };
    await render(<TutorProfileScreen {...props<ComponentProps<typeof TutorProfileScreen>>()} />);
    await settle();
    expect(screen.getByTestId('tutor-status').props.children.props.children).toBe('Draft. Only you can see it.');
    await fireEvent.changeText(screen.getByTestId('edit-name'), 'Anita Rao');
    await fireEvent.changeText(screen.getByTestId('edit-bio'), 'Call me on 98765 43210');
    await fireEvent.changeText(screen.getByTestId('edit-subjects'), 'Indian Sign Language, Maths');
    await fireEvent.press(screen.getByTestId('edit-class-6'));
    await fireEvent.changeText(screen.getByTestId('edit-fee'), '900');
    await fireEvent.press(screen.getByTestId('slot-0-evening'));
    await fireEvent.press(screen.getByTestId('edit-contact-whatsapp'));
    await fireEvent.changeText(screen.getByTestId('edit-contact-value'), '98765 43210');
    await fireEvent.press(screen.getByTestId('edit-submit'));
    await settle();
    expect(screen.getByTestId('edit-problems')).toBeTruthy();
    expect(screen.getByText(/remove phone numbers/)).toBeTruthy();
    await fireEvent.changeText(screen.getByTestId('edit-bio'), 'I teach ISL to school children.');
    await fireEvent.press(screen.getByTestId('edit-submit'));
    await settle();
    expect(screen.queryByTestId('edit-problems')).toBeNull();
    expect(screen.getByTestId('tutor-status').props.children.props.children).toBe('Waiting for review. Parents cannot see it yet.');
    const mine = await mockTutors.myProfile({ role: 'teacher', profileId: 'teacherA', ageBand: '18plus' });
    expect(mine).toMatchObject({ status: 'pending', contactValue: '9876543210', monthlyFeeInr: 900 });

    // 2. A reviewer verifies it. A parent now finds the teacher and asks to be in touch.
    await mockTutors.setStatus(admin, mine?.id ?? '', 'verified');
    mockProfile = { id: 'child', ageBand: 'u18' };
    await render(<TutorDetailScreen {...props<ComponentProps<typeof TutorDetailScreen>>({ route: { params: { tutorId: mine?.id } } })} />);
    await settle();
    expect(screen.getByText('Anita Rao')).toBeTruthy();
    expect(screen.queryByText(/9876543210/)).toBeNull();
    await fireEvent.changeText(screen.getByTestId('request-message'), 'Call me on 98765 43210');
    await fireEvent.press(screen.getByTestId('request-send'));
    await settle();
    expect(screen.getByTestId('request-problem')).toBeTruthy();
    await fireEvent.changeText(screen.getByTestId('request-message'), 'Can my child join the evening batch?');
    await fireEvent.press(screen.getByTestId('request-send'));
    await settle();
    expect(screen.getByText('Waiting for the teacher')).toBeTruthy();
    expect(screen.queryByTestId('tutor-contact')).toBeNull();

    // 3. The teacher sees the class and the message only, and accepts.
    mockProfile = { id: 'teacherA', ageBand: '18plus' };
    await render(<TutorRequestsScreen {...props<ComponentProps<typeof TutorRequestsScreen>>()} />);
    await settle();
    expect(screen.getByText('Class 6 learner')).toBeTruthy();
    expect(screen.getByText('Can my child join the evening batch?')).toBeTruthy();
    const pending = (await mockTutors.listRequestsForMe({ role: 'teacher', profileId: 'teacherA', ageBand: '18plus' }))[0];
    await fireEvent.press(screen.getByTestId(`accept-${pending?.id}`));
    await settle();
    expect(screen.queryByTestId(`accept-${pending?.id}`)).toBeNull();

    // 4. The parent now sees the contact the teacher chose.
    mockProfile = { id: 'child', ageBand: 'u18' };
    await render(<TutorDetailScreen {...props<ComponentProps<typeof TutorDetailScreen>>({ route: { params: { tutorId: mine?.id } } })} />);
    await settle();
    expect(screen.getAllByTestId('tutor-contact').at(-1)?.props.children).toBe('WhatsApp: 9876543210');
    // TalkBack says what the button shows (it used to say "Call" for WhatsApp).
    expect(screen.getAllByTestId('tutor-contact-open').at(-1)?.props.accessibilityLabel).toBe('WhatsApp');
  });

  it('keeps a profile under 18 out of tutor mode', async () => {
    await render(<TutorProfileScreen {...props<ComponentProps<typeof TutorProfileScreen>>()} />);
    await settle();
    expect(screen.getByText('Tutor mode is for adults (18+).')).toBeTruthy();
    expect(screen.queryByTestId('edit-name')).toBeNull();
    await render(<TutorRequestsScreen {...props<ComponentProps<typeof TutorRequestsScreen>>()} />);
    await settle();
    expect(screen.getAllByText('Tutor mode is for adults (18+).').length).toBeGreaterThan(0);
  });

  it('keeps request tutor name visible even when the directory class filter hides that tutor', async () => {
    const actor = { role: 'parent' as const, profileId: 'child', ageBand: 'u18' as const };
    await mockTutors.seedDemo();
    const req = await mockTutors.createRequest(actor, { tutorId: 'demo-tutor-2', childClass: 6, message: 'Hello' });

    await render(<TutorDirectoryScreen {...props<ComponentProps<typeof TutorDirectoryScreen>>()} />);
    await settle();
    await fireEvent.press(screen.getByTestId('filter-class-8'));
    await settle();

    const row = screen.getByTestId(`my-request-${req.id}`);
    expect(row).toBeTruthy();
    expect(screen.getByText('Sample Teacher B')).toBeTruthy();
  });

  it('disables request send when tutor does not teach the study class until a chip is chosen', async () => {
    mockProfile = { id: 'teacherA', ageBand: '18plus' };
    const teacherActor = { role: 'teacher' as const, profileId: 'teacherA', ageBand: '18plus' as const };
    await mockTutors.saveMyProfile(teacherActor, {
      displayName: 'Primary Tutor',
      bio: 'Classes one to three.',
      subjects: ['ISL'],
      classes: [1, 2, 3],
      mode: 'online',
      city: '',
      monthlyFeeInr: 0,
      experienceYears: 2,
      availability: [{ day: 0, slots: ['morning'] }],
      accepting: true,
      contactMethod: 'phone',
      contactValue: '9876543210',
    });
    const mine = await mockTutors.submitForReview(teacherActor);
    await mockTutors.setStatus(admin, mine.id, 'verified');

    mockProfile = { id: 'child', ageBand: 'u18' };
    await render(<TutorDetailScreen {...props<ComponentProps<typeof TutorDetailScreen>>({ route: { params: { tutorId: mine.id } } })} />);
    await settle();

    expect(screen.getByTestId('request-send').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('request-class-2'));
    expect(screen.getByTestId('request-send').props.accessibilityState.disabled).toBe(false);
  });

  it('handles stale request responses without unhandled rejections and re-enables Teacher PIN pad on verify failure', async () => {
    mockProfile = { id: 'teacherA', ageBand: '18plus' };
    const teacherActor = { role: 'teacher' as const, profileId: 'teacherA', ageBand: '18plus' as const };
    await mockTutors.saveMyProfile(teacherActor, {
      displayName: 'Stale Guard Tutor',
      bio: 'Teaches ISL.',
      subjects: ['ISL'],
      classes: [6],
      mode: 'online',
      city: '',
      monthlyFeeInr: 0,
      experienceYears: 2,
      availability: [{ day: 0, slots: ['morning'] }],
      accepting: true,
      contactMethod: 'phone',
      contactValue: '9876543210',
    });
    const mine = await mockTutors.submitForReview(teacherActor);
    await mockTutors.setStatus(admin, mine.id, 'verified');
    const req = await mockTutors.createRequest(
      { role: 'parent', profileId: 'child', ageBand: 'u18' },
      { tutorId: mine.id, childClass: 6, message: 'Please connect' },
    );

    await render(<TutorRequestsScreen {...props<ComponentProps<typeof TutorRequestsScreen>>()} />);
    await settle();
    const acceptBtn = screen.getByTestId(`accept-${req.id}`);
    // Double-press before reload removes the button so the second call hits InvalidInputError cleanly.
    await act(async () => {
      fireEvent.press(acceptBtn);
      fireEvent.press(acceptBtn);
    });
    await settle();
    expect(screen.queryByTestId(`accept-${req.id}`)).toBeNull();

    // TeacherScreen PinStep re-enables digits when verify rejects.
    mockPinVerify.mockRejectedValueOnce(new Error('db failure'));
    await render(<TeacherScreen {...props<ComponentProps<typeof TeacherScreen>>()} />);
    await settle();
    for (const d of ['1', '2', '3', '4']) {
      await fireEvent.press(screen.getByLabelText(`Number ${d}`));
    }
    await fireEvent.press(screen.getByLabelText('Done'));
    await settle();
    expect(screen.getByLabelText('Number 1').props.accessibilityState.disabled).toBe(false);
  });

  it('starts teacher mode from the keypad tick as well as the button (the tick used to do nothing)', async () => {
    mockProfile = { id: 'teacherA', ageBand: '18plus' };
    mockTeacherRepo = { get: jest.fn().mockResolvedValue(null), create: jest.fn().mockResolvedValue(undefined) };
    mockHashNewPin.mockResolvedValue({ hash: 'h', salt: 's', iterations: 1 });
    await render(<TeacherScreen {...props<ComponentProps<typeof TeacherScreen>>()} />);
    await settle();
    for (const d of ['2', '4', '6', '8']) {
      await fireEvent.press(screen.getByLabelText(`Number ${d}`));
    }
    await fireEvent.press(screen.getByLabelText('Done'));
    await settle();
    expect(mockHashNewPin).toHaveBeenCalledWith('2468');
    expect(mockTeacherRepo.create).toHaveBeenCalledWith('teacherA', { hash: 'h', salt: 's', iterations: 1 }, 'Class 6');
  });

  it('marks busy availability slots non-accessible in read-only mode and uses >=48dp editable slots', async () => {
    const view = await render(<AvailabilityGrid value={[{ day: 0, slots: ['morning'] }]} />);
    expect(screen.getByTestId('slot-0-morning').props.accessible).toBe(true);
    expect(screen.getByTestId('slot-0-evening').props.accessible).toBe(false);

    await view.rerender(<AvailabilityGrid value={[{ day: 0, slots: ['morning'] }]} onToggle={jest.fn()} />);
    const styleProp = screen.getByTestId('slot-0-morning').props.style as Array<{ minHeight?: number }>;
    expect(styleProp.find(s => typeof s?.minHeight === 'number')?.minHeight).toBeGreaterThanOrEqual(48);
  });
});

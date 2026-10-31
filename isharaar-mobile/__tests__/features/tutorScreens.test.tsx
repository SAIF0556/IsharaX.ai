import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createTutorsRepo, type TutorsRepo } from '@/data/repositories/tutorsRepo';
import { TutorDetailScreen } from '@/features/tutors/TutorDetailScreen';
import { TutorDirectoryScreen } from '@/features/tutors/TutorDirectoryScreen';
import { TutorProfileScreen } from '@/features/tutors/TutorProfileScreen';
import { TutorRequestsScreen } from '@/features/tutors/TutorRequestsScreen';
import { initI18n } from '@/i18n';
import { openTestDb } from '../../test/sqlite';

let mockProfile = { id: 'child', ageBand: 'u18' as 'u18' | '18plus' };
let mockTutors: TutorsRepo;
let counter = 0;

jest.mock('@/app/session', () => ({ useCurrentProfile: () => mockProfile }));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: jest.fn() }),
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/data/repositories', () => ({ repos: () => ({ tutors: mockTutors }) }));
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
});

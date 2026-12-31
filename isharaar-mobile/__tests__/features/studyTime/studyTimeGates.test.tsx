import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Linking } from 'react-native';
import { useSession } from '@/app/session';
import { settings, type StudySession } from '@/data/kv/settings';
import { HomeScreen } from '@/features/home/HomeScreen';
import { ProfilePickerScreen } from '@/features/profiles/ProfilePickerScreen';
import { ReceiveAssignmentScreen } from '@/features/teacher/ReceiveAssignmentScreen';
import { initI18n } from '@/i18n';
import { canShare } from '@/lib/share';

const mockNavigation = { navigate: jest.fn(), dispatch: jest.fn(), replace: jest.fn(), goBack: jest.fn() };
const mockCurrent = jest.fn();
const mockEnd = jest.fn();
const mockExpectLeave = jest.fn();
const mockCheck = jest.fn();
const mockTouch = jest.fn();
const mockList = jest.fn();
const mockRequestPermission = jest.fn();
let mockStatus = 'not-determined';

jest.mock('@react-navigation/native', () => ({
  CommonActions: { reset: (state: unknown) => state },
  useNavigation: () => mockNavigation,
  useIsFocused: () => true,
  useFocusEffect: (cb: () => void) => require('react').useEffect(cb, [cb]),
}));
jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({
    current: mockCurrent,
    end: mockEnd,
    expectLeave: mockExpectLeave,
    subscribe: () => () => {},
  }),
  grownUpGate: () => ({ check: mockCheck, clearSessionPin: jest.fn() }),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ profiles: { list: mockList, touch: mockTouch } }),
}));
jest.mock('react-native-vision-camera', () => ({
  Camera: () => null,
  useCameraPermission: () => ({ hasPermission: false, requestPermission: mockRequestPermission, status: mockStatus }),
  useObjectOutput: () => ({}),
}));
jest.mock('expo-image', () => ({ Image: () => null }));
jest.mock('@/design/components/Logo', () => ({ Logo: () => null }));
jest.mock('@/features/books/BooksPane', () => ({ BooksPane: () => null }));
jest.mock('@/features/books/booksNative', () => ({ booksNative: {} }));
jest.mock('@/features/books/SignPopup', () => ({ SignPopup: () => null }));
jest.mock('@/features/browse/BrowsePane', () => ({ BrowsePane: () => null }));
jest.mock('@/features/journal/MyWordsPane', () => ({ MyWordsPane: () => null }));
jest.mock('@/features/play/PlayPane', () => ({ PlayPane: () => null }));
jest.mock('@/features/scanner/ScanPane', () => ({ ScanPane: () => null }));
jest.mock('@/features/study/useStudyScope', () => ({ useStudyScope: () => ({ scope: null }) }));

const learners = [
  { id: 'p1', avatar: 'a1', role: 'child' },
  { id: 'p2', avatar: 'a2', role: 'child' },
];

const session = (profileId: string): StudySession => ({
  profileId,
  startedAt: Date.now(),
  endsAt: Date.now() + 30 * 60_000,
  lockRequested: false,
  pinned: false,
  buzzCount: 0,
});

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.clearAllMocks();
  mockStatus = 'not-determined';
  mockCurrent.mockReturnValue(null);
  mockEnd.mockResolvedValue(undefined);
  mockCheck.mockResolvedValue('failed');
  mockTouch.mockResolvedValue(undefined);
  mockList.mockResolvedValue(learners);
  mockRequestPermission.mockResolvedValue(false);
  useSession.setState({ profile: learners[0] as never });
});

afterEach(() => {
  settings.setShareEnabled(false);
  settings.setStudySession(null);
  jest.restoreAllMocks();
});

const renderPicker = async () => {
  await render(<ProfilePickerScreen navigation={mockNavigation as never} route={{ key: 'p', name: 'ProfilePicker' }} />);
  await act(async () => {});
};

describe('study time gates', () => {
  it('canShare is false during study time even with sharing on', () => {
    settings.setShareEnabled(true);
    settings.setStudySession(session('p1'));
    expect(canShare()).toBe(false);
    settings.setStudySession({ ...session('p1'), endsAt: Date.now() - 1 });
    expect(canShare()).toBe(true);
  });

  it('picker opens the study learner on a cold start during study time', async () => {
    mockCurrent.mockReturnValue(session('p2'));
    await renderPicker();
    expect(mockTouch).toHaveBeenCalledTimes(1);
    expect(mockTouch).toHaveBeenCalledWith('p2', expect.any(Number));
    expect(useSession.getState().profile).toEqual(learners[1]);
    expect(mockNavigation.dispatch).toHaveBeenCalledWith({ index: 0, routes: [{ name: 'Home' }] });
    expect(mockEnd).not.toHaveBeenCalled();
  });

  it('picker ends study time when its learner no longer exists', async () => {
    mockCurrent.mockReturnValue(session('gone'));
    await renderPicker();
    expect(mockEnd).toHaveBeenCalledWith('grown-up');
    expect(mockTouch).not.toHaveBeenCalled();
  });

  it('picker waits for a tap when no study time runs', async () => {
    await renderPicker();
    expect(mockTouch).not.toHaveBeenCalled();
    expect(mockNavigation.dispatch).not.toHaveBeenCalled();
  });

  it('picker + asks for the grown-up check during study time', async () => {
    await renderPicker();
    mockCurrent.mockReturnValue(session('p1'));
    await fireEvent.press(screen.getByTestId('profile-add'));
    expect(mockCheck).toHaveBeenCalledTimes(1);
    expect(mockNavigation.navigate).not.toHaveBeenCalled();
    expect(mockEnd).not.toHaveBeenCalled();
  });

  it('picker + goes straight to adding a learner with study time off', async () => {
    await renderPicker();
    await fireEvent.press(screen.getByTestId('profile-add'));
    expect(mockCheck).not.toHaveBeenCalled();
    expect(mockNavigation.navigate).toHaveBeenCalledWith('RoleChoice');
  });

  it('home switch learner and parent area ask for the grown-up check during study time', async () => {
    mockCurrent.mockReturnValue(session('p1'));
    await render(<HomeScreen navigation={mockNavigation as never} route={{ key: 'h', name: 'Home' }} />);
    await fireEvent.press(screen.getByTestId('home-switch-learner'));
    await fireEvent.press(screen.getByTestId('home-parent'));
    expect(mockCheck).toHaveBeenCalledTimes(2);
    expect(mockNavigation.navigate).not.toHaveBeenCalled();
    expect(mockNavigation.dispatch).not.toHaveBeenCalled();
    expect(useSession.getState().profile).toEqual(learners[0]);
  });

  it('assignment camera request stays in the app during study time', async () => {
    const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);
    mockCurrent.mockReturnValue(session('p1'));
    await render(<ReceiveAssignmentScreen navigation={mockNavigation as never} route={{ key: 'a', name: 'ScanAssignment' }} />);
    await fireEvent.press(screen.getByLabelText('Allow camera'));
    expect(mockExpectLeave).toHaveBeenCalledTimes(1);
    expect(mockExpectLeave.mock.invocationCallOrder[0]!).toBeLessThan(mockRequestPermission.mock.invocationCallOrder[0]!);
    expect(openSettings).not.toHaveBeenCalled();
  });

  it.each(['denied', 'restricted'])('assignment hides Allow camera during study time when permission is %s', async status => {
    mockStatus = status;
    mockCurrent.mockReturnValue(session('p1'));
    await render(<ReceiveAssignmentScreen navigation={mockNavigation as never} route={{ key: 'a', name: 'ScanAssignment' }} />);
    expect(screen.queryByLabelText('Allow camera')).toBeNull();
  });
});

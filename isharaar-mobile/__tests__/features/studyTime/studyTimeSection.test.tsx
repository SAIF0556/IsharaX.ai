import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { useToast } from '@/design/components/Toast';
import { StudyTimeSection } from '@/features/parent/StudyTimeSection';
import { initI18n } from '@/i18n';
import { log } from '@/lib/logger';

type Session = { endsAt: number } | null;

let mockSession: Session = null;
let mockSecure = true;
let mockListener: (() => void) | undefined;
const mockUnsubscribe = jest.fn();
const mockDispatch = jest.fn();
const mockStart = jest.fn();
const mockEnd = jest.fn();
const mockSetPin = jest.fn();
const mockClearPin = jest.fn();
const mockCheckExpiry = jest.fn();

jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({
    start: mockStart,
    end: mockEnd,
    checkExpiry: mockCheckExpiry,
    current: () => mockSession,
    subscribe: (listener: () => void) => {
      mockListener = listener;
      return mockUnsubscribe;
    },
  }),
  grownUpGate: () => ({ setSessionPin: mockSetPin, clearSessionPin: mockClearPin }),
}));
jest.mock('@/design/icons/avatars', () => ({
  Avatar: ({ id }: { id: string }) => {
    const { View } = require('react-native');
    return <View testID={`avatar-${id}`} />;
  },
}));
jest.mock('@/lib/focus', () => ({ focusDevice: { isDeviceSecure: () => mockSecure } }));
jest.mock('@react-navigation/native', () => ({
  CommonActions: { reset: (state: unknown) => ({ type: 'RESET', payload: state }) },
  useNavigation: () => ({ dispatch: mockDispatch }),
}));
jest.mock('@/app/session', () => ({
  useSession: (sel: (s: { profile: { id: string; avatar: string }; language: 'en' }) => unknown) =>
    sel({ profile: { id: 'p1', avatar: 'girl1' }, language: 'en' }),
}));

const HOME = { type: 'RESET', payload: { index: 0, routes: [{ name: 'Home' }] } };
const toast = () => useToast.getState().current?.message;

async function typePin(pin: string) {
  for (const digit of pin) {
    await fireEvent.press(screen.getByLabelText(`Number ${digit}`));
  }
  await fireEvent.press(screen.getByLabelText('Done'));
}

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.clearAllMocks();
  mockSession = null;
  mockSecure = true;
  mockListener = undefined;
  mockCheckExpiry.mockResolvedValue(false);
  mockStart.mockResolvedValue({ buzz: 'on', lock: 'off' });
  mockEnd.mockImplementation(async () => {
    mockSession = null;
    mockListener?.();
  });
  useToast.setState({ current: null });
});

describe('StudyTimeSection', () => {
  it('preselects 30 minutes and starts with the chosen length', async () => {
    await render(<StudyTimeSection />);
    expect(screen.getByText('Keep this learner in IsharaX.ai for a while.')).toBeTruthy();
    expect(screen.getByTestId('study-length-30').props.accessibilityState.selected).toBe(true);
    expect(screen.getByTestId('study-lock').props.accessibilityState.selected).toBe(false);

    await fireEvent.press(screen.getByTestId('study-length-45'));
    await fireEvent.press(screen.getByTestId('study-start'));

    expect(mockStart).toHaveBeenCalledWith({ profileId: 'p1', minutes: 45, lock: false });
    expect(mockSetPin).not.toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalledWith(HOME);
    expect(toast()).toBeUndefined();
  });

  it('insecure phone asks for a PIN twice before starting, and a mismatch restarts', async () => {
    mockSecure = false;
    await render(<StudyTimeSection />);
    await fireEvent.press(screen.getByTestId('study-start'));
    expect(screen.getByText('Choose a 4-digit PIN to end study time early.')).toBeTruthy();

    await typePin('1234');
    expect(screen.getByText('Type the same PIN again.')).toBeTruthy();
    await typePin('1235');
    expect(screen.getByText('The PINs did not match. Try again.')).toBeTruthy();
    expect(screen.getByText('Choose a 4-digit PIN to end study time early.')).toBeTruthy();
    expect(mockStart).not.toHaveBeenCalled();

    await typePin('4321');
    await typePin('4321');
    expect(mockSetPin).toHaveBeenCalledWith('4321');
    expect(mockStart).toHaveBeenCalledWith({ profileId: 'p1', minutes: 30, lock: false });
    expect(mockDispatch).toHaveBeenCalledWith(HOME);
  });

  it('shows buzzOff when permission is refused', async () => {
    mockStart.mockResolvedValue({ buzz: 'permission-denied', lock: 'off' });
    await render(<StudyTimeSection />);
    await fireEvent.press(screen.getByTestId('study-start'));

    expect(toast()).toBe('Study time started. Notifications are off, so the phone will not buzz.');
    expect(mockDispatch).toHaveBeenCalledWith(HOME);
  });

  it('says both things once when neither the buzz nor the lock took', async () => {
    mockStart.mockResolvedValue({ buzz: 'permission-denied', lock: 'not-pinned' });
    await render(<StudyTimeSection />);
    await fireEvent.press(screen.getByTestId('study-lock'));
    await fireEvent.press(screen.getByTestId('study-start'));

    expect(toast()).toBe('Study time started. The buzz is off and the phone is not locked.');
  });

  it.each([
    [{ buzz: 'permission-denied', lock: 'off' }],
    [{ buzz: 'on', lock: 'not-pinned' }],
    [{ buzz: 'permission-denied', lock: 'not-pinned' }],
  ])('keeps the note %o on screen long enough to read', async result => {
    mockStart.mockResolvedValue(result);
    await render(<StudyTimeSection />);
    await fireEvent.press(screen.getByTestId('study-start'));

    expect(useToast.getState().current?.durationMs).toBeGreaterThanOrEqual(6_000);
  });

  it('checks for an expired study time before the PIN step and before saving the PIN', async () => {
    mockSecure = false;
    await render(<StudyTimeSection />);
    await fireEvent.press(screen.getByTestId('study-start'));
    expect(mockCheckExpiry).toHaveBeenCalledTimes(1);

    await typePin('1234');
    await typePin('1234');

    expect(mockCheckExpiry).toHaveBeenCalledTimes(2);
    expect(mockCheckExpiry.mock.invocationCallOrder[1]!).toBeLessThan(mockSetPin.mock.invocationCallOrder[0]!);
  });

  it('shows the current learner beside the intro', async () => {
    await render(<StudyTimeSection />);
    expect(screen.getByTestId('avatar-girl1')).toBeTruthy();
  });

  it('active study time shows time left and End, which ends it', async () => {
    mockSession = { endsAt: Date.now() + 20 * 60_000 };
    await render(<StudyTimeSection />);
    expect(screen.getByText('Study time: 20 min left')).toBeTruthy();
    expect(screen.queryByTestId('study-start')).toBeNull();

    await fireEvent.press(screen.getByTestId('study-end'));

    expect(mockEnd).toHaveBeenCalledWith('grown-up');
    expect(mockClearPin).toHaveBeenCalled();
    expect(screen.getByTestId('study-start')).toBeTruthy();
  });

  it('explains the lock, waits for the phone question, and says when the lock did not take', async () => {
    mockSecure = false;
    let finish: (r: unknown) => void = () => {};
    mockStart.mockReturnValue(new Promise(resolve => (finish = resolve)));
    await render(<StudyTimeSection />);
    expect(screen.queryByText(/Pin this app/)).toBeNull();

    await fireEvent.press(screen.getByTestId('study-lock'));
    expect(screen.getByText(/Pin this app/)).toBeTruthy();
    expect(screen.getByText(/this lock is stronger/)).toBeTruthy();

    await fireEvent.press(screen.getByTestId('study-start'));
    await typePin('1234');
    await typePin('1234');
    expect(mockStart).toHaveBeenCalledWith({ profileId: 'p1', minutes: 30, lock: true });
    expect(screen.getByText("Waiting for the phone's question…")).toBeTruthy();
    expect(mockDispatch).not.toHaveBeenCalled();

    await act(async () => finish({ buzz: 'on', lock: 'not-pinned' }));
    expect(toast()).toBe('Study time started without the lock.');
    expect(mockDispatch).toHaveBeenCalledWith(HOME);
  });

  it('tells the parent when starting fails', async () => {
    const spy = jest.spyOn(log, 'error').mockImplementation(() => {});
    mockStart.mockRejectedValue(new Error('boom'));
    await render(<StudyTimeSection />);
    await fireEvent.press(screen.getByTestId('study-start'));

    expect(spy).toHaveBeenCalledWith('studyTime.start_failed', expect.anything());
    expect(toast()).toBe('Try again');
    expect(mockDispatch).not.toHaveBeenCalled();
    expect(screen.getByTestId('study-start')).toBeTruthy();
    spy.mockRestore();
  });

  it('follows study time changes and the clock until unmounted', async () => {
    jest.useFakeTimers();
    const view = await render(<StudyTimeSection />);
    mockSession = { endsAt: Date.now() + 2 * 60_000 };
    await act(async () => mockListener?.());
    expect(screen.getByText('Study time: 2 min left')).toBeTruthy();

    await act(async () => {
      jest.advanceTimersByTime(90_000);
    });
    expect(screen.getByText('Study time: 1 min left')).toBeTruthy();

    await view.unmount();
    expect(mockUnsubscribe).toHaveBeenCalled();
    jest.useRealTimers();
  });
});

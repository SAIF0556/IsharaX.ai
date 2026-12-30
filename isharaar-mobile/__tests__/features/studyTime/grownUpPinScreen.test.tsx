import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { GrownUpPinScreen } from '@/features/studyTime/GrownUpPinScreen';
import type { GuardedAction } from '@/features/studyTime/grownUpGate';
import { initI18n } from '@/i18n';

const mockVerifyPin = jest.fn();
const mockEnd = jest.fn().mockResolvedValue(undefined);
const mockClearSessionPin = jest.fn();
const mockSetProfile = jest.fn();
const mockResetDraft = jest.fn();

jest.mock('@react-navigation/native', () => ({
  CommonActions: { reset: (state: unknown) => ({ type: 'RESET', payload: state }) },
  useNavigation: () => ({ goBack: jest.fn() }),
}));
jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({ end: mockEnd }),
  grownUpGate: () => ({ verifyPin: mockVerifyPin, clearSessionPin: mockClearSessionPin }),
}));
jest.mock('@/app/session', () => ({
  useSession: { getState: () => ({ setProfile: mockSetProfile }) },
}));
jest.mock('@/features/profiles/draft', () => ({
  useProfileDraft: { getState: () => ({ reset: mockResetDraft }) },
}));
jest.mock('@/lib/haptics', () => ({ haptic: jest.fn() }));

const RESET_TO_PICKER = { type: 'RESET', payload: { index: 0, routes: [{ name: 'ProfilePicker' }] } };

beforeAll(() => initI18n('en'));
beforeEach(() => jest.clearAllMocks());

async function open(then: GuardedAction) {
  const navigation = { navigate: jest.fn(), dispatch: jest.fn(), goBack: jest.fn() };
  await render(
    <GrownUpPinScreen
      navigation={navigation as never}
      route={{ key: 'g1', name: 'GrownUpPin', params: { then } }}
    />,
  );
  return navigation;
}

async function type(pin: string) {
  for (const digit of pin) {
    await fireEvent.press(screen.getByLabelText(`Number ${digit}`));
  }
  await fireEvent.press(screen.getByLabelText('Done'));
}

describe('GrownUpPinScreen', () => {
  it('right PIN performs the guarded action; wrong PIN shows pinWrong', async () => {
    const navigation = await open('ParentArea');

    mockVerifyPin.mockReturnValueOnce({ ok: false, lockedUntil: 0 });
    await type('0000');
    expect(screen.getByTestId('grown-up-pin-message')).toHaveTextContent('That PIN is not right.', { exact: false });
    expect(navigation.navigate).not.toHaveBeenCalled();

    mockVerifyPin.mockReturnValueOnce({ ok: true });
    await type('1234');
    expect(mockVerifyPin).toHaveBeenLastCalledWith('1234');
    // The PIN screen leaves the stack, so Back from the Parent area does not return to it.
    expect(navigation.goBack).toHaveBeenCalled();
    expect(navigation.navigate).toHaveBeenCalledWith('ParentArea');
    expect(mockEnd).not.toHaveBeenCalled();
    expect(mockClearSessionPin).not.toHaveBeenCalled();
  });

  it('shows when a lockout ends', async () => {
    await open('ParentArea');
    mockVerifyPin.mockReturnValueOnce({ ok: false, lockedUntil: new Date(2026, 11, 30, 9, 5).getTime() });
    await type('0000');
    expect(screen.getByTestId('grown-up-pin-message')).toHaveTextContent('09:05', { exact: false });
  });

  it('SwitchLearner ends study time and resets to the profile picker', async () => {
    const navigation = await open('SwitchLearner');
    mockVerifyPin.mockReturnValueOnce({ ok: true });
    await type('1234');
    expect(mockEnd).toHaveBeenCalledWith('grown-up');
    expect(mockClearSessionPin).toHaveBeenCalled();
    expect(mockSetProfile).toHaveBeenCalledWith(null);
    expect(navigation.dispatch).toHaveBeenCalledWith(RESET_TO_PICKER);
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('AddLearner also resets the draft and goes to RoleChoice', async () => {
    const navigation = await open('AddLearner');
    mockVerifyPin.mockReturnValueOnce({ ok: true });
    await type('1234');
    expect(mockEnd).toHaveBeenCalledWith('grown-up');
    expect(mockClearSessionPin).toHaveBeenCalled();
    expect(navigation.dispatch).toHaveBeenCalledWith(RESET_TO_PICKER);
    expect(mockResetDraft).toHaveBeenCalled();
    expect(navigation.navigate).toHaveBeenCalledWith('RoleChoice');
  });
});

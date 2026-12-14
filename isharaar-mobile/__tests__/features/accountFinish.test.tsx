import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Pressable } from 'react-native';
import { useProfileDraft } from '@/features/profiles/draft';
import { useFinishProfile } from '@/features/profiles/useFinishProfile';
import { initI18n } from '@/i18n';

const mockDispatch = jest.fn();
const mockCreate = jest.fn();
const mockSync = jest.fn();
const mockForgetPin = jest.fn();
const calls: string[] = [];
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    dispatch: (...a: unknown[]) => {
      calls.push('navigate');
      mockDispatch(...a);
    },
  }),
  CommonActions: { reset: (state: unknown) => ({ type: 'RESET', state }) },
}));
jest.mock('@/app/session', () => ({ useSession: (select: (s: { setProfile: unknown }) => unknown) => select({ setProfile: jest.fn() }) }));
jest.mock('@/data/repositories', () => ({ repos: () => ({ profiles: {} }) }));
jest.mock('@/data/kv/settings', () => ({ settings: { marker: 'settings' } }));
jest.mock('@/features/profiles/createProfile', () => ({ createProfileFromDraft: (...a: unknown[]) => mockCreate(...a) }));
jest.mock('@/features/online/account', () => ({
  ACCOUNT_API_CONFIGURED: true,
  account: () => ({ marker: 'account', forgetPin: () => mockForgetPin() }),
}));
jest.mock('@/features/online/account/onboardingSync', () => ({ syncAfterConsent: (...a: unknown[]) => mockSync(...a) }));

function Harness() {
  const { finish } = useFinishProfile();
  return <Pressable testID="finish" accessibilityRole="button" accessibilityLabel="finish" onPress={finish} />;
}

const press = async () => {
  await render(<Harness />);
  await act(async () => {
    fireEvent.press(screen.getByTestId('finish'));
  });
};

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  calls.length = 0;
  useProfileDraft.getState().reset();
  mockCreate.mockResolvedValue({ id: 'p1', ageBand: 'u18', avatar: 'boy1' });
  mockSync.mockImplementation(async () => {
    calls.push('sync');
    return 'synced';
  });
});

describe('finishing the profile with the account server on', () => {
  it('tells the server about the learner before moving on, using the role the draft had', async () => {
    useProfileDraft.getState().update({ role: 'parent', avatar: 'boy1', ageAnswer: 'u18' });
    await press();
    expect(mockSync).toHaveBeenCalledWith(
      { account: { marker: 'account', forgetPin: expect.any(Function) }, settings: { marker: 'settings' } },
      { role: 'parent', profile: { id: 'p1', ageBand: 'u18', avatar: 'boy1' } },
    );
    expect(mockForgetPin).not.toHaveBeenCalled();
    expect(calls).toEqual(['sync', 'navigate']);
  });

  it('moves on all the same when the server could not be told', async () => {
    mockSync.mockResolvedValue('failed');
    useProfileDraft.getState().update({ role: 'parent', avatar: 'boy1', ageAnswer: 'u18' });
    await press();
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'RESET', state: { index: 0, routes: [{ name: 'Personalise' }] } });
  });

  it('passes a teacher through too, forgets the PIN, and sends them to their teacher profile', async () => {
    useProfileDraft.getState().update({ role: 'teacher', avatar: 'girl1', ageAnswer: '18plus' });
    await press();
    expect(mockSync).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ role: 'teacher' }));
    expect(mockForgetPin).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'RESET', state: { index: 1, routes: [{ name: 'Home' }, { name: 'TutorProfile' }] } });
  });
});

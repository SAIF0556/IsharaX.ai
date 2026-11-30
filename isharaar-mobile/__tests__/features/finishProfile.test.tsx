import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Pressable, Text } from 'react-native';
import { ProfileLimitError } from '@/data/repositories/profilesRepo';
import { useProfileDraft } from '@/features/profiles/draft';
import { useFinishProfile } from '@/features/profiles/useFinishProfile';
import { initI18n } from '@/i18n';

const mockDispatch = jest.fn();
const mockSetProfile = jest.fn();
const mockCreate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ dispatch: mockDispatch }),
  CommonActions: { reset: (state: unknown) => ({ type: 'RESET', state }) },
}));
jest.mock('@/app/session', () => ({ useSession: (select: (s: { setProfile: unknown }) => unknown) => select({ setProfile: mockSetProfile }) }));
jest.mock('@/data/repositories', () => ({ repos: () => ({ profiles: {} }) }));
jest.mock('@/features/profiles/createProfile', () => ({ createProfileFromDraft: (...args: unknown[]) => mockCreate(...args) }));

function Harness() {
  const { finish, busy, message } = useFinishProfile();
  return (
    <>
      <Pressable testID="finish" accessibilityRole="button" accessibilityLabel="finish" onPress={finish} />
      <Text testID="busy">{String(busy)}</Text>
      <Text testID="message">{message ?? ''}</Text>
    </>
  );
}

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  useProfileDraft.getState().reset();
  mockCreate.mockResolvedValue({ id: 'p1', ageBand: 'u18' });
});

describe('useFinishProfile (the consent step creates the profile; there is no PIN step)', () => {
  it('creates the profile without a PIN, makes it current and goes on to the personalise questions', async () => {
    useProfileDraft.getState().update({ role: 'student', avatar: 'boy1', ageAnswer: 'u18' });
    await render(<Harness />);
    await act(async () => {
      fireEvent.press(screen.getByTestId('finish'));
    });
    expect(mockCreate).toHaveBeenCalledWith(expect.objectContaining({ avatar: 'boy1' }), null, expect.anything());
    expect(mockSetProfile).toHaveBeenCalledWith({ id: 'p1', ageBand: 'u18' });
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'RESET', state: { index: 0, routes: [{ name: 'Personalise' }] } });
    expect(useProfileDraft.getState().draft).toEqual({});
  });

  it('sends a teacher to write their teacher profile, with Home behind it', async () => {
    useProfileDraft.getState().update({ role: 'teacher', avatar: 'girl1', ageAnswer: '18plus' });
    await render(<Harness />);
    await act(async () => {
      fireEvent.press(screen.getByTestId('finish'));
    });
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'RESET', state: { index: 1, routes: [{ name: 'Home' }, { name: 'TutorProfile' }] } });
  });

  it('says when the phone is full of profiles, and stays on the consent step', async () => {
    mockCreate.mockRejectedValue(new ProfileLimitError());
    useProfileDraft.getState().update({ avatar: 'boy1', ageAnswer: 'u18' });
    await render(<Harness />);
    await act(async () => {
      fireEvent.press(screen.getByTestId('finish'));
    });
    expect(screen.getByTestId('message').props.children).toBe('This phone already has 4 learners.');
    expect(screen.getByTestId('busy').props.children).toBe('false');
    expect(mockDispatch).not.toHaveBeenCalled();
    // The draft is kept so the person can try again.
    expect(useProfileDraft.getState().draft.avatar).toBe('boy1');
  });
});

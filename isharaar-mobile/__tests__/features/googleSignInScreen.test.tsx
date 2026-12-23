import { fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { SignInScreen } from '@/features/onboarding/SignInScreen';
import { useProfileDraft } from '@/features/profiles/draft';
import { initI18n } from '@/i18n';

const mockSignIn = jest.fn();
const mockSwitchAccount = jest.fn();
let mockAccount: { id: string; email: string } | null = null;
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ goBack: jest.fn() }) }));
jest.mock('@/features/online/account', () => ({
  ACCOUNT_API_CONFIGURED: false,
  account: jest.fn(),
  AccountError: class extends Error {},
}));
jest.mock('@/features/auth', () => ({
  GOOGLE_SIGN_IN_CONFIGURED: true,
  googleAuth: () => ({ current: () => mockAccount, signIn: mockSignIn, switchAccount: mockSwitchAccount }),
}));

const screenProps = (navigate: jest.Mock, params: object) => ({ navigation: { navigate }, route: { params } }) as unknown as ComponentProps<typeof SignInScreen>;

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  mockAccount = null;
  useProfileDraft.getState().reset();
});

describe('the sign-in screen once Google is set up', () => {
  it('goes on when Google signs the parent in', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockSignIn.mockResolvedValue('signed-in');
    const navigate = jest.fn();
    await render(<SignInScreen {...screenProps(navigate, { next: 'ParentDetails', afterDetails: 'CreateAvatar' })} />);
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    expect(navigate).toHaveBeenCalledWith('ParentDetails', { next: 'CreateAvatar' });
  });

  it('stays put when the picker is closed, and says so when sign-in fails', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    const navigate = jest.fn();
    await render(<SignInScreen {...screenProps(navigate, { next: 'ParentDetails' })} />);
    mockSignIn.mockResolvedValueOnce('cancelled');
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    expect(screen.queryByTestId('sign-in-notice')).toBeNull();
    mockSignIn.mockResolvedValueOnce('failed');
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    expect(screen.getByText('Sign-in did not work. Try again.')).toBeTruthy();
    expect(navigate).not.toHaveBeenCalled();
  });

  it('requires a parent or teacher to sign in (no skip), but a student may skip', async () => {
    useProfileDraft.getState().update({ role: 'teacher' });
    const { unmount } = await render(<SignInScreen {...screenProps(jest.fn(), { next: 'CreateAvatar' })} />);
    expect(screen.queryByTestId('sign-in-skip')).toBeNull();
    await unmount();
    useProfileDraft.getState().update({ role: 'student' });
    await render(<SignInScreen {...screenProps(jest.fn(), { next: 'ConsentSelf' })} />);
    expect(screen.getByTestId('sign-in-skip')).toBeTruthy();
  });

  it('shows who is signed in and goes straight on without asking again', async () => {
    mockAccount = { id: 'g', email: 'parent@example.com' };
    useProfileDraft.getState().update({ role: 'parent' });
    const navigate = jest.fn();
    await render(<SignInScreen {...screenProps(navigate, { next: 'CreateAvatar' })} />);
    expect(screen.getByText('Signed in as parent@example.com')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  it('lets a signed-in parent switch to a different Google account', async () => {
    mockAccount = { id: 'g', email: 'parent@example.com' };
    useProfileDraft.getState().update({ role: 'parent' });
    const nextAccount = { id: 'g-2', email: 'second@example.com' };
    mockSwitchAccount.mockImplementation(async () => {
      mockAccount = nextAccount;
      return 'signed-in';
    });
    const navigate = jest.fn();
    await render(<SignInScreen {...screenProps(navigate, { next: 'CreateAvatar' })} />);
    await fireEvent.press(screen.getByTestId('sign-in-switch'));
    expect(mockSwitchAccount).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });
});

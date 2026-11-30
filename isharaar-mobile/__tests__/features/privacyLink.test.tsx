import { fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { Linking } from 'react-native';
import { PRIVACY_POLICY_URL, openPrivacyPolicy } from '@/features/legal/privacy';
import { SignInScreen } from '@/features/onboarding/SignInScreen';
import { useProfileDraft } from '@/features/profiles/draft';
import { initI18n } from '@/i18n';

jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ goBack: jest.fn() }) }));
jest.mock('@/features/auth', () => ({
  GOOGLE_SIGN_IN_CONFIGURED: true,
  googleAuth: () => ({ current: () => null, signIn: jest.fn() }),
}));

const screenProps = () => ({ navigation: { navigate: jest.fn() }, route: { params: { next: 'CreateAvatar' } } }) as unknown as ComponentProps<typeof SignInScreen>;

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.restoreAllMocks();
  useProfileDraft.getState().reset();
});

describe('the Privacy Policy link', () => {
  it('points at the public https page that is entered in Play Console', () => {
    expect(PRIVACY_POLICY_URL).toBe('https://saif-in-the-showcase.lovable.app/isharaAR/privacy');
  });

  it('opens that page, and a failure to open it does not throw', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockRejectedValue(new Error('no browser'));
    openPrivacyPolicy();
    await Promise.resolve();
    expect(open).toHaveBeenCalledWith(PRIVACY_POLICY_URL);
  });

  it('is on the sign-in screen', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    await render(<SignInScreen {...screenProps()} />);
    await fireEvent.press(screen.getByTestId('sign-in-privacy'));
    expect(open).toHaveBeenCalledWith(PRIVACY_POLICY_URL);
  });
});

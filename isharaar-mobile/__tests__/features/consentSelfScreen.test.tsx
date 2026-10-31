import { fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { ConsentSelfScreen } from '@/features/consent/ConsentSelfScreen';
import { initI18n } from '@/i18n';

// The screen must not load the video player at all.
jest.mock('react-native-video', () => {
  throw new Error('the consent screen must not use video');
});
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ goBack: jest.fn() }) }));
const mockFinish = jest.fn();
jest.mock('@/features/profiles/useFinishProfile', () => ({
  useFinishProfile: () => ({ finish: mockFinish, busy: false, message: null }),
}));

beforeAll(() => initI18n('en'));

describe('ConsentSelfScreen', () => {
  it('shows the three points as text only, with no video, and creates the profile when the learner agrees (there is no PIN step)', async () => {
    await render(<ConsentSelfScreen {...({ navigation: {} } as unknown as ComponentProps<typeof ConsentSelfScreen>)} />);
    expect(screen.getByText('We save the words you look at, and your stars.')).toBeTruthy();
    expect(screen.getByText('You can delete it all, any time, with one tap.')).toBeTruthy();
    expect(screen.queryByTestId('consent-self-understood')).toBeNull();
    await fireEvent.press(screen.getByTestId('consent-self-agree'));
    expect(mockFinish).toHaveBeenCalledTimes(1);
  });
});

import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Linking } from 'react-native';
import { MirrorScreen } from '@/features/mirror/MirrorScreen';
import { initI18n } from '@/i18n';

let mockStatus = 'denied';

jest.mock('react-native-vision-camera', () => ({
  Camera: () => null,
  useCameraPermission: () => ({ hasPermission: false, requestPermission: jest.fn(), status: mockStatus }),
}));
jest.mock('react-native-video', () => ({
  __esModule: true,
  default: () => null,
  ViewType: { TEXTURE: 0 },
}));
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useFocusEffect: (cb: () => void) => require('react').useEffect(cb, [cb]),
  useNavigation: () => ({ goBack: jest.fn() }),
}));
jest.mock('@/app/session', () => ({
  useCurrentProfile: () => ({ id: 'p1' }),
  useSession: (sel: (s: { language: 'en' }) => unknown) => sel({ language: 'en' }),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    words: { get: jest.fn().mockResolvedValue(null) },
    practice: { addAttempt: jest.fn() },
  }),
}));
jest.mock('@/data/content/media', () => ({
  mediaUri: () => null,
}));

beforeAll(() => initI18n('en'));

describe('MirrorScreen camera permission', () => {
  it('offers Open Settings when camera permission is permanently denied', async () => {
    const spy = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);
    mockStatus = 'denied';
    await render(
      <MirrorScreen navigation={{} as never} route={{ key: 'm1', name: 'Mirror', params: { wordId: 'w1' } }} />,
    );

    const btn = screen.getByTestId('mirror-settings');
    await fireEvent.press(btn);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });
});

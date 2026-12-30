import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Linking } from 'react-native';
import { MirrorScreen } from '@/features/mirror/MirrorScreen';
import { initI18n } from '@/i18n';

let mockStatus = 'denied';
let mockStudyActive = false;
const mockRequestPermission = jest.fn();
const mockExpectLeave = jest.fn();

jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({ expectLeave: mockExpectLeave }),
}));
jest.mock('@/features/studyTime/useStudyActive', () => ({
  useStudyActive: () => mockStudyActive,
}));

jest.mock('react-native-vision-camera', () => ({
  Camera: () => null,
  useCameraPermission: () => ({ hasPermission: false, requestPermission: mockRequestPermission, status: mockStatus }),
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
beforeEach(() => {
  mockStudyActive = false;
  mockRequestPermission.mockReset();
  mockExpectLeave.mockReset();
});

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

  it('mirror hides Open settings during study time and marks an expected leave before asking for the camera', async () => {
    mockStudyActive = true;
    mockStatus = 'denied';
    const props = { navigation: {} as never, route: { key: 'm1', name: 'Mirror' as const, params: { wordId: 'w1' } } };
    const view = await render(<MirrorScreen {...props} />);
    expect(screen.queryByTestId('mirror-settings')).toBeNull();

    mockStatus = 'not-determined';
    await view.rerender(<MirrorScreen {...props} />);
    await fireEvent.press(screen.getByTestId('mirror-allow'));
    expect(mockExpectLeave).toHaveBeenCalledTimes(1);
    expect(mockExpectLeave.mock.invocationCallOrder[0]!).toBeLessThan(mockRequestPermission.mock.invocationCallOrder[0]!);
  });
});

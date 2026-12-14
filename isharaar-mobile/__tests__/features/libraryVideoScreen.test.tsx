import { render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { LibraryVideoScreen } from '@/features/library/LibraryVideoScreen';
import { initI18n } from '@/i18n';

jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useNavigation: () => ({ goBack: jest.fn(), canGoBack: () => true }),
}));

jest.mock('@/app/session', () => {
  const state = { videoSpeed: 1, language: 'en', setVideoSpeed: jest.fn() };
  const useSession = (selector: (s: typeof state) => unknown) => selector(state);
  useSession.getState = () => state;
  return {
    useCurrentProfile: () => ({ id: 'p1' }),
    useSession,
  };
});

jest.mock('@/data/kv/settings', () => ({
  settings: { getMirror: () => false, setMirror: jest.fn() },
}));

const mockVideo = { id: 10, title: 'Tree', lang: 'en' as const, variant: 1, driveId: 'drive123456', bytes: 1024 * 1024, inBooks: true, gloss: '' };
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    library: { video: async () => mockVideo, variantsOf: async () => [] },
    libraryWords: { recordView: async () => {}, get: async () => null, setDifficult: async () => {} },
  }),
}));

jest.mock('@/lib/useLocalQuery', () => ({
  useLocalQuery: () => ({ data: { video: mockVideo, others: [] } }),
}));

const mockIsSaved = jest.fn();
const mockSavedUri = jest.fn();
jest.mock('@/features/library/libraryCache', () => ({
  isSaved: (id: string) => mockIsSaved(id),
  savedUri: (id: string) => mockSavedUri(id),
  saveVideo: jest.fn(),
  removeVideo: jest.fn(),
}));

jest.mock('@/lib/useOnline', () => ({
  useOnline: () => ({ online: false, refresh: jest.fn() }),
}));

jest.mock('@/lib/useLandscapeWhile', () => ({ useLandscapeWhile: jest.fn() }));
jest.mock('@/lib/share', () => ({ canShare: () => false, shareText: jest.fn() }));

jest.mock('@/features/library/SignPlayer', () => ({
  SignPlayer: () => require('react').createElement('View', { testID: 'sign-player' }),
}));

beforeAll(() => initI18n('en'));

beforeEach(() => jest.clearAllMocks());

describe('LibraryVideoScreen offline warm cache', () => {
  it('mounts SignPlayer offline when a warm cached copy exists even if isSaved is false', async () => {
    mockIsSaved.mockReturnValue(false);
    mockSavedUri.mockReturnValue('file:///cache/library-warm/drive123456.mp4');

    await render(
      <LibraryVideoScreen
        {...({ navigation: { replace: jest.fn() }, route: { params: { videoId: 10 } } } as unknown as ComponentProps<typeof LibraryVideoScreen>)}
      />,
    );

    expect(screen.getByTestId('sign-player')).toBeTruthy();
    expect(screen.queryByText(/needs the internet/i)).toBeNull();
  });
});

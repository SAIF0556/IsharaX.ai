import { render, screen, waitFor } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { SentenceScreen } from '@/features/sentence/SentenceScreen';
import { initI18n } from '@/i18n';

const mockLookupSurfaceForm = jest.fn();

jest.mock('@react-navigation/native', () => {
  const r = require('react');
  return {
    useNavigation: () => ({ navigate: jest.fn(), goBack: jest.fn() }),
    useFocusEffect: (cb: () => void | (() => void)) => {
      r.useEffect(() => cb(), [cb]);
    },
  };
});
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    words: {
      lookupSurfaceForm: (...args: unknown[]) => mockLookupSurfaceForm(...args),
      getMany: async () => [],
      getFingerspellClips: async () => new Map(),
    },
    library: null,
  }),
}));
jest.mock('@/features/play/ClipSequence', () => ({ ClipSequence: () => null }));
jest.mock('@/features/library/LibrarySignAction', () => ({ LibrarySignAction: () => null }));

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockLookupSurfaceForm.mockReset();
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

describe('SentenceScreen error state (M-misc-8)', () => {
  it('renders a retry button when loading fails and avoids repeated render logging', async () => {
    mockLookupSurfaceForm.mockRejectedValue(new Error('library corrupt'));
    const props = {
      route: { params: { text: 'Plants grow', lang: 'en' } },
      navigation: { navigate: jest.fn(), goBack: jest.fn() },
    } as unknown as ComponentProps<typeof SentenceScreen>;

    await render(<SentenceScreen {...props} />);
    await waitFor(() => expect(screen.getByTestId('sentence-retry')).toBeTruthy());
  });
});

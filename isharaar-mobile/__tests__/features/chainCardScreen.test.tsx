import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { ChainCardScreen } from '@/features/chaincard/ChainCardScreen';
import type { ChainCardData } from '@/features/chaincard/loadChainCard';
import { initI18n } from '@/i18n';

const mockPrefetch = jest.fn();
const mockAddFlag = jest.fn();
const mockSetDifficult = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn(), goBack: jest.fn() }),
}));
jest.mock('@/app/session', () => ({
  useCurrentProfile: () => ({ id: 'p1' }),
  useSession: (sel: (s: { tier: 'A'; videoSpeed: 1; language: 'en'; setVideoSpeed: () => void }) => unknown) =>
    sel({ tier: 'A', videoSpeed: 1, language: 'en', setVideoSpeed: jest.fn() }),
}));
jest.mock('@/data/kv/settings', () => ({ settings: { getMirror: () => false, setMirror: jest.fn() } }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    flags: { add: (...args: unknown[]) => mockAddFlag(...args) },
    journal: {
      recordView: jest.fn().mockResolvedValue(undefined),
      get: jest.fn().mockResolvedValue(null),
      setDifficult: (...args: unknown[]) => mockSetDifficult(...args),
    },
  }),
}));
jest.mock('@/features/chaincard/prefetch', () => ({
  prefetchChainCard: (...args: unknown[]) => mockPrefetch(...args),
}));
jest.mock('@/features/chaincard/ChainPlayer', () => ({
  ChainPlayer: () => null,
}));
jest.mock('@/features/chaincard/ChainControls', () => ({
  ChainControls: () => null,
}));
jest.mock('@/features/library/LibrarySignAction', () => ({
  LibrarySignAction: () => null,
}));

const NOT_FOUND: ChainCardData = {
  found: false,
  word: null,
  printEn: 'water',
  printHi: 'पानी',
  pictureUri: null,
  steps: [],
};

beforeAll(() => initI18n('en'));

beforeEach(() => {
  mockPrefetch.mockReset();
  mockAddFlag.mockReset().mockResolvedValue(undefined);
  mockSetDifficult.mockReset().mockResolvedValue(undefined);
});

describe('ChainCardScreen reliability', () => {
  it('shows unavailable copy when prefetchChainCard rejects', async () => {
    mockPrefetch.mockRejectedValue(new Error('db fail'));
    await render(
      <ChainCardScreen
        navigation={{} as never}
        route={{ key: 'c1', name: 'ChainCard', params: { target: { kind: 'notFound', text: 'water' }, source: 'scan' } }}
      />,
    );
    await act(async () => {});
    expect(screen.getByText('Clip not available')).toBeTruthy();
  });

  it('disables Ask my teacher after the first tap so flags.add runs only once', async () => {
    mockPrefetch.mockResolvedValue(NOT_FOUND);
    await render(
      <ChainCardScreen
        navigation={{} as never}
        route={{ key: 'c2', name: 'ChainCard', params: { target: { kind: 'notFound', text: 'water' }, source: 'scan' } }}
      />,
    );
    await act(async () => {});
    const button = screen.getByTestId('chain-ask-teacher');
    await fireEvent.press(button);
    await act(async () => {});
    expect(screen.getByTestId('chain-ask-teacher').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('chain-ask-teacher'));
    expect(mockAddFlag).toHaveBeenCalledTimes(1);
  });
});

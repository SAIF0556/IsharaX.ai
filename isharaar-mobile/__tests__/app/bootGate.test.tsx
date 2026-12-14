import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';
import { BootGate } from '@/app/BootGate';
import { initI18n } from '@/i18n';

const mockBoot = jest.fn();
const mockFreshStartAndBoot = jest.fn();
jest.mock('@/app/bootstrap', () => ({
  boot: () => mockBoot(),
  freshStartAndBoot: () => mockFreshStartAndBoot(),
}));

let videoProps: { onEnd: () => void } | undefined;
jest.mock('react-native-video', () => ({
  __esModule: true,
  default: (props: never) => {
    videoProps = props;
    return null;
  },
  ViewType: { TEXTURE: 1 },
}));

jest.mock('@/design/components/Logo', () => ({ Logo: () => null }));

const mockSettings = {
  introSeen: false,
  languageChosen: false,
  language: 'en',
};
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getIntroSeen: () => mockSettings.introSeen,
    setIntroSeen: (v: boolean) => {
      mockSettings.introSeen = v;
    },
    getLanguageChosen: () => mockSettings.languageChosen,
    setLanguageChosen: (v: boolean) => {
      mockSettings.languageChosen = v;
    },
    getLanguage: () => mockSettings.language,
    setLanguage: (v: string) => {
      mockSettings.language = v;
    },
  },
}));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  videoProps = undefined;
  mockSettings.introSeen = false;
  mockSettings.languageChosen = false;
  mockSettings.language = 'en';
});

afterEach(() => jest.useRealTimers());

describe('BootGate', () => {
  it('shows a boot failure at once without waiting for the intro clip', async () => {
    mockBoot.mockResolvedValue({ kind: 'fatal' });
    await render(
      <BootGate>
        <Text>app-ready</Text>
      </BootGate>,
    );
    expect(screen.getByText('Something went wrong. Please close and open the app again.')).toBeTruthy();
    expect(screen.queryByText('app-ready')).toBeNull();
  });

  it('shows LanguageChoice when boot is ready, intro finishes, and language has not been chosen', async () => {
    mockBoot.mockResolvedValue({ kind: 'ready' });
    await render(
      <BootGate>
        <Text>app-ready</Text>
      </BootGate>,
    );
    await act(async () => videoProps?.onEnd());
    await act(async () => {
      jest.advanceTimersByTime(600);
    });
    expect(screen.getByTestId('language-en')).toBeTruthy();
    expect(screen.queryByText('app-ready')).toBeNull();
  });

  it('calls boot again when Try again is pressed', async () => {
    mockBoot.mockResolvedValueOnce({ kind: 'fatal' }).mockResolvedValueOnce({ kind: 'ready' });
    mockSettings.languageChosen = true;
    await render(
      <BootGate>
        <Text>app-ready</Text>
      </BootGate>,
    );
    await fireEvent.press(screen.getByText('Try again'));
    expect(mockBoot).toHaveBeenCalledTimes(2);
  });

  it('does not leave a permanent spinner if freshStartAndBoot rejects', async () => {
    mockBoot.mockResolvedValue({ kind: 'keyLost' });
    mockFreshStartAndBoot.mockRejectedValueOnce(new Error('unexpected rejection'));
    await render(
      <BootGate>
        <Text>app-ready</Text>
      </BootGate>,
    );
    await fireEvent.press(screen.getByTestId('boot-fresh-start'));
    await act(async () => {
      await Promise.resolve();
    });
    expect(screen.getByText('Try again')).toBeTruthy();
    expect(screen.queryByLabelText('Opening…')).toBeNull();
  });
});

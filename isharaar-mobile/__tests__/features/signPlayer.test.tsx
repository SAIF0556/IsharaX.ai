import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { SignPlayer } from '@/features/library/SignPlayer';
import { initI18n } from '@/i18n';

const recordedSources: Array<{ uri: string }> = [];
let lastOnError: ((e: unknown) => void) | undefined;
let lastOnReady: (() => void) | undefined;
jest.mock('react-native-video', () => ({
  __esModule: true,
  default: (props: { source: { uri: string }; onError?: (e: unknown) => void; onReadyForDisplay?: () => void }) => {
    recordedSources.push(props.source);
    lastOnError = props.onError;
    lastOnReady = props.onReadyForDisplay;
    return require('react').createElement('View', { testID: 'mock-video' });
  },
  ViewType: { TEXTURE: 1 },
}));

const mockRecordFallbackPlay = jest.fn();
jest.mock('@/features/library/fallbackPlays', () => ({
  recordFallbackPlay: (id: string) => mockRecordFallbackPlay(id),
}));

const mockSavedUri = jest.fn();
const mockWarmVideo = jest.fn(async (_id: string) => {});
jest.mock('@/features/library/libraryCache', () => ({
  savedUri: (id: string) => mockSavedUri(id),
  warmVideo: (id: string) => mockWarmVideo(id),
}));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  recordedSources.length = 0;
});

afterEach(() => jest.useRealTimers());

describe('SignPlayer', () => {
  it('keeps the resolved source URI stable across re-renders when a warm copy finishes', async () => {
    mockSavedUri.mockReturnValueOnce(null).mockReturnValue('file:///warm/drive123456.mp4');
    const { rerender } = await render(<SignPlayer driveId="drive123456" />);
    expect(recordedSources[0]?.uri).toBe('https://pub-2c027c378b4d467aa8a64c5e836f1f9e.r2.dev/videos/drive123456.mp4');

    await rerender(<SignPlayer driveId="drive123456" paused />);
    expect(recordedSources[1]?.uri).toBe('https://pub-2c027c378b4d467aa8a64c5e836f1f9e.r2.dev/videos/drive123456.mp4');
    expect(mockSavedUri).toHaveBeenCalledTimes(1);
  });

  it('calls onFail without throwing when the Drive id is malformed', async () => {
    mockSavedUri.mockReturnValue(null);
    const onFail = jest.fn();
    await render(<SignPlayer driveId="bad" onFail={onFail} />);
    expect(screen.queryByTestId('mock-video')).toBeNull();
    expect(onFail).toHaveBeenCalledTimes(1);
  });

  it('falls back to Google Drive if the R2 URL errors, then calls onFail if fallback errors', async () => {
    const { act } = require('@testing-library/react-native');
    mockSavedUri.mockReturnValue(null);
    const onFail = jest.fn();
    await render(<SignPlayer driveId="drive123456" onFail={onFail} />);
    expect(recordedSources[0]?.uri).toBe('https://pub-2c027c378b4d467aa8a64c5e836f1f9e.r2.dev/videos/drive123456.mp4');

    await act(async () => {
      lastOnError?.({ error: { errorString: '404' } });
    });
    expect(recordedSources[recordedSources.length - 1]?.uri).toBe('https://drive.google.com/uc?export=download&id=drive123456');
    expect(onFail).not.toHaveBeenCalled();

    await act(async () => {
      lastOnError?.({ error: { errorString: 'network' } });
    });
    expect(onFail).toHaveBeenCalledTimes(1);
    expect(mockRecordFallbackPlay).not.toHaveBeenCalled();
  });

  it('records a fallback play once when Drive playback becomes ready, not for R2 or loop re-ready', async () => {
    const { act } = require('@testing-library/react-native');
    mockSavedUri.mockReturnValue(null);
    await render(<SignPlayer driveId="drive123456" />);

    await act(async () => {
      lastOnReady?.();
    });
    expect(mockRecordFallbackPlay).not.toHaveBeenCalled();

    await act(async () => {
      lastOnError?.({ error: { errorString: '404' } });
    });
    await act(async () => {
      lastOnReady?.();
      lastOnReady?.();
    });
    expect(mockRecordFallbackPlay).toHaveBeenCalledTimes(1);
    expect(mockRecordFallbackPlay).toHaveBeenCalledWith('drive123456');
  });
});

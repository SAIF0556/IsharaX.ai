import { act, fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import React from 'react';
import { AppState } from 'react-native';
import { StudyDoneModal } from '@/features/studyTime/StudyDoneModal';
import { StudyTimeStrip } from '@/features/studyTime/StudyTimeStrip';
import { useStudyActive } from '@/features/studyTime/useStudyActive';
import { EXPIRY_CHECK_MS, useStudyTimeLifecycle } from '@/features/studyTime/useStudyTimeLifecycle';
import { initI18n } from '@/i18n';

type Event = { type: 'changed' } | { type: 'ended'; reason: 'time' | 'grown-up'; minutes: number };

let mockSession: { endsAt: number } | null = null;
const mockListeners = new Set<(e: Event) => void>();
const mockResume = jest.fn();
const mockStateChange = jest.fn();
const mockCheckExpiry = jest.fn();
const mockClearPin = jest.fn();
const mockRemove = jest.fn();
let appStateChange: (state: string) => void = () => {};

jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({
    current: () => mockSession,
    resume: mockResume,
    onAppStateChange: mockStateChange,
    checkExpiry: mockCheckExpiry,
    subscribe: (listener: (e: Event) => void) => {
      mockListeners.add(listener);
      return () => mockListeners.delete(listener);
    },
  }),
  grownUpGate: () => ({ clearSessionPin: mockClearPin }),
}));

const emit = (event: Event) => act(async () => [...mockListeners].forEach(listener => listener(event)));
const advance = (ms: number) =>
  act(async () => {
    jest.advanceTimersByTime(ms);
  });
const minutesFromNow = (m: number) => ({ endsAt: Date.now() + m * 60_000 });

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockSession = null;
  mockListeners.clear();
  mockResume.mockResolvedValue(undefined);
  mockCheckExpiry.mockResolvedValue(false);
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_type, listener) => {
    appStateChange = listener as (state: string) => void;
    return { remove: mockRemove } as unknown as ReturnType<typeof AppState.addEventListener>;
  });
});

afterEach(() => {
  jest.useRealTimers();
});

describe('study time UI', () => {
  it('strip shows minutes left only during study time', async () => {
    const view = await render(<StudyTimeStrip />);
    expect(screen.queryByTestId('study-strip')).toBeNull();

    mockSession = minutesFromNow(2);
    await emit({ type: 'changed' });
    expect(screen.getByText('Study time: 2 min left')).toBeTruthy();

    await advance(90_000);
    expect(screen.getByText('Study time: 1 min left')).toBeTruthy();

    mockSession = null;
    await emit({ type: 'ended', reason: 'grown-up', minutes: 1 });
    expect(screen.queryByTestId('study-strip')).toBeNull();

    const cleared = jest.spyOn(global, 'clearInterval');
    await view.unmount();
    expect(mockListeners.size).toBe(0);
    expect(cleared).toHaveBeenCalledTimes(1);
    cleared.mockRestore();
  });

  it('useStudyActive follows events and the clock', async () => {
    const hook = await renderHook(() => useStudyActive());
    expect(hook.result.current).toBe(false);

    mockSession = minutesFromNow(1);
    await emit({ type: 'changed' });
    expect(hook.result.current).toBe(true);

    mockSession = null;
    await advance(30_000);
    expect(hook.result.current).toBe(false);

    const cleared = jest.spyOn(global, 'clearInterval');
    await hook.unmount();
    expect(mockListeners.size).toBe(0);
    expect(cleared).toHaveBeenCalledTimes(1);
    cleared.mockRestore();
  });

  it('done modal appears on a time end, not on a grown-up end', async () => {
    await render(<StudyDoneModal />);
    await emit({ type: 'ended', reason: 'grown-up', minutes: 12 });
    expect(screen.queryByText('Study time is over')).toBeNull();

    await emit({ type: 'changed' });
    expect(screen.queryByText('Study time is over')).toBeNull();

    await emit({ type: 'ended', reason: 'time', minutes: 30 });
    expect(screen.getByText('Study time is over')).toBeTruthy();
    expect(screen.getByText('Well done! You studied for 30 minutes.')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('study-done-ok'));
    expect(screen.queryByText('Study time is over')).toBeNull();
  });

  it('lifecycle calls resume on mount and forwards app state changes', async () => {
    const hook = await renderHook(() => useStudyTimeLifecycle());
    expect(mockResume).toHaveBeenCalledTimes(1);

    appStateChange('background');
    appStateChange('active');
    expect(mockStateChange.mock.calls).toEqual([['background'], ['active']]);

    await advance(EXPIRY_CHECK_MS);
    expect(mockCheckExpiry).toHaveBeenCalledTimes(1);

    await hook.unmount();
    expect(mockRemove).toHaveBeenCalled();
    expect(mockListeners.size).toBe(0);
    await advance(EXPIRY_CHECK_MS);
    expect(mockCheckExpiry).toHaveBeenCalledTimes(1);
  });

  it('lifecycle forgets the session PIN on every ended event', async () => {
    await renderHook(() => useStudyTimeLifecycle());
    await emit({ type: 'changed' });
    expect(mockClearPin).not.toHaveBeenCalled();

    await emit({ type: 'ended', reason: 'time', minutes: 30 });
    await emit({ type: 'ended', reason: 'grown-up', minutes: 5 });
    expect(mockClearPin).toHaveBeenCalledTimes(2);
  });
});

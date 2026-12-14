import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { SplashIntro } from '@/app/SplashIntro';
import { initI18n } from '@/i18n';

let videoProps: { onEnd: () => void; onError: () => void; muted: boolean } | undefined;

jest.mock('react-native-video', () => ({
  __esModule: true,
  default: (props: never) => {
    videoProps = props;
    return null;
  },
  ViewType: { TEXTURE: 1 },
}));

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.useFakeTimers();
  videoProps = undefined;
});
afterEach(() => jest.useRealTimers());

const advance = (ms: number) =>
  act(async () => {
    jest.advanceTimersByTime(ms);
  });
const settle = () => advance(600);

describe('SplashIntro', () => {
  it('plays silently and finishes when the clip ends', async () => {
    const onDone = jest.fn();
    await render(<SplashIntro onDone={onDone} />);
    expect(videoProps?.muted).toBe(true);
    await act(async () => videoProps?.onEnd());
    await settle();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('never holds the app back when the clip cannot play', async () => {
    const onDone = jest.fn();
    await render(<SplashIntro onDone={onDone} />);
    await act(async () => videoProps?.onError());
    await settle();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('offers Skip only after a moment, and skipping reports done once', async () => {
    const onDone = jest.fn();
    await render(<SplashIntro onDone={onDone} />);
    expect(screen.queryByTestId('splash-skip')).toBeNull();
    await advance(900);
    await fireEvent.press(screen.getByTestId('splash-skip'));
    await fireEvent.press(screen.getByTestId('splash-skip'));
    await settle();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('cuts the clip short for a returning learner', async () => {
    const onDone = jest.fn();
    await render(<SplashIntro maxMs={2500} onDone={onDone} />);
    await advance(2400);
    expect(onDone).not.toHaveBeenCalled();
    await advance(200);
    await settle();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('does not restart timers when onDone identity changes during boot', async () => {
    const first = jest.fn();
    const second = jest.fn();
    const view = await render(<SplashIntro maxMs={2500} onDone={first} />);
    await advance(1000);
    await view.rerender(<SplashIntro maxMs={2500} onDone={second} />);
    await advance(1600);
    await settle();
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});

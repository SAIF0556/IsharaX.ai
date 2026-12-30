import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import { useSession } from '@/app/session';
import { textStyles } from '@/design/components/AppText';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { IconButton } from '@/design/components/IconButton';
import { PinPad } from '@/design/components/PinPad';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { Tile } from '@/design/components/Tile';
import { ToastHost, useToast } from '@/design/components/Toast';
import { SIGN_VIDEO_MIN_WIDTH_RATIO, touch } from '@/design/tokens';
import { initI18n } from '@/i18n';

// Tile draws pictures with expo-image, which needs native modules; a plain element stands in.
jest.mock('expo-image', () => ({
  Image: (p: Record<string, unknown>) => require('react').createElement('Image', p),
}));

beforeAll(() => {
  initI18n('en');
});

describe('IconButton', () => {
  it('exposes role, spoken label and selected state; meets the 56 dp target', async () => {
    const onPress = jest.fn();
    await render(<IconButton icon="torch" label="Light" accessibilityLabel="Light on" selected onPress={onPress} />);
    const button = screen.getByRole('button', { name: 'Light on' });
    expect(button).toBeSelected();
    const style = StyleSheet.flatten(button.props.style);
    expect(style.minWidth).toBeGreaterThanOrEqual(touch.min);
    expect(style.minHeight).toBeGreaterThanOrEqual(touch.min);
    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('lets a long label wrap in full at large font sizes instead of cutting it off (audit W-9)', async () => {
    const consent = 'I am the parent or guardian. I agree.';
    await render(<IconButton icon="check" layout="row" label={consent} accessibilityLabel={consent} onPress={jest.fn()} />);
    expect(screen.getByText(consent).props.numberOfLines).toBeUndefined();
  });
});

describe('Tile', () => {
  it('tells TalkBack when a toggling tile is selected, and says nothing about selection otherwise', async () => {
    await render(
      <>
        <Tile testID="chosen" accessibilityLabel="plant" selected onPress={jest.fn()} />
        <Tile testID="plain" accessibilityLabel="water" onPress={jest.fn()} />
      </>,
    );
    expect(screen.getByTestId('chosen')).toBeSelected();
    expect(screen.getByTestId('plain').props.accessibilityState).toEqual({ disabled: false });
  });
});

describe('PinPad', () => {
  function Harness({ onSubmit }: { onSubmit: (pin: string) => void }) {
    const [pin, setPin] = useState('');
    return <PinPad value={pin} onChange={setPin} onSubmit={() => onSubmit(pin)} />;
  }

  it('only submits once at least 4 digits are entered, and never shows the digits', async () => {
    const onSubmit = jest.fn();
    await render(<Harness onSubmit={onSubmit} />);
    const done = screen.getByRole('button', { name: 'Done' });

    for (const d of ['1', '2', '3']) {
      await fireEvent.press(screen.getByRole('button', { name: `Number ${d}` }));
    }
    expect(done).toBeDisabled();
    await fireEvent.press(screen.getByRole('button', { name: 'Number 4' }));
    expect(done).toBeEnabled();
    expect(screen.queryByText('1234')).toBeNull();

    await fireEvent.press(done);
    expect(onSubmit).toHaveBeenCalledWith('1234');
  });

  it('says how many numbers are in (never which), as one live TalkBack stop', async () => {
    await render(<Harness onSubmit={jest.fn()} />);
    const dots = screen.getByTestId('pin-dots');
    expect(dots.props.accessible).toBe(true);
    expect(dots.props.accessibilityLiveRegion).toBe('polite');
    expect(dots.props.accessibilityLabel).toBe('0 of 6 numbers entered');
    await fireEvent.press(screen.getByRole('button', { name: 'Number 7' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Number 3' }));
    expect(screen.getByTestId('pin-dots').props.accessibilityLabel).toBe('2 of 6 numbers entered');
  });

  it('caps input at 6 digits and supports backspace', async () => {
    const onSubmit = jest.fn();
    await render(<Harness onSubmit={onSubmit} />);
    for (let i = 0; i < 8; i++) {
      await fireEvent.press(screen.getByRole('button', { name: 'Number 9' }));
    }
    await fireEvent.press(screen.getByRole('button', { name: 'Remove last number' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));
    expect(onSubmit).toHaveBeenCalledWith('99999');
  });
});

describe('SignVideoFrame', () => {
  it('is always at least 60% of the screen width and has no overlay slot', async () => {
    let screenWidth = 0;
    function Probe() {
      screenWidth = useWindowDimensions().width;
      return (
        <SignVideoFrame playing={false} accessibilityLabel="Sign">
          <Text>video</Text>
        </SignVideoFrame>
      );
    }
    await render(<Probe />);
    const frame = screen.getByLabelText('Sign');
    const width = StyleSheet.flatten(frame.props.style).width as number;
    expect(width).toBeGreaterThanOrEqual(screenWidth * SIGN_VIDEO_MIN_WIDTH_RATIO);
  });
});

describe('AppText', () => {
  it('never sets lineHeight (Android drops the last Devanagari word when it is set)', () => {
    for (const style of Object.values(textStyles)) {
      expect(style).not.toHaveProperty('lineHeight');
    }
  });
});

describe('ToastHost', () => {
  it('stays for the asked duration, and 2 s when none is asked', async () => {
    jest.useFakeTimers();
    useToast.setState({ current: null });
    await render(<ToastHost />);
    await act(async () => useToast.getState().show('lock', 'Long note', 'tryAgain', 6_000));
    await act(async () => {
      jest.advanceTimersByTime(5_999);
    });
    expect(useToast.getState().current?.message).toBe('Long note');
    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(useToast.getState().current).toBeNull();

    await act(async () => useToast.getState().show('check', 'Saved'));
    await act(async () => {
      jest.advanceTimersByTime(2_000);
    });
    expect(useToast.getState().current).toBeNull();
    jest.useRealTimers();
  });

  it('omits entering animation when reducedMotion is enabled in session', async () => {
    useSession.setState({ reducedMotion: true });
    useToast.getState().show('check', 'Saved');
    const view = await render(<ToastHost />);
    const alert = screen.getByTestId('toast-banner', { includeHiddenElements: true });
    expect(alert.props.entering).toBeUndefined();
    expect(alert.props.exiting).toBeUndefined();
    view.unmount();
    useToast.setState({ current: null });
    useSession.setState({ reducedMotion: false });
  });
});

describe('ChoiceCard', () => {
  it('renders label and optional subtitle with a combined accessible label', async () => {
    const onPress = jest.fn();
    await render(<ChoiceCard icon="child" label="Student" subtitle="I am learning" onPress={onPress} />);
    const card = screen.getByRole('button', { name: 'Student. I am learning' });
    expect(screen.getByText('Student')).toBeTruthy();
    expect(screen.getByText('I am learning')).toBeTruthy();
    await fireEvent.press(card);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

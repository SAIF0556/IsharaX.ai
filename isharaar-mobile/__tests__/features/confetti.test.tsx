import { act, render } from '@testing-library/react-native';
import React from 'react';
import { AccessibilityInfo, Animated } from 'react-native';
import { useSession } from '@/app/session';
import { Confetti } from '@/features/play/Confetti';

describe('Confetti reduced motion', () => {
  beforeEach(() => {
    useSession.setState({ reducedMotion: false });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('skips rendering and animation when the system reduced-motion setting is enabled on mount', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    jest.spyOn(AccessibilityInfo, 'addEventListener').mockReturnValue({ remove: jest.fn() } as never);
    const timingSpy = jest.spyOn(Animated, 'timing');

    const tree = await render(<Confetti burst={1} level="big" />);
    await act(async () => {
      await Promise.resolve();
    });

    expect(tree.toJSON()).toBeNull();
    expect(timingSpy).not.toHaveBeenCalled();
  });

  it('runs the burst animation once reduced motion is confirmed disabled', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(false);
    jest.spyOn(AccessibilityInfo, 'addEventListener').mockReturnValue({ remove: jest.fn() } as never);
    const start = jest.fn();
    const timingSpy = jest.spyOn(Animated, 'timing').mockReturnValue({ start, stop: jest.fn(), reset: jest.fn() });

    const tree = await render(<Confetti burst={1} level="small" />);
    await act(async () => {
      await Promise.resolve();
    });

    expect(tree.toJSON()).not.toBeNull();
    expect(timingSpy).toHaveBeenCalledTimes(1);
    expect(start).toHaveBeenCalledTimes(1);
  });
});

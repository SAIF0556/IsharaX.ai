import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { compileTemplateFile } from '@/features/mirror/handCoach/classifier';
import { createFakeHandLandmarkSource, type FakeHandLandmarkSource } from '@/features/mirror/handCoach/fakeSource';
import { HandCoachPanel } from '@/features/mirror/handCoach/HandCoachPanel';
import type { Hand } from '@/features/mirror/handCoach/types';
import { initI18n } from '@/i18n';
import { frameOf, NO_HANDS, OPEN, POINT, pose, sample, templateFile } from './_support/handCoachFixtures';

beforeAll(() => initI18n('en'));

// Synthetic shapes with arbitrary letter labels: NOT ISL letters.
const templates = compileTemplateFile(templateFile([sample('a', [pose(OPEN)]), sample('b', [pose(POINT)])]));

let clock = 0;
async function show(source: FakeHandLandmarkSource, hand: Hand, ms: number) {
  await act(async () => {
    const end = clock + ms;
    for (; clock <= end; clock += 50) {
      source.emit(frameOf([hand], clock));
    }
  });
}

async function setup() {
  const source = createFakeHandLandmarkSource();
  const onLetterDone = jest.fn();
  const onWordDone = jest.fn();
  await render(<HandCoachPanel source={source} word="ab" templates={templates} active onLetterDone={onLetterDone} onWordDone={onWordDone} />);
  return { source, onLetterDone, onWordDone };
}

describe('HandCoachPanel (AGENT-02)', () => {
  beforeEach(() => {
    clock = 1000;
  });

  it('shows the letters, the letter to make, and an advisory note', async () => {
    await setup();
    expect(screen.getByTestId('coach-prompt')).toHaveTextContent('Show the letter A');
    expect(screen.getByTestId('coach-letter-0').props.accessibilityLabel).toBe('A, now');
    expect(screen.getByTestId('coach-letter-1').props.accessibilityLabel).toBe('B, not yet');
    expect(screen.getByText(/The coach can be wrong/)).toBeTruthy();
  });

  it('gives a hint when no hands are seen and a hold bar while the letter is held', async () => {
    const { source } = await setup();
    await act(async () => source.emit(NO_HANDS(clock)));
    expect(screen.getByText('Show your hands to the camera')).toBeTruthy();

    await show(source, pose(OPEN), 300);
    expect(screen.getByText('Hold steady')).toBeTruthy();
    expect(screen.getByLabelText('Holding A')).toBeTruthy();
  });

  it('moves on when a letter is held, and sums up the word at the end', async () => {
    const { source, onLetterDone, onWordDone } = await setup();
    await show(source, pose(OPEN, { jitter: 0.01 }), 700);
    expect(onLetterDone).toHaveBeenCalledWith({ letter: 'a', index: 0 });
    expect(screen.getByTestId('coach-letter-0').props.accessibilityLabel).toBe('A, done');
    expect(screen.getByTestId('coach-prompt')).toHaveTextContent('Show the letter B');

    await show(source, pose(POINT, { jitter: 0.01 }), 700);
    expect(onWordDone).toHaveBeenCalledWith(expect.objectContaining({ done: 2, total: 2 }));
    expect(screen.getByTestId('coach-summary')).toHaveTextContent('2 of 2 letters done');
    expect(screen.queryByTestId('coach-prompt')).toBeNull();
  });

  it('lets the learner skip, finish and start again', async () => {
    const { onWordDone } = await setup();
    // Icon-only navigation (W-10): the words are spoken labels, not visible text.
    expect(screen.getByTestId('coach-skip').props.accessibilityLabel).toBe('Skip letter');
    expect(screen.getByTestId('coach-finish').props.accessibilityLabel).toBe('Finish');
    expect(screen.queryByText('Skip letter')).toBeNull();
    expect(screen.queryByText('Finish')).toBeNull();
    await fireEvent.press(screen.getByTestId('coach-skip'));
    expect(screen.getByTestId('coach-letter-0').props.accessibilityLabel).toBe('A, skipped');
    expect(screen.getByTestId('coach-prompt')).toHaveTextContent('Show the letter B');

    await fireEvent.press(screen.getByTestId('coach-finish'));
    expect(onWordDone).toHaveBeenCalledWith(expect.objectContaining({ done: 0, skipped: 1, endedEarly: true }));
    expect(screen.getByTestId('coach-summary')).toHaveTextContent('0 of 2 letters done');

    await fireEvent.press(screen.getByTestId('coach-restart'));
    expect(screen.getByTestId('coach-prompt')).toHaveTextContent('Show the letter A');
    expect(screen.getByTestId('coach-letter-0').props.accessibilityLabel).toBe('A, now');
  });

  it('shows a calm message instead of the coach when the detector fails', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { source } = await setup();
    await act(async () => source.fail(new Error('landmarker crashed')));
    expect(screen.queryByTestId('hand-coach')).toBeNull();
    expect(screen.getByTestId('coach-failed')).toHaveTextContent('The coach is not working right now. Use the mirror as usual.');
    warn.mockRestore();
  });
});

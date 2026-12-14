import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import React from 'react';
import { BuildWordView } from '@/features/play/BuildWordView';
import type { BuildWordQuestion } from '@/features/play/gameEngine';
import { initI18n } from '@/i18n';

const mockGetFingerspellClips = jest.fn(async () => new Map());

jest.mock('@/features/play/ClipSequence', () => ({ ClipSequence: () => null }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ words: { getFingerspellClips: mockGetFingerspellClips } }),
}));

const TARGET = {
  id: 'w_cat', lemmaEn: 'cat', lemmaHi: null, categoryId: 'animals', signVideo: 'm/w_cat.mp4', signWebp: null,
  signDurationMs: 2000, picture: null, regionTag: 'standard',
};
// Tiles are 't', 'c', 'a' (indexes 0, 1, 2); the answer is c, a, t.
const QUESTION: BuildWordQuestion = { mode: 'build_word', target: TARGET, answer: ['c', 'a', 't'], tiles: ['t', 'c', 'a'] };

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.useFakeTimers();
  mockGetFingerspellClips.mockReset();
  mockGetFingerspellClips.mockImplementation(async () => new Map());
});
afterEach(() => jest.useRealTimers());

const finish = () =>
  act(async () => {
    jest.advanceTimersByTime(1000);
  });

describe('BuildWordView', () => {
  it('completes right first time when the tiles are tapped in order', async () => {
    const onComplete = jest.fn();
    await render(<BuildWordView question={QUESTION} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId('tile-1'));
    await fireEvent.press(screen.getByTestId('tile-2'));
    await fireEvent.press(screen.getByTestId('tile-0'));
    expect(onComplete).not.toHaveBeenCalled();
    await finish();
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ wordId: 'w_cat', correct: true, hinted: false }));
  });

  it('a wrong tile dims, the learner keeps going, and the answer is reported as not first time', async () => {
    const onComplete = jest.fn();
    await render(<BuildWordView question={QUESTION} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId('tile-0')); // 't' is wrong for the first slot
    await fireEvent.press(screen.getByTestId('tile-1'));
    await fireEvent.press(screen.getByTestId('tile-2'));
    await fireEvent.press(screen.getByTestId('tile-0'));
    await finish();
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ correct: false }));
  });

  it('a peek is reported as hinted', async () => {
    const onComplete = jest.fn();
    await render(<BuildWordView question={QUESTION} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId('hint'));
    await fireEvent.press(screen.getByTestId('tile-1'));
    await fireEvent.press(screen.getByTestId('tile-2'));
    await fireEvent.press(screen.getByTestId('tile-0'));
    await finish();
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ correct: true, hinted: true }));
  });

  it('handles fingerspell clip load failure without an unhandled rejection', async () => {
    mockGetFingerspellClips.mockRejectedValueOnce(new Error('db read failed'));
    const onComplete = jest.fn();
    await render(<BuildWordView question={QUESTION} onComplete={onComplete} />);
    await waitFor(() => expect(mockGetFingerspellClips).toHaveBeenCalled());
  });
});

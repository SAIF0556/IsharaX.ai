import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import type { Word } from '@/data/repositories/wordsRepo';
import { ChoiceQuestionView } from '@/features/play/ChoiceQuestionView';
import { buildChoiceQuestion, buildMemoryBoard, type ChoiceQuestion } from '@/features/play/gameEngine';
import { MemoryBoardView } from '@/features/play/MemoryBoardView';
import { seededRng } from '@/features/play/rng';
import { initI18n } from '@/i18n';

jest.mock('@/features/play/ClipSequence', () => ({ ClipSequence: () => null }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ words: { getFingerspellClips: async () => new Map() } }),
}));
jest.mock('@/design/components/WordImage', () => ({ WordImage: () => null }));

function word(id: string, categoryId: string): Word {
  return {
    id, lemmaEn: id.replace('w_', ''), lemmaHi: null, categoryId, signVideo: `m/${id}.mp4`, signWebp: null,
    signDurationMs: 2000, picture: `m/${id}.webp`, regionTag: 'standard',
  };
}
const POOL = ['cat', 'dog', 'cow', 'hen', 'fish'].map(n => word(`w_${n}`, 'animals'));

beforeAll(() => initI18n('en'));
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

function question(): ChoiceQuestion {
  return buildChoiceQuestion('sign_picture', POOL[0] as Word, POOL, seededRng(1)) as ChoiceQuestion;
}

describe('ChoiceQuestionView (FE-2.3)', () => {
  it('reports a first-try correct answer after the short celebration', async () => {
    const onComplete = jest.fn();
    const q = question();
    await render(<ChoiceQuestionView question={q} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId(`answer-${q.answerId}`));
    expect(onComplete).not.toHaveBeenCalled();
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ wordId: q.answerId, correct: true, hinted: false }));
  });

  it('a wrong tap dims the option, keeps the question open and later reports not-correct', async () => {
    const onComplete = jest.fn();
    const q = question();
    const wrong = q.options.find(o => o.id !== q.answerId) as Word;
    await render(<ChoiceQuestionView question={q} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId(`answer-${wrong.id}`));
    expect(screen.getByTestId(`answer-${wrong.id}`)).toBeDisabled();
    expect(onComplete).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId(`answer-${q.answerId}`));
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ correct: false, hinted: false }));
  });

  it('a hint removes two wrong options and marks the result as hinted', async () => {
    const onComplete = jest.fn();
    const q = question();
    await render(<ChoiceQuestionView question={q} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId('hint'));
    const disabled = q.options.filter(o => screen.getByTestId(`answer-${o.id}`).props.accessibilityState?.disabled);
    expect(disabled).toHaveLength(2);
    expect(disabled.map(o => o.id)).not.toContain(q.answerId);
    await fireEvent.press(screen.getByTestId(`answer-${q.answerId}`));
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ correct: true, hinted: true }));
  });

  it('ignores taps after the answer is found', async () => {
    const onComplete = jest.fn();
    const q = question();
    await render(<ChoiceQuestionView question={q} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId(`answer-${q.answerId}`));
    await fireEvent.press(screen.getByTestId(`answer-${q.answerId}`));
    await act(async () => {
      jest.advanceTimersByTime(2000);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

describe('MemoryBoardView (FE-2.3)', () => {
  it('completes when every pair is matched and grades words by misses', async () => {
    const board = buildMemoryBoard(POOL.slice(0, 3), seededRng(2))!;
    const onComplete = jest.fn();
    await render(<MemoryBoardView board={board} onComplete={onComplete} />);
    const cardOf = (wordId: string, face: 'sign' | 'picture') => screen.getByTestId(`card-${wordId}:${face}`);

    // one deliberate mismatch between two words
    const [a, b] = board.words;
    await fireEvent.press(cardOf(a!.id, 'sign'));
    await fireEvent.press(cardOf(b!.id, 'picture'));
    await act(async () => {
      jest.advanceTimersByTime(1500);
    });

    for (const w of board.words) {
      await fireEvent.press(cardOf(w.id, 'sign'));
      await fireEvent.press(cardOf(w.id, 'picture'));
    }
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
    const outcomes = onComplete.mock.calls[0][0] as Array<{ wordId: string; hinted: boolean; correct: boolean }>;
    expect(outcomes).toHaveLength(3);
    expect(outcomes.find(o => o.wordId === a!.id)).toMatchObject({ correct: true, hinted: true });
    expect(outcomes.find(o => o.wordId === board.words[2]!.id)).toMatchObject({ correct: true, hinted: false });
  });

  it('locks the board while a mismatch is showing', async () => {
    const board = buildMemoryBoard(POOL.slice(0, 3), seededRng(2))!;
    const onComplete = jest.fn();
    await render(<MemoryBoardView board={board} onComplete={onComplete} />);
    const [a, b, c] = board.words;
    await fireEvent.press(screen.getByTestId(`card-${a!.id}:sign`));
    await fireEvent.press(screen.getByTestId(`card-${b!.id}:picture`));
    // a third tap during the mismatch is ignored, so c never gets a miss counted
    await fireEvent.press(screen.getByTestId(`card-${c!.id}:sign`));
    await act(async () => {
      jest.advanceTimersByTime(1500);
    });
    for (const w of board.words) {
      await fireEvent.press(screen.getByTestId(`card-${w.id}:sign`));
      await fireEvent.press(screen.getByTestId(`card-${w.id}:picture`));
    }
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    const outcomes = onComplete.mock.calls[0][0] as Array<{ wordId: string; hinted: boolean }>;
    expect(outcomes.find(o => o.wordId === c!.id)?.hinted).toBe(false);
  });
});

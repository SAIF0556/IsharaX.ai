import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { SignBackScreen } from '@/features/play/SignBackScreen';
import { initI18n } from '@/i18n';

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: jest.fn(), canGoBack: () => true }),
}));

jest.mock('@/app/session', () => {
  const state = { language: 'en', reducedMotion: true };
  const useSession = (selector: (s: typeof state) => unknown) => selector(state);
  return { useCurrentProfile: () => ({ id: 'kid' }), useSession };
});

jest.mock('@/features/study/useStudyScope', () => ({
  useStudyScope: () => ({ scope: null, label: null }),
}));

jest.mock('@/features/study/studyScope', () => ({
  loadPool: jest.fn(async () => null),
  readStudyScope: () => null,
}));

const mockRecordAnswer = jest.fn();
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    journal: { list: async () => [] },
    review: {
      listDue: async () => [],
      listStates: async () => [],
      getState: async () => null,
      recordAnswer: (...args: unknown[]) => mockRecordAnswer(...args),
      logAnswer: (...args: unknown[]) => mockRecordAnswer(...args),
      masteredWordIds: async () => [],
    },
    rewards: {
      applySession: async () => ({
        newPlants: 0,
        newBadges: [],
        rewards: { stars: 0, streak: { days: 1, lastDay: 1 }, garden: [] },
      }),
    },
    words: { getMany: async () => [], listAll: async () => [] },
    books: { list: async () => [] },
    library: null,
    libraryWords: { list: async () => [] },
  }),
}));

const mockLoadSession = jest.fn();
const mockRecordOutcome = jest.fn();
const mockFinishSession = jest.fn();
jest.mock('@/features/play/playSession', () => ({
  loadSession: (...args: unknown[]) => mockLoadSession(...args),
  recordOutcome: (...args: unknown[]) => mockRecordOutcome(...args),
  finishSession: (...args: unknown[]) => mockFinishSession(...args),
}));

jest.mock('@/features/play/ChoiceQuestionView', () => {
  const ReactActual = require('react');
  const { Pressable, Text } = require('react-native');
  return {
    ChoiceQuestionView: ({ question, onComplete }: { question: { target: { id: string } }; onComplete: (o: unknown) => void }) =>
      ReactActual.createElement(
        Pressable,
        {
          testID: `answer-${question.target.id}`,
          onPress: () => onComplete({ wordId: question.target.id, correct: true, hinted: false, responseMs: 500 }),
        },
        ReactActual.createElement(Text, null, question.target.id),
      ),
  };
});

jest.mock('@/features/play/LibraryChoiceView', () => ({ LibraryChoiceView: () => null }));
jest.mock('@/features/play/BuildWordView', () => ({ BuildWordView: () => null }));
jest.mock('@/features/play/MemoryBoardView', () => ({ MemoryBoardView: () => null }));
jest.mock('@/features/library/LibraryCardView', () => ({ LibraryCardView: () => null }));
jest.mock('@/features/library/PraiseSign', () => ({ PraiseSign: () => null }));
jest.mock('@/features/play/Confetti', () => ({ Confetti: () => null }));
jest.mock('@/features/rewards/GardenView', () => ({ GardenView: () => null }));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

describe('SignBackScreen error resilience', () => {
  it('advances to the next item instead of getting stuck when recordOutcome rejects', async () => {
    mockLoadSession.mockResolvedValue({
      items: [
        { question: { mode: 'sign_picture', target: { id: 'w_1' }, options: [] }, wordIds: ['w_1'] },
        { question: { mode: 'sign_picture', target: { id: 'w_2' }, options: [] }, wordIds: ['w_2'] },
      ],
      schedulable: new Set(['w_1', 'w_2']),
      starred: new Set(),
      dueCount: 0,
      newCount: 2,
      medium: null,
      poolFallback: false,
    });
    mockRecordOutcome.mockRejectedValueOnce(new Error('sqlite busy')).mockResolvedValueOnce(2);
    mockFinishSession.mockResolvedValue({
      newPlants: 0,
      newBadges: [],
      rewards: { stars: 2, streak: { days: 1, lastDay: 1 }, garden: [] },
    });

    await render(
      <SignBackScreen
        {...({ navigation: { goBack: jest.fn() }, route: { params: {} } } as unknown as ComponentProps<typeof SignBackScreen>)}
      />,
    );
    await act(async () => {});

    expect(screen.getByTestId('answer-w_1')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('answer-w_1'));
    expect(screen.getByTestId('answer-w_2')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('answer-w_2'));
    expect(screen.getByTestId('summary-done')).toBeTruthy();
  });
});

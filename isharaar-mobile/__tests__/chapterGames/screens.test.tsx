import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { signMatchId } from '@/chapterGames/signMatch';
import type { ChapterGame } from '@/chapterGames/types';
import { ChapterGameListScreen } from '@/features/chapterGames/ChapterGameListScreen';
import { ChapterGamePlayScreen } from '@/features/chapterGames/ChapterGamePlayScreen';
import { ChapterGamesScreen } from '@/features/chapterGames/ChapterGamesScreen';
import { ChapterGamesSubjectScreen } from '@/features/chapterGames/ChapterGamesSubjectScreen';
import { PlayPane } from '@/features/play/PlayPane';
import { initI18n } from '@/i18n';
import { FIXTURE } from './_support/fixture';

const mockSession = { language: 'en', reducedMotion: true, videoSpeed: 1 };
const mockStore: { klass: number | null; medium: 'hi' | 'en' | null; stars: Map<string, Record<string, number>> } = { klass: null, medium: null, stars: new Map() };
const mockSigns: { videos: Array<{ id: number; title: string; lang: 'en' | 'hi'; variant: number; driveId: string; bytes: number; inBooks: boolean; gloss: string }> } = { videos: [] };

jest.mock('@/app/session', () => ({
  useSession: (select: (s: typeof mockSession) => unknown) => select(mockSession),
  useCurrentProfile: () => ({ id: 'learner-1' }),
}));
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getStudyClass: () => mockStore.klass,
    getStudyMedium: () => mockStore.medium,
    getGameStars: (id: string) => mockStore.stars.get(id) ?? {},
    setGameStars: (id: string, stars: Record<string, number>) => mockStore.stars.set(id, stars),
    getSessionLength: () => 'normal',
    setSessionLength: () => {},
  },
}));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: () => {} }),
  usePreventRemove: () => {},
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    library: { videos: async () => mockSigns.videos },
    rewards: { get: async () => null },
  }),
}));
jest.mock('@/features/library/SignPlayer', () => ({ SignPlayer: () => null }));
jest.mock('@/features/play/Confetti', () => ({
  Confetti: () => require('react').createElement('Text', { testID: 'confetti' }, 'confetti'),
}));
jest.mock('@/features/study/useStudyScope', () => ({ useStudyScope: () => ({ scope: null, subjects: [], label: null, setSubject: () => {} }) }));
jest.mock('@/features/study/SubjectChooser', () => ({ SubjectChooser: () => null }));
// The real Class 6 Science chapter 4 is written by its own author; these tests use a fixed copy.
jest.mock('@/chapterGames', () => {
  const actual = jest.requireActual('@/chapterGames');
  const { FIXTURE: fixture } = require('./_support/fixture');
  const swap = (c: { subject: string; chapter: number } | undefined) => (c && c.subject === 'science' && c.chapter === 4 ? fixture : c);
  return {
    ...actual,
    chapterGames: (k: number, s: string, n: number) => swap(actual.chapterGames(k, s, n)),
    chapterGamesOf: (k: number, s: string) => actual.chapterGamesOf(k, s).map(swap),
  };
});

const nav = () => ({ navigate: jest.fn(), goBack: jest.fn(), replace: jest.fn() });
const props = <T,>(params: object | undefined, navigation = nav()) => ({ navigation, route: { params } }) as unknown as T;
const signVideos = (lang: 'en' | 'hi', n: number) =>
  Array.from({ length: n }, (_, i) => ({ id: i + 1, title: lang === 'hi' ? `चुंबक${i + 1}` : `magnet${i + 1}`, lang, variant: 1, driveId: `drive${i + 1}`, bytes: 1, inBooks: false, gloss: '' }));
const game = <K extends ChapterGame['kind']>(kind: K) => FIXTURE.games.find(g => g.kind === kind) as Extract<ChapterGame, { kind: K }>;
const play = (gameId: string, navigation = nav()) =>
  render(<ChapterGamePlayScreen {...props<ComponentProps<typeof ChapterGamePlayScreen>>({ klass: 6, subject: 'science', chapter: 4, gameId }, navigation)} />);
const press = (testID: string) => fireEvent.press(screen.getByTestId(testID));

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockSession.language = 'en';
  mockSession.reducedMotion = true;
  mockStore.klass = null;
  mockStore.medium = null;
  mockStore.stars.clear();
  mockSigns.videos = [];
});

describe('Play tab entry', () => {
  it('opens Chapter games', async () => {
    const onChapterGames = jest.fn();
    const noop = () => {};
    await render(
      <PlayPane onSignBack={noop} onGame={noop} onGarden={noop} onHunt={noop} onTeachMummy={noop} onTeacherWords={noop} onSignName={noop} onChapterGames={onChapterGames} />,
    );
    await press('play-chapter-games');
    expect(onChapterGames).toHaveBeenCalled();
  });

  it('reads the star and flower counts with their meaning, not as bare numbers (audit W-9)', async () => {
    const noop = () => {};
    await render(
      <PlayPane onSignBack={noop} onGame={noop} onGarden={noop} onHunt={noop} onTeachMummy={noop} onTeacherWords={noop} onSignName={noop} />,
    );
    expect(screen.getByTestId('play-stars').props).toMatchObject({ accessible: true, accessibilityLabel: '0 stars' });
    expect(screen.getByTestId('play-flowers').props).toMatchObject({ accessible: true, accessibilityLabel: '0 flowers' });
  });
});

describe('ChapterGamesScreen (class, then subject)', () => {
  it('starts on the learner\'s study class and says when a class has no games yet', async () => {
    mockStore.klass = 7;
    const navigation = nav();
    await render(<ChapterGamesScreen {...props<ComponentProps<typeof ChapterGamesScreen>>(undefined, navigation)} />);
    expect(screen.getByTestId('games-class-soon')).toBeTruthy();
    expect(screen.getByTestId('games-class-7').props.accessibilityLabel).toContain('Your class');
    await press('games-class-6');
    expect(screen.queryByTestId('games-class-soon')).toBeNull();
    await press('games-subject-science');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGamesSubject', { klass: 6, subject: 'science' });
  });

  it('defaults to Class 6 when no class is chosen and lists every subject', async () => {
    await render(<ChapterGamesScreen {...props<ComponentProps<typeof ChapterGamesScreen>>(undefined)} />);
    ['maths', 'science', 'social', 'hindi', 'english', 'arts', 'physical', 'vocational'].forEach(s => expect(screen.getByTestId(`games-subject-${s}`)).toBeTruthy());
  });
});

describe('ChapterGamesSubjectScreen (chapters)', () => {
  it('lists the chapters with both titles and the games count, and opens one', async () => {
    const navigation = nav();
    mockStore.stars.set('learner-1', { 'science-ch4-magnet-quiz': 3 });
    await render(<ChapterGamesSubjectScreen {...props<ComponentProps<typeof ChapterGamesSubjectScreen>>({ klass: 6, subject: 'science' }, navigation)} />);
    expect(screen.getByText('Exploring Magnets')).toBeTruthy();
    expect(screen.getByText(/^चुंबकों को जानें · 6 games · 3 of 18 stars$/)).toBeTruthy();
    await press('games-chapter-4');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGameList', { klass: 6, subject: 'science', chapter: 4 });
  });

  it('shows titles in the study medium first', async () => {
    mockStore.medium = 'hi';
    await render(<ChapterGamesSubjectScreen {...props<ComponentProps<typeof ChapterGamesSubjectScreen>>({ klass: 6, subject: 'science' })} />);
    expect(screen.getByText('चुंबकों को जानें')).toBeTruthy();
  });
});

describe('ChapterGameListScreen', () => {
  it('lists the chapter\'s games with stars, adds the sign game when there are enough signs, and opens a game', async () => {
    mockSigns.videos = signVideos('en', 5);
    mockStore.stars.set('learner-1', { 'science-ch4-sort': 2 });
    const navigation = nav();
    await render(<ChapterGameListScreen {...props<ComponentProps<typeof ChapterGameListScreen>>({ klass: 6, subject: 'science', chapter: 4 }, navigation)} />);
    await act(async () => {});
    FIXTURE.games.forEach(g => expect(screen.getByTestId(`game-${g.id}`)).toBeTruthy());
    expect(screen.getByTestId(`game-${signMatchId('science', 4)}`)).toBeTruthy();
    expect(screen.getByTestId('game-science-ch4-sort').props.accessibilityLabel).toContain('Best: 2 of 3 stars');
    expect(screen.getByTestId('game-science-ch4-match').props.accessibilityLabel).toContain('Not played yet');
    await press('game-science-ch4-magnet-quiz');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGamePlay', { klass: 6, subject: 'science', chapter: 4, gameId: 'science-ch4-magnet-quiz' });
  });

  it('leaves the sign game out when the medium has too few signs, and says when a chapter has no games', async () => {
    mockStore.medium = 'hi';
    mockSigns.videos = signVideos('en', 8);
    await render(<ChapterGameListScreen {...props<ComponentProps<typeof ChapterGameListScreen>>({ klass: 6, subject: 'arts', chapter: 99 })} />);
    await act(async () => {});
    expect(screen.queryByTestId(`game-${signMatchId('arts', 99)}`)).toBeNull();
    expect(screen.getByTestId('games-none')).toBeTruthy();
  });

  it('links to the chapter\'s picture lessons when it has some', async () => {
    const navigation = nav();
    await render(<ChapterGameListScreen {...props<ComponentProps<typeof ChapterGameListScreen>>({ klass: 6, subject: 'maths', chapter: 6 }, navigation)} />);
    await act(async () => {});
    await press('games-open-lessons');
    expect(navigation.navigate).toHaveBeenCalledWith('ConceptList', { klass: 6, chapter: 6, subject: 'maths' });
  });
});

describe('ChapterGamePlayScreen', () => {
  it('plays a quiz: Next waits for an answer, all right first time gives 3 stars and a celebration', async () => {
    mockSession.reducedMotion = false;
    const quiz = game('quiz');
    await play(quiz.id);
    expect(screen.getByText(quiz.intro?.en ?? '')).toBeTruthy();
    for (let r = 0; r < quiz.rounds.length; r++) {
      expect(screen.getByTestId('game-next').props.accessibilityState.disabled).toBe(true);
      await press(`game-option-${quiz.rounds[r]?.answer}`);
      expect(screen.getByTestId('game-feedback').props.children).toContain('Right!');
      await press('game-next');
    }
    expect(screen.getByTestId('game-finished')).toBeTruthy();
    expect(screen.getByTestId('game-stars').props.accessibilityLabel).toBe('3 stars');
    expect(screen.getByTestId('confetti')).toBeTruthy();
    expect(mockStore.stars.get('learner-1')).toEqual({ [quiz.id]: 3 });
  });

  it('after two wrong tries shows the right answer with the reason, and nothing is lost', async () => {
    const quiz = game('quiz');
    await play(quiz.id);
    const round = quiz.rounds[0]!;
    const wrong = round.options.map((_, i) => i).filter(i => i !== round.answer);
    await press(`game-option-${wrong[0]}`);
    expect(screen.getByTestId('game-feedback').props.children).toBe('Not quite. Try again.');
    expect(screen.getByTestId('game-next').props.accessibilityState.disabled).toBe(true);
    await press(`game-option-${wrong[1]}`);
    expect(screen.getByTestId('game-feedback').props.children).toBe(`Here is the right answer. ${round.why.en}`);
    expect(screen.getByTestId(`game-option-${round.answer}`).props.accessibilityLabel).toContain('Here is the right answer.');
    expect(screen.getByTestId('game-next').props.accessibilityState.disabled).toBe(false);
  });

  it('keeps the best stars and skips the celebration when motion is off', async () => {
    const tf = game('true_false');
    mockStore.stars.set('learner-1', { [tf.id]: 3 });
    await play(tf.id);
    for (const round of tf.rounds) {
      // Always the wrong answer first: one wrong try shows the answer (only two options).
      await press(`game-option-${round.isTrue ? 1 : 0}`);
      await press('game-next');
    }
    expect(screen.getByTestId('game-stars').props.accessibilityLabel).toBe('1 star');
    expect(screen.queryByTestId('confetti')).toBeNull();
    expect(mockStore.stars.get('learner-1')).toEqual({ [tf.id]: 3 });
    await press('game-again');
    expect(screen.getByTestId('game-round').props.children).toContain('Round 1 of 5');
  });

  it('plays fill in the blank and fills the gap once answered', async () => {
    const fill = game('fill_blank');
    await play(fill.id);
    const round = fill.rounds[0]!;
    expect(screen.getAllByText(/______/).length).toBeGreaterThan(0);
    await press(`game-option-${round.answer}`);
    expect(screen.queryAllByText(/______/)).toHaveLength(0);
    expect(screen.getAllByText(round.options[round.answer]?.en ?? '').length).toBe(2);
  });

  it('plays match: a left card, then its partner; two wrong partners pair it for the learner', async () => {
    const match = game('match');
    await play(match.id);
    await press('game-left-0');
    expect(screen.getByTestId('game-left-0').props.accessibilityLabel).toContain('selected');
    await press('game-right-1');
    expect(screen.getByTestId('game-feedback').props.children).toBe('Not quite. Try again.');
    await press('game-right-2');
    expect(screen.getByTestId('game-left-0').props.accessibilityLabel).toMatch(/^1\. .*Here is the right answer\.$/);
    await press('game-left-1');
    await press('game-right-1');
    await press('game-left-2');
    await press('game-right-2');
    expect(screen.getByTestId('game-right-2').props.accessibilityLabel).toMatch(/^3\. .*matched$/);
    expect(screen.getByTestId('game-next').props.accessibilityState.disabled).toBe(false);
  });

  it('plays order: cards go in one by one, numbered', async () => {
    const order = game('order');
    await play(order.id);
    await press('game-item-1');
    expect(screen.getByTestId('game-feedback').props.children).toBe('Not quite. Try again.');
    await press('game-item-0');
    expect(screen.getByTestId('game-placed-0').props.children).toBe(`1. ${order.rounds[0]?.items[0]?.en}`);
    await press('game-item-1');
    await press('game-item-2');
    expect(screen.getByTestId('game-feedback').props.children).toBe(`Right! ${order.rounds[0]?.why?.en}`);
  });

  it('plays sort: one item at a time into its group', async () => {
    const sort = game('sort');
    await play(sort.id);
    const round = sort.rounds[0]!;
    expect(screen.getByTestId('game-sort-item').props.children).toBe(round.items[0]?.text.en);
    await press(`game-bin-${1 - (round.items[0]?.bin ?? 0)}`);
    expect(screen.getByTestId('game-feedback').props.children).toBe('Not quite. Try again.');
    for (const item of round.items) {
      await press(`game-bin-${item.bin}`);
    }
    expect(screen.getByTestId('game-next').props.accessibilityState.disabled).toBe(false);
  });

  it('plays the sign game from the chapter\'s signs, in the learner\'s medium', async () => {
    mockStore.medium = 'hi';
    mockSigns.videos = signVideos('hi', 4);
    await play(signMatchId('science', 4));
    await act(async () => {});
    expect(screen.getByTestId('game-round').props.children).toContain('Round 1 of 4');
    expect(screen.getAllByText(/^चुंबक\d$/).length).toBe(4);
  });

  it('shows the content in Hindi in Hindi medium', async () => {
    mockStore.medium = 'hi';
    const quiz = game('quiz');
    await play(quiz.id);
    expect(screen.getByTestId('game-question').props.children).toBe(quiz.rounds[0]?.question.hi);
  });

  it('says so for a game that does not exist', async () => {
    await play('science-ch4-nope');
    expect(screen.getByTestId('game-not-found')).toBeTruthy();
  });
});

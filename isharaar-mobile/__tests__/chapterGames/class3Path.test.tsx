/**
 * A Class 3 learner's whole path through the real registries: class, subjects (EVS included), chapters ("coming
 * soon" for one with nothing yet), a chapter's games with the class-aware sign game, playing it, and the chapter's
 * picture lessons both ways. Class 3 Maths chapter 5 is swapped for the worked example (its real file is written
 * by its own author) and chapter 4 is held empty, so these tests do not change as content lands. A chapter whose
 * Signs Library topic is missing simply has no sign game: no crash, nothing logged.
 */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { chapterGames } from '@/chapterGames';
import { signMatchId } from '@/chapterGames/signMatch';
import { ChapterGameListScreen } from '@/features/chapterGames/ChapterGameListScreen';
import { ChapterGamePlayScreen } from '@/features/chapterGames/ChapterGamePlayScreen';
import { chapterGameIds, ChapterGamesScreen } from '@/features/chapterGames/ChapterGamesScreen';
import { ChapterGamesSubjectScreen } from '@/features/chapterGames/ChapterGamesSubjectScreen';
import { useChapterSignGame } from '@/features/chapterGames/useChapterSignGame';
import { ConceptListScreen } from '@/features/concepts/ConceptListScreen';
import { PictureLessonsCard } from '@/features/concepts/PictureLessonsCard';
import { initI18n } from '@/i18n';
import { PRIMARY_FIXTURE } from './_support/fixturePrimary';

type Video = { id: number; title: string; lang: 'en' | 'hi'; variant: number; driveId: string; bytes: number; inBooks: boolean; gloss: string };

const mockSession = { language: 'en', reducedMotion: true, videoSpeed: 1 };
const mockStore: { klass: number | null; medium: 'hi' | 'en' | null; stars: Map<string, Record<string, number>> } = { klass: 3, medium: null, stars: new Map() };
const mockLibrary: { videos: jest.Mock<Promise<Video[]>, [string, number, number]>; broken: boolean } = {
  videos: jest.fn<Promise<Video[]>, [string, number, number]>(async () => []),
  broken: false,
};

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
    getLessonsDone: () => [],
    setLessonsDone: () => {},
  },
}));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: () => {} }),
  usePreventRemove: () => {},
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => {
    if (mockLibrary.broken) {
      throw new Error('no database');
    }
    return { library: { videos: mockLibrary.videos }, rewards: { get: async () => null } };
  },
}));
jest.mock('@/features/library/SignPlayer', () => ({ SignPlayer: () => null }));
jest.mock('@/features/play/Confetti', () => ({ Confetti: () => null }));
jest.mock('@/chapterGames/class3/maths/ch4', () => ({
  CHAPTER_4_GAMES: { ...jest.requireActual('@/chapterGames/class3/maths/ch4').CHAPTER_4_GAMES, games: [] },
}));
jest.mock('@/chapterGames/class3/maths/ch5', () => ({ CHAPTER_5_GAMES: require('./_support/fixturePrimary').PRIMARY_FIXTURE }));
jest.mock('@/lineart/lessons/class3/maths/ch4', () => ({
  CHAPTER_4: { ...jest.requireActual('@/lineart/lessons/class3/maths/ch4').CHAPTER_4, sections: [], lessons: [] },
}));
jest.mock('@/lineart/lessons/class3/maths/ch5', () => ({ CHAPTER_5: require('../lineart/_support/fixturePrimary').PRIMARY_LESSONS_FIXTURE }));

const nav = () => ({ navigate: jest.fn(), goBack: jest.fn(), replace: jest.fn() });
const props = <T,>(params: object | undefined, navigation = nav()) => ({ navigation, route: { params } }) as unknown as T;
const signVideos = (lang: 'en' | 'hi', n: number): Video[] =>
  Array.from({ length: n }, (_, i) => ({ id: i + 1, title: lang === 'hi' ? `आकृति${i + 1}` : `shape${i + 1}`, lang, variant: 1, driveId: `d${i + 1}`, bytes: 1, inBooks: false, gloss: '' }));
const press = (testID: string) => fireEvent.press(screen.getByTestId(testID));
const SIGNS = signMatchId('maths', 5, 3);

let consoleError: jest.SpyInstance;
let consoleWarn: jest.SpyInstance;

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockStore.klass = 3;
  mockStore.medium = null;
  mockStore.stars.clear();
  mockLibrary.broken = false;
  mockLibrary.videos.mockReset();
  mockLibrary.videos.mockImplementation(async () => []);
  consoleError = jest.spyOn(console, 'error');
  consoleWarn = jest.spyOn(console, 'warn');
});
afterEach(() => {
  consoleError.mockRestore();
  consoleWarn.mockRestore();
});

describe('Class 3: class and subjects', () => {
  it('opens on the learner\'s class, lists its six subjects with EVS second, and opens one', async () => {
    const navigation = nav();
    await render(<ChapterGamesScreen {...props<ComponentProps<typeof ChapterGamesScreen>>(undefined, navigation)} />);
    expect(screen.queryByTestId('games-class-soon')).toBeNull();
    expect(screen.getByTestId('games-class-3').props.accessibilityLabel).not.toContain('Coming soon');
    const ids = screen.getAllByTestId(/^games-subject-/).map(r => r.props.testID);
    expect(ids).toEqual(['maths', 'evs', 'hindi', 'english', 'arts', 'physical'].map(s => `games-subject-${s}`));
    expect(screen.getByText('The World Around Us')).toBeTruthy();
    await press('games-subject-evs');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGamesSubject', { klass: 3, subject: 'evs' });
  });

  it('lists only Maths, Hindi and English in Class 1', async () => {
    mockStore.klass = 1;
    await render(<ChapterGamesScreen {...props<ComponentProps<typeof ChapterGamesScreen>>(undefined)} />);
    expect(screen.getAllByTestId(/^games-subject-/).map(r => r.props.testID)).toEqual(['games-subject-maths', 'games-subject-hindi', 'games-subject-english']);
  });
});

describe('Class 3: chapters of a subject', () => {
  it('lists every chapter with both titles, games and stars where there are some, "coming soon" elsewhere', async () => {
    const navigation = nav();
    mockStore.stars.set('learner-1', { 'c3-maths-ch5-shape-quiz': 2 });
    await render(<ChapterGamesSubjectScreen {...props<ComponentProps<typeof ChapterGamesSubjectScreen>>({ klass: 3, subject: 'maths' }, navigation)} />);
    expect(screen.getAllByTestId(/^games-chapter-/).length).toBe(14);
    expect(screen.getByText('Fun with Shapes')).toBeTruthy();
    expect(screen.getByText('आकृतियों के साथ आनंद · 5 games · 2 of 15 stars')).toBeTruthy();
    expect(screen.getByText('नानी माँ के साथ छुट्टियाँ · Coming soon')).toBeTruthy();
    await press('games-chapter-5');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGameList', { klass: 3, subject: 'maths', chapter: 5 });
  });

  it('titles EVS chapters from the book, in the study medium first', async () => {
    mockStore.medium = 'hi';
    await render(<ChapterGamesSubjectScreen {...props<ComponentProps<typeof ChapterGamesSubjectScreen>>({ klass: 3, subject: 'evs' })} />);
    expect(screen.getAllByTestId(/^games-chapter-/).length).toBe(12);
    expect(screen.getByText('कुछ खोज पेड़-पौधों की')).toBeTruthy();
  });
});

describe('Class 3: a chapter\'s games', () => {
  it('lists the written games and the sign game from the chapter\'s own topic, and links to its lessons', async () => {
    mockLibrary.videos.mockImplementation(async () => signVideos('en', 5));
    const navigation = nav();
    await render(<ChapterGameListScreen {...props<ComponentProps<typeof ChapterGameListScreen>>({ klass: 3, subject: 'maths', chapter: 5 }, navigation)} />);
    await act(async () => {});
    expect(mockLibrary.videos).toHaveBeenCalledWith('class3.maths.5', 0, expect.any(Number));
    expect(screen.getByText('Fun with Shapes')).toBeTruthy();
    PRIMARY_FIXTURE.games.forEach(g => expect(screen.getByTestId(`game-${g.id}`)).toBeTruthy());
    expect(screen.getByTestId(`game-${SIGNS}`)).toBeTruthy();
    await press('games-open-lessons');
    expect(navigation.navigate).toHaveBeenCalledWith('ConceptList', { klass: 3, chapter: 5, subject: 'maths' });
    await press('game-c3-maths-ch5-match');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGamePlay', { klass: 3, subject: 'maths', chapter: 5, gameId: 'c3-maths-ch5-match' });
  });

  it('reads an EVS chapter\'s signs from the library\'s `world` topic', async () => {
    await render(<ChapterGameListScreen {...props<ComponentProps<typeof ChapterGameListScreen>>({ klass: 3, subject: 'evs', chapter: 4 })} />);
    await act(async () => {});
    expect(mockLibrary.videos).toHaveBeenCalledWith('class3.world.4', 0, expect.any(Number));
  });

  it('counts a played sign game towards the chapter\'s stars under its Class 3 id', () => {
    const c = chapterGames(3, 'maths', 5);
    expect(c).toBeDefined();
    expect(chapterGameIds(c as NonNullable<typeof c>, { [SIGNS]: 2 })).toContain('c3-maths-ch5-signs');
  });
});

describe('Class 3: Sign Match when the topic is missing', () => {
  it('shows "coming soon" for a stub chapter whose topic has no signs, with nothing logged', async () => {
    await render(<ChapterGameListScreen {...props<ComponentProps<typeof ChapterGameListScreen>>({ klass: 3, subject: 'maths', chapter: 4 })} />);
    await act(async () => {});
    expect(screen.getByTestId('games-none')).toBeTruthy();
    expect(screen.queryByTestId(`game-${signMatchId('maths', 4, 3)}`)).toBeNull();
    expect(screen.queryByTestId('games-open-lessons')).toBeNull();
    expect(consoleError).not.toHaveBeenCalled();
    expect(consoleWarn).not.toHaveBeenCalled();
  });

  it('gives no sign game, quietly, when the library cannot be read or the topic lookup fails', async () => {
    const seen: Array<unknown> = [];
    function Probe({ topicId }: { topicId: string }) {
      seen.push(useChapterSignGame(3, 'maths', 4, topicId, 'en'));
      return null;
    }
    mockLibrary.broken = true;
    await render(<Probe topicId="class3.maths.4" />);
    await act(async () => {});
    expect(seen[seen.length - 1]).toBeNull();
    mockLibrary.broken = false;
    mockLibrary.videos.mockImplementation(async () => {
      throw new Error('no such topic');
    });
    await render(<Probe topicId="class3.maths.99" />);
    await act(async () => {});
    expect(seen[seen.length - 1]).toBeNull();
    expect(consoleError).not.toHaveBeenCalled();
    expect(consoleWarn).not.toHaveBeenCalled();
  });

  it('says "not found" rather than crashing when a missing sign game is opened', async () => {
    await render(<ChapterGamePlayScreen {...props<ComponentProps<typeof ChapterGamePlayScreen>>({ klass: 3, subject: 'maths', chapter: 4, gameId: signMatchId('maths', 4, 3) })} />);
    await act(async () => {});
    expect(screen.getByTestId('game-not-found')).toBeTruthy();
    expect(consoleError).not.toHaveBeenCalled();
  });
});

describe('Class 3: playing', () => {
  it('plays the Class 3 sign game in the learner\'s medium', async () => {
    mockStore.medium = 'hi';
    mockLibrary.videos.mockImplementation(async () => signVideos('hi', 4));
    await render(<ChapterGamePlayScreen {...props<ComponentProps<typeof ChapterGamePlayScreen>>({ klass: 3, subject: 'maths', chapter: 5, gameId: SIGNS })} />);
    await act(async () => {});
    expect(screen.getByTestId('game-round').props.children).toContain('Round 1 of 4');
  });

  it('opens a written Class 3 game by its id', async () => {
    const tf = PRIMARY_FIXTURE.games.find(g => g.kind === 'true_false');
    await render(<ChapterGamePlayScreen {...props<ComponentProps<typeof ChapterGamePlayScreen>>({ klass: 3, subject: 'maths', chapter: 5, gameId: tf?.id })} />);
    expect(screen.getByTestId('game-round').props.children).toContain('Round 1 of 5');
  });
});

describe('Class 3: picture lessons', () => {
  it('opens the chapter\'s lessons and links back to its games', async () => {
    const navigation = nav();
    await render(<ConceptListScreen {...props<ComponentProps<typeof ConceptListScreen>>({ klass: 3, subject: 'maths', chapter: 5 }, navigation)} />);
    expect(screen.getAllByText('Fun with Shapes').length).toBeGreaterThan(0);
    expect(screen.getByText('A triangle')).toBeTruthy();
    await press('concept-chapter-games');
    expect(navigation.navigate).toHaveBeenCalledWith('ChapterGameList', { klass: 3, subject: 'maths', chapter: 5 });
  });

  it('offers the lessons on the chapter\'s library topic, with its class, and not on a stub chapter', async () => {
    const open = jest.fn();
    const { rerender } = await render(<PictureLessonsCard topicId="class3.maths.4" onOpen={open} />);
    expect(screen.queryByTestId('picture-lessons')).toBeNull();
    await rerender(<PictureLessonsCard topicId="class3.maths.5" onOpen={open} />);
    await press('picture-lessons');
    expect(open).toHaveBeenCalledWith(5, 3);
  });
});

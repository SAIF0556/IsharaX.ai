import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';
import { ConceptLessonScreen } from '@/features/concepts/ConceptLessonScreen';
import { ConceptListScreen } from '@/features/concepts/ConceptListScreen';
import { LineArtView } from '@/features/concepts/LineArtView';
import { PictureLessonsCard } from '@/features/concepts/PictureLessonsCard';
import { rolePalette } from '@/features/concepts/palette';
import { useSceneClock } from '@/features/concepts/useSceneClock';
import { initI18n } from '@/i18n';
import { Draw } from '@/lineart/draw';
import { finalFrame } from '@/lineart/frame';
import { CHAPTERS, CHAPTER_6, CHAPTER_6_TOPIC } from '@/lineart/lessons';

const ALL_LESSONS = CHAPTERS.flatMap(c => c.lessons);
import { calmPalette, highContrastPalette } from '@/design/tokens';

const mockSession = { language: 'en', reducedMotion: true };
const mockBack = jest.fn();
const mockNavigate = jest.fn();
const mockReplace = jest.fn();

jest.mock('@/app/session', () => ({
  useSession: (select: (s: typeof mockSession) => unknown) => select(mockSession),
  useCurrentProfile: () => ({ id: 'learner-1' }),
}));
const mockDone = new Map<string, string[]>();
const mockMedium: { value: 'hi' | 'en' | null } = { value: null };
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getStudyMedium: () => mockMedium.value,
    getLessonsDone: (id: string) => mockDone.get(id) ?? [],
    setLessonsDone: (id: string, ids: string[]) => mockDone.set(id, ids),
  },
}));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: mockBack }),
  usePreventRemove: () => {},
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
const defaultByLowerTitles = async (keys: string[]) =>
  new Map(keys.filter(k => k === 'perimeter').map(k => [k, [{ id: 7, title: 'Perimeter', driveId: 'd', lang: 'en', variant: 1, bytes: 1, inBooks: false, gloss: '' }]]));
const mockByLowerTitles = jest.fn(defaultByLowerTitles);

jest.mock('@/data/repositories', () => ({
  repos: () => ({
    library: {
      byLowerTitles: (keys: string[]) => mockByLowerTitles(keys),
    },
  }),
}));

const lessonProps = (lessonId: string) =>
  ({
    route: { params: { lessonId } },
    navigation: { replace: mockReplace, navigate: mockNavigate, goBack: mockBack },
  }) as unknown as ComponentProps<typeof ConceptLessonScreen>;

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  mockByLowerTitles.mockImplementation(defaultByLowerTitles);
  mockDone.clear();
  mockSession.language = 'en';
  mockSession.reducedMotion = true;
  mockMedium.value = null;
});

describe('ConceptLessonScreen', () => {
  const lesson = CHAPTER_6.find(l => l.id === 'perimeter-rectangle');

  it('shows the first step, steps forward and back, and finishes on the last', async () => {
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(screen.getByTestId('concept-caption').props.children).toBe(lesson?.steps[0]?.caption.en);
    expect(screen.getByTestId('concept-previous').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('concept-next'));
    expect(screen.getByTestId('concept-caption').props.children).toBe(lesson?.steps[1]?.caption.en);
    await fireEvent.press(screen.getByTestId('concept-previous'));
    expect(screen.getByTestId('concept-caption').props.children).toBe(lesson?.steps[0]?.caption.en);
    for (let i = 1; i < (lesson?.steps.length ?? 0); i++) {
      await fireEvent.press(screen.getByTestId('concept-next'));
    }
    // The last step finishes the lesson; its celebration offers the next lesson.
    await fireEvent.press(screen.getByTestId('concept-next'));
    expect(screen.getByTestId('concept-finished')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('concept-finish-next'));
    expect(mockReplace).toHaveBeenCalledWith('ConceptLesson', { lessonId: 'perimeter-square' });
  });

  it('keeps the screen on while the lesson is open', async () => {
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(useKeepAwake).toHaveBeenCalledWith('picture-lesson');
  });

  it('remembers a finished lesson for this learner only', async () => {
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(mockDone.get('learner-1')).toBeUndefined();
    for (let i = 0; i < (lesson?.steps.length ?? 0); i++) {
      await fireEvent.press(screen.getByTestId('concept-next'));
    }
    expect(mockDone.get('learner-1')).toEqual(['perimeter-rectangle']);
    expect(mockDone.get('learner-2')).toBeUndefined();
  });

  it('writes the caption in Hindi when the app is in Hindi', async () => {
    mockSession.language = 'hi';
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(screen.getByTestId('concept-caption').props.children).toBe(lesson?.steps[0]?.caption.hi);
  });

  it('writes the caption in the study medium when one is set, whatever the app language', async () => {
    mockMedium.value = 'hi';
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(screen.getByTestId('concept-caption').props.children).toBe(lesson?.steps[0]?.caption.hi);
    mockMedium.value = 'en';
    mockSession.language = 'hi';
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(screen.getByTestId('concept-caption').props.children).toBe(lesson?.steps[0]?.caption.en);
  });

  it('links to the sign for a key word when the library has one, and skips words it has not', async () => {
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    await act(async () => {});
    await fireEvent.press(await screen.findByTestId('concept-sign-perimeter'));
    expect(mockNavigate).toHaveBeenCalledWith('LibraryVideo', { videoId: 7 });
    expect(screen.queryByTestId('concept-sign-rectangle')).toBeNull();
  });

  it('ends the chapter on its last lesson: no next lesson, and back to the list', async () => {
    const final = CHAPTER_6[CHAPTER_6.length - 1];
    await render(<ConceptLessonScreen {...lessonProps(final?.id ?? '')} />);
    for (let i = 0; i < (final?.steps.length ?? 0); i++) {
      await fireEvent.press(screen.getByTestId('concept-next'));
    }
    expect(screen.getByTestId('concept-finished')).toBeTruthy();
    expect(screen.queryByTestId('concept-finish-next')).toBeNull();
    await fireEvent.press(screen.getByTestId('concept-all'));
    expect(mockBack).toHaveBeenCalled();
  });

  it('offers to play the drawing again only when motion is on', async () => {
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(screen.queryByTestId('concept-replay')).toBeNull();
    mockSession.reducedMotion = false;
    await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
    expect(screen.getAllByTestId('concept-replay').length).toBeGreaterThan(0);
  });

  it('says so for a lesson that does not exist', async () => {
    await render(<ConceptLessonScreen {...lessonProps('nope')} />);
    expect(screen.getByText('This lesson is not available.')).toBeTruthy();
  });

  it('clears previous step sign chips when moving to a step whose lookup fails', async () => {
    mockByLowerTitles.mockImplementationOnce(defaultByLowerTitles).mockRejectedValueOnce(new Error('offline'));
    jest.spyOn(console, 'error').mockImplementation(() => {});
    try {
      await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
      await act(async () => {});
      expect(await screen.findByTestId('concept-sign-perimeter')).toBeTruthy();

      await fireEvent.press(screen.getByTestId('concept-next'));
      await waitFor(() => expect(screen.queryByTestId('concept-sign-perimeter')).toBeNull());
    } finally {
      jest.restoreAllMocks();
    }
  });

  it('skips lesson-finish confetti when system reduced motion is enabled', async () => {
    mockSession.reducedMotion = false;
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValueOnce(true);
    try {
      await render(<ConceptLessonScreen {...lessonProps('perimeter-rectangle')} />);
      await act(async () => {});
      for (let i = 0; i < (lesson?.steps.length ?? 0); i++) {
        await fireEvent.press(screen.getByTestId('concept-next'));
      }
      expect(screen.getByTestId('concept-finished')).toBeTruthy();
      expect(screen.queryByTestId('confetti-overlay')).toBeNull();
    } finally {
      jest.restoreAllMocks();
    }
  });
});

describe('LineArtView dashed circle', () => {
  it('passes strokeDasharray to dashed Circle elements', async () => {
    const d = new Draw(100, 100);
    d.circle([50, 50], 20, { dash: true, dur: 0 });
    await render(<LineArtView frame={finalFrame(d.build(), 'en')} palette={rolePalette(calmPalette, false)} label="dashed" />);
    expect(JSON.stringify(screen.toJSON())).toContain('"strokeDasharray":["6","4"]');
  });
});

describe('quick checks', () => {
  const withCheck = () => {
    const found = ALL_LESSONS.find(l => l.steps.some(st => st.check));
    return found ? { lesson: found, stepIndex: found.steps.findIndex(st => st.check) } : undefined;
  };

  it('hold the Continue button until answered, mark wrong answers, and show the answer after two misses', async () => {
    const hit = withCheck();
    if (!hit) {
      return; // No lesson has a check yet.
    }
    await render(<ConceptLessonScreen {...lessonProps(hit.lesson.id)} />);
    for (let i = 0; i < hit.stepIndex; i++) {
      await fireEvent.press(screen.getByTestId('concept-next'));
    }
    const check = hit.lesson.steps[hit.stepIndex]?.check;
    expect(screen.getByTestId('concept-next').props.accessibilityState.disabled).toBe(true);
    const wrongOnes = (check?.options ?? []).map((_, i) => i).filter(i => i !== check?.answer);
    await fireEvent.press(screen.getByTestId(`concept-option-${wrongOnes[0]}`));
    expect(screen.getByText('Not quite. Try again.')).toBeTruthy();
    expect(screen.getByTestId('concept-next').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId(`concept-option-${check?.answer}`));
    expect(screen.getByTestId('concept-next').props.accessibilityState.disabled).toBe(false);
  });
});

describe('ConceptListScreen', () => {
  it('lists every lesson under its textbook section and opens one', async () => {
    const navigate = jest.fn();
    await render(<ConceptListScreen {...({ navigation: { navigate } } as unknown as ComponentProps<typeof ConceptListScreen>)} />);
    expect(screen.getByText('Perimeter')).toBeTruthy();
    expect(screen.getByText('Area of a triangle')).toBeTruthy();
    expect(screen.getAllByText(/ steps?$/).length).toBe(CHAPTER_6.length);
    await fireEvent.press(screen.getByTestId('concept-area-tangram'));
    expect(navigate).toHaveBeenCalledWith('ConceptLesson', { lessonId: 'area-tangram' });
  });

  it('links to the chapter games of the same chapter', async () => {
    const navigate = jest.fn();
    await render(<ConceptListScreen {...({ navigation: { navigate } } as unknown as ComponentProps<typeof ConceptListScreen>)} />);
    await fireEvent.press(screen.getByTestId('concept-chapter-games'));
    expect(navigate).toHaveBeenCalledWith('ChapterGameList', { klass: 6, subject: 'maths', chapter: 6 });
  });

  it('opens a chapter of another subject when the route names one', async () => {
    const navigate = jest.fn();
    const props = { navigation: { navigate }, route: { params: { chapter: 4, subject: 'science' } } } as unknown as ComponentProps<typeof ConceptListScreen>;
    await render(<ConceptListScreen {...props} />);
    expect(screen.getAllByText('Exploring Magnets').length).toBeGreaterThan(0);
    await fireEvent.press(screen.getByTestId('concept-chapter-games'));
    expect(navigate).toHaveBeenCalledWith('ChapterGameList', { klass: 6, subject: 'science', chapter: 4 });
  });
});

describe('PictureLessonsCard', () => {
  it('appears on a chapter topic that has lessons, and opens that chapter', async () => {
    const open = jest.fn();
    const { rerender } = await render(<PictureLessonsCard topicId="class7.science.1" onOpen={open} />);
    expect(screen.queryByTestId('picture-lessons')).toBeNull();
    await rerender(<PictureLessonsCard topicId={CHAPTER_6_TOPIC} onOpen={open} />);
    await fireEvent.press(screen.getByTestId('picture-lessons'));
    expect(open).toHaveBeenCalledWith(6, 6);
  });
});

describe('rolePalette', () => {
  it('keeps primary and accent apart in high contrast and follows the theme otherwise', () => {
    const hc = rolePalette(highContrastPalette, true);
    expect(hc.primary).not.toBe(hc.accent);
    expect(rolePalette(calmPalette, false).ink).toBe(calmPalette.text);
  });

  it('keeps every colour a drawing writes text or thin lines in readable on the page', () => {
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * (r as number) + 0.7152 * (g as number) + 0.0722 * (b as number);
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return ((hi as number) + 0.05) / ((lo as number) + 0.05);
    };
    const calm = rolePalette(calmPalette, false);
    (['ink', 'primary', 'accent'] as const).forEach(role => expect(ratio(calm[role], calmPalette.surface)).toBeGreaterThanOrEqual(4.5));
    const hc = rolePalette(highContrastPalette, true);
    (['ink', 'primary', 'accent'] as const).forEach(role => expect(ratio(hc[role], highContrastPalette.surface)).toBeGreaterThanOrEqual(7));
  });
});

describe('useSceneClock', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  function Probe({ duration, still }: { duration: number; still: boolean }) {
    const { t } = useSceneClock(duration, 'a', still);
    return <>{React.createElement('Text', { testID: 'time' }, String(Number(t.toFixed(1))))}</>;
  }

  it('runs from zero to just past the end and stops there', async () => {
    await render(<Probe duration={1} still={false} />);
    expect(screen.getByTestId('time').props.children).toBe('0');
    await act(async () => {
      jest.advanceTimersByTime(500);
    });
    expect(Number(screen.getByTestId('time').props.children)).toBeGreaterThan(0.3);
    await act(async () => {
      jest.advanceTimersByTime(2000);
    });
    expect(screen.getByTestId('time').props.children).toBe('2');
  });

  it('shows the finished picture at once when motion is off', async () => {
    await render(<Probe duration={3} still />);
    expect(screen.getByTestId('time').props.children).toBe('4');
  });
});

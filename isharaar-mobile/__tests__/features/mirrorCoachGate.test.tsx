/**
 * The fingerspelling coach (AGENT-02) must stay invisible on the Mirror screen until a hand detector
 * is registered AND reviewed templates cover the word. Today neither exists.
 */
import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { compileTemplateFile, type CompiledTemplate } from '@/features/mirror/handCoach/classifier';
import { createFakeHandLandmarkSource } from '@/features/mirror/handCoach/fakeSource';
import { registerHandLandmarkSource } from '@/features/mirror/handCoach/sourceRegistry';
import { MirrorScreen } from '@/features/mirror/MirrorScreen';
import { initI18n } from '@/i18n';
import { OPEN, POINT, pose, sample, templateFile } from './_support/handCoachFixtures';

let mockTemplates: readonly CompiledTemplate[] | null = null;

jest.mock('@/features/mirror/handCoach/bundledTemplates', () => {
  const actual = jest.requireActual<typeof import('@/features/mirror/handCoach/bundledTemplates')>('@/features/mirror/handCoach/bundledTemplates');
  // null means "use the real bundled file" (which is empty today).
  return { bundledTemplates: () => mockTemplates ?? actual.bundledTemplates() };
});
jest.mock('react-native-vision-camera', () => ({
  Camera: () => null,
  useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn(), status: 'granted' }),
}));
jest.mock('react-native-video', () => ({
  __esModule: true,
  default: () => null,
  ViewType: { TEXTURE: 0 },
}));
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useFocusEffect: (cb: () => void) => require('react').useEffect(cb, [cb]),
  useNavigation: () => ({ goBack: jest.fn() }),
}));
jest.mock('@/app/session', () => ({
  useCurrentProfile: () => ({ id: 'p1' }),
  useSession: (sel: (s: { language: 'en'; reducedMotion: boolean }) => unknown) => sel({ language: 'en', reducedMotion: true }),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    words: { get: jest.fn().mockResolvedValue({ id: 'w1', lemmaEn: 'ab', lemmaHi: null, signVideo: null }) },
    practice: { addAttempt: jest.fn() },
  }),
}));
jest.mock('@/data/content/media', () => ({
  mediaUri: () => null,
}));

beforeAll(() => initI18n('en'));
afterEach(() => {
  registerHandLandmarkSource(null);
  mockTemplates = null;
});

// Synthetic shapes with arbitrary letter labels: NOT ISL letters.
const coverAb = () => compileTemplateFile(templateFile([sample('a', [pose(OPEN)]), sample('b', [pose(POINT)])]));

async function renderMirror() {
  await render(<MirrorScreen navigation={{} as never} route={{ key: 'm1', name: 'Mirror', params: { wordId: 'w1' } }} />);
  // Wait for the word to load (it is the screen title).
  await screen.findByText('ab');
}

function expectNoCoach() {
  expect(screen.queryByTestId('mirror-coach-toggle')).toBeNull();
  expect(screen.queryByTestId('hand-coach')).toBeNull();
  expect(screen.queryByLabelText('Coach (Beta)')).toBeNull();
  // The plain mirror is unchanged.
  expect(screen.getByTestId('mirror-good')).toBeTruthy();
  expect(screen.getByTestId('mirror-retry')).toBeTruthy();
}

describe('MirrorScreen coach gate (AGENT-02)', () => {
  it('shows no coach when no hand detector is registered', async () => {
    await renderMirror();
    expectNoCoach();
  });

  it('shows no coach without a detector even if templates existed', async () => {
    mockTemplates = coverAb();
    await renderMirror();
    expectNoCoach();
  });

  it('shows no coach with a detector but the shipped (empty) templates', async () => {
    registerHandLandmarkSource(createFakeHandLandmarkSource());
    await renderMirror();
    expectNoCoach();
  });

  it('shows no coach when the templates do not cover every letter of the word', async () => {
    registerHandLandmarkSource(createFakeHandLandmarkSource());
    mockTemplates = compileTemplateFile(templateFile([sample('a', [pose(OPEN)])]));
    await renderMirror();
    expectNoCoach();
  });

  it('offers an opt-in coach once a detector and covering templates exist', async () => {
    const source = createFakeHandLandmarkSource();
    registerHandLandmarkSource(source);
    mockTemplates = coverAb();
    await renderMirror();

    // Free Mirror stays the default: the coach waits for the learner to switch it on.
    expect(screen.queryByTestId('hand-coach')).toBeNull();
    expect(source.subscriberCount).toBe(0);

    // Icon-only (W-10): the words are its spoken label, not visible text.
    expect(screen.getByTestId('mirror-coach-toggle').props.accessibilityLabel).toBe('Coach (Beta)');
    expect(screen.queryByText('Coach (Beta)')).toBeNull();

    await fireEvent.press(screen.getByTestId('mirror-coach-toggle'));
    expect(screen.getByTestId('hand-coach')).toBeTruthy();
    expect(source.subscriberCount).toBe(1);
    expect(screen.getByTestId('mirror-good')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('mirror-coach-toggle'));
    expect(screen.queryByTestId('hand-coach')).toBeNull();
    expect(source.subscriberCount).toBe(0);
  });
});

/// <reference types="node" />
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { Alert, View } from 'react-native';
import { useSession } from '@/app/session';
import { seedDevContent } from '@/data/content/devSeed';
import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createFamilyRepo } from '@/data/repositories/familyRepo';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createProfilesRepo, NO_PIN, type Profile } from '@/data/repositories/profilesRepo';
import { createWordsRepo } from '@/data/repositories/wordsRepo';
import { ToastHost } from '@/design/components/Toast';
import { FamilySection } from '@/features/family/FamilySection';
import { FamilyWeekScreen } from '@/features/family/FamilyWeekScreen';
import { initI18n } from '@/i18n';
import { openTestDb } from '../../test/sqlite';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const r = require('react');
  return {
    useNavigation: () => ({ navigate: mockNavigate, goBack: jest.fn() }),
    useFocusEffect: (cb: () => void | (() => void)) => {
      r.useEffect(() => cb(), [cb]);
    },
  };
});
jest.mock('@shopify/flash-list', () => {
  const r = require('react');
  const rn = require('react-native');
  return {
    FlashList: ({
      data = [],
      renderItem,
      keyExtractor,
    }: {
      data?: unknown[];
      renderItem: (info: { item: unknown; index: number }) => React.ReactElement | null;
      keyExtractor?: (item: unknown, index: number) => string;
    }) =>
      r.createElement(
        rn.View,
        null,
        data.map((item, index) =>
          r.createElement(
            r.Fragment,
            { key: keyExtractor ? keyExtractor(item, index) : String(index) },
            renderItem({ item, index }),
          ),
        ),
      ),
  };
});
jest.mock('@/design/components/WordImage', () => ({
  WordImage: () => null,
}));
jest.mock('@/features/play/ClipSequence', () => ({
  ClipSequence: () => null,
}));

let mockRepos: {
  profiles: ReturnType<typeof createProfilesRepo>;
  family: ReturnType<typeof createFamilyRepo>;
  journal: ReturnType<typeof createJournalRepo>;
  words: ReturnType<typeof createWordsRepo>;
};

jest.mock('@/data/repositories', () => ({
  repos: () => mockRepos,
}));

const PIN = { hash: 'h'.repeat(64), salt: 's'.repeat(32), iterations: 310_000 };

async function seedWorld() {
  const learner = openTestDb();
  await migrate(learner, learnerMigrations);
  const content = openTestDb();
  await seedDevContent(content);

  const profiles = createProfilesRepo(learner);
  const family = createFamilyRepo(learner);
  const journal = createJournalRepo(learner);
  const words = createWordsRepo(content);
  mockRepos = { profiles, family, journal, words };

  await profiles.create({
    id: 'parent1',
    avatar: 'sun',
    grade: null,
    ageBand: '18plus',
    consentBy: 'self',
    consentAt: 1000,
    consentNotice: 'local-core-v1',
    pin: null,
    now: 1000,
  });
  await profiles.create({
    id: 'adult1',
    avatar: 'leaf',
    grade: 8,
    ageBand: '18plus',
    consentBy: 'self',
    consentAt: 1000,
    consentNotice: 'local-core-v1',
    pin: null,
    now: 1000,
  });
  await profiles.create({
    id: 'child1',
    avatar: 'kite',
    grade: 6,
    ageBand: 'u18',
    consentBy: 'parent',
    consentAt: 1000,
    consentNotice: 'local-core-v1',
    pin: { ...PIN, hash: NO_PIN.hash },
    now: 1000,
  });
  const parent = (await profiles.get('parent1'))!;
  const adult = (await profiles.get('adult1'))!;
  const child = (await profiles.get('child1'))!;
  return { parent, adult, child, profiles, family, journal, words };
}

function setCurrent(profile: Profile) {
  useSession.setState({ profile, language: 'en', reducedMotion: true, highContrast: false, tier: 'B' });
}

beforeAll(() => initI18n('en'));

beforeEach(() => {
  mockNavigate.mockClear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Family consent and privacy UI (M-misc-7, M-misc-6)', () => {
  it('waits for adult Alert confirmation before creating a family link', async () => {
    const { adult, family } = await seedWorld();
    setCurrent(adult);
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

    await render(<FamilySection />);
    const linkBtn = await screen.findByTestId('family-link-parent1');
    await fireEvent.press(linkBtn);

    expect(alertSpy).toHaveBeenCalledTimes(1);
    expect(await family.linksForChild('adult1')).toHaveLength(0);

    const buttons = alertSpy.mock.calls[0]?.[2] as Array<{ text?: string; onPress?: () => void }>;
    await act(async () => {
      buttons[1]?.onPress?.();
      await Promise.resolve();
    });
    expect(await family.linksForChild('adult1')).toHaveLength(1);
  });

  it('shows the family-allow toggle for 18+ learners and hides it for under-18 learners', async () => {
    const { child, family } = await seedWorld();
    await family.link('adult1', 'parent1', 1000, false);

    setCurrent(child);
    await render(<FamilySection />);
    await waitFor(() => expect(screen.getByTestId('family-open-own')).toBeTruthy());
    expect(screen.queryByTestId('family-allow-parent1')).toBeNull();
  });

  it('shows the family-allow toggle on the adult own profile', async () => {
    const { adult, family } = await seedWorld();
    await family.link('adult1', 'parent1', 1000, false);

    setCurrent(adult);
    await render(<FamilySection />);
    expect(await screen.findByTestId('family-allow-parent1')).toBeTruthy();
  });

  it('shows a disabled avatar in parent view when an adult child sets childAllows=false', async () => {
    const { parent, family } = await seedWorld();
    await family.link('adult1', 'parent1', 1000, false);

    setCurrent(parent);
    await render(<FamilySection />);
    const hiddenBtn = await screen.findByLabelText('This learner keeps their words private.');
    expect(hiddenBtn.props.accessibilityState).toMatchObject({ disabled: true });
  });

  it('renders hiddenByLearner without loading words when opening FamilyWeekScreen for a private adult', async () => {
    const { parent, family, words } = await seedWorld();
    await family.link('adult1', 'parent1', 1000, false);
    const getManySpy = jest.spyOn(words, 'getMany');

    setCurrent(parent);
    const weekProps = {
      route: { params: { childId: 'adult1' } },
    } as unknown as ComponentProps<typeof FamilyWeekScreen>;
    await render(<FamilyWeekScreen {...weekProps} />);
    await waitFor(() => expect(screen.getByText('This learner keeps their words private.')).toBeTruthy());
    expect(getManySpy).not.toHaveBeenCalled();
  });

  it('shows only this week words for a linked under-18 child', async () => {
    const { parent, family, journal } = await seedWorld();
    await family.link('child1', 'parent1', 1000, true);
    const now = Date.now();
    await journal.recordView('child1', 'w_plant', 'scan', now - 60_000);
    await journal.recordView('child1', 'w_water', 'scan', now - 20 * 24 * 60 * 60 * 1000);

    setCurrent(parent);
    const weekProps = {
      route: { params: { childId: 'child1' } },
    } as unknown as ComponentProps<typeof FamilyWeekScreen>;
    await render(<FamilyWeekScreen {...weekProps} />);
    await waitFor(() => expect(screen.getByText('plant')).toBeTruthy());
    expect(screen.queryByText('water')).toBeNull();
  });

  it('tells TalkBack which words the parent has learned (the star is drawn only)', async () => {
    const { parent, family, journal } = await seedWorld();
    await family.link('child1', 'parent1', 1000, true);
    const now = Date.now();
    await journal.recordView('child1', 'w_plant', 'scan', now - 60_000);
    await journal.recordView('child1', 'w_water', 'scan', now - 30_000);
    await family.addMark('child1', 'w_plant', 'parent_learned', now);

    setCurrent(parent);
    const weekProps = {
      route: { params: { childId: 'child1' } },
    } as unknown as ComponentProps<typeof FamilyWeekScreen>;
    await render(<FamilyWeekScreen {...weekProps} />);
    expect(await screen.findByLabelText('plant, Learned')).toBeTruthy();
    expect(screen.getByLabelText('water')).toBeTruthy();
  });

  it('catches rejected family writes and surfaces a toast instead of an unhandled rejection', async () => {
    const { adult, family } = await seedWorld();
    await family.link('adult1', 'parent1', 1000, true);
    jest.spyOn(family, 'setChildAllows').mockRejectedValueOnce(new Error('db busy'));

    setCurrent(adult);
    await render(
      <View>
        <FamilySection />
        <ToastHost />
      </View>,
    );
    const toggle = await screen.findByTestId('family-allow-parent1');
    await fireEvent.press(toggle);

    await waitFor(() =>
      expect(screen.getByText('Something went wrong. Please close and open the app again.')).toBeTruthy(),
    );
  });
});

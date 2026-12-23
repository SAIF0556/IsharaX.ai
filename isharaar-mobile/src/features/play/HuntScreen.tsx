/**
 * Scan hunt: "Find these words in your book." The learner points the camera at their own
 * textbook and taps each word. It rewards using the real book, not just the phone.
 */
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { LeaveDialog } from '@/design/components/LeaveDialog';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { wordLabel } from '@/features/play/clips';
import { Confetti } from '@/features/play/Confetti';
import { chooseHuntWords, HUNT_WORDS, isComplete, markFound, type HuntState } from '@/features/play/hunt';
import { matchPackWords } from '@/features/study/gamePool';
import { loadPool, readStudyScope } from '@/features/study/studyScope';
import { ScanPane } from '@/features/scanner/ScanPane';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import { errorField, log } from '@/lib/logger';
import { useConfirmLeave } from '@/lib/useConfirmLeave';

export function HuntScreen({ route }: ScreenProps<'Hunt'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const appLanguage = useSession(s => s.language);
  // The learner's medium, when they chose a class, decides the language of the words to find.
  const language = (readStudyScope(profile.id, appLanguage)?.medium ?? appLanguage) as 'hi' | 'en';
  const [state, setState] = useState<HuntState>({ targets: [], found: [] });
  const [words, setWords] = useState<ReadonlyMap<string, Word>>(new Map());
  const [round, setRound] = useState(0);
  const [burst, setBurst] = useState(0);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadError(false);
    (async () => {
      try {
        let ids: readonly string[];
        if (route.params?.wordIds && round === 0) {
          ids = route.params.wordIds;
        } else {
          const signed = (await repos().words.listAll()).filter(w => w.signVideo || w.signWebp);
          // Words of the learner's class and subject that the installed packs carry are hunted first.
          let classIds: string[] = [];
          try {
            const scope = readStudyScope(profile.id, appLanguage);
            const pool = await loadPool(scope, { library: repos().library, books: scope ? await repos().books.list(profile.id) : [], appLanguage });
            classIds = pool ? matchPackWords(pool, signed).map(w => w.id) : [];
          } catch {
            classIds = [];
          }
          ids = chooseHuntWords(
            classIds.length >= HUNT_WORDS ? classIds : [...classIds, ...(await repos().journal.list(profile.id)).map(e => e.wordId)],
            signed.map(w => w.id),
            Math.random,
          );
        }
        const found = await repos().words.getMany(ids);
        if (!cancelled) {
          setWords(new Map(found.map(w => [w.id, w])));
          setState({ targets: found.map(w => w.id), found: [] });
        }
      } catch (error) {
        log.warn('play.hunt_load_failed', { error: errorField(error) });
        if (!cancelled) {
          setWords(new Map());
          setState({ targets: [], found: [] });
          setLoadError(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [profile.id, round, route.params?.wordIds, appLanguage]);

  const done = isComplete(state);
  // Found words are not saved until the hunt is complete.
  const leave = useConfirmLeave(state.found.length > 0 && !done, { icon: 'scan' });

  const onScanned = (wordId: string | null) => {
    if (!wordId) {
      return;
    }
    const next = markFound(state, wordId);
    if (next === state) {
      return;
    }
    haptic(isComplete(next) ? 'correct' : 'tapConfirm');
    setState(next);
    if (isComplete(next)) {
      setBurst(b => b + 1);
    }
  };

  return (
    <Screen title={t('hunt.title')} back>
      <View style={styles.root}>
        <AppText variant="label" muted>
          {t('hunt.find')}
        </AppText>
        <View style={styles.targets}>
          {state.targets.map(id => {
            const word = words.get(id);
            const found = state.found.includes(id);
            return (
              <View
                key={id}
                testID={`hunt-target-${id}`}
                accessible
                accessibilityLabel={`${word ? wordLabel(word, language) : ''}${found ? `, ${t('hunt.found')}` : ''}`}
                style={[
                  styles.target,
                  { backgroundColor: found ? colors.primary : colors.surface, borderColor: found ? colors.primary : colors.border },
                ]}>
                {found ? <Icon name="check" color={colors.onPrimary} size={22} strokeWidth={3} /> : null}
                <AppText variant="label" color={found ? colors.onPrimary : colors.text}>
                  {word ? wordLabel(word, language) : ''}
                </AppText>
              </View>
            );
          })}
        </View>

        {done ? (
          <View style={styles.done}>
            <AppText variant="title" center accessibilityLiveRegion="polite">
              {t('hunt.done')}
            </AppText>
            <IconButton
              testID="hunt-again"
              icon="replay"
              layout="row"
              variant="primary"
              label={t('play.playAgain')}
              accessibilityLabel={t('play.playAgain')}
              onPress={() => setRound(r => r + 1)}
            />
          </View>
        ) : loadError ? (
          <View style={styles.done}>
            <AppText variant="body" center muted>
              {t('play.notEnough')}
            </AppText>
          </View>
        ) : (
          <View style={styles.scan}>
            <ScanPane onOpenWord={target => onScanned(target.kind === 'word' ? target.wordId : null)} />
          </View>
        )}
      </View>
      <Confetti burst={burst} level="big" />
      <LeaveDialog {...leave} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: space(1.5) },
  targets: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  target: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(0.75),
    paddingHorizontal: space(1.5),
    paddingVertical: space(1),
    borderRadius: radius.pill,
    borderWidth: 2,
    minHeight: 44,
  },
  scan: { flex: 1 },
  done: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(2) },
});

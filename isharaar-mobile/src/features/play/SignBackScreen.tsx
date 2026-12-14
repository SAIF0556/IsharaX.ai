/**
 * Sign Back daily review and free-play games (Frontend Tech Doc FE-2.2, FE-2.3).
 * `mode` undefined = the daily session drawn by the scheduler; otherwise one game mode.
 * The session is about five minutes, ends on a soft summary screen, and never shows an
 * "overdue" count, a timer or a red "wrong" state.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import type { StudyMedium } from '@/features/library/studyChoice';
import { LibraryChoiceView } from '@/features/play/LibraryChoiceView';
import { loadPool, readStudyScope, scopeLabel, listSubjects } from '@/features/study/studyScope';
import { repos } from '@/data/repositories';
import type { SessionRewardResult } from '@/data/repositories/rewardsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { ProgressBar } from '@/design/components/ProgressBar';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { countUpValue, streakAfter } from '@/features/play/celebration';
import { LibraryCardView } from '@/features/library/LibraryCardView';
import { PraiseSign } from '@/features/library/PraiseSign';
import { BuildWordView } from '@/features/play/BuildWordView';
import { ChoiceQuestionView } from '@/features/play/ChoiceQuestionView';
import { Confetti } from '@/features/play/Confetti';
import type { Outcome } from '@/features/play/gameEngine';
import { MemoryBoardView } from '@/features/play/MemoryBoardView';
import {
  finishSession,
  loadSession,
  recordOutcome,
  type LoadedSession,
} from '@/features/play/playSession';
import { GardenView } from '@/features/rewards/GardenView';
import { useTranslation } from '@/i18n';
import { getScheduler } from '@/lib/fsrs/instance';
import { haptic } from '@/lib/haptics';
import { errorField, log } from '@/lib/logger';

type Phase =
  | { kind: 'loading' }
  | { kind: 'empty' }
  | { kind: 'playing' }
  | {
      kind: 'summary';
      result: SessionRewardResult | null;
      stars: number;
      best: number;
    };

export function SignBackScreen({ route, navigation }: ScreenProps<'SignBack'>) {
  const mode = route.params?.mode ?? null;
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const language = useSession(s => s.language);
  const [scopeText, setScopeText] = useState<string | null>(null);
  const [medium, setMedium] = useState<StudyMedium | null>(null);
  const session = useRef<LoadedSession | null>(null);
  const stars = useRef(0);
  const streak = useRef(0);
  const bestStreak = useRef(0);
  const [streakNow, setStreakNow] = useState(0);
  const busy = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const started = Date.now();
    setPhase({ kind: 'loading' });
    setIndex(0);
    stars.current = 0;
    streak.current = 0;
    bestStreak.current = 0;
    setStreakNow(0);
    // The learner's class pool decides the words; a page-words quest plays exactly its own words.
    const poolFor = async () => {
      if (route.params?.wordIds) {
        return { pool: null, text: null };
      }
      try {
        const scope = readStudyScope(profile.id, language);
        const books = scope ? await repos().books.list(profile.id) : [];
        const pool = await loadPool(scope, { library: repos().library, books, appLanguage: language });
        const subjects = scope ? await listSubjects(repos().library, scope.klass, language) : [];
        return { pool, text: scope ? scopeLabel(scope, subjects, klass => t('library.classN', { n: klass })) : null };
      } catch (error) {
        log.error('play.pool_failed', { error: errorField(error) });
        return { pool: null, text: null };
      }
    };
    poolFor()
      .then(({ pool, text }) => {
        if (!cancelled) {
          setScopeText(text);
        }
        return loadSession(repos(), profile.id, mode, Date.now(), Math.random, {
          length: settings.getSessionLength(),
          onlyIds: route.params?.wordIds,
          pool,
        });
      })
      .then(
      loaded => {
        if (cancelled) {
          return;
        }
        setMedium(loaded.medium);
        log.info('play.session_loaded', {
          ms: Date.now() - started,
          items: loaded.items.length,
          mode,
        });
        session.current = loaded;
        setPhase(
          loaded.items.length === 0 ? { kind: 'empty' } : { kind: 'playing' },
        );
      },
      error => {
        log.error('play.load_failed', { error: errorField(error) });
        if (!cancelled) {
          setPhase({ kind: 'empty' });
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [profile.id, mode, round, route.params?.wordIds, language, t]);

  const complete = useCallback(
    async (outcomes: Outcome[]) => {
      const loaded = session.current;
      const item = loaded?.items[index];
      if (!loaded || !item || busy.current) {
        return;
      }
      busy.current = true;
      try {
        const now = Date.now();
        let nextStreak = streak.current;
        let nextBest = bestStreak.current;
        let earned = 0;
        for (const outcome of outcomes) {
          nextStreak = streakAfter(
            nextStreak,
            outcome.correct && !outcome.hinted,
          );
          nextBest = Math.max(nextBest, nextStreak);
          earned += await recordOutcome(
            repos(),
            getScheduler(),
            loaded,
            profile.id,
            item.question.mode,
            outcome,
            now,
          );
        }
        streak.current = nextStreak;
        bestStreak.current = nextBest;
        stars.current += earned;
      } catch (error) {
        log.error('play.record_failed', { error: errorField(error) });
      } finally {
        busy.current = false;
      }
      if (index + 1 < loaded.items.length) {
        setStreakNow(streak.current);
        setIndex(index + 1);
      } else {
        let result: SessionRewardResult | null = null;
        try {
          result = await finishSession(
            repos(),
            profile.id,
            stars.current,
            Date.now(),
          );
        } catch (finishError) {
          log.error('play.finish_failed', { error: errorField(finishError) });
        }
        haptic('correct');
        setPhase({
          kind: 'summary',
          result,
          stars: stars.current,
          best: bestStreak.current,
        });
      }
    },
    [index, profile.id],
  );

  const total = session.current?.items.length ?? 0;
  const item =
    phase.kind === 'playing' ? session.current?.items[index] : undefined;

  return (
    <Screen
      title={mode ? t(`play.mode.${mode}`) : route.params?.wordIds ? t('play.chapterQuest') : t('play.signBack')}
      back>
      {scopeText && phase.kind !== 'summary' ? (
        <AppText variant="label" muted center testID="play-scope">
          {session.current?.poolFallback ? t('study.fallback', { scope: scopeText }) : scopeText}
        </AppText>
      ) : null}

      {phase.kind === 'loading' ? (
        <AppText muted center style={styles.message}>
          {t('play.loading')}
        </AppText>
      ) : null}

      {phase.kind === 'empty' ? (
        <View style={styles.message}>
          <Icon name="garden" color="#2F7D4F" size={56} />
          <AppText center>
            {mode ? t('play.notEnough') : t('play.nothingToday')}
          </AppText>
          <IconButton
            icon="back"
            label={t('common.back')}
            accessibilityLabel={t('common.back')}
            onPress={() => navigation.goBack()}
          />
        </View>
      ) : null}

      {item ? (
        <View style={styles.game}>
          <ProgressDots done={index} total={total} />
          {item.question.mode === 'memory_pairs' ? (
            <MemoryBoardView
              key={index}
              board={item.question}
              language={medium ?? undefined}
              onComplete={complete}
            />
          ) : item.question.mode === 'build_word' ? (
            <BuildWordView
              key={index}
              question={item.question}
              onComplete={outcome => complete([outcome])}
            />
          ) : item.question.mode === 'library_choice' ? (
            <LibraryChoiceView
              key={index}
              question={item.question}
              onComplete={outcome => complete([outcome])}
            />
          ) : item.question.mode === 'library_card' ? (
            <LibraryCardView
              key={index}
              card={item.question}
              onComplete={outcome => complete([outcome])}
            />
          ) : (
            <ChoiceQuestionView
              key={index}
              question={item.question}
              language={medium ?? undefined}
              streak={streakNow}
              onComplete={outcome => complete([outcome])}
            />
          )}
        </View>
      ) : null}

      {phase.kind === 'summary' ? (
        <Summary
          result={phase.result}
          stars={phase.stars}
          best={phase.best}
          onDone={() => navigation.goBack()}
          onMore={() => setRound(r => r + 1)}
        />
      ) : null}
    </Screen>
  );
}

function ProgressDots({ done, total }: { done: number; total: number }) {
  return (
    <ProgressBar
      fraction={total > 0 ? done / total : 0}
      accessibilityLabel={`${Math.min(done + 1, total)} / ${total}`}
      style={styles.progress}
    />
  );
}

function Summary({
  result,
  stars,
  best,
  onDone,
  onMore,
}: {
  result: SessionRewardResult | null;
  stars: number;
  best: number;
  onDone: () => void;
  onMore: () => void;
}) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const value = countUpValue(stars, Date.now() - start);
      setShown(value);
      if (value >= stars) {
        clearInterval(id);
      }
    }, 40);
    return () => clearInterval(id);
  }, [stars]);
  return (
    <>
      <ScrollView contentContainerStyle={styles.summary}>
        <AppText variant="display" center accessibilityRole="header">
          {t('play.wellDone')}
        </AppText>
        <PraiseSign />
        <View style={styles.row}>
          <Icon name="starFilled" color={colors.accent} size={48} />
          <AppText variant="display" accessibilityLabel={String(stars)}>
            {shown}
          </AppText>
        </View>
        {best >= 2 ? (
          <AppText center>{t('play.bestStreak', { count: best })}</AppText>
        ) : null}
        {result && result.newPlants > 0 ? (
          <AppText center>
            {t('play.newFlowers', { count: result.newPlants })}
          </AppText>
        ) : null}
        {result?.newBadges.map(badge => (
          <View
            key={badge}
            style={[
              styles.badge,
              { backgroundColor: colors.surface, borderColor: colors.accent, borderBottomColor: colors.accentEdge },
            ]}
          >
            <Icon name="starFilled" color={colors.accent} size={28} />
            <View>
              <AppText variant="label" muted>
                {t('play.newBadge')}
              </AppText>
              <AppText variant="title">{t(`rewards.badge.${badge}`)}</AppText>
            </View>
          </View>
        ))}
        {result ? <GardenView garden={result.rewards.garden} /> : null}
        <View style={styles.row}>
          <IconButton
            testID="summary-more"
            icon="replay"
            label={t('play.playAgain')}
            accessibilityLabel={t('play.playAgain')}
            onPress={onMore}
          />
          <IconButton
            testID="summary-done"
            icon="check"
            variant="primary"
            label={t('play.done')}
            accessibilityLabel={t('play.done')}
            onPress={onDone}
          />
        </View>
      </ScrollView>
      <Confetti
        burst={1}
        level={best >= 5 || stars >= 8 ? 'big' : 'medium'}
        origin={{ x: 0.5, y: 0.25 }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(2),
  },
  game: { flex: 1, gap: space(1) },
  progress: { marginVertical: space(1) },
  summary: { gap: space(2), paddingBottom: space(4), alignItems: 'stretch' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(2),
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1.5),
    padding: space(1.5),
    borderRadius: 16,
    borderWidth: 2,
    borderBottomWidth: 4,
  },
});

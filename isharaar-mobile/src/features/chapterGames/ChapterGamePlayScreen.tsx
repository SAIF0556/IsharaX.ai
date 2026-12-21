/**
 * Plays one chapter game: round after round with a progress bar, no timers. Each round is answered by the
 * learner or, after two wrong tries, shown with its reason; Next moves on. At the end: stars (1 to 3, from
 * the rounds answered first time), a small celebration (none when motion is off), and the best stars are
 * kept for this learner.
 */
import React, { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import type { ScreenProps } from '@/app/navigation/types';
import { chapterGames } from '@/chapterGames';
import { starsFor, type Stars } from '@/chapterGames/engine';
import { signMatchId } from '@/chapterGames/signMatch';
import type { PlayableGame } from '@/chapterGames/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { ProgressBar } from '@/design/components/ProgressBar';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { FillBlankView, MatchView, OrderView, QuizView, SignMatchView, SortView, TrueFalseView } from '@/features/chapterGames/RoundViews';
import { StarRow } from '@/features/chapterGames/StarRow';
import { useChapterSignGame } from '@/features/chapterGames/useChapterSignGame';
import { useGameStars } from '@/features/chapterGames/useGameStars';
import { useStillPictures } from '@/features/concepts/useSceneClock';
import { Confetti } from '@/features/play/Confetti';
import { useContentLanguage } from '@/features/study/useContentLanguage';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import { useConfirmLeave } from '@/lib/useConfirmLeave';
import { topicIdOf } from '@/lineart/lessons/subjects';
import type { Lang } from '@/lineart/scene';

function RoundView({ game, index, language, onSolved }: { game: PlayableGame; index: number; language: Lang; onSolved: (clean: boolean) => void }) {
  const common = { gameId: game.id, index, language, onSolved };
  switch (game.kind) {
    case 'quiz':
      return game.rounds[index] ? <QuizView round={game.rounds[index]} {...common} /> : null;
    case 'true_false':
      return game.rounds[index] ? <TrueFalseView round={game.rounds[index]} {...common} /> : null;
    case 'fill_blank':
      return game.rounds[index] ? <FillBlankView round={game.rounds[index]} {...common} /> : null;
    case 'match':
      return game.rounds[index] ? <MatchView round={game.rounds[index]} {...common} /> : null;
    case 'order':
      return game.rounds[index] ? <OrderView round={game.rounds[index]} {...common} /> : null;
    case 'sort':
      return game.rounds[index] ? <SortView round={game.rounds[index]} {...common} /> : null;
    case 'sign_match':
      return game.rounds[index] ? <SignMatchView round={game.rounds[index]} {...common} /> : null;
  }
}

export function ChapterGamePlayScreen({ navigation, route }: ScreenProps<'ChapterGamePlay'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useContentLanguage();
  const still = useStillPictures();
  const { record } = useGameStars();
  const { klass, subject, chapter, gameId } = route.params;
  const entry = chapterGames(klass, subject, chapter);
  const isSign = gameId === signMatchId(subject, chapter);
  const signGame = useChapterSignGame(subject, chapter, entry?.topicId ?? topicIdOf(subject, chapter), language, isSign);
  const game: PlayableGame | null | undefined = isSign ? signGame : (entry?.games.find(g => g.id === gameId) ?? null);

  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState<boolean[]>([]);
  const [finished, setFinished] = useState<Stars | null>(null);
  // A new key per play, so "Play again" starts every round fresh.
  const [play, setPlay] = useState(0);

  const onSolved = useCallback(
    (clean: boolean) => {
      setSolved(prev => {
        const next = [...prev];
        next[index] = clean;
        return next;
      });
    },
    [index],
  );

  const total = game?.rounds.length ?? 0;
  const roundDone = solved[index] !== undefined;
  const last = index === total - 1;
  const title = useMemo(() => game?.title[language] ?? '', [game, language]);
  // Stars are saved only at the end, so ask before a Back swipe throws away answered rounds.
  useConfirmLeave(finished === null && solved.length > 0);

  if (game === undefined) {
    return (
      <Screen title={t('chapterGames.title')} back>
        <AppText muted center>
          {t('chapterGames.loadingSigns')}
        </AppText>
      </Screen>
    );
  }
  if (game === null || total === 0) {
    return (
      <Screen title={t('chapterGames.title')} back>
        <AppText testID="game-not-found" muted center>
          {t('chapterGames.notFound')}
        </AppText>
      </Screen>
    );
  }

  const next = () => {
    if (!last) {
      setIndex(index + 1);
      return;
    }
    const stars = starsFor(solved.filter(Boolean).length, total);
    haptic('correct');
    record(game.id, stars);
    setFinished(stars);
  };

  if (finished !== null) {
    return (
      <Screen title={title} back>
        <View style={styles.finish}>
          <Animated.View
            entering={still ? undefined : ZoomIn.springify().damping(9).stiffness(200)}
            style={[styles.finishBadge, { backgroundColor: colors.primary, borderBottomColor: colors.primaryEdge }]}>
            <Icon name="starFilled" color={colors.onPrimary} size={64} />
          </Animated.View>
          <AppText testID="game-finished" variant="display" center accessibilityRole="header">
            {t('chapterGames.done')}
          </AppText>
          <AppText center muted>
            {t('chapterGames.doneBody', { title })}
          </AppText>
          <StarRow testID="game-stars" stars={finished} size={36} label={t('chapterGames.stars', { count: finished })} />
        </View>
        <View style={styles.buttons}>
          <IconButton testID="game-back" icon="back" label={t('chapterGames.backToGames')} accessibilityLabel={t('chapterGames.backToGames')} onPress={() => navigation.goBack()} />
          <IconButton
            testID="game-again"
            icon="replay"
            variant="primary"
            label={t('chapterGames.playAgain')}
            accessibilityLabel={t('chapterGames.playAgain')}
            onPress={() => {
              setFinished(null);
              setSolved([]);
              setIndex(0);
              setPlay(p => p + 1);
            }}
          />
        </View>
        {still ? null : <Confetti burst={1} level={finished === 3 ? 'big' : 'medium'} origin={{ x: 0.5, y: 0.28 }} />}
      </Screen>
    );
  }

  return (
    <Screen title={title} back>
      <ProgressBar fraction={index / total} accessibilityLabel={t('chapterGames.roundOf', { n: index + 1, total })} style={styles.progress} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <AppText testID="game-round" variant="label" muted>
          {`${t('chapterGames.roundOf', { n: index + 1, total })} · ${t(`chapterGames.kind.${game.kind}`)}`}
        </AppText>
        {index === 0 && 'intro' in game && game.intro ? (
          <View style={[styles.intro, { backgroundColor: colors.infoTint, borderColor: colors.infoBorder }]}>
            <AppText variant="body">{game.intro[language]}</AppText>
          </View>
        ) : null}
        <RoundView key={`${play}:${index}`} game={game} index={index} language={language} onSolved={onSolved} />
      </ScrollView>
      <View style={styles.bar}>
        <IconButton
          testID="game-next"
          icon={last ? 'check' : 'stepForward'}
          layout="row"
          variant="primary"
          label={last ? t('chapterGames.finish') : t('chapterGames.next')}
          accessibilityLabel={last ? t('chapterGames.finish') : t('chapterGames.next')}
          disabled={!roundDone}
          onPress={next}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { marginBottom: space(1) },
  content: { gap: space(1.5), paddingBottom: space(2) },
  intro: { padding: space(1.5), borderWidth: 2, borderRadius: radius.md },
  bar: { paddingTop: space(1), paddingBottom: space(1) },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', gap: space(1) },
  finish: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(2) },
  finishBadge: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 6 },
});

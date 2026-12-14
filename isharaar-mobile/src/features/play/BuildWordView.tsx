/**
 * "Build the word" (a spelling exercise built on fingerspelling): watch the fingerspelled word,
 * then tap the letter tiles in order. A wrong tile dims with a soft haptic and the learner keeps
 * going; the result for the scheduler is right first time = good, any wrong tile = again, and a
 * peek (slow replay plus the next letter lit up) = hard. No timer, no red screen.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { Confetti } from '@/features/play/Confetti';
import { ClipSequence } from '@/features/play/ClipSequence';
import { fingerspellClips } from '@/features/play/clips';
import type { BuildWordQuestion, Outcome } from '@/features/play/gameEngine';
import { StarPop } from '@/features/play/StarPop';
import { starsForAnswer } from '@/features/rewards/rewardsRules';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import { errorField, log } from '@/lib/logger';

const DONE_PAUSE_MS = 900;
const HINT_RATE = 0.5;

export function BuildWordView({ question, onComplete }: { question: BuildWordQuestion; onComplete: (outcome: Outcome) => void }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const tier = useSession(s => s.tier);
  const startedAt = useRef(Date.now());
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [clips, setClips] = useState<ClipRef[] | null>(null);
  const [placed, setPlaced] = useState(0);
  const [used, setUsed] = useState<ReadonlySet<number>>(() => new Set());
  const [dimmed, setDimmed] = useState<ReadonlySet<number>>(() => new Set());
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [restart, setRestart] = useState(0);
  const [burst, setBurst] = useState(0);

  const { target, answer, tiles } = question;
  const solved = placed === answer.length;
  const nextLetter = answer[placed];

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    let cancelled = false;
    fingerspellClips(target.lemmaEn, repos().words)
      .then(c => !cancelled && setClips(c))
      .catch(error => {
        log.warn('play.clips_failed', { error: errorField(error) });
        if (!cancelled) {
          setClips([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [target.lemmaEn]);

  const tap = (index: number) => {
    if (solved || used.has(index) || dimmed.has(index)) {
      return;
    }
    if (tiles[index] !== nextLetter) {
      haptic('tryAgain');
      setMisses(m => m + 1);
      setDimmed(prev => new Set(prev).add(index));
      return;
    }
    haptic('tapConfirm');
    const nextPlaced = placed + 1;
    setUsed(prev => new Set(prev).add(index));
    setPlaced(nextPlaced);
    // A new slot starts fresh: tiles dimmed for the last letter are available again.
    setDimmed(new Set());
    if (nextPlaced === answer.length) {
      haptic('correct');
      setBurst(1);
      timer.current = setTimeout(
        () => onComplete({ wordId: target.id, correct: misses === 0, hinted, responseMs: Date.now() - startedAt.current }),
        DONE_PAUSE_MS,
      );
    }
  };

  const peek = () => {
    setHinted(true);
    setRestart(n => n + 1);
  };

  const sequence = useMemo(() => clips, [clips]);

  return (
    <View style={styles.root}>
      <AppText variant="title" center accessibilityRole="header">
        {t('play.ask.build_word')}
      </AppText>

      {sequence ? (
        <SignVideoFrame playing={!solved} accessibilityLabel={t('play.replay')}>
          <ClipSequence clips={sequence} tier={tier} rate={hinted ? HINT_RATE : 1} restartToken={restart} loop />
        </SignVideoFrame>
      ) : null}

      <View style={styles.slots} accessibilityLabel={answer.slice(0, placed).join('')}>
        {answer.map((letter, i) => (
          <View
            key={i}
            style={[
              styles.slot,
              {
                backgroundColor: i < placed ? colors.primary : colors.surface,
                borderColor: i === placed && !solved ? colors.accent : colors.border,
              },
            ]}>
            <AppText variant="title" color={i < placed ? colors.onPrimary : colors.text}>
              {i < placed ? letter.toUpperCase() : ''}
            </AppText>
          </View>
        ))}
      </View>

      <View style={styles.tiles}>
        {tiles.map((letter, i) => {
          const isUsed = used.has(i);
          const isHint = hinted && !solved && !isUsed && letter === nextLetter;
          const borderWidth = isHint ? 4 : 2;
          const opacity = isUsed ? 0.25 : dimmed.has(i) ? 0.4 : 1;
          return (
            <Pressable
              key={i}
              testID={`tile-${i}`}
              accessibilityRole="button"
              accessibilityLabel={letter}
              accessibilityState={{ disabled: isUsed || dimmed.has(i) || solved }}
              disabled={isUsed || dimmed.has(i) || solved}
              onPress={() => tap(i)}
              style={[
                styles.tile,
                {
                  backgroundColor: colors.surface,
                  borderColor: isHint ? colors.accent : colors.border,
                  borderWidth,
                  opacity,
                },
              ]}>
              <AppText variant="title">{letter.toUpperCase()}</AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.bar}>
        <IconButton icon="replay" label={t('play.replay')} accessibilityLabel={t('play.replay')} onPress={() => setRestart(n => n + 1)} />
        <IconButton
          testID="hint"
          icon="question"
          label={t('play.hint')}
          accessibilityLabel={t('play.hint')}
          disabled={solved || hinted}
          onPress={peek}
        />
      </View>

      {solved ? (
        <View pointerEvents="none" style={styles.feedback}>
          <StarPop stars={starsForAnswer({ correct: misses === 0, hinted })} />
        </View>
      ) : null}
      <Confetti burst={burst} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: space(1.5) },
  slots: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(0.75) },
  slot: { width: 44, height: 56, borderRadius: radius.sm, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(1) },
  tile: { width: 64, height: 64, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  bar: { flexDirection: 'row', justifyContent: 'center', gap: space(2) },
  feedback: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});

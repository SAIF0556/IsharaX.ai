/**
 * Memory Pairs (FE-2.3): flip a sign card and a picture card; matching pairs stay open and
 * show the printed word. At most two sign clips are ever visible, and a matched sign card
 * becomes a still, so the board never needs more than two decoders. A quick flip animation
 * (Reanimated, ~250 ms) is the only motion; nothing pulses or counts down.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import { AppText } from '@/design/components/AppText';
import { WordImage } from '@/design/components/WordImage';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { fitTiles } from '@/features/play/answerLayout';
import { ClipSequence } from '@/features/play/ClipSequence';
import { signClip, wordLabel } from '@/features/play/clips';
import {
  memoryOutcomes,
  type MemoryBoard,
  type MemoryCard,
  type Outcome,
} from '@/features/play/gameEngine';
import { optionBorder } from '@/features/play/optionStyle';
import { useTranslation } from '@/i18n';
import { Confetti } from '@/features/play/Confetti';
import { haptic } from '@/lib/haptics';

const MISMATCH_SHOW_MS = 1300;
const DONE_PAUSE_MS = 900;
const FLIP_HALF_MS = 120;
const CARD_RATIO = 1.15;
const MIN_CARD_HEIGHT = 72;

export interface MemoryBoardViewProps {
  board: MemoryBoard;
  onComplete: (outcomes: Outcome[]) => void;
  /** The learner's medium, when they chose one; the app language otherwise. */
  language?: 'hi' | 'en';
}

export function MemoryBoardView({ board, onComplete, language }: MemoryBoardViewProps) {
  const { t } = useTranslation();
  const startedAt = useRef(Date.now());
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<ReadonlySet<string>>(() => new Set());
  const [misses, setMisses] = useState<Readonly<Record<string, number>>>({});
  const [locked, setLocked] = useState(false);
  const [burst, setBurst] = useState(0);
  const [bigBurst, setBigBurst] = useState(false);
  const [gridSize, setGridSize] = useState({ width: 0, height: 0 });

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const byId = new Map(board.cards.map(c => [c.id, c]));

  const tap = (card: MemoryCard) => {
    if (locked || matched.has(card.wordId) || open.includes(card.id)) {
      return;
    }
    haptic('tapConfirm');
    const nextOpen = [...open, card.id];
    setOpen(nextOpen);
    if (nextOpen.length < 2) {
      return;
    }
    const [a, b] = nextOpen.map(id => byId.get(id)) as [MemoryCard, MemoryCard];
    if (a.wordId === b.wordId && a.face !== b.face) {
      haptic('correct');
      const nextMatched = new Set(matched).add(a.wordId);
      setMatched(nextMatched);
      setOpen([]);
      setBurst(n => n + 1);
      if (nextMatched.size === board.words.length) {
        setBigBurst(true);
        setLocked(true);
        timers.current.push(
          setTimeout(
            () =>
              onComplete(
                memoryOutcomes(board, misses, Date.now() - startedAt.current),
              ),
            DONE_PAUSE_MS,
          ),
        );
      }
      return;
    }
    haptic('tryAgain');
    setLocked(true);
    setMisses(prev => ({
      ...prev,
      [a.wordId]: (prev[a.wordId] ?? 0) + 1,
      [b.wordId]: (prev[b.wordId] ?? 0) + 1,
    }));
    timers.current.push(
      setTimeout(() => {
        setOpen([]);
        setLocked(false);
      }, MISMATCH_SHOW_MS),
    );
  };

  const gap = space(1.5);
  const fit = fitTiles({
    width: gridSize.width,
    height: gridSize.height,
    count: board.cards.length,
    columns: 2,
    ratio: CARD_RATIO,
    gap,
    minTileHeight: MIN_CARD_HEIGHT,
  });

  const gridContent = (
    <View style={[styles.grid, { gap }]}>
      {board.cards.map(card => {
        const word = board.words.find(w => w.id === card.wordId);
        return word ? (
          <FlipCard
            key={card.id}
            card={card}
            word={word}
            faceUp={open.includes(card.id) || matched.has(card.wordId)}
            matched={matched.has(card.wordId)}
            language={language}
            tileWidth={fit.tileWidth}
            tileHeight={fit.tileHeight}
            onPress={() => tap(card)}
          />
        ) : null;
      })}
    </View>
  );

  return (
    <View style={styles.root}>
      <AppText variant="title" center accessibilityRole="header">
        {t('play.ask.memory_pairs')}
      </AppText>
      <View
        style={styles.gridArea}
        onLayout={e => setGridSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}
      >
        {fit.fits ? gridContent : <ScrollView contentContainerStyle={styles.scrollContent}>{gridContent}</ScrollView>}
      </View>
      <Confetti
        burst={burst}
        level={bigBurst ? 'big' : 'small'}
        origin={{ x: 0.5, y: 0.4 }}
      />
    </View>
  );
}

function FlipCard({
  card,
  word,
  faceUp,
  matched,
  language: languageOverride,
  tileWidth,
  tileHeight,
  onPress,
}: {
  language?: 'hi' | 'en';
  card: MemoryCard;
  word: MemoryBoard['words'][number];
  faceUp: boolean;
  matched: boolean;
  tileWidth: number;
  tileHeight: number;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const tier = useSession(s => s.tier);
  const appLanguage = useSession(s => s.language);
  const language = languageOverride ?? appLanguage;
  const scaleX = useSharedValue(1);
  const [shownUp, setShownUp] = useState(faceUp);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    scaleX.value = withSequence(
      withTiming(0, { duration: FLIP_HALF_MS }),
      withTiming(1, { duration: FLIP_HALF_MS }),
    );
    const swap = setTimeout(() => setShownUp(faceUp), FLIP_HALF_MS);
    return () => clearTimeout(swap);
    // scaleX is a stable shared value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [faceUp]);

  const animated = useAnimatedStyle(() => ({
    transform: [{ scaleX: scaleX.value }],
  }));
  const label = wordLabel(word, language);

  return (
    <Pressable
      testID={`card-${card.id}`}
      accessibilityRole="button"
      accessibilityLabel={
        matched
          ? t('play.card.matched', { word: label })
          : t('play.card.faceDown')
      }
      accessibilityState={{ disabled: matched }}
      onPress={onPress}
      style={{ width: tileWidth, height: tileHeight }}
    >
      <Animated.View
        style={[
          styles.card,
          animated,
          {
            backgroundColor: shownUp ? colors.surface : colors.primary,
            borderColor: matched ? colors.primary : colors.border,
            borderWidth: optionBorder(matched),
          },
        ]}
      >
        {!shownUp ? (
          <Icon name="question" color={colors.onPrimary} size={40} />
        ) : card.face === 'picture' ? (
          <View style={styles.fill}>
            <WordImage uri={mediaUri(word.picture)} />
          </View>
        ) : matched ? (
          <View style={styles.matchedSign}>
            <Icon name="hand" color={colors.primary} size={32} />
            <AppText variant="label" center numberOfLines={2}>
              {label}
            </AppText>
          </View>
        ) : (
          <View
            style={[styles.fill, { backgroundColor: colors.videoBackdrop }]}
          >
            <ClipSequence clips={[signClip(word)]} tier={tier} loop />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: space(1.5) },
  gridArea: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    justifyContent: 'center',
  },
  card: {
    flex: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { ...StyleSheet.absoluteFill, padding: space(0.5) },
  matchedSign: { alignItems: 'center', gap: space(0.5), padding: space(1) },
});

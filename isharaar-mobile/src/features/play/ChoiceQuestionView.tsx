/**
 * One multiple-choice question for the four recognition modes (FE-2.3). No timers, no red
 * screens: a wrong tap dims that option (and marks it with a cross icon) with a soft haptic,
 * and the child keeps choosing until the right one. The result reported to the scheduler is
 * what matters: right first time = good, right after a hint = hard, any wrong tap = again.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import { settings, type VideoSpeed } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import {
  SignVideoFrame,
  signFrameWidth,
} from '@/design/components/SignVideoFrame';
import { WordImage } from '@/design/components/WordImage';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space, type Palette } from '@/design/tokens';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { ClipSequence } from '@/features/play/ClipSequence';
import { fingerspellClips, signClip, wordLabel } from '@/features/play/clips';
import { planAnswerLayout } from '@/features/play/answerLayout';
import { levelForStreak, streakAfter } from '@/features/play/celebration';
import { errorField, log } from '@/lib/logger';
import { Confetti } from '@/features/play/Confetti';
import { CyclingSigns } from '@/features/play/CyclingSigns';
import { StarPop } from '@/features/play/StarPop';
import type { ChoiceQuestion, Outcome } from '@/features/play/gameEngine';
import { shuffle } from '@/features/play/rng';
import { optionBorder, optionOpacity } from '@/features/play/optionStyle';
import { chunky } from '@/design/elevation';
import { useTranslation } from '@/i18n';
import { starsForAnswer } from '@/features/rewards/rewardsRules';
import { haptic } from '@/lib/haptics';

const CORRECT_PAUSE_MS = 900;
const GAP = space(1.5);
/** Smallest comfortable tiles: below these the sign frame shrinks, then the screen scrolls. */
const MIN_PICTURE = 88;
const MIN_SIGN = 72;
const MIN_WORD = 52;
const COMPACT_PICTURE = 64;
const COMPACT_SIGN = 56;
// A row any shorter than this clips its text, so rows do not compact further; the screen scrolls instead.
const COMPACT_WORD = MIN_WORD;
const WORD_HEIGHT = 72;
const HINT_RATE = 0.5;
const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];

function nextSpeed(current: VideoSpeed): VideoSpeed {
  return SPEEDS[(SPEEDS.indexOf(current) + 1) % SPEEDS.length] as VideoSpeed;
}

export interface ChoiceQuestionViewProps {
  question: ChoiceQuestion;
  onComplete: (outcome: Outcome) => void;
  /** Right-first-time answers in a row before this question (0 when not tracked). */
  streak?: number;
  /** The learner's medium (Hindi or English) when they chose a class; the app language otherwise. */
  language?: 'hi' | 'en';
}

export function ChoiceQuestionView({
  question,
  onComplete,
  streak = 0,
  language: languageOverride,
}: ChoiceQuestionViewProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const tier = useSession(s => s.tier);
  const appLanguage = useSession(s => s.language);
  const language = languageOverride ?? appLanguage;
  const videoSpeed = useSession(s => s.videoSpeed);
  const [mirror, setMirror] = useState(settings.getMirror());
  const startedAt = useRef(Date.now());
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [wrong, setWrong] = useState<ReadonlySet<string>>(() => new Set());
  const [removed, setRemoved] = useState<ReadonlySet<string>>(() => new Set());
  const [hinted, setHinted] = useState(false);
  const [solved, setSolved] = useState(false);
  const [burst, setBurst] = useState(0);
  const [restart, setRestart] = useState(0);
  const [letters, setLetters] = useState<ClipRef[] | null>(null);
  // Measured once and stable: they do not depend on how we size the answers, so the layout is
  // one pure calculation (see answerLayout.ts) with no measure-then-change loop.
  const [outer, setOuter] = useState({ w: 0, h: 0 });
  const [titleH, setTitleH] = useState(0);
  const [promptH, setPromptH] = useState(0);
  const [barH, setBarH] = useState(0);
  const { width: windowWidth } = useWindowDimensions();

  const { mode, target, options, answerId } = question;
  // Only meaningful once solved: the run including this answer (a miss or hint restarts it).
  const runNow = streakAfter(streak, wrong.size === 0 && !hinted);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (mode !== 'fingerspell_catch') {
      return;
    }
    let cancelled = false;
    fingerspellClips(target.lemmaEn, repos().words)
      .then(clips => !cancelled && setLetters(clips))
      .catch(error => {
        log.warn('play.clips_failed', { error: errorField(error) });
        if (!cancelled) {
          setLetters([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [mode, target.lemmaEn]);

  const choose = (id: string) => {
    if (solved || wrong.has(id) || removed.has(id)) {
      return;
    }
    if (id === answerId) {
      haptic('correct');
      setSolved(true);
      setBurst(1);
      timer.current = setTimeout(
        () =>
          onComplete({
            wordId: target.id,
            correct: wrong.size === 0,
            hinted,
            responseMs: Date.now() - startedAt.current,
          }),
        CORRECT_PAUSE_MS,
      );
      return;
    }
    haptic('tryAgain');
    setWrong(prev => new Set(prev).add(id));
    // A miss is a second look: the sign plays again, slowly.
    setRestart(n => n + 1);
  };

  const hint = () => {
    // Slow the sign down, replay it, and leave only the answer and one other option.
    const wrongOptions = options.filter(
      o => o.id !== answerId && !wrong.has(o.id) && !removed.has(o.id),
    );
    const drop = shuffle(wrongOptions, Math.random).slice(
      0,
      Math.max(0, wrongOptions.length - 1),
    );
    setRemoved(prev => new Set([...prev, ...drop.map(o => o.id)]));
    setHinted(true);
    setRestart(n => n + 1);
  };

  const hasStimulus = mode === 'sign_picture' || mode === 'fingerspell_catch';
  const asWords = mode === 'fingerspell_catch';
  const hasPrompt = mode === 'print_sign';
  const plan = planAnswerLayout({
    outerHeight: outer.h,
    width: outer.w,
    fixedHeight: titleH + barH + (hasPrompt ? promptH : 0),
    // Children: title, [sign], [prompt], answers, buttons. Gaps = children - 1.
    gapCount: 2 + (hasStimulus ? 1 : 0) + (hasPrompt ? 1 : 0),
    gap: GAP,
    frameWidth: hasStimulus ? signFrameWidth(windowWidth) : 0,
    count: options.length,
    columns: asWords ? 1 : 2,
    ratio: asWords
      ? (outer.w > 0 ? outer.w : 320) / WORD_HEIGHT
      : mode === 'sign_picture'
      ? 1
      : 4 / 3,
    minTileHeight: asWords
      ? MIN_WORD
      : mode === 'sign_picture'
      ? MIN_PICTURE
      : MIN_SIGN,
    compactMinTileHeight: asWords
      ? COMPACT_WORD
      : mode === 'sign_picture'
      ? COMPACT_PICTURE
      : COMPACT_SIGN,
  });
  const { fit } = plan;
  const measure = (set: (h: number) => void) => (event: LayoutChangeEvent) =>
    set(Math.round(event.nativeEvent.layout.height));
  const onOuterLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setOuter(prev =>
      Math.abs(prev.w - width) < 1 && Math.abs(prev.h - height) < 1
        ? prev
        : { w: width, h: height },
    );
  };

  // After a hint or a miss the sign slows down; otherwise it plays at the learner's own speed.
  const missed = wrong.size > 0;
  const rate = hinted || missed ? HINT_RATE : videoSpeed;
  const stimulus: ClipRef[] | null = useMemo(
    () =>
      mode === 'sign_picture'
        ? [signClip(target)]
        : mode === 'fingerspell_catch'
        ? letters
        : null,
    [mode, target, letters],
  );

  const content = (
    <>
      <AppText
        variant="title"
        center
        accessibilityRole="header"
        onLayout={measure(setTitleH)}
      >
        {t(`play.ask.${mode}`)}
      </AppText>

      {stimulus ? (
        <SignVideoFrame
          playing={!solved}
          aspectRatio={plan.aspect}
          accessibilityLabel={t('play.replay')}
        >
          <View style={[StyleSheet.absoluteFill, mirror && styles.mirrored]}>
            <ClipSequence
              clips={stimulus}
              tier={tier}
              rate={rate}
              restartToken={restart}
              loop
            />
          </View>
        </SignVideoFrame>
      ) : null}

      {missed && !solved ? (
        <AppText variant="label" center accessibilityLiveRegion="polite">
          {mode === 'sign_picture'
            ? t('play.itWas', { word: wordLabel(target, language) })
            : t('play.lookAgain')}
        </AppText>
      ) : null}

      {mode === 'print_sign' ? (
        <View
          onLayout={measure(setPromptH)}
          style={[
            styles.prompt,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          {/* With a medium chosen the word is printed in that one script, never both. */}
          <AppText variant="word" center adjustsFontSizeToFit numberOfLines={1}>
            {languageOverride ? wordLabel(target, languageOverride) : target.lemmaEn}
          </AppText>
          {!languageOverride && target.lemmaHi ? (
            <AppText variant="display" center>
              {target.lemmaHi}
            </AppText>
          ) : null}
        </View>
      ) : null}

      <View
        style={[
          styles.answers,
          plan.scrolls && {
            minHeight: fit.rows * fit.tileHeight + GAP * (fit.rows - 1),
          },
        ]}
      >
        {mode === 'sign_picture' ? (
          <View style={styles.pictures}>
            {options.map((option, i) => (
              <PictureOption
                key={option.id}
                word={option}
                index={i}
                size={{ width: fit.tileWidth, height: fit.tileHeight }}
                language={language}
                wrong={wrong.has(option.id)}
                removed={removed.has(option.id)}
                disabled={solved}
                correct={solved && option.id === answerId}
                onPress={() => choose(option.id)}
              />
            ))}
          </View>
        ) : null}

        {mode === 'fingerspell_catch' ? (
          <View style={styles.words}>
            {options.map(option => (
              <WordOption
                key={option.id}
                label={wordLabel(option, 'en')}
                wrong={wrong.has(option.id)}
                removed={removed.has(option.id)}
                correct={solved && option.id === answerId}
                disabled={solved}
                testID={`answer-${option.id}`}
                height={fit.tileHeight}
                onPress={() => choose(option.id)}
              />
            ))}
          </View>
        ) : null}

        {mode === 'print_sign' || mode === 'odd_one_out' ? (
          <CyclingSigns
            choices={options.map(o => ({ id: o.id, clip: signClip(o) }))}
            tier={tier}
            rate={rate}
            wrongIds={wrong}
            removedIds={removed}
            disabled={solved}
            onChoose={choose}
            testIDPrefix="answer"
            tileWidth={fit.tileWidth}
            tileHeight={fit.tileHeight}
            gap={GAP}
          />
        ) : null}
      </View>

      <View style={styles.bar} onLayout={measure(setBarH)}>
        {stimulus ? (
          <IconButton
            icon="replay"
            label={t('play.replay')}
            accessibilityLabel={t('play.replay')}
            onPress={() => setRestart(n => n + 1)}
          />
        ) : null}
        {stimulus ? (
          <IconButton
            testID="game-speed"
            icon="speed"
            label={`${videoSpeed}×`}
            accessibilityLabel={t('chain.speed', { rate: `${videoSpeed}×` })}
            onPress={() => useSession.getState().setVideoSpeed(nextSpeed(videoSpeed))}
          />
        ) : null}
        {stimulus ? (
          <IconButton
            testID="game-mirror"
            icon="mirror"
            accessibilityLabel={t('chain.mirror')}
            selected={mirror}
            onPress={() => {
              settings.setMirror(!mirror);
              setMirror(m => !m);
            }}
          />
        ) : null}
        <IconButton
          testID="hint"
          icon="question"
          label={t('play.hint')}
          accessibilityLabel={t('play.hint')}
          disabled={solved || hinted}
          onPress={hint}
        />
      </View>

      {solved ? (
        <View pointerEvents="none" style={styles.feedback}>
          <Animated.View
            entering={ZoomIn.springify().damping(9).stiffness(200)}
            style={[styles.feedbackBubble, { backgroundColor: colors.primary, borderBottomColor: colors.primaryEdge }]}
          >
            <Icon
              name="check"
              color={colors.onPrimary}
              size={56}
              strokeWidth={3}
            />
          </Animated.View>
          <StarPop
            stars={starsForAnswer({ correct: wrong.size === 0, hinted })}
            label={runNow >= 2 ? t('play.streak', { count: runNow }) : undefined}
          />
        </View>
      ) : null}
      <Confetti burst={burst} level={levelForStreak(runNow)} />
    </>
  );

  return (
    <View style={styles.outer} onLayout={onOuterLayout}>
      {plan.scrolls ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {content}
        </ScrollView>
      ) : (
        <View style={styles.root}>{content}</View>
      )}
    </View>
  );
}

/** Face colours of an answer: green when right, red when wrong, plain otherwise. */
function optionColors(colors: Palette, correct: boolean, wrong: boolean) {
  return correct
    ? { backgroundColor: colors.primaryTint, borderColor: colors.primary }
    : wrong
      ? { backgroundColor: colors.dangerTint, borderColor: colors.danger }
      : { backgroundColor: colors.surface, borderColor: colors.border };
}

interface OptionState {
  wrong: boolean;
  removed: boolean;
  correct: boolean;
  disabled: boolean;
  onPress: () => void;
}

function PictureOption({
  word,
  index,
  size,
  language,
  wrong,
  removed,
  correct,
  disabled,
  onPress,
}: OptionState & {
  word: Word;
  index: number;
  size: { width: number; height: number };
  language: 'hi' | 'en';
}) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  return (
    <Pressable
      testID={`answer-${word.id}`}
      accessibilityRole="button"
      accessibilityLabel={
        wordLabel(word, language) ||
        t('play.pictureOption', { number: index + 1 })
      }
      accessibilityState={{ disabled: disabled || wrong || removed }}
      disabled={disabled || wrong || removed}
      onPress={onPress}
      style={({ pressed }) => [
        styles.picture,
        {
          width: size.width,
          height: size.height,
          ...optionColors(colors, correct, wrong),
          borderWidth: optionBorder(correct),
          opacity: optionOpacity(wrong, removed),
        },
        chunky(correct ? colors.primaryEdge : wrong ? colors.dangerEdge : colors.border, pressed),
      ]}
    >
      <WordImage uri={mediaUri(word.picture)} />
      {wrong ? (
        <View style={styles.cross}>
          <Icon name="close" color={colors.dangerText} size={28} />
        </View>
      ) : null}
    </Pressable>
  );
}

function WordOption({
  label,
  wrong,
  removed,
  correct,
  disabled,
  testID,
  height,
  onPress,
}: OptionState & { label: string; testID: string; height: number }) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || wrong || removed }}
      disabled={disabled || wrong || removed}
      onPress={onPress}
      style={({ pressed }) => [
        styles.word,
        {
          height,
          ...optionColors(colors, correct, wrong),
          borderWidth: optionBorder(correct),
          opacity: optionOpacity(wrong, removed),
        },
        chunky(correct ? colors.primaryEdge : wrong ? colors.dangerEdge : colors.border, pressed),
      ]}
    >
      <AppText variant="title" center>
        {label}
      </AppText>
      {wrong ? <Icon name="close" color={colors.dangerText} size={24} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mirrored: { transform: [{ scaleX: -1 }] },
  outer: { flex: 1 },
  root: { flex: 1, gap: space(1.5) },
  scrollContent: { flexGrow: 1, gap: space(1.5), paddingBottom: space(2) },
  prompt: {
    padding: space(2),
    borderRadius: radius.md,
    borderWidth: 2,
    gap: space(0.5),
  },
  answers: { flex: 1, justifyContent: 'flex-end' },
  pictures: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space(1.5),
    justifyContent: 'center',
  },
  picture: { borderRadius: radius.md, padding: space(1), overflow: 'hidden' },
  cross: { position: 'absolute', top: space(0.5), right: space(0.5) },
  words: { gap: space(1.5) },
  word: {
    borderRadius: radius.md,
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(1),
  },
  bar: { flexDirection: 'row', justifyContent: 'center', gap: space(2) },
  feedback: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackBubble: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 6,
  },
});

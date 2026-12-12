/**
 * One round of a chapter game, per kind. Each view keeps its own state with the pure rules in
 * `chapterGames/engine.ts` and calls `onSolved(clean)` once: when the learner found the answer, or when
 * it was shown after two wrong tries (`clean` is true only for a first-try answer).
 *
 * Feedback is never colour alone: a right choice gets a tick and "Right!", a wrong one a cross and
 * "Not quite", a matched pair the same number on both cards, a placed card its position number.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import {
  choiceClean,
  choicePick,
  choiceRevealed,
  choiceStart,
  displayOrder,
  matchDone,
  matchPick,
  matchSelect,
  matchStart,
  orderDone,
  orderPick,
  orderStart,
  roundKey,
  sortDone,
  sortPick,
  sortStart,
} from '@/chapterGames/engine';
import { BLANK, type FillBlankRound, type MatchRound, type OrderRound, type QuizRound, type SignMatchRound, type SortRound, type TrueFalseRound } from '@/chapterGames/types';
import { AppText } from '@/design/components/AppText';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { chunky } from '@/design/elevation';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { LineArtView } from '@/features/concepts/LineArtView';
import { rolePalette } from '@/features/concepts/palette';
import { useSceneClock, useStillPictures } from '@/features/concepts/useSceneClock';
import { SignPlayer } from '@/features/library/SignPlayer';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import { frameAt } from '@/lineart/frame';
import type { Bi, Lang, Scene } from '@/lineart/scene';

export interface RoundProps<R> {
  round: R;
  gameId: string;
  index: number;
  language: Lang;
  onSolved: (clean: boolean) => void;
}

type Face = 'idle' | 'right' | 'wrong' | 'selected' | 'shown' | 'done';

/** One tappable answer card. */
export function OptionCard({ testID, label, face, badge, disabled, onPress }: { testID: string; label: string; face: Face; badge?: string; disabled?: boolean; onPress: () => void }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const look =
    face === 'right' || face === 'shown' || face === 'done'
      ? { backgroundColor: colors.primaryTint, borderColor: colors.primary, edge: colors.primaryEdge }
      : face === 'wrong'
        ? { backgroundColor: colors.dangerTint, borderColor: colors.danger, edge: colors.dangerEdge }
        : face === 'selected'
          ? { backgroundColor: colors.infoTint, borderColor: colors.info, edge: colors.infoBorder }
          : { backgroundColor: colors.surface, borderColor: colors.border, edge: colors.border };
  const icon: IconName | null = face === 'right' || face === 'shown' || face === 'done' ? 'check' : face === 'wrong' ? 'close' : face === 'selected' ? 'hand' : null;
  const stateWord =
    face === 'right' ? t('chapterGames.correct') : face === 'wrong' ? t('chapterGames.tryAgain') : face === 'shown' ? t('chapterGames.shown') : face === 'selected' ? t('chapterGames.selected') : face === 'done' ? t('chapterGames.matched') : '';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={`${badge ? `${badge}. ` : ''}${label}${stateWord ? `, ${stateWord}` : ''}`}
      accessibilityState={{ disabled: Boolean(disabled), selected: face === 'selected' }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        { backgroundColor: look.backgroundColor, borderColor: look.borderColor, borderStyle: face === 'selected' ? 'dashed' : 'solid', opacity: face === 'wrong' ? 0.75 : 1 },
        chunky(look.edge, pressed && !disabled),
      ]}>
      {badge ? (
        <View style={[styles.badge, { borderColor: look.borderColor }]}>
          <AppText variant="label">{badge}</AppText>
        </View>
      ) : null}
      <AppText variant="title" style={styles.optionText}>
        {label}
      </AppText>
      {icon ? <Icon name={icon} color={face === 'wrong' ? colors.dangerText : face === 'selected' ? colors.infoText : colors.primaryText} size={24} strokeWidth={3} /> : null}
    </Pressable>
  );
}

/** "Right!" / "Not quite" / "Here is the right answer", then the why. */
export function Feedback({ state, why }: { state: 'right' | 'wrong' | 'shown' | null; why?: string }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  if (!state) {
    return null;
  }
  const head = state === 'right' ? t('chapterGames.correct') : state === 'wrong' ? t('chapterGames.tryAgain') : t('chapterGames.shown');
  return (
    <View accessibilityLiveRegion="polite" style={[styles.feedback, { backgroundColor: state === 'wrong' ? colors.dangerTint : colors.infoTint, borderColor: state === 'wrong' ? colors.danger : colors.infoBorder }]}>
      <Icon name={state === 'wrong' ? 'close' : 'check'} color={state === 'wrong' ? colors.dangerText : colors.infoText} size={22} strokeWidth={3} />
      <AppText testID="game-feedback" variant="body" style={styles.feedbackText}>
        {state !== 'wrong' && why ? `${head} ${why}` : head}
      </AppText>
    </View>
  );
}

/** Calls `onSolved` once, when `solved` first turns true. */
function useSolvedOnce(solved: boolean, clean: boolean, onSolved: (clean: boolean) => void) {
  const told = useRef(false);
  useEffect(() => {
    if (solved && !told.current) {
      told.current = true;
      onSolved(clean);
    }
  }, [solved, clean, onSolved]);
}

/** A quiz round's line-art picture: animated, or finished at once when motion is off. */
function ScenePicture({ scene, sceneKey, label, language }: { scene: Scene; sceneKey: string; label: string; language: Lang }) {
  const { colors, highContrast } = useTheme();
  const still = useStillPictures();
  const palette = useMemo(() => rolePalette(colors, highContrast), [colors, highContrast]);
  const { t: time } = useSceneClock(scene.duration, sceneKey, still);
  const frame = useMemo(() => frameAt(scene, time, language), [scene, time, language]);
  return (
    <View style={[styles.picture, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <LineArtView frame={frame} palette={palette} label={label} />
    </View>
  );
}

/** Shared by quiz, true/false, fill in the blank and the sign game: a prompt and 2 to 4 options. */
function ChoiceBody({
  prompt,
  options,
  answer,
  order,
  why,
  idPrefix,
  onSolved,
  above,
}: {
  prompt: React.ReactNode;
  options: string[];
  answer: number;
  order: number[];
  why?: string;
  idPrefix: string;
  onSolved: (clean: boolean) => void;
  above?: React.ReactNode;
}) {
  const [state, setState] = useState(choiceStart);
  const revealed = choiceRevealed(state, options.length);
  useSolvedOnce(revealed, choiceClean(state), onSolved);
  const pick = (i: number) => {
    const next = choicePick(state, i, answer, options.length);
    if (next !== state) {
      haptic(next.right ? 'correct' : 'tryAgain');
      setState(next);
    }
  };
  const lastWrong = state.wrong.length > 0 && !revealed;
  return (
    <View style={styles.body}>
      {above}
      {prompt}
      <View style={styles.options}>
        {order.map(i => {
          const face: Face = revealed && i === answer ? (state.right ? 'right' : 'shown') : state.wrong.includes(i) ? 'wrong' : 'idle';
          return <OptionCard key={i} testID={`${idPrefix}-option-${i}`} label={options[i] ?? ''} face={face} disabled={revealed || state.wrong.includes(i)} onPress={() => pick(i)} />;
        })}
      </View>
      <Feedback state={revealed ? (state.right ? 'right' : 'shown') : lastWrong ? 'wrong' : null} why={why} />
    </View>
  );
}

export function QuizView({ round, gameId, index, language, onSolved }: RoundProps<QuizRound>) {
  const { t } = useTranslation();
  const order = useMemo(() => displayOrder(round.options.length, roundKey(gameId, index)), [round.options.length, gameId, index]);
  return (
    <ChoiceBody
      idPrefix="game"
      above={round.scene ? <ScenePicture scene={round.scene} sceneKey={`${gameId}:${index}`} label={`${t('chapterGames.picture')}. ${round.question[language]}`} language={language} /> : null}
      prompt={
        <AppText testID="game-question" variant="title">
          {round.question[language]}
        </AppText>
      }
      options={round.options.map(o => o[language])}
      answer={round.answer}
      order={order}
      why={round.why[language]}
      onSolved={onSolved}
    />
  );
}

export function TrueFalseView({ round, language, onSolved }: RoundProps<TrueFalseRound>) {
  const { t } = useTranslation();
  return (
    <ChoiceBody
      idPrefix="game"
      prompt={
        <AppText testID="game-question" variant="title">
          {round.statement[language]}
        </AppText>
      }
      options={[t('chapterGames.true'), t('chapterGames.false')]}
      answer={round.isTrue ? 0 : 1}
      order={[0, 1]}
      why={round.why[language]}
      onSolved={onSolved}
    />
  );
}

export function FillBlankView({ round, gameId, index, language, onSolved }: RoundProps<FillBlankRound>) {
  const order = useMemo(() => displayOrder(round.options.length, roundKey(gameId, index)), [round.options.length, gameId, index]);
  const [solved, setSolved] = useState(false);
  const [before, after] = round.sentence[language].split(BLANK);
  return (
    <ChoiceBody
      idPrefix="game"
      prompt={
        <AppText testID="game-question" variant="title">
          {before}
          <AppText variant="title" style={styles.blank}>
            {solved ? ` ${round.options[round.answer]?.[language] ?? ''} ` : ' ______ '}
          </AppText>
          {after}
        </AppText>
      }
      options={round.options.map(o => o[language])}
      answer={round.answer}
      order={order}
      why={round.why[language]}
      onSolved={clean => {
        setSolved(true);
        onSolved(clean);
      }}
    />
  );
}

export function SignMatchView({ round, onSolved }: RoundProps<SignMatchRound>) {
  const { t } = useTranslation();
  const rate = useSession(s => s.videoSpeed);
  const [failed, setFailed] = useState(false);
  const answer = round.options.findIndex(o => o.id === round.answerId);
  return (
    <ChoiceBody
      idPrefix="game"
      above={
        <SignVideoFrame playing={!failed}>
          {failed ? (
            <View style={styles.failed}>
              <AppText color="#FFFFFF" center>
                {t('chapterGames.signFailed')}
              </AppText>
            </View>
          ) : (
            <SignPlayer driveId={round.driveId} rate={rate} onFail={() => setFailed(true)} />
          )}
        </SignVideoFrame>
      }
      prompt={
        <AppText variant="label" muted center>
          {t('chapterGames.ask.sign_match')}
        </AppText>
      }
      options={round.options.map(o => o.label)}
      answer={answer}
      order={round.options.map((_, i) => i)}
      onSolved={onSolved}
    />
  );
}

export function MatchView({ round, gameId, index, language, onSolved }: RoundProps<MatchRound>) {
  const { t } = useTranslation();
  const n = round.pairs.length;
  const rightOrder = useMemo(() => displayOrder(n, roundKey(gameId, index, 'right')), [n, gameId, index]);
  const [state, setState] = useState(matchStart);
  const done = matchDone(state, n);
  useSolvedOnce(done, state.mistakes === 0, onSolved);
  const number = (left: number) => String(state.matched.indexOf(left) + 1);

  const tapLeft = (i: number) => {
    haptic('tapConfirm');
    setState(matchSelect(state, i));
  };
  const tapRight = (i: number) => {
    const next = matchPick(state, i);
    if (next !== state) {
      haptic(next.matched.length > state.matched.length && !next.lastWrong ? 'correct' : 'tryAgain');
      setState(next);
    }
  };
  const feedback = done ? (state.revealed.length > 0 ? 'shown' : 'right') : state.lastWrong ? 'wrong' : null;
  return (
    <View style={styles.body}>
      <AppText testID="game-question" variant="title">
        {round.prompt ? round.prompt[language] : t('chapterGames.ask.match')}
      </AppText>
      {round.prompt ? (
        <AppText variant="label" muted>
          {t('chapterGames.ask.match')}
        </AppText>
      ) : null}
      <View style={styles.columns}>
        <View style={styles.column}>
          {round.pairs.map((pair, i) => {
            const matched = state.matched.includes(i);
            const face: Face = matched ? (state.revealed.includes(i) ? 'shown' : 'done') : state.selected === i ? 'selected' : 'idle';
            return <OptionCard key={i} testID={`game-left-${i}`} label={pair.left[language]} face={face} badge={matched ? number(i) : undefined} disabled={matched || done} onPress={() => tapLeft(i)} />;
          })}
        </View>
        <View style={styles.column}>
          {rightOrder.map(i => {
            const matched = state.matched.includes(i);
            const face: Face = matched ? (state.revealed.includes(i) ? 'shown' : 'done') : state.lastWrong?.right === i ? 'wrong' : 'idle';
            return (
              <OptionCard
                key={i}
                testID={`game-right-${i}`}
                label={round.pairs[i]?.right[language] ?? ''}
                face={face}
                badge={matched ? number(i) : undefined}
                disabled={matched || done || state.selected === null}
                onPress={() => tapRight(i)}
              />
            );
          })}
        </View>
      </View>
      <Feedback state={feedback} why={round.why?.[language]} />
    </View>
  );
}

export function OrderView({ round, gameId, index, language, onSolved }: RoundProps<OrderRound>) {
  const { t } = useTranslation();
  const count = round.items.length;
  const order = useMemo(() => displayOrder(count, roundKey(gameId, index)), [count, gameId, index]);
  const [state, setState] = useState(orderStart);
  const done = orderDone(state, count);
  useSolvedOnce(done, state.mistakes === 0, onSolved);
  const pick = (i: number) => {
    const next = orderPick(state, i, count);
    if (next !== state) {
      haptic(next.placed.length > state.placed.length && next.lastWrong === null ? 'correct' : 'tryAgain');
      setState(next);
    }
  };
  return (
    <View style={styles.body}>
      <AppText testID="game-question" variant="title">
        {round.prompt[language]}
      </AppText>
      <AppText variant="label" muted>
        {t('chapterGames.ask.order')}
      </AppText>
      {state.placed.length > 0 ? (
        <View style={styles.placed} accessibilityLabel={t('chapterGames.placed')}>
          <AppText variant="label" muted>
            {t('chapterGames.placed')}
          </AppText>
          {state.placed.map((item, k) => (
            <AppText key={item} testID={`game-placed-${k}`} variant="body">
              {`${k + 1}. ${round.items[item]?.[language] ?? ''}${state.revealed.includes(item) ? ` (${t('chapterGames.shown')})` : ''}`}
            </AppText>
          ))}
        </View>
      ) : null}
      <View style={styles.options}>
        {order.map(i => {
          const placed = state.placed.includes(i);
          const face: Face = placed ? (state.revealed.includes(i) ? 'shown' : 'right') : state.lastWrong === i ? 'wrong' : 'idle';
          return (
            <OptionCard
              key={i}
              testID={`game-item-${i}`}
              label={round.items[i]?.[language] ?? ''}
              face={face}
              badge={placed ? String(state.placed.indexOf(i) + 1) : undefined}
              disabled={placed || done}
              onPress={() => pick(i)}
            />
          );
        })}
      </View>
      <Feedback state={done ? (state.revealed.length > 0 ? 'shown' : 'right') : state.lastWrong !== null ? 'wrong' : null} why={round.why?.[language]} />
    </View>
  );
}

export function SortView({ round, language, onSolved }: RoundProps<SortRound>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const count = round.items.length;
  const [state, setState] = useState(sortStart);
  const done = sortDone(state, count);
  useSolvedOnce(done, state.mistakes === 0, onSolved);
  const current = round.items[state.index];
  const [event, setEvent] = useState<'right' | 'wrong' | 'shown' | null>(null);
  const pick = (bin: number) => {
    const next = sortPick(state, bin, round.items);
    if (next === state) {
      return;
    }
    const moved = next.placed.length > state.placed.length;
    const shown = moved && Boolean(next.placed[next.placed.length - 1]?.revealed);
    haptic(moved && !shown ? 'correct' : 'tryAgain');
    setEvent(moved ? (shown ? 'shown' : 'right') : 'wrong');
    setState(next);
  };
  const feedback = done ? (state.placed.some(p => p.revealed) ? 'shown' : 'right') : event;
  return (
    <View style={styles.body}>
      <AppText testID="game-question" variant="title">
        {round.prompt[language]}
      </AppText>
      {current ? (
        <View style={[styles.current, { backgroundColor: colors.infoTint, borderColor: colors.infoBorder }]}>
          <AppText variant="label" color={colors.infoText}>
            {`${t('chapterGames.itemOf', { n: state.index + 1, total: count })} · ${t('chapterGames.ask.sort')}`}
          </AppText>
          <AppText testID="game-sort-item" variant="title">
            {current.text[language]}
          </AppText>
        </View>
      ) : null}
      <View style={styles.options}>
        {round.bins.map((bin: Bi, b) => (
          <View key={b} style={[styles.bin, { borderColor: colors.border }]}>
            <OptionCard
              testID={`game-bin-${b}`}
              label={bin[language]}
              face={!done && event === 'wrong' && state.lastWrongBin === b ? 'wrong' : 'idle'}
              disabled={done}
              onPress={() => pick(b)}
            />
            {state.placed
              .filter(p => p.bin === b)
              .map(p => (
                <AppText key={p.item} variant="label" muted>
                  {`✓ ${round.items[p.item]?.text[language] ?? ''}${p.revealed ? ` (${t('chapterGames.shown')})` : ''}`}
                </AppText>
              ))}
          </View>
        ))}
      </View>
      <Feedback state={feedback} why={done ? round.why?.[language] : undefined} />
    </View>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(1.5) },
  options: { gap: space(1) },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    minHeight: 56,
    paddingHorizontal: space(1.5),
    paddingVertical: space(1),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  optionText: { flex: 1 },
  badge: { minWidth: 28, height: 28, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  feedback: { flexDirection: 'row', alignItems: 'flex-start', gap: space(1), padding: space(1.5), borderWidth: 2, borderRadius: radius.md },
  feedbackText: { flex: 1 },
  picture: { borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md, overflow: 'hidden', padding: space(1) },
  blank: { textDecorationLine: 'underline' },
  columns: { flexDirection: 'row', gap: space(1) },
  column: { flex: 1, gap: space(1) },
  placed: { gap: space(0.5) },
  current: { gap: space(0.5), padding: space(1.5), borderWidth: 2, borderRadius: radius.md },
  bin: { gap: space(0.5), paddingBottom: space(0.5) },
  failed: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', padding: space(2) },
});

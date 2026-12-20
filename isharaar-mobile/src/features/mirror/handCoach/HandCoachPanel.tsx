/**
 * "Coach (Beta)" panel on the Mirror screen (FRD AGENT-02): the word's letters, the letter to show
 * now, a gentle hint, a hold-steady bar, and Skip / Finish. Advisory only: the screen's own
 * "Looks right" / "Try again" buttons stay, and a letter the coach cannot see is never marked wrong.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { ProgressBar } from '@/design/components/ProgressBar';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { CompiledTemplate } from '@/features/mirror/handCoach/classifier';
import { currentLetter, summarize, type CoachSummary, type LetterStatus } from '@/features/mirror/handCoach/coachSession';
import type { HandLandmarkSource, Handedness } from '@/features/mirror/handCoach/types';
import { useHandCoach, type HandCoachCue, type LetterDoneEvent } from '@/features/mirror/handCoach/useHandCoach';
import { useTranslation } from '@/i18n';

export interface HandCoachPanelProps {
  source: HandLandmarkSource;
  word: string;
  templates: readonly CompiledTemplate[];
  /** False while the screen is not focused: the detector is released. */
  active: boolean;
  dominantHand?: Handedness;
  onLetterDone?: (event: LetterDoneEvent) => void;
  onWordDone?: (summary: CoachSummary) => void;
}

const CUE_TEXT = {
  showHands: 'mirror.coachShowHands',
  moveToCentre: 'mirror.coachMoveCentre',
  holdSteady: 'mirror.coachHoldSteady',
  repeat: 'mirror.coachRepeat',
} as const satisfies Record<Exclude<HandCoachCue, 'none'>, string>;

const STATUS_TEXT = {
  pending: 'mirror.coachLetterPending',
  done: 'mirror.coachLetterDone',
  skipped: 'mirror.coachLetterSkipped',
} as const satisfies Record<LetterStatus, string>;

export function HandCoachPanel({ source, word, templates, active, dominantHand, onLetterDone, onWordDone }: HandCoachPanelProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const coach = useHandCoach(source, { word, templates, active, dominantHand, onLetterDone, onWordDone });
  const { session, view } = coach;

  if (coach.status === 'failed') {
    return (
      <View testID="coach-failed" style={styles.failed} accessibilityLiveRegion="polite">
        <AppText muted center>
          {t('mirror.coachUnavailable')}
        </AppText>
      </View>
    );
  }

  const target = currentLetter(session);
  const summary = summarize(session);

  return (
    <View testID="hand-coach" style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.letters}>
        {session.letters.map((letter, i) => {
          const shown = letter.toUpperCase();
          const status = session.statuses[i] ?? 'pending';
          const isCurrent = i === session.index && !session.finished;
          return (
            <View
              key={i}
              testID={`coach-letter-${i}`}
              accessible
              accessibilityLabel={isCurrent ? t('mirror.coachLetterCurrent', { letter: shown }) : t(STATUS_TEXT[status], { letter: shown })}
              style={[
                styles.tile,
                { borderColor: colors.border, backgroundColor: colors.surface },
                status === 'done' && { backgroundColor: colors.primaryTint, borderColor: colors.primary },
                status === 'skipped' && { backgroundColor: colors.surfaceAlt },
                isCurrent && [styles.current, { backgroundColor: colors.letterHighlight, borderColor: colors.infoBorder }],
              ]}>
              <AppText variant="title" center muted={status === 'skipped'}>
                {shown}
              </AppText>
              {status === 'done' ? <Icon name="check" size={16} color={colors.primaryText} /> : null}
            </View>
          );
        })}
      </View>

      {session.finished ? (
        <>
          <AppText testID="coach-summary" center accessibilityLiveRegion="polite">
            {t('mirror.coachWordDone', { done: summary.done, total: summary.total })}
          </AppText>
          <View style={styles.row}>
            <IconButton
              testID="coach-restart"
              icon="replay"
              layout="row"
              label={t('mirror.coachRestart')}
              accessibilityLabel={t('mirror.coachRestart')}
              onPress={coach.restart}
            />
          </View>
        </>
      ) : (
        <>
          <AppText testID="coach-prompt" variant="title" center>
            {t('mirror.coachPrompt', { letter: (target ?? '').toUpperCase() })}
          </AppText>
          <View style={styles.cue} accessibilityLiveRegion="polite">
            {view.cue !== 'none' ? (
              <AppText testID={`coach-cue-${view.cue}`} muted center>
                {t(CUE_TEXT[view.cue])}
              </AppText>
            ) : null}
            {view.holdProgress > 0 ? (
              <ProgressBar
                fraction={view.holdProgress}
                height={10}
                accessibilityLabel={t('mirror.coachHolding', { letter: (target ?? '').toUpperCase() })}
              />
            ) : null}
          </View>
          <View style={styles.row}>
            <IconButton
              testID="coach-skip"
              icon="stepForward"
              layout="row"
              label={t('mirror.coachSkip')}
              accessibilityLabel={t('mirror.coachSkip')}
              onPress={coach.skip}
            />
            <IconButton
              testID="coach-finish"
              icon="check"
              layout="row"
              label={t('mirror.coachFinish')}
              accessibilityLabel={t('mirror.coachFinish')}
              onPress={coach.finish}
            />
          </View>
        </>
      )}

      <AppText variant="label" muted center>
        {t('mirror.coachAdvisory')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: space(1), padding: space(1.25), borderRadius: radius.md, borderWidth: 2 },
  failed: { padding: space(1.25) },
  letters: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(0.75) },
  tile: {
    minWidth: 40,
    alignItems: 'center',
    paddingHorizontal: space(0.75),
    paddingVertical: space(0.5),
    borderRadius: radius.md,
    borderWidth: 2,
    borderBottomWidth: 4,
  },
  /** The letter to show now: highlighted, with a thicker bottom edge so it is not colour alone. */
  current: { borderBottomWidth: 6 },
  cue: { minHeight: space(3), gap: space(0.5), justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'center', gap: space(1.5) },
});

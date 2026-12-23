/**
 * "This week's practice plan" (AGENT-03 Part B) in the Parent area and Teacher Mode: on an explicit tap, three
 * short bullets about one learner's week, with a note saying where they were made (on this phone or online).
 *
 * The work is injected (`make`), so this file stays offline-clean and testable; the screens pass
 * `makeStudySummary`. The plan is never empty: without a model or internet the phone's template answers.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { StudySummary, SummarySource } from '@/features/parent/summaryRouter';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

export interface StudySummaryCardProps {
  /** Whose week; a change starts over. */
  profileId: string;
  /** The plan's language; a change starts over. */
  lang: 'en' | 'hi';
  make: (profileId: string, lang: 'en' | 'hi') => Promise<StudySummary>;
}

type State = { kind: 'idle' } | { kind: 'loading' } | { kind: 'done'; summary: StudySummary } | { kind: 'failed' };

const SOURCE_TEXT = {
  'on-device': 'parentSummary.sourceOnDevice',
  online: 'parentSummary.sourceOnline',
  template: 'parentSummary.sourceTemplate',
} as const satisfies Record<SummarySource, string>;

export function StudySummaryCard({ profileId, lang, make }: StudySummaryCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [state, setState] = useState<State>({ kind: 'idle' });
  // Bumped on unmount and whenever the learner or language changes, so a late answer is dropped.
  const generation = useRef(0);
  useEffect(() => {
    generation.current += 1;
    setState({ kind: 'idle' });
    return () => {
      generation.current += 1;
    };
  }, [profileId, lang]);

  const run = useCallback(async () => {
    const mine = ++generation.current;
    setState({ kind: 'loading' });
    try {
      const summary = await make(profileId, lang);
      if (mine === generation.current) {
        log.info('parent_summary.made', { source: summary.source });
        setState({ kind: 'done', summary });
      }
    } catch (error) {
      log.error('parent_summary.failed', { error: errorField(error) });
      if (mine === generation.current) {
        setState({ kind: 'failed' });
      }
    }
  }, [make, profileId, lang]);

  const accessibilityLanguage = lang === 'hi' ? 'hi-IN' : 'en-IN';
  return (
    <View testID="study-summary" style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="label" accessibilityRole="header">
        {t('parentSummary.title')}
      </AppText>

      {state.kind === 'idle' || state.kind === 'loading' ? (
        <>
          <AppText muted>{t('parentSummary.intro')}</AppText>
          <IconButton
            testID="study-summary-button"
            icon="garden"
            layout="row"
            variant="primary"
            label={t('parentSummary.button')}
            accessibilityLabel={t('parentSummary.button')}
            disabled={state.kind === 'loading'}
            onPress={run}
          />
          {state.kind === 'loading' ? (
            <AppText testID="study-summary-loading" variant="label" muted center accessibilityLiveRegion="polite">
              {t('parentSummary.loading')}
            </AppText>
          ) : null}
        </>
      ) : null}

      {state.kind === 'failed' ? (
        <View style={styles.block} accessibilityLiveRegion="polite">
          <AppText testID="study-summary-failed" muted>
            {t('parentSummary.failed')}
          </AppText>
          <IconButton
            testID="study-summary-retry"
            icon="replay"
            layout="row"
            label={t('boot.tryAgain')}
            accessibilityLabel={t('boot.tryAgain')}
            onPress={run}
          />
        </View>
      ) : null}

      {state.kind === 'done' ? (
        <View testID="study-summary-result" style={styles.block} accessibilityLiveRegion="polite">
          {state.summary.bullets.map((bullet, i) => (
            <AppText key={`${i}-${bullet}`} testID={`study-summary-bullet-${i}`} accessibilityLanguage={accessibilityLanguage}>
              {`• ${bullet}`}
            </AppText>
          ))}
          <AppText testID={`study-summary-source-${state.summary.source}`} variant="label" muted>
            {t(SOURCE_TEXT[state.summary.source])}
          </AppText>
          <IconButton
            testID="study-summary-retry"
            icon="replay"
            layout="row"
            label={t('parentSummary.again')}
            accessibilityLabel={t('parentSummary.again')}
            onPress={run}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(1.5), padding: space(2), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
  block: { gap: space(1) },
});

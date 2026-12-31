/**
 * "Simplify & explain" (AGENT-01) on the Sentence screen: an opt-in, online extra under the offline
 * word help. The sentence is rewritten into a few short lines, with key words as pills that open a
 * real sign on this phone (starter pack or Signs Library) and a one-line picture-it example.
 *
 * The network call is injected (`simplify`), so this file stays offline-clean; the screen passes the
 * online client. It is labelled as AI-made reading help, never as ISL grammar or a translation.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { SimplifyFailure, SimplifyFn, SimplifyResult } from '@/features/online/studyHelp/simplifyClient';
import { groundKeyTerms, type GroundedTerm, type KeyTermInput } from '@/features/sentence/groundKeyTerms';
import { useTranslation } from '@/i18n';

export interface SimplifyCardProps {
  text: string;
  lang: 'en' | 'hi';
  /** False when this build or sign-in cannot reach the server: the button is shown disabled with a hint. */
  available: boolean;
  simplify?: SimplifyFn;
  grade?: number;
  subject?: string;
  knownWords?: string[];
  /** Local sign lookup; injectable for tests. */
  ground?: (terms: readonly KeyTermInput[]) => Promise<GroundedTerm[]>;
  onOpenWord: (wordId: string) => void;
  onOpenLibrary: (videoId: number) => void;
}

type State =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'done'; result: SimplifyResult; terms: GroundedTerm[] }
  | { kind: 'failed'; reason: SimplifyFailure };

const FAILURE_TEXT = {
  offline: 'sentence.simplifyOffline',
  'not-signed-in': 'sentence.simplifySignIn',
  busy: 'sentence.simplifyBusy',
  quota: 'sentence.simplifyQuota',
  disabled: 'sentence.simplifyUnavailable',
  error: 'sentence.simplifyFailed',
} as const satisfies Record<SimplifyFailure, string>;

/** Failures where trying again right away can help. */
const RETRYABLE: ReadonlySet<SimplifyFailure> = new Set(['offline', 'busy', 'error']);

export function SimplifyCard({
  text,
  lang,
  available,
  simplify,
  grade,
  subject,
  knownWords,
  ground = groundKeyTerms,
  onOpenWord,
  onOpenLibrary,
}: SimplifyCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [state, setState] = useState<State>({ kind: 'idle' });
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  // A new sentence starts over.
  useEffect(() => setState({ kind: 'idle' }), [text, lang]);

  const run = useCallback(async () => {
    if (!simplify) {
      return;
    }
    setState({ kind: 'loading' });
    const outcome = await simplify({ text, lang, grade, subject, knownWords });
    if (!alive.current) {
      return;
    }
    if (!outcome.ok) {
      setState({ kind: 'failed', reason: outcome.reason });
      return;
    }
    const terms = await ground(outcome.result.keyTerms);
    if (alive.current) {
      setState({ kind: 'done', result: outcome.result, terms });
    }
  }, [simplify, text, lang, grade, subject, knownWords, ground]);

  const canRun = available && simplify !== undefined;

  if (state.kind === 'idle' || state.kind === 'loading') {
    return (
      <View style={styles.idle}>
        <IconButton
          testID="simplify-button"
          icon={canRun ? 'question' : 'noNetwork'}
          layout="row"
          variant="secondary"
          label={t('sentence.simplifyButton')}
          accessibilityLabel={canRun ? t('sentence.simplifyButton') : `${t('sentence.simplifyButton')}. ${t('sentence.simplifyUnavailable')}`}
          disabled={!canRun || state.kind === 'loading'}
          onPress={run}
        />
        {!canRun ? (
          <AppText testID="simplify-unavailable" variant="label" muted center>
            {t('sentence.simplifyUnavailable')}
          </AppText>
        ) : null}
        {state.kind === 'loading' ? (
          <AppText testID="simplify-loading" variant="label" muted center accessibilityLiveRegion="polite">
            {t('sentence.simplifyLoading')}
          </AppText>
        ) : null}
      </View>
    );
  }

  if (state.kind === 'failed') {
    return (
      <View style={styles.idle} accessibilityLiveRegion="polite">
        <AppText testID={`simplify-failed-${state.reason}`} muted center>
          {t(FAILURE_TEXT[state.reason])}
        </AppText>
        {RETRYABLE.has(state.reason) ? (
          <IconButton
            testID="simplify-retry"
            icon="replay"
            layout="row"
            label={t('boot.tryAgain')}
            accessibilityLabel={t('boot.tryAgain')}
            onPress={run}
          />
        ) : null}
      </View>
    );
  }

  const { result, terms } = state;
  const accessibilityLanguage = lang === 'hi' ? 'hi-IN' : 'en-IN';
  return (
    <View testID="simplify-result" style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.badge, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
        <AppText variant="label">{t('sentence.simplifyBadge')}</AppText>
      </View>

      <AppText variant="label" muted accessibilityRole="header">
        {t('sentence.simplifySteps')}
      </AppText>
      {result.simpleLines.map((line, i) => (
        <AppText key={`${i}-${line}`} accessibilityLanguage={accessibilityLanguage}>
          {`• ${line}`}
        </AppText>
      ))}

      {terms.length > 0 ? (
        <>
          <AppText variant="label" muted accessibilityRole="header">
            {t('sentence.simplifyTerms')}
          </AppText>
          <View style={styles.chips}>
            {terms.map((term, i) => {
              const playable = term.wordId !== null || term.library !== null;
              const hint = term.glossHint ? ` — ${term.glossHint}` : '';
              return (
                <IconButton
                  key={`${i}-${term.term}`}
                  testID={`simplify-term-${i}`}
                  icon={playable ? 'hand' : 'askTeacher'}
                  layout="row"
                  label={term.term}
                  accessibilityLabel={playable ? `${term.term}${hint}` : `${t('sentence.simplifyNoSign', { word: term.term })}${hint}`}
                  disabled={!playable}
                  onPress={() => {
                    if (term.wordId) {
                      onOpenWord(term.wordId);
                    } else if (term.library) {
                      onOpenLibrary(term.library.id);
                    }
                  }}
                />
              );
            })}
          </View>
        </>
      ) : null}

      {result.visualExample ? (
        <>
          <AppText variant="label" muted accessibilityRole="header">
            {t('sentence.simplifyExample')}
          </AppText>
          <AppText accessibilityLanguage={accessibilityLanguage}>{result.visualExample}</AppText>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  idle: { gap: space(1), alignItems: 'center' },
  card: { gap: space(1), padding: space(1.5), borderRadius: radius.md, borderWidth: 2 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: space(1.25), paddingVertical: space(0.5), borderRadius: radius.pill, borderWidth: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});

/**
 * Feedback and inquiry forms. The message goes out through the person's own email app: nothing is sent by
 * IsharaX.ai itself and nothing is kept. Reached from the Parent Area, so it is for parents and adult learners.
 */
import React, { useState } from 'react';
import { KeyboardAvoidingView, Linking, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { APP_VERSION } from '@/app/version';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { LeaveDialog } from '@/design/components/LeaveDialog';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import {
  buildEmail,
  checkForm,
  FEEDBACK_AREAS,
  FEEDBACK_RATINGS,
  infoLines,
  INQUIRY_TOPICS,
  MAX_MESSAGE,
  mailtoUrl,
  type AppInfo,
  type FeedbackArea,
  type FeedbackRating,
  type FormKind,
  type FormProblem,
  type InquiryTopic,
} from '@/features/feedback/feedbackEmail';
import supportConfig from '@/features/feedback/supportConfig.json';
import { Chip } from '@/features/tutors/Chip';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useConfirmLeave } from '@/lib/useConfirmLeave';

const PROBLEM_KEYS = {
  empty: 'feedback.problem.empty',
  tooShort: 'feedback.problem.tooShort',
  tooLong: 'feedback.problem.tooLong',
  topic: 'feedback.problem.topic',
  email: 'feedback.problem.email',
} as const satisfies Record<FormProblem, string>;

export function phoneInfo(): AppInfo {
  const c = Platform.OS === 'android' ? (Platform.constants as { Release?: string; Brand?: string; Model?: string }) : {};
  return {
    version: APP_VERSION,
    android: String(c.Release ?? Platform.Version),
    device: [c.Brand, c.Model].filter(Boolean).join(' ') || 'unknown',
  };
}

export function FeedbackScreen({ route }: ScreenProps<'Feedback'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [kind, setKind] = useState<FormKind>(route.params?.kind ?? 'feedback');
  const [rating, setRating] = useState<FeedbackRating | undefined>();
  const [area, setArea] = useState<FeedbackArea | undefined>();
  const [topic, setTopic] = useState<InquiryTopic | undefined>();
  const [message, setMessage] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [includeInfo, setIncludeInfo] = useState(true);
  const [problems, setProblems] = useState<FormProblem[]>([]);
  const [state, setState] = useState<'idle' | 'opened' | 'noEmailApp'>('idle');
  // Ask before Back drops a half-written message, until it has been handed to the mail app.
  const started = message.trim() !== '' || replyTo.trim() !== '' || rating !== undefined || area !== undefined || topic !== undefined;
  const leave = useConfirmLeave(started && state !== 'opened', { kind: 'form', icon: 'message' });
  const to = supportConfig.email.trim();
  const info = phoneInfo();

  const send = async () => {
    const values = { kind, rating, area, topic, message, replyTo, includeInfo };
    const found = checkForm(values);
    setProblems(found);
    if (found.length > 0 || to === '') {
      return;
    }
    try {
      await Linking.openURL(mailtoUrl(to, buildEmail(values, info)));
      setState('opened');
    } catch (error) {
      log.warn('feedback.mail_failed', { error: errorField(error) });
      setState('noEmailApp');
    }
  };

  const input = [styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }];

  const switchKind = (next: 'feedback' | 'inquiry') => {
    setKind(next);
    setProblems([]);
    setState('idle');
  };

  return (
    <Screen title={t('feedback.title')} back>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.chips}>
            <Chip testID="feedback-kind-feedback" label={t('feedback.kind.feedback')} selected={kind === 'feedback'} onPress={() => switchKind('feedback')} />
            <Chip testID="feedback-kind-inquiry" label={t('feedback.kind.inquiry')} selected={kind === 'inquiry'} onPress={() => switchKind('inquiry')} />
          </View>

          {kind === 'feedback' ? (
            <>
              <AppText variant="label" muted>
                {t('feedback.howIs')}
              </AppText>
              <View style={styles.chips}>
                {FEEDBACK_RATINGS.map(r => (
                  <Chip key={r} testID={`feedback-rating-${r}`} label={t(`feedback.rating.${r}`)} selected={rating === r} onPress={() => setRating(rating === r ? undefined : r)} />
                ))}
              </View>
              <AppText variant="label" muted>
                {t('feedback.about')}
              </AppText>
              <View style={styles.chips}>
                {FEEDBACK_AREAS.map(a => (
                  <Chip key={a} testID={`feedback-area-${a}`} label={t(`feedback.area.${a}`)} selected={area === a} onPress={() => setArea(area === a ? undefined : a)} />
                ))}
              </View>
            </>
          ) : (
            <>
              <AppText variant="label" muted>
                {t('feedback.topicTitle')}
              </AppText>
              <View style={styles.chips}>
                {INQUIRY_TOPICS.map(x => (
                  <Chip key={x} testID={`inquiry-topic-${x}`} label={t(`feedback.topic.${x}`)} selected={topic === x} onPress={() => setTopic(x)} />
                ))}
              </View>
            </>
          )}

          <AppText variant="label" muted>
            {t(kind === 'feedback' ? 'feedback.messageFeedback' : 'feedback.messageInquiry')}
          </AppText>
          <TextInput
            testID="feedback-message"
            value={message}
            onChangeText={setMessage}
            maxLength={MAX_MESSAGE}
            multiline
            accessibilityLabel={t(kind === 'feedback' ? 'feedback.messageFeedback' : 'feedback.messageInquiry')}
            style={[...input, styles.multiline]}
          />
          <AppText variant="label" muted>
            {t('feedback.noChildNames')}
          </AppText>

          <AppText variant="label" muted>
            {t('feedback.replyTo')}
          </AppText>
          <TextInput
            testID="feedback-reply"
            value={replyTo}
            onChangeText={setReplyTo}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel={t('feedback.replyTo')}
            style={input}
          />

          <Chip testID="feedback-include-info" label={t('feedback.includeInfo')} selected={includeInfo} onPress={() => setIncludeInfo(!includeInfo)} />
          {includeInfo ? (
            <AppText testID="feedback-info" variant="label" muted>
              {infoLines(info).join(' · ')}
            </AppText>
          ) : null}

          {problems.length > 0 ? (
            <View testID="feedback-problems" accessibilityLiveRegion="polite" style={styles.problems}>
              {problems.map(p => (
                <AppText key={p} variant="label">
                  {t(PROBLEM_KEYS[p])}
                </AppText>
              ))}
            </View>
          ) : null}
          {to === '' ? (
            <AppText testID="feedback-not-set-up" variant="label">
              {t('feedback.notSetUp')}
            </AppText>
          ) : null}

          <IconButton
            testID="feedback-send"
            icon="share"
            layout="row"
            variant="primary"
            disabled={to === ''}
            label={t('feedback.send')}
            accessibilityLabel={t('feedback.send')}
            onPress={send}
          />
          <AppText variant="label" muted>
            {t('feedback.howSent')}
          </AppText>
          {state === 'opened' ? (
            <AppText testID="feedback-opened" variant="label" accessibilityLiveRegion="polite">
              {t('feedback.opened')}
            </AppText>
          ) : null}
          {state === 'noEmailApp' ? (
            <View testID="feedback-no-email-app" style={styles.problems}>
              <AppText variant="label" accessibilityLiveRegion="polite">
                {t('feedback.noEmailApp')}
              </AppText>
              <AppText variant="body" selectable>
                {to}
              </AppText>
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
      <LeaveDialog {...leave} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: space(1.5), paddingBottom: space(3) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  input: { minHeight: 56, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(1.5), fontSize: 18 },
  multiline: { minHeight: 120, paddingTop: space(1), textAlignVertical: 'top' },
  problems: { gap: space(0.5) },
});

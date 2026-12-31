/** One teacher's profile for a parent: what they teach, fee, when they teach, and a request to get in touch. */
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Linking, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { InvalidInputError } from '@/data/repositories/tutorsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { AvailabilityGrid } from '@/features/tutors/AvailabilityGrid';
import { Chip } from '@/features/tutors/Chip';
import { useFeeLabel } from '@/features/tutors/TutorCard';
import { MAX_MESSAGE } from '@/features/tutors/tutorRules';
import { useActor } from '@/features/tutors/useActor';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const ERROR_KEYS = {
  duplicate: 'tutors.error.duplicate',
  tooMany: 'tutors.error.tooMany',
  notAccepting: 'tutors.error.notAccepting',
  notFound: 'tutors.error.notFound',
  messageContact: 'tutors.error.messageContact',
  class: 'tutors.error.class',
  message: 'tutors.error.message',
} as const;
type ErrorKey = (typeof ERROR_KEYS)[keyof typeof ERROR_KEYS];

export function TutorDetailScreen({ route }: ScreenProps<'TutorDetail'>) {
  const { tutorId } = route.params;
  const { t } = useTranslation();
  const { colors } = useTheme();
  const actor = useActor('parent');
  const showToast = useToast(s => s.show);
  const feeLabel = useFeeLabel();
  const [childClass, setChildClass] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [problem, setProblem] = useState<ErrorKey | null>(null);

  const { data, reload } = useLocalQuery(async () => {
    const tutor = await repos().tutors.getPublic(actor, tutorId);
    const mine = (await repos().tutors.listMyRequests(actor)).find(r => r.tutorId === tutorId && (r.status === 'pending' || r.status === 'accepted'));
    const contact = mine?.status === 'accepted' ? await repos().tutors.contactFor(actor, mine.id) : null;
    return { tutor, mine, contact };
  }, [actor, tutorId]);

  useEffect(() => {
    const classes = data?.tutor?.classes;
    if (!classes) {
      return;
    }
    const preferred = settings.getStudyClass();
    setChildClass(prev => (prev !== null && classes.includes(prev) ? prev : preferred !== null && classes.includes(preferred) ? preferred : null));
  }, [data?.tutor]);

  if (!data?.tutor) {
    return (
      <Screen title={t('tutors.title')} back>
        <AppText muted center>
          {data ? t('tutors.unavailable') : ''}
        </AppText>
      </Screen>
    );
  }
  const { tutor, mine, contact } = data;

  const send = async () => {
    if (childClass === null) {
      return;
    }
    setProblem(null);
    try {
      await repos().tutors.createRequest(actor, { tutorId, childClass, message });
      showToast('check', t('tutors.sent'));
      setMessage('');
      reload();
    } catch (error) {
      if (error instanceof InvalidInputError) {
        const first = error.problems[0];
        setProblem(first && first in ERROR_KEYS ? ERROR_KEYS[first as keyof typeof ERROR_KEYS] : 'tutors.error.notFound');
      } else {
        log.error('tutors.request_failed', { error: errorField(error) });
        showToast('close', t('boot.fatal'), 'tryAgain');
      }
    }
  };

  const open = () => {
    if (contact) {
      Linking.openURL(contact.method === 'whatsapp' ? `https://wa.me/91${contact.value}` : `tel:+91${contact.value}`).catch(error =>
        log.warn('tutors.contact_open_failed', { error: errorField(error) }),
      );
    }
  };

  return (
    <Screen title={tutor.displayName} back>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {tutor.isDemo ? (
            <AppText variant="label" muted>
              {t('tutors.demoBanner')}
            </AppText>
          ) : null}
          <AppText variant="title">
            {feeLabel(tutor.monthlyFeeInr)} · {t(`tutors.mode.${tutor.mode}`)}
          </AppText>
          <AppText variant="label">{tutor.accepting ? t('tutors.takingStudents') : t('tutors.full')}</AppText>
          {tutor.bio ? <AppText>{tutor.bio}</AppText> : null}
          <AppText variant="label" muted>
            {t('tutors.subjects')}: {tutor.subjects.join(', ')}
          </AppText>
          <AppText variant="label" muted>
            {t('tutors.classes')}: {tutor.classes.join(', ')}
          </AppText>
          {tutor.city ? (
            <AppText variant="label" muted>
              {t('tutors.city')}: {tutor.city}
            </AppText>
          ) : null}
          <AppText variant="label" muted>
            {t('tutors.years', { count: tutor.experienceYears })}
          </AppText>

          <AppText variant="title" accessibilityRole="header">
            {t('tutors.availability')}
          </AppText>
          <AvailabilityGrid value={tutor.availability} />

          <AppText variant="title" accessibilityRole="header">
            {t('tutors.requestTitle')}
          </AppText>
          {mine ? (
            <View testID="tutor-request-state" style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <AppText variant="body">{t(`tutors.status.${mine.status}`)}</AppText>
              {contact ? (
                <>
                  <AppText testID="tutor-contact" variant="body">
                    {t('tutors.contactIs', { how: contact.method === 'whatsapp' ? t('tutors.whatsapp') : t('tutors.call'), value: contact.value })}
                  </AppText>
                  <IconButton
                    testID="tutor-contact-open"
                    icon="phone"
                    layout="row"
                    variant="primary"
                    label={contact.method === 'whatsapp' ? t('tutors.whatsapp') : t('tutors.call')}
                    accessibilityLabel={contact.method === 'whatsapp' ? t('tutors.whatsapp') : t('tutors.call')}
                    onPress={open}
                  />
                </>
              ) : (
                <AppText variant="label" muted>
                  {t('tutors.contactHidden')}
                </AppText>
              )}
            </View>
          ) : tutor.accepting ? (
            <>
              <AppText variant="label" muted>
                {t('tutors.yourClass')}
              </AppText>
              <View style={styles.chips}>
                {tutor.classes.map(c => (
                  <Chip
                    key={c}
                    testID={`request-class-${c}`}
                    label={String(c)}
                    accessibilityLabel={t('onboarding.classN', { n: c })}
                    selected={childClass === c}
                    onPress={() => setChildClass(c)}
                  />
                ))}
              </View>
              <TextInput
                testID="request-message"
                value={message}
                onChangeText={setMessage}
                maxLength={MAX_MESSAGE}
                multiline
                placeholder={t('tutors.messagePlaceholder')}
                placeholderTextColor={colors.textMuted}
                accessibilityLabel={t('tutors.messagePlaceholder')}
                style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
              />
              <AppText variant="label" muted>
                {t('tutors.messageNote')}
              </AppText>
              {problem ? (
                <AppText testID="request-problem" variant="label" accessibilityLiveRegion="polite">
                  {t(problem)}
                </AppText>
              ) : null}
              <IconButton testID="request-send" icon="check" layout="row" variant="primary" disabled={childClass === null} label={t('tutors.send')} accessibilityLabel={t('tutors.send')} onPress={send} />
            </>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: space(1.5), paddingBottom: space(3) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  box: { gap: space(1), padding: space(1.5), borderWidth: 1, borderRadius: radius.md },
  input: { minHeight: 96, borderWidth: 2, borderRadius: radius.md, padding: space(1.5), fontSize: 18, textAlignVertical: 'top' },
});

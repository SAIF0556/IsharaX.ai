/**
 * Tutor mode, part 2: requests from parents. A teacher sees the learner's class and a short message,
 * never a name or a profile, and answers yes or no. Saying yes shares the contact details the teacher
 * chose with that parent only.
 */
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { InvalidInputError } from '@/data/repositories/tutorsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { can } from '@/features/tutors/rbac';
import { useActor } from '@/features/tutors/useActor';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function TutorRequestsScreen(_props: ScreenProps<'TutorRequests'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const actor = useActor('teacher');
  const showToast = useToast(s => s.show);
  const allowed = can(actor, 'tutors.respondToRequests');
  const { data, reload } = useLocalQuery(() => (allowed ? repos().tutors.listRequestsForMe(actor) : Promise.resolve([])), [actor, allowed]);
  const requests = data ?? [];

  const answer = async (id: string, to: 'accepted' | 'declined') => {
    try {
      await repos().tutors.respond(actor, id, to);
    } catch (error) {
      if (!(error instanceof InvalidInputError)) {
        log.error('tutors.respond_failed', { error: errorField(error) });
        showToast('close', t('boot.fatal'), 'tryAgain');
      }
    } finally {
      reload();
    }
  };

  return (
    <Screen title={t('tutors.inbox')} back>
      <ScrollView contentContainerStyle={styles.content}>
        {!allowed ? (
          <AppText muted center>
            {t('tutors.adultOnly')}
          </AppText>
        ) : data === undefined ? null : requests.length === 0 ? (
          <AppText muted center>
            {t('tutors.inboxEmpty')}
          </AppText>
        ) : (
          requests.map(r => (
            <View key={r.id} testID={`request-${r.id}`} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <AppText variant="title">{t('tutors.classLearner', { n: r.childClass })}</AppText>
              {r.message ? <AppText>{r.message}</AppText> : null}
              {r.status === 'pending' ? (
                <View style={styles.buttons}>
                  <IconButton testID={`accept-${r.id}`} icon="check" layout="row" variant="primary" label={t('tutors.accept')} accessibilityLabel={t('tutors.accept')} onPress={() => answer(r.id, 'accepted')} />
                  <IconButton testID={`decline-${r.id}`} icon="close" layout="row" label={t('tutors.decline')} accessibilityLabel={t('tutors.decline')} onPress={() => answer(r.id, 'declined')} />
                </View>
              ) : (
                <AppText variant="label" muted>
                  {t(`tutors.status.${r.status}`)}
                </AppText>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  card: { gap: space(1), padding: space(1.5), borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});

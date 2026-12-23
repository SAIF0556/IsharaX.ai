/**
 * Parents: find a sign language teacher. Only reviewed teachers are listed. Filter by class, how they
 * teach and fee; open a teacher to see when they teach and to ask them to get in touch.
 */
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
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
import { Chip } from '@/features/tutors/Chip';
import { TutorCard } from '@/features/tutors/TutorCard';
import type { DirectoryFilter, TutorMode } from '@/features/tutors/tutorTypes';
import { useActor } from '@/features/tutors/useActor';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const FEES = [500, 1000, 2000];
const MODES: TutorMode[] = ['online', 'in_person'];

export function TutorDirectoryScreen({ navigation }: ScreenProps<'TutorDirectory'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const actor = useActor('parent');
  const showToast = useToast(s => s.show);
  const [classNumber, setClassNumber] = useState<number | undefined>(settings.getStudyClass() ?? undefined);
  const [mode, setMode] = useState<TutorMode | undefined>();
  const [maxFeeInr, setMaxFeeInr] = useState<number | undefined>();
  const [acceptingOnly, setAcceptingOnly] = useState(false);

  // The sample teachers are added the first time the directory opens.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    repos().tutors.seedDemo().finally(() => setReady(true));
  }, []);

  const filter: DirectoryFilter = { classNumber, mode, maxFeeInr, acceptingOnly };
  const { data: tutors = [] } = useLocalQuery(
    () => (ready ? repos().tutors.listDirectory(actor, filter) : Promise.resolve([])),
    [ready, actor, classNumber, mode, maxFeeInr, acceptingOnly],
  );
  const { data: requestData, reload } = useLocalQuery(async () => {
    const list = await repos().tutors.listMyRequests(actor);
    const publicTutors = await Promise.all(list.map(r => repos().tutors.getPublic(actor, r.tutorId)));
    return list.map((request, i) => ({ request, tutorName: publicTutors[i]?.displayName ?? null }));
  }, [actor]);
  const requestRows = requestData ?? [];
  const hasDemo = tutors.some(x => x.isDemo);

  const withdraw = async (id: string) => {
    try {
      await repos().tutors.withdrawRequest(actor, id);
    } catch (error) {
      if (!(error instanceof InvalidInputError)) {
        log.error('tutors.withdraw_failed', { error: errorField(error) });
        showToast('close', t('boot.fatal'), 'tryAgain');
      }
    } finally {
      reload();
    }
  };

  return (
    <Screen title={t('tutors.title')} back>
      <ScrollView contentContainerStyle={styles.content}>
        {hasDemo ? (
          <View testID="tutors-demo-banner" style={[styles.banner, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
            <AppText variant="label">{t('tutors.demoBanner')}</AppText>
          </View>
        ) : null}

        <AppText variant="label" muted accessibilityRole="header">
          {t('tutors.filterClass')}
        </AppText>
        <View style={styles.chips}>
          {CLASSES.map(c => (
            <Chip
              key={c}
              testID={`filter-class-${c}`}
              label={String(c)}
              accessibilityLabel={t('onboarding.classN', { n: c })}
              selected={classNumber === c}
              onPress={() => setClassNumber(classNumber === c ? undefined : c)}
            />
          ))}
        </View>
        <AppText variant="label" muted accessibilityRole="header">
          {t('tutors.filterMode')}
        </AppText>
        <View style={styles.chips}>
          {MODES.map(m => (
            <Chip key={m} testID={`filter-mode-${m}`} label={t(`tutors.mode.${m}`)} selected={mode === m} onPress={() => setMode(mode === m ? undefined : m)} />
          ))}
          <Chip testID="filter-taking" label={t('tutors.takingOnly')} selected={acceptingOnly} onPress={() => setAcceptingOnly(!acceptingOnly)} />
        </View>
        <AppText variant="label" muted accessibilityRole="header">
          {t('tutors.filterFee')}
        </AppText>
        <View style={styles.chips}>
          <Chip testID="filter-fee-any" label={t('tutors.feeAny')} selected={maxFeeInr === undefined} onPress={() => setMaxFeeInr(undefined)} />
          {FEES.map(f => (
            <Chip key={f} testID={`filter-fee-${f}`} label={t('tutors.feeUpTo', { n: f })} selected={maxFeeInr === f} onPress={() => setMaxFeeInr(maxFeeInr === f ? undefined : f)} />
          ))}
        </View>

        {tutors.length === 0 && ready ? (
          <AppText muted center>
            {t('tutors.noTutors')}
          </AppText>
        ) : (
          tutors.map(tutor => <TutorCard key={tutor.id} tutor={tutor} onPress={() => navigation.navigate('TutorDetail', { tutorId: tutor.id })} />)
        )}

        <AppText variant="title" accessibilityRole="header">
          {t('tutors.myRequests')}
        </AppText>
        {/* "No requests" only once the list has loaded, so it never flashes up before the requests. */}
        {requestData === undefined ? null : requestRows.length === 0 ? (
          <AppText muted>{t('tutors.noRequests')}</AppText>
        ) : (
          requestRows.map(({ request: r, tutorName }) => (
            <View key={r.id} testID={`my-request-${r.id}`} style={[styles.request, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.requestText}>
                <AppText variant="body">{tutorName ?? t('tutors.unavailable')}</AppText>
                <AppText variant="label" muted>
                  {t(`tutors.status.${r.status}`)}
                </AppText>
              </View>
              {r.status === 'pending' || r.status === 'accepted' ? (
                <IconButton
                  testID={`withdraw-${r.id}`}
                  icon="close"
                  variant="ghost"
                  label={t('tutors.withdraw')}
                  accessibilityLabel={t('tutors.withdraw')}
                  onPress={() => withdraw(r.id)}
                />
              ) : null}
            </View>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  banner: { padding: space(1.5), borderRadius: radius.md, borderWidth: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  request: { flexDirection: 'row', alignItems: 'center', gap: space(1), padding: space(1.5), borderWidth: 1, borderRadius: radius.md },
  requestText: { flex: 1 },
});

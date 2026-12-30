/**
 * Parent area (no PIN gate; see docs/onboarding.md section 5): this week's practice plan for the current learner
 * (AGENT-03 Part B), language, high contrast, default sign speed, video mode (device-tier override, FE-1.11), and
 * one-tap "delete this learner" (FE-1.5 step 5).
 */
import { CommonActions } from '@react-navigation/native';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { settings, type VideoSpeed } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { AccountRow } from '@/features/auth/AccountRow';
import { GOOGLE_SIGN_IN_CONFIGURED } from '@/features/auth';
import { booksNative } from '@/features/books/booksNative';
import { CrashReportingSection } from '@/features/feedback/CrashReportingSection';
import { FamilySection } from '@/features/family/FamilySection';
import { openPrivacyPolicy } from '@/features/legal/privacy';
import { makeStudySummary } from '@/features/parent/makeStudySummary';
import { ReminderSection } from '@/features/parent/ReminderSection';
import { StudySummaryCard } from '@/features/parent/StudySummaryCard';
import { StudyTimeSection } from '@/features/parent/StudyTimeSection';
import { useTranslation } from '@/i18n';
import type { DeviceTier } from '@/lib/deviceTier';
import { errorField, log } from '@/lib/logger';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="label" accessibilityRole="header">
        {title}
      </AppText>
      <View style={styles.options}>{children}</View>
    </View>
  );
}

export function ParentAreaScreen({ navigation }: ScreenProps<'ParentArea'>) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const showToast = useToast(s => s.show);
  const { language, setLanguage, highContrast, setHighContrast, reducedMotion, setReducedMotion, videoSpeed, setVideoSpeed, tierOverride, setTierOverride, setProfile } =
    useSession();

  const [shareEnabled, setShareEnabled] = useState(settings.getShareEnabled());

  const confirmDelete = () => {
    Alert.alert(t('parent.deleteConfirmTitle'), t('parent.deleteConfirmBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: async () => {
          try {
            const { orphanedFiles, scanImages } = await repos().profiles.deleteProfileData(profile.id);
            settings.clearProfileData(profile.id);
            for (const path of orphanedFiles) {
              try {
                await booksNative.deleteBook(path);
              } catch (error) {
                log.warn('profile.orphan_file_delete_failed', { error: errorField(error) });
              }
            }
            // The private copies of photos this learner saved as scans.
            for (const path of scanImages) {
              try {
                await booksNative.deleteScanImage(path);
              } catch (error) {
                log.warn('profile.scan_image_delete_failed', { error: errorField(error) });
              }
            }
            log.info('profile.deleted');
            setProfile(null);
            showToast('trash', t('parent.deleted'));
            navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'ProfilePicker' }] }));
            // Reclaim pages in the background so deleted rows cannot be recovered from the file.
            repos()
              .profiles.compact()
              .catch(error => log.warn('db.vacuum_failed', { error: errorField(error) }));
          } catch (error) {
            log.error('profile.delete_failed', { error: errorField(error) });
            // Never fail silently: the parent asked for the data to go and must learn that it did not.
            showToast('close', t('boot.fatal'), 'tryAgain');
          }
        },
      },
    ]);
  };

  const speeds: readonly VideoSpeed[] = [0.5, 0.75, 1];
  const tiers: ReadonlyArray<{ value: DeviceTier | undefined; label: string }> = [
    { value: undefined, label: t('parent.tierAuto') },
    { value: 'B', label: t('parent.tierVideo') },
    { value: 'C', label: t('parent.tierLight') },
  ];

  return (
    <Screen title={t('parent.title')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <StudySummaryCard profileId={profile.id} lang={language} make={makeStudySummary} />
        <Section title={t('study.title')}>
          <StudyTimeSection />
        </Section>

        <Section title={t('parent.language')}>
          <IconButton
            icon="language"
            layout="row"
            label="हिन्दी"
            accessibilityLabel="हिन्दी"
            selected={language === 'hi'}
            onPress={() => setLanguage('hi')}
          />
          <IconButton
            icon="language"
            layout="row"
            label="English"
            accessibilityLabel="English"
            selected={language === 'en'}
            onPress={() => setLanguage('en')}
          />
        </Section>

        <Section title={t('parent.highContrast')}>
          <IconButton
            testID="parent-contrast"
            icon="contrast"
            layout="row"
            label={highContrast ? t('common.yes') : t('common.no')}
            accessibilityLabel={t('parent.highContrast')}
            selected={highContrast}
            onPress={() => setHighContrast(!highContrast)}
          />
        </Section>

        <Section title={t('parent.calmMotion')}>
          <IconButton
            testID="parent-calm-motion"
            icon="pause"
            layout="row"
            label={reducedMotion ? t('common.yes') : t('common.no')}
            accessibilityLabel={t('parent.calmMotion')}
            selected={reducedMotion}
            onPress={() => setReducedMotion(!reducedMotion)}
          />
        </Section>

        <Section title={t('parent.defaultSpeed')}>
          {speeds.map(speed => (
            <IconButton
              key={speed}
              icon="speed"
              layout="row"
              label={`${speed}×`}
              accessibilityLabel={t('chain.speed', { rate: `${speed}×` })}
              selected={videoSpeed === speed}
              onPress={() => setVideoSpeed(speed)}
            />
          ))}
        </Section>

        <Section title={t('parent.videoMode')}>
          {tiers.map(tier => (
            <IconButton
              key={tier.label}
              icon={tier.value === 'C' ? 'picture' : 'hand'}
              layout="row"
              label={tier.label}
              accessibilityLabel={tier.label}
              selected={tierOverride === tier.value}
              onPress={() => setTierOverride(tier.value)}
            />
          ))}
        </Section>

        <Section title={t('parent.sharing')}>
          <AppText variant="label" muted>
            {t('parent.sharingHint')}
          </AppText>
          <IconButton
            testID="parent-share"
            icon="share"
            layout="row"
            label={shareEnabled ? t('common.yes') : t('common.no')}
            accessibilityLabel={t('parent.sharing')}
            selected={shareEnabled}
            onPress={() => {
              settings.setShareEnabled(!shareEnabled);
              setShareEnabled(settings.getShareEnabled());
            }}
          />
        </Section>

        <Section title={t('family.title')}>
          <FamilySection />
        </Section>

        <Section title={t('parent.packs')}>
          <IconButton
            testID="parent-packs"
            icon="books"
            accessibilityLabel={t('parent.packs')}
            onPress={() => navigation.navigate('Packs')}
          />
        </Section>

        {__DEV__ ? (
          <Section title="Developer">
            <IconButton
              testID="parent-picture-meaning-demo"
              icon="search"
              layout="row"
              label="Picture meaning (prototype)"
              accessibilityLabel="Picture meaning prototype"
              onPress={() => navigation.navigate('PictureMeaningDemo')}
            />
          </Section>
        ) : null}

        {GOOGLE_SIGN_IN_CONFIGURED ? (
          <Section title={t('auth.account')}>
            <AccountRow />
          </Section>
        ) : null}

        <Section title={t('tutors.myTeachers')}>
          <IconButton
            testID="parent-find-teacher"
            icon="search"
            accessibilityLabel={t('tutors.find')}
            onPress={() => navigation.navigate('TutorDirectory')}
          />
          {profile.ageBand === '18plus' ? (
            <>
              <IconButton
                testID="parent-tutor-profile"
                icon="adult"
                accessibilityLabel={t('tutors.myProfile')}
                onPress={() => navigation.navigate('TutorProfile')}
              />
              <IconButton
                testID="parent-tutor-requests"
                icon="inbox"
                accessibilityLabel={t('tutors.inbox')}
                onPress={() => navigation.navigate('TutorRequests')}
              />
            </>
          ) : null}
        </Section>

        {profile.ageBand === '18plus' ? (
          <Section title={t('parent.teacherMode')}>
            <IconButton
              testID="parent-teacher"
              icon="askTeacher"
              accessibilityLabel={t('parent.teacherMode')}
              onPress={() => navigation.navigate('Teacher')}
            />
          </Section>
        ) : null}

        <Section title={t('parent.help')}>
          <IconButton
            testID="parent-feedback"
            icon="message"
            accessibilityLabel={t('parent.sendFeedback')}
            onPress={() => navigation.navigate('Feedback', { kind: 'feedback' })}
          />
          <IconButton
            testID="parent-inquiry"
            icon="question"
            accessibilityLabel={t('parent.askQuestion')}
            onPress={() => navigation.navigate('Feedback', { kind: 'inquiry' })}
          />
          <IconButton
            testID="parent-log-export"
            icon="share"
            accessibilityLabel={t('parent.exportLog')}
            onPress={() => navigation.navigate('LogExport')}
          />
          <IconButton
            testID="parent-privacy-policy"
            icon="lock"
            accessibilityLabel={t('parent.privacyPolicy')}
            onPress={openPrivacyPolicy}
          />
          <CrashReportingSection />
        </Section>

        <Section title={t('reminder.title')}>
          <ReminderSection />
        </Section>

        <IconButton
          testID="parent-delete-profile"
          icon="trash"
          layout="row"
          label={t('parent.deleteProfile')}
          accessibilityLabel={t('parent.deleteProfile')}
          onPress={confirmDelete}
          style={styles.delete}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2), paddingBottom: space(4) },
  section: { gap: space(1.5), padding: space(2), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  delete: { marginTop: space(2) },
});

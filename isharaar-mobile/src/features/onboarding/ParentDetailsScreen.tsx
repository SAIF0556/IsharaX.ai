import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { account, ACCOUNT_API_CONFIGURED, AccountError } from '@/features/online/account';
import { useTranslation } from '@/i18n';

type Relationship = 'mother' | 'father' | 'guardian';
const RELATIONS: readonly Relationship[] = ['mother', 'father', 'guardian'];

const SOURCES = ['friend', 'school', 'social_media', 'search', 'ngo', 'event', 'other'] as const;
type Source = (typeof SOURCES)[number];

/** Bump when the wording of the "you may contact me" choice changes; stored with the consent. */
export const CONTACT_NOTICE_VERSION = 'contact-v1';

const PHONE = /^\+?\d{10,13}$/;
const cleanPhone = (raw: string) => raw.replace(/[\s-]/g, '');

/**
 * What a parent tells us about themselves. With the account server off, only how they are related to the learner
 * and optionally a name, kept on this phone. With it on, the name is needed, more is welcome (all optional) and
 * it is saved to their account; if that cannot be reached they may carry on without saving online.
 */
export function ParentDetailsScreen({ navigation, route }: ScreenProps<'ParentDetails'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const saved = settings.getGuardian();
  const online = ACCOUNT_API_CONFIGURED && account().isConnected();
  const [relationship, setRelationship] = useState<Relationship | null>(saved?.relationship ?? null);
  const [name, setName] = useState(saved?.name ?? '');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [source, setSource] = useState<Source | null>(null);
  const [contactOk, setContactOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const phoneInvalid = online && phone.trim() !== '' && !PHONE.test(cleanPhone(phone));
  const ready = relationship !== null && (!online || (name.trim() !== '' && !phoneInvalid));
  const input = [styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }];

  const goOn = () => navigation.navigate(route.params.next);

  const next = async () => {
    if (!relationship) {
      return;
    }
    settings.setGuardian({ relationship, name });
    if (!online) {
      goOn();
      return;
    }
    setBusy(true);
    setProblem(null);
    try {
      await account().saveParentDetails({
        fullName: name.trim(),
        relationship,
        language: settings.getLanguage(),
        phone: phone.trim() ? cleanPhone(phone) : null,
        city: city.trim() || null,
        state: state.trim() || null,
        acquisitionSource: source,
      });
      if (contactOk) {
        await account().recordConsent('parent', { type: 'marketing_contact', version: CONTACT_NOTICE_VERSION, accepted: true });
      }
      goOn();
    } catch (error) {
      setBusy(false);
      setProblem(error instanceof AccountError && error.reason === 'offline' ? t('onboarding.accountOffline') : t('onboarding.accountFailed'));
    }
  };

  return (
    <Screen title={t('onboarding.detailsTitle')} back>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <AppText variant="title">{t('onboarding.relationQuestion')}</AppText>
        <View style={styles.row}>
          {RELATIONS.map(r => (
            <IconButton
              key={r}
              testID={`relation-${r}`}
              icon="parent"
              label={t(`onboarding.${r}`)}
              accessibilityLabel={t(`onboarding.${r}`)}
              selected={relationship === r}
              onPress={() => setRelationship(r)}
              style={styles.flex}
            />
          ))}
        </View>
        <AppText variant="label" muted style={styles.label}>
          {online ? t('onboarding.nameRequiredLabel') : t('onboarding.nameLabel')}
        </AppText>
        <TextInput
          testID="parent-name"
          value={name}
          onChangeText={setName}
          maxLength={online ? 100 : 60}
          placeholder={t('onboarding.namePlaceholder')}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={online ? t('onboarding.nameRequiredLabel') : t('onboarding.nameLabel')}
          style={input}
        />

        {online ? (
          <>
            <AppText variant="label" muted style={styles.label}>
              {t('onboarding.phoneLabel')}
            </AppText>
            <TextInput
              testID="parent-phone"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={20}
              placeholderTextColor={colors.textMuted}
              accessibilityLabel={t('onboarding.phoneLabel')}
              style={input}
            />
            {phoneInvalid ? <AppText testID="parent-phone-invalid">{t('onboarding.phoneInvalid')}</AppText> : null}
            <AppText variant="label" muted style={styles.label}>
              {t('onboarding.cityLabel')}
            </AppText>
            <TextInput testID="parent-city" value={city} onChangeText={setCity} maxLength={80} placeholderTextColor={colors.textMuted} accessibilityLabel={t('onboarding.cityLabel')} style={input} />
            <AppText variant="label" muted style={styles.label}>
              {t('onboarding.stateLabel')}
            </AppText>
            <TextInput testID="parent-state" value={state} onChangeText={setState} maxLength={80} placeholderTextColor={colors.textMuted} accessibilityLabel={t('onboarding.stateLabel')} style={input} />

            <AppText variant="label" muted style={styles.label}>
              {t('onboarding.sourceTitle')}
            </AppText>
            <View style={styles.wrap}>
              {SOURCES.map(s => (
                <IconButton
                  key={s}
                  testID={`source-${s}`}
                  icon="question"
                  layout="row"
                  label={t(`onboarding.source.${s}`)}
                  accessibilityLabel={t(`onboarding.source.${s}`)}
                  selected={source === s}
                  onPress={() => setSource(source === s ? null : s)}
                />
              ))}
            </View>
            <IconButton
              testID="parent-contact-ok"
              icon="check"
              layout="row"
              label={t('onboarding.contactOk')}
              accessibilityLabel={t('onboarding.contactOk')}
              selected={contactOk}
              onPress={() => setContactOk(v => !v)}
              style={styles.label}
            />
          </>
        ) : null}
        {problem ? (
          <AppText testID="parent-details-problem" accessibilityLiveRegion="polite" style={styles.label}>
            {problem}
          </AppText>
        ) : null}
      </ScrollView>
      <View style={styles.actions}>
        <IconButton
          testID="parent-details-next"
          icon="stepForward"
          variant="primary"
          size="lg"
          layout="row"
          label={t('onboarding.detailsNext')}
          accessibilityLabel={t('onboarding.detailsNext')}
          disabled={!ready || busy}
          onPress={next}
        />
        {problem ? (
          <IconButton
            testID="parent-details-offline-continue"
            icon="stepForward"
            variant="ghost"
            layout="row"
            label={t('onboarding.continueOffline')}
            accessibilityLabel={t('onboarding.continueOffline')}
            onPress={goOn}
          />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: space(2) },
  row: { flexDirection: 'row', gap: space(1), marginTop: space(1.5) },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1), marginTop: space(0.5) },
  flex: { flex: 1 },
  label: { marginTop: space(3) },
  input: { minHeight: 56, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(2), fontSize: 18, marginTop: space(0.5) },
  actions: { gap: space(1), paddingBottom: space(2) },
});

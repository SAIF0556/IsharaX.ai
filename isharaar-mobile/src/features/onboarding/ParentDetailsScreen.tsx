import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { useTranslation } from '@/i18n';

type Relationship = 'mother' | 'father' | 'guardian';
const RELATIONS: readonly Relationship[] = ['mother', 'father', 'guardian'];

/** What a parent tells us about themselves: how they are related to the learner, and optionally a name. Kept on this phone only. */
export function ParentDetailsScreen({ navigation, route }: ScreenProps<'ParentDetails'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const saved = settings.getGuardian();
  const [relationship, setRelationship] = useState<Relationship | null>(saved?.relationship ?? null);
  const [name, setName] = useState(saved?.name ?? '');

  return (
    <Screen title={t('onboarding.detailsTitle')} back>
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
        {t('onboarding.nameLabel')}
      </AppText>
      <TextInput
        testID="parent-name"
        value={name}
        onChangeText={setName}
        maxLength={60}
        placeholder={t('onboarding.namePlaceholder')}
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={t('onboarding.nameLabel')}
        style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
      />
      <View style={styles.spacer} />
      <IconButton
        testID="parent-details-next"
        icon="stepForward"
        variant="primary"
        size="lg"
        layout="row"
        label={t('onboarding.detailsNext')}
        accessibilityLabel={t('onboarding.detailsNext')}
        disabled={relationship === null}
        onPress={() => {
          if (relationship) {
            settings.setGuardian({ relationship, name });
            navigation.navigate(route.params.next);
          }
        }}
        style={styles.next}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space(1), marginTop: space(1.5) },
  flex: { flex: 1 },
  label: { marginTop: space(3) },
  input: { minHeight: 56, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(2), fontSize: 18, marginTop: space(0.5) },
  spacer: { flex: 1 },
  next: { marginBottom: space(2) },
});

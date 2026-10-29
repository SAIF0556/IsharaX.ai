/**
 * Shared-phone entry point (PRD principle 6). Learners choose by avatar; there are no names.
 * The app never auto-opens the last profile, so a sibling never lands in someone else's words.
 * The last-used profile is listed first: one tap opens the scanner (FE-1.2 tap budget).
 */
import { CommonActions } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { MAX_PROFILES, type Profile } from '@/data/repositories/profilesRepo';
import { AppText } from '@/design/components/AppText';
import { Screen } from '@/design/components/Screen';
import { IconButton } from '@/design/components/IconButton';
import { Logo } from '@/design/components/Logo';
import { Tile } from '@/design/components/Tile';
import { Avatar } from '@/design/icons/avatars';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

type Item = { kind: 'profile'; profile: Profile; index: number } | { kind: 'add' };

export function ProfilePickerScreen({ navigation }: ScreenProps<'ProfilePicker'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const setProfile = useSession(s => s.setProfile);
  const language = useSession(s => s.language);
  const setLanguage = useSession(s => s.setLanguage);
  const resetDraft = useProfileDraft(s => s.reset);
  const { data: profiles = [] } = useLocalQuery(() => repos().profiles.list(), []);

  const open = async (profile: Profile) => {
    if (profile.ageBand === '18plus' && profile.hasPin) {
      navigation.navigate('PinGate', { profileId: profile.id, next: 'Home' });
      return;
    }
    await repos().profiles.touch(profile.id, Date.now());
    setProfile(profile);
    navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }));
  };

  const items: Item[] = profiles.map((profile, index) => ({ kind: 'profile', profile, index }));
  if (profiles.length < MAX_PROFILES) {
    items.push({ kind: 'add' });
  }

  return (
    <Screen
      title={t('profiles.pickTitle')}
      headerRight={
        <IconButton
          testID="language-toggle"
          icon="language"
          layout="row"
          variant="ghost"
          label={language === 'hi' ? 'English' : 'हिन्दी'}
          accessibilityLabel={language === 'hi' ? 'English' : 'हिन्दी'}
          onPress={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
        />
      }>
      <FlatList
        data={items}
        numColumns={2}
        keyExtractor={item => (item.kind === 'add' ? 'add' : item.profile.id)}
        contentContainerStyle={styles.grid}
        ListHeaderComponent={
          <View style={styles.logo}>
            <Logo size={112} />
          </View>
        }
        renderItem={({ item }) =>
          item.kind === 'add' ? (
            <Tile
              columns={2}
              testID="profile-add"
              label={t('profiles.add')}
              accessibilityLabel={t('profiles.add')}
              art={<Icon name="plus" color={colors.primary} size={56} />}
              onPress={() => {
                resetDraft();
                navigation.navigate('CreateAvatar');
              }}
            />
          ) : (
            <Tile
              columns={2}
              testID={`profile-${item.index}`}
              accessibilityLabel={t('profiles.openProfile', { number: item.index + 1 })}
              art={
                <View>
                  <Avatar id={item.profile.avatar} size={112} />
                  {item.profile.ageBand === '18plus' && item.profile.hasPin ? (
                    <View style={[styles.lock, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                      <Icon name="lock" color={colors.text} size={20} />
                    </View>
                  ) : null}
                </View>
              }
              onPress={() => open(item.profile)}
            />
          )
        }
        ListFooterComponent={
          profiles.length >= MAX_PROFILES ? (
            <AppText muted center style={styles.footer}>
              {t('profiles.limitReached')}
            </AppText>
          ) : null
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  logo: { alignItems: 'center', paddingBottom: space(1.5) },
  grid: { paddingBottom: space(4) },
  footer: { marginTop: space(2) },
  lock: { position: 'absolute', right: 0, bottom: 0, borderRadius: 16, borderWidth: 1.5, padding: 4 },
});

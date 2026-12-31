import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { Screen } from '@/design/components/Screen';
import { Tile } from '@/design/components/Tile';
import { AVATAR_IDS, Avatar } from '@/design/icons/avatars';
import { space } from '@/design/tokens';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

/** Step 1 of 4: choose one of 4 avatars (2 boys, 2 girls). Avatars already used on this phone are disabled. */
export function CreateAvatarScreen({ navigation }: ScreenProps<'CreateAvatar'>) {
  const { t } = useTranslation();
  const update = useProfileDraft(s => s.update);
  const role = useProfileDraft(s => s.draft.role);
  const { data: profiles = [] } = useLocalQuery(() => repos().profiles.list(), []);
  const taken = new Set(profiles.map(p => p.avatar));

  return (
    <Screen title={role === 'parent' ? t('onboarding.avatarTitleLearner') : t('create.avatarTitle')} back>
      <FlatList
        data={AVATAR_IDS}
        numColumns={2}
        keyExtractor={id => id}
        contentContainerStyle={styles.grid}
        renderItem={({ item: id, index }) => (
          <Tile
            columns={2}
            testID={`avatar-${id}`}
            accessibilityLabel={taken.has(id) ? t('create.avatarTaken') : t('create.avatarN', { number: index + 1 })}
            art={<Avatar id={id} size={72} />}
            disabled={taken.has(id)}
            onPress={() => {
              // A teacher is an adult: skip the age question and confirm 18+ on the next step.
              if (role === 'teacher') {
                update({ avatar: id, ageAnswer: '18plus' });
                navigation.navigate('CreateAdultConfirm');
              } else {
                update({ avatar: id });
                navigation.navigate('CreateAge');
              }
            }}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { paddingBottom: space(4) },
});

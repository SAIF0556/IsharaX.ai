/**
 * "Teach Mummy" (FE-2.5): the child picks a word, shows its sign to a parent, the parent signs
 * it back, and the child judges with a thumbs up or down. Self-judged and fully local: no
 * camera, no recording of the parent, and nothing shared.
 */
import { FlashList } from '@shopify/flash-list';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { Tile } from '@/design/components/Tile';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { ClipSequence } from '@/features/play/ClipSequence';
import { signClip, wordLabel } from '@/features/play/clips';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function TeachMummyScreen() {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const language = useSession(s => s.language);
  const tier = useSession(s => s.tier);
  const showToast = useToast(s => s.show);
  const [picked, setPicked] = useState<Word | null>(null);

  const { data } = useLocalQuery(async () => {
    const entries = await repos().journal.list(profile.id);
    return (await repos().words.getMany(entries.map(e => e.wordId))).filter(w => Boolean(w.signVideo ?? w.signWebp));
  }, [profile.id]);
  const words = data ?? [];

  const judge = async (kind: 'taught_up' | 'taught_down') => {
    if (!picked) {
      return;
    }
    try {
      await repos().family.addMark(profile.id, picked.id, kind, Date.now());
      showToast(kind === 'taught_up' ? 'thumbUp' : 'thumbDown', t('family.teachThanks'), kind === 'taught_up' ? 'correct' : 'tapConfirm');
      setPicked(null);
    } catch (error) {
      log.error('family.write_failed', { error: errorField(error) });
      showToast('close', t('boot.fatal'));
    }
  };

  return (
    <Screen title={t('family.teachTitle')} back>
      {picked ? (
        // Scrolls only when the sign, word and thumbs no longer fit (200% font): the thumbs must stay reachable.
        <ScrollView contentContainerStyle={styles.teach}>
          <SignVideoFrame playing accessibilityLabel={wordLabel(picked, language)}>
            <ClipSequence clips={[signClip(picked)]} tier={tier} loop />
          </SignVideoFrame>
          <AppText variant="title" center>
            {wordLabel(picked, language)}
          </AppText>
          <AppText center muted>
            {t('family.teachPrompt')}
          </AppText>
          <View style={styles.thumbs}>
            <IconButton
              testID="teach-down"
              icon="thumbDown"
              size="lg"
              label={t('family.thumbDown')}
              accessibilityLabel={t('family.thumbDown')}
              onPress={() => judge('taught_down')}
            />
            <IconButton
              testID="teach-up"
              icon="thumbUp"
              size="lg"
              variant="primary"
              label={t('family.thumbUp')}
              accessibilityLabel={t('family.thumbUp')}
              onPress={() => judge('taught_up')}
            />
          </View>
        </ScrollView>
      ) : data === undefined ? null : words.length === 0 ? (
        <AppText muted center style={styles.empty}>
          {t('play.needWords')}
        </AppText>
      ) : (
        <>
          <AppText variant="title" center style={styles.pick}>
            {t('family.teachPick')}
          </AppText>
          <FlashList
            data={words}
            numColumns={3}
            keyExtractor={word => word.id}
            renderItem={({ item }) => (
              <Tile
                label={wordLabel(item, language)}
                accessibilityLabel={wordLabel(item, language)}
                pictureUri={mediaUri(item.picture)}
                onPress={() => setPicked(item)}
              />
            )}
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  teach: { flexGrow: 1, gap: space(1.5) },
  thumbs: { flexDirection: 'row', gap: space(3), justifyContent: 'center', marginTop: 'auto', paddingBottom: space(2) },
  empty: { marginTop: space(6) },
  pick: { marginBottom: space(1) },
});

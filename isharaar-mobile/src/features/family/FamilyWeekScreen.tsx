/**
 * "Meera's words this week" (FE-2.5): the linked child's journal from the last 7 days, and a
 * practice view where the parent watches each sign and taps "I learned it". Nothing here is
 * written to the parent's own journal, and no video of the parent is ever recorded.
 */
import { FlashList } from '@shopify/flash-list';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { Tile } from '@/design/components/Tile';
import { WordImage } from '@/design/components/WordImage';
import { Avatar } from '@/design/icons/avatars';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { familyAccess, thisWeek, type FamilyAccess } from '@/features/family/familyAccess';
import { ClipSequence } from '@/features/play/ClipSequence';
import { signClip, wordLabel } from '@/features/play/clips';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

interface WeekData {
  access: FamilyAccess;
  childAvatar: string | null;
  words: Word[];
  learned: ReadonlySet<string>;
}

export function FamilyWeekScreen({ route }: ScreenProps<'FamilyWeek'>) {
  const { childId } = route.params;
  const { t } = useTranslation();
  const viewer = useCurrentProfile();
  const language = useSession(s => s.language);
  const tier = useSession(s => s.tier);
  const showToast = useToast(s => s.show);
  const [practising, setPractising] = useState<number | null>(null);

  const { data, reload } = useLocalQuery<WeekData>(async () => {
    const r = repos();
    const child = await r.profiles.get(childId);
    if (!child) {
      return { access: { allowed: false, reason: 'not-linked' }, childAvatar: null, words: [], learned: new Set() };
    }
    const links = await r.family.linksForParent(viewer.id);
    const access = familyAccess({ viewerId: viewer.id, childId, childAgeBand: child.ageBand, links });
    if (!access.allowed) {
      return { access, childAvatar: child.avatar, words: [], learned: new Set() };
    }
    const entries = thisWeek(await r.journal.list(childId), Date.now());
    const words = await r.words.getMany(entries.map(e => e.wordId));
    return { access, childAvatar: child.avatar, words, learned: await r.family.learnedByParent(childId) };
  }, [childId, viewer.id]);

  if (!data) {
    return <Screen title={t('family.weekTitle')} back>{null}</Screen>;
  }
  if (!data.access.allowed) {
    return (
      <Screen title={t('family.weekTitle')} back>
        <AppText muted center style={styles.message}>
          {t('family.hiddenByLearner')}
        </AppText>
      </Screen>
    );
  }

  const current = practising !== null ? data.words[practising] : undefined;
  if (current) {
    const isLast = practising === data.words.length - 1;
    return (
      <Screen title={t('family.practiceWeek')} back>
        {/* Scrolls only when the sign, words and picture no longer fit (200% font): the buttons must stay reachable. */}
        <ScrollView contentContainerStyle={styles.practice}>
          <SignVideoFrame playing accessibilityLabel={wordLabel(current, language)}>
            <ClipSequence clips={[signClip(current)]} tier={tier} loop />
          </SignVideoFrame>
          <AppText variant="word" center adjustsFontSizeToFit numberOfLines={1}>
            {current.lemmaEn}
          </AppText>
          {current.lemmaHi ? (
            <AppText variant="display" center>
              {current.lemmaHi}
            </AppText>
          ) : null}
          <View style={styles.picture}>
            <WordImage uri={mediaUri(current.picture)} />
          </View>
          <View style={styles.actions}>
            <IconButton
              testID="family-learned"
              icon="check"
              variant="primary"
              size="lg"
              layout="row"
              label={t('family.learned')}
              accessibilityLabel={t('family.learned')}
              onPress={async () => {
                try {
                  await repos().family.addMark(childId, current.id, 'parent_learned', Date.now());
                  showToast('check', t('family.learnedDone'));
                  setPractising(isLast ? null : (practising ?? 0) + 1);
                } catch (error) {
                  log.error('family.write_failed', { error: errorField(error) });
                  showToast('close', t('boot.fatal'));
                } finally {
                  reload();
                }
              }}
            />
            <IconButton
              icon="stepForward"
              accessibilityLabel={t('common.next')}
              onPress={() => setPractising(isLast ? null : (practising ?? 0) + 1)}
            />
          </View>
        </ScrollView>
      </Screen>
    );
  }

  return (
    <Screen
      title={t('family.weekTitle')}
      back
      headerRight={data.childAvatar ? <Avatar id={data.childAvatar} size={44} /> : undefined}>
      {data.words.length === 0 ? (
        <AppText muted center style={styles.message}>
          {t('family.weekEmpty')}
        </AppText>
      ) : (
        <>
          <FlashList
            data={data.words}
            numColumns={3}
            keyExtractor={word => word.id}
            renderItem={({ item, index }) => (
              <Tile
                label={wordLabel(item, language)}
                // The star is drawn only; TalkBack hears "Learned" too.
                accessibilityLabel={
                  data.learned.has(item.id) ? `${wordLabel(item, language)}, ${t('family.learnedDone')}` : wordLabel(item, language)
                }
                pictureUri={mediaUri(item.picture)}
                starred={data.learned.has(item.id)}
                onPress={() => setPractising(index)}
              />
            )}
          />
          <IconButton
            testID="family-practise"
            icon="play"
            variant="primary"
            layout="row"
            label={t('family.practiceWeek')}
            accessibilityLabel={t('family.practiceWeek')}
            onPress={() => setPractising(0)}
            style={styles.start}
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  message: { marginTop: space(6) },
  practice: { flexGrow: 1, gap: space(1.5) },
  picture: { height: 120 },
  actions: { flexDirection: 'row', gap: space(2), justifyContent: 'center', marginTop: 'auto' },
  start: { marginVertical: space(1) },
});

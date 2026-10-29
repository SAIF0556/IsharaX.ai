/**
 * "Do you remember this sign?" for a Signs Library sign in the daily review. The sign loops, the
 * learner thinks, reveals the word, and says whether they knew it. Self-judged, no timer, no
 * red state: "Show me again" simply brings the sign back sooner.
 */
import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { space } from '@/design/tokens';
import { SignPlayer } from '@/features/library/SignPlayer';
import type { LibraryCard, Outcome } from '@/features/play/gameEngine';
import { useTranslation } from '@/i18n';

export function LibraryCardView({ card, onComplete }: { card: LibraryCard; onComplete: (outcome: Outcome) => void }) {
  const { t } = useTranslation();
  const rate = useSession(s => s.videoSpeed);
  const shownAt = useRef(Date.now());
  const [revealed, setRevealed] = useState(false);
  const [failed, setFailed] = useState(false);

  const answer = (correct: boolean) =>
    onComplete({ wordId: card.wordId, correct, hinted: false, responseMs: Date.now() - shownAt.current });

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <AppText variant="label" muted center>
        {t('library.rememberPrompt')}
      </AppText>
      <SignVideoFrame playing={!failed}>
        {failed ? (
          <View style={styles.failed}>
            <AppText color="#FFFFFF" center>
              {t('library.playFailed')}
            </AppText>
          </View>
        ) : (
          <SignPlayer driveId={card.driveId} rate={rate} onFail={() => setFailed(true)} />
        )}
      </SignVideoFrame>

      {revealed ? (
        <>
          <AppText variant="word" center>
            {card.title}
          </AppText>
          {card.gloss ? (
            <AppText variant="title" center muted>
              {card.gloss}
            </AppText>
          ) : null}
          <View style={styles.row}>
            <IconButton
              testID="library-card-again"
              icon="replay"
              layout="row"
              label={t('library.showAgain')}
              accessibilityLabel={t('library.showAgain')}
              onPress={() => answer(false)}
            />
            <IconButton
              testID="library-card-knew"
              icon="check"
              layout="row"
              variant="primary"
              label={t('library.knewIt')}
              accessibilityLabel={t('library.knewIt')}
              onPress={() => answer(true)}
            />
          </View>
        </>
      ) : (
        <View style={styles.row}>
          <IconButton
            testID="library-card-reveal"
            icon="words"
            layout="row"
            variant="primary"
            label={t('library.showWord')}
            accessibilityLabel={t('library.showWord')}
            onPress={() => setRevealed(true)}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  row: { flexDirection: 'row', justifyContent: 'center', gap: space(1.5) },
  failed: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', padding: space(2) },
});

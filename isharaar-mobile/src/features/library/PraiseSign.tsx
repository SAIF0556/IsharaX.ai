/**
 * A short praise sign (like "congratulations" or "good") from the Signs Library at the end of a
 * session, so the celebration is in ISL and not only confetti. It is a bonus: if the library is
 * missing, the phone is offline or the clip fails, nothing is shown and the session ends as usual.
 */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { repos } from '@/data/repositories';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { space } from '@/design/tokens';
import { SignPlayer } from '@/features/library/SignPlayer';
import { useLocalQuery } from '@/lib/useLocalQuery';

export const PRAISE_TITLES = ['Congratulations', 'Good', 'Best', 'Applause'] as const;

/** Picks one praise sign at random from those the library has. */
export function pickPraise<T>(found: readonly T[], rng: () => number = Math.random): T | null {
  return found.length === 0 ? null : (found[Math.floor(rng() * found.length)] as T);
}

export function PraiseSign() {
  const [failed, setFailed] = useState(false);
  const { data: sign } = useLocalQuery(async () => {
    const found = (await repos().library?.byTitles(PRAISE_TITLES)) ?? [];
    return pickPraise(found);
  }, []);

  if (!sign || failed) {
    return null;
  }
  return (
    <View style={styles.center}>
      <SignVideoFrame playing accessibilityLabel={sign.title}>
        <SignPlayer driveId={sign.driveId} onFail={() => setFailed(true)} />
      </SignVideoFrame>
    </View>
  );
}

const styles = StyleSheet.create({ center: { alignItems: 'center', marginBottom: space(1) } });

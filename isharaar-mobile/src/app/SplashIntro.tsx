/**
 * The opening animation: a short, silent clip with the IsharaX.ai title at the end. It plays while
 * the databases open. It is silent on purpose (the learners are Deaf, and a shared classroom
 * phone should not start with sound), it can always be skipped, and after the first launch it
 * is cut short so a returning learner is never kept waiting.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import Video, { ViewType } from 'react-native-video';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import { useTranslation } from '@/i18n';

const INTRO = require('../assets/brand/intro.mp4');

/** The clip's own sky blue, so the bars around it (portrait phone, landscape clip) blend in. */
export const SPLASH_BACKGROUND = '#A7CDE0';
const FADE_MS = 350;
const SKIP_APPEARS_MS = 800;

export function SplashIntro({ maxMs, onDone }: { /** Cut the clip short after this long; omit to play it all. */ maxMs?: number; onDone: () => void }) {
  const { t } = useTranslation();
  const opacity = useRef(new Animated.Value(1)).current;
  const finished = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const [canSkip, setCanSkip] = useState(false);

  const finish = useCallback(() => {
    if (finished.current) {
      return;
    }
    finished.current = true;
    Animated.timing(opacity, { toValue: 0, duration: FADE_MS, useNativeDriver: true }).start(() => onDoneRef.current());
  }, [opacity]);

  useEffect(() => {
    const skipTimer = setTimeout(() => setCanSkip(true), SKIP_APPEARS_MS);
    const cutTimer = maxMs === undefined ? undefined : setTimeout(finish, maxMs);
    return () => {
      clearTimeout(skipTimer);
      if (cutTimer) {
        clearTimeout(cutTimer);
      }
    };
  }, [maxMs, finish]);

  return (
    <Animated.View style={[styles.root, { opacity }]} testID="splash-intro">
      <Pressable style={StyleSheet.absoluteFill} onPress={canSkip ? finish : undefined} accessibilityRole="image" accessibilityLabel="IsharaX.ai">
        <Video
          source={INTRO}
          style={StyleSheet.absoluteFill}
          resizeMode="contain"
          viewType={ViewType.TEXTURE}
          muted
          repeat={false}
          disableFocus
          onEnd={finish}
          // A clip that cannot play must never hold the app back.
          onError={finish}
        />
      </Pressable>
      {canSkip ? (
        <SafeAreaView style={styles.skip} edges={['bottom', 'right']} pointerEvents="box-none">
          <View>
            <IconButton
              testID="splash-skip"
              icon="stepForward"
              layout="row"
              variant="ghost"
              label={t('splash.skip')}
              accessibilityLabel={t('splash.skip')}
              onPress={finish}
            />
          </View>
        </SafeAreaView>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, backgroundColor: SPLASH_BACKGROUND, zIndex: 10 },
  skip: { position: 'absolute', right: space(1), bottom: space(1) },
});

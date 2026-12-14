/**
 * The line-art picture for a sentence, if the app has one. A sentence without a scene shows nothing:
 * a wrong picture is worse than none. The picture is a comprehension aid, never labelled as a sign.
 */
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { LineArtView } from '@/features/concepts/LineArtView';
import { rolePalette } from '@/features/concepts/palette';
import { useStillPictures } from '@/features/concepts/useSceneClock';
import { useLoopClock } from '@/features/sentence/useLoopClock';
import { useTranslation } from '@/i18n';
import { sceneForSentence, sceneFrameAt, scenePeriod } from '@/lineart/figure/scenes';

export function PictureMeaning({ text }: { text: string }) {
  const { t } = useTranslation();
  const { colors, highContrast } = useTheme();
  const palette = useMemo(() => rolePalette(colors, highContrast), [colors, highContrast]);
  const still = useStillPictures();
  const scene = useMemo(() => sceneForSentence(text), [text]);
  const time = useLoopClock(scene ? scenePeriod(scene) : 1, still || !scene);
  const frame = useMemo(() => (scene ? sceneFrameAt(scene, time) : null), [scene, time]);
  if (!scene || !frame) {
    return null;
  }
  return (
    <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="label" muted>
        {t('sentence.pictureMeaning')}
      </AppText>
      <LineArtView frame={frame} palette={palette} label={scene.text} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 2, borderRadius: radius.md, padding: space(1.5), gap: space(1) },
});

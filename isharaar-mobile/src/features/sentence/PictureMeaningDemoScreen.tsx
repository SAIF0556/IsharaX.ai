/**
 * Phase 2 prototype of Picture Meaning: hand-written scenes ("Ram is running", "...fast", "...slowly")
 * drawn as a looping line-art boy. Developer-only for now: reached with `navigate('PictureMeaningDemo')`,
 * not linked from any learner screen. See the Picture Meaning technical document, section 6.
 */
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { LineArtView } from '@/features/concepts/LineArtView';
import { rolePalette } from '@/features/concepts/palette';
import { useStillPictures } from '@/features/concepts/useSceneClock';
import { useLoopClock } from '@/features/sentence/useLoopClock';
import { PICTURE_SCENES, sceneCueIds, sceneFrameAt, scenePeriod } from '@/lineart/figure/scenes';

const SCENES = PICTURE_SCENES;

export function PictureMeaningDemoScreen(_props: ScreenProps<'PictureMeaningDemo'>) {
  const { colors, highContrast } = useTheme();
  const palette = useMemo(() => rolePalette(colors, highContrast), [colors, highContrast]);
  const still = useStillPictures();
  const [index, setIndex] = useState(0);
  const scene = SCENES[index];
  const time = useLoopClock(scene ? scenePeriod(scene) : 1, still);
  const frame = useMemo(() => (scene ? sceneFrameAt(scene, time) : null), [scene, time]);
  if (!scene || !frame) {
    return null;
  }
  const roleOf = (token: string) => scene.wordMap.find(w => token.toLowerCase().startsWith(w.word.toLowerCase()))?.role;

  return (
    <Screen back title="Picture meaning (prototype)">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="label" muted>
          A comprehension picture, not a sign.
        </AppText>
        <View style={[styles.sentence, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="title">
            {scene.text.split(/(\s+)/).map((token, i) =>
              roleOf(token) ? (
                <AppText key={i} variant="title" style={[styles.mark, { backgroundColor: colors.accent, color: colors.onAccent }]}>
                  {token}
                </AppText>
              ) : (
                token
              ),
            )}
          </AppText>
        </View>
        <LineArtView frame={frame} palette={palette} label={scene.text} />
        <AppText variant="label" muted>
          Cues: {sceneCueIds(scene).join(', ')}
        </AppText>
        <View style={styles.row}>
          {SCENES.map((s, i) => (
            <Pressable
              key={s.text}
              accessibilityRole="button"
              accessibilityState={{ selected: i === index }}
              onPress={() => setIndex(i)}
              style={[styles.pick, { borderColor: colors.border, backgroundColor: i === index ? colors.surfaceAlt : colors.surface }]}>
              <AppText variant="label">{s.text.replace(/\.$/, '')}</AppText>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(2), gap: space(2) },
  sentence: { borderWidth: 2, borderRadius: radius.md, padding: space(2) },
  mark: { paddingHorizontal: 2 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  pick: { borderWidth: 2, borderRadius: radius.md, paddingVertical: space(1), paddingHorizontal: space(2), minHeight: 48, justifyContent: 'center' },
});

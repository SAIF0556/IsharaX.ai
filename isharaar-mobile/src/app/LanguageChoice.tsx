/**
 * First launch: pick English or Hindi. Both names are shown in their own script so a learner can
 * find theirs without reading the other. The choice is saved and can be changed later from the
 * profile screen or the parent area.
 */
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSession } from '@/app/session';
import type { AppLanguage } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { Logo } from '@/design/components/Logo';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { chunky } from '@/design/elevation';
import { haptic } from '@/lib/haptics';

const OPTIONS: ReadonlyArray<{ id: AppLanguage; name: string; hint: string }> = [
  { id: 'en', name: 'English', hint: 'Continue in English' },
  { id: 'hi', name: 'हिन्दी', hint: 'हिन्दी में आगे बढ़ें' },
];

export function LanguageChoice({ onChosen }: { onChosen: () => void }) {
  const { colors } = useTheme();
  const setLanguage = useSession(s => s.setLanguage);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]} testID="language-choice">
      <View style={styles.center}>
        <Logo size={128} />
        <AppText variant="title" center accessibilityRole="header">
          Choose your language
        </AppText>
        <AppText variant="title" center>
          अपनी भाषा चुनें
        </AppText>
      </View>
      <View style={styles.options}>
        {OPTIONS.map(option => (
          <Pressable
            key={option.id}
            testID={`language-${option.id}`}
            accessibilityRole="button"
            accessibilityLabel={option.hint}
            onPress={() => {
              haptic('tapConfirm');
              setLanguage(option.id);
              onChosen();
            }}
            style={({ pressed }) => [
              styles.option,
              { backgroundColor: colors.primary },
              chunky(colors.primaryEdge, pressed, 88),
            ]}>
            <AppText variant="title" color={colors.onPrimary}>
              {option.name}
            </AppText>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: space(3) },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(1.5) },
  options: { gap: space(2), paddingBottom: space(4) },
  option: { minHeight: 88, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
});

import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { useTranslation } from '@/i18n';

export interface ScreenProps {
  children: React.ReactNode;
  title?: string;
  /** Shows a back button that pops the stack. */
  back?: boolean;
  headerRight?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
}

/** Calm, one-task-per-screen container. Edge-to-edge safe on Android 15+. */
export function Screen({ children, title, back, headerRight, style, padded = true }: ScreenProps) {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const hasHeader = Boolean(title || back || headerRight);

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={[styles.root, { backgroundColor: colors.background }]}>
      {hasHeader ? (
        <View style={styles.header}>
          {back ? (
            <IconButton
              icon="back"
              variant="ghost"
              accessibilityLabel={t('common.back')}
              onPress={() => navigation.goBack()}
            />
          ) : null}
          <View style={styles.title}>
            {title ? (
              <AppText variant="title" accessibilityRole="header" numberOfLines={2}>
                {title}
              </AppText>
            ) : null}
          </View>
          {headerRight}
        </View>
      ) : null}
      <View style={[styles.body, padded && styles.padded, style]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space(1),
    paddingVertical: space(1),
    gap: space(1),
  },
  title: { flex: 1 },
  body: { flex: 1 },
  padded: { paddingHorizontal: space(2) },
});

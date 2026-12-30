import { DefaultTheme, NavigationContainer, type Theme as NavTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BootGate } from '@/app/BootGate';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { RootNavigator } from '@/app/navigation/RootNavigator';
import { settings } from '@/data/kv/settings';
import { CalmProvider } from '@/design/components/CalmScreen';
import { ToastHost } from '@/design/components/Toast';
import { ThemeProvider, useTheme } from '@/design/theme';
import { StudyDoneModal } from '@/features/studyTime/StudyDoneModal';
import { useStudyTimeLifecycle } from '@/features/studyTime/useStudyTimeLifecycle';
import { initI18n } from '@/i18n';

// Strings must be ready before the first frame; the language comes from MMKV synchronously.
initI18n(settings.getLanguage());

function ThemedApp() {
  const { colors, highContrast } = useTheme();
  useStudyTimeLifecycle();
  const navTheme = useMemo<NavTheme>(
    () => ({
      ...DefaultTheme,
      dark: highContrast,
      colors: { ...DefaultTheme.colors, background: colors.background, card: colors.surface, text: colors.text, border: colors.border, primary: colors.primary },
    }),
    [colors, highContrast],
  );

  return (
    <>
      <StatusBar barStyle={highContrast ? 'light-content' : 'dark-content'} />
      <BootGate>
        <ErrorBoundary>
          <NavigationContainer theme={navTheme}>
            <RootNavigator />
          </NavigationContainer>
        </ErrorBoundary>
      </BootGate>
      <ToastHost />
      <StudyDoneModal />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <CalmProvider>
          <ThemedApp />
        </CalmProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import i18next from 'i18next';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { reportError } from '@/lib/crash';
import { errorField, log } from '@/lib/logger';

interface State {
  failed: boolean;
}

function CrashFallback({ onRetry }: { onRetry: () => void }) {
  const { colors } = useTheme();
  return (
    <SafeAreaView testID="error-boundary-fallback" style={[styles.root, { backgroundColor: colors.background }]}>
      <AppText variant="title" center>
        {i18next.t('boot.fatal')}
      </AppText>
      <IconButton
        testID="error-boundary-retry"
        icon="replay"
        layout="row"
        label={i18next.t('boot.tryAgain')}
        accessibilityLabel={i18next.t('boot.tryAgain')}
        onPress={onRetry}
      />
    </SafeAreaView>
  );
}

/** Last-resort boundary. Logs locally and offers a retry; sends a crash report only if a parent turned reports on. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  override componentDidCatch(error: unknown): void {
    log.error('ui.crash', { error: errorField(error) });
    reportError(error);
  }

  override render() {
    if (!this.state.failed) {
      return this.props.children;
    }
    return <CrashFallback onRetry={() => this.setState({ failed: false })} />;
  }
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(3), padding: space(3) },
});

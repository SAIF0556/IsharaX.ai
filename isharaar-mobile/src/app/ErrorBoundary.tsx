import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import i18next from 'i18next';
import { errorField, log } from '@/lib/logger';

interface State {
  failed: boolean;
}

/** Last-resort boundary. Logs locally (no auto-upload) and offers a retry. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  override componentDidCatch(error: unknown): void {
    log.error('ui.crash', { error: errorField(error) });
  }

  override render() {
    if (!this.state.failed) {
      return this.props.children;
    }
    return (
      <View style={styles.root}>
        <AppText variant="title" center>
          {i18next.t('boot.fatal')}
        </AppText>
        <IconButton
          icon="replay"
          layout="row"
          label={i18next.t('boot.tryAgain')}
          accessibilityLabel={i18next.t('boot.tryAgain')}
          onPress={() => this.setState({ failed: false })}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(3), padding: space(3) },
});

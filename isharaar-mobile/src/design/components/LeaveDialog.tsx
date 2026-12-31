/**
 * The icon-first "leave now?" dialog (audit D-5) for `useConfirmLeave`. Navigation controls show
 * no words: "stay" is the current screen's icon (the default, filled), "leave" is a back arrow,
 * and each keeps its words as its spoken label. Tapping outside the card or pressing Back while it
 * is open keeps the learner on the screen. Centre screen, like the Toast, for deaf learners.
 */
import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { useTranslation } from '@/i18n';
import type { ConfirmLeave, LeaveKind } from '@/lib/useConfirmLeave';

const COPY = {
  session: { title: 'common.leaveSessionTitle', body: 'common.leaveSessionBody', stay: 'common.keepGoing', leave: 'common.leave' },
  form: { title: 'common.leaveFormTitle', body: 'common.leaveFormBody', stay: 'common.keepEditing', leave: 'common.discard' },
} as const satisfies Record<LeaveKind, Record<'title' | 'body' | 'stay' | 'leave', string>>;

export function LeaveDialog({ visible, kind, stayIcon, onStay, onLeave }: ConfirmLeave) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  if (!visible) {
    return null;
  }
  const copy = COPY[kind];
  return (
    <Modal testID="leave-dialog" transparent animationType="fade" onRequestClose={onStay} statusBarTranslucent>
      <View style={[styles.backdrop, { backgroundColor: colors.scrim }]}>
        <Pressable
          testID="leave-dismiss"
          style={StyleSheet.absoluteFill}
          onPress={onStay}
          accessibilityRole="button"
          accessibilityLabel={t(copy.stay)}
        />
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="title" center accessibilityRole="header">
            {t(copy.title)}
          </AppText>
          <AppText center muted>
            {t(copy.body)}
          </AppText>
          <View style={styles.row}>
            <IconButton testID="leave-confirm" icon="back" size="lg" accessibilityLabel={t(copy.leave)} onPress={onLeave} />
            <IconButton
              testID="leave-stay"
              icon={stayIcon}
              size="lg"
              variant="primary"
              accessibilityLabel={t(copy.stay)}
              onPress={onStay}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space(3) },
  card: {
    alignSelf: 'stretch',
    gap: space(1.5),
    padding: space(2.5),
    borderRadius: radius.lg,
    borderWidth: 2,
    borderBottomWidth: 4,
  },
  row: { flexDirection: 'row', justifyContent: 'center', gap: space(4), marginTop: space(1) },
});

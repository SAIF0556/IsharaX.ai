/**
 * Asks before leaving a screen with unfinished work (an answered game round, a half-done lesson,
 * a half-written form). Predictive Back is on, so a stray edge swipe by a child would otherwise
 * throw the work away. Covers the header back button, the hardware button and the Back gesture.
 *
 * "Keep going" is the cancel button, so dismissing the dialog keeps the learner where they are.
 */
import { useNavigation, usePreventRemove } from '@react-navigation/native';
import { Alert } from 'react-native';
import { useTranslation } from '@/i18n';

export type LeaveKind = 'session' | 'form';

const COPY = {
  session: { title: 'common.leaveSessionTitle', body: 'common.leaveSessionBody', stay: 'common.keepGoing', leave: 'common.leave' },
  form: { title: 'common.leaveFormTitle', body: 'common.leaveFormBody', stay: 'common.keepEditing', leave: 'common.discard' },
} as const satisfies Record<LeaveKind, Record<'title' | 'body' | 'stay' | 'leave', string>>;

export function useConfirmLeave(active: boolean, kind: LeaveKind = 'session'): void {
  const navigation = useNavigation();
  const { t } = useTranslation();
  usePreventRemove(active, ({ data }) => {
    const copy = COPY[kind];
    Alert.alert(
      t(copy.title),
      t(copy.body),
      [
        { text: t(copy.stay), style: 'cancel' },
        { text: t(copy.leave), style: 'destructive', onPress: () => navigation.dispatch(data.action) },
      ],
      { cancelable: true },
    );
  });
}

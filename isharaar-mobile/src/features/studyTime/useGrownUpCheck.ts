import { CommonActions, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import type { RootStackParamList } from '@/app/navigation/types';
import { useSession } from '@/app/session';
import { useToast } from '@/design/components/Toast';
import { useProfileDraft } from '@/features/profiles/draft';
import { grownUpGate, studyTime } from '@/features/studyTime';
import type { GuardedAction } from '@/features/studyTime/grownUpGate';
import { useTranslation } from '@/i18n';

type Navigation = Pick<NativeStackNavigationProp<RootStackParamList>, 'navigate' | 'dispatch'>;

/** A time of day as HH:MM, 24-hour, in the phone's time zone. */
export function clockTime(at: number): string {
  const date = new Date(at);
  return [date.getHours(), date.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
}

/** Does what was asked for, once no grown-up check stands in the way. */
export async function performGuarded(navigation: Navigation, action: GuardedAction): Promise<void> {
  if (action === 'ParentArea') {
    navigation.navigate('ParentArea');
    return;
  }
  // A grown-up who switches or adds a learner takes over the phone, so study time ends.
  await studyTime().end('grown-up');
  grownUpGate().clearSessionPin();
  useSession.getState().setProfile(null);
  navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'ProfilePicker' }] }));
  if (action === 'AddLearner') {
    useProfileDraft.getState().reset();
    navigation.navigate('RoleChoice');
  }
}

/** Runs a guarded action, asking for a grown-up first while study time runs. */
export function useGrownUpCheck(): (action: GuardedAction) => Promise<void> {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();

  return useCallback(
    async (action: GuardedAction) => {
      const session = studyTime().current();
      const result = session === null ? 'passed' : await grownUpGate().check();
      if (result === 'passed') {
        await performGuarded(navigation, action);
      } else if (result === 'needs-pin') {
        navigation.navigate('GrownUpPin', { then: action });
      } else if (result === 'no-way' && session !== null) {
        useToast.getState().show('lock', t('study.endsAt', { time: clockTime(session.endsAt) }), 'tryAgain');
      }
    },
    [navigation, t],
  );
}

/**
 * Asks before leaving a screen with unfinished work (an answered game round, a half-done lesson,
 * a half-written form). Predictive Back is on, so a stray edge swipe by a child would otherwise
 * throw the work away. Covers the header back button, the hardware button and the Back gesture.
 *
 * The screen renders the returned state as `<LeaveDialog {...leave} />`: an icon-first in-app
 * dialog (audit D-5). "Stay" shows the screen's own icon and is the default; "leave" is a back
 * arrow. Tapping outside the dialog or pressing Back while it is open keeps the learner here.
 */
import { useNavigation, usePreventRemove, type NavigationAction } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import type { IconName } from '@/design/icons/Icon';

export type LeaveKind = 'session' | 'form';

export interface ConfirmLeaveOptions {
  /** Wording: an unfinished game or lesson, or a half-written form. */
  kind?: LeaveKind;
  /** The current screen's icon, shown on the "stay" button. */
  icon?: IconName;
}

/** Props for `LeaveDialog`. */
export interface ConfirmLeave {
  visible: boolean;
  kind: LeaveKind;
  stayIcon: IconName;
  onStay: () => void;
  onLeave: () => void;
}

export function useConfirmLeave(active: boolean, { kind = 'session', icon = 'play' }: ConfirmLeaveOptions = {}): ConfirmLeave {
  const navigation = useNavigation();
  // The blocked navigation action, while the dialog is open. Dispatching the same action object
  // again is not blocked a second time (React Navigation marks this screen as already asked).
  const [blocked, setBlocked] = useState<NavigationAction | null>(null);
  usePreventRemove(active, ({ data }) => setBlocked(data.action));

  const onStay = useCallback(() => setBlocked(null), []);
  const onLeave = useCallback(() => {
    setBlocked(null);
    if (blocked) {
      navigation.dispatch(blocked);
    }
  }, [blocked, navigation]);

  return { visible: blocked !== null, kind, stayIcon: icon, onStay, onLeave };
}

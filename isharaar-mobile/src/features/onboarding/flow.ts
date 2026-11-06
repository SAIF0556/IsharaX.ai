import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList, SignInParams } from '@/app/navigation/types';

type Navigates = Pick<NativeStackNavigationProp<RootStackParamList>, 'navigate'>;

/** Where onboarding goes once the adult is signed in (and, with the account server on, has their PIN). */
export function continueAfterSignIn(navigation: Navigates, params: SignInParams): void {
  if (params.next === 'ParentDetails') {
    navigation.navigate('ParentDetails', { next: params.afterDetails ?? 'CreateAvatar' });
  } else if (params.next === 'ConsentSelf') {
    navigation.navigate('ConsentSelf');
  } else {
    navigation.navigate('CreateAvatar');
  }
}

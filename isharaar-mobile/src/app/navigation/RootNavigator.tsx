import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import type { RootStackParamList } from '@/app/navigation/types';
import { CategoryWordsScreen } from '@/features/browse/CategoryWordsScreen';
import { ChainCardScreen } from '@/features/chaincard/ChainCardScreen';
import { ConsentParentScreen } from '@/features/consent/ConsentParentScreen';
import { ConsentSelfScreen } from '@/features/consent/ConsentSelfScreen';
import { HomeScreen } from '@/features/home/HomeScreen';
import { ParentAreaScreen } from '@/features/parent/ParentAreaScreen';
import { PinGateScreen } from '@/features/pin/PinGateScreen';
import { PinSetupScreen } from '@/features/pin/PinSetupScreen';
import { CreateAdultConfirmScreen } from '@/features/profiles/CreateAdultConfirmScreen';
import { CreateAgeScreen } from '@/features/profiles/CreateAgeScreen';
import { CreateAvatarScreen } from '@/features/profiles/CreateAvatarScreen';
import { ProfilePickerScreen } from '@/features/profiles/ProfilePickerScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * ProfilePicker → Home(Scan | My Words | Browse) → ChainCard (FE-1.2).
 * Short fades instead of edge slides: calmer for peripheral vision, and cheaper.
 * Deep links are disabled in Phase 1 (no `linking` config).
 */
export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="ProfilePicker"
      screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 150 }}>
      <Stack.Screen name="ProfilePicker" component={ProfilePickerScreen} />
      <Stack.Screen name="CreateAvatar" component={CreateAvatarScreen} />
      <Stack.Screen name="CreateAge" component={CreateAgeScreen} />
      <Stack.Screen name="CreateAdultConfirm" component={CreateAdultConfirmScreen} />
      <Stack.Screen name="ConsentParent" component={ConsentParentScreen} />
      <Stack.Screen name="ConsentSelf" component={ConsentSelfScreen} />
      <Stack.Screen name="PinSetup" component={PinSetupScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="PinGate" component={PinGateScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ChainCard" component={ChainCardScreen} options={{ animation: 'none' }} />
      <Stack.Screen name="CategoryWords" component={CategoryWordsScreen} />
      <Stack.Screen name="ParentArea" component={ParentAreaScreen} />
    </Stack.Navigator>
  );
}

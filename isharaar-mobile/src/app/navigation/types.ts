import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { JournalSource } from '@/data/repositories/journalRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';

export type RootStackParamList = {
  ProfilePicker: undefined;
  CreateAvatar: undefined;
  CreateAge: undefined;
  CreateAdultConfirm: undefined;
  ConsentParent: undefined;
  ConsentSelf: undefined;
  PinSetup: undefined;
  /** Every parent/teacher/settings route and every PIN-protected profile goes through here. */
  PinGate: { profileId: string; next: 'Home' | 'ParentArea' };
  Home: undefined;
  ChainCard: { target: ChainTarget; source: JournalSource };
  CategoryWords: { categoryId: string; title: string };
  ParentArea: undefined;
};

export type ScreenProps<Name extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, Name>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

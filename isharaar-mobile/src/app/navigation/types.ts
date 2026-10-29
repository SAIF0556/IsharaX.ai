import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { GameMode } from '@/data/repositories/reviewRepo';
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
  BookReader: { bookId: string };
  /** Sign Back daily session (no mode) or a single game. */
  SignBack: { mode?: GameMode; /** A chapter quest: play exactly these words. */ wordIds?: string[] } | undefined;
  Garden: undefined;
  /** Scan hunt: find these words (or three chosen for you) in your own book. */
  Hunt: { wordIds?: string[] } | undefined;
  TeachMummy: undefined;
  /** A parent practising a child's words from this week. */
  FamilyWeek: { childId: string };
  Teacher: undefined;
  ScanAssignment: undefined;
  Packs: undefined;
  /** Mirror Mode: practise one word in front of the front camera. */
  Mirror: { wordId: string };
  /** Signs Library: the top level, or one topic. */
  /** Sentence Mode: word help for one printed sentence. */
  Sentence: { text: string; lang: 'en' | 'hi' };
  Library: { topicId?: string } | undefined;
  /** One library sign, streamed from Google Drive or played from its saved copy. */
  LibraryVideo: { videoId: number };
};

export type ScreenProps<Name extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, Name>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

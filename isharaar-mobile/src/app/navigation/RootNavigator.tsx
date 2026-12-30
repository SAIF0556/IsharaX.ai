import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import type { RootStackParamList } from '@/app/navigation/types';
import { BookReaderScreen } from '@/features/books/BookReaderScreen';
import { CategoryWordsScreen } from '@/features/browse/CategoryWordsScreen';
import { ChainCardScreen } from '@/features/chaincard/ChainCardScreen';
import { ChapterGameListScreen } from '@/features/chapterGames/ChapterGameListScreen';
import { ChapterGamePlayScreen } from '@/features/chapterGames/ChapterGamePlayScreen';
import { ChapterGamesScreen } from '@/features/chapterGames/ChapterGamesScreen';
import { ChapterGamesSubjectScreen } from '@/features/chapterGames/ChapterGamesSubjectScreen';
import { ConceptLessonScreen } from '@/features/concepts/ConceptLessonScreen';
import { ConceptListScreen } from '@/features/concepts/ConceptListScreen';
import { LibraryScreen } from '@/features/library/LibraryScreen';
import { LibraryVideoScreen } from '@/features/library/LibraryVideoScreen';
import { MirrorScreen } from '@/features/mirror/MirrorScreen';
import { HuntScreen } from '@/features/play/HuntScreen';
import { FeedbackScreen } from '@/features/feedback/FeedbackScreen';
import { TutorDetailScreen } from '@/features/tutors/TutorDetailScreen';
import { TutorDirectoryScreen } from '@/features/tutors/TutorDirectoryScreen';
import { TutorProfileScreen } from '@/features/tutors/TutorProfileScreen';
import { TutorRequestsScreen } from '@/features/tutors/TutorRequestsScreen';
import { GrownUpPinScreen } from '@/features/studyTime/GrownUpPinScreen';
import { SignNameScreen } from '@/features/signname/SignNameScreen';
import { PictureMeaningDemoScreen } from '@/features/sentence/PictureMeaningDemoScreen';
import { SentenceScreen } from '@/features/sentence/SentenceScreen';
import { SavedScanScreen } from '@/features/scans/SavedScanScreen';
import { ConsentParentScreen } from '@/features/consent/ConsentParentScreen';
import { ConsentSelfScreen } from '@/features/consent/ConsentSelfScreen';
import { PacksScreen } from '@/features/packs/PacksScreen';
import { ReceiveAssignmentScreen } from '@/features/teacher/ReceiveAssignmentScreen';
import { TeacherScreen } from '@/features/teacher/TeacherScreen';
import { FamilyWeekScreen } from '@/features/family/FamilyWeekScreen';
import { TeachMummyScreen } from '@/features/family/TeachMummyScreen';
import { HomeScreen } from '@/features/home/HomeScreen';
import { GardenScreen } from '@/features/play/GardenScreen';
import { SignBackScreen } from '@/features/play/SignBackScreen';
import { LogExportScreen } from '@/features/parent/LogExportScreen';
import { ParentAreaScreen } from '@/features/parent/ParentAreaScreen';
import { CreateAdultConfirmScreen } from '@/features/profiles/CreateAdultConfirmScreen';
import { CreateAgeScreen } from '@/features/profiles/CreateAgeScreen';
import { CreateAvatarScreen } from '@/features/profiles/CreateAvatarScreen';
import { ProfilePickerScreen } from '@/features/profiles/ProfilePickerScreen';
import { AskParentScreen } from '@/features/onboarding/AskParentScreen';
import { ParentDetailsScreen } from '@/features/onboarding/ParentDetailsScreen';
import { PersonaliseScreen } from '@/features/onboarding/PersonaliseScreen';
import { PinScreen } from '@/features/onboarding/PinScreen';
import { RoleChoiceScreen } from '@/features/onboarding/RoleChoiceScreen';
import { SignInScreen } from '@/features/onboarding/SignInScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * ProfilePicker → Home(Scan | My Words | Browse | Books | Play) → ChainCard (FE-1.2).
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
      <Stack.Screen name="RoleChoice" component={RoleChoiceScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="Pin" component={PinScreen} />
      <Stack.Screen name="AskParent" component={AskParentScreen} />
      <Stack.Screen name="ParentDetails" component={ParentDetailsScreen} />
      <Stack.Screen name="Personalise" component={PersonaliseScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ChainCard" component={ChainCardScreen} options={{ animation: 'none' }} />
      <Stack.Screen name="CategoryWords" component={CategoryWordsScreen} />
      <Stack.Screen name="ParentArea" component={ParentAreaScreen} />
      <Stack.Screen name="GrownUpPin" component={GrownUpPinScreen} />
      <Stack.Screen name="BookReader" component={BookReaderScreen} />
      <Stack.Screen name="SavedScan" component={SavedScanScreen} />
      <Stack.Screen name="SignBack" component={SignBackScreen} />
      <Stack.Screen name="Garden" component={GardenScreen} />
      <Stack.Screen name="TeachMummy" component={TeachMummyScreen} />
      <Stack.Screen name="Mirror" component={MirrorScreen} />
      <Stack.Screen name="Hunt" component={HuntScreen} />
      <Stack.Screen name="Sentence" component={SentenceScreen} />
      <Stack.Screen name="PictureMeaningDemo" component={PictureMeaningDemoScreen} />
      <Stack.Screen name="Library" component={LibraryScreen} />
      <Stack.Screen name="LibraryVideo" component={LibraryVideoScreen} />
      <Stack.Screen name="SignName" component={SignNameScreen} />
      <Stack.Screen name="Feedback" component={FeedbackScreen} />
      <Stack.Screen name="LogExport" component={LogExportScreen} />
      <Stack.Screen name="TutorDirectory" component={TutorDirectoryScreen} />
      <Stack.Screen name="TutorDetail" component={TutorDetailScreen} />
      <Stack.Screen name="TutorProfile" component={TutorProfileScreen} />
      <Stack.Screen name="TutorRequests" component={TutorRequestsScreen} />
      <Stack.Screen name="ConceptList" component={ConceptListScreen} />
      <Stack.Screen name="ConceptLesson" component={ConceptLessonScreen} />
      <Stack.Screen name="ChapterGames" component={ChapterGamesScreen} />
      <Stack.Screen name="ChapterGamesSubject" component={ChapterGamesSubjectScreen} />
      <Stack.Screen name="ChapterGameList" component={ChapterGameListScreen} />
      <Stack.Screen name="ChapterGamePlay" component={ChapterGamePlayScreen} />
      <Stack.Screen name="FamilyWeek" component={FamilyWeekScreen} />
      <Stack.Screen name="Teacher" component={TeacherScreen} />
      <Stack.Screen name="ScanAssignment" component={ReceiveAssignmentScreen} />
      <Stack.Screen name="Packs" component={PacksScreen} />
    </Stack.Navigator>
  );
}

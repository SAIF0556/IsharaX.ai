import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { GameMode } from '@/data/repositories/reviewRepo';
import type { JournalSource } from '@/data/repositories/journalRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import type { GuardedAction } from '@/features/studyTime/grownUpGate';
import type { Subject } from '@/lineart/lessons/subjects';

/** The step after sign-in, and (for a parent) where to go once their details are in. */
export type SignInParams = { next: 'ParentDetails' | 'CreateAvatar' | 'ConsentSelf'; afterDetails?: 'CreateAvatar' | 'ConsentParent' };

export type RootStackParamList = {
  ProfilePicker: undefined;
  CreateAvatar: undefined;
  CreateAge: undefined;
  CreateAdultConfirm: undefined;
  ConsentParent: undefined;
  ConsentSelf: undefined;
  /** Who is setting the app up: student, parent or teacher. */
  RoleChoice: undefined;
  /** Sign in with Google (not configured in this build yet: can be skipped). `next` is the step after it. */
  SignIn: SignInParams;
  /** A parent's or teacher's 6-digit PIN: created the first time, entered after that. Only shown once the account server is on. */
  Pin: { mode: 'create' | 'enter'; next: SignInParams };
  /** A learner under 18 chose to set up alone: a parent should sign in, or they continue without an account. */
  AskParent: undefined;
  ParentDetails: { next: 'CreateAvatar' | 'ConsentParent' };
  /** After the profile exists: class and medium, both skippable. */
  Personalise: undefined;
  Home: undefined;
  ChainCard: { target: ChainTarget; source: JournalSource };
  CategoryWords: { categoryId: string; title: string };
  ParentArea: undefined;
  /** Study time on a phone without a screen lock: the grown-up's PIN, then `then`. */
  GrownUpPin: { then: GuardedAction };
  BookReader: { bookId: string };
  /** A page saved from the scanner (My scans in Books), read like a book page. */
  SavedScan: { scanId: string };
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
  /** Sentence Mode: word help for one printed sentence. */
  Sentence: { text: string; lang: 'en' | 'hi' };
  PictureMeaningDemo: undefined;
  /** Signs Library: the top level, or one topic. */
  Library: { topicId?: string } | undefined;
  /** One library sign, streamed from Google Drive or played from its saved copy. */
  LibraryVideo: { videoId: number };
  /** Sign Your Name: a typed name fingerspelled with the letter clips (never saved). */
  SignName: undefined;
  /** The picture lessons of one Class 6 chapter (Maths chapter 6 when none is named; Maths when no subject is). */
  /** A chapter's picture lessons; `klass` defaults to 6 (Classes 1 to 5 pass it), `subject` to maths, `chapter` to 6. */
  ConceptList: { klass?: number; chapter?: number; subject?: Subject } | undefined;
  ConceptLesson: { lessonId: string };
  /** Chapter games: pick a class (the learner's study class first) and a subject. */
  ChapterGames: { klass?: number } | undefined;
  /** The chapters of one subject, with game progress. */
  ChapterGamesSubject: { klass: number; subject: Subject };
  /** The games of one chapter. */
  ChapterGameList: { klass: number; subject: Subject; chapter: number };
  /** Playing one game (an authored game id, or the chapter's sign game id). */
  ChapterGamePlay: { klass: number; subject: Subject; chapter: number; gameId: string };
  /** Feedback and inquiry forms (sent through the person's own email app). */
  Feedback: { kind?: 'feedback' | 'inquiry' } | undefined;
  /** Share the saved diagnostic log (PIN if the profile still has one, otherwise an adult confirmation). */
  LogExport: undefined;
  /** Parents: the directory of reviewed sign language teachers, and one teacher's profile. */
  TutorDirectory: undefined;
  TutorDetail: { tutorId: string };
  /** Teachers (18+): manage their own tutor profile, and answer requests. */
  TutorProfile: undefined;
  TutorRequests: undefined;
};

export type ScreenProps<Name extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, Name>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

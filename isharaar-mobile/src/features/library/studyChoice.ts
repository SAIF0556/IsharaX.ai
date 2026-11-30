/**
 * The class and medium of study a learner picked, which decide which textbooks the library
 * shows first (subject → chapter → signs). The classes offered are the ones the NCERT catalog has books for
 * (see ncertCatalog.json), so a rebuilt catalog widens the list with no code change. The Signs Library's class
 * topics exist only where the content pack has them; other classes simply have their books to download.
 */
import { ncertClasses } from '@/features/books/ncertCatalog';

export type StudyMedium = 'hi' | 'en';

export const AVAILABLE_CLASSES: readonly number[] = ncertClasses();
export const MEDIA: readonly StudyMedium[] = ['hi', 'en'];

/** The id of the library topic that holds a class's books. */
export const classTopicId = (klass: number): string => `class${klass}`;

/** Names of the class's books are shown in the learner's medium; every other topic follows the app language. */
export function topicName(
  topic: { id: string; nameEn: string; nameHi: string },
  appLanguage: StudyMedium,
  medium: StudyMedium | null,
): string {
  const language = topic.id.startsWith('class') && medium ? medium : appLanguage;
  return language === 'hi' ? topic.nameHi : topic.nameEn;
}

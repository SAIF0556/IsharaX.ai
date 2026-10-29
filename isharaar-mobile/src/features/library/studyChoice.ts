/**
 * The class and medium of study a learner picked, which decide which textbooks the library
 * shows first (subject → chapter → signs). Only Class 6 has books in the app today; the list
 * grows as more classes are added to the curriculum data.
 */
export type StudyMedium = 'hi' | 'en';

export const AVAILABLE_CLASSES: readonly number[] = [6];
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

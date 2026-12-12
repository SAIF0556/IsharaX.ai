import { useSession } from '@/app/session';
import { settings } from '@/data/kv/settings';
import type { Lang } from '@/lineart/scene';

/**
 * The language of learning content (picture lessons, chapter games): the learner's study medium when
 * one is chosen (Hindi medium -> Hindi), otherwise the app language. The app's own buttons and labels
 * stay in the app language. Same rule as the study scope (`readStudyScope`: medium ?? app language).
 */
export const contentLanguage = (medium: 'hi' | 'en' | null, appLanguage: Lang): Lang => medium ?? appLanguage;

export function useContentLanguage(): Lang {
  const appLanguage = useSession(s => s.language);
  return contentLanguage(settings.getStudyMedium(), appLanguage);
}

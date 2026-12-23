/**
 * The app's weekly practice plan for one learner profile: reads the counts on the phone, then asks the router
 * (on-device model, online, template). Used by the Parent area and Teacher Mode. Rejects only when the
 * learner's own history cannot be read.
 */
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { parentSummary, studyHelpAvailable } from '@/features/online/studyHelp';
import { loadStudyCounters } from '@/features/parent/studySummary';
import { geminiNanoSummary, routeStudySummary, type StudySummary } from '@/features/parent/summaryRouter';

export async function makeStudySummary(profileId: string, lang: 'en' | 'hi'): Promise<StudySummary> {
  // Class and medium of study are kept for the phone (as for the games' word pool), not per profile.
  const counters = await loadStudyCounters(repos(), {
    profileId,
    now: Date.now(),
    lang,
    klass: settings.getStudyClass(),
    medium: settings.getStudyMedium(),
  });
  return routeStudySummary(
    { lang, ...counters },
    { onDevice: geminiNanoSummary, online: studyHelpAvailable() ? parentSummary() : null },
  );
}

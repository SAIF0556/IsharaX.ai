/**
 * The weekly practice plan made from the counts alone (AGENT-03 Part B): no model, no network, so it always
 * works and is the last fallback. Same three-bullet shape the models are asked for: something that went well,
 * one small activity at home, one gentle tip for the week. Calm and practical: no streaks, no guilt, no marks.
 */
import i18next from 'i18next';
import type { ParentSummaryRequest } from '@/features/online/studyHelp/parentSummaryClient';

/** Three bullets in `request.lang`, from the request's counts and first weak topic. */
export function templateSummary(request: ParentSummaryRequest): string[] {
  const t = i18next.getFixedT(request.lang);

  let went: string;
  if (request.practiceMinutes7d > 0) {
    went = t('parentSummary.tplPractice', { count: request.wordsSeen7d, minutes: request.practiceMinutes7d });
  } else if (request.wordsSeen7d > 0) {
    went = t('parentSummary.tplWords', { count: request.wordsSeen7d });
  } else if (request.masteredCount > 0) {
    went = t('parentSummary.tplMastered', { count: request.masteredCount });
  } else {
    went = t('parentSummary.tplFreshStart');
  }

  const topic = request.weakTopics[0];
  const activity = topic ? t('parentSummary.tplActivityTopic', { topic }) : t('parentSummary.tplActivity');

  const tip = request.dueCount > 0 ? t('parentSummary.tplReview', { count: request.dueCount }) : t('parentSummary.tplRoutine');

  return [went, activity, tip];
}

import type { ParentSummaryRequest } from '@/features/online/studyHelp/parentSummaryClient';
import { templateSummary } from '@/features/parent/summaryTemplate';
import { initI18n } from '@/i18n';

beforeAll(() => initI18n('en'));

const week: ParentSummaryRequest = {
  lang: 'en',
  masteredCount: 14,
  dueCount: 5,
  wordsSeen7d: 22,
  practiceMinutes7d: 25,
  weakTopics: ['Science ch. 4', 'Animals'],
};
const empty: ParentSummaryRequest = { lang: 'en', masteredCount: 0, dueCount: 0, wordsSeen7d: 0, practiceMinutes7d: 0, weakTopics: [] };

const CALM = /streak|overdue|behind|lazy|diagnos|स्ट्रीक|पिछड़/i;

describe('templateSummary (AGENT-03 Part B fallback)', () => {
  it('makes three bullets from the counts: what went well, a home activity on the first weak topic, a tip', () => {
    expect(templateSummary(week)).toEqual([
      'About 25 min of practice this week, and 22 words seen. Well done!',
      'At home, find three things from “Science ch. 4” and look up their signs together, in 5 to 10 minutes.',
      '5 signs are ready for a short review in the app. A few calm minutes are enough.',
    ]);
  });

  it('welcomes a fresh start when there is nothing yet, with an everyday activity and a routine tip', () => {
    const bullets = templateSummary(empty);
    expect(bullets[0]).toMatch(/fresh start/);
    expect(bullets[1]).toMatch(/things you use every day/);
    expect(bullets[2]).toMatch(/daily routine/);
  });

  it('falls back from practice time to words seen to signs remembered', () => {
    expect(templateSummary({ ...empty, wordsSeen7d: 1 })[0]).toBe('1 word was seen in the app this week. A good start!');
    expect(templateSummary({ ...empty, masteredCount: 3 })[0]).toBe('3 signs are remembered well. A good base to build on.');
    expect(templateSummary({ ...empty, dueCount: 1 })[2]).toBe('1 sign is ready for a short review in the app. A few calm minutes are enough.');
  });

  it('writes Hindi for a Hindi plan, whatever the app language', () => {
    const bullets = templateSummary({ ...week, lang: 'hi', weakTopics: ['विज्ञान अध्याय 4'] });
    expect(bullets[0]).toBe('इस हफ़्ते लगभग 25 मिनट अभ्यास हुआ और 22 शब्द देखे गए। बहुत बढ़िया!');
    expect(bullets[1]).toContain('“विज्ञान अध्याय 4”');
    expect(bullets[2]).toContain('5 संकेत');
  });

  it('keeps every variant short and calm in both languages', () => {
    const variants: ParentSummaryRequest[] = [
      week,
      empty,
      { ...empty, wordsSeen7d: 3 },
      { ...empty, masteredCount: 2 },
      { ...week, weakTopics: ['W'.repeat(40)] },
    ];
    for (const lang of ['en', 'hi'] as const) {
      for (const request of variants) {
        const bullets = templateSummary({ ...request, lang });
        expect(bullets).toHaveLength(3);
        for (const bullet of bullets) {
          expect(bullet.length).toBeGreaterThan(0);
          expect(bullet.length).toBeLessThanOrEqual(160);
          expect(bullet).not.toMatch(CALM);
          expect(bullet).not.toMatch(/\{\{|parentSummary\./);
        }
      }
    }
  });
});

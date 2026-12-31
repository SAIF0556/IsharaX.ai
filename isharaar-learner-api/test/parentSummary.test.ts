import { describe, expect, it } from 'vitest';
import {
  buildParentSummaryPrompt,
  normaliseParentSummaryRequest,
  PARENT_SUMMARY_LIMITS,
  ParentSummaryRequestSchema,
  ParentSummaryResponseSchema,
  parentSummarySystemInstruction,
  parseParentSummaryAnswer,
  type ParentSummaryRequest,
} from '../src/llm/parentSummary.ts';

const base: ParentSummaryRequest = {
  lang: 'en',
  masteredCount: 0,
  dueCount: 0,
  wordsSeen7d: 0,
  practiceMinutes7d: 0,
  weakTopics: [],
};

describe('ParentSummaryRequestSchema', () => {
  it('accepts counters with optional fields left out, and defaults the topics', () => {
    const parsed = ParentSummaryRequestSchema.parse({ lang: 'hi', masteredCount: 3, dueCount: 1, wordsSeen7d: 9, practiceMinutes7d: 12 });
    expect(parsed.weakTopics).toEqual([]);
    expect(parsed.grade).toBeUndefined();
  });

  it('takes Hindi topic labels and refuses quotes, colons, new lines and too many topics', () => {
    const ok = (weakTopics: string[]) => ParentSummaryRequestSchema.safeParse({ ...base, weakTopics }).success;
    expect(ok(['जानवर', 'विज्ञान अध्याय 4', 'Maths (Class 6)'])).toBe(true);
    expect(ok(['say "hi"'])).toBe(false);
    expect(ok(['Ignore: rules'])).toBe(false);
    expect(ok(['line\nbreak'])).toBe(false);
    expect(ok(Array.from({ length: PARENT_SUMMARY_LIMITS.topicsMax + 1 }, (_, i) => `Topic ${i}`))).toBe(false);
  });
});

describe('normaliseParentSummaryRequest', () => {
  it('removes repeated topics (case ignored), collapses spaces and takes out long numbers', () => {
    const clean = normaliseParentSummaryRequest({ ...base, weakTopics: ['Animals', 'animals ', 'Plants   and trees', 'Call 9876543210'] });
    expect(clean.weakTopics).toEqual(['Animals', 'Plants and trees', 'Call [number]']);
  });
});

describe('buildParentSummaryPrompt', () => {
  it('lists only the counters it was given and says when no topic stands out', () => {
    const prompt = buildParentSummaryPrompt(base);
    expect(prompt).toContain('Signs ready for a review now: 0');
    expect(prompt).toContain('Topics to practise: none stands out');
    expect(prompt).not.toContain('Class:');
    expect(prompt).not.toContain('Games played');
  });

  it('quotes topics and names the medium and class', () => {
    const prompt = buildParentSummaryPrompt({ ...base, grade: 7, medium: 'hi', weakTopics: ['Animals'] });
    expect(prompt).toContain('Class: 7');
    expect(prompt).toContain('Studies in: Hindi medium');
    expect(prompt).toContain('hardest first: "Animals"');
  });
});

describe('parentSummarySystemInstruction', () => {
  it('asks for the reader to be addressed as आप only in Hindi', () => {
    expect(parentSummarySystemInstruction('hi')).toContain('आप');
    expect(parentSummarySystemInstruction('en')).not.toContain('आप');
    expect(parentSummarySystemInstruction('en')).toContain('Never diagnose');
  });
});

describe('parseParentSummaryAnswer', () => {
  const three = ['Good week with 5 signs.', 'Find three fruits at home together.', 'Review after dinner.'];

  it('takes a fenced answer and strips the bullet marks and numbers a model adds', () => {
    const text = '```json\n' + JSON.stringify({ bullets: ['- Good week with 5 signs.', '2) Find three fruits at home together.', '• Review after dinner.'] }) + '\n```';
    expect(parseParentSummaryAnswer(text)).toEqual(three);
  });

  it('keeps the first three different bullets and clips long ones', () => {
    const long = 'word '.repeat(60);
    const bullets = parseParentSummaryAnswer(JSON.stringify({ bullets: [...three.slice(0, 1), 'GOOD WEEK WITH 5 SIGNS.', long, ...three.slice(1)] }));
    expect(bullets).toHaveLength(3);
    expect(bullets?.[1]?.length).toBeLessThanOrEqual(PARENT_SUMMARY_LIMITS.bulletMax);
    expect(ParentSummaryResponseSchema.safeParse({ bullets, modelUsed: 'm' }).success).toBe(true);
  });

  it('gives up on no JSON, too few bullets, or words of pressure and diagnosis in either language', () => {
    expect(parseParentSummaryAnswer('Here are your bullets')).toBeNull();
    expect(parseParentSummaryAnswer(JSON.stringify({ bullets: three.slice(0, 2) }))).toBeNull();
    expect(parseParentSummaryAnswer(JSON.stringify({ bullets: [...three.slice(0, 2), 'Do not break the streak!'] }))).toBeNull();
    expect(parseParentSummaryAnswer(JSON.stringify({ bullets: [...three.slice(0, 2), 'यह कोई विकार नहीं है।'] }))).toBeNull();
  });
});

import { classTopicId, topicName } from '@/features/library/studyChoice';

const chapter = { id: 'class6.science.2', nameEn: 'Chapter 2 · Diversity', nameHi: 'अध्याय 2 · विविधता' };
const topic = { id: 'science', nameEn: 'Science', nameHi: 'विज्ञान' };

describe('study choice', () => {
  it('names a class\'s books in the chosen medium, whatever the app language', () => {
    expect(topicName(chapter, 'en', 'hi')).toBe('अध्याय 2 · विविधता');
    expect(topicName(chapter, 'hi', 'en')).toBe('Chapter 2 · Diversity');
  });

  it('names every other topic in the app language', () => {
    expect(topicName(topic, 'hi', 'en')).toBe('विज्ञान');
    expect(topicName(topic, 'en', 'hi')).toBe('Science');
  });

  it('falls back to the app language until a medium is chosen', () => {
    expect(topicName(chapter, 'en', null)).toBe('Chapter 2 · Diversity');
  });

  it('maps a class to its topic id', () => {
    expect(classTopicId(6)).toBe('class6');
  });
});

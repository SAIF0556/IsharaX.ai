import { AREA_LESSONS } from '@/lineart/lessons/area';
import { MORE_LESSONS } from '@/lineart/lessons/more';
import { PERIMETER_LESSONS } from '@/lineart/lessons/perimeter';
import { TRIANGLE_LESSONS } from '@/lineart/lessons/triangle';
import { SECTIONS, SECTION_ORDER, type Chapter } from '@/lineart/lessons/types';

/** Class 6 Maths chapter 6: Perimeter and Area (Hindi book `fhgp106`). */
export const CHAPTER_6: Chapter = {
  number: 6,
  subject: 'maths',
  topicId: 'class6.maths.6',
  title: { en: 'Perimeter and Area', hi: 'परिमाप और क्षेत्रफल' },
  sections: SECTION_ORDER.map(id => ({ id, title: SECTIONS[id]!.title, ref: SECTIONS[id]!.ref })),
  lessons: [...PERIMETER_LESSONS, ...MORE_LESSONS, ...AREA_LESSONS, ...TRIANGLE_LESSONS],
};

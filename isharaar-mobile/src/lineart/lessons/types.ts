import { Draw } from '@/lineart/draw';
import { type Bi, type Scene } from '@/lineart/scene';
import type { Subject } from '@/lineart/lessons/subjects';

export type { Subject } from '@/lineart/lessons/subjects';

/** A section id is unique within its chapter (for example 'perimeter', 'fractions-on-a-line'). */
export type SectionId = string;

/** A quick question after a picture, so the learner tries the idea. The answer is computed by the lesson's code. */
export interface Check {
  question: Bi;
  /** Two to four short answers; never colour alone, so each is also a word or a number. */
  options: Bi[];
  /** Index into `options`. */
  answer: number;
  /** Said after the learner answers: why the right answer is right. */
  why?: Bi;
}

export interface Step {
  id: string;
  /** One or two short sentences, shown under the picture. */
  caption: Bi;
  scene: Scene;
  /** English sign titles worth linking from this step (looked up in the Signs Library). */
  terms: string[];
  /** Optional "try it" question shown once the picture has finished. */
  check?: Check;
}

export interface Lesson {
  id: string;
  section: SectionId;
  title: Bi;
  steps: Step[];
}

export interface Section {
  id: SectionId;
  title: Bi;
  /** The textbook section number, for example '6.1'. */
  ref: string;
}

/** The picture lessons of one textbook chapter, in textbook order. */
export interface Chapter {
  /** Which class's book: 1 to 6. Class 6 chapters leave it out (6 is assumed); Classes 1 to 5 always set it. */
  klass?: number;
  /** Which book of the class: 'maths', 'evs', 'science', 'social', 'hindi', 'english', 'arts', 'physical', 'vocational'. */
  subject: Subject;
  number: number;
  /** The chapter's topic id in the Signs Library: `topicIdOf(klass, subject, number)` (`class6.science.4`, `class3.world.4`). */
  topicId: string;
  title: Bi;
  sections: Section[];
  lessons: Lesson[];
}

/** Chapter 6's sections (the first chapter written; kept for its tests). */
export const SECTIONS: Record<string, { title: Bi; ref: string }> = {
  perimeter: { title: { en: 'Perimeter', hi: 'परिमाप' }, ref: '6.1' },
  moreless: { title: { en: 'More or less', hi: 'अधिक या कम' }, ref: '6.1' },
  area: { title: { en: 'Area', hi: 'क्षेत्रफल' }, ref: '6.2' },
  triangle: { title: { en: 'Area of a triangle', hi: 'त्रिभुज का क्षेत्रफल' }, ref: '6.3' },
};

export const SECTION_ORDER: SectionId[] = ['perimeter', 'moreless', 'area', 'triangle'];

/** One step of a lesson: draw the picture in `draw`, then say what it shows. `check` adds a quick question. */
export function step(id: string, caption: Bi, draw: (d: Draw) => void, terms: string[] = [], check?: Check): Step {
  const d = new Draw();
  draw(d);
  return { id, caption, scene: d.build(), terms, ...(check ? { check } : null) };
}

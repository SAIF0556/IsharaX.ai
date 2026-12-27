import { describeChapter } from '../../_support/chapterChecks';
import {
  ARM_FOLDS,
  CHAPTER_4,
  COSTUME_STEPS,
  DOLL_BUILD_STEPS,
  DOLL_MAKE_STEPS,
  DOLL_PARTS,
  SKETCH_MINUTES,
  TOY_FORMS,
  TOY_MATERIALS,
} from '@/lineart/lessons/class4/arts/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 4 arts chapter 4 pictures', () => {
  it('sketches each statue pose in one minute (Activity 4.1)', () => expect(SKETCH_MINUTES).toBe(1));
  it('lists eight doll materials (Activity 4.3)', () => expect(TOY_MATERIALS).toHaveLength(8));
  it('names the Channapatna forms (Activity 4.3)', () => expect(TOY_FORMS.map(f => f.en)).toEqual(['Cylinder', 'Sphere', 'Cube', 'Cuboid']));
  it('keeps the paper doll sizes in cm (Activity 4.4)', () => {
    expect(DOLL_PARTS.map(p => [p.part.en, p.w, p.h, p.count])).toEqual([
      ['Head', 3, 5, 1],
      ['Torso', 3, 6, 1],
      ['Arm', 0.8, 9, 2],
      ['Leg', 0.8, 11, 2],
      ['Costume', 6, 6, 1],
    ]);
  });
  it('makes the doll in six steps, builds it in five, folds the costume in four', () => {
    expect(DOLL_MAKE_STEPS).toHaveLength(6);
    expect(DOLL_BUILD_STEPS).toHaveLength(5);
    expect(COSTUME_STEPS).toHaveLength(4);
  });
  it('folds the arms at three joints', () => expect(ARM_FOLDS.map(f => f.en)).toEqual(['Shoulder', 'Elbow', 'Wrist']));
});

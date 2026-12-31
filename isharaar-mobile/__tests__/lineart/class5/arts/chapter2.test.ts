import { describeChapter } from '../../_support/chapterChecks';
import { PRIMARY, SECONDARY_OF, WHEEL6 } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { CHAPTER_2, COOL, SEASONS, SHADOW_DAY, SPACES, STEM_WAYS, WARM } from '@/lineart/lessons/class5/arts/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 5 arts chapter 2 pictures', () => {
  it('lets climber stems curve, twist, spiral and loop (page 14)', () => expect(STEM_WAYS.map(w => w.en)).toEqual(['Curve', 'Twist', 'Spiral', 'Loop']));
  it('has red, blue and yellow as the primary colours (page 16)', () => expect([...PRIMARY]).toEqual(['red', 'blue', 'yellow']));
  it('makes each secondary colour from two different primaries and seats it between them on the wheel', () => {
    Object.entries(SECONDARY_OF).forEach(([s, [a, b]]) => {
      expect(PRIMARY).toContain(a);
      expect(PRIMARY).toContain(b);
      const i = WHEEL6.indexOf(s as (typeof WHEEL6)[number]);
      const around = [WHEEL6[(i + 5) % 6], WHEEL6[(i + 1) % 6]];
      expect(around.sort()).toEqual([a, b].sort());
    });
  });
  it('splits the six colours into three warm and three cool (page 17)', () => {
    expect(new Set([...WARM, ...COOL]).size).toBe(6);
    expect(WARM).toEqual(['red', 'yellow', 'orange']);
  });
  it('names three spaces nearest first, and the four seasons of page 19', () => {
    expect(SPACES.map(s => s.name.en)).toEqual(['Foreground', 'Middle ground', 'Background']);
    expect(SEASONS).toHaveLength(4);
  });
  it('draws the midday shadow as the shortest', () => {
    const shortest = [...SHADOW_DAY].sort((a, b) => a.length - b.length)[0];
    expect(shortest?.time.en).toBe('Midday');
  });
});

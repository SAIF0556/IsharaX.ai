import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_10, CONFUSING, KHUSHI_LIST, SEE_THROUGH, SPOON_WORDS, STATE_NAMES, TEN_OBJECTS } from '@/lineart/lessons/class3/evs/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 3 evs chapter 10 pictures', () => {
  it("Khushi's list has wood, metal, glass and plastic; glass comes mostly from sand", () => {
    expect(KHUSHI_LIST.map(r => r.material.en)).toEqual(['Wood', 'Metal', 'Glass', 'Plastic']);
    expect(KHUSHI_LIST[0]?.source.en).toBe('Trees');
    expect(KHUSHI_LIST[2]?.source.en).toBe('Mostly sand');
  });

  it('transparent spectacles, translucent paper lamp shade, opaque plate', () => {
    expect(SEE_THROUGH.map(s => [s.word.en, s.example.en])).toEqual([
      ['Transparent', 'Glass in spectacles'],
      ['Translucent', 'Paper lamp shade'],
      ['Opaque', 'A plate'],
    ]);
  });

  it('a metal spoon is smooth, shiny and cold', () => {
    expect(SPOON_WORDS.map(w => w.en)).toEqual(['Smooth', 'Shiny', 'Cold to touch']);
  });

  it('the ten objects split into 5 solids, 3 liquids and 2 gases', () => {
    expect(TEN_OBJECTS).toHaveLength(10);
    const count = (s: string) => TEN_OBJECTS.filter(o => o.state === s).length;
    expect([count('solid'), count('liquid'), count('gas')]).toEqual([5, 3, 2]);
    expect(TEN_OBJECTS.find(o => o.name.en === 'Steam')?.state).toBe('gas');
    expect(STATE_NAMES.liquid.hi).toBe('द्रव');
  });

  it('sand, sponge and clay can confuse', () => {
    expect(CONFUSING.map(c => c.en)).toEqual(['Sand', 'Sponge', 'Clay']);
  });
});

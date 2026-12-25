import { describeChapter } from '../../_support/chapterChecks';
import { BOATS, CHAPTER_7, FOIL, SPINNERS, SPINNING_THINGS, SPINS } from '@/lineart/lessons/class4/evs/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 4 evs chapter 7 pictures', () => {
  it('coins and bangles spin; an eraser does not; the centred spinner spins', () => {
    expect(SPINS.yes.map(s => s.en)).toEqual(['Coin', 'Bangle']);
    expect(SPINS.no.map(s => s.en)).toEqual(['Eraser']);
    expect(SPINNERS.map(s => s.spins)).toEqual([true, false]);
  });

  it('spinning things around us include the charkha and the lattu', () => {
    expect(SPINNING_THINGS.map(s => s.en)).toEqual(['Ceiling fan', "Potter's wheel", 'Charkha', 'Lattu']);
  });

  it('foil floats spread out or as a cup and sinks as a ball', () => {
    expect(FOIL.map(f => `${f.shape.en}:${f.floats}`)).toEqual(['Spread out:true', 'Pressed into a ball:false', 'Cup shape:true']);
    expect(BOATS.map(b => b.en)).toEqual(['Ice-cream sticks', 'Coconut shell', 'Walnut shells']);
  });
});

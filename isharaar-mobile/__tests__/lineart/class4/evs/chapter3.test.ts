import { describeChapter } from '../../_support/chapterChecks';
import { BEAKS, CHAPTER_3, INSECT, INSECT_LEGS, LEMON_LEAF, SAFETY_RULES, TRAIL, WATER_MOVES, WEB, WEB_LINKS } from '@/lineart/lessons/class4/evs/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 4 evs chapter 3 pictures', () => {
  it('the trail is at Pachmarhi, Madhya Pradesh, with Abha Didi', () => {
    expect([TRAIL.place.en, TRAIL.state.en, TRAIL.guide.en]).toEqual(['Pachmarhi', 'Madhya Pradesh', 'Abha Didi']);
  });

  it('there are eight safety rules, starting with being careful', () => {
    expect(SAFETY_RULES).toHaveLength(8);
    expect(SAFETY_RULES[0]?.en).toBe('Be careful in a new place');
    expect(SAFETY_RULES[2]?.en).toBe('Do not feed animals');
  });

  it('beaks: eagle catches prey, sunbird drinks nectar, sparrow cracks seeds', () => {
    expect(BEAKS.map(b => `${b.bird.en}:${b.beak}`)).toEqual(['Eagle:hook', 'Sunbird:long', 'Sparrow:short']);
  });

  it('water animals move as the book table says', () => {
    expect(WATER_MOVES.map(w => `${w.animal.en}:${w.move.en}`)).toEqual(['Fish:Swims', 'Crab:Walks', 'Frog:Jumps']);
  });

  it('an insect has 3 pairs of legs (6 legs) and 1 pair of feelers', () => {
    expect(INSECT.legPairs).toBe(3);
    expect(INSECT_LEGS).toBe(6);
    expect(INSECT.antennaPairs).toBe(1);
  });

  it('the lemon leaf is green, oval and smooth with a strong smell', () => {
    expect([LEMON_LEAF.colour.en, LEMON_LEAF.shape.en, LEMON_LEAF.texture.en, LEMON_LEAF.other.en]).toEqual(['Green', 'Oval', 'Smooth', 'Strong smell']);
  });

  it('every web link joins two real cards', () => {
    WEB_LINKS.forEach(([a, b]) => {
      expect(WEB[a]).toBeDefined();
      expect(WEB[b]).toBeDefined();
    });
  });
});

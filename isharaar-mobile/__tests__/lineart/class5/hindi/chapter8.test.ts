import { describeChapter } from '../../_support/chapterChecks';
import {
  BEEL_BIRDS,
  CHAPTER_8,
  DEER_KINDS,
  GROUPS,
  HERD_BABIES,
  LOOK_ALIKE,
  NATIONAL_PARKS_IN_INDIA,
  ONE_WORD,
  PARKS,
  PHUMDI_BIGGEST_KM2,
  parkOf,
} from '@/lineart/lessons/class5/hindi/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 5 hindi chapter 8 pictures', () => {
  it('keeps the letter’s animals: four kinds of deer, four birds at the बील, five or six baby elephants', () => {
    expect(DEER_KINDS).toHaveLength(4);
    expect(BEEL_BIRDS).toEqual(['पेलिकन', 'सारस', 'बगुला', 'कलहोन']);
    expect(HERD_BABIES).toEqual([5, 6]);
  });

  it('matches the page 93 map and the page 94 count of national parks', () => {
    expect(PARKS).toHaveLength(9);
    expect(parkOf('काजीरंगा').state).toBe('असम');
    expect(parkOf('पेरियार').state).toBe('केरल');
    expect(parkOf('सुंदरबन').state).toBe('पश्चिम बंगाल');
    expect(parkOf('जिम कॉर्बेट').state).toBe('उत्तराखंड');
    expect(NATIONAL_PARKS_IN_INDIA).toBe(106);
    expect(PHUMDI_BIGGEST_KM2).toBe(40);
  });

  it('has the book’s group words, one-word pairs and look-alike words', () => {
    expect(GROUPS.map(g => g.word)).toEqual(['झुंड', 'छत्ता', 'गुच्छा', 'गट्ठर', 'रेवड़', 'भीड़', 'कक्षा']);
    expect(ONE_WORD.find(o => o.phrase === 'घास खाने वाला')?.word).toBe('शाकाहारी');
    expect(ONE_WORD.find(o => o.phrase === 'बड़ा भाई')?.word).toBe('अग्रज');
    LOOK_ALIKE.forEach(l => {
      expect(l.pair[l.answer]).toBeDefined();
      expect(l.hi.split('___')).toHaveLength(2);
    });
  });
});

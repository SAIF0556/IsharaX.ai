import { describeChapter } from '../../_support/chapterChecks';
import { BHUPALI_COUNT, BHUPALI_SKIPS, CHAPTER_10, COMPOSERS, phraseFor, TALAS, TEEN_TAAL } from '@/lineart/lessons/class4/arts/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 4 arts chapter 10 pictures', () => {
  it('has Raga Bhupali use five swaras and leave out Ma and Ni (page 105)', () => {
    expect(BHUPALI_COUNT).toBe(5);
    expect(BHUPALI_SKIPS).toEqual([3, 6]);
  });
  it('counts 4 beats in Eka tala, 6 in Rupaka and 16 in Teen Taal (pages 102 to 105)', () => {
    expect(TALAS.eka.beats).toBe(4);
    expect(TALAS.rupaka.beats).toBe(6);
    expect(TALAS.teen.beats).toBe(TEEN_TAAL.matras);
  });
  it('splits Teen Taal into 4 vibhags with claps on 1, 5, 13 and the wave on 9 (page 105)', () => {
    expect(TEEN_TAAL.matras).toBe(16);
    expect(TEEN_TAAL.vibhags).toBe(4);
    expect(TEEN_TAAL.bols).toHaveLength(16);
    expect(TEEN_TAAL.tali).toEqual([1, 5, 13]);
    expect(TEEN_TAAL.khali).toEqual([9]);
    expect(Object.keys(TEEN_TAAL.marks).map(Number)).toEqual([1, 5, 9, 13]);
  });
  it('fits ta ka dhi mi to Eka tala and ta ki ta to Rupaka tala (page 104)', () => {
    expect(phraseFor(4).join(' ')).toBe('ta ka dhi mi');
    expect(phraseFor(6).join(' ')).toBe('ta ki ta');
  });
  it('keeps the composers’ years as the book prints them (pages 102 and 103)', () => {
    expect(COMPOSERS.dikshitar.died - COMPOSERS.dikshitar.born).toBe(60);
    expect(COMPOSERS.purandara.died - COMPOSERS.purandara.born).toBe(94);
  });
});

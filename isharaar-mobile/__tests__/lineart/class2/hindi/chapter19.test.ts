import { describeChapter } from '../../_support/chapterChecks';
import { BALL_PARTS, CHAPTER_19, GAME_THINGS, GAMES_PLAYED } from '@/lineart/lessons/class2/hindi/ch19';

describeChapter(CHAPTER_19);

describe('the facts behind the class 2 hindi chapter 19 pictures', () => {
  it('keeps the games in the story’s order', () => {
    // Pages 87-88: rope, hide and seek, gilli-danda, then cricket.
    expect(GAMES_PLAYED).toEqual(['रस्सी कूद', 'छुपन-छुपाई', 'गिल्ली-डंडा', 'क्रिकेट']);
  });

  it('makes the ball from what Babli collected', () => {
    // Page 88: cloth, paper and foil, tied with twine.
    expect(BALL_PARTS).toEqual(['कपड़े', 'कागज़', 'पन्नी', 'सुतली']);
  });

  it('matches the book’s five games', () => {
    // Page 92: badminton, gilli-danda, marbles, cricket, football.
    expect(GAME_THINGS.map(([game]) => game).sort()).toEqual(['कंचा', 'क्रिकेट', 'गिल्ली-डंडा', 'फुटबॉल', 'बैडमिंटन'].sort());
  });
});

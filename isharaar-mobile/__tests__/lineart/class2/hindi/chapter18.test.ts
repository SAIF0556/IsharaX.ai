import { describeChapter } from '../../_support/chapterChecks';
import { partsWithLetter } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { CHAPTER_18, DID_NOT_HELP, NOT_TRA, RIDDLES, SAFETY, TRA, TRA_WORDS, WHO_DID } from '@/lineart/lessons/class2/hindi/ch18';

describeChapter(CHAPTER_18);

describe('the facts behind the class 2 hindi chapter 18 pictures', () => {
  it('keeps the story’s animals and who did what', () => {
    // Pages 78-80: seven animals heard but none came; the hunter spread the net; the mouse came running.
    expect(DID_NOT_HELP).toEqual(['हाथी', 'भालू', 'हिरण', 'खरगोश', 'लोमड़ी', 'बंदर', 'अजगर']);
    expect(DID_NOT_HELP).not.toContain(WHO_DID.cameRunning);
    expect(WHO_DID).toEqual({ walkedProudly: 'शेर', liftedPaw: 'शेर', spreadNet: 'शिकारी', cameRunning: 'चूहा' });
  });

  it('splits the book’s word list by त्र', () => {
    // Page 81: पत्र, पात्र, त्रिकोण, त्रिशूल, वस्त्र have त्र; दोस्त, कमल, मक्खी, अचार do not.
    TRA_WORDS.forEach(w => expect(partsWithLetter(w, TRA).length).toBeGreaterThan(0));
    NOT_TRA.forEach(w => expect(partsWithLetter(w, TRA)).toHaveLength(0));
    expect(TRA_WORDS.length + NOT_TRA.length).toBe(9);
  });

  it('keeps the riddles’ answers and the safety examples', () => {
    // Pages 82-83.
    expect(RIDDLES).toEqual(['पतंग', 'आसमान', 'चारपाई']);
    expect(SAFETY.map(s => s.safe)).toEqual([true, false, false]);
  });
});

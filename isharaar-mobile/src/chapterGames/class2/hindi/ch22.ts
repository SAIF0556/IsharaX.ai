/**
 * Chapter games for Class 2 Hindi, chapter 22: Four Directions (चार दिशाएँ). Book: Sarangi, bhsr122.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch22-`. Test: __tests__/chapterGames/class2/hindi/ch22.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { childFromAbove } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { DIRECTIONS, LAND_WORDS, ROW, SKY_WORDS, fromLeft, fromRight } from '@/lineart/lessons/class2/hindi/ch22';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

/** A child from above facing the sun on the right; one hand marked. */
const mapScene = (hand: 'left' | 'right') =>
  picture(d => {
    thing(d, 'sun', { at: [270, 110], size: 18 });
    glyph(d, childFromAbove, { at: [150, 110], size: 60 });
    d.circle(hand === 'left' ? [150, 53] : [150, 167], 12, { role: 'accent', stroke: 3 });
  });

export const CHAPTER_22_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 22,
  topicId: 'class2.hindi.22',
  games: [
    {
      id: 'c2-hindi-ch22-quiz',
      kind: 'quiz',
      title: bi('Which direction?', 'कौन-सी दिशा?'),
      intro: bi('Face the rising sun and choose.', 'उगते सूरज की ओर मुँह करो और चुनो।'),
      rounds: [
        {
          question: bi('The child faces the rising sun. What is in front?', 'बच्चा उगते सूरज की ओर है। सामने कौन-सी दिशा?'),
          options: words(['पश्चिम', 'पूरब', 'उत्तर']),
          answer: 1,
          why: bi('The sun rises in the east, पूरब.', 'सूरज पूरब में उगता है।'),
          scene: picture(d => {
            person(d, { at: [110, 196], pose: 'stand', look: 'girl', height: 110 });
            thing(d, 'sun', { at: [260, 150], size: 22 });
            ground(d);
          }),
        },
        { question: bi('What is behind your back?', 'पीठ के पीछे कौन-सी दिशा है?'), options: words(['पश्चिम', 'दक्षिण', 'पूरब']), answer: 0, why: bi('East in front, so west behind.', 'सामने पूरब, पीछे पश्चिम।') },
        { question: bi('The marked hand is the left hand. It points to…', 'घेरे वाला बायाँ हाथ है। यह किस ओर है?'), options: words(['दक्षिण', 'पश्चिम', 'उत्तर']), answer: 2, why: bi('Left hand: north, उत्तर.', 'बायाँ हाथ उत्तर की ओर।'), scene: mapScene('left') },
        { question: bi('The marked hand is the right hand. It points to…', 'घेरे वाला दायाँ हाथ है। यह किस ओर है?'), options: words(['दक्षिण', 'उत्तर', 'पूरब']), answer: 0, why: bi('Right hand: south, दक्षिण.', 'दायाँ हाथ दक्षिण की ओर।'), scene: mapScene('right') },
        { question: bi('How many directions are there?', 'दिशाएँ कितनी होती हैं?'), options: [2, DIRECTIONS.length, 6].map(n => hi(String(n))), answer: 1, why: bi('East, west, north, south.', 'पूरब, पश्चिम, उत्तर, दक्षिण।') },
        { question: bi('Where does the sun go down in the evening?', 'शाम को सूरज कहाँ डूबता है?'), options: words(['पूरब में', 'पश्चिम में']), answer: 1, why: bi('It sets in the west.', 'सूरज पश्चिम में डूबता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch22-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The sun rises in the east (पूरब).', 'सूरज पूरब में उगता है।'), isTrue: true, why: bi('Face it, and east is in front.', 'उसकी ओर मुँह करो, सामने पूरब।') },
        { statement: bi('Facing the rising sun, west is in front of you.', 'उगते सूरज की ओर मुँह हो तो सामने पश्चिम है।'), isTrue: false, why: bi('West is behind your back.', 'पश्चिम पीठ के पीछे है।') },
        { statement: bi('Facing the rising sun, north is at your left hand.', 'उगते सूरज की ओर मुँह हो तो बाएँ हाथ की ओर उत्तर है।'), isTrue: true, why: bi('Left hand north, right hand south.', 'बायाँ उत्तर, दायाँ दक्षिण।') },
        { statement: bi('There are three directions.', 'दिशाएँ तीन होती हैं।'), isTrue: false, why: bi('There are four.', 'दिशाएँ चार होती हैं।') },
        { statement: bi(`In a line of ${ROW}, number 1 from the left is number ${ROW} from the right.`, `${ROW} की कतार में बाएँ से पहला, दाएँ से ${ROW} नंबर पर है।`), isTrue: fromRight(0) === ROW, why: bi('Count it from the other end.', 'दूसरी ओर से गिनकर देखो।') },
      ],
    },
    {
      id: 'c2-hindi-ch22-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Facing the rising sun: where is it?', 'उगते सूरज की ओर मुँह हो तो कहाँ?'),
          pairs: [
            { left: hi('पूरब'), right: bi('in front', 'सामने') },
            { left: hi('पश्चिम'), right: bi('behind', 'पीछे') },
            { left: hi('उत्तर'), right: bi('left hand', 'बायाँ हाथ') },
            { left: hi('दक्षिण'), right: bi('right hand', 'दायाँ हाथ') },
          ],
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('दिशा'), right: bi('a direction', 'ओर, तरफ़') },
            { left: hi('सामने'), right: bi('in front', 'आगे की ओर') },
            { left: hi('पीठ'), right: bi('your back', 'शरीर का पिछला भाग') },
          ],
        },
        {
          prompt: bi('Opposites', 'उल्टी दिशाएँ'),
          pairs: [
            { left: hi('पूरब'), right: hi('पश्चिम') },
            { left: hi('उत्तर'), right: hi('दक्षिण') },
            { left: hi('बायाँ'), right: hi('दायाँ') },
            { left: hi('आगे'), right: hi('पीछे') },
          ],
        },
        {
          prompt: bi('The sun’s day', 'सूरज का दिन'),
          pairs: [
            { left: hi('सुबह'), right: bi('rises in the east', 'पूरब में उगता') },
            { left: hi('शाम'), right: bi('sets in the west', 'पश्चिम में डूबता') },
            { left: hi('रात'), right: bi('cannot be seen', 'नहीं दिखता') },
          ],
        },
        {
          prompt: bi('Number from the left and from the right', 'बाएँ से नंबर, दाएँ से नंबर'),
          pairs: [0, 1, 2].map(i => ({ left: hi(`${fromLeft(i)}`), right: hi(`${fromRight(i)}`) })),
          why: bi(`In a line of ${ROW}, the two numbers add up to ${ROW + 1}.`, `${ROW} की कतार में दोनों नंबर मिलकर ${ROW + 1} होते हैं।`),
        },
      ],
    },
    {
      id: 'c2-hindi-ch22-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('The directions as the poem lists them', 'कविता के क्रम में दिशाएँ'), items: words(DIRECTIONS), why: bi('पूरब, पश्चिम, उत्तर, दक्षिण.', 'पूरब, पश्चिम, उत्तर, दक्षिण।') },
        { prompt: bi('Make the word पश्चिम.', 'शब्द बनाओ: पश्चिम'), items: words(akshars('पश्चिम')), why: bi('प + श्चि + म = पश्चिम.', 'प + श्चि + म = पश्चिम।') },
        { prompt: bi('Make the word दक्षिण.', 'शब्द बनाओ: दक्षिण'), items: words(akshars('दक्षिण')), why: bi('द + क्षि + ण = दक्षिण.', 'द + क्षि + ण = दक्षिण।') },
        { prompt: bi('Make the word उत्तर.', 'शब्द बनाओ: उत्तर'), items: words(akshars('उत्तर')), why: bi('उ + त्त + र = उत्तर.', 'उ + त्त + र = उत्तर।') },
        {
          prompt: bi('The sun through the day', 'दिन भर सूरज'),
          items: [bi('Morning: rises', 'सुबह: उगता'), bi('Noon: high up', 'दोपहर: ऊपर'), bi('Evening: sets', 'शाम: डूबता')],
          why: bi('It rises in the east and sets in the west.', 'पूरब में उगता, पश्चिम में डूबता।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch22-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('In the sky or on the land?', 'आकाश में या धरती पर?'), bins: [bi('Sky', 'आकाश'), bi('Land', 'धरती')], items: sorted([[SKY_WORDS[1], 0], [LAND_WORDS[0], 1], [SKY_WORDS[2], 0], [LAND_WORDS[3], 1], ['सूरज', 0], ['शेर', 1]]) },
        { prompt: bi('In the sky or on the land?', 'आकाश में या धरती पर?'), bins: [bi('Sky', 'आकाश'), bi('Land', 'धरती')], items: sorted([['चाँद', 0], [LAND_WORDS[1], 1], ['तारे', 0], [LAND_WORDS[2], 1], ['पेड़', 1]]) },
        { prompt: bi('A direction or not?', 'दिशा है या नहीं?'), bins: [bi('Direction', 'दिशा'), bi('Not', 'नहीं')], items: sorted([['पूरब', 0], ['सूरज', 1], ['उत्तर', 0], ['बादल', 1], ['दक्षिण', 0], ['हाथी', 1]]) },
        { prompt: bi('Facing the sun: front or back, or a hand?', 'सामने-पीछे या हाथ की ओर?'), bins: [bi('Front or back', 'सामने या पीछे'), bi('At a hand', 'हाथ की ओर')], items: sorted([['पूरब', 0], ['उत्तर', 1], ['पश्चिम', 0], ['दक्षिण', 1]]) },
        { prompt: bi('Animal or not?', 'जानवर है या नहीं?'), bins: [bi('Animal', 'जानवर'), bi('Not', 'नहीं')], items: sorted([['शेर', 0], ['ओले', 1], ['लोमड़ी', 0], ['जंगल', 1], ['हाथी', 0]]) },
      ],
    },
    {
      id: 'c2-hindi-ch22-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('सूरज ___ में उगता है।', 'सूरज ___ में उगता है।'), options: words(['पूरब', 'पश्चिम', 'दक्षिण']), answer: 0, why: bi('It rises in the east.', 'सूरज पूरब में उगता है।') },
        { sentence: bi('पीठ के पीछे ___ है।', 'पीठ के पीछे ___ है।'), options: words(['उत्तर', 'पश्चिम']), answer: 1, why: bi('West is behind you.', 'पीछे पश्चिम है।') },
        { sentence: bi('बाएँ हाथ की ओर ___ है।', 'बाएँ हाथ की ओर ___ है।'), options: words(['दक्षिण', 'पूरब', 'उत्तर']), answer: 2, why: bi('Left hand: north.', 'बायाँ हाथ उत्तर की ओर।') },
        { sentence: bi('दाएँ हाथ की ओर ___ है।', 'दाएँ हाथ की ओर ___ है।'), options: words(['दक्षिण', 'पश्चिम', 'उत्तर']), answer: 0, why: bi('Right hand: south.', 'दायाँ हाथ दक्षिण की ओर।') },
        { sentence: bi('दिशाएँ ___ होती हैं।', 'दिशाएँ ___ होती हैं।'), options: words(['दो', 'चार', 'छह']), answer: 1, why: bi('There are four directions.', 'दिशाएँ चार होती हैं।') },
      ],
    },
  ],
};

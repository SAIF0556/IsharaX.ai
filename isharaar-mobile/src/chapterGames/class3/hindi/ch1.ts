/**
 * Chapter games for Class 3 Hindi, chapter 1: Learn (सीखो). Book: Veena, chve101.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch1-`. Test: __tests__/chapterGames/class3/hindi/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { bentTree, rat, smoke, vineTree } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { firstLetter, hasLetter, hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { ANIMAL_RIDDLE, CAUSATIVE, MEANINGS, PA_WORDS, RA, RA_RHA_PAIRS, RHA, SA_WORDS, SWEET_RIDDLE, lessonOf } from '@/lineart/lessons/class3/hindi/ch1';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 1,
  topicId: 'class3.hindi.1',
  games: [
    {
      id: 'c3-hindi-ch1-poem-quiz',
      kind: 'quiz',
      title: bi('What does the poem teach?', 'कविता क्या सिखाती है?'),
      intro: bi('Look at the picture. Choose what the poem says we learn from it.', 'चित्र देखो। कविता के अनुसार इससे क्या सीखते हैं, चुनो।'),
      rounds: [
        {
          question: bi('What do we learn from these flowers?', 'इन फूलों से क्या सीखें?'),
          options: [hi(lessonOf('फूल')), hi('शीश झुकाना'), hi('आगे बढ़ना')],
          answer: 0,
          why: bi('Open flowers look as if they smile: learn हँसना.', 'खिले फूल मुस्कुराते-से लगते हैं, इसलिए हँसना सीखें।'),
          scene: picture(d => {
            [100, 160, 220].forEach(x => thing(d, 'flower', { at: [x, 140], size: 30 }));
            ground(d);
          }),
        },
        {
          question: bi('What do we learn from a tree with bent branches?', 'झुकी डालियों वाले पेड़ से क्या सीखें?'),
          options: [hi(lessonOf('तरु')), hi('हँसना'), hi('ऊँचे चढ़ना')],
          answer: 0,
          why: bi('Branches full of fruit bend low: be polite, bow your head.', 'फलों से लदी डालियाँ झुकती हैं: विनम्र रहो, सिर झुकाओ।'),
          scene: picture(d => {
            glyph(d, bentTree, { at: [160, 196], size: 80, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What do we learn from the sun?', 'सूरज से क्या सीखें?'),
          options: [hi('जगना और जगाना'), hi('अँधेरा दूर करना'), hi('मिलना और मिलाना')],
          answer: 0,
          why: bi('The morning sun wakes everyone up.', 'सुबह का सूरज सबको जगा देता है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('What do we learn from this creeper (लता)?', 'इस लता से क्या सीखें?'),
          options: [hi('सबको गले लगाना'), hi('गीत गाना'), hi('शीश झुकाना')],
          answer: 0,
          why: bi('The creeper holds the tree like a hug: love everyone.', 'लता पेड़ से लिपटी रहती है: सबको गले लगाओ।'),
          scene: picture(d => {
            glyph(d, vineTree, { at: [160, 196], size: 80, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What do we learn from smoke?', 'धुएँ से क्या सीखें?'),
          options: [hi('ऊँचे चढ़ना'), hi('नीचे गिरना'), hi('हँसना')],
          answer: 0,
          why: bi('Smoke always rises: aim high.', 'धुआँ सदा ऊपर उठता है: ऊँचा उठो।'),
          scene: picture(d => {
            glyph(d, smoke, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('The poem says: learn to sing from a भौंरा. What is a भौंरा?', 'कविता कहती है: भौंरों से गाना सीखो। भौंरा क्या है?'),
          options: [bi('A big bee', 'एक बड़ा कीड़ा, मधुमक्खी जैसा'), bi('A bird', 'एक चिड़िया'), bi('A flower', 'एक फूल')],
          answer: 0,
          why: bi('A भौंरा is a big black bee that visits flowers.', 'भौंरा काले रंग का बड़ा कीड़ा है जो फूलों पर मँडराता है।'),
          scene: picture(d => {
            glyph(d, bee, { at: [160, 110], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: the poem', 'सही या गलत: कविता'),
      rounds: [
        { statement: bi('The poem says: learn to wake others from the sun.', 'कविता कहती है: सूरज से जगाना सीखो।'), isTrue: true, why: bi('The sun’s rays wake everyone in the morning.', 'सूरज की किरणें सुबह सबको जगाती हैं।') },
        { statement: bi('A lamp teaches us to make things dark.', 'दीपक हमें अँधेरा करना सिखाता है।'), isTrue: false, why: bi('A lamp takes the dark away (हरना).', 'दीपक अँधेरा दूर करता है।') },
        { statement: bi('Milk and water teach us to mix and get along.', 'दूध और पानी मिलना और मिलाना सिखाते हैं।'), isTrue: true, why: bi('They mix into one.', 'दोनों घुल-मिलकर एक हो जाते हैं।') },
        { statement: bi('A stream of water teaches us to stop and go back.', 'जलधारा हमें रुकना और पीछे जाना सिखाती है।'), isTrue: false, why: bi('A stream always flows forward: keep going ahead.', 'जलधारा सदा आगे बहती है: आगे बढ़ते रहो।') },
        { statement: bi('The earth looks after every living thing.', 'पृथ्वी हर प्राणी की सेवा करती है।'), isTrue: true, why: bi('It gives food, water and a home to all.', 'धरती सबको भोजन, पानी और घर देती है।') },
        { statement: bi('शीश means foot.', 'शीश का अर्थ है पैर।'), isTrue: false, why: bi('शीश means सिर (head).', 'शीश का अर्थ है सिर।') },
        { statement: bi('The poem is by श्रीनाथ सिंह.', 'यह कविता श्रीनाथ सिंह की है।'), isTrue: true, why: bi('His name is at the end of the poem.', 'कविता के अंत में उनका नाम लिखा है।') },
      ],
    },
    {
      id: 'c3-hindi-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Who teaches what? (the book’s matching task)', 'किससे क्या सीखें? मिलाओ।'),
          pairs: (['सूरज', 'फूल', 'दीपक', 'तरु', 'जलधारा'] as const).map(w => ({ left: hi(w), right: hi(lessonOf(w)) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: MEANINGS.map(([w, m]) => ({ left: hi(w), right: hi(m) })),
        },
        {
          prompt: bi('Myself → someone else: match the pairs.', 'खुद करना → दूसरे से करवाना: मिलाओ।'),
          pairs: CAUSATIVE.map(([own, other]) => ({ left: hi(own), right: hi(other) })),
          why: bi('The second word means making someone else do it.', 'दूसरा शब्द बताता है कि हम किसी और से वह काम करवाते हैं।'),
        },
        {
          prompt: bi('Who teaches what? Match more.', 'किससे क्या सीखें? और मिलाओ।'),
          pairs: (['लता', 'धुआँ', 'पृथ्वी', 'दूध-पानी'] as const).map(w => ({ left: hi(w), right: hi(lessonOf(w)) })),
        },
        {
          prompt: bi('Match the word with what it shows.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('उड़ना'), right: bi('a bird in the sky', 'आसमान में चिड़िया') },
            { left: hi('पढ़ना'), right: bi('a child with a book', 'किताब के साथ बच्चा') },
            { left: hi('चढ़ाई'), right: bi('going up a hill', 'पहाड़ पर ऊपर जाना') },
            { left: hi('बड़ा'), right: bi('not small', 'जो छोटा नहीं') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch1-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को छाँटो'),
      intro: bi('Put each word in the right box.', 'हर शब्द को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Poem words: which letter do they begin with?', 'कविता के शब्द: पहला वर्ण कौन-सा है?'),
          bins: [hi('स'), hi('प')],
          items: byRule([...SA_WORDS, ...PA_WORDS], w => firstLetter(w) === 'स'),
        },
        {
          prompt: bi('More words: which letter do they begin with?', 'और शब्द: पहला वर्ण कौन-सा है?'),
          bins: [hi('स'), hi('प')],
          items: byRule(['सेब', 'पतंग', 'साँप', 'पंखा', 'सात', 'पत्ता'], w => firstLetter(w) === 'स'),
          why: bi('Look only at the first letter of each word.', 'हर शब्द का केवल पहला वर्ण देखो।'),
        },
        {
          prompt: bi(`Which has ${RA}, and which has ${RHA}?`, `किसमें ${RA} है और किसमें ${RHA}?`),
          bins: [hi(RA), hi(RHA)],
          items: byRule(RA_RHA_PAIRS.slice(0, 3).flat(), w => hasLetter(w, RA)),
          why: bi(`${RHA} has one more small curl at the bottom than ${RA}.`, `${RHA} के नीचे ${RA} से एक घुमाव ज़्यादा है।`),
        },
        {
          prompt: bi(`More words: ${RA} or ${RHA}?`, `और शब्द: ${RA} या ${RHA}?`),
          bins: [hi(RA), hi(RHA)],
          items: byRule(RA_RHA_PAIRS.slice(3).flat(), w => hasLetter(w, RA)),
        },
        {
          prompt: bi('Do I do it, or do I make someone else do it?', 'काम मैं खुद करता हूँ या किसी और से करवाता हूँ?'),
          bins: [bi('I do it', 'खुद करना'), bi('Someone else does it', 'दूसरे से करवाना')],
          items: [
            { text: hi('हँसना'), bin: 0 },
            { text: hi('हँसाना'), bin: 1 },
            { text: hi('जगना'), bin: 0 },
            { text: hi('जगाना'), bin: 1 },
            { text: hi('पीना'), bin: 0 },
            { text: hi('पिलाना'), bin: 1 },
          ],
          why: bi('हँसाना, जगाना, पिलाना: someone else laughs, wakes, drinks.', 'हँसाना, जगाना, पिलाना में काम कोई और करता है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('From flowers, learn ___.', 'फूलों से सीखो ___।'),
          options: [hi('हँसना'), hi('रोना'), hi('सोना')],
          answer: 0,
          why: bi('Open flowers seem to smile.', 'खिले फूल मुस्कुराते-से लगते हैं।'),
        },
        {
          sentence: bi('A lamp takes away the ___.', 'दीपक ___ दूर करता है।'),
          options: [hi('अँधेरा'), hi('उजाला'), hi('पानी')],
          answer: 0,
          why: bi('A lamp gives light, so the dark goes away.', 'दीपक रोशनी देता है, तो अँधेरा चला जाता है।'),
        },
        {
          sentence: bi('माँ ___ food to the baby. (makes the baby eat)', 'माँ बच्चे को खाना ___ है।'),
          options: [hi('खिलाती'), hi('खाती'), hi('हँसती')],
          answer: 0,
          why: bi('माँ makes someone else eat: खिलाना.', 'माँ किसी और को खिलाती है, इसलिए खिलाती।'),
        },
        {
          sentence: bi('I ___ a book. (read)', 'मैं किताब ___ हूँ।'),
          options: [hi('पढ़ता'), hi('पड़ता'), hi('उड़ता')],
          answer: 0,
          why: bi(`To read is पढ़ना, with ${RHA}.`, `पढ़ना में ${RHA} आता है।`),
        },
        {
          sentence: bi('तरु means ___.', 'तरु का अर्थ है ___।'),
          options: [hi('पेड़'), hi('फूल'), hi('हवा')],
          answer: 0,
          why: bi('तरु is another word for पेड़ (tree).', 'तरु पेड़ का ही दूसरा नाम है।'),
        },
        {
          sentence: bi(`${SWEET_RIDDLE.flower} + ${SWEET_RIDDLE.fruit} = ___`, `${SWEET_RIDDLE.flower} + ${SWEET_RIDDLE.fruit} = ___`),
          options: [hi(SWEET_RIDDLE.answer), hi('जलेबी'), hi('लड्डू')],
          answer: 0,
          why: bi('The flower and the fruit together name the sweet.', 'फूल और फल के नाम मिलकर मिठाई का नाम बनता है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch1-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Who comes first in the poem?', 'कविता में पहले कौन आता है?'),
          items: [hi('फूल'), hi('तरु'), hi('दूध-पानी'), hi('सूरज')],
          why: bi('The poem starts with flowers and then the tree.', 'कविता फूलों से शुरू होती है, फिर पेड़ आता है।'),
        },
        {
          prompt: bi('And at the end of the poem?', 'और कविता के आखिर में?'),
          items: [hi('दीपक'), hi('पृथ्वी'), hi('जलधारा'), hi('धुआँ')],
          why: bi('The poem ends with smoke rising high.', 'कविता धुएँ पर खत्म होती है।'),
        },
        {
          prompt: bi('Make a sentence: the sun wakes everyone.', 'वाक्य बनाओ: सूरज सबको जगाता है।'),
          items: [hi('सूरज'), hi('सबको'), hi('जगाता'), hi('है')],
        },
        {
          prompt: bi('Make a sentence: the lamp takes the dark away.', 'वाक्य बनाओ: दीपक अँधेरा दूर करता है।'),
          items: [hi('दीपक'), hi('अँधेरा'), hi('दूर'), hi('करता'), hi('है')],
        },
        {
          prompt: bi('Put the day in order.', 'दिन को क्रम में लगाओ।'),
          items: [bi('The sun rises', 'सूरज उगता है'), bi('Everyone wakes up', 'सब जागते हैं'), bi('Night comes', 'रात होती है'), bi('The lamp is lit', 'दीपक जलता है')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch1-riddle-quiz',
      kind: 'quiz',
      title: bi('Riddles', 'बूझो तो जानें'),
      intro: bi('Read the clues. Choose the answer.', 'संकेत पढ़ो। उत्तर चुनो।'),
      rounds: [
        {
          question: bi('A tail with no hair. Awake all night. Lives in a hole. Who is it?', 'बिना बाल की पूँछ, रात भर जागे, बिल में रहे। कौन है?'),
          options: [hi(ANIMAL_RIDDLE), hi('बिल्ली'), hi('कुत्ता')],
          answer: 0,
          why: bi('A rat has a bare tail and lives in a hole.', 'चूहे की पूँछ पर बाल नहीं होते और वह बिल में रहता है।'),
          scene: picture(d => {
            glyph(d, rat, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Which sweet is a flower name and a fruit name together?', 'किस मिठाई के नाम में एक फूल और एक फल है?'),
          options: [hi(SWEET_RIDDLE.answer), hi('रसगुल्ला'), hi('बर्फ़ी')],
          answer: 0,
          why: bi(`${SWEET_RIDDLE.flower} is a flower and ${SWEET_RIDDLE.fruit} is a fruit.`, `${SWEET_RIDDLE.flower} फूल है और ${SWEET_RIDDLE.fruit} फल।`),
        },
        {
          question: bi('What does the rat in the riddle cut?', 'पहेली वाला चूहा क्या काटता है?'),
          options: [bi('Paper and cloth', 'कागज़ और कपड़े'), bi('Stones', 'पत्थर'), bi('Iron', 'लोहा')],
          answer: 0,
          why: bi('The riddle says it cuts paper and cloth.', 'पहेली में लिखा है कि वह कागज़ और कपड़े काटता है।'),
        },
        {
          question: bi('Where does the rat sleep?', 'चूहा कहाँ सोता है?'),
          options: [bi('In a hole under the ground', 'ज़मीन के नीचे बिल में'), bi('On a tree', 'पेड़ पर'), bi('In water', 'पानी में')],
          answer: 0,
          why: bi('Its home is a hole under the ground.', 'उसका घर ज़मीन के नीचे बिल है।'),
        },
        {
          question: bi('When is the rat in the riddle awake?', 'पहेली वाला चूहा कब जागता है?'),
          options: [bi('All night', 'रात भर'), bi('Only at noon', 'सिर्फ़ दोपहर में'), bi('Never', 'कभी नहीं')],
          answer: 0,
          why: bi('Everyone sleeps, but it stays awake all night.', 'सब सोते हैं, पर वह रात भर जागता है।'),
        },
      ],
    },
  ],
};

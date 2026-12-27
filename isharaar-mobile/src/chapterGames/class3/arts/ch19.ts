/**
 * Chapter games for Class 3 Arts, chapter 19: Activities (गतिविधियाँ). Book: Bansuri – I, cebu119.pdf / chbu119.pdf.
 * Game ids start with `c3-arts-ch19-`. Test: __tests__/chapterGames/class3/arts/ch19.test.ts.
 * The games practise the focus activity (counting balls ring by ring), making stories from pictures in any order,
 * and look back over the five acts of theatre this year.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ACTS, ballRings, CARD_NAME, FOCUS_STEPS, RING_TOTAL, RINGS } from '@/lineart/lessons/class3/arts/ch19';

const rings = (counts: readonly number[], highlight?: number) => picture(d => ballRings(d, [160, 120], counts, 100, 0.2, { highlight }));
const n = (k: number) => same(String(k));
const act = (i: number) => ACTS[i]?.name ?? same('?');

export const CHAPTER_19_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 19,
  topicId: 'class3.arts.19',
  games: [
    {
      id: 'c3-arts-ch19-count-the-balls',
      kind: 'quiz',
      title: bi('Focus: count the balls', 'ध्यान से: गेंदें गिनो'),
      intro: bi('Count carefully, one ring at a time. Count the thick ring the arrow points to.', 'ध्यान से गिनो, एक बार में एक गोला। तीर वाला मोटा गोला गिनो।'),
      rounds: [
        { question: bi('How many balls on the ring the arrow points to?', 'तीर वाले गोले पर कितनी गेंदें?'), options: [n(4), n(6), n(5)], answer: 1, why: bi('The outer ring has 6 balls.', 'बाहरी गोले पर 6 गेंदें हैं।'), scene: rings([6, 4, 2], 0) },
        { question: bi('How many balls on the ring the arrow points to?', 'तीर वाले गोले पर कितनी गेंदें?'), options: [n(3), n(2), n(4)], answer: 0, why: bi('The middle ring has 3 balls.', 'बीच के गोले पर 3 गेंदें हैं।'), scene: rings([5, 3, 4], 1) },
        { question: bi('How many balls on the ring the arrow points to?', 'तीर वाले गोले पर कितनी गेंदें?'), options: [n(1), n(3), n(2)], answer: 2, why: bi('The inner ring has 2 balls.', 'अंदर के गोले पर 2 गेंदें हैं।'), scene: rings([4, 3, 2], 2) },
        { question: bi('How many balls in all?', 'कुल कितनी गेंदें?'), options: [n(7), n(9), n(8)], answer: 1, why: bi('4 + 3 + 2 = 9.', '4 + 3 + 2 = 9।'), scene: rings([4, 3, 2]) },
        { question: bi('How many balls in all?', 'कुल कितनी गेंदें?'), options: [n(RING_TOTAL), n(RING_TOTAL - 1), n(RING_TOTAL + 2)], answer: 0, why: bi(`${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}.`, `${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}।`), scene: rings(RINGS) },
        { question: bi('How many balls in all?', 'कुल कितनी गेंदें?'), options: [n(6), n(5), n(7)], answer: 2, why: bi('4 + 3 = 7.', '4 + 3 = 7।'), scene: rings([4, 3]) },
      ],
    },
    {
      id: 'c3-arts-ch19-true-false',
      kind: 'true_false',
      title: bi('True or false: activities', 'सही या गलत: गतिविधियाँ'),
      rounds: [
        { statement: bi('You can use the story pictures in any order.', 'कहानी के चित्र किसी भी क्रम में ले सकते हो।'), isTrue: true, why: bi('Each order can make a new story.', 'हर क्रम नई कहानी बना सकता है।') },
        { statement: bi('In the focus activity you start from the inner circle.', 'एकाग्रता गतिविधि में अंदर के गोले से शुरू करते हो।'), isTrue: false, why: bi('Start from the outer circle.', 'बाहरी गोले से शुरू करो।') },
        { statement: bi('Counting ring by ring and counting all together should give the same number.', 'गोले-गोले गिनना और सब एक साथ गिनना एक ही संख्या देना चाहिए।'), isTrue: true, why: bi('If not, count again slowly.', 'न आए तो फिर धीरे गिनो।') },
        { statement: bi('Vidushaka says some theatre ideas are wrong.', 'विदूषक कहता है कुछ विचार गलत होते हैं।'), isTrue: false, why: bi('He says every idea is wonderful.', 'वह कहता है हर विचार बढ़िया है।') },
        { statement: bi('This year had five acts of theatre.', 'इस साल रंगमंच के पाँच अभिनय थे।'), isTrue: true, why: bi('Explore, Imagine, Create, Look around, Activities.', 'पता लगाना, कल्पना, सृजन, आस-पास देखना, गतिविधियाँ।') },
        { statement: bi('Your story should copy a friend’s story.', 'तुम्हारी कहानी मित्र की कहानी की नकल हो।'), isTrue: false, why: bi('Make it creative and your own.', 'उसे रचनात्मक और अपनी बनाओ।') },
      ],
    },
    {
      id: 'c3-arts-ch19-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the act number to its name.', 'अभिनय की संख्या को नाम से मिलाओ।'),
          pairs: ACTS.map(a => ({ left: bi(`Act ${a.act}`, `अभिनय ${a.act}`), right: a.name })),
          why: bi('Five acts, one for each theatre chapter.', 'पाँच अभिनय, हर रंगमंच अध्याय का एक।'),
        },
        {
          prompt: bi('Match the act to what you did in it.', 'अभिनय को उसमें किए काम से मिलाओ।'),
          pairs: [
            { left: act(0), right: bi('Talk without words', 'बिना शब्दों के बात') },
            { left: act(1), right: bi('Turn a pen into a comb', 'कलम को कंघी बनाना') },
            { left: act(2), right: bi('Role plays in pairs', 'जोड़ी में भूमिका') },
            { left: act(3), right: bi('Observe a milkman', 'दूधवाले का अवलोकन') },
          ],
          why: bi('Each act built a new theatre skill.', 'हर अभिनय ने नया कौशल सिखाया।'),
        },
        {
          prompt: bi('Match the ring to its count in our picture.', 'हमारे चित्र में गोले को गिनती से मिलाओ।'),
          pairs: [
            { left: bi('Outer ring', 'बाहरी गोला'), right: n(RINGS[0]) },
            { left: bi('Middle ring', 'बीच का गोला'), right: n(RINGS[1]) },
            { left: bi('Inner ring', 'अंदर का गोला'), right: n(RINGS[2]) },
            { left: bi('All together', 'सब एक साथ'), right: n(RING_TOTAL) },
          ],
          why: bi(`${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}.`, `${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}।`),
        },
        {
          prompt: bi('Match the story card to an idea for it.', 'कहानी कार्ड को उसके विचार से मिलाओ।'),
          pairs: [
            { left: CARD_NAME.rainbow, right: bi('A bridge of colours', 'रंगों का पुल') },
            { left: CARD_NAME.trees, right: bi('A forest to hide in', 'छिपने का जंगल') },
            { left: CARD_NAME.creature, right: bi('A new friend from far away', 'दूर से आया नया दोस्त') },
            { left: CARD_NAME.fish, right: bi('A ride across the sea', 'समुद्र की सवारी') },
          ],
          why: bi('These are only ideas. Yours can be different!', 'ये बस विचार हैं। तुम्हारे अलग हो सकते हैं!'),
        },
        {
          prompt: bi('Match the goodbye word to its meaning.', 'विदाई के शब्द को अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Namaste', 'नमस्ते'), right: bi('A greeting with joined hands', 'जुड़े हाथों से अभिवादन') },
            { left: bi('Have fun', 'मज़े करो'), right: bi('Enjoy what you do', 'जो करो उसका आनंद लो') },
            { left: bi('Next year', 'अगला साल'), right: bi('New stories and journeys', 'नई कहानियाँ और यात्राएँ') },
          ],
          why: bi('Vidushaka says goodbye until next year.', 'विदूषक अगले साल तक विदा लेता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch19-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Story activity or focus activity?', 'कहानी गतिविधि या एकाग्रता गतिविधि?'),
          bins: [bi('Story', 'कहानी'), bi('Focus', 'एकाग्रता')],
          items: [
            { text: bi('Join four pictures', 'चार चित्र जोड़ो'), bin: 0 },
            { text: bi('Count each ring', 'हर गोला गिनो'), bin: 1 },
            { text: bi('Name your creature', 'जीव को नाम दो'), bin: 0 },
            { text: bi('Add the numbers', 'संख्याएँ जोड़ो'), bin: 1 },
            { text: bi('Act it for friends', 'मित्रों के लिए अभिनय'), bin: 0 },
            { text: bi('Compare your total', 'कुल संख्या मिलाओ'), bin: 1 },
          ],
          why: bi('One builds a story; the other trains your focus.', 'एक कहानी बनाता है; दूसरा ध्यान बढ़ाता है।'),
        },
        {
          prompt: bi('More than 5 balls, or 5 or fewer?', '5 से अधिक गेंदें, या 5 या कम?'),
          bins: [bi('5 or fewer', '5 या कम'), bi('More than 5', '5 से अधिक')],
          items: [
            { text: n(3), bin: 0 },
            { text: n(9), bin: 1 },
            { text: n(5), bin: 0 },
            { text: n(RING_TOTAL), bin: 1 },
            { text: n(4), bin: 0 },
            { text: n(7), bin: 1 },
          ],
          why: bi('5 itself goes with “5 or fewer”.', '5 स्वयं “5 या कम” में जाता है।'),
        },
        {
          prompt: bi('Early acts or later acts?', 'शुरुआती अभिनय या बाद के?'),
          bins: [bi('Acts 1–2', 'अभिनय 1–2'), bi('Acts 3–4', 'अभिनय 3–4')],
          items: [
            { text: bi('Magic pit objects', 'जादुई गड्ढे की चीज़ें'), bin: 0 },
            { text: bi('Police and thief', 'पुलिस और चोर'), bin: 1 },
            { text: bi('Speedy steps', 'तीव्र कदम'), bin: 0 },
            { text: bi('Observe a shopkeeper', 'दुकानदार का अवलोकन'), bin: 1 },
            { text: bi('A pen as a comb', 'कलम कंघी बनी'), bin: 0 },
            { text: bi('Group story of a crow', 'कौए की समूह कहानी'), bin: 1 },
          ],
          why: bi('Acts 1–2 used no words; Acts 3–4 added words and observing.', 'अभिनय 1–2 बिना शब्द; 3–4 में शब्द और अवलोकन।'),
        },
        {
          prompt: bi('Does it help you focus?', 'क्या यह ध्यान लगाने में मदद करता है?'),
          bins: [bi('Helps', 'मदद करता है'), bi('Does not help', 'मदद नहीं करता')],
          items: [
            { text: bi('Point at each ball', 'हर गेंद पर उँगली रखो'), bin: 0 },
            { text: bi('Rush and guess', 'जल्दी में अनुमान'), bin: 1 },
            { text: bi('One ring at a time', 'एक बार में एक गोला'), bin: 0 },
            { text: bi('Look away while counting', 'गिनते समय दूसरी ओर देखना'), bin: 1 },
            { text: bi('Count again to check', 'जाँचने को फिर गिनो'), bin: 0 },
          ],
          why: bi('Slow, careful counting keeps your focus.', 'धीमी, सावधान गिनती ध्यान बनाए रखती है।'),
        },
        {
          prompt: bi('Is it a story picture or a counting picture?', 'यह कहानी का चित्र है या गिनती का?'),
          bins: [bi('Story picture', 'कहानी चित्र'), bi('Counting picture', 'गिनती चित्र')],
          items: [
            { text: CARD_NAME.rainbow, bin: 0 },
            { text: bi('Rings of balls', 'गेंदों के गोले'), bin: 1 },
            { text: CARD_NAME.fish, bin: 0 },
            { text: CARD_NAME.creature, bin: 0 },
            { text: bi('Balls on a circle', 'गोले पर गेंदें'), bin: 1 },
          ],
          why: bi('Story cards spark ideas; rings are for counting.', 'कहानी कार्ड विचार देते हैं; गोले गिनती के लिए।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch19-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Do the focus activity in order.', 'एकाग्रता गतिविधि क्रम से करो।'), items: [...FOCUS_STEPS], why: bi('Count each ring, add, count all, compare.', 'हर गोला गिनो, जोड़ो, सब गिनो, मिलाओ।') },
        { prompt: bi('Put the five acts in order.', 'पाँचों अभिनय क्रम से लगाओ।'), items: ACTS.map(a => a.name), why: bi('Explore, Imagine, Create, Look around, Activities.', 'पता लगाना, कल्पना, सृजन, आस-पास देखना, गतिविधियाँ।') },
        { prompt: bi('Count the rings from the outside in.', 'गोले बाहर से अंदर की ओर गिनो।'), items: [bi('Outer ring', 'बाहरी गोला'), bi('Middle ring', 'बीच का गोला'), bi('Inner ring', 'अंदर का गोला')], why: bi('Always start from the outer circle.', 'हमेशा बाहरी गोले से शुरू करो।') },
        {
          prompt: bi('Make a picture story. Put the steps in order.', 'चित्र-कहानी बनाओ। कदम क्रम से लगाओ।'),
          items: [bi('Look at the pictures', 'चित्र देखो'), bi('Choose an order', 'क्रम चुनो'), bi('Write or draw it', 'लिखो या बनाओ'), bi('Act it for friends', 'मित्रों के लिए अभिनय')],
          why: bi('Look, choose, write, then act.', 'देखो, चुनो, लिखो, फिर अभिनय।'),
        },
        { prompt: bi('Smallest number first.', 'सबसे छोटी संख्या पहले।'), items: [n(RINGS[2]), n(RINGS[1]), n(RINGS[0]), n(RING_TOTAL)], why: bi(`${RINGS[2]}, ${RINGS[1]}, ${RINGS[0]}, then the total ${RING_TOTAL}.`, `${RINGS[2]}, ${RINGS[1]}, ${RINGS[0]}, फिर कुल ${RING_TOTAL}।`) },
      ],
    },
    {
      id: 'c3-arts-ch19-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Start counting from the ___ circle.', 'गिनती ___ गोले से शुरू करो।'), options: [bi('inner', 'अंदर के'), bi('outer', 'बाहरी'), bi('middle', 'बीच के')], answer: 1, why: bi('The steps say outer first.', 'निर्देश कहते हैं बाहरी पहले।') },
        { sentence: bi(`${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ___`, `${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ___`), options: [n(RING_TOTAL - 1), n(RING_TOTAL), n(RING_TOTAL + 1)], answer: 1, why: bi(`The total is ${RING_TOTAL}.`, `कुल ${RING_TOTAL} है।`) },
        { sentence: bi('You can use the pictures in ___ order.', 'चित्र ___ क्रम में ले सकते हो।'), options: [bi('any', 'किसी भी'), bi('only one', 'केवल एक'), bi('no', 'कोई नहीं')], answer: 0, why: bi('A new order can make a new story.', 'नया क्रम नई कहानी बना सकता है।') },
        { sentence: bi('In theatre there are no ___ answers.', 'रंगमंच में कोई ___ उत्तर नहीं होते।'), options: [bi('new', 'नए'), bi('wrong', 'गलत'), bi('funny', 'मज़ेदार')], answer: 1, why: bi('Every idea counts.', 'हर विचार मायने रखता है।') },
        { sentence: bi('This year’s theatre had ___ acts.', 'इस साल के रंगमंच में ___ अभिनय थे।'), options: [n(3), n(5), n(10)], answer: 1, why: bi('Acts 1 to 5, chapters 15 to 19.', 'अभिनय 1 से 5, अध्याय 15 से 19।') },
      ],
    },
  ],
};

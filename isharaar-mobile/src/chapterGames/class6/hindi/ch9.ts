/**
 * Chapter games for Class 6 Hindi, chapter 9: Mother, I Did Not Eat the Butter (मैया मैं नहिं माखन खायो).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch9-`.
 * Test: __tests__/chapterGames/class6/hindi/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { chheeka, lab, matka } from '@/lineart/gen/hindi/ch8-kit';

type Pair = { left: ReturnType<typeof bi>; right: ReturnType<typeof bi> };
const pair = (l: [string, string], r: [string, string]): Pair => ({ left: bi(l[0], l[1]), right: bi(r[0], r[1]) });

/** The book's word list: a word of the pad and its meaning. */
const WORDS: Pair[] = [
  pair(['Jasoda', 'जसोदा'], ['Krishna’s mother who raised him', 'श्रीकृष्ण की माँ, जिन्होंने उन्हें पाला']),
  pair(['Pahar', 'पहर'], ['A unit of time, 3 hours', 'समय की इकाई, 3 घंटे']),
  pair(['Lakuti kamariya', 'लकुटि कमरिया'], ['Stick and a small blanket', 'लाठी और छोटा कंबल']),
  pair(['Bansivat', 'बंसीवट'], ['A banyan tree where Krishna called cows', 'वट वृक्ष, जहाँ कृष्ण गायें बुलाते थे']),
  pair(['Madhuban', 'मधुबन'], ['A forest near the Yamuna', 'यमुना किनारे का एक वन']),
  pair(['Chheeko', 'छीको'], ['A hanging rope net for pots', 'लटका हुआ रस्सियों का जाल']),
  pair(['Mata', 'माता'], ['Mother, who gave birth', 'जन्म देने वाली माँ']),
  pair(['Gwal-bal', 'ग्वाल-बाल'], ['Children of cow-herders, friends', 'गाय पालने वालों के बच्चे, साथी']),
  pair(['Jiya', 'जिय'], ['Mind', 'मन']),
  pair(['Pathayo', 'पठायो'], ['Sent away', 'भेज दिया']),
  pair(['Bihansi', 'बिहँसि'], ['Smiled', 'मुसकाई']),
  pair(['Bahiyan', 'बहियन'], ['Arms', 'बाँह']),
];
const pick = (idx: number[]): Pair[] => idx.map(i => WORDS[i] as Pair);
const MATCH_PROMPT = bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।');

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 9,
  topicId: 'class6.hindi.9',
  games: [
    {
      id: 'hindi-ch9-who-quiz',
      kind: 'quiz',
      title: bi('Who said it? Quiz', 'किसने कहा? प्रश्नोत्तरी'),
      intro: bi('Read each question and choose one answer.', 'हर प्रश्न पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who says “मैया मैं नहिं माखन खायो”?', 'किसने कहा “मैया मैं नहिं माखन खायो”?'),
          options: [bi('Krishna', 'कृष्ण'), bi('Yashoda', 'यशोदा'), bi('A friend', 'एक मित्र')],
          answer: 0,
          why: bi('Krishna tells his mother he did not eat it.', 'कृष्ण माँ से कहते हैं कि उन्होंने माखन नहीं खाया।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [90, 196], pose: 'say', look: 'boy', height: 85 });
            person(d, { at: [230, 196], pose: 'stand', look: 'woman', height: 120, facing: 'left' });
            glyph(d, matka, { at: [285, 180], size: 14 });
          }),
        },
        {
          question: bi('Who wrote this pad?', 'यह पद किसने लिखा?'),
          options: [bi('Surdas', 'सूरदास'), bi('Premchand', 'प्रेमचंद'), bi('Jaya Mehta', 'जया मेहता')],
          answer: 0,
          why: bi('The pad is by Surdas, in Braj bhasha.', 'यह पद सूरदास का है, ब्रजभाषा में।'),
        },
        {
          question: bi('What was Krishna doing before his mother came?', 'माँ के आने से पहले श्रीकृष्ण क्या कर रहे थे?'),
          options: [bi('Grazing the cows', 'गाय चरा रहे थे'), bi('Eating butter', 'माखन खा रहे थे'), bi('Playing with friends', 'मित्रों के संग खेल रहे थे')],
          answer: 0,
          why: bi('He had been sent behind the cows at dawn.', 'उन्हें सुबह गायों के पीछे भेजा गया था।'),
        },
        {
          question: bi('Why can Krishna not reach the chheeka?', 'कृष्ण छीके तक क्यों नहीं पहुँच सकते?'),
          options: [bi('His arms are small', 'उनकी बाँहें छोटी हैं'), bi('It is locked', 'उसमें ताला है'), bi('It is far away', 'वह बहुत दूर है')],
          answer: 0,
          why: bi('He says he is a small boy with short arms.', 'वे कहते हैं कि वे छोटे बालक हैं, बाँहें छोटी हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, chheeka, { at: [225, 100], size: 50 });
            d.line([170, 32], [280, 32], { stroke: 3 });
            person(d, { at: [100, 196], pose: 'armsUp', look: 'boy', height: 76 });
          }),
        },
        {
          question: bi('Who put butter on Krishna’s mouth?', 'कृष्ण के मुख पर माखन किसने लपेट दिया?'),
          options: [bi('The gwal-bal friends', 'ग्वाल-बाल साथियों ने'), bi('Yashoda', 'यशोदा ने'), bi('Surdas', 'सूरदास ने')],
          answer: 0,
          why: bi('Krishna says his friends did it by force.', 'कृष्ण कहते हैं कि साथियों ने ज़बरदस्ती किया।'),
        },
        {
          question: bi('What does Krishna give back to his mother?', 'कृष्ण माँ को क्या लौटाते हैं?'),
          options: [bi('Stick and blanket', 'लाठी और कंबल'), bi('The butter pot', 'माखन का मटका'), bi('A flute', 'बाँसुरी')],
          answer: 0,
          why: bi('“लकुटि कमरिया” means stick and blanket.', '‘लकुटि कमरिया’ का अर्थ लाठी और कंबल है।'),
          scene: picture(d => {
            d.line([120, 60], [170, 170], { stroke: 5 });
            d.poly([[190, 100], [250, 100], [250, 165], [190, 165]], { role: 'accent', stroke: 3 });
            lab(d, [150, 200], bi('Stick and blanket', 'लकुटि और कमरिया'));
          }),
        },
      ],
    },
    {
      id: 'hindi-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: the pad', 'सही या गलत: पद'),
      rounds: [
        { statement: bi('Surdas wrote in Braj bhasha.', 'सूरदास ने ब्रजभाषा में रचना की।'), isTrue: true, why: bi('His poems are in Braj bhasha.', 'उनकी रचनाएँ ब्रजभाषा में हैं।') },
        { statement: bi('Krishna says he ate all the butter.', 'कृष्ण कहते हैं कि उन्होंने सारा माखन खाया।'), isTrue: false, why: bi('He says: I did not eat the butter.', 'वे कहते हैं: मैंने माखन नहीं खाया।') },
        { statement: bi('One pahar is three hours.', 'एक पहर तीन घंटे का होता है।'), isTrue: true, why: bi('A day has 8 pahars of 3 hours.', 'दिन में 3 घंटे के 8 पहर होते हैं।') },
        { statement: bi('The poem says Krishna came home at dawn.', 'पद में कृष्ण भोर में घर आए।'), isTrue: false, why: bi('He came home in the evening, at “साँझ”.', 'वे शाम को, ‘साँझ’ में, घर आए।') },
        { statement: bi('The last line has the poet’s name.', 'अंतिम पंक्ति में कवि का नाम है।'), isTrue: true, why: bi('The line begins with “सूरदास”.', 'पंक्ति ‘सूरदास’ से शुरू होती है।') },
        { statement: bi('Yashoda hugs Krishna at the end.', 'अंत में यशोदा कृष्ण को गले लगाती हैं।'), isTrue: true, why: bi('She smiles and holds him close.', 'वे हँसकर उन्हें गले लगाती हैं।') },
        { statement: bi('A chheeka is kept on the floor.', 'छीका ज़मीन पर रखा जाता है।'), isTrue: false, why: bi('It hangs from a high place.', 'वह ऊँची जगह से लटकता है।') },
      ],
    },
    {
      id: 'hindi-ch9-word-match',
      kind: 'match',
      title: bi('Word and meaning', 'शब्द और अर्थ'),
      rounds: [
        { prompt: MATCH_PROMPT, pairs: pick([0, 1, 2, 3]) },
        { prompt: MATCH_PROMPT, pairs: pick([4, 5, 6, 7]) },
        { prompt: MATCH_PROMPT, pairs: pick([8, 9, 10, 11]) },
        { prompt: MATCH_PROMPT, pairs: pick([1, 5, 9, 10, 2]) },
        { prompt: MATCH_PROMPT, pairs: pick([0, 4, 7, 11]) },
      ],
    },
    {
      id: 'hindi-ch9-order',
      kind: 'order',
      title: bi('First, next, last', 'पहले, फिर, अंत में'),
      rounds: [
        {
          prompt: bi('Krishna’s day, in order.', 'कृष्ण का दिन क्रम से लगाओ।'),
          items: [bi('Sent to Madhuban at dawn', 'सुबह मधुबन भेजा गया'), bi('Wanders at Bansivat', 'बंसीवट में भटका'), bi('Comes home at evening', 'साँझ को घर आया')],
          why: bi('Morning comes before evening.', 'सुबह के बाद शाम आती है।'),
        },
        {
          prompt: bi('Milk to ghee, in order.', 'दूध से घी बनने का क्रम लगाओ।'),
          items: [bi('Milk', 'दूध'), bi('Curd', 'दही'), bi('Butter', 'मक्खन'), bi('Ghee', 'घी')],
          why: bi('Milk gives curd, curd gives butter, butter gives ghee.', 'दूध से दही, दही से मक्खन, मक्खन से घी।'),
        },
        {
          prompt: bi('Krishna’s talk, in order.', 'कृष्ण की बातें क्रम से लगाओ।'),
          items: [bi('“I did not eat the butter”', '“मैंने माखन नहीं खाया”'), bi('“My arms are short”', '“मेरी बाँहें छोटी हैं”'), bi('“Friends smeared my face”', '“साथियों ने मुँह पर लपेटा”'), bi('“Take back your stick and blanket”', '“अपनी लाठी-कंबल ले लो”')],
          why: bi('The pad moves from denial to giving back.', 'पद इनकार से शुरू होकर लौटाने पर खत्म होता है।'),
        },
        {
          prompt: bi('Parts of a day, in order.', 'दिन के भाग क्रम से लगाओ।'),
          items: [bi('Bhor (dawn)', 'भोर'), bi('Dopahar (noon)', 'दोपहर'), bi('Sanjh (evening)', 'साँझ')],
          why: bi('Dawn, then noon, then evening.', 'पहले भोर, फिर दोपहर, फिर साँझ।'),
        },
        {
          prompt: bi('The end of the pad, in order.', 'पद का अंत क्रम से लगाओ।'),
          items: [bi('Krishna gives back stick and blanket', 'कृष्ण लाठी-कंबल लौटाते हैं'), bi('Yashoda smiles', 'यशोदा मुसकाती हैं'), bi('Yashoda hugs him', 'यशोदा गले लगाती हैं')],
          why: bi('She smiles first and then hugs him.', 'पहले वे मुसकाती हैं, फिर गले लगाती हैं।'),
        },
      ],
    },
    {
      id: 'hindi-ch9-old-or-new',
      kind: 'sort',
      title: bi('Braj word or today’s word?', 'ब्रज का रूप या आज का रूप?'),
      rounds: [
        { a: [['नहिं', 0], ['छोटा', 1], ['कछु', 0], ['पीछे', 1]] },
        { a: [['छोटो', 0], ['कुछ', 1], ['पाछे', 0], ['नहीं', 1]] },
        { a: [['लै', 0], ['भोली', 1], ['भोरी', 0], ['पड़े', 1], ['परे', 0]] },
        { a: [['कछु', 0], ['ले', 1], ['नहिं', 0], ['छोटा', 1]] },
        { a: [['पाछे', 0], ['नहीं', 1], ['लै', 0], ['कुछ', 1]] },
      ].map(r => ({
        prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
        bins: [bi('Pad (Braj)', 'पद का रूप'), bi('Today', 'आज का रूप')],
        items: r.a.map(([w, bin]) => ({ text: bi(w as string, w as string), bin: bin as number })),
      })),
    },
    {
      id: 'hindi-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Surdas wrote in ___ bhasha.', 'सूरदास ने ___ में रचना की।'), options: [bi('Braj', 'ब्रजभाषा'), bi('Sanskrit', 'संस्कृत'), bi('Urdu', 'उर्दू')], answer: 0, why: bi('Surdas wrote in Braj bhasha.', 'सूरदास की रचनाएँ ब्रजभाषा में हैं।') },
        { sentence: bi('The last sounds of the lines match: this is called ___.', 'पंक्तियों के अंतिम शब्दों की ध्वनि मिलती है: इसे ___ कहते हैं।'), options: [bi('rhyme (tuk)', 'तुक'), bi('proverb', 'कहावत'), bi('riddle', 'पहेली')], answer: 0, why: bi('Matching end sounds are called tuk.', 'अंत की एक-सी ध्वनि को तुक कहते हैं।') },
        { sentence: bi('One pahar is ___ hours.', 'एक पहर ___ घंटे का होता है।'), options: [bi('3', '3'), bi('2', '2'), bi('6', '6')], answer: 0, why: bi('8 pahars make 24 hours.', '8 पहर मिलकर 24 घंटे होते हैं।') },
        { sentence: bi('“भोरी” means ___.', '‘भोरी’ का अर्थ है ___।'), options: [bi('bholi, simple', 'भोली'), bi('angry', 'गुस्सैल'), bi('clever', 'चतुर')], answer: 0, why: bi('र and ल have changed places.', 'यहाँ र और ल बदल गए हैं।') },
        { sentence: bi('Milk gives curd and curd gives ___.', 'दूध से दही और दही से ___ बनता है।'), options: [bi('butter', 'मक्खन'), bi('sugar', 'चीनी'), bi('paneer only', 'सिर्फ़ पनीर')], answer: 0, why: bi('Butter comes from churned curd.', 'दही को मथने से मक्खन निकलता है।') },
        { sentence: bi('A ___ is a hanging rope net for pots.', 'लटका हुआ रस्सियों का जाल ___ कहलाता है।'), options: [bi('chheeka', 'छीका'), bi('matka', 'मटका'), bi('pahar', 'पहर')], answer: 0, why: bi('A chheeka keeps pots away from cats.', 'छीके में रखी चीज़ें बिल्ली से बची रहती हैं।') },
      ],
    },
  ],
};


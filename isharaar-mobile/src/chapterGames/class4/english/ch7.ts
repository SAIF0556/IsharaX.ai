/**
 * Chapter games for Class 4 English (Santoor), chapter 7: Fit Body, Fit Mind, Fit Nation.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class4/english/kit';
import { ADJ_NOUN, CHILDREN, INDOOR, MEANINGS, OUTDOOR, RHYMES } from '@/lineart/lessons/class4/english/ch7';

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 110], size);
  });

const who = (i: number) => CHILDREN[i]?.[1] ?? '';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 7,
  topicId: 'class4.english.7',
  games: [
    {
      id: 'c4-english-ch7-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: who does what?', 'कविता: कौन क्या करता है?'),
      intro: bi('Think about the children in the poem.', 'कविता के बच्चों के बारे में सोचो।'),
      rounds: [
        { question: bi('Who plays hockey?', 'हॉकी कौन खेलता है?'), options: [same(who(0)), same(who(1)), same(who(3))], answer: 0, why: bi('Active Anant plays hockey.', 'फुर्तीला अनंत हॉकी खेलता है।'), scene: one('hockeyStick', 50) },
        { question: bi('Who practises skating?', 'स्केटिंग का अभ्यास कौन करती है?'), options: [same(who(4)), same(who(1)), same(who(2))], answer: 1, why: bi('Graceful Geeta skates.', 'गीता स्केटिंग करती है।'), scene: one('skate', 40) },
        { question: bi('Who plays a guitar?', 'गिटार कौन बजाता है?'), options: [same(who(2)), same(who(0)), same(who(3))], answer: 0, why: bi('Little Lhamo plays the guitar.', 'छोटा ल्हामो गिटार बजाता है।'), scene: one('guitar', 50) },
        { question: bi('Who wins a cycle race?', 'साइकिल दौड़ कौन जीतती है?'), options: [same(who(1)), same(who(4)), same(who(3))], answer: 2, why: bi('Swift Shabana wins the race.', 'तेज़ शबाना दौड़ जीतती है।'), scene: one('bicycle', 40) },
        { question: bi('Who moves in rhythm?', 'लय में कौन चलती है?'), options: [same(who(4)), same(who(0)), same(who(2))], answer: 0, why: bi('Musical Meena moves in rhythm.', 'संगीत-प्रेमी मीना लय में चलती है।'), scene: one('musicNote', 40) },
        { question: bi('Which instruments are in the poem?', 'कविता में कौन-से वाद्य हैं?'), options: [same('guitar and sitar'), same('drum and flute'), same('tabla and bell')], answer: 0, why: bi('Lhamo plays a guitar; his friend plays a sitar.', 'ल्हामो गिटार, दोस्त सितार।') },
      ],
    },
    {
      id: 'c4-english-ch7-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Adjective and noun', 'विशेषण और संज्ञा'), pairs: ADJ_NOUN.slice(0, 4).map(([a, n]) => ({ left: same(a), right: same(n) })), why: bi('Each adjective tells more about its noun.', 'हर विशेषण अपनी संज्ञा के बारे में बताता है।') },
        { prompt: bi('Quality and name', 'गुण और नाम'), pairs: CHILDREN.slice(0, 4).map(([a, n]) => ({ left: same(a), right: same(n) })), why: bi('The quality starts with the same letter as the name.', 'गुण नाम के पहले अक्षर से शुरू होता है।') },
        { prompt: bi('Rhyming pairs', 'तुकांत जोड़े'), pairs: RHYMES.slice(0, 4).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('Each pair ends alike.', 'हर जोड़े का अंत मिलता-जुलता है।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: MEANINGS.slice(1).map(([w, m]) => ({ left: same(w), right: same(m.split(',')[0] ?? m) })), why: bi('These are words from the box on page 72.', 'ये पेज 72 के बॉक्स के शब्द हैं।') },
        { prompt: bi('Noun that suits the adjective', 'विशेषण के साथ ठीक संज्ञा'), pairs: [{ left: same('red'), right: same('apple') }, { left: same('fierce'), right: same('tiger') }, { left: same('beautiful'), right: same('flower') }, { left: same('juicy'), right: same('mangoes') }], why: bi('Red apple, fierce tiger, beautiful flower, juicy mangoes.', 'लाल सेब, ख़ूँख़ार बाघ, सुंदर फूल, रसीले आम।') },
      ],
    },
    {
      id: 'c4-english-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Indoor or outdoor game?', 'घर का खेल या बाहर का?'), bins: [bi('indoor', 'अंदर'), bi('outdoor', 'बाहर')], items: [...INDOOR.map(t => ({ text: same(t), bin: 0 })), ...OUTDOOR.map(t => ({ text: same(t), bin: 1 }))], why: bi('Chess, carrom and ludo fit on a table; field games are outside.', 'chess, carrom, ludo मेज़ पर; मैदान के खेल बाहर।') },
        { prompt: bi('Has a double letter?', 'दोहरा अक्षर है?'), bins: [bi('double letter', 'दोहरा अक्षर'), bi('no double', 'दोहरा नहीं')], items: [{ text: same('rabbit'), bin: 0 }, { text: same('table'), bin: 1 }, { text: same('village'), bin: 0 }, { text: same('chair'), bin: 1 }, { text: same('spoon'), bin: 0 }, { text: same('mango'), bin: 1 }], why: bi('rabbit (bb), village (ll), spoon (oo).', 'rabbit (bb), village (ll), spoon (oo)।') },
        { prompt: bi('Adjective or noun?', 'विशेषण या संज्ञा?'), bins: [bi('adjective', 'विशेषण'), bi('noun', 'संज्ञा')], items: [{ text: same('blue'), bin: 0 }, { text: same('sky'), bin: 1 }, { text: same('healthy'), bin: 0 }, { text: same('road'), bin: 1 }, { text: same('cheerful'), bin: 0 }, { text: same('children'), bin: 1 }], why: bi('Adjectives describe; nouns name.', 'विशेषण बताते हैं; संज्ञा नाम है।') },
        { prompt: bi('Musical instrument or sport?', 'वाद्य या खेल?'), bins: [bi('instrument', 'वाद्य'), bi('sport', 'खेल')], items: [{ text: same('guitar'), bin: 0 }, { text: same('hockey'), bin: 1 }, { text: same('sitar'), bin: 0 }, { text: same('skating'), bin: 1 }, { text: same('tabla'), bin: 0 }, { text: same('cycle race'), bin: 1 }], why: bi('Guitar, sitar and tabla make music.', 'गिटार, सितार, तबला संगीत के वाद्य हैं।') },
        { prompt: bi('Safe in the no-fire dish?', 'बिना आग का व्यंजन: सुरक्षित?'), bins: [bi('do it', 'करो'), bi('do not', 'मत करो')], items: [{ text: same('wash the fruit'), bin: 0 }, { text: same('use a knife alone'), bin: 1 }, { text: same('ask an adult to cut'), bin: 0 }, { text: same('eat with dirty hands'), bin: 1 }], why: bi('Keep clean, and let an adult cut.', 'साफ़ रहो, और काटना बड़े करें।') },
      ],
    },
    {
      id: 'c4-english-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('Anant plays hockey even on ___ ground.'), options: [same('rocky'), same('juicy'), same('swift')], answer: 0, why: bi('Rocky ground is uneven and stony.', 'rocky = पथरीला।') },
        { sentence: same('Geeta learns from her ___ every day.'), options: [same('mistakes'), same('skates'), same('races')], answer: 0, why: bi('She learns from what she did wrong.', 'वह अपनी गलतियों से सीखती है।') },
        { sentence: same('Lhamo ___ plays the guitar.'), options: [same('proudly'), same('proud'), same('pride')], answer: 0, why: bi('proudly tells how he plays.', 'proudly बताता है कैसे बजाता है।') },
        { sentence: same('Swift Shabana won the race at a fast ___.'), options: [same('pace'), same('face'), same('place')], answer: 0, why: bi('Pace means speed.', 'pace = रफ़्तार।') },
        { sentence: same('The ___ sky is clear today.'), options: [same('blue'), same('pebbled'), same('fierce')], answer: 0, why: bi('A clear sky is blue.', 'साफ़ आसमान नीला होता है।') },
        { sentence: same('A ___ soldier is courageous and bold.'), options: [same('brave'), same('rocky'), same('juicy')], answer: 0, why: bi('Brave means courageous and bold.', 'brave = बहादुर।') },
      ],
    },
    {
      id: 'c4-english-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Meena plays the sitar.'), isTrue: false, why: bi('Lhamo’s friend plays the sitar; Meena moves in rhythm.', 'सितार ल्हामो का दोस्त बजाता है।') },
        { statement: same('Shabana is happy about her fast pace.'), isTrue: true, why: bi('She won the cycle race.', 'वह साइकिल दौड़ जीती।') },
        { statement: same('In "green leaves", green is the adjective.'), isTrue: true, why: bi('green tells more about the leaves.', 'green पत्तों के बारे में बताता है।') },
        { statement: same('Chess is an outdoor game.'), isTrue: false, why: bi('Chess is played indoors on a board.', 'शतरंज अंदर बोर्ड पर खेला जाता है।') },
        { statement: same('The word table has a double letter.'), isTrue: false, why: bi('t-a-b-l-e has no letter twice in a row.', 't-a-b-l-e में कोई अक्षर लगातार दो बार नहीं।') },
        { statement: same('The Paralympic Games are for athletes with disabilities.'), isTrue: true, why: bi('Deaf athletes also have the Deaflympics.', 'बधिर खिलाड़ियों के लिए डेफ़लिंपिक्स भी हैं।') },
      ],
    },
    {
      id: 'c4-english-ch7-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make fruit chaat', 'फ्रूट चाट बनाओ'), items: [same('Wash the fruit.'), same('An adult cuts it.'), same('Add lemon and salt.'), same('Mix and share.')], why: bi('Wash, cut, add, mix.', 'धोओ, काटो, डालो, मिलाओ।') },
        { prompt: bi('Children in the poem, in order', 'कविता में बच्चे, क्रम से'), items: CHILDREN.map(([, n]) => same(n)), why: bi('Anant, Geeta, Lhamo, Shabana, then Meena.', 'अनंत, गीता, ल्हामो, शबाना, फिर मीना।') },
        { prompt: bi('Fit body, fit mind, fit nation', 'स्वस्थ तन, मन, राष्ट्र'), items: [same('Fit body'), same('Fit mind'), same('Fit nation')], why: bi('This is the order in the title.', 'शीर्षक का यही क्रम है।') },
        { prompt: bi('Build a phrase', 'शब्द-समूह बनाओ'), items: [same('a'), same('cheerful'), same('child')], why: bi('Article, adjective, then noun.', 'a, विशेषण, फिर संज्ञा।') },
        { prompt: bi('From a quick look to a full answer', 'जल्दी से पूरा उत्तर'), items: [same('Read the question.'), same('Find the line in the poem.'), same('Write the answer.')], why: bi('Read, find, then write.', 'पढ़ो, ढूँढो, फिर लिखो।') },
      ],
    },
  ],
};

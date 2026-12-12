/**
 * Chapter games for Class 6 Hindi, chapter 1: Motherland (मातृभूमि).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch1-`.
 * Test: __tests__/chapterGames/class6/hindi/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { waves } from '@/lineart/gen/hindi/ch1-kit';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 1,
  topicId: 'class6.hindi.1',
  games: [
    {
      id: 'hindi-ch1-poem-quiz',
      kind: 'quiz',
      title: bi('Poem quiz', 'कविता प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote the poem "Motherland"?', 'कविता "मातृभूमि" किसने लिखी?'),
          options: [bi('Sohanlal Dwivedi', 'सोहनलाल द्विवेदी'), bi('Sudarshan', 'सुदर्शन'), bi('Gopalkrishna Kaul', 'गोपालकृष्ण कौल')],
          answer: 0,
          why: bi('The poet is Sohanlal Dwivedi.', 'इस कविता के कवि सोहनलाल द्विवेदी हैं।'),
        },
        {
          question: bi('Which word in the poem means the sea?', 'कविता में समुद्र के लिए कौन-सा शब्द आया है?'),
          options: [bi('Sindhu', 'सिंधु'), bi('Charan', 'चरण'), bi('Vanshi', 'वंशी'), bi('Gita', 'गीता')],
          answer: 0,
          why: bi('"Sindhu" means the sea.', '"सिंधु" का अर्थ समुद्र है।'),
          scene: picture(d => {
            waves(d, 90, 40, 280, 7, { role: 'primary', stroke: 3 });
            waves(d, 120, 40, 280, 7, { role: 'primary', stroke: 3 });
            waves(d, 150, 40, 280, 7, { role: 'primary', stroke: 3 });
          }),
        },
        {
          question: bi('What stands tall and touches the sky in the poem?', 'कविता में कौन ऊँचा खड़ा होकर आकाश को छूता है?'),
          options: [bi('Himalaya', 'हिमालय'), bi('Sea', 'सिंधु'), bi('Koel', 'कोयल')],
          answer: 0,
          why: bi('The first line says the tall Himalaya.', 'पहली पंक्ति में ऊँचा हिमालय है।'),
          scene: picture(d => {
            thing(d, 'cloud', { at: [90, 50], size: 24 });
            thing(d, 'mountain', { at: [170, 190], size: 90 });
          }),
        },
        {
          question: bi('What did Shri Krishna tell?', 'श्रीकृष्ण ने क्या सुनाया?'),
          options: [bi('the holy Gita', 'पवित्र गीता'), bi('a story of rain', 'बारिश की कहानी'), bi('a song of the koel', 'कोयल का गीत')],
          answer: 0,
          why: bi('The poem says Shri Krishna told the Gita.', 'कविता में श्रीकृष्ण ने गीता सुनाई।'),
        },
        {
          question: bi('Who taught the world kindness?', 'जग को दया किसने सिखाई?'),
          options: [bi('Gautam Buddha', 'गौतम बुद्ध'), bi('Raghupati', 'रघुपति'), bi('Sita', 'सीता')],
          answer: 0,
          why: bi('Gautam taught the world kindness.', 'गौतम बुद्ध ने जग को दया सिखाई।'),
          scene: picture(d => {
            front(d, { at: [160, 196], pose: 'sitCrossed', height: 120 });
            ground(d);
          }),
        },
        {
          question: bi('Who calls out in the thick mango groves?', 'घने आम के बागों में कौन पुकारती है?'),
          options: [bi('the koel', 'कोयल'), bi('the river', 'नदी'), bi('the peacock', 'मोर')],
          answer: 0,
          why: bi('"Amraiyan ghani hain, koyal pukarti hai."', 'कविता में है: अमराइयाँ घनी हैं, कोयल पुकारती है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [90, 196], size: 40 });
            thing(d, 'tree', { at: [230, 196], size: 40 });
            animal(d, 'bird', { at: [160, 140], scale: 0.9 });
          }),
        },
      ],
    },
    {
      id: 'hindi-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: Motherland', 'सही या गलत: मातृभूमि'),
      rounds: [
        { statement: bi('Matribhumi means the land like a mother.', 'मातृभूमि का अर्थ माँ जैसी भूमि है।'), isTrue: true, why: bi('Matri means mother.', 'मातृ का अर्थ माँ है।') },
        { statement: bi('The poem is about a horse called Sultan.', 'यह कविता सुलतान नाम के घोड़े के बारे में है।'), isTrue: false, why: bi('That is the story "Haar ki Jeet". This poem is about India.', 'वह कहानी "हार की जीत" है। यह कविता भारत के बारे में है।') },
        { statement: bi('"Vanshi" means a flute.', '"वंशी" का अर्थ बाँसुरी है।'), isTrue: true, why: bi('Vanshi is the bansuri.', 'वंशी बाँसुरी को कहते हैं।') },
        { statement: bi('"Lahar" means a wave of water.', '"लहर" का अर्थ पानी का हिलोरा है।'), isTrue: true, why: bi('The book gives this meaning.', 'पुस्तक में यही अर्थ दिया है।') },
        { statement: bi('Triveni is a mountain.', 'त्रिवेणी एक पर्वत है।'), isTrue: false, why: bi('Triveni is a stream where three rivers meet.', 'त्रिवेणी तीन नदियों की मिली हुई धारा है।') },
        { statement: bi('"Daya" and "diya" have the same meaning.', '"दया" और "दिया" का अर्थ एक ही है।'), isTrue: false, why: bi('One matra changes the meaning fully.', 'एक मात्रा से अर्थ पूरी तरह बदल जाता है।') },
      ],
    },
    {
      id: 'hindi-ch1-word-match',
      kind: 'match',
      title: bi('Match word and meaning', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Himalaya', 'हिमालय'), right: bi('mountain range in the north', 'उत्तर में फैली पर्वत-माला') },
            { left: bi('Triveni', 'त्रिवेणी'), right: bi('meeting of three rivers', 'तीन नदियों का संगम') },
            { left: bi('Sindhu', 'सिंधु'), right: bi('sea', 'समुद्र') },
            { left: bi('Geeta', 'गीता'), right: bi('an old holy book', 'एक प्राचीन ग्रंथ') },
          ],
          why: bi('These are the meanings given in the book.', 'पुस्तक में यही अर्थ दिए गए हैं।'),
        },
        {
          prompt: bi('Who is who?', 'कौन क्या है?'),
          pairs: [
            { left: bi('Raghupati', 'रघुपति'), right: bi('another name of Shri Ram', 'श्रीराम का एक नाम') },
            { left: bi('Sita', 'सीता'), right: bi('daughter of Janak', 'जनक की पुत्री') },
            { left: bi('Gautam Buddha', 'गौतम बुद्ध'), right: bi('founder of Buddhism', 'बौद्ध धर्म के प्रवर्तक') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('lahar', 'लहर'), right: bi('wave of water', 'पानी का हिलोरा') },
            { left: bi('chhahar', 'छहर'), right: bi('to spread', 'बिखरना, फैलना') },
            { left: bi('malay pavan', 'मलय पवन'), right: bi('sweet-smelling breeze', 'सुगंधित वायु') },
          ],
        },
        {
          prompt: bi('Match the doubled word.', 'दोहरे शब्द का अर्थ मिलाओ।'),
          pairs: [
            { left: bi('pag-pag', 'पग-पग'), right: bi('every step', 'हर कदम पर') },
            { left: bi('ghar-ghar', 'घर-घर'), right: bi('every house', 'हर घर') },
            { left: bi('desh-desh', 'देश-देश'), right: bi('every country', 'हर देश') },
          ],
        },
        {
          prompt: bi('Match the word with the thing it names.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('vanshi', 'वंशी'), right: bi('flute', 'बाँसुरी') },
            { left: bi('janmabhumi', 'जन्मभूमि'), right: bi('land of birth', 'जन्म की भूमि') },
            { left: bi('charan', 'चरण'), right: bi('feet', 'पैर') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The koel ___ in the mango groves.', 'अमराइयों में ___ पुकारती है।'), options: [bi('koel', 'कोयल'), bi('river', 'नदी'), bi('sea', 'सिंधु')], answer: 0, why: bi('The poem says the koel calls.', 'कविता में कोयल पुकारती है।') },
        { sentence: bi('The ___ breeze makes body and mind fresh.', '___ पवन तन-मन सँवारती है।'), options: [bi('Malay', 'मलय'), bi('Himalaya', 'हिमालय')], answer: 0, why: bi('It is the Malay breeze.', 'यह मलय पवन है।') },
        { sentence: bi('Many ___ fall from the hills.', 'पहाड़ियों में अनेक ___ झरते हैं।'), options: [bi('waterfalls', 'झरने'), bi('birds', 'पक्षी'), bi('clouds', 'बादल')], answer: 0, why: bi('Jharne are waterfalls.', 'झरने पहाड़ से गिरने वाले पानी की धाराएँ हैं।') },
        { sentence: bi('Birds ___ in the bushes.', 'चिड़ियाँ झाड़ियों में ___ रही हैं।'), options: [bi('chirp', 'चहक'), bi('sleep', 'सो'), bi('swim', 'तैर')], answer: 0, why: bi('"Chidiyan chahak rahi hain."', 'कविता में है: चिड़ियाँ चहक रही हैं।') },
        { sentence: bi('The word "pag pag" means every ___.', '"पग पग" का अर्थ है हर ___।'), options: [bi('step', 'कदम'), bi('house', 'घर'), bi('river', 'नदी')], answer: 0, why: bi('Pag means step.', 'पग का अर्थ कदम है।') },
      ],
    },
    {
      id: 'hindi-ch1-order',
      kind: 'order',
      title: bi('Order of the poem', 'कविता का क्रम'),
      rounds: [
        {
          prompt: bi('Put what the poem shows in order.', 'कविता में जो आता है उसे क्रम से लगाओ।'),
          items: [bi('Himalaya and the sea', 'हिमालय और सिंधु'), bi('Rivers and waves', 'नदियाँ और लहरें'), bi('Waterfalls and birds', 'झरने और चिड़ियाँ'), bi('Mango groves and the koel', 'अमराइयाँ और कोयल'), bi('Ram, Sita, Krishna, Buddha', 'राम, सीता, कृष्ण, बुद्ध')],
          why: bi('This is the order of the stanzas.', 'पदों का यही क्रम है।'),
        },
        {
          prompt: bi('Order what the poem names: mountain, river, bird, great man.', 'कविता में आने का क्रम: पर्वत, नदी, पक्षी, महापुरुष।'),
          items: [bi('Himalaya', 'हिमालय'), bi('Ganga', 'गंगा'), bi('Koel', 'कोयल'), bi('Gautam', 'गौतम')],
        },
        {
          prompt: bi('Order the "bhumi" words as they come in the poem.', '"भूमि" वाले शब्द कविता के क्रम से लगाओ।'),
          items: [bi('punya-bhumi', 'पुण्य-भूमि'), bi('swarn-bhumi', 'स्वर्ण-भूमि'), bi('dharm-bhumi', 'धर्मभूमि'), bi('yuddh-bhumi', 'युद्ध-भूमि')],
        },
        {
          prompt: bi('Order the great people as they come in the poem.', 'महापुरुषों को कविता के क्रम से लगाओ।'),
          items: [bi('Raghupati', 'रघुपति'), bi('Sita', 'सीता'), bi('Shri Krishna', 'श्रीकृष्ण'), bi('Gautam Buddha', 'गौतम बुद्ध')],
        },
        {
          prompt: bi('Order the steps of playing a flute.', 'बाँसुरी बजाने का क्रम लगाओ।'),
          items: [bi('Hold the flute', 'बाँसुरी पकड़ो'), bi('Put it to the lips', 'होंठों पर रखो'), bi('Blow gently', 'धीरे से फूँको'), bi('Music comes', 'स्वर निकलता है')],
        },
      ],
    },
    {
      id: 'hindi-ch1-sort',
      kind: 'sort',
      title: bi('Nature or great people?', 'प्रकृति या महान लोग?'),
      rounds: [
        {
          prompt: bi('Sort the words from the poem.', 'कविता के शब्दों को बाँटो।'),
          bins: [bi('Nature', 'प्रकृति'), bi('Great people', 'महान लोग')],
          items: [
            { text: bi('waterfall', 'झरना'), bin: 0 },
            { text: bi('koel', 'कोयल'), bin: 0 },
            { text: bi('Malay breeze', 'मलय पवन'), bin: 0 },
            { text: bi('Raghupati', 'रघुपति'), bin: 1 },
            { text: bi('Shri Krishna', 'श्रीकृष्ण'), bin: 1 },
            { text: bi('Gautam Buddha', 'गौतम बुद्ध'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the "bhumi" words.', '"भूमि" वाले शब्द बाँटो।'),
          bins: [bi('Work and duty', 'धर्म और कर्म'), bi('Birth and war', 'जन्म और युद्ध')],
          items: [
            { text: bi('dharm-bhumi', 'धर्मभूमि'), bin: 0 },
            { text: bi('karm-bhumi', 'कर्मभूमि'), bin: 0 },
            { text: bi('janm-bhumi', 'जन्मभूमि'), bin: 1 },
            { text: bi('yuddh-bhumi', 'युद्ध-भूमि'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which are blown, which are hit?', 'कौन फूँककर बजता है और कौन थाप से?'),
          bins: [bi('Blown', 'फूँककर'), bi('Hit', 'थाप देकर')],
          items: [
            { text: bi('flute (vanshi)', 'वंशी'), bin: 0 },
            { text: bi('shehnai', 'शहनाई'), bin: 0 },
            { text: bi('drum', 'ढोलक'), bin: 1 },
            { text: bi('nagada', 'नगाड़ा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Rivers or mountains and seas?', 'नदी या पर्वत और समुद्र?'),
          bins: [bi('Rivers', 'नदियाँ'), bi('Mountain and sea', 'पर्वत और समुद्र')],
          items: [
            { text: bi('Ganga', 'गंगा'), bin: 0 },
            { text: bi('Yamuna', 'यमुना'), bin: 0 },
            { text: bi('Himalaya', 'हिमालय'), bin: 1 },
            { text: bi('Sindhu', 'सिंधु'), bin: 1 },
          ],
        },
        {
          prompt: bi('What flows and what stands still?', 'क्या बहता है और क्या खड़ा रहता है?'),
          bins: [bi('Flows', 'बहता है'), bi('Stands still', 'खड़ा रहता है')],
          items: [
            { text: bi('Ganga', 'गंगा'), bin: 0 },
            { text: bi('waterfall', 'झरना'), bin: 0 },
            { text: bi('Malay breeze', 'मलय पवन'), bin: 0 },
            { text: bi('Himalaya', 'हिमालय'), bin: 1 },
            { text: bi('mango grove', 'अमराई'), bin: 1 },
          ],
        },
      ],
    },
  ],
};

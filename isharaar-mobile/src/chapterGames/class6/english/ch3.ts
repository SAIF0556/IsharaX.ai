/**
 * Chapter games for Class 6 English, chapter 3: Nurturing Nature (प्रकृति का पोषण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `english-ch3-`.
 * Test: __tests__/chapterGames/class6/english/ch3.test.ts.
 *
 * English book: the English words and sentences stay in English in both languages; titles, questions about
 * meaning and every reason (`why`) are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person, thing } from '@/lineart/gen/figures';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'english',
  chapter: 3,
  topicId: 'class6.english.3',
  games: [
    {
      id: 'english-ch3-text-quiz',
      kind: 'quiz',
      title: bi('Quiz: neem, the bird and spices', 'प्रश्नोत्तरी: नीम, चिड़िया और मसाले'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where did Amber sit and talk to Neem Baba?', 'एम्बर नीम बाबा से बात करने कहाँ बैठी?'),
          options: [same('in the shade of the neem tree'), same('on a bus'), same('in a classroom')],
          answer: 0,
          why: bi('She sat in the shade of the neem tree in her courtyard.', 'वह अपने आँगन में नीम की छाया में बैठी।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'tree', { at: [215, 196], size: 62 });
            person(d, { at: [95, 196], pose: 'sit', look: 'girl', height: 90 });
          }),
        },
        {
          question: bi('Which part of neem helps a child with measles?', 'खसरे वाले बच्चे की मदद नीम का कौन सा भाग करता है?'),
          options: [same('leaves'), same('wood'), same('seeds')],
          answer: 0,
          why: bi('The doctor said to make him lie on neem leaves.', 'डॉक्टर ने नीम की पत्तियों पर लिटाने को कहा।'),
          scene: picture(d => {
            thing(d, 'bed', { at: [160, 170], size: 65 });
            thing(d, 'leaf', { at: [130, 142], size: 12 });
            thing(d, 'leaf', { at: [190, 142], size: 12, start: 0.4 });
          }),
        },
        {
          question: bi('What does neem seed powder in standing water stop?', 'खड़े पानी में नीम के बीज का चूर्ण क्या रोकता है?'),
          options: [same('mosquitoes breeding'), same('rainfall'), same('rice growing')],
          answer: 0,
          why: bi('It is a cost-effective way to stop mosquitoes breeding.', 'यह मच्छरों को पनपने से रोकने का सस्ता तरीका है।'),
        },
        {
          question: bi('What was the bird\'s first house made of?', 'चिड़िया का पहला घर किसका बना था?'),
          options: [same('a pale, blue shell'), same('straw'), same('leaves')],
          answer: 0,
          why: bi('The first stanza says: made of pale, blue shell.', 'पहले पद में है: made of pale, blue shell।'),
          scene: picture(d => {
            d.circle([160, 115], 60, { role: 'primary', stroke: 4 });
            animal(d, 'bird', { at: [160, 140], scale: 1 });
          }),
        },
        {
          question: bi('Which spice is "haldi" in English?', '"haldi" को अंग्रेज़ी में क्या कहते हैं?'),
          options: [same('turmeric'), same('ginger'), same('clove')],
          answer: 0,
          why: bi('haldi is turmeric.', 'haldi यानी turmeric।'),
        },
        {
          question: bi('How do you take methi (fenugreek) as Daadi told?', 'दादी के अनुसार मेथी कैसे लेनी है?'),
          options: [same('soak the seeds overnight, drink the water'), same('burn the seeds'), same('eat them raw with salt')],
          answer: 0,
          why: bi('Soak the methi seeds overnight and drink the water in the morning.', 'मेथी के दाने रात भर भिगोओ और सुबह पानी पियो।'),
        },
        {
          question: bi('Who is called "the Queen of Herbs"?', '"the Queen of Herbs" किसे कहते हैं?'),
          options: [same('Tulsi'), same('Neem'), same('Ginger')],
          answer: 0,
          why: bi('Tulsi is known as the Queen of Herbs.', 'तुलसी को जड़ी-बूटियों की रानी कहते हैं।'),
        },
      ],
    },
    {
      id: 'english-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: the three texts', 'सही या गलत: तीनों पाठ'),
      rounds: [
        { statement: same('The name "Neem" was given by the Iranians.'), isTrue: true, why: bi('Neem Baba says so in the dialogue.', 'नीम बाबा संवाद में यही कहते हैं।') },
        { statement: same('Neem is found only in India.'), isTrue: false, why: bi('It is found in many Asian and African countries and parts of America.', 'यह कई एशियाई और अफ़्रीकी देशों और अमेरिका के कुछ हिस्सों में भी मिलता है।') },
        { statement: same('Neem leaves destroy germs.'), isTrue: true, why: bi('They have chemical properties that destroy germs.', 'उनमें कीटाणु नष्ट करने वाले रासायनिक गुण हैं।') },
        { statement: same('The bird changed its house two times.'), isTrue: true, why: bi('First a shell, then a nest, then it flew out.', 'पहले खोल, फिर घोंसला, फिर वह बाहर उड़ गई।') },
        { statement: same('The bird\'s neighbours told it about the world.'), isTrue: false, why: bi('The poem says its neighbours do not know either.', 'कविता में पड़ोसी भी नहीं जानते।') },
        { statement: same('Cinnamon and clove give relief in toothache.'), isTrue: true, why: bi('Daadi wrote this in her letter.', 'दादी ने अपने पत्र में यही लिखा।') },
        { statement: same('You can use these cures without asking an elder.'), isTrue: false, why: bi('You must consult an elder before you use them.', 'इन्हें इस्तेमाल करने से पहले बड़ों से पूछना ज़रूरी है।') },
      ],
    },
    {
      id: 'english-ch3-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Match each word with its pair.', 'हर शब्द को उसकी जोड़ी से मिलाओ।'),
      rounds: [
        {
          prompt: bi('Hindi name and English name', 'हिंदी नाम और अंग्रेज़ी नाम'),
          pairs: [
            { left: same('haldi'), right: same('turmeric') },
            { left: same('methi'), right: same('fenugreek') },
            { left: same('jeera'), right: same('cumin') },
            { left: same('laung'), right: same('clove') },
            { left: same('adrak'), right: same('ginger') },
          ],
          why: bi('These names are in Daadi\'s letter.', 'ये नाम दादी के पत्र में हैं।'),
        },
        {
          prompt: bi('More spices', 'और मसाले'),
          pairs: [
            { left: same('heeng'), right: same('asafoetida') },
            { left: same('dalchini'), right: same('cinnamon') },
            { left: same('saunf'), right: same('fennel seeds') },
            { left: same('elaichi'), right: same('cardamom') },
          ],
          why: bi('Learn both names of each spice.', 'हर मसाले के दोनों नाम सीखो।'),
        },
        {
          prompt: bi('Modals and their jobs', 'Modals और उनके काम'),
          pairs: [
            { left: same('may'), right: same('suggestion') },
            { left: same('should'), right: same('advice') },
            { left: same('can'), right: same('ability') },
            { left: same('must'), right: same('compulsion') },
            { left: same('used to'), right: same('past habit') },
          ],
          why: bi('This is the matching in the book.', 'पुस्तक में यही जोड़ी है।'),
        },
        {
          prompt: bi('Present and past', 'वर्तमान और भूतकाल'),
          pairs: [
            { left: same('become'), right: same('became') },
            { left: same('find'), right: same('found') },
            { left: same('make'), right: same('made') },
            { left: same('tell'), right: same('told') },
            { left: same('give'), right: same('gave') },
          ],
          why: bi('These are irregular past forms.', 'ये अनियमित भूतकाल रूप हैं।'),
        },
        {
          prompt: bi('Words from the bird poem', 'चिड़िया की कविता के शब्द'),
          pairs: [
            { left: same('pale'), right: same('light in colour') },
            { left: same('finally'), right: same('at last') },
            { left: same('labour'), right: same('hard work') },
            { left: same('fluttered'), right: same('flew with quick wing beats') },
          ],
          why: bi('These meanings are given in the book.', 'ये अर्थ पुस्तक में दिए हैं।'),
        },
      ],
    },
    {
      id: 'english-ch3-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('The bird\'s worlds, first to last', 'चिड़िया की दुनिया, पहले से बाद तक'),
          items: [same('a pale, blue shell'), same('a nest of straw'), same('a world of leaves'), same('the sky and the earth')],
          why: bi('The poem tells it in this order.', 'कविता इसी क्रम में बताती है।'),
        },
        {
          prompt: bi('Amber and Neem Baba', 'एम्बर और नीम बाबा'),
          items: [same('Amber says Namaste'), same('Neem Baba tells about his age and names'), same('Amber asks about measles'), same('Neem Baba tells about farmers')],
          why: bi('The dialogue goes in this order.', 'संवाद इसी क्रम में चलता है।'),
        },
        {
          prompt: bi('Methi water', 'मेथी का पानी'),
          items: [same('Take the methi seeds'), same('Soak them overnight'), same('Wake up in the morning'), same('Drink the water')],
          why: bi('The seeds soak first, then you drink the water.', 'दाने पहले भीगते हैं, फिर पानी पिया जाता है।'),
        },
        {
          prompt: bi('Peepal Baba (listening)', 'पीपल बाबा (सुनना)'),
          items: [same('His teacher gives him the idea'), same('He plants trees in many cities'), same('People call him Peepal Baba for fun'), same('Now everyone calls him that lovingly')],
          why: bi('The listening text tells it in this order.', 'सुनने वाला पाठ इसी क्रम में बताता है।'),
        },
        {
          prompt: bi('Tulsi tea', 'तुलसी की चाय'),
          items: [same('Pick tulsi leaves'), same('Wash the leaves'), same('Add them to tea'), same('Drink it and feel calm')],
          why: bi('Wash first, then add to tea.', 'पहले धोओ, फिर चाय में डालो।'),
        },
      ],
    },
    {
      id: 'english-ch3-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        {
          prompt: bi('Open, closed or hyphenated compound?', 'Open, closed या hyphenated compound?'),
          bins: [bi('Open', 'Open'), bi('Closed', 'Closed'), bi('Hyphenated', 'Hyphenated')],
          items: [{ text: same('neem oil'), bin: 0 }, { text: same('seed powder'), bin: 0 }, { text: same('grandmother'), bin: 1 }, { text: same('childhood'), bin: 1 }, { text: same('thought-provoking'), bin: 2 }, { text: same('well-trained'), bin: 2 }],
          why: bi('Look for a space, no space or a hyphen.', 'जगह, बिना जगह या हाइफ़न देखो।'),
        },
        {
          prompt: bi('Present or past?', 'वर्तमान या भूतकाल?'),
          bins: [bi('Present', 'वर्तमान'), bi('Past', 'भूतकाल')],
          items: [{ text: same('discover'), bin: 0 }, { text: same('find'), bin: 0 }, { text: same('became'), bin: 1 }, { text: same('told'), bin: 1 }, { text: same('gave'), bin: 1 }],
          why: bi('The past forms are became, told, gave.', 'भूतकाल रूप हैं became, told, gave।'),
        },
        {
          prompt: bi('Uses of neem: for farmers or for health?', 'नीम के उपयोग: किसानों के लिए या स्वास्थ्य के लिए?'),
          bins: [bi('Farmers', 'किसान'), bi('Health', 'स्वास्थ्य')],
          items: [{ text: same('stops locusts'), bin: 0 }, { text: same('saves stored grain'), bin: 0 }, { text: same('cures cough (bark)'), bin: 1 }, { text: same('kajal for itchy eyes'), bin: 1 }],
          why: bi('Spray and grain help farmers; bark and flowers make medicine.', 'छिड़काव और अनाज किसानों के काम आते हैं; छाल और फूल से दवा बनती है।'),
        },
        {
          prompt: bi('Helps digestion or helps toothache?', 'पाचन में मदद या दाँत दर्द में राहत?'),
          bins: [bi('Digestion', 'पाचन'), bi('Toothache', 'दाँत दर्द')],
          items: [{ text: same('cumin (jeera)'), bin: 0 }, { text: same('fennel (saunf)'), bin: 0 }, { text: same('cinnamon'), bin: 1 }, { text: same('clove'), bin: 1 }],
          why: bi('Jeera and saunf help digestion; dalchini and laung help toothache.', 'जीरा और सौंफ पाचन में, दालचीनी और लौंग दाँत दर्द में मदद करते हैं।'),
        },
        {
          prompt: bi('Describing word or thing?', 'वर्णन वाला शब्द या वस्तु?'),
          bins: [bi('Describing word', 'वर्णन वाला शब्द'), bi('Thing', 'वस्तु')],
          items: [{ text: same('pointed'), bin: 0 }, { text: same('round'), bin: 0 }, { text: same('wooden'), bin: 0 }, { text: same('nest'), bin: 1 }, { text: same('straw'), bin: 1 }],
          why: bi('Describing words tell how a thing looks.', 'वर्णन वाले शब्द बताते हैं कि वस्तु कैसी दिखती है।'),
        },
      ],
    },
    {
      id: 'english-ch3-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('You ___ consult an elder before you use them.'), options: [same('must'), same('used to'), same('can')], answer: 0, why: bi('must shows it has to be done.', 'must बताता है कि यह करना ही है।') },
        { sentence: same('You ___ try to remember these cures.'), options: [same('should'), same('used to'), same('must not')], answer: 0, why: bi('should gives advice.', 'should सलाह देता है।') },
        { sentence: same('I ___ put heeng water on your tummy when you were babies.'), options: [same('used to'), same('may'), same('can')], answer: 0, why: bi('used to is for a past habit.', 'used to पुरानी आदत के लिए आता है।') },
        { sentence: same('Amber played in the shade of the ___ tree.'), options: [same('neem'), same('mango'), same('banyan')], answer: 0, why: bi('She played in the shade of the neem.', 'वह नीम की छाया में खेलती थी।') },
        { sentence: same('Neem Baba was ___ millions of years ago.'), options: [same('born'), same('bring'), same('bore')], answer: 0, why: bi('"was born" means came into the world.', '"was born" यानी पैदा हुआ।') },
        { sentence: same('The bird thought the world was made of ___.'), options: [same('straw'), same('stone'), same('wood')], answer: 0, why: bi('In its nest the world was straw.', 'घोंसले में उसे दुनिया तिनकों की लगी।') },
        { sentence: same('"I fly high and I fly low, but one thing I surely ___."'), options: [same('know'), same('go'), same('show')], answer: 0, why: bi('know rhymes with low.', 'know का low से तुक मिलता है।') },
      ],
    },
  ],
};

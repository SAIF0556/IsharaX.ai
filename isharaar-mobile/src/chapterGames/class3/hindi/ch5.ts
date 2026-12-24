/**
 * Chapter games for Class 3 Hindi, chapter 5: The Mango Tree (आम का पेड़). Book: Veena, chve105.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch5-`. Test: __tests__/chapterGames/class3/hindi/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { mangoStone, melonSlice, pomegranate, redSprout } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { BASKETS, DESCRIBED, DOING_WORDS, NAMING_WORDS, SOWING_STEPS, STONE_FRUITS, YEARS_TO_FRUIT, type Basket } from '@/lineart/lessons/class3/hindi/ch5';

const BINS = Object.keys(BASKETS) as Basket[];
/** Basket items: the words given, each in its own basket. */
const basketItems = (words: Record<Basket, readonly string[]>) => BINS.flatMap((k, bin) => words[k].map(w => ({ text: hi(w), bin })));

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 5,
  topicId: 'class3.hindi.5',
  games: [
    {
      id: 'c3-hindi-ch5-story-quiz',
      kind: 'quiz',
      title: bi('The mango plant', 'आम का पौधा'),
      intro: bi('Questions on सौरभ’s story.', 'सौरभ की कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('Who sent the basket of mangoes?', 'आमों की टोकरी किसने भेजी?'),
          options: [hi('चाचाजी'), hi('पिताजी'), hi('प्रिया')],
          answer: 0,
          why: bi('चाचाजी sent them from his garden.', 'चाचाजी ने अपने बगीचे से भेजे।'),
        },
        {
          question: bi('What did सौरभ sow?', 'सौरभ ने क्या बोया?'),
          options: [hi('आम की गुठली'), hi('आम का पत्ता'), hi('सेब का बीज')],
          answer: 0,
          why: bi('He sowed a mango stone.', 'उसने आम की गुठली बोई।'),
          scene: picture(d => {
            glyph(d, mangoStone, { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('What colour were the young leaves?', 'नई कोंपलें किस रंग की थीं?'),
          options: [bi('red', 'लाल'), bi('blue', 'नीली'), bi('white', 'सफ़ेद')],
          answer: 0,
          why: bi('लाल-लाल कोंपलें: red young leaves.', 'लाल-लाल कोंपलें।'),
          scene: picture(d => {
            glyph(d, redSprout, { at: [160, 196], size: 60, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('When did सौरभ see the plant?', 'सौरभ ने पौधा कब देखा?'),
          options: [bi('on a day of light rain', 'हलकी बारिश वाले दिन'), bi('at night', 'रात में'), bi('in winter', 'सर्दी में')],
          answer: 0,
          why: bi('It was raining lightly when he walked into the garden.', 'हलकी बारिश में वह बगीचे में गया।'),
        },
        {
          question: bi('In how many years will it be a big tree?', 'कितने साल में यह बड़ा पेड़ बनेगा?'),
          options: [bi(`${YEARS_TO_FRUIT.min} or ${YEARS_TO_FRUIT.max} years`, `${YEARS_TO_FRUIT.min}-${YEARS_TO_FRUIT.max} साल`), bi('one year', 'एक साल'), bi('ten days', 'दस दिन')],
          answer: 0,
          why: bi('पिताजी said four or five years.', 'पिताजी ने चार-पाँच साल बताए।'),
        },
        {
          question: bi('Why did प्रिया feel sad?', 'प्रिया उदास क्यों हुई?'),
          options: [bi('mangoes would take years', 'आम आने में बरसों लगेंगे'), bi('the plant died', 'पौधा सूख गया'), bi('it rained', 'बारिश हुई')],
          answer: 0,
          why: bi('She wanted mangoes next year, but the tree needs years.', 'वह अगले साल आम चाहती थी, पर पेड़ को बरसों लगेंगे।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about what happened.', 'सोचो, क्या हुआ था।'),
      rounds: [
        { statement: bi('The mangoes came in summer.', 'आम गरमी में आए।'), isTrue: true, why: bi('It was summer.', 'तब गरमी के दिन थे।') },
        { statement: bi('The plant came up the very next day.', 'पौधा अगले ही दिन निकल आया।'), isTrue: false, why: bi('Days passed with nothing to see.', 'कई दिन कुछ नहीं दिखा।') },
        { statement: bi('सौरभ watered the spot every morning at first.', 'शुरू में सौरभ रोज़ सुबह पानी डालता था।'), isTrue: true, why: bi('He watered daily, then gave up.', 'पहले रोज़ डाला, फिर छोड़ दिया।') },
        { statement: bi('The new plant had green flowers.', 'नए पौधे पर हरे फूल थे।'), isTrue: false, why: bi('It had red young leaves, no flowers.', 'उस पर लाल कोंपलें थीं, फूल नहीं।') },
        { statement: bi('सौरभ says they will look after the plant.', 'सौरभ कहता है कि वे पौधे की देखभाल करेंगे।'), isTrue: true, why: bi('And one day they will eat its fruit.', 'और एक दिन उसके फल खाएँगे।') },
      ],
    },
    {
      id: 'c3-hindi-ch5-baskets',
      kind: 'sort',
      title: bi('Fill the baskets', 'टोकरियाँ भरो'),
      intro: bi('Fruit, grain or vegetable? Put each word in its basket.', 'फल, अनाज या सब्ज़ी? हर शब्द सही टोकरी में रखो।'),
      rounds: [
        { prompt: bi('Fruit, grain or vegetable?', 'फल, अनाज या सब्ज़ी?'), bins: BINS.map(hi), items: basketItems({ फल: BASKETS.फल.slice(0, 2), अनाज: BASKETS.अनाज.slice(0, 2), सब्ज़ी: BASKETS.सब्ज़ी.slice(0, 2) }) },
        { prompt: bi('Fruit, grain or vegetable?', 'फल, अनाज या सब्ज़ी?'), bins: BINS.map(hi), items: basketItems({ फल: BASKETS.फल.slice(2, 4), अनाज: BASKETS.अनाज.slice(2, 4), सब्ज़ी: BASKETS.सब्ज़ी.slice(2, 4) }) },
        { prompt: bi('Fruit or vegetable?', 'फल या सब्ज़ी?'), bins: [hi('फल'), hi('सब्ज़ी')], items: [...BASKETS.फल.slice(4).map(w => ({ text: hi(w), bin: 0 })), ...BASKETS.सब्ज़ी.slice(4).map(w => ({ text: hi(w), bin: 1 }))] },
        {
          prompt: bi('With a stone (गुठली), or without?', 'गुठली वाला या बिना गुठली वाला?'),
          bins: [bi('with a stone', 'गुठली वाले'), bi('no stone', 'बिना गुठली')],
          items: [...STONE_FRUITS.with.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...STONE_FRUITS.without.slice(0, 4).map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('A doing word or a naming word?', 'काम वाला शब्द या नाम वाला?'),
          bins: [bi('doing', 'काम वाले'), bi('naming', 'नाम वाले')],
          items: [...DOING_WORDS.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...NAMING_WORDS.slice(0, 4).map(w => ({ text: hi(w), bin: 1 }))],
        },
      ],
    },
    {
      id: 'c3-hindi-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Which word describes which thing?', 'कौन-सा शब्द किसकी विशेषता है?'),
          pairs: DESCRIBED.slice(0, 4).map(([w, n]) => ({ left: hi(w), right: hi(n) })),
        },
        {
          prompt: bi('Match the rest.', 'बाकी मिलाओ।'),
          pairs: [...DESCRIBED.slice(4), DESCRIBED[0]].map(([w, n]) => ({ left: hi(w), right: hi(n) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('गुठली'), right: bi('a fruit’s hard stone', 'फल का सख्त बीज') },
            { left: hi('कोंपलें'), right: bi('new young leaves', 'नई-नई पत्तियाँ') },
            { left: hi('तना'), right: bi('a tree’s trunk', 'पेड़ का मोटा हिस्सा') },
            { left: hi('शाखाएँ'), right: bi('branches', 'डालियाँ') },
          ],
        },
        {
          prompt: bi('Match the tool with its job.', 'चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('खुरपी'), right: bi('digs the soil', 'मिट्टी खोदती है') },
            { left: hi('बाल्टी'), right: bi('carries water', 'पानी लाती है') },
            { left: hi('खाद'), right: bi('feeds the plant', 'पौधे को ताकत देती है') },
          ],
        },
        {
          prompt: bi('Match the person with who they are.', 'व्यक्ति को उसके रिश्ते से मिलाओ।'),
          pairs: [
            { left: hi('प्रिया'), right: bi('सौरभ’s sister', 'सौरभ की बहन') },
            { left: hi('चाचाजी'), right: bi('sent the mangoes', 'आम भेजने वाले') },
            { left: hi('पिताजी'), right: bi('told about the years', 'सालों की बात बताने वाले') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first in the story?', 'कहानी में पहले क्या हुआ?'),
          items: [bi('mangoes arrive', 'आम आए'), bi('stone sown', 'गुठली बोई'), bi('watering stops', 'पानी डालना छोड़ा'), bi('rain, red leaves', 'बारिश, लाल कोंपलें'), bi('पिताजी explains', 'पिताजी ने समझाया')],
        },
        {
          prompt: bi('Sowing a stone: the first steps.', 'गुठली बोना: पहले के कदम।'),
          items: SOWING_STEPS.slice(0, 4).map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('Sowing a stone: the last steps.', 'गुठली बोना: बाद के कदम।'),
          items: SOWING_STEPS.slice(3).map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('From stone to tree.', 'गुठली से पेड़ तक।'),
          items: [hi('गुठली'), hi('कोंपलें'), hi('पौधा'), hi('पेड़'), hi('आम')],
        },
        {
          prompt: bi('Make a sentence: we will look after the plant.', 'वाक्य बनाओ: हम पौधे की देखभाल करेंगे।'),
          items: [hi('हम'), hi('पौधे की'), hi('देखभाल'), hi('करेंगे')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('सौरभ dug a pit with a ___.', 'सौरभ ने ___ से गड्ढा खोदा।'),
          options: [hi('खुरपी'), hi('बाल्टी'), hi('टोकरी')],
          answer: 0,
          why: bi('A खुरपी is a small digging tool.', 'खुरपी खोदने का औज़ार है।'),
        },
        {
          sentence: bi('The mangoes were very ___.', 'आम बहुत ___ थे।'),
          options: [hi('मीठे'), hi('मोटे'), hi('नन्हे')],
          answer: 0,
          why: bi('मीठे आम: sweet mangoes.', 'मीठे आम।'),
        },
        {
          sentence: bi('Inside a mango is one big ___.', 'आम के अंदर एक बड़ी ___ होती है।'),
          options: [hi('गुठली'), hi('कोंपल'), hi('शाखा')],
          answer: 0,
          why: bi('The गुठली is the mango’s stone.', 'गुठली आम का बीज है।'),
        },
        {
          sentence: bi('A tree’s thick middle part is its ___.', 'पेड़ का मोटा बीच का हिस्सा ___ है।'),
          options: [hi('तना'), hi('पत्ता'), hi('फूल')],
          answer: 0,
          why: bi('मोटा तना: a thick trunk.', 'मोटा तना।'),
        },
        {
          sentence: bi('A thank-you note to an elder starts with ___ चाचाजी.', 'बड़ों को संदेश ऐसे शुरू करें: ___ चाचाजी।'),
          options: [hi('आदरणीय'), hi('प्यारे दोस्त'), hi('अरे')],
          answer: 0,
          why: bi('आदरणीय shows respect.', 'आदरणीय से आदर दिखता है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch5-fruit-quiz',
      kind: 'quiz',
      title: bi('Fruit riddles', 'फलों की पहेलियाँ'),
      intro: bi('Look and guess the fruit.', 'देखो और फल पहचानो।'),
      rounds: [
        {
          question: bi('A red box full of pearl-like seeds. Which fruit?', 'लाल डिबिया में मोती जैसे दाने। कौन-सा फल?'),
          options: [hi('अनार'), hi('तरबूज'), hi('आम')],
          answer: 0,
          why: bi('A pomegranate (अनार) is full of red seeds.', 'अनार में लाल दाने भरे होते हैं।'),
          scene: picture(d => {
            glyph(d, pomegranate, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Green outside, red inside, with a thick skin. Which fruit?', 'बाहर हरा, अंदर लाल, मोटा छिलका। कौन-सा फल?'),
          options: [hi('तरबूज'), hi('अनार'), hi('केला')],
          answer: 0,
          why: bi('A watermelon (तरबूज).', 'तरबूज।'),
          scene: picture(d => {
            glyph(d, melonSlice, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which is a kind of mango?', 'इनमें आम की किस्म कौन-सी है?'),
          options: [hi('दशहरी'), hi('बाजरा'), hi('लौकी')],
          answer: 0,
          why: bi('दशहरी is a kind of mango. बाजरा is a grain; लौकी is a vegetable.', 'दशहरी आम की किस्म है। बाजरा अनाज है, लौकी सब्ज़ी।'),
        },
        {
          question: bi('Which fruit is long, yellow and has no stone?', 'कौन-सा फल लंबा, पीला और बिना गुठली का है?'),
          options: [hi('केला'), hi('आम'), hi('बेर')],
          answer: 0,
          why: bi('A banana (केला) has no stone.', 'केले में गुठली नहीं होती।'),
          scene: picture(d => {
            thing(d, 'banana', { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('Which one is a grain (अनाज)?', 'इनमें अनाज कौन-सा है?'),
          options: [hi('गेहूँ'), hi('सेब'), hi('गाजर')],
          answer: 0,
          why: bi('Wheat (गेहूँ) is a grain.', 'गेहूँ एक अनाज है।'),
        },
      ],
    },
  ],
};

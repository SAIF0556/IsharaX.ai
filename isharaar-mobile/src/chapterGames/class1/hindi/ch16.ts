/**
 * Chapter games for Class 1 Hindi, chapter 16: Plant a Tree on Your Birthday (जन्मदिवस पर पेड़ लगाओ).
 * Book: Sarangi, ahsr116.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c1-hindi-ch16-`. Test: __tests__/chapterGames/class1/hindi/ch16.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { cake, fruitTree, wateringCan } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { hi } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { DO_ON_BIRTHDAY, RHYMES, SENTENCES, TREES } from '@/lineart/lessons/class1/hindi/ch16';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const family = (word: string) => RHYMES.find(r => r.word === word) ?? RHYMES[0];
const TREE_NAMES = TREES.map(t => t.name);

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 16,
  topicId: 'class1.hindi.16',
  games: [
    {
      id: 'c1-hindi-ch16-poem-quiz',
      kind: 'quiz',
      title: bi('Plant a tree: quiz', 'पेड़ लगाओ: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the poem ask us to do on a birthday?', 'कविता जन्मदिन पर क्या करने को कहती है?'),
          options: [bi('Plant a tree', DO_ON_BIRTHDAY), bi('Cut a tree', 'पेड़ काटो'), bi('Sleep all day', 'दिन भर सोओ')],
          answer: 0,
          why: bi('Plant a tree on your birthday.', 'जन्मदिन पर पेड़ लगाओ।'),
          scene: picture(d => {
            glyph(d, cake, { at: [110, 196], size: 40, standing: true });
            thing(d, 'plant', { at: [220, 196], size: 36 });
            ground(d);
          }),
        },
        {
          question: bi('What do trees give us?', 'पेड़ हमें क्या देते हैं?'),
          options: [bi('Toys', 'खिलौने'), bi('Flowers and fruits', 'फूल और फल'), bi('Money', 'पैसे')],
          answer: 1,
          why: bi('Trees give flowers and fruits.', 'पेड़ फूल और फल देते हैं।'),
          scene: picture(d => {
            glyph(d, fruitTree, { at: [160, 196], size: 80, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('In the poem, trees are like …', 'कविता में पेड़ किसके जैसे हैं?'),
          options: [bi('a mother', 'माँ'), bi('a shop', 'दुकान')],
          answer: 0,
          why: bi('Trees care for us like a mother.', 'पेड़ माँ की तरह ध्यान रखते हैं।'),
        },
        {
          question: bi('What is the plant getting?', 'पौधे को क्या मिल रहा है?'),
          options: [bi('Water', 'जल'), bi('Fire', 'आग'), bi('Sand', 'रेत')],
          answer: 0,
          why: bi('The watering can pours water (जल) on it.', 'पौधे को जल मिल रहा है।'),
          scene: picture(d => {
            glyph(d, wateringCan, { at: [130, 110], size: 40 });
            thing(d, 'plant', { at: [200, 196], size: 30 });
            ground(d);
          }),
        },
        {
          question: bi('Which one is a tree?', 'इनमें पेड़ कौन-सा है?'),
          options: [hi('बीज'), hi('पीपल'), hi('जल')],
          answer: 1,
          why: bi('पीपल is a tree.', 'पीपल एक पेड़ है।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch16-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The poem says: plant a tree on your birthday.', 'कविता कहती है: जन्मदिन पर पेड़ लगाओ।'), isTrue: true, why: bi('That is the poem’s message.', 'यही कविता का संदेश है।') },
        { statement: bi('Greenery brings sadness.', 'हरियाली से दुख आता है।'), isTrue: false, why: bi('Greenery brings happiness.', 'हरियाली से खुशहाली आती है।') },
        { statement: bi('Trees give us fruits.', 'पेड़ हमें फल देते हैं।'), isTrue: true, why: bi('Trees give flowers and fruits.', 'पेड़ फूल और फल देते हैं।') },
        { statement: bi('A gardener sows a चीज़ in the soil.', 'माली धरती में चीज़ बोता है।'), isTrue: false, why: bi('He sows a बीज (seed).', 'माली धरती में बीज बोता है।') },
        { statement: bi('नीम is a tree.', 'नीम एक पेड़ है।'), isTrue: true, why: bi('Yes, नीम is a tree.', 'हाँ, नीम एक पेड़ है।') },
        { statement: bi('फूल and धूल end the same way.', 'फूल और धूल का अंत एक जैसा है।'), isTrue: 'धूल'.endsWith('ूल'), why: bi('Both end with ूल.', 'दोनों के अंत में ूल है।') },
      ],
    },
    {
      id: 'c1-hindi-ch16-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या होता है?'),
      rounds: [
        {
          prompt: bi('How does a plant grow? Put it in order.', 'पौधा कैसे उगता है? क्रम में लगाओ।'),
          items: [bi('Sow a seed', 'बीज बोओ'), bi('Give it water', 'जल डालो'), bi('A plant comes up', 'पौधा उगता है')],
        },
        {
          prompt: bi('Put it in order.', 'क्रम में लगाओ।'),
          items: [bi('A seed', 'बीज'), bi('A small plant', 'नन्हा पौधा'), bi('A big tree', 'बड़ा पेड़'), bi('Fruits', 'फल')],
        },
        { prompt: bi('Make the word इमली.', 'इमली शब्द बनाओ।'), items: [hi('इ'), hi('म'), hi('ली')] },
        { prompt: bi('Make the word पीपल.', 'पीपल शब्द बनाओ।'), items: [hi('पी'), hi('प'), hi('ल')] },
        { prompt: bi('Make the word अशोक.', 'अशोक शब्द बनाओ।'), items: [hi('अ'), hi('शो'), hi('क')] },
      ],
    },
    {
      id: 'c1-hindi-ch16-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match words that end the same way.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: RHYMES.map(r => ({ left: hi(r.word), right: hi(r.words[0]) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('जल'), right: bi('Water', 'पानी') },
            { left: hi('बीज'), right: bi('Seed', 'जिससे पौधा उगे') },
            { left: hi('माली'), right: bi('Gardener', 'बगीचे की देखभाल करने वाला') },
            { left: hi('हरियाली'), right: bi('Greenery', 'हरे पेड़-पौधे') },
          ],
        },
        {
          prompt: bi('What does the gardener do with each?', 'माली किसके साथ क्या करता है?'),
          pairs: [
            { left: bi('Sows it', 'बोता है'), right: hi('बीज') },
            { left: bi('Pours it', 'डालता है'), right: hi('जल') },
            { left: bi('Watches it grow', 'उगते देखता है'), right: hi('पौधा') },
          ],
        },
        {
          prompt: bi('Match the look-alike words.', 'मिलते-जुलते शब्द मिलाओ।'),
          pairs: SENTENCES.map(s => ({ left: hi(s.right), right: hi(s.wrong) })),
        },
        {
          prompt: bi('Match the tree name with its first block.', 'पेड़ के नाम को उसके पहले टुकड़े से मिलाओ।'),
          pairs: [
            { left: hi('नीम'), right: hi('नी') },
            { left: hi('बेर'), right: hi('बे') },
            { left: hi('आम'), right: hi('आ') },
            { left: hi('अशोक'), right: hi('अ') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch16-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Ends like फल or like फूल?', 'फल जैसा अंत या फूल जैसा?'), bins: [hi('फल'), hi('फूल')], items: byRule([...family('फल').words, 'हल', ...family('फूल').words, 'शूल'], w => !w.endsWith('ूल')) },
        { prompt: bi('Ends like माता or like माली?', 'माता जैसा अंत या माली जैसा?'), bins: [hi('माता'), hi('माली')], items: byRule([...family('माता').words, 'खाता', 'डाली', 'खुशहाली'], w => w.endsWith('ाता')) },
        { prompt: bi('Tree or not a tree?', 'पेड़ या पेड़ नहीं?'), bins: [bi('Tree', 'पेड़'), bi('Not a tree', 'पेड़ नहीं')], items: byRule([...TREE_NAMES.slice(0, 3), 'नाम', 'माली'], w => TREE_NAMES.includes(w)) },
        { prompt: bi('Tree or not a tree?', 'पेड़ या पेड़ नहीं?'), bins: [bi('Tree', 'पेड़'), bi('Not a tree', 'पेड़ नहीं')], items: byRule([...TREE_NAMES.slice(3), 'जल', 'बीज'], w => TREE_NAMES.includes(w)) },
        {
          prompt: bi('What helps a plant grow?', 'पौधे को बढ़ने में क्या मदद करता है?'),
          bins: [bi('Helps', 'मदद करता है'), bi('Does not help', 'मदद नहीं करता')],
          items: [
            { text: bi('Water', 'पानी'), bin: 0 },
            { text: bi('Sunlight', 'धूप'), bin: 0 },
            { text: bi('Soil', 'मिट्टी'), bin: 0 },
            { text: bi('Stepping on it', 'उस पर पैर रखना'), bin: 1 },
            { text: bi('Pulling it out', 'उसे उखाड़ना'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch16-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        ...SENTENCES.map((s, i) => ({
          sentence: bi(s.en, s.hi),
          options: i % 2 ? [hi(s.wrong), hi(s.right)] : [hi(s.right), hi(s.wrong)],
          answer: i % 2,
          why: bi(`The word is ${s.right}.`, `सही शब्द ${s.right} है।`),
        })),
        { sentence: hi('जन्मदिन पर एक ___ लगाओ।'), options: [hi('पेड़'), hi('पत्थर')], answer: 0, why: bi('Plant a tree on your birthday.', 'जन्मदिन पर पेड़ लगाओ।') },
        { sentence: hi('पेड़ हमें फूल और ___ देते हैं।'), options: [hi('पैसे'), hi('फल')], answer: 1, why: bi('Trees give flowers and fruits.', 'पेड़ फूल और फल देते हैं।') },
      ],
    },
  ],
};

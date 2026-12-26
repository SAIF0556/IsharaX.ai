/**
 * Chapter games for Class 5 English (Santoor), chapter 3: The Rainbow (इंद्रधनुष).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (VIBGYOR, jumbles, friend words, opposites, mixes) come from the lesson file, so games and pictures agree.
 * Colours are always named in words; no round needs colour vision.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { arc, ground, thing } from '@/lineart/gen/figures';
import { cloud, pic } from '@/lineart/gen/class5/english/kit';
import { FRIEND_WORDS, JUMBLES, MIXES, S_OPPOSITES, SPICES, VIBGYOR } from '@/lineart/lessons/class5/english/ch3';

const waves = (d: Parameters<Parameters<typeof picture>[0]>[0], y: number) =>
  d.path(Array.from({ length: 13 }, (_, k): [number, number] => [16 + k * 24, y + (k % 2 === 0 ? 0 : 3)]), { role: 'primary', stroke: 2 });

const riverBoat = picture(d => {
  d.line([16, 140], [304, 140], { stroke: 2.5 });
  waves(d, 165);
  waves(d, 190);
  pic(d, 'sailboat', [160, 160], 26);
});
const rainbowTrees = picture(d => {
  ground(d, 200);
  [0, 1, 2].forEach(i => d.path(arc([160, 200], 100 + i * 10, 180, 360, 24), { role: i % 2 === 0 ? 'accent' : 'ink', stroke: 2.5 }));
  [110, 160, 210].forEach(x => thing(d, 'tree', { at: [x, 200], size: 22 }));
});
const clouds = picture(d => {
  cloud(d, [100, 70], 90);
  cloud(d, [220, 110], 70);
  waves(d, 205);
  pic(d, 'ship', [240, 180], 20);
});

const jumbled = (mixed: string) => Array.from(mixed).join(' ');
const word = (mixed: string) => JUMBLES.find(([m]) => m === mixed)?.[1] ?? mixed;

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 3,
  topicId: 'class5.english.3',
  games: [
    {
      id: 'c5-english-ch3-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: The Rainbow', 'कविता: The Rainbow'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Where do boats sail in the poem?', 'कविता में नावें कहाँ चलती हैं?'), options: [same('on the rivers'), same('on the seas'), same('in the sky')], answer: 0, why: bi('Boats on rivers, ships on seas.', 'नावें नदियों पर, जहाज़ समुद्र पर।'), scene: riverBoat },
        { question: bi('What sails across the sky?', 'आकाश में क्या तैरता है?'), options: [same('clouds'), same('ships'), same('bridges')], answer: 0, why: bi('The poet says clouds sail across the sky.', 'कवयित्री कहती है बादल आकाश में तैरते हैं।'), scene: clouds },
        { question: bi('What is the bow in the poem?', 'कविता में bow क्या है?'), options: [same('the rainbow'), same('a ribbon'), same('a boat')], answer: 0, why: bi('The curved rainbow is the bow.', 'मुड़ा हुआ इंद्रधनुष ही bow है।'), scene: rainbowTrees },
        { question: bi('What does the rainbow rise above?', 'इंद्रधनुष किससे ऊपर उठता है?'), options: [same('the trees'), same('the clouds'), same('the sun')], answer: 0, why: bi('It overtops the trees.', 'वह पेड़ों से ऊपर है (overtops)।') },
        { question: bi('The rainbow is like a road from where to where?', 'इंद्रधनुष कहाँ से कहाँ तक सड़क जैसा है?'), options: [same('earth to sky'), same('river to sea'), same('home to school')], answer: 0, why: bi('It joins the earth and the sky.', 'वह धरती और आकाश को जोड़ता है।') },
        { question: bi('Which does the poet find prettier?', 'कवयित्री को क्या ज़्यादा सुंदर लगता है?'), options: [same('the rainbow'), same('a river bridge'), same('a big ship')], answer: 0, why: bi('She likes the bridge across the sky best.', 'उसे आकाश वाला पुल सबसे अच्छा लगता है।') },
      ],
    },
    {
      id: 'c5-english-ch3-jumble-quiz',
      kind: 'quiz',
      title: bi('Unjumble the letters', 'अक्षर सुलझाओ'),
      intro: bi('The letters are mixed up. Which poem word do they make?', 'अक्षर उलझे हैं। उनसे कविता का कौन-सा शब्द बनता है?'),
      rounds: (
        [
          ['sial', ['sail', 'sale', 'slip']],
          ['vierr', ['river', 'rover', 'liver']],
          ['risebgd', ['bridges', 'bigger', 'birds']],
          ['nhveea', ['heaven', 'haven', 'even']],
          ['eoptvros', ['overtops', 'post', 'stove']],
          ['droa', ['road', 'door', 'rod']],
        ] as const
      ).map(([mixed, options], i) => ({
        question: bi(`Which word do the letters ${jumbled(mixed)} make?`, `${jumbled(mixed)} से कौन-सा शब्द बनता है?`),
        options: [...options.slice(1, 1 + (i % 3)), options[0], ...options.slice(1 + (i % 3))].map(same),
        answer: i % 3,
        why: bi(`Every letter is used once: ${word(mixed)}.`, `हर अक्षर एक बार: ${word(mixed)}।`),
      })),
    },
    {
      id: 'c5-english-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('In the poem, ships sail on the rivers.'), isTrue: false, why: bi('In the poem, ships sail on the seas.', 'कविता में जहाज़ समुद्र पर चलते हैं।') },
        { statement: same('In the poem, boats sail on the seas.'), isTrue: false, why: bi('In the poem, boats sail on the rivers.', 'कविता में नावें नदियों पर चलती हैं।') },
        { statement: same('Bridges are built on rivers.'), isTrue: true, why: bi('Bridges help us cross rivers.', 'पुल नदी पार करने में मदद करते हैं।') },
        { statement: same('The rainbow builds a road from earth to sky.'), isTrue: true, why: bi('That is how the poet imagines it.', 'कवयित्री ऐसा ही सोचती है।') },
        { statement: same(`A rainbow has ${VIBGYOR.length} colours.`), isTrue: true, why: bi('VIBGYOR has seven letters.', 'VIBGYOR में सात अक्षर हैं।') },
        { statement: same('Red is the inside band of a rainbow.'), isTrue: false, why: bi('Violet is inside; red is outside.', 'violet अंदर है; red बाहर।') },
      ],
    },
    {
      id: 'c5-english-ch3-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The first five rainbow colours (VIBGY)', 'इंद्रधनुष के पहले पाँच रंग (VIBGY)'), items: VIBGYOR.slice(0, 5).map(([, c]) => same(c)), why: bi('V I B G Y: violet, indigo, blue, green, yellow.', 'V I B G Y का क्रम।') },
        { prompt: bi('The last four rainbow colours (GYOR)', 'इंद्रधनुष के आख़िरी चार रंग (GYOR)'), items: VIBGYOR.slice(3).map(([, c]) => same(c)), why: bi('G Y O R: green, yellow, orange, red.', 'G Y O R का क्रम।') },
        { prompt: bi('How a rainbow forms', 'इंद्रधनुष कैसे बनता है'), items: [same('Sunlight shines.'), same('It enters raindrops.'), same('It splits into colours.'), same('We see a rainbow.')], why: bi('Light, raindrops, splitting, then the rainbow.', 'रोशनी, बूँदें, बँटना, फिर इंद्रधनुष।') },
        { prompt: bi('Things in the poem, in order', 'कविता में चीज़ें, क्रम से'), items: [same('boats and ships'), same('clouds in the sky'), same('bridges on rivers'), same('the rainbow road')], why: bi('Stanza 1 has boats, ships and clouds; stanza 2 has bridges and the rainbow.', 'पहले छंद में नावें, जहाज़, बादल; दूसरे में पुल और इंद्रधनुष।') },
        { prompt: bi('Make the word road', 'road शब्द बनाओ'), items: ['r', 'o', 'a', 'd'].map(same), why: bi('d r o a unjumbled is road.', 'd r o a सुलझाकर road।') },
      ],
    },
    {
      id: 'c5-english-ch3-fill',
      kind: 'fill_blank',
      title: bi('Opposites and new words', 'विलोम और नए शब्द'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('This road has no bends. It is ___.'), options: [same('straight'), same('curved'), same('small')], answer: 0, why: bi('No bends means straight.', 'कोई मोड़ नहीं, यानी straight।') },
        { sentence: same('Cut it with a knife that is ___, not blunt.'), options: [same('sharp'), same('slow'), same('soft')], answer: 0, why: bi('The opposite of blunt is sharp.', 'blunt का उलटा sharp।') },
        { sentence: same('The glass feels ___, not rough.'), options: [same('smooth'), same('spicy'), same('strong')], answer: 0, why: bi('The opposite of rough is smooth.', 'rough का उलटा smooth।') },
        { sentence: same('Ten minus four is a ___ sum.'), options: [same('subtraction'), same('addition'), same('simple')], answer: 0, why: bi('Minus means subtraction.', 'minus = subtraction।') },
        { sentence: same('I keep the time on my wrist___.'), options: [same('watch'), same('band'), same('cup')], answer: 0, why: bi('wrist + watch = wristwatch.', 'wrist + watch = wristwatch।') },
        { sentence: same('The rainbow ___ the trees: it is higher.'), options: [same('overtops'), same('sails'), same('bridges')], answer: 0, why: bi('overtops means rises above.', 'overtops = ऊपर उठना।') },
      ],
    },
    {
      id: 'c5-english-ch3-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each word to its friend word.', 'हर शब्द को उसके दोस्त शब्द से जोड़ो।'), pairs: FRIEND_WORDS.slice(1, 5).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('Together they make teacup, wristwatch, armchair, earthworm.', 'मिलकर teacup, wristwatch, armchair, earthworm।') },
        { prompt: bi('Join each word to its friend word.', 'हर शब्द को उसके दोस्त शब्द से जोड़ो।'), pairs: FRIEND_WORDS.slice(6).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('Together: tablecloth, notebook, earring, toothbrush.', 'मिलकर tablecloth, notebook, earring, toothbrush।') },
        { prompt: bi('Join each word to its s opposite.', 'हर शब्द को s वाले विलोम से जोड़ो।'), pairs: S_OPPOSITES.filter(([a]) => ['weak', 'finish', 'complicated', 'mild'].includes(a)).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('Every opposite begins with s.', 'हर विलोम s से शुरू होता है।') },
        { prompt: bi('Join each mix to its new colour.', 'हर मिश्रण को नए रंग से जोड़ो।'), pairs: MIXES.slice(0, 4).map(([parts, r]) => ({ left: same(parts.join(' + ')), right: same(r) })), why: bi('These are the colour mixes from Let us Do.', 'ये रंग मिलाने वाले जोड़े हैं।') },
        { prompt: bi('Join each kitchen item to its colour.', 'हर रसोई की चीज़ को उसके रंग से जोड़ो।'), pairs: SPICES.slice(0, 4).map(([item, c]) => ({ left: same(item), right: same(c) })), why: bi('Spices add colour to food.', 'मसाले खाने को रंग देते हैं।') },
      ],
    },
    {
      id: 'c5-english-ch3-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Here, is the word a thing (noun) or an action (verb)?', 'यहाँ शब्द चीज़ (noun) है या काम (verb)?'), bins: [same('noun'), same('verb')], items: [{ text: same('a cricket bat'), bin: 0 }, { text: same('a fly on the wall'), bin: 0 }, { text: same('a picture of a cat'), bin: 0 }, { text: same('Birds fly south.'), bin: 1 }, { text: same('We bat first.'), bin: 1 }, { text: same('They dance well.'), bin: 1 }], why: bi('A thing is a noun; something we do is a verb.', 'चीज़ = noun; काम = verb।') },
        { prompt: bi('Made by people, or by nature?', 'लोगों का बनाया या प्रकृति का?'), bins: [bi('People', 'लोग'), bi('Nature', 'प्रकृति')], items: [{ text: same('ship'), bin: 0 }, { text: same('bridge'), bin: 0 }, { text: same('boat'), bin: 0 }, { text: same('rainbow'), bin: 1 }, { text: same('cloud'), bin: 1 }, { text: same('river'), bin: 1 }], why: bi('Ships and bridges are built; clouds and rainbows are natural.', 'जहाज़-पुल बनाए जाते हैं; बादल-इंद्रधनुष प्राकृतिक हैं।') },
        { prompt: bi('Which ending does each word have?', 'हर शब्द के अंत में क्या है?'), bins: [same('-ip'), same('-ain'), same('-ar')], items: [{ text: same('ship'), bin: 0 }, { text: same('trip'), bin: 0 }, { text: same('train'), bin: 1 }, { text: same('brain'), bin: 1 }, { text: same('star'), bin: 2 }, { text: same('jar'), bin: 2 }], why: bi('Look at the last letters.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Is it a rainbow colour (VIBGYOR)?', 'क्या यह इंद्रधनुष का रंग है?'), bins: [bi('Rainbow', 'इंद्रधनुष'), bi('Not in VIBGYOR', 'VIBGYOR में नहीं')], items: [{ text: same('indigo'), bin: 0 }, { text: same('violet'), bin: 0 }, { text: same('orange'), bin: 0 }, { text: same('pink'), bin: 1 }, { text: same('brown'), bin: 1 }, { text: same('maroon'), bin: 1 }], why: bi('VIBGYOR: violet, indigo, blue, green, yellow, orange, red.', 'VIBGYOR के सात रंग।') },
        { prompt: bi('Where does it travel?', 'यह कहाँ चलता है?'), bins: [bi('On water', 'पानी पर'), bi('In the sky', 'आकाश में')], items: [{ text: same('boat'), bin: 0 }, { text: same('ship'), bin: 0 }, { text: same('ferry'), bin: 0 }, { text: same('cloud'), bin: 1 }, { text: same('kite'), bin: 1 }, { text: same('aeroplane'), bin: 1 }], why: bi('Boats and ships on water; clouds and planes in the sky.', 'नाव-जहाज़ पानी पर; बादल-हवाई जहाज़ आकाश में।') },
      ],
    },
  ],
};

/**
 * Chapter games for Class 3 English, chapter 7: The Big Laddoo (बड़ा लड्डू), with the Unit 3 opener "Good Food".
 * Book: Santoor, cesa107.pdf. English words stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ANIMAL_PAIRS, BLENDS, FLOATS, KHICHDI, LADDOO_WORDS, ROUND } from '@/lineart/lessons/class3/english/ch7';

const words = (list: readonly string[]) => list.map(x => same(x));

/** A tub of water with one thing resting on top (floats) or at the bottom (sinks). */
const inTub = (floats: boolean) =>
  picture(d => {
    d.path([[60, 70], [70, 210], [250, 210], [260, 70]], { stroke: 3 });
    d.line([63, 110], [257, 110], { role: 'primary', stroke: 2.5 });
    d.circle([160, floats ? 104 : 198], 10, { stroke: 3, fill: 'tint', at: 0.6 });
  });

const floats = (name: string) => FLOATS.find(f => f.thing === name)?.floats ?? false;

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 7,
  topicId: 'class3.english.7',
  games: [
    {
      id: 'c3-english-ch7-poem-quiz',
      kind: 'quiz',
      title: bi('The Big Laddoo: poem quiz', 'बड़ा लड्डू: कविता प्रश्नोत्तरी'),
      intro: bi('Think about the giant things in the poem.', 'कविता की बहुत बड़ी चीज़ों के बारे में सोचो।'),
      rounds: [
        { question: bi('What would all the laddoos become?', 'सारे लड्डू मिलकर क्या बनेंगे?'), options: words(['one big laddoo', 'many small sweets', 'a big cake']), answer: 0, why: bi('They join into one huge laddoo.', 'वे मिलकर एक बहुत बड़ा लड्डू बनते हैं।') },
        { question: bi('What would all the seas become?', 'सारे समुद्र मिलकर क्या बनेंगे?'), options: words(['one big sea', 'a small pond', 'a river']), answer: 0, why: bi('All the seas become one big sea.', 'सारे समुद्र एक बड़ा समुद्र बनते हैं।') },
        { question: bi('Who throws the big laddoo?', 'बड़ा लड्डू कौन फेंकता है?'), options: words(['the big child', 'a little bird', 'the farmer']), answer: 0, why: bi('The big child picks it up and throws it.', 'बड़ा बच्चा उसे उठाकर फेंकता है।') },
        { question: bi('Where does the big laddoo land?', 'बड़ा लड्डू कहाँ गिरता है?'), options: words(['in the big sea', 'on a plate', 'in a box']), answer: 0, why: bi('It falls into the big sea.', 'वह बड़े समुद्र में गिरता है।') },
        { question: bi('What does splish-splash show?', 'splish-splash क्या दिखाता है?'), options: words(['water splashing up', 'a laddoo cooking', 'a bird singing']), answer: 0, why: bi('It is the big splash of water.', 'यह पानी के छपाक का शब्द है।') },
      ],
    },
    {
      id: 'c3-english-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Wheat is ground into flour.', 'Wheat is ground into flour. (गेहूँ पीसकर आटा बनता है।)'), isTrue: true, why: bi('Flour (atta) is made from wheat grains.', 'आटा गेहूँ के दानों से बनता है।') },
        { statement: bi('We can eat a coin because it is round.', 'We can eat a coin because it is round. (सिक्का गोल है, इसलिए खा सकते हैं।)'), isTrue: false, why: bi('Being round does not make a thing food.', 'गोल होने से कोई चीज़ खाना नहीं बन जाती।') },
        { statement: bi('Meena knew the laddoo by touching it.', 'Meena knew the laddoo by touching it. (मीना ने छूकर लड्डू पहचाना।)'), isTrue: true, why: bi('She felt its round, bumpy shape.', 'उसने उसका गोल, दानेदार आकार महसूस किया।') },
        { statement: bi('A feather sinks in water.', 'A feather sinks in water. (पंख पानी में डूबता है।)'), isTrue: floats('feather') === false, why: bi('A feather is light, so it floats.', 'पंख हल्का है, इसलिए तैरता है।') },
        { statement: bi('Khichdi is made with rice and lentils.', 'Khichdi is made with rice and lentils. (खिचड़ी चावल और दाल से बनती है।)'), isTrue: true, why: bi('They are cooked together in one pot.', 'दोनों एक बर्तन में साथ पकते हैं।') },
        { statement: bi('A mare is a male horse.', 'A mare is a male horse. (mare नर घोड़ा है।)'), isTrue: false, why: bi('A mare is a female horse.', 'mare मादा घोड़ा है।') },
      ],
    },
    {
      id: 'c3-english-ch7-float-quiz',
      kind: 'quiz',
      title: bi('Float or sink?', 'तैरेगा या डूबेगा?'),
      intro: bi('Think: will it stay on top of the water?', 'सोचो: क्या यह पानी के ऊपर रहेगा?'),
      rounds: (['paper', 'stone', 'leaf', 'spoon', 'feather'] as const).map(name => ({
        question: bi(`What happens to a ${name} in water?`, `पानी में ${name} का क्या होता है?`),
        options: words(['it floats', 'it sinks']),
        answer: floats(name) ? 0 : 1,
        why: floats(name) ? bi(`A ${name} is light. It floats on top.`, `${name} हल्का है। वह ऊपर तैरता है।`) : bi(`A ${name} is heavy for its size. It sinks.`, `${name} अपने आकार के हिसाब से भारी है। वह डूबता है।`),
        scene: inTub(floats(name)),
      })),
    },
    {
      id: 'c3-english-ch7-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Male and female', 'नर और मादा'), pairs: ANIMAL_PAIRS.slice(0, 3).map(p => ({ left: same(p.he), right: same(p.she) })), why: bi('cock and hen, lion and lioness, peacock and peahen.', 'cock-hen, lion-lioness, peacock-peahen (नर-मादा)।') },
        { prompt: bi('Male and female', 'नर और मादा'), pairs: ANIMAL_PAIRS.slice(3).map(p => ({ left: same(p.he), right: same(p.she) })), why: bi('horse and mare, bull and cow, drake and duck.', 'horse-mare, bull-cow, drake-duck (नर-मादा)।') },
        { prompt: bi('Khichdi name and state', 'खिचड़ी का नाम और राज्य'), pairs: KHICHDI.slice(1, 5).map(([dish, state]) => ({ left: same(dish), right: same(state) })), why: bi('Each part of India has its own khichdi.', 'भारत के हर हिस्से की अपनी खिचड़ी है।') },
        { prompt: bi('Khichdi name and state', 'खिचड़ी का नाम और राज्य'), pairs: [KHICHDI[0], KHICHDI[5], KHICHDI[6]].flatMap(k => (k ? [{ left: same(k[0]), right: same(k[1]) }] : [])), why: bi('These names come from the book’s list.', 'ये नाम किताब की सूची से हैं।') },
        { prompt: bi('Word and its first two letters', 'शब्द और उसके पहले दो अक्षर'), pairs: [BLENDS[0], BLENDS[2], BLENDS[4]].flatMap(b => (b ? [{ left: same(b.word), right: same(b.blend) }] : [])), why: bi('pl, cl and bl are said together.', 'pl, cl और bl साथ बोले जाते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each one in the right group.', 'हर एक को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('Round things: can we eat it?', 'गोल चीज़ें: क्या खा सकते हैं?'), bins: [bi('can be eaten', 'खा सकते हैं'), bi('cannot be eaten', 'नहीं खा सकते')], items: ROUND.map(r => ({ text: same(r.name), bin: r.eat ? 0 : 1 })), why: bi('Laddoos, oranges, rotis and plums are food.', 'लड्डू, संतरा, रोटी और आलूबुखारा खाना हैं।') },
        { prompt: bi('Float or sink?', 'तैरेगा या डूबेगा?'), bins: [bi('floats', 'तैरता है'), bi('sinks', 'डूबता है')], items: FLOATS.map(f => ({ text: same(f.thing), bin: f.floats ? 0 : 1 })), why: bi('Paper, leaves, pencils and feathers float.', 'काग़ज़, पत्ता, पेंसिल और पंख तैरते हैं।') },
        { prompt: bi('pl, cl or bl?', 'pl, cl या bl?'), bins: [same('pl'), same('cl'), same('bl')], items: BLENDS.map(b => ({ text: same(b.word), bin: ['pl', 'cl', 'bl'].indexOf(b.blend) })), why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('Does it tell about a laddoo?', 'क्या यह लड्डू के बारे में बताता है?'), bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')], items: [...LADDOO_WORDS.slice(0, 4).map(x => ({ text: same(x), bin: 0 })), { text: same('square'), bin: 1 }, { text: same('salty'), bin: 1 }], why: bi('A laddoo is round and sweet, not square or salty.', 'लड्डू गोल और मीठा है, चौकोर या नमकीन नहीं।') },
        { prompt: bi('Male or female?', 'नर या मादा?'), bins: [bi('male', 'नर'), bi('female', 'मादा')], items: [{ text: same('bull'), bin: 0 }, { text: same('drake'), bin: 0 }, { text: same('peacock'), bin: 0 }, { text: same('mare'), bin: 1 }, { text: same('lioness'), bin: 1 }, { text: same('hen'), bin: 1 }], why: bi('bull, drake, peacock are male; mare, lioness, hen are female.', 'bull, drake, peacock नर; mare, lioness, hen मादा।') },
      ],
    },
    {
      id: 'c3-english-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('Look at the ___ock. It shows nine o’clock.'), options: words(['cl', 'pl', 'bl']), answer: 0, why: bi('clock starts with cl.', 'clock, cl से शुरू होता है।') },
        { sentence: same('The sky is ___ue today.'), options: words(['bl', 'cl', 'pl']), answer: 0, why: bi('blue starts with bl.', 'blue, bl से शुरू होता है।') },
        { sentence: same('Let us ___ay in the park.'), options: words(['pl', 'bl', 'cl']), answer: 0, why: bi('play starts with pl.', 'play, pl से शुरू होता है।') },
        { sentence: same('A laddoo is ___ like a ball.'), options: words(['round', 'square', 'flat']), answer: 0, why: bi('A laddoo is round.', 'लड्डू गोल होता है।') },
        { sentence: same('A stone ___ in water.'), options: words(['sinks', 'floats', 'flies']), answer: 0, why: bi('A stone is heavy, so it sinks.', 'पत्थर भारी है, इसलिए डूबता है।') },
        { sentence: same('Khichdi is rice and ___ cooked together.'), options: words(['lentils', 'sugar', 'milk']), answer: 0, why: bi('Khichdi has rice and lentils.', 'खिचड़ी में चावल और दाल होते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('From the field to the plate', 'खेत से थाली तक'), items: words(['wheat grows in a field', 'the farmer cuts it', 'grains become flour', 'we cook chapattis']), why: bi('Grow, harvest, grind, then cook.', 'उगाना, काटना, पीसना, फिर पकाना।') },
        { prompt: bi('The poem', 'कविता'), items: words(['one big laddoo', 'one big child', 'one big sea', 'a big splash']), why: bi('The splash comes last, when the laddoo hits the sea.', 'छपाक आख़िर में आता है।') },
        { prompt: bi('Meena’s birthday', 'मीना का जन्मदिन'), items: [bi('Jithu gives a box of sweets', 'जीतू मिठाई का डिब्बा देता है'), bi('Meena feels the sweets', 'मीना मिठाइयाँ छूती है'), bi('she picks the laddoo', 'वह लड्डू उठाती है'), bi('Jithu is surprised', 'जीतू हैरान होता है')], why: bi('This is how the scene happens.', 'दृश्य इसी क्रम में होता है।') },
        { prompt: bi('Cook khichdi', 'खिचड़ी पकाओ'), items: words(['wash rice and lentils', 'put them in a pot with water', 'cook them together', 'eat it warm']), why: bi('Wash, add water, cook, then eat.', 'धोओ, पानी डालो, पकाओ, फिर खाओ।') },
        { prompt: bi('Small to big', 'छोटे से बड़ा'), items: words(['a small laddoo', 'a plate of laddoos', 'one BIG laddoo']), why: bi('One small, then many, then the giant one.', 'एक छोटा, फिर कई, फिर बहुत बड़ा।') },
      ],
    },
  ],
};

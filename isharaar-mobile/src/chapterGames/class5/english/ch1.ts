/**
 * Chapter games for Class 5 English (Santoor), chapter 1: Papa’s Spectacles (पापा का चश्मा).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (ascending order, spellings, opposites) come from the lesson file, so games and pictures agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { front, ground } from '@/lineart/gen/figures';
import { headOf, pic, specsOn } from '@/lineart/gen/class5/english/kit';
import { ANIMALS_UP, BIRDS_UP, CLOTHS_UP, FRUITS_UP, NUMBERS_UP, SPELLINGS } from '@/lineart/lessons/class5/english/ch1';

/** Papa with his spectacles up on his head (as in every scene of the poem). */
const papa = (wonder: boolean) =>
  picture(d => {
    ground(d, 200);
    front(d, { at: [150, 200], height: 130, look: 'adult' });
    specsOn(d, headOf([150, 200], 130), 0.4, true);
    if (wonder) {
      [[80, 70], [220, 60], [250, 120]].forEach(([x, y], i) => d.text([x ?? 0, y ?? 0], '?', { size: 28, role: 'accent', at: 0.6 + i * 0.2 }));
    }
  });

/** A box, a table or a chair with the spectacles placed in, on, under, among, above or near it. */
function place(where: 'in' | 'on' | 'under' | 'among' | 'near' | 'above'): ReturnType<typeof picture> {
  return picture((d: Draw) => {
    d.line([30, 200], [290, 200], { role: 'grid', stroke: 2 });
    if (where === 'in') {
      d.path([[110, 110], [110, 200], [210, 200], [210, 110]], { stroke: 3 });
      pic(d, 'spectacles', [160, 175], 30, 0.5);
    } else if (where === 'on' || where === 'above') {
      d.line([90, 140], [230, 140], { stroke: 4 });
      d.line([100, 140], [100, 200], { stroke: 3 });
      d.line([220, 140], [220, 200], { stroke: 3 });
      pic(d, 'spectacles', [160, where === 'on' ? 126 : 60], 30, 0.5);
    } else if (where === 'under') {
      pic(d, 'chair', [160, 140], 60);
      pic(d, 'spectacles', [170, 186], 20, 0.5);
    } else if (where === 'among') {
      pic(d, 'newspaper', [160, 90], 40);
      pic(d, 'newspaper', [98, 155], 40, 0.2);
      pic(d, 'newspaper', [222, 155], 40, 0.4);
      pic(d, 'spectacles', [160, 160], 24, 0.7);
    } else {
      pic(d, 'window', [110, 110], 60);
      pic(d, 'spectacles', [215, 150], 26, 0.5);
    }
  });
}

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 110], size);
  });

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 1,
  topicId: 'class5.english.1',
  games: [
    {
      id: 'c5-english-ch1-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: Papa’s Spectacles', 'कविता: Papa’s Spectacles'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('What is Papa looking for?', 'पापा क्या ढूँढ रहे हैं?'), options: [same('his spectacles'), same('his newspaper'), same('his shoes')], answer: 0, why: bi('He has lost his only pair of spectacles.', 'उनका इकलौता चश्मा खो गया है।'), scene: papa(true) },
        { question: bi('How many pairs of spectacles does Papa have?', 'पापा के पास कितने चश्मे हैं?'), options: [same('only one'), same('two'), same('three')], answer: 0, why: bi('The poem says it was his only pair.', 'कविता कहती है, यही उनका अकेला चश्मा था।'), scene: one('spectacles', 70) },
        { question: bi('Where does Papa look first?', 'पापा सबसे पहले कहाँ देखते हैं?'), options: [same('in his pockets'), same('near the window'), same('in the kitchen')], answer: 0, why: bi('First the pockets, then the chair, then the window.', 'पहले जेबें, फिर कुर्सी, फिर खिड़की।') },
        { question: bi('Who helps Papa find them?', 'पापा को चश्मा ढूँढने में कौन मदद करता है?'), options: [same('his child'), same('his friend'), same('the shopkeeper')], answer: 0, why: bi('The child tells Papa to stop and shows him.', 'बच्चा पापा को रोककर बताता है।') },
        { question: bi('Where were the spectacles all the time?', 'चश्मा पूरे समय कहाँ था?'), options: [same('on his head'), same('under the chair'), same('in his pocket')], answer: 0, why: bi('They were up on Papa’s head.', 'चश्मा पापा के सिर पर था।'), scene: papa(false) },
        { question: bi('Which word in the poem means “looked quickly”?', 'कविता में किस शब्द का अर्थ “जल्दी से देखा” है?'), options: [same('glanced'), same('searched'), same('checked')], answer: 0, why: bi('He glanced under his chair: a quick look.', 'कुर्सी के नीचे जल्दी से नज़र डाली: glanced।') },
      ],
    },
    {
      id: 'c5-english-ch1-where-quiz',
      kind: 'quiz',
      title: bi('Where are the spectacles?', 'चश्मा कहाँ है?'),
      intro: bi('Look at the picture. Choose the right place word.', 'चित्र देखो। सही स्थान वाला शब्द चुनो।'),
      rounds: [
        { question: bi('The spectacles are ___ the box.', 'चश्मा डिब्बे के ___ है।'), options: [same('in'), same('on'), same('under')], answer: 0, why: bi('They are inside the box.', 'चश्मा डिब्बे के अंदर है।'), scene: place('in') },
        { question: bi('The spectacles are ___ the table.', 'चश्मा मेज़ के ___ है।'), options: [same('on'), same('in'), same('under')], answer: 0, why: bi('They lie on the top of the table.', 'चश्मा मेज़ के ऊपर रखा है।'), scene: place('on') },
        { question: bi('The spectacles are ___ the chair.', 'चश्मा कुर्सी के ___ है।'), options: [same('under'), same('on'), same('in')], answer: 0, why: bi('They are on the floor, below the seat.', 'चश्मा फ़र्श पर, सीट के नीचे है।'), scene: place('under') },
        { question: bi('The spectacles are ___ the newspapers.', 'चश्मा अख़बारों के ___ है।'), options: [same('among'), same('above'), same('in')], answer: 0, why: bi('They are in the middle of many newspapers.', 'चश्मा कई अख़बारों के बीच में है।'), scene: place('among') },
        { question: bi('The spectacles are ___ the table, in the air.', 'चश्मा मेज़ से ___ है, हवा में।'), options: [same('above'), same('on'), same('under')], answer: 0, why: bi('They are higher than the table and do not touch it.', 'चश्मा मेज़ से ऊपर है, उसे छू नहीं रहा।'), scene: place('above') },
        { question: bi('The spectacles are ___ the window.', 'चश्मा खिड़की के ___ है।'), options: [same('near'), same('among'), same('in')], answer: 0, why: bi('They are close to the window.', 'चश्मा खिड़की के पास है।'), scene: place('near') },
      ],
    },
    {
      id: 'c5-english-ch1-spelling-quiz',
      kind: 'quiz',
      title: bi('Which spelling is right?', 'कौन-सी वर्तनी सही है?'),
      intro: bi('Read every letter. Choose the word that is spelt right.', 'हर अक्षर पढ़ो। सही लिखा शब्द चुनो।'),
      rounds: SPELLINGS.filter(([right]) => ['vegetables', 'balloon', 'spectacles', 'carpenter', 'receive', 'principal'].includes(right)).map(([right, a, b]) => ({
        question: bi('Which spelling is right?', 'कौन-सी वर्तनी सही है?'),
        options: [same(right), same(a), same(b)],
        answer: 0,
        why: bi(`It is spelt ${right.split('').join('-')}.`, `सही वर्तनी: ${right.split('').join('-')}।`),
      })),
    },
    {
      id: 'c5-english-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Papa has lost his spectacles.'), isTrue: true, why: bi('He is searching for them everywhere.', 'वे उन्हें हर जगह ढूँढ रहे हैं।') },
        { statement: same('Papa can read the newspaper without spectacles.'), isTrue: false, why: bi('Without them he cannot read it.', 'चश्मे के बिना वे अख़बार नहीं पढ़ पाते।') },
        { statement: same('Papa looks under his chair.'), isTrue: true, why: bi('He glances under the chair.', 'वे कुर्सी के नीचे झाँकते हैं।') },
        { statement: same('Papa finds the spectacles in the kitchen.'), isTrue: false, why: bi('They were on his head.', 'चश्मा उनके सिर पर था।') },
        { statement: same('A pair of shoes means two shoes.'), isTrue: true, why: bi('A pair is two things used together.', 'pair यानी साथ काम आने वाली दो चीज़ें।') },
        { statement: same('In ascending order, the biggest thing comes first.'), isTrue: false, why: bi('The smallest comes first. The biggest comes last.', 'सबसे छोटा पहले आता है, सबसे बड़ा आख़िर में।') },
      ],
    },
    {
      id: 'c5-english-ch1-ascending',
      kind: 'order',
      title: bi('Ascending order', 'आरोही क्रम (ascending order)'),
      intro: bi('Put the smallest or lightest first and the biggest or heaviest last.', 'सबसे छोटा या हल्का पहले, सबसे बड़ा या भारी आख़िर में रखो।'),
      rounds: [
        { prompt: bi('Fruits: light to heavy', 'फल: हल्के से भारी'), items: FRUITS_UP.map(same), why: bi('A cherry is the lightest. A watermelon is the heaviest.', 'चेरी सबसे हल्की, तरबूज़ सबसे भारी।') },
        { prompt: bi('Numbers: small to big', 'संख्याएँ: छोटी से बड़ी'), items: NUMBERS_UP.map(same), why: bi('14, 29, 47, 91 go from small to big.', '14, 29, 47, 91: छोटी से बड़ी।') },
        { prompt: bi('Animals: light to heavy', 'जानवर: हल्के से भारी'), items: ANIMALS_UP.map(same), why: bi('A squirrel is the lightest. An elephant is the heaviest.', 'गिलहरी सबसे हल्की, हाथी सबसे भारी।') },
        { prompt: bi('Birds: small to big', 'पक्षी: छोटे से बड़े'), items: BIRDS_UP.map(same), why: bi('A sparrow is the smallest bird here. An eagle is the biggest.', 'गौरैया सबसे छोटी, चील सबसे बड़ी।') },
        { prompt: bi('Cloths: small to big', 'कपड़े: छोटे से बड़े'), items: CLOTHS_UP.map(same), why: bi('A handkerchief is small. A bedsheet covers a whole bed.', 'रूमाल छोटा है। चादर पूरे बिस्तर को ढकती है।') },
      ],
    },
    {
      id: 'c5-english-ch1-pair-fill',
      kind: 'fill_blank',
      title: bi('A pair of ...', 'जोड़ा: a pair of ...'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('We cut paper with a pair of ___.'), options: [same('scissors'), same('socks'), same('earrings')], answer: 0, why: bi('Scissors cut paper.', 'कैंची (scissors) से कागज़ कटता है।') },
        { sentence: same('I wear a pair of ___ on my feet.'), options: [same('socks'), same('gloves'), same('spectacles')], answer: 0, why: bi('Socks go on the feet.', 'मोज़े (socks) पैरों में पहनते हैं।') },
        { sentence: same('She wears a pair of ___ in her ears.'), options: [same('earrings'), same('trousers'), same('shoes')], answer: 0, why: bi('Earrings go in the ears.', 'बालियाँ (earrings) कानों में पहनते हैं।') },
        { sentence: same('Papa needs his pair of ___ to read.'), options: [same('spectacles'), same('rackets'), same('socks')], answer: 0, why: bi('Spectacles help him see the words.', 'चश्मे से उन्हें शब्द दिखते हैं।') },
        { sentence: same('Two friends play badminton with a pair of ___.'), options: [same('rackets'), same('gloves'), same('scissors')], answer: 0, why: bi('We hit the shuttle with rackets.', 'बैडमिंटन रैकेट (rackets) से खेलते हैं।') },
        { sentence: same('He wears a pair of ___ on his legs.'), options: [same('trousers'), same('earrings'), same('gloves')], answer: 0, why: bi('Trousers cover the legs.', 'पतलून (trousers) टाँगों पर पहनते हैं।') },
      ],
    },
    {
      id: 'c5-english-ch1-story-fill',
      kind: 'fill_blank',
      title: bi('Papa’s search: place and time words', 'पापा की खोज: स्थान और समय के शब्द'),
      intro: bi('Fill each gap with in, around, above, among, on, before or after.', 'हर खाली जगह में in, around, above, among, on, before या after भरो।'),
      rounds: [
        { sentence: same('Papa leaves his spectacles ___ odd places.'), options: [same('in'), same('above'), same('after')], answer: 0, why: bi('We say “in odd places”.', 'हम कहते हैं “in odd places”।') },
        { sentence: same('We hunted for them ___ the whole house.'), options: [same('around'), same('on'), same('before')], answer: 0, why: bi('Around the house means in every part of it.', 'around the house = घर में चारों ओर।') },
        { sentence: same('The big box came up ___ our waists.'), options: [same('above'), same('among'), same('in')], answer: 0, why: bi('The box was higher than our waists.', 'डिब्बा हमारी कमर से ऊँचा था।') },
        { sentence: same('He looked ___ the many newspapers.'), options: [same('among'), same('above'), same('after')], answer: 0, why: bi('Among means in the middle of many things.', 'among = कई चीज़ों के बीच।') },
        { sentence: same('The newspapers were lying ___ the table.'), options: [same('on'), same('among'), same('before')], answer: 0, why: bi('They were on the top of the table.', 'अख़बार मेज़ के ऊपर थे।') },
        { sentence: same('He hunted for two hours ___ he gave up.'), options: [same('before'), same('after'), same('around')], answer: 0, why: bi('First he hunted, then he gave up.', 'पहले खोजा, फिर हार मानी।') },
        { sentence: same('He sat on the bed ___ one final look.'), options: [same('after'), same('before'), same('on')], answer: 0, why: bi('First the last look, then he sat.', 'पहले आख़िरी बार देखा, फिर बैठे।') },
      ],
    },
    {
      id: 'c5-english-ch1-match',
      kind: 'match',
      title: bi('Match the words', 'शब्दों के जोड़े बनाओ'),
      intro: bi('Join each word to its partner.', 'हर शब्द को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each word to its opposite.', 'हर शब्द को उसके उलटे शब्द से जोड़ो।'), pairs: [{ left: same('near'), right: same('far') }, { left: same('clean'), right: same('dirty') }, { left: same('inside'), right: same('outside') }, { left: same('bright'), right: same('dark') }], why: bi('Each pair means the opposite.', 'हर जोड़े के अर्थ उलटे हैं।') },
        { prompt: bi('Join each word to its opposite.', 'हर शब्द को उसके उलटे शब्द से जोड़ो।'), pairs: [{ left: same('yes'), right: same('no') }, { left: same('big'), right: same('small') }, { left: same('happy'), right: same('sad') }, { left: same('fast'), right: same('slow') }], why: bi('These are crossword answers and their clues.', 'ये वर्ग पहेली के उत्तर और संकेत हैं।') },
        { prompt: bi('Join each word to its opposite.', 'हर शब्द को उसके उलटे शब्द से जोड़ो।'), pairs: [{ left: same('hot'), right: same('cold') }, { left: same('sold'), right: same('bought') }, { left: same('before'), right: same('after') }, { left: same('above'), right: same('under') }], why: bi('Each word has the opposite meaning of its partner.', 'हर शब्द का अर्थ साथी से उलटा है।') },
        { prompt: bi('Join each new word to its meaning.', 'हर नए शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('spectacles'), right: same('glasses to see') }, { left: same('pair'), right: same('two used together') }, { left: same('glanced'), right: same('looked quickly') }, { left: same('searching'), right: same('looking for') }], why: bi('These are the new words of the poem.', 'ये कविता के नए शब्द हैं।') },
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('sun'), right: same('it shines in the sky') }, { left: same('son'), right: same('a boy child') }, { left: same('hare'), right: same('an animal') }, { left: same('hair'), right: same('it grows on the head') }], why: bi('The words look alike but mean different things.', 'शब्द मिलते-जुलते हैं, पर अर्थ अलग हैं।') },
      ],
    },
    {
      id: 'c5-english-ch1-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Where did Papa look?', 'पापा ने कहाँ देखा?'), bins: [bi('He looked here', 'यहाँ देखा'), bi('Not in the poem', 'कविता में नहीं')], items: [{ text: same('in his pockets'), bin: 0 }, { text: same('under his chair'), bin: 0 }, { text: same('near the window'), bin: 0 }, { text: same('in the car'), bin: 1 }, { text: same('on the roof'), bin: 1 }, { text: same('in the garden'), bin: 1 }], why: bi('The poem names the pockets, the chair and the window.', 'कविता में जेबें, कुर्सी और खिड़की हैं।') },
        { prompt: bi('Without spectacles, what can Papa do?', 'चश्मे के बिना पापा क्या कर पाते हैं?'), bins: [bi('He cannot do it', 'नहीं कर पाते'), bi('He can do it', 'कर पाते हैं')], items: [{ text: same('read the newspaper'), bin: 0 }, { text: same('watch TV'), bin: 0 }, { text: same('cut the vegetables'), bin: 0 }, { text: same('walk to the window'), bin: 1 }, { text: same('look in his pockets'), bin: 1 }], why: bi('Reading, TV and cutting need clear eyes.', 'पढ़ने, टीवी और काटने के लिए साफ़ दिखना चाहिए।') },
        { prompt: bi('Place word or time word?', 'स्थान का शब्द या समय का शब्द?'), bins: [bi('Place', 'स्थान'), bi('Time', 'समय')], items: [{ text: same('in'), bin: 0 }, { text: same('on'), bin: 0 }, { text: same('above'), bin: 0 }, { text: same('among'), bin: 0 }, { text: same('before'), bin: 1 }, { text: same('after'), bin: 1 }], why: bi('before and after tell when. The others tell where.', 'before, after बताते हैं कब; बाकी बताते हैं कहाँ।') },
        { prompt: bi('Spelt right or wrong?', 'सही लिखा या गलत?'), bins: [bi('Right', 'सही'), bi('Wrong', 'गलत')], items: [{ text: same('water'), bin: 0 }, { text: same('fruit'), bin: 0 }, { text: same('house'), bin: 0 }, { text: same('watter'), bin: 1 }, { text: same('friut'), bin: 1 }, { text: same('hause'), bin: 1 }], why: bi('water, fruit and house are spelt right.', 'water, fruit, house सही लिखे हैं।') },
        { prompt: bi('Lighter or heavier than an apple?', 'सेब से हल्का या भारी?'), bins: [bi('Lighter', 'हल्का'), bi('Heavier', 'भारी')], items: [{ text: same('cherry'), bin: 0 }, { text: same('strawberry'), bin: 0 }, { text: same('sparrow'), bin: 0 }, { text: same('watermelon'), bin: 1 }, { text: same('elephant'), bin: 1 }, { text: same('ox'), bin: 1 }], why: bi('Small fruit and a sparrow are light. The others are heavy.', 'छोटे फल और गौरैया हल्के हैं; बाकी भारी।') },
      ],
    },
  ],
};

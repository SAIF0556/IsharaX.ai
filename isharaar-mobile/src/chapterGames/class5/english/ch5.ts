/**
 * Chapter games for Class 5 English (Santoor), chapter 5: The Frog (मेंढक).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (life cycle, e and a pairs, sequence words) come from the lesson file, so games and pictures agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class5/english/kit';
import { E_TO_A, LIFE_CYCLE, SEQUENCE } from '@/lineart/lessons/class5/english/ch5';

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 115], size);
  });
const frogTongue = picture(d => {
  ground(d, 200);
  pic(d, 'frog', [110, 170], 30);
  d.path([[138, 160], [190, 130], [230, 110]], { role: 'accent', stroke: 3 });
  d.line([228, 106], [238, 106], { stroke: 3 });
});
const frogGrass = picture(d => {
  ground(d, 200);
  for (let i = 0; i < 20; i++) {
    d.line([60 + i * 10, 200], [60 + i * 10 + (i % 2 === 0 ? -4 : 4), 160 - (i % 3) * 8], { role: 'primary', stroke: 2.5 });
  }
  pic(d, 'frog', [160, 186], 12);
});

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 5,
  topicId: 'class5.english.5',
  games: [
    {
      id: 'c5-english-ch5-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: The Frog', 'कविता: The Frog'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Where does the frog like to sit?', 'मेंढक कहाँ बैठना पसंद करता है?'), options: [same('in ponds and rain'), same('on hot sand'), same('in a tree hole')], answer: 0, why: bi('It likes ponds, rain and damp places.', 'उसे तालाब, बारिश और नम जगहें पसंद हैं।') },
        { question: bi('How does the frog catch its food?', 'मेंढक खाना कैसे पकड़ता है?'), options: [same('with its feet'), same('with its tongue'), same('with its teeth')], answer: 1, why: bi('It flicks out its long tongue.', 'वह अपनी लंबी जीभ बाहर निकालता है।'), scene: frogTongue },
        { question: bi('What helps the frog hide?', 'मेंढक को छिपने में क्या मदद करता है?'), options: [same('its loud croak'), same('its webbed feet'), same('colours like the grass')], answer: 2, why: bi('Its colours match the plants and grass.', 'उसके रंग पौधों और घास से मिलते हैं।'), scene: frogGrass },
        { question: bi('What helps the frog swim?', 'मेंढक को तैरने में क्या मदद करता है?'), options: [same('webbed feet'), same('a long tail'), same('wings')], answer: 0, why: bi('Skin between the toes pushes the water.', 'उँगलियों के बीच की चमड़ी पानी धकेलती है।') },
        { question: bi('Which animal must the frog beware of?', 'मेंढक को किससे सावधान रहना चाहिए?'), options: [same('a butterfly'), same('a snake'), same('a fish')], answer: 1, why: bi('Snakes can catch frogs.', 'साँप मेंढक को पकड़ सकते हैं।'), scene: one('snake', 60) },
        { question: bi('What is a young frog that swims like a fish?', 'मछली जैसा तैरने वाला छोटा मेंढक क्या है?'), options: [same('a froglet'), same('an egg'), same('a tadpole')], answer: 2, why: bi('A tadpole has a tail and swims.', 'टैडपोल पूँछ से तैरता है।') },
      ],
    },
    {
      id: 'c5-english-ch5-water-animals',
      kind: 'quiz',
      title: bi('Animals of the water', 'पानी के जीव'),
      intro: bi('Look at the picture. Choose its name.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('Which animal has eight arms?', 'किसकी आठ भुजाएँ हैं?'), options: [same('octopus'), same('starfish'), same('jellyfish')], answer: 0, why: bi('An octopus has eight arms.', 'ऑक्टोपस की आठ भुजाएँ होती हैं।'), scene: one('octopus', 60) },
        { question: bi('What is this five-armed animal?', 'पाँच भुजाओं वाला यह जीव क्या है?'), options: [same('seahorse'), same('starfish'), same('frog')], answer: 1, why: bi('Most starfish have five arms.', 'ज़्यादातर तारामछली की पाँच भुजाएँ होती हैं।'), scene: one('starfish', 60) },
        { question: bi('Which fish puffs up into a spiky ball?', 'कौन-सी मछली काँटेदार गेंद जैसी फूलती है?'), options: [same('catfish'), same('seahorse'), same('puffer fish')], answer: 2, why: bi('A puffer fish blows itself up.', 'पफ़र मछली खुद को फुला लेती है।'), scene: one('puffer', 50) },
        { question: bi('Which animal swims standing upright?', 'कौन-सा जीव सीधा खड़ा होकर तैरता है?'), options: [same('seahorse'), same('dolphin'), same('octopus')], answer: 0, why: bi('A seahorse swims upright.', 'समुद्री घोड़ा सीधा तैरता है।'), scene: one('seahorse', 70) },
        { question: bi('India’s national aquatic animal is the Ganges river ___.', 'भारत का राष्ट्रीय जलीय जीव: गंगा नदी की ___।'), options: [same('turtle'), same('dolphin'), same('crocodile')], answer: 1, why: bi('The Ganges river dolphin.', 'गंगा नदी की डॉल्फ़िन।'), scene: one('dolphin', 80) },
      ],
    },
    {
      id: 'c5-english-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('A frog lives on land and in water.'), isTrue: true, why: bi('Frogs live in both.', 'मेंढक दोनों जगह रहते हैं।') },
        { statement: same('A fish breathes with lungs.'), isTrue: false, why: bi('A fish breathes with gills.', 'मछली गलफड़ों से साँस लेती है।') },
        { statement: same('A toad has dry, bumpy skin.'), isTrue: true, why: bi('A frog has smooth, moist skin.', 'मेंढक की चमड़ी चिकनी और नम होती है।') },
        { statement: same('Dew forms on grass in the early morning.'), isTrue: true, why: bi('Tiny drops of water form at dawn.', 'सुबह छोटी बूँदें बनती हैं।') },
        { statement: same('A tadpole has legs and no tail.'), isTrue: false, why: bi('A tadpole has a tail; legs come later.', 'टैडपोल की पूँछ होती है; टाँगें बाद में आती हैं।') },
        { statement: same('The river dolphin finds its way by echoes.'), isTrue: true, why: bi('It cannot see well.', 'वह ठीक से देख नहीं पाती।') },
      ],
    },
    {
      id: 'c5-english-ch5-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('A frog’s life', 'मेंढक का जीवन'), items: LIFE_CYCLE.map(same), why: bi('Eggs, tadpole, froglet, then frog.', 'अंडे, टैडपोल, छोटा मेंढक, फिर मेंढक।') },
        { prompt: bi('Words for steps', 'कदमों के शब्द'), items: SEQUENCE.map(same), why: bi('First starts; Lastly ends.', 'First से शुरू, Lastly पर खत्म।') },
        { prompt: bi('Draw a duck', 'बत्तख बनाओ'), items: [same('the oval body'), same('the round head'), same('the beak'), same('the eye'), same('the wing and feet')], why: bi('Big shapes first, small parts last.', 'पहले बड़े आकार, फिर छोटे हिस्से।') },
        { prompt: bi('Make a sentence', 'वाक्य बनाओ'), items: [same('The'), same('frog'), same('jumps'), same('high.')], why: bi('Who, then what it does.', 'कौन, फिर क्या करता है।') },
        { prompt: bi('Parts of a message', 'संदेश के हिस्से'), items: [same('Dear Reader,'), same('a few lines'), same('Your friend,'), same('Hopper')], why: bi('Greeting, lines, closing, name.', 'अभिवादन, पंक्तियाँ, समापन, नाम।') },
      ],
    },
    {
      id: 'c5-english-ch5-fill',
      kind: 'fill_blank',
      title: bi('Joining words', 'जोड़ने वाले शब्द'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('The frog sits on a leaf ___ waits for flies.'), options: [same('and'), same('or'), same('because')], answer: 0, why: bi('and adds one more action.', 'and एक और काम जोड़ता है।') },
        { sentence: same('Is that a frog ___ a toad?'), options: [same('so'), same('or'), same('and')], answer: 1, why: bi('or gives a choice.', 'or विकल्प देता है।') },
        { sentence: same('The frog is small ___ very brave.'), options: [same('because'), same('or'), same('but')], answer: 2, why: bi('but shows something different.', 'but उलटी बात बताता है।') },
        { sentence: same('It rained all night, ___ the pond was full.'), options: [same('so'), same('but'), same('or')], answer: 0, why: bi('so gives the result.', 'so नतीजा बताता है।') },
        { sentence: same('The frog hid ___ it saw a snake.'), options: [same('or'), same('because'), same('and')], answer: 1, why: bi('because gives the reason.', 'because कारण बताता है।') },
      ],
    },
    {
      id: 'c5-english-ch5-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('hop'), right: same('a small jump') }, { left: same('damp'), right: same('a little wet') }, { left: same('beware'), right: same('be careful') }, { left: same('muddy'), right: same('full of wet soil') }], why: bi('These are the new words of the poem.', 'ये कविता के नए शब्द हैं।') },
        { prompt: bi('Change e to a.', 'e को a में बदलो।'), pairs: E_TO_A.slice(0, 4).map(([e, a]) => ({ left: same(e), right: same(a) })), why: bi('Only the middle letter changes.', 'बस बीच का अक्षर बदलता है।') },
        { prompt: bi('Join each animal to a fact.', 'हर जीव को उसकी बात से जोड़ो।'), pairs: [{ left: same('octopus'), right: same('eight arms') }, { left: same('starfish'), right: same('five arms') }, { left: same('jellyfish'), right: same('no bones') }, { left: same('seahorse'), right: same('swims upright') }], why: bi('Facts from Let us Explore.', 'ये जानने वाली बातें हैं।') },
        { prompt: bi('Who breathes how?', 'कौन कैसे साँस लेता है?'), pairs: [{ left: same('fish'), right: same('gills') }, { left: same('grown frog'), right: same('lungs') }, { left: same('webbed feet'), right: same('swimming') }], why: bi('Fish use gills; frogs use lungs.', 'मछली गलफड़े, मेंढक फेफड़े।') },
        { prompt: bi('Join each body part to its use.', 'हर अंग को उसके काम से जोड़ो।'), pairs: [{ left: same('long tongue'), right: same('catch insects') }, { left: same('webbed feet'), right: same('swim with ease') }, { left: same('strong legs'), right: same('hop high') }, { left: same('green colour'), right: same('hide in grass') }], why: bi('Each part helps the frog.', 'हर अंग मेंढक की मदद करता है।') },
      ],
    },
    {
      id: 'c5-english-ch5-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Frog or toad?', 'मेंढक या टोड?'), bins: [same('frog'), same('toad')], items: [{ text: same('smooth skin'), bin: 0 }, { text: same('moist skin'), bin: 0 }, { text: same('long legs'), bin: 0 }, { text: same('dry skin'), bin: 1 }, { text: same('bumpy skin'), bin: 1 }, { text: same('short legs'), bin: 1 }], why: bi('Frogs are smooth with long legs; toads are bumpy with short legs.', 'मेंढक चिकना, टोड खुरदरा।') },
        { prompt: bi('Lives only in water, or on land and in water?', 'सिर्फ़ पानी में, या ज़मीन और पानी दोनों में?'), bins: [bi('Only water', 'सिर्फ़ पानी'), bi('Land and water', 'ज़मीन और पानी')], items: [{ text: same('fish'), bin: 0 }, { text: same('octopus'), bin: 0 }, { text: same('jellyfish'), bin: 0 }, { text: same('frog'), bin: 1 }, { text: same('crocodile'), bin: 1 }, { text: same('duck'), bin: 1 }], why: bi('Frogs, crocodiles and ducks also go on land.', 'मेंढक, मगरमच्छ और बत्तख ज़मीन पर भी जाते हैं।') },
        { prompt: bi('Which joining word fits?', 'कौन-सा जोड़ने वाला शब्द?'), bins: [bi('Adds', 'जोड़ता है'), bi('Gives a reason', 'कारण')], items: [{ text: same('and'), bin: 0 }, { text: same('also'), bin: 0 }, { text: same('because'), bin: 1 }, { text: same('since'), bin: 1 }], why: bi('and adds; because tells why.', 'and जोड़ता है; because कारण बताता है।') },
        { prompt: bi('Does it start with f?', 'क्या यह f से शुरू होता है?'), bins: [bi('Starts with f', 'f से'), bi('Other letter', 'दूसरा अक्षर')], items: [{ text: same('frog'), bin: 0 }, { text: same('fly'), bin: 0 }, { text: same('fish'), bin: 0 }, { text: same('pond'), bin: 1 }, { text: same('toad'), bin: 1 }, { text: same('snake'), bin: 1 }], why: bi('Look at the first letter.', 'पहला अक्षर देखो।') },
        { prompt: bi('Wet or dry?', 'गीला या सूखा?'), bins: [bi('Wet', 'गीला'), bi('Dry', 'सूखा')], items: [{ text: same('a pond'), bin: 0 }, { text: same('dew on grass'), bin: 0 }, { text: same('a muddy drain'), bin: 0 }, { text: same('desert sand'), bin: 1 }, { text: same('a toad’s skin'), bin: 1 }], why: bi('Frogs like wet places.', 'मेंढक को गीली जगह पसंद है।') },
      ],
    },
  ],
};

/**
 * Chapter games for Class 5 English (Santoor), chapter 4: The Wise Parrot (समझदार तोता).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (collective nouns, phrases, perfect forms, ai and oi pairs) come from the lesson file.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class5/english/kit';
import { AI_OI, COLLECTIVES, PERFECT_FORMS, PHRASES, SANCTUARIES } from '@/lineart/lessons/class5/english/ch4';

/** A small golden cage with the parrot on its perch. */
const caged = picture(d => {
  ground(d, 210);
  d.path(Array.from({ length: 13 }, (_, i): [number, number] => [160 + 50 * Math.cos(Math.PI + (i * Math.PI) / 12), 70 + 25 * Math.sin(Math.PI + (i * Math.PI) / 12)]), { role: 'accent', stroke: 3 });
  for (let i = 0; i < 6; i++) {
    d.line([110 + i * 20, 70], [110 + i * 20, 190], { role: 'accent', stroke: 2 });
  }
  d.line([110, 190], [210, 190], { role: 'accent', stroke: 4 });
  d.line([125, 140], [195, 140], { stroke: 3 });
  pic(d, 'parrot', [160, 124], 16);
});
const fallen = picture(d => {
  ground(d, 200);
  thing(d, 'tree', { at: [160, 200], size: 70 });
  pic(d, 'parrot', [130, 70], 10);
  pic(d, 'parrot', [190, 80], 10);
  pic(d, 'parrot', [160, 188], 10);
});
const flight = picture(d => {
  pic(d, 'window', [90, 120], 60);
  pic(d, 'parrot', [240, 60], 18);
});
const group = (word: string, pts: Array<[number, number]>, size: number) =>
  picture(d => {
    pts.forEach(p => pic(d, word, p, size));
  });

const collective = (members: string) => COLLECTIVES.find(([, g]) => g === members)?.[0] ?? '';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 4,
  topicId: 'class5.english.4',
  games: [
    {
      id: 'c5-english-ch4-story-quiz',
      kind: 'quiz',
      title: bi('The story: The Wise Parrot', 'कहानी: The Wise Parrot'),
      intro: bi('Think about the story. Choose one answer.', 'कहानी के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('What was the parrot’s cage made of?', 'तोते का पिंजरा किससे बना था?'), options: [same('gold'), same('wood'), same('iron')], answer: 0, why: bi('It was a cage of gold.', 'पिंजरा सोने का था।'), scene: caged },
        { question: bi('Why did the merchant like his parrot so much?', 'व्यापारी को तोता इतना प्यारा क्यों था?'), options: [same('It told him stories.'), same('It laid eggs.'), same('It guarded the house.')], answer: 0, why: bi('It was clever and told stories.', 'वह चतुर था और कहानियाँ सुनाता था।') },
        { question: bi('What message did the parrot send?', 'तोते ने क्या संदेश भेजा?'), options: [same('greetings to its friends'), same('a request for food'), same('a warning about rain')], answer: 0, why: bi('It sent its greetings from the cage.', 'उसने पिंजरे से अपना नमस्ते भेजा।') },
        { question: bi('What did one forest parrot do?', 'जंगल के एक तोते ने क्या किया?'), options: [same('It fell down still.'), same('It sang a song.'), same('It flew to the merchant.')], answer: 0, why: bi('It dropped from the tree like a stone.', 'वह पत्थर की तरह पेड़ से गिरा।'), scene: fallen },
        { question: bi('Where did the merchant put his still parrot?', 'व्यापारी ने बेहिस तोते को कहाँ रखा?'), options: [same('on the table'), same('on the windowsill'), same('in a box')], answer: 1, why: bi('He placed it on the windowsill, and it flew off.', 'उसने उसे खिड़की की चौखट पर रखा, और वह उड़ गया।'), scene: flight },
        { question: bi('Who taught the pet parrot the trick?', 'पालतू तोते को चाल किसने सिखाई?'), options: [same('the merchant'), same('a forest parrot'), same('a cat')], answer: 1, why: bi('Its friend in the forest showed it how.', 'जंगल के दोस्त ने उसे तरीका दिखाया।') },
      ],
    },
    {
      id: 'c5-english-ch4-group-quiz',
      kind: 'quiz',
      title: bi('Group words', 'समूह के शब्द'),
      intro: bi('Look at the picture. Choose the group word.', 'चित्र देखो। समूह का शब्द चुनो।'),
      rounds: [
        { question: bi('A ___ of sheep', 'A ___ of sheep (भेड़ों का झुंड)'), options: [same('flock'), same('swarm'), same('bunch')], answer: 0, why: bi('Sheep move in a flock.', 'भेड़ें flock में चलती हैं।'), scene: group('sheep', [[90, 140], [160, 150], [230, 140]], 24) },
        { question: bi('A ___ of bees', 'A ___ of bees (मधुमक्खियों का झुंड)'), options: [same('pack'), same('swarm'), same('army')], answer: 1, why: bi('Bees fly in a swarm.', 'मधुमक्खियाँ swarm में उड़ती हैं।'), scene: group('bee', [[110, 90], [170, 70], [220, 110], [150, 140], [200, 160]], 16) },
        { question: bi('A ___ of keys', 'A ___ of keys (चाबियों का गुच्छा)'), options: [same('flight'), same('flock'), same(collective('keys'))], answer: 2, why: bi('Keys on one ring are a bunch.', 'एक छल्ले की चाबियाँ bunch हैं।'), scene: group('key', [[90, 110], [160, 135], [230, 110]], 26) },
        { question: bi('A ___ of wolves', 'A ___ of wolves (भेड़ियों का झुंड)'), options: [same(collective('wolves')), same('bouquet'), same('swarm')], answer: 0, why: bi('Wolves hunt in a pack.', 'भेड़िये pack में शिकार करते हैं।'), scene: group('wolf', [[90, 140], [160, 150], [230, 140]], 24) },
        { question: bi('A ___ of ants', 'A ___ of ants (चींटियों का दल)'), options: [same('flock'), same(collective('ants')), same('bunch')], answer: 1, why: bi('Ants march like an army.', 'चींटियाँ army की तरह चलती हैं।'), scene: group('ant', [[70, 160], [120, 160], [170, 160], [220, 160], [270, 160]], 12) },
        { question: bi('A ___ of parrots', 'A ___ of parrots (तोतों का झुंड)'), options: [same('pack'), same('army'), same(collective('parrots'))], answer: 2, why: bi('Birds flying together are a flight.', 'साथ उड़ते पक्षी flight हैं।'), scene: group('parrot', [[100, 90], [160, 70], [220, 100]], 18) },
      ],
    },
    {
      id: 'c5-english-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The parrot was happy in its golden cage.'), isTrue: false, why: bi('It longed for the open sky.', 'वह खुले आकाश के लिए तरसता था।') },
        { statement: same('The merchant set the parrot free before his trip.'), isTrue: false, why: bi('He said no; he could not bear to lose it.', 'उसने मना किया।') },
        { statement: same('The forest parrot did not really die.'), isTrue: true, why: bi('Its fall was a message to the pet.', 'उसका गिरना एक संदेश था।') },
        { statement: same('The pet parrot escaped by a trick.'), isTrue: true, why: bi('It lay still and was taken out.', 'वह बेहिस पड़ा रहा और बाहर निकाला गया।') },
        { statement: same(`${SANCTUARIES.largest[0]} is the oldest bird sanctuary in India.`), isTrue: false, why: bi(`${SANCTUARIES.oldest[0]} is the oldest; ${SANCTUARIES.largest[0]} is the largest.`, `${SANCTUARIES.oldest[0]} सबसे पुराना है।`) },
        { statement: same(`India has more than ${SANCTUARIES.count} bird sanctuaries.`), isTrue: true, why: bi('The passage says so.', 'पाठ में यही लिखा है।') },
      ],
    },
    {
      id: 'c5-english-ch4-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी क्रम में लगाओ'),
      intro: bi('Put the cards in the order they happen.', 'कार्ड घटनाओं के क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The start of the story', 'कहानी की शुरुआत'), items: [same('The parrot wants freedom.'), same('The merchant plans a trip.'), same('The parrot asks to fly.'), same('It sends a message.')], why: bi('This is how the story begins.', 'कहानी ऐसे शुरू होती है।') },
        { prompt: bi('In the forest', 'जंगल में'), items: [same('The merchant sees parrots.'), same('He gives the message.'), same('One parrot falls.'), same('He hurries away.')], why: bi('This happens in the forest.', 'जंगल में यही होता है।') },
        { prompt: bi('The end of the story', 'कहानी का अंत'), items: [same('He tells his pet.'), same('The pet falls still.'), same('He puts it on the sill.'), same('It flies away.')], why: bi('The trick works at the end.', 'अंत में चाल काम करती है।') },
        { prompt: bi('Make a bird feeder', 'bird feeder बनाओ'), items: [same('Take an old bottle.'), same('Cut a window with an adult.'), same('Fill it with grains.'), same('Hang it in the shade.')], why: bi('Get it, cut it, fill it, hang it.', 'लो, काटो, भरो, टाँगो।') },
        { prompt: bi('Meera and the dog', 'Meera और कुत्ता'), items: [same('Meera stepped out.'), same('She came across a dog.'), same('She looked after it.'), same('Its pain went away.')], why: bi('The phrases tell the story in order.', 'phrases कहानी को क्रम से बताते हैं।') },
      ],
    },
    {
      id: 'c5-english-ch4-fill',
      kind: 'fill_blank',
      title: bi('has, have and phrases', 'has, have और phrases'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('Asha ___ painted a rainbow.'), options: [same('has'), same('have')], answer: 0, why: bi('One name takes has.', 'एक नाम के साथ has।') },
        { sentence: same('We ___ finished our lunch.'), options: [same('has'), same('have')], answer: 1, why: bi('We takes have.', 'We के साथ have।') },
        { sentence: same(`My uncle has ___ a new bicycle.`), options: [same('buy'), same(PERFECT_FORMS.find(([v]) => v === 'buy')?.[1] ?? 'bought'), same('buys')], answer: 1, why: bi('After has comes the done form: bought.', 'has के बाद तीसरा रूप: bought।') },
        { sentence: same('They have ___ a play for the class.'), options: [same('written'), same('write'), same('wrote')], answer: 0, why: bi('After have comes written.', 'have के बाद written।') },
        { sentence: same('The kite is ___ fall from the tree.'), options: [same('about to'), same('all over'), same('went away')], answer: 0, why: bi(`about to means ${PHRASES.find(([p]) => p === 'about to')?.[1] ?? 'just going to'}.`, 'about to = बस होने ही वाला।') },
        { sentence: same('Please ___ my plants while I am away.'), options: [same('came across'), same('look after'), same('stepped out')], answer: 1, why: bi('look after means take care of.', 'look after = देखभाल करना।') },
      ],
    },
    {
      id: 'c5-english-ch4-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each group word to its group.', 'हर समूह शब्द को उसके समूह से जोड़ो।'), pairs: COLLECTIVES.slice(0, 4).map(([n, g]) => ({ left: same(`a ${n} of`), right: same(g) })), why: bi('Each group has its own word.', 'हर समूह का अपना शब्द है।') },
        { prompt: bi('Join each phrase to its meaning.', 'हर phrase को उसके अर्थ से जोड़ो।'), pairs: PHRASES.filter(([p]) => ['all over', 'came across', 'look after', 'stepped out'].includes(p)).map(([p, m]) => ({ left: same(p), right: same(m) })), why: bi('Phrases are word groups with one meaning.', 'phrase = एक अर्थ वाला शब्द समूह।') },
        { prompt: bi('Join each verb to its done form.', 'हर verb को उसके तीसरे रूप से जोड़ो।'), pairs: PERFECT_FORMS.slice(0, 4).map(([v, d]) => ({ left: same(v), right: same(d) })), why: bi('These come after has or have.', 'ये has/have के बाद आते हैं।') },
        { prompt: bi('Change ai to oi.', 'ai को oi में बदलो।'), pairs: AI_OI.slice(1).map(([a, o]) => ({ left: same(a), right: same(o) })), why: bi('Only the a changes to o.', 'बस a की जगह o आता है।') },
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('merchant'), right: same('a person who trades') }, { left: same('perch'), right: same('a bar for a bird') }, { left: same('distressed'), right: same('very upset') }, { left: same('tender'), right: same('soft and fresh') }], why: bi('These are the new words of the story.', 'ये कहानी के नए शब्द हैं।') },
      ],
    },
    {
      id: 'c5-english-ch4-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Does it take has or have?', 'has आएगा या have?'), bins: [same('has'), same('have')], items: [{ text: same('she'), bin: 0 }, { text: same('he'), bin: 0 }, { text: same('the parrot'), bin: 0 }, { text: same('I'), bin: 1 }, { text: same('we'), bin: 1 }, { text: same('they'), bin: 1 }], why: bi('he, she, it, one thing: has. I, you, we, they: have.', 'he/she/it: has; I/we/they: have।') },
        { prompt: bi('ai word or oi word?', 'ai वाला या oi वाला?'), bins: [same('ai'), same('oi')], items: [...AI_OI.slice(0, 3).map(([a]) => ({ text: same(a), bin: 0 })), ...AI_OI.slice(2).map(([, o]) => ({ text: same(o), bin: 1 }))], why: bi('Look at the letters after the first one.', 'अक्षर देखो।') },
        { prompt: bi('Can this bird fly?', 'क्या यह पक्षी उड़ सकता है?'), bins: [bi('Flies', 'उड़ता है'), bi('Cannot fly', 'नहीं उड़ता')], items: [{ text: same('parrot'), bin: 0 }, { text: same('sparrow'), bin: 0 }, { text: same('pigeon'), bin: 0 }, { text: same('seagull'), bin: 0 }, { text: same('ostrich'), bin: 1 }, { text: same('penguin'), bin: 1 }], why: bi('Ostriches and penguins cannot fly.', 'शुतुरमुर्ग और पेंगुइन नहीं उड़ते।') },
        { prompt: bi('Living things or objects?', 'जीव या चीज़ें?'), bins: [bi('Living', 'जीव'), bi('Objects', 'चीज़ें')], items: [{ text: same('a flock of sheep'), bin: 0 }, { text: same('a swarm of bees'), bin: 0 }, { text: same('a pack of wolves'), bin: 0 }, { text: same('a bunch of keys'), bin: 1 }, { text: same('a bouquet of flowers'), bin: 1 }], why: bi('Keys and cut flowers are things we hold.', 'चाबियाँ और गुलदस्ता चीज़ें हैं।') },
        { prompt: bi('Which parrot did it?', 'किस तोते ने किया?'), bins: [bi('Pet parrot', 'पालतू तोता'), bi('Forest parrot', 'जंगल का तोता')], items: [{ text: same('lived in a gold cage'), bin: 0 }, { text: same('sent greetings'), bin: 0 }, { text: same('flew off the sill'), bin: 0 }, { text: same('dropped from a tree'), bin: 1 }, { text: same('showed the trick'), bin: 1 }], why: bi('The forest parrot taught; the pet learned.', 'जंगल वाले ने सिखाया, पालतू ने सीखा।') },
      ],
    },
  ],
};

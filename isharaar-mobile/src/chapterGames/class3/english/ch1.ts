/**
 * Chapter games for Class 3 English, chapter 1: Colours (रंग). Book: Santoor, cesa101.pdf (with the Unit 1 picture
 * story). English words stay English in both languages; titles, questions about meaning and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground } from '@/lineart/gen/figures';
import { draw, pic, tiles } from '@/lineart/gen/class3/english/kit';
import { abcOrder, COLOURS, FRUITS, FULL_PACK, HIDDEN } from '@/lineart/lessons/class3/english/ch1';

/** One picture, big, standing on the ground. */
const one = (word: string, size = 50) =>
  picture(d => {
    ground(d);
    pic(d, word, [160, 196 - size], size, 0);
  });

/** Jumbled letter tiles. */
const jumble = (letters: string) =>
  picture(d => {
    tiles(d, [160, 120], letters, { tile: 40, at: 0 });
  });

const story = picture(d => {
  ground(d);
  animal(d, 'hen', { at: [100, 196], scale: 1.6 });
  draw(d, 'duck', { at: [220, 196], size: 40, facing: 'left', start: 0.4 });
});

const words = (list: readonly string[]) => list.map(x => same(x));

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 1,
  topicId: 'class3.english.1',
  games: [
    {
      id: 'c3-english-ch1-story-poem-quiz',
      kind: 'quiz',
      title: bi('The fair trip and the poem', 'मेले की सैर और कविता'),
      intro: bi('Look at the picture. Choose one answer.', 'चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Where are the hen and the duck going?', 'मुर्गी और बत्तख कहाँ जा रही हैं?'), options: words(['to the village fair', 'to school', 'to the market']), answer: 0, why: bi('The duck asks the hen to come to the fair.', 'बत्तख मुर्गी को मेले (fair) चलने को कहती है।'), scene: story },
        { question: bi('Who cannot swim?', 'कौन तैर नहीं सकता?'), options: words(['the hen', 'the duck', 'the ducklings']), answer: 0, why: bi('Hens cannot swim. Ducks can.', 'मुर्गी तैर नहीं सकती। बत्तख तैर सकती है।'), scene: one('hen', 50) },
        { question: bi('Who has a plan?', 'तरकीब (plan) किसके पास है?'), options: words(['the duck', 'the hen', 'a chick']), answer: 0, why: bi('The duck says, "I have a plan."', 'बत्तख कहती है, "मेरे पास तरकीब है।"'), scene: one('duck', 50) },
        { question: bi('In the poem, what do the two friends share?', 'कविता में दोनों दोस्त क्या बाँटते हैं?'), options: words(['crayons', 'mangoes', 'books']), answer: 0, why: bi('They share their crayons.', 'वे अपने crayons बाँटते हैं।'), scene: one('crayon', 60) },
        { question: bi('After sharing, how many crayons do they have?', 'बाँटने के बाद उनके पास कितने crayons हैं?'), options: [same('3'), same(String(FULL_PACK)), same('2')], answer: 1, why: bi(`3 and 3 make ${FULL_PACK}: a full pack.`, `3 और 3 मिलकर ${FULL_PACK}: पूरा डिब्बा।`), scene: one('crayonPack', 60) },
      ],
    },
    {
      id: 'c3-english-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The hen and the duck are friends.', 'The hen and the duck are friends. (मुर्गी और बत्तख दोस्त हैं।)'), isTrue: true, why: bi('They go to the fair together and help each other.', 'वे साथ मेले जाती हैं और एक-दूसरे की मदद करती हैं।') },
        { statement: bi('The hen swims across the stream.', 'The hen swims across the stream. (मुर्गी तैरकर पार जाती है।)'), isTrue: false, why: bi('The hen cannot swim. She sits on the duck.', 'मुर्गी तैर नहीं सकती। वह बत्तख पर बैठती है।') },
        { statement: bi('A young cow is called a calf.', 'A young cow is called a calf. (गाय का बच्चा calf है।)'), isTrue: true, why: bi('cow and calf go together.', 'cow का बच्चा calf (बछड़ा) है।') },
        { statement: bi('One friend in the poem needs the red crayon.', 'One friend needs the red crayon. (एक दोस्त को red चाहिए।)'), isTrue: true, why: bi('One needs red. The other needs black.', 'एक को red चाहिए, दूसरे को black।') },
        { statement: bi('English has 24 letters.', 'English has 24 letters. (अंग्रेज़ी में 24 अक्षर हैं।)'), isTrue: false, why: bi('English has 26 letters, A to Z.', 'अंग्रेज़ी में 26 अक्षर हैं, A से Z तक।') },
        { statement: bi('potato is an action word.', 'potato is an action word. (potato काम बताने वाला शब्द है।)'), isTrue: false, why: bi('potato is the name of a thing. We cannot do it.', 'potato एक चीज़ का नाम है। यह कोई काम नहीं।') },
      ],
    },
    {
      id: 'c3-english-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Animal and its young one', 'जानवर और उसका बच्चा'), pairs: [{ left: same('duck'), right: same('duckling') }, { left: same('hen'), right: same('chick') }, { left: same('cow'), right: same('calf') }, { left: same('cat'), right: same('kitten') }, { left: same('dog'), right: same('puppy') }], why: bi('Each young one has its own name.', 'हर जानवर के बच्चे का अपना नाम होता है।') },
        { prompt: bi('Join the friend-words', 'दोस्त-शब्द जोड़ो'), pairs: [{ left: same('rain'), right: same('bow') }, { left: same('news'), right: same('paper') }, { left: same('basket'), right: same('ball') }, { left: same('earth'), right: same('worm') }], why: bi('rainbow, newspaper, basketball, earthworm.', 'rainbow, newspaper, basketball, earthworm।') },
        { prompt: bi('Mixed letters and the colour', 'उलटे-पुलटे अक्षर और रंग'), pairs: HIDDEN.slice(0, 4).map(([j, c]) => ({ left: same(j), right: same(c) })), why: bi('Put the letters in order to find the colour.', 'अक्षरों को सही क्रम में रखो, रंग मिल जाएगा।') },
        { prompt: bi('Start and word', 'शुरुआत और शब्द'), pairs: [{ left: same('gr'), right: same('grapes') }, { left: same('cr'), right: same('crab') }, { left: same('dr'), right: same('drum') }, { left: same('pr'), right: same('prize') }], why: bi('Look at the first two letters of each word.', 'हर शब्द के पहले दो अक्षर देखो।') },
        { prompt: bi('Letter and sentence', 'अक्षर और वाक्य'), pairs: [{ left: same('B'), right: same('Basu has a bat.') }, { left: same('F'), right: same('Faiz feeds a fish.') }, { left: same('S'), right: same('Six sparrows sit.') }, { left: same('U'), right: same('Usha uses an umbrella.') }], why: bi('The same letter comes again and again in each line.', 'हर वाक्य में एक ही अक्षर बार-बार आता है।') },
      ],
    },
    {
      id: 'c3-english-ch1-abc-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Words go in ABC order by their first letter.', 'शब्द पहले अक्षर से ABC क्रम में लगते हैं।'),
      rounds: [
        { prompt: bi('Fruits in ABC order', 'फल ABC क्रम में'), items: words(abcOrder(FRUITS)), why: bi('A, B, C, G, O: that is the ABC order.', 'A, B, C, G, O: यही ABC क्रम है।') },
        { prompt: bi('Colours in ABC order', 'रंग ABC क्रम में'), items: words(abcOrder(COLOURS)), why: bi('B, G, P, R, Y: that is the ABC order.', 'B, G, P, R, Y: यही ABC क्रम है।') },
        { prompt: bi('Names in ABC order', 'नाम ABC क्रम में'), items: words(abcOrder(['Hari', 'Esha', 'Yasmeen', 'Om', 'Lata'])), why: bi('E, H, L, O, Y: that is the ABC order.', 'E, H, L, O, Y: यही ABC क्रम है।') },
        { prompt: bi('The fair trip, in order', 'मेले की सैर, क्रम से'), items: [bi('The duck asks the hen', 'बत्तख मुर्गी को बुलाती है'), bi('They reach a stream', 'वे नदी-नाले तक पहुँचते हैं'), bi('The duck has a plan', 'बत्तख के पास तरकीब है'), bi('They cross on the ducks', 'वे बत्तखों पर बैठकर पार जाते हैं')], why: bi('Invite, stream, plan, cross.', 'बुलाना, नदी-नाला, तरकीब, पार जाना।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: words(['P', 'Q', 'R', 'S', 'T']), why: bi('P, Q, R, S, T come one after another.', 'P, Q, R, S, T एक के बाद एक आते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch1-action-sort',
      kind: 'sort',
      title: bi('Action word or thing?', 'काम या चीज़?'),
      intro: bi('An action word tells what we do.', 'action word बताता है कि हम क्या करते हैं।'),
      rounds: [
        { prompt: bi('Sort the words', 'शब्दों को छाँटो'), bins: [bi('Action word', 'काम (action)'), bi('Thing', 'चीज़')], items: [{ text: same('laugh'), bin: 0 }, { text: same('dance'), bin: 0 }, { text: same('eat'), bin: 0 }, { text: same('carrot'), bin: 1 }, { text: same('leg'), bin: 1 }], why: bi('We laugh, dance and eat. A carrot is a thing.', 'हम हँसते, नाचते, खाते हैं। carrot एक चीज़ है।') },
        { prompt: bi('Sort the words', 'शब्दों को छाँटो'), bins: [bi('Action word', 'काम (action)'), bi('Thing', 'चीज़')], items: [{ text: same('cry'), bin: 0 }, { text: same('swim'), bin: 0 }, { text: same('sleep'), bin: 0 }, { text: same('potato'), bin: 1 }, { text: same('sun'), bin: 1 }], why: bi('We cry, swim and sleep. The sun is a thing.', 'हम रोते, तैरते, सोते हैं। sun एक चीज़ है।') },
        { prompt: bi('Sort the words', 'शब्दों को छाँटो'), bins: [bi('Action word', 'काम (action)'), bi('Thing', 'चीज़')], items: [{ text: same('dig'), bin: 0 }, { text: same('jump'), bin: 0 }, { text: same('run'), bin: 0 }, { text: same('book'), bin: 1 }, { text: same('face'), bin: 1 }], why: bi('We dig, jump and run. A book is a thing.', 'हम खोदते, कूदते, दौड़ते हैं। book एक चीज़ है।') },
        { prompt: bi('Sort the words', 'शब्दों को छाँटो'), bins: [bi('Action word', 'काम (action)'), bi('Thing', 'चीज़')], items: [{ text: same('write'), bin: 0 }, { text: same('smile'), bin: 0 }, { text: same('push'), bin: 0 }, { text: same('cat'), bin: 1 }, { text: same('crayon'), bin: 1 }], why: bi('We write, smile and push. A cat is not an action.', 'हम लिखते, मुस्कुराते, धक्का देते हैं। cat काम नहीं है।') },
        { prompt: bi('Sort the words', 'शब्दों को छाँटो'), bins: [bi('Action word', 'काम (action)'), bi('Thing', 'चीज़')], items: [{ text: same('walk'), bin: 0 }, { text: same('give'), bin: 0 }, { text: same('open'), bin: 0 }, { text: same('help'), bin: 0 }, { text: same('ball'), bin: 1 }, { text: same('grapes'), bin: 1 }], why: bi('walk, give, open and help are things we do.', 'walk, give, open, help ऐसे काम हैं जो हम करते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('LEBU hides the colour ___.'), options: words(['BLUE', 'BROWN', 'BLACK']), answer: 0, why: bi('L, E, B, U make BLUE.', 'L, E, B, U से BLUE बनता है।') },
        { sentence: same('RENEG hides the colour ___.'), options: words(['GREEN', 'GREY', 'RED']), answer: 0, why: bi('R, E, N, E, G make GREEN.', 'R, E, N, E, G से GREEN बनता है।') },
        { sentence: same('A young cat is a ___.'), options: words(['kitten', 'puppy', 'calf']), answer: 0, why: bi('cat and kitten go together.', 'cat का बच्चा kitten है।') },
        { sentence: same('___apes are a fruit.'), options: words(['Gr', 'Cr', 'Dr']), answer: 0, why: bi('grapes starts with gr.', 'grapes, gr से शुरू होता है।') },
        { sentence: same('If we share, we have a ___ pack.'), options: words(['full', 'small', 'empty']), answer: 0, why: bi('Sharing gives them all six colours.', 'बाँटने से उनके पास सारे छह रंग हो जाते हैं।') },
        { sentence: same('Usha uses an ___.'), options: words(['umbrella', 'apple', 'egg']), answer: 0, why: bi('Usha and umbrella both start with u.', 'Usha और umbrella दोनों u से शुरू होते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch1-picture-quiz',
      kind: 'quiz',
      title: bi('What word is this?', 'यह कौन-सा शब्द है?'),
      intro: bi('Look at the picture or the letters.', 'चित्र या अक्षर देखो।'),
      rounds: [
        { question: bi('Put the letters in order. Which colour is it?', 'अक्षर सही क्रम में रखो। कौन-सा रंग है?'), options: words(['PURPLE', 'PINK', 'YELLOW']), answer: 0, why: bi('R, U, P, P, E, L make PURPLE.', 'R, U, P, P, E, L से PURPLE बनता है।'), scene: jumble('RUPPEL') },
        { question: bi('Put the letters in order. Which colour is it?', 'अक्षर सही क्रम में रखो। कौन-सा रंग है?'), options: words(['BROWN', 'GREEN', 'ORANGE']), answer: 0, why: bi('N, R, O, B, W make BROWN.', 'N, R, O, B, W से BROWN बनता है।'), scene: jumble('NROBW') },
        { question: bi('Which word is this? It starts with cr.', 'यह कौन-सा शब्द है? यह cr से शुरू होता है।'), options: words(['crab', 'cat', 'frog']), answer: 0, why: bi('A crab has claws. crab starts with cr.', 'crab के पंजे होते हैं। crab, cr से शुरू होता है।'), scene: one('crab', 50) },
        { question: bi('Which word is this?', 'यह कौन-सा शब्द है?'), options: words(['rainbow', 'newspaper', 'earthworm']), answer: 0, why: bi('rain + bow = rainbow.', 'rain + bow = rainbow (इंद्रधनुष)।'), scene: one('rainbow', 60) },
        { question: bi('Which word is this?', 'यह कौन-सा शब्द है?'), options: words(['drum', 'dress', 'prize']), answer: 0, why: bi('A drum. drum starts with dr.', 'यह drum (ढोल) है। drum, dr से शुरू होता है।'), scene: one('drum', 50) },
      ],
    },
  ],
};

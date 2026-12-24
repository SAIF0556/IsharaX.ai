/**
 * Chapter games for Class 2 English (Mridang), chapter 1: My Bicycle (मेरी साइकिल).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { arrow, bicycle, pic, type BikePoints } from '@/lineart/gen/class2/english/kit';
import type { Pt } from '@/lineart/scene';

/** A quiz picture: the bicycle with an arrow at one part. */
const partAt = (part: (b: BikePoints) => Pt, from: Pt) =>
  picture(d => {
    ground(d, 196);
    const b = bicycle(d, 160, 196, 1);
    arrow(d, from, part(b), { at: 1.2 });
  });
const one = (word: string, size = 50) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size], size, 0);
  });

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 1,
  topicId: 'class2.english.1',
  games: [
    {
      id: 'c2-english-ch1-parts-quiz',
      kind: 'quiz',
      title: bi('Name the part', 'हिस्से का नाम बताओ'),
      intro: bi('Look at the arrow. Choose the word.', 'तीर को देखो। सही शब्द चुनो।'),
      rounds: [
        { question: bi('What is this part?', 'यह कौन-सा हिस्सा है?'), options: [same('seat'), same('bell'), same('pedal')], answer: 0, why: bi('We sit on the seat.', 'हम सीट (seat) पर बैठते हैं।'), scene: partAt(b => b.seat, [60, 40]) },
        { question: bi('What is this part?', 'यह कौन-सा हिस्सा है?'), options: [same('pedal'), same('brake'), same('wheel')], answer: 0, why: bi('Our feet push the pedal.', 'पैर पैडल (pedal) चलाते हैं।'), scene: partAt(b => b.pedal, [100, 230]) },
        { question: bi('What is this part?', 'यह कौन-सा हिस्सा है?'), options: [same('bell'), same('seat'), same('carrier')], answer: 0, why: bi('The bell goes trin, trin.', 'घंटी (bell) trin, trin बजती है।'), scene: partAt(b => b.bell, [270, 30]) },
        { question: bi('What is this part?', 'यह कौन-सा हिस्सा है?'), options: [same('wheel'), same('handle'), same('bell')], answer: 0, why: bi('The wheel is round. It turns.', 'पहिया (wheel) गोल है। वह घूमता है।'), scene: partAt(b => [b.front[0] + b.r * 0.7, b.front[1] + b.r * 0.7], [300, 230]) },
        { question: bi('What is this part?', 'यह कौन-सा हिस्सा है?'), options: [same('handle'), same('pedal'), same('carrier')], answer: 0, why: bi('We hold the handle to turn.', 'मुड़ने के लिए हैंडल (handle) पकड़ते हैं।'), scene: partAt(b => b.handle, [300, 60]) },
        { question: bi('What is this part?', 'यह कौन-सा हिस्सा है?'), options: [same('carrier'), same('seat'), same('brake')], answer: 0, why: bi('A bag can go on the carrier.', 'कैरियर (carrier) पर थैला रखते हैं।'), scene: partAt(b => b.carrier, [40, 40]) },
      ],
    },
    {
      id: 'c2-english-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think of the poem My Bicycle.', 'कविता My Bicycle के बारे में सोचो।'),
      rounds: [
        { statement: bi('The child has a blue bicycle.', 'The child has a blue bicycle. (बच्चे के पास नीली साइकिल है।)'), isTrue: false, why: bi('The bicycle is red. The seat is blue.', 'साइकिल लाल (red) है। सीट नीली (blue) है।') },
        { statement: bi('The bell goes trin, trin, trin.', 'The bell goes trin, trin, trin. (घंटी trin, trin बजती है।)'), isTrue: true, why: bi('The poem says: Trin, trin, trin goes the bell.', 'कविता में घंटी trin, trin बजती है।') },
        { statement: bi('The bicycle is always fast.', 'The bicycle is always fast. (साइकिल हमेशा तेज़ चलती है।)'), isTrue: false, why: bi('Sometimes fast, sometimes slow.', 'कभी तेज़, कभी धीरे।') },
        { statement: bi('The bicycle needs water to move.', 'The bicycle needs water to move. (साइकिल को पानी चाहिए।)'), isTrue: false, why: bi('It needs some air, not water.', 'उसे पानी नहीं, हवा (air) चाहिए।') },
        { statement: bi('The child puts on a little helmet.', 'The child puts on a little helmet. (बच्चा छोटा हेलमेट पहनता है।)'), isTrue: true, why: bi('A helmet keeps the head safe.', 'हेलमेट सिर को सुरक्षित रखता है।') },
        { statement: bi('The tyres and pedals are black.', 'The tyres and pedals are black. (टायर और पैडल काले हैं।)'), isTrue: true, why: bi('The poem says they are black.', 'कविता में टायर और पैडल काले (black) हैं।') },
      ],
    },
    {
      id: 'c2-english-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('I have a ___ bicycle.'), options: [same('red'), same('blue'), same('black')], answer: 0, why: bi('The child has a red bicycle.', 'बच्चे की साइकिल लाल (red) है।') },
        { sentence: same('Trin, trin goes the ___.'), options: [same('bell'), same('seat'), same('pedal')], answer: 0, why: bi('The bell makes friends move aside.', 'घंटी (bell) बजती है तो दोस्त हट जाते हैं।') },
        { sentence: same('The tyres and pedals are ___.'), options: [same('black'), same('blue'), same('red')], answer: 0, why: bi('Tyres and pedals are black.', 'टायर और पैडल काले (black) हैं।') },
        { sentence: same('I put on my little ___.'), options: [same('helmet'), same('bell'), same('wheel')], answer: 0, why: bi('A helmet goes on the head.', 'हेलमेट (helmet) सिर पर पहनते हैं।') },
        { sentence: same('All I need is some ___.'), options: [same('air'), same('water'), same('milk')], answer: 0, why: bi('Air in the tyres keeps it moving.', 'टायरों में हवा (air) से साइकिल चलती है।') },
        { sentence: same('I ate ___ apple.'), options: [same('an'), same('a')], answer: 0, why: bi('apple begins with a, so we use an.', 'apple, a से शुरू होता है, इसलिए an।') },
      ],
    },
    {
      id: 'c2-english-ch1-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('a or an?', 'a या an?'), bins: [same('an'), same('a')], items: [{ text: same('ant'), bin: 0 }, { text: same('axe'), bin: 0 }, { text: same('apple'), bin: 0 }, { text: same('rat'), bin: 1 }, { text: same('cat'), bin: 1 }, { text: same('cap'), bin: 1 }], why: bi('Words that begin with a take an.', 'a से शुरू होने वाले शब्दों से पहले an।') },
        { prompt: bi('Ends with at or an?', 'अंत में at या an?'), bins: [same('-at'), same('-an')], items: [{ text: same('cat'), bin: 0 }, { text: same('rat'), bin: 0 }, { text: same('mat'), bin: 0 }, { text: same('pan'), bin: 1 }, { text: same('man'), bin: 1 }, { text: same('can'), bin: 1 }], why: bi('Look at the last two letters.', 'आख़िरी दो अक्षर देखो।') },
        { prompt: bi('Which colour in the poem?', 'कविता में कौन-सा रंग?'), bins: [same('black'), same('blue')], items: [{ text: same('tyres'), bin: 0 }, { text: same('pedals'), bin: 0 }, { text: same('seat'), bin: 1 }], why: bi('The seat is blue. Tyres and pedals are black.', 'सीट नीली (blue), टायर और पैडल काले (black)।') },
        { prompt: bi('Has wheels or not?', 'पहिए हैं या नहीं?'), bins: [bi('Wheels', 'पहिए हैं'), bi('No wheels', 'पहिए नहीं')], items: [{ text: same('bicycle'), bin: 0 }, { text: same('tricycle'), bin: 0 }, { text: same('wheelchair'), bin: 0 }, { text: same('helmet'), bin: 1 }, { text: same('apple'), bin: 1 }, { text: same('cap'), bin: 1 }], why: bi('Bicycles, tricycles and wheelchairs move on wheels.', 'साइकिल, ट्राइसाइकिल और व्हीलचेयर पहियों पर चलते हैं।') },
        { prompt: bi('Ends with ap or an?', 'अंत में ap या an?'), bins: [same('-ap'), same('-an')], items: [{ text: same('cap'), bin: 0 }, { text: same('map'), bin: 0 }, { text: same('tap'), bin: 0 }, { text: same('pan'), bin: 1 }, { text: same('man'), bin: 1 }, { text: same('fan'), bin: 1 }], why: bi('Look at the last two letters.', 'आख़िरी दो अक्षर देखो।') },
      ],
    },
    {
      id: 'c2-english-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Part and what it does', 'हिस्सा और उसका काम'), pairs: [{ left: same('seat'), right: bi('sit', 'बैठना (sit)') }, { left: same('brake'), right: bi('stop', 'रोकना (stop)') }, { left: same('bell'), right: bi('ring', 'बजना (ring)') }, { left: same('pedal'), right: bi('push with feet', 'पैर से चलाना') }], why: bi('Each part has its own job.', 'हर हिस्से का अपना काम है।') },
        { prompt: bi('Thing and its colour in the poem', 'चीज़ और कविता में उसका रंग'), pairs: [{ left: same('bicycle'), right: same('red') }, { left: same('seat'), right: same('blue') }, { left: same('tyres'), right: same('black') }], why: bi('A red bicycle, a blue seat, black tyres.', 'लाल साइकिल, नीली सीट, काले टायर।') },
        { prompt: bi('Same ending', 'एक जैसा अंत'), pairs: [{ left: same('cat'), right: same('mat') }, { left: same('pan'), right: same('man') }, { left: same('cap'), right: same('map') }], why: bi('cat and mat end with at. pan and man end with an.', 'cat-mat में at, pan-man में an, cap-map में ap।') },
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('helmet'), right: bi('a hard cap for the head', 'सिर की सख़्त टोपी') }, { left: same('track'), right: bi('a path', 'रास्ता') }, { left: same('aside'), right: bi('to one side', 'एक तरफ़') }, { left: same('everywhere'), right: bi('to all places', 'हर जगह') }], why: bi('These are new words of the poem.', 'ये कविता के नए शब्द हैं।') },
        { prompt: bi('Join the two halves', 'दोनों हिस्से जोड़ो'), pairs: [{ left: same('I pedal'), right: same('and I ride.') }, { left: same('Trin, trin'), right: same('goes the bell.') }, { left: same('The seat'), right: same('is blue.') }, { left: same('I put on'), right: same('my little helmet.') }], why: bi('These lines are from the poem.', 'ये पंक्तियाँ कविता से हैं।') },
      ],
    },
    {
      id: 'c2-english-ch1-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The poem: first to last', 'कविता: पहले से आख़िर तक'), items: [same('I have a red bicycle.'), same('Trin, trin goes the bell.'), same('The seat is blue.'), same('I put on my helmet.')], why: bi('This is the order of the poem.', 'कविता में यही क्रम है।') },
        { prompt: bi('Make the word cat', 'cat शब्द बनाओ'), items: [same('c'), same('a'), same('t')], why: bi('c-a-t spells cat.', 'c-a-t से cat बनता है।') },
        { prompt: bi('Make the word seat', 'seat शब्द बनाओ'), items: [same('s'), same('e'), same('a'), same('t')], why: bi('s-e-a-t spells seat.', 's-e-a-t से seat बनता है।') },
        { prompt: bi('Make the word ride', 'ride शब्द बनाओ'), items: [same('r'), same('i'), same('d'), same('e')], why: bi('r-i-d-e spells ride.', 'r-i-d-e से ride बनता है।') },
        { prompt: bi('Fewest wheels to most', 'सबसे कम पहिए से सबसे ज़्यादा'), items: [same('bicycle'), same('tricycle'), bi('car', 'car (कार)')], why: bi('A bicycle has 2, a tricycle 3, a car 4.', 'साइकिल के 2, ट्राइसाइकिल के 3, कार के 4 पहिए।') },
      ],
    },
    {
      id: 'c2-english-ch1-word-quiz',
      kind: 'quiz',
      title: bi('What is it?', 'यह क्या है?'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('an axe'), same('an apple'), same('an ant')], answer: 0, why: bi('An axe cuts wood.', 'axe (कुल्हाड़ी) से लकड़ी काटते हैं।'), scene: one('axe') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a rat'), same('a cat'), same('a mat')], answer: 0, why: bi('A rat is small. It has a long tail.', 'rat (चूहा) छोटा है। उसकी लंबी पूँछ है।'), scene: one('rat', 45) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a pan'), same('a man'), same('a cap')], answer: 0, why: bi('We cook in a pan.', 'pan (कड़ाही) में खाना पकाते हैं।'), scene: one('pan') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a cap'), same('a cat'), same('a pan')], answer: 0, why: bi('A cap goes on the head.', 'cap (टोपी) सिर पर पहनते हैं।'), scene: one('cap') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a tricycle'), same('a bicycle'), same('a wheelchair')], answer: 0, why: bi('It has 3 wheels: a tricycle.', 'इसके 3 पहिए हैं: tricycle।'), scene: one('tricycle', 60) },
      ],
    },
  ],
};

/**
 * Chapter games for Class 1 English (Mridang), chapter 2: Greetings (अभिवादन).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';
import { pic, tiles } from '@/lineart/gen/class1/english/kit';

/** Two people meeting at a time of day: the sun's place (or the moon) tells the time. */
const timeOfDay = (sun: Pt | null) =>
  picture(d => {
    ground(d, 186);
    if (sun) {
      thing(d, 'sun', { at: sun, size: 22 });
    } else {
      thing(d, 'moon', { at: [250, 50], size: 20 });
      thing(d, 'star', { at: [190, 36], size: 9 });
      thing(d, 'bed', { at: [215, 186], size: 50, start: 0.3 });
    }
    front(d, { at: [110, 186], pose: 'wave', look: 'girl', height: 110 });
    if (sun) {
      front(d, { at: [215, 186], pose: 'stand', look: 'woman', height: 125, start: 0.3 });
    }
  });

/** One person doing an action. */
const act = (draw: (d: import('@/lineart/draw').Draw) => void) =>
  picture(d => {
    ground(d, 190);
    draw(d);
  });

/** A picture with its word in tiles, one tile left empty. */
const gap = (word: string, missing: number) =>
  picture(d => {
    pic(d, word, [160, 80], 50, 0);
    tiles(d, [160, 180], word, { gap: missing, at: 0.4, tile: 30 });
  });

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 2,
  topicId: 'class1.english.2',
  games: [
    {
      id: 'c1-english-ch2-greet-quiz',
      kind: 'quiz',
      title: bi('What do you say?', 'तुम क्या कहोगे?'),
      intro: bi('Look at the sun or the moon. Choose the greeting.', 'सूरज या चाँद देखो। सही अभिवादन चुनो।'),
      rounds: [
        { question: bi('The sun is coming up. What do you say?', 'सूरज निकल रहा है। क्या कहोगे?'), options: [same('Good morning'), same('Good evening'), same('Good night')], answer: 0, why: bi('The sun comes up in the morning.', 'सुबह सूरज निकलता है, इसलिए Good morning।'), scene: timeOfDay([40, 150]) },
        { question: bi('The sun is high up. What do you say?', 'सूरज सिर के ऊपर है। क्या कहोगे?'), options: [same('Good afternoon'), same('Good morning'), same('Good night')], answer: 0, why: bi('The sun is high in the afternoon.', 'दोपहर में सूरज ऊपर होता है, इसलिए Good afternoon।'), scene: timeOfDay([160, 36]) },
        { question: bi('The sun is going down. What do you say?', 'सूरज डूब रहा है। क्या कहोगे?'), options: [same('Good evening'), same('Good morning'), same('Good afternoon')], answer: 0, why: bi('The sun goes down in the evening.', 'शाम को सूरज डूबता है, इसलिए Good evening।'), scene: timeOfDay([285, 150]) },
        { question: bi('It is time for bed. What do you say?', 'सोने का समय है। क्या कहोगे?'), options: [same('Good night'), same('Good evening'), same('Good morning')], answer: 0, why: bi('We say Good night when we go to bed.', 'सोने जाते समय Good night कहते हैं।'), scene: timeOfDay(null) },
        { question: bi('You meet your grandmother. You fold your hands. What do you say?', 'तुम दादी से मिलते हो और हाथ जोड़ते हो। क्या कहोगे?'), options: [same('Namaste'), same('Good night'), same('Thank you')], answer: 0, why: bi('We say Namaste when we meet someone.', 'किसी से मिलने पर Namaste कहते हैं।'), scene: picture(d => { ground(d, 186); front(d, { at: [110, 186], pose: 'namaste', look: 'girl', height: 105 }); front(d, { at: [215, 186], pose: 'namaste', look: 'woman', height: 120, start: 0.3 }); }) },
        { question: bi('You reach school in the morning. What do you say to your teacher?', 'सुबह स्कूल पहुँचकर टीचर से क्या कहोगे?'), options: [same('Good morning'), same('Good night'), same('Good evening')], answer: 0, why: bi('School starts in the morning.', 'स्कूल सुबह होता है, इसलिए Good morning।') },
      ],
    },
    {
      id: 'c1-english-ch2-action-quiz',
      kind: 'quiz',
      title: bi('What is the child doing?', 'बच्चा क्या कर रहा है?'),
      intro: bi('Look at the picture. Choose the action word.', 'चित्र देखो। सही काम वाला शब्द चुनो।'),
      rounds: [
        { question: bi('What is she doing?', 'वह क्या कर रही है?'), options: [same('hop'), same('sleep'), same('eat')], answer: 0, why: bi('She jumps on one foot: hop.', 'वह एक पैर पर कूद रही है: hop।'), scene: act(d => front(d, { at: [160, 190], pose: 'oneLeg', look: 'girl', height: 140 })) },
        { question: bi('What is he doing?', 'वह क्या कर रहा है?'), options: [same('run'), same('bend'), same('sit')], answer: 0, why: bi('His legs move fast: run.', 'उसके पैर तेज़ चल रहे हैं: run।'), scene: act(d => person(d, { at: [160, 190], pose: 'run', height: 140 })) },
        { question: bi('What is he doing?', 'वह क्या कर रहा है?'), options: [same('bend'), same('jump'), same('dance')], answer: 0, why: bi('He bends down to touch his toes.', 'वह नीचे झुक रहा है: bend।'), scene: act(d => person(d, { at: [160, 190], pose: 'bend', height: 140 })) },
        { question: bi('What is she doing?', 'वह क्या कर रही है?'), options: [same('eat'), same('walk'), same('skip')], answer: 0, why: bi('She sits and eats from a bowl.', 'वह बैठकर कटोरी से खा रही है: eat।'), scene: act(d => { person(d, { at: [130, 190], pose: 'sit', look: 'girl', height: 140 }); thing(d, 'bowl', { at: [200, 128], size: 20, start: 0.6 }); }) },
        { question: bi('What is she doing?', 'वह क्या कर रही है?'), options: [same('walk'), same('sleep'), same('hop')], answer: 0, why: bi('One foot goes in front of the other: walk.', 'एक पैर आगे, एक पीछे: walk।'), scene: act(d => person(d, { at: [160, 190], pose: 'walk', look: 'girl', height: 140 })) },
        { question: bi('What is he doing?', 'वह क्या कर रहा है?'), options: [same('jump'), same('sit'), same('bend')], answer: 0, why: bi('Both feet are off the ground: jump.', 'दोनों पैर ज़मीन से ऊपर हैं: jump।'), scene: act(d => { front(d, { at: [160, 160], pose: 'armsUp', height: 130 }); [-1, 1].forEach(k => d.line([160 + k * 14, 168], [160 + k * 14, 182], { role: 'accent', stroke: 3, dash: true, at: 0.6 })); }) },
      ],
    },
    {
      id: 'c1-english-ch2-missing-letter',
      kind: 'quiz',
      title: bi('Find the missing letter', 'छूटा हुआ अक्षर ढूँढो'),
      intro: bi('Look at the picture. One box is empty.', 'चित्र देखो। एक डिब्बा खाली है।'),
      rounds: [
        { question: bi('pen: which letter is missing?', 'pen: कौन-सा अक्षर छूटा है?'), options: [same('e'), same('a'), same('i')], answer: 0, why: bi('p-e-n spells pen.', 'p-e-n से pen बनता है।'), scene: gap('pen', 1) },
        { question: bi('cat: which letter is missing?', 'cat: कौन-सा अक्षर छूटा है?'), options: [same('a'), same('u'), same('o')], answer: 0, why: bi('c-a-t spells cat.', 'c-a-t से cat बनता है।'), scene: gap('cat', 1) },
        { question: bi('dog: which letter is missing?', 'dog: कौन-सा अक्षर छूटा है?'), options: [same('o'), same('a'), same('i')], answer: 0, why: bi('d-o-g spells dog.', 'd-o-g से dog बनता है।'), scene: gap('dog', 1) },
        { question: bi('star: which letter is missing?', 'star: कौन-सा अक्षर छूटा है?'), options: [same('a'), same('o'), same('e')], answer: 0, why: bi('s-t-a-r spells star.', 's-t-a-r से star बनता है।'), scene: gap('star', 2) },
        { question: bi('bus: which letter is missing?', 'bus: कौन-सा अक्षर छूटा है?'), options: [same('u'), same('a'), same('e')], answer: 0, why: bi('b-u-s spells bus.', 'b-u-s से bus बनता है।'), scene: gap('bus', 1) },
        { question: bi('ship: which letter is missing?', 'ship: कौन-सा अक्षर छूटा है?'), options: [same('i'), same('o'), same('a')], answer: 0, why: bi('s-h-i-p spells ship.', 's-h-i-p से ship बनता है।'), scene: gap('ship', 2) },
        { question: bi('fox: which letter is missing?', 'fox: कौन-सा अक्षर छूटा है?'), options: [same('o'), same('a'), same('u')], answer: 0, why: bi('f-o-x spells fox.', 'f-o-x से fox बनता है।'), scene: gap('fox', 1) },
      ],
    },
    {
      id: 'c1-english-ch2-is-are',
      kind: 'fill_blank',
      title: bi('is or are?', 'is या are?'),
      intro: bi('One person: is. Two or more: are.', 'एक के लिए is, दो या ज़्यादा के लिए are।'),
      rounds: [
        { sentence: same('Seema ___ running.'), options: [same('is'), same('are')], answer: 0, why: bi('Seema is one person.', 'सीमा एक है, इसलिए is।') },
        { sentence: same('They ___ dancing.'), options: [same('are'), same('is')], answer: 0, why: bi('They means more than one.', 'They यानी एक से ज़्यादा, इसलिए are।') },
        { sentence: same('The dog ___ sleeping.'), options: [same('is'), same('are')], answer: 0, why: bi('There is one dog.', 'कुत्ता एक है, इसलिए is।') },
        { sentence: same('Kumar is ___.'), options: [same('stretching'), same('stretch'), same('stretches')], answer: 0, why: bi('After is we add -ing: stretching.', 'is के बाद -ing वाला शब्द आता है: stretching।') },
        { sentence: same('She is ___.'), options: [same('jumping'), same('jump'), same('jumps')], answer: 0, why: bi('After is we add -ing: jumping.', 'is के बाद -ing वाला शब्द आता है: jumping।') },
        { sentence: same('They are ___.'), options: [same('walking'), same('walk'), same('walks')], answer: 0, why: bi('After are we add -ing: walking.', 'are के बाद -ing वाला शब्द आता है: walking।') },
      ],
    },
    {
      id: 'c1-english-ch2-family-match',
      kind: 'match',
      title: bi('Family words', 'परिवार के शब्द'),
      intro: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
      rounds: [
        { prompt: bi('Who is who?', 'कौन क्या है?'), pairs: [{ left: same('mother'), right: bi('mother (Ma)', 'माँ') }, { left: same('father'), right: bi('father (Papa)', 'पिता') }, { left: same('brother'), right: bi('a boy in my family', 'भाई') }, { left: same('sister'), right: bi('a girl in my family', 'बहन') }], why: bi('These are the people in my family.', 'ये मेरे परिवार के लोग हैं।') },
        { prompt: bi('Who is who?', 'कौन क्या है?'), pairs: [{ left: same('grandmother'), right: bi("father's or mother's mother", 'दादी या नानी') }, { left: same('grandfather'), right: bi("father's or mother's father", 'दादा या नाना') }, { left: same('aunt'), right: bi("father's or mother's sister", 'चाची, बुआ या मौसी') }, { left: same('uncle'), right: bi("father's or mother's brother", 'चाचा या मामा') }], why: bi('Grandparents, aunts and uncles are family too.', 'दादा-दादी, चाचा-चाची भी परिवार हैं।') },
        { prompt: bi('Who does what with me?', 'कौन मेरे साथ क्या करता है?'), pairs: [{ left: same('mother'), right: same('play') }, { left: same('father'), right: same('eat') }, { left: same('grandmother'), right: same('sing') }, { left: same('grandfather'), right: same('read') }], why: bi('Mother plays, father eats, grandmother sings and grandfather reads with me.', 'माँ खेलती, पिता खाते, दादी गाती और दादा पढ़ते हैं मेरे साथ।') },
        { prompt: bi('Capital and small', 'capital और small'), pairs: [{ left: same('G'), right: same('g') }, { left: same('H'), right: same('h') }, { left: same('J'), right: same('j') }, { left: same('Q'), right: same('q') }], why: bi('Each capital letter has a small letter.', 'हर capital अक्षर का एक small अक्षर होता है।') },
        { prompt: bi('Letter and word', 'अक्षर और शब्द'), pairs: [{ left: same('f'), right: same('feather') }, { left: same('k'), right: same('kettle') }, { left: same('n'), right: same('nest') }, { left: same('x'), right: same('xylophone') }], why: bi('Each word starts with its letter.', 'हर शब्द अपने अक्षर से शुरू होता है।') },
      ],
    },
    {
      id: 'c1-english-ch2-sparrow-order',
      kind: 'order',
      title: bi('The sparrow family', 'गौरैया का परिवार'),
      intro: bi('Put the story in order.', 'कहानी को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('First to last', 'पहले से आख़िर तक'), items: [bi('They make a nest.', 'वे घोंसला बनाते हैं।'), bi('Mama lays 3 eggs.', 'Mama 3 अंडे देती है।'), bi('Papa brings food.', 'Papa खाना लाता है।'), bi('The babies fly away.', 'बच्चे उड़ जाते हैं।')], why: bi('Nest, eggs, food, then flying.', 'घोंसला, अंडे, खाना, फिर उड़ना।') },
        { prompt: bi('Hopscotch: first to last', 'hopscotch: पहले से आख़िर तक'), items: [bi('Draw boxes on the floor.', 'ज़मीन पर डिब्बे बनाओ।'), bi('Number them 1 to 7.', 'उन पर 1 से 7 लिखो।'), bi('Hop from 1 to 7.', '1 से 7 तक कूदो।'), bi('Turn and hop back.', 'मुड़कर वापस कूदो।')], why: bi('Draw, number, hop up, then hop back.', 'बनाओ, गिनती लिखो, आगे कूदो, फिर वापस।') },
        { prompt: bi('My day: first to last', 'मेरा दिन: पहले से आख़िर तक'), items: [same('Good morning'), same('Good afternoon'), same('Good evening'), same('Good night')], why: bi('Morning, afternoon, evening, then night.', 'सुबह, दोपहर, शाम, फिर रात।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('k'), same('l'), same('m'), same('n')], why: bi('k, l, m, n come one after another.', 'k, l, m, n एक के बाद एक आते हैं।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('W'), same('X'), same('Y'), same('Z')], why: bi('W, X, Y, Z are the last letters.', 'W, X, Y, Z वर्णमाला के आख़िरी अक्षर हैं।') },
      ],
    },
    {
      id: 'c1-english-ch2-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('Starts with f or m?', 'f से या m से?'), bins: [same('f'), same('m')], items: [{ text: same('fox'), bin: 0 }, { text: same('feather'), bin: 0 }, { text: same('flag'), bin: 0 }, { text: same('moon'), bin: 1 }, { text: same('mask'), bin: 1 }, { text: same('monkey'), bin: 1 }], why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
        { prompt: bi('Capital or small?', 'capital या small?'), bins: [bi('Capital', 'capital (बड़ा)'), bi('Small', 'small (छोटा)')], items: [{ text: same('H'), bin: 0 }, { text: same('K'), bin: 0 }, { text: same('D'), bin: 0 }, { text: same('e'), bin: 1 }, { text: same('g'), bin: 1 }, { text: same('m'), bin: 1 }], why: bi('Capital letters are big. Small letters are little.', 'capital अक्षर बड़े, small अक्षर छोटे होते हैं।') },
        { prompt: bi('Same in a mirror?', 'दर्पण में वैसा ही?'), bins: [bi('Looks the same', 'वैसा ही दिखता है'), bi('Looks different', 'अलग दिखता है')], items: [{ text: same('H'), bin: 0 }, { text: same('A'), bin: 0 }, { text: same('O'), bin: 0 }, { text: same('B'), bin: 1 }, { text: same('C'), bin: 1 }, { text: same('D'), bin: 1 }], why: bi('H, A and O are the same on both sides.', 'H, A और O दोनों ओर एक जैसे हैं।') },
        { prompt: bi('Starts with s or t?', 's से या t से?'), bins: [same('s'), same('t')], items: [{ text: same('ship'), bin: 0 }, { text: same('spoon'), bin: 0 }, { text: same('swan'), bin: 0 }, { text: same('ten'), bin: 1 }, { text: same('tomato'), bin: 1 }, { text: same('table'), bin: 1 }], why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
        { prompt: bi('Where do we find it?', 'यह कहाँ मिलता है?'), bins: [bi('In the bathroom', 'bathroom में'), bi('In the sky', 'आसमान में')], items: [{ text: same('tap'), bin: 0 }, { text: same('bucket'), bin: 0 }, { text: same('soap'), bin: 0 }, { text: same('sun'), bin: 1 }, { text: same('moon'), bin: 1 }, { text: same('cloud'), bin: 1 }], why: bi('Tap, bucket and soap are in the bathroom.', 'tap, bucket और soap bathroom में होते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('We say Good night in the morning.', 'We say Good night in the morning. (सुबह Good night कहते हैं।)'), isTrue: false, why: bi('In the morning we say Good morning.', 'सुबह Good morning कहते हैं।') },
        { statement: bi('Mama sparrow laid 3 eggs.', 'Mama sparrow laid 3 eggs. (Mama sparrow ने 3 अंडे दिए।)'), isTrue: true, why: bi('There were 3 eggs in the nest.', 'घोंसले में 3 अंडे थे।') },
        { statement: bi('Papa sparrow brought food.', 'Papa sparrow brought food. (Papa sparrow खाना लाया।)'), isTrue: true, why: bi('Papa sparrow fed the babies.', 'Papa sparrow ने बच्चों को खाना दिया।') },
        { statement: bi('H looks the same in a mirror.', 'H looks the same in a mirror. (दर्पण में H वैसा ही दिखता है।)'), isTrue: true, why: bi('Both sides of H are the same.', 'H के दोनों हिस्से एक जैसे हैं।') },
        { statement: bi('C looks the same in a mirror.', 'C looks the same in a mirror. (दर्पण में C वैसा ही दिखता है।)'), isTrue: false, why: bi('In a mirror C faces the other way.', 'दर्पण में C उल्टी ओर मुड़ जाता है।') },
        { statement: bi('We leave the tap open when we are done.', 'काम ख़त्म होने पर tap खुला छोड़ देते हैं।'), isTrue: false, why: bi('Close the tap. Do not waste water.', 'tap बंद करो, पानी बर्बाद मत करो।') },
      ],
    },
  ],
};

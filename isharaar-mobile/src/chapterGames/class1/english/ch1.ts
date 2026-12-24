/**
 * Chapter games for Class 1 English (Mridang), chapter 1: Two Little Hands (दो छोटे हाथ).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { arrow, bigChild, bigFace, pic } from '@/lineart/gen/class1/english/kit';
import type { Pt } from '@/lineart/scene';

/** A quiz picture: the big child (or face) with an arrow at one part. */
const pointAt = (part: (b: ReturnType<typeof bigChild>) => Pt, from: Pt) =>
  picture(d => {
    const b = bigChild(d, 160, 200, 175);
    arrow(d, from, part(b), { at: 1 });
  });
const faceAt = (part: (f: ReturnType<typeof bigFace>) => Pt, from: Pt) =>
  picture(d => {
    const f = bigFace(d, [160, 120], 65);
    arrow(d, from, part(f), { at: 1 });
  });
const one = (word: string, size = 34) =>
  picture(d => {
    ground(d);
    pic(d, word, [160, 115], size, 0);
  });

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 1,
  topicId: 'class1.english.1',
  games: [
    {
      id: 'c1-english-ch1-body-quiz',
      kind: 'quiz',
      title: bi('Name the body part', 'शरीर का अंग पहचानो'),
      intro: bi('Look at the arrow. Choose the word.', 'तीर को देखो। सही शब्द चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('head'), same('hand'), same('foot')], answer: 0, why: bi('The arrow points to the head.', 'तीर सिर (head) की ओर है।'), scene: pointAt(b => b.head, [260, 30]) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('nose'), same('ear'), same('eye')], answer: 0, why: bi('The arrow points to the nose.', 'तीर नाक (nose) की ओर है।'), scene: faceAt(f => f.nose, [270, 200]) },
        { question: bi('What are these?', 'ये क्या हैं?'), options: [same('ears'), same('eyes'), same('cheeks')], answer: 0, why: bi('Ears are on the sides of the head.', 'कान (ears) सिर के दोनों ओर होते हैं।'), scene: faceAt(f => f.ears[1], [290, 40]) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('hand'), same('foot'), same('knee')], answer: 0, why: bi('The hand is at the end of the arm.', 'हाथ (hand) बाँह के आख़िर में है।'), scene: pointAt(b => b.hands[1], [270, 170]) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('knee'), same('shoulder'), same('head')], answer: 0, why: bi('The knee is in the middle of the leg.', 'घुटना (knee) पैर के बीच में है।'), scene: pointAt(b => b.knees[1], [270, 140]) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('tongue'), same('cheek'), same('nose')], answer: 0, why: bi('The tongue is inside the mouth.', 'जीभ (tongue) मुँह के अंदर है।'), scene: faceAt(f => f.tongue, [60, 220]) },
      ],
    },
    {
      id: 'c1-english-ch1-word-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Match each word with its partner.', 'हर शब्द को उसकी जोड़ी से मिलाओ।'),
      rounds: [
        { prompt: bi('What does it do?', 'यह क्या करता है?'), pairs: [{ left: same('eyes'), right: same('see') }, { left: same('nose'), right: same('smell') }, { left: same('mouth'), right: same('eat') }, { left: same('skin'), right: same('feel') }], why: bi('I see with my eyes, I smell with my nose, I eat with my mouth, I feel with my skin.', 'आँखों से देखते, नाक से सूँघते, मुँह से खाते और त्वचा से छूकर महसूस करते हैं।') },
        { prompt: bi('I ... with my ...', 'I ... with my ...'), pairs: [{ left: same('clap'), right: same('hands') }, { left: same('walk'), right: same('legs') }, { left: same('tap'), right: same('feet') }, { left: same('look'), right: same('eyes') }], why: bi('I clap with my hands. I walk with my legs. I tap with my feet. I look with my eyes.', 'हाथों से ताली, पैरों से चलना, पाँवों से थपथपाना, आँखों से देखना।') },
        { prompt: bi('Capital and small', 'capital और small'), pairs: [{ left: same('A'), right: same('a') }, { left: same('B'), right: same('b') }, { left: same('D'), right: same('d') }, { left: same('E'), right: same('e') }], why: bi('Each capital letter has a small letter.', 'हर capital अक्षर का एक small अक्षर होता है।') },
        { prompt: bi('Letter and word', 'अक्षर और शब्द'), pairs: [{ left: same('a'), right: same('ant') }, { left: same('b'), right: same('bag') }, { left: same('c'), right: same('cat') }, { left: same('d'), right: same('dog') }], why: bi('Each word starts with its letter.', 'हर शब्द अपने अक्षर से शुरू होता है।') },
        { prompt: bi('Letter and word', 'अक्षर और शब्द'), pairs: [{ left: same('j'), right: same('jug') }, { left: same('k'), right: same('kite') }, { left: same('l'), right: same('lion') }, { left: same('o'), right: same('orange') }], why: bi('j is for jug, k for kite, l for lion, o for orange.', 'j से jug, k से kite, l से lion, o से orange।') },
        { prompt: bi('Letter and word', 'अक्षर और शब्द'), pairs: [{ left: same('s'), right: same('sun') }, { left: same('u'), right: same('umbrella') }, { left: same('v'), right: same('van') }, { left: same('z'), right: same('zebra') }], why: bi('s is for sun, u for umbrella, v for van, z for zebra.', 's से sun, u से umbrella, v से van, z से zebra।') },
      ],
    },
    {
      id: 'c1-english-ch1-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Wash your hands: first to last', 'हाथ धोना: पहले से आख़िर तक'), items: [bi('Water on your hands', 'हाथों पर पानी'), bi('Rub soap', 'साबुन मलो'), bi('Wash between the fingers', 'उँगलियों के बीच धोओ'), bi('Rinse again', 'फिर से पानी से धोओ')], why: bi('Water, soap, fingers, then rinse.', 'पानी, साबुन, उँगलियाँ, फिर से पानी।') },
        { prompt: bi('Top to bottom', 'ऊपर से नीचे'), items: [same('head'), same('shoulders'), same('knees'), same('toes')], why: bi('The head is at the top. The toes are at the bottom.', 'सिर सबसे ऊपर, पैर की उँगलियाँ सबसे नीचे।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('C'), same('D'), same('E'), same('F')], why: bi('This is the order of the alphabet.', 'वर्णमाला (alphabet) का यही क्रम है।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('g'), same('h'), same('i'), same('j')], why: bi('g, h, i, j come one after another.', 'g, h, i, j एक के बाद एक आते हैं।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('q'), same('r'), same('s'), same('t')], why: bi('q, r, s, t come one after another.', 'q, r, s, t एक के बाद एक आते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch1-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('This is my... or These are my...?', 'This is my... या These are my...?'), bins: [bi('This is my (one)', 'This is my (एक)'), bi('These are my (two)', 'These are my (दो)')], items: [{ text: same('nose'), bin: 0 }, { text: same('mouth'), bin: 0 }, { text: same('head'), bin: 0 }, { text: same('eyes'), bin: 1 }, { text: same('ears'), bin: 1 }, { text: same('hands'), bin: 1 }], why: bi('We have one nose, mouth and head; two eyes, ears and hands.', 'नाक, मुँह, सिर एक-एक; आँखें, कान, हाथ दो-दो।') },
        { prompt: bi('On the face or not?', 'चेहरे पर या नहीं?'), bins: [bi('On the face', 'चेहरे पर'), bi('Not on the face', 'चेहरे पर नहीं')], items: [{ text: same('eye'), bin: 0 }, { text: same('nose'), bin: 0 }, { text: same('cheek'), bin: 0 }, { text: same('knee'), bin: 1 }, { text: same('foot'), bin: 1 }, { text: same('arm'), bin: 1 }], why: bi('Eyes, nose and cheeks are on the face.', 'आँख, नाक और गाल चेहरे पर हैं।') },
        { prompt: bi('Capital or small?', 'capital या small?'), bins: [bi('Capital', 'capital (बड़ा)'), bi('Small', 'small (छोटा)')], items: [{ text: same('A'), bin: 0 }, { text: same('B'), bin: 0 }, { text: same('G'), bin: 0 }, { text: same('e'), bin: 1 }, { text: same('d'), bin: 1 }, { text: same('f'), bin: 1 }], why: bi('Capital letters are big. Small letters are small.', 'capital अक्षर बड़े, small अक्षर छोटे होते हैं।') },
        { prompt: bi('Starts with a or b?', 'a से या b से?'), bins: [same('a'), same('b')], items: [{ text: same('ant'), bin: 0 }, { text: same('axe'), bin: 0 }, { text: same('apple'), bin: 0 }, { text: same('bag'), bin: 1 }, { text: same('boy'), bin: 1 }, { text: same('balloon'), bin: 1 }], why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
        { prompt: bi('Starts with c or d?', 'c से या d से?'), bins: [same('c'), same('d')], items: [{ text: same('cat'), bin: 0 }, { text: same('cap'), bin: 0 }, { text: same('clock'), bin: 0 }, { text: same('dog'), bin: 1 }, { text: same('door'), bin: 1 }, { text: same('drum'), bin: 1 }], why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
      ],
    },
    {
      id: 'c1-english-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('I see with my ___.'), options: [same('eyes'), same('legs'), same('hands')], answer: 0, why: bi('We see with our eyes.', 'हम आँखों से देखते हैं।') },
        { sentence: same('I smell with my ___.'), options: [same('nose'), same('feet'), same('eyes')], answer: 0, why: bi('We smell with the nose.', 'हम नाक से सूँघते हैं।') },
        { sentence: same('I walk with my ___.'), options: [same('legs'), same('ears'), same('mouth')], answer: 0, why: bi('We walk with our legs.', 'हम पैरों से चलते हैं।') },
        { sentence: same('Two little hands go ___.'), options: [same('clap'), same('tap'), same('look')], answer: 0, why: bi('Hands clap. Feet tap.', 'हाथ ताली बजाते हैं, पैर थपथपाते हैं।') },
        { sentence: same('___ are my ears.'), options: [same('These'), same('This')], answer: 0, why: bi('Two ears: These are.', 'दो कान हैं, इसलिए These are।') },
        { sentence: same('This ___ my nose.'), options: [same('is'), same('are')], answer: 0, why: bi('One nose: This is.', 'एक नाक है, इसलिए This is।') },
      ],
    },
    {
      id: 'c1-english-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('We have two eyes.', 'We have two eyes. (हमारी दो आँखें हैं।)'), isTrue: true, why: bi('Two little eyes are open wide.', 'हमारी दो आँखें हैं।') },
        { statement: bi('We have three hands.', 'We have three hands. (हमारे तीन हाथ हैं।)'), isTrue: false, why: bi('We have two hands.', 'हमारे दो हाथ हैं।') },
        { statement: bi('The tongue is in the mouth.', 'The tongue is in the mouth. (जीभ मुँह में है।)'), isTrue: true, why: bi('The tongue is inside the mouth.', 'जीभ मुँह के अंदर है।') },
        { statement: bi('I smell with my feet.', 'I smell with my feet. (मैं पाँव से सूँघता हूँ।)'), isTrue: false, why: bi('We smell with the nose.', 'हम नाक से सूँघते हैं।') },
        { statement: bi('ant starts with a.', 'ant, a से शुरू होता है।'), isTrue: true, why: bi('a is for ant.', 'a से ant।') },
        { statement: bi('cap starts with b.', 'cap, b से शुरू होता है।'), isTrue: false, why: bi('cap starts with c.', 'cap, c से शुरू होता है।') },
      ],
    },
    {
      id: 'c1-english-ch1-letter-quiz',
      kind: 'quiz',
      title: bi('First letter', 'पहला अक्षर'),
      intro: bi('Look at the picture. Choose its first letter.', 'चित्र देखो। उसका पहला अक्षर चुनो।'),
      rounds: [
        { question: bi('goat starts with ...', 'goat किस अक्षर से शुरू होता है?'), options: [same('g'), same('d'), same('b')], answer: 0, why: bi('g is for goat.', 'g से goat।'), scene: one('goat') },
        { question: bi('lion starts with ...', 'lion किस अक्षर से शुरू होता है?'), options: [same('l'), same('i'), same('n')], answer: 0, why: bi('l is for lion.', 'l से lion।'), scene: one('lion') },
        { question: bi('umbrella starts with ...', 'umbrella किस अक्षर से शुरू होता है?'), options: [same('u'), same('n'), same('a')], answer: 0, why: bi('u is for umbrella.', 'u से umbrella।'), scene: one('umbrella') },
        { question: bi('van starts with ...', 'van किस अक्षर से शुरू होता है?'), options: [same('v'), same('w'), same('y')], answer: 0, why: bi('v is for van.', 'v से van।'), scene: one('van') },
        { question: bi('egg starts with ...', 'egg किस अक्षर से शुरू होता है?'), options: [same('e'), same('a'), same('g')], answer: 0, why: bi('e is for egg.', 'e से egg।'), scene: one('egg') },
        { question: bi('kite starts with ...', 'kite किस अक्षर से शुरू होता है?'), options: [same('k'), same('c'), same('t')], answer: 0, why: bi('k is for kite.', 'k से kite।'), scene: one('kite') },
      ],
    },
  ],
};

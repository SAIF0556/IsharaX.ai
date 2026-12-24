/**
 * Class 2 English (Mridang), chapter 13: We are all Indians (हम सब भारतीय हैं). Book: bemr113 (pages 91 to 108).
 * Picture lessons: twelve children from different states (their language and what they like), "we are all
 * Indians, each of us is unique", polite words, languages, joining sentences with "but", br and fr words, the
 * charkha (the play "Something New"), fruits and their trees, and four festivals. Retold, not copied.
 */
import { front, ground, thing, type FrontPoseName } from '@/lineart/gen/figures';
import { arrow, bi, card, cloud, markedWord, pic, picRow, say, tiles, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** One child of the chapter: name, state, language (when the book gives one) and what they like or do. */
export interface Kid {
  name: string;
  look: 'girl' | 'boy';
  state: string;
  language?: string;
  likes: string;
  /** A picture for what they like. */
  thing: string;
  /** The child's pose (a dance, for example). */
  pose?: FrontPoseName;
}

/** The children in the book's order. */
export const KIDS: readonly Kid[] = [
  { name: 'Meenakshi', look: 'girl', state: 'Tamil Nadu', language: 'Tamil', likes: 'Pongal', thing: 'sun' },
  { name: 'Ramu', look: 'boy', state: 'Gujarat', language: 'Gujarati', likes: 'Garba', thing: 'drum', pose: 'clap' },
  { name: 'Gulabo', look: 'girl', state: 'Rajasthan', likes: 'puppet shows', thing: 'camel' },
  { name: 'Badal', look: 'boy', state: 'Bengal', language: 'Bengali', likes: 'painting and music', thing: 'palette' },
  { name: 'Vibha', look: 'girl', state: 'Maharashtra', language: 'Marathi', likes: 'Ellora and Ajanta caves', thing: 'cave' },
  { name: 'Surinder', look: 'boy', state: 'Punjab', language: 'Punjabi', likes: 'Bhangra', thing: 'drum' },
  { name: 'Neerja', look: 'girl', state: 'Uttar Pradesh', likes: 'the Taj Mahal', thing: 'taj' },
  { name: 'Nonglik', look: 'girl', state: 'Manipur', language: 'Manipuri', likes: 'Manipuri', thing: 'hand' },
  { name: 'Kamala', look: 'girl', state: 'Karnataka', language: 'Kannada', likes: 'the Mridang', thing: 'mridang' },
  { name: 'Bharti', look: 'girl', state: 'Andhra Pradesh', language: 'Telugu', likes: 'Kashmir', thing: 'mountain' },
  { name: 'two sisters', look: 'girl', state: 'Odisha', language: 'Odia', likes: 'decorating walls', thing: 'pattern' },
  { name: 'Unni', look: 'boy', state: 'Kerala', language: 'Malayalam', likes: 'the coconut tree', thing: 'coconut' },
];

/** Page 101 B: jumbled letters and the language they spell. */
export const JUMBLED: ReadonlyArray<readonly [string, string]> = [
  ['INHDI', 'HINDI'],
  ['GNIELHS', 'ENGLISH'],
  ['RUUD', 'URDU'],
  ['ELUTGU', 'TELUGU'],
];

/** Page 105: each fruit and the tree it grows on. */
export const FRUIT_TREES: ReadonlyArray<readonly [string, string]> = [
  ['banana', 'banana tree'],
  ['coconut', 'coconut tree'],
  ['apple', 'apple tree'],
  ['grapes', 'grapevine'],
  ['mango', 'mango tree'],
];

/** Pages 106 and 107: the four festivals and one fact each. */
export const FESTIVALS: ReadonlyArray<readonly [name: string, fact: string]> = [
  ['Phool Dei', 'flowers, the start of spring'],
  ['Sharad Poornima', 'a full moon night'],
  ['Aadi Perukku', 'the river Cauvery'],
  ['Pang Lhabsol', 'Mt Kanchenjunga, in Sikkim'],
];

const G = 200;

const kid = (name: string): Kid => KIDS.find(k => k.name === name) ?? (KIDS[0] as Kid);

/** A child introducing themselves: the child, a speech bubble, the state, the language and a picture. */
function intro(d: Draw, k: Kid): void {
  ground(d, G);
  const many = k.name === 'two sisters';
  front(d, { at: [many ? 45 : 60, G], look: k.look, height: 105, pose: k.pose ?? 'stand' });
  if (many) {
    front(d, { at: [95, G], look: 'girl', height: 95, start: 0.1 });
  }
  say(d, [90, 36], many ? 'We are sisters.' : `I am ${k.name}.`, [70, 86], { at: 0.3, size: 15 });
  card(d, [235, 36], k.state, { at: 0.8, size: 16 });
  if (k.language) {
    d.text([235, 80], `I speak ${k.language}.`, { size: 15, at: 1.1 });
  }
  pic(d, k.thing, [235, 148], 34, 1.4);
}

const kidStep = (k: Kid, en: string, hi: string, terms: string[], check?: Check) => step(k.name.replace(' ', '-').toLowerCase(), bi(en, hi), d => intro(d, k), terms, check);

// ---------------------------------------------------------------------------------------------------
// The children (pages 91 to 97).

const kids1: Lesson = {
  id: 'c2-english-ch13-kids-1',
  section: 'kids',
  title: bi('Meenakshi, Ramu and Gulabo', 'मीनाक्षी, रामू और गुलाबो'),
  steps: [
    kidStep(kid('Meenakshi'), 'Meenakshi is from Tamil Nadu. She speaks Tamil. Her favourite festival is Pongal.', 'मीनाक्षी तमिलनाडु से है। वह तमिल बोलती है। उसका पसंदीदा त्योहार पोंगल है।', ['name', 'festival', 'language']),
    kidStep(kid('Ramu'), 'Ramu is from Gujarat. He speaks Gujarati. He likes to dance the Garba. He is 7.', 'रामू गुजरात से है। वह गुजराती बोलता है। उसे गरबा नाचना पसंद है। वह 7 साल का है।', ['dance', 'age']),
    kidStep(kid('Gulabo'), 'Gulabo is from Rajasthan. She likes colourful clothes and puppet shows. She travels by camel.', 'गुलाबो राजस्थान से है। उसे रंग-बिरंगे कपड़े और कठपुतली का खेल पसंद है। वह ऊँट से जाती है।', ['camel', 'puppet', 'travel'], q(bi('Which language does Meenakshi speak?', 'मीनाक्षी कौन-सी भाषा बोलती है?'), [w('Tamil'), w('Gujarati'), w('Punjabi')], 0, bi('She is from Tamil Nadu; she speaks Tamil.', 'वह तमिलनाडु से है; तमिल बोलती है।'))),
  ],
};

const kids2: Lesson = {
  id: 'c2-english-ch13-kids-2',
  section: 'kids',
  title: bi('Badal, Vibha and Surinder', 'बादल, विभा और सुरिंदर'),
  steps: [
    kidStep(kid('Badal'), 'Badal is from Bengal. He speaks Bengali. He likes painting and music. He studies at Santiniketan.', 'बादल बंगाल से है। वह बांग्ला बोलता है। उसे चित्रकारी और संगीत पसंद है। वह शांतिनिकेतन में पढ़ता है।', ['paint', 'music']),
    kidStep(kid('Vibha'), 'Vibha is from Maharashtra. She speaks Marathi. She visited the Ellora and Ajanta caves.', 'विभा महाराष्ट्र से है। वह मराठी बोलती है। वह एलोरा और अजंता की गुफाएँ देखने गई।', ['cave', 'travel']),
    kidStep(kid('Surinder'), 'Surinder is from Punjab. He speaks Punjabi. His neighbour Mallika likes to do Bhangra.', 'सुरिंदर पंजाब से है। वह पंजाबी बोलता है। उसकी पड़ोसी मल्लिका को भांगड़ा करना पसंद है।', ['dance', 'like'], q(bi('Who studies at Santiniketan?', 'शांतिनिकेतन में कौन पढ़ता है?'), [w('Badal'), w('Vibha'), w('Ramu')], 0, bi('Badal from Bengal studies at Santiniketan.', 'बंगाल का बादल शांतिनिकेतन में पढ़ता है।'))),
  ],
};

const kids3: Lesson = {
  id: 'c2-english-ch13-kids-3',
  section: 'kids',
  title: bi('Neerja, Nonglik and Kamala', 'नीरजा, नोंगलिक और कमला'),
  steps: [
    kidStep(kid('Neerja'), 'Neerja is from Uttar Pradesh. She has seen the Taj Mahal.', 'नीरजा उत्तर प्रदेश से है। उसने ताजमहल देखा है।', ['monument']),
    kidStep(kid('Nonglik'), 'Nonglik is from Manipur and speaks Manipuri. What language do you use?', 'नोंगलिक मणिपुर से है और मणिपुरी बोलती है। तुम कौन-सी भाषा इस्तेमाल करते हो?', ['language']),
    kidStep(kid('Kamala'), 'Kamala is from Karnataka. She speaks Kannada. She plays the Mridang, a drum.', 'कमला कर्नाटक से है। वह कन्नड़ बोलती है। वह मृदंग (एक ढोल) बजाती है।', ['drum', 'music'], q(bi('What does Kamala play?', 'कमला क्या बजाती है?'), [w('the Mridang'), w('the flute'), w('cricket')], 0, bi('She plays the Mridang, a drum. This book is named Mridang too!', 'वह मृदंग बजाती है। इस किताब का नाम भी मृदंग है!'))),
  ],
};

const kids4: Lesson = {
  id: 'c2-english-ch13-kids-4',
  section: 'kids',
  title: bi('Bharti, two sisters and Unni', 'भारती, दो बहनें और उन्नी'),
  steps: [
    kidStep(kid('Bharti'), 'Bharti is from Andhra Pradesh. She speaks Telugu. In the holidays she visits friends in Kashmir.', 'भारती आंध्र प्रदेश से है। वह तेलुगु बोलती है। छुट्टियों में वह कश्मीर में दोस्तों से मिलने जाती है।', ['holiday', 'friend', 'mountain']),
    kidStep(kid('two sisters'), 'Two sisters from Odisha speak Odia. They decorate their walls and floors.', 'ओडिशा की दो बहनें ओड़िया बोलती हैं। वे अपनी दीवारें और फ़र्श सजाती हैं।', ['sister', 'wall', 'floor']),
    kidStep(kid('Unni'), 'Unni is from Kerala. He speaks Malayalam. His favourite tree is the coconut tree.', 'उन्नी केरल से है। वह मलयालम बोलता है। उसका पसंदीदा पेड़ नारियल का पेड़ है।', ['coconut', 'tree'], q(bi('Which language do people speak in Kerala?', 'केरल में कौन-सी भाषा बोली जाती है?'), [w('Malayalam'), w('Odia'), w('Telugu')], 0, bi('Unni from Kerala speaks Malayalam.', 'केरल का उन्नी मलयालम बोलता है।'))),
  ],
};

const indians: Lesson = {
  id: 'c2-english-ch13-all-indians',
  section: 'kids',
  title: bi('We are all Indians', 'हम सब भारतीय हैं'),
  steps: [
    step(
      'indians',
      bi('Different states, different languages. But we are all Indians.', 'अलग राज्य, अलग भाषाएँ। पर हम सब भारतीय (Indians) हैं।'),
      d => {
        ground(d, G);
        (['girl', 'boy', 'girl', 'boy', 'girl'] as const).forEach((look, i) => front(d, { at: [40 + i * 60, G], look, height: 100, pose: 'armsOut', start: i * 0.2 }));
        pic(d, 'flag', [160, 40], 26, 1.2);
      },
      ['india', 'different'],
    ),
    step(
      'unique',
      bi('Each of us is unique: no two people have the same fingerprints.', 'हर कोई अनोखा (unique) है: दो लोगों के उँगलियों के निशान (fingerprints) एक जैसे नहीं होते।'),
      d => {
        [[70, 0], [160, 50], [250, -70]].forEach(([x, r], i) => pic(d, 'fingerprint', [x ?? 0, 110], 40, i * 0.4, { rotate: r }));
        d.text([160, 205], 'unique', { size: 22, role: 'accent', at: 1.4 });
      },
      ['different', 'same'],
      q(bi('What do we call the people who live in India?', 'भारत में रहने वाले लोगों को क्या कहते हैं?'), [w('Indians'), w('Tamils only'), w('visitors')], 0, bi('We are all Indians.', 'हम सब भारतीय हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words and sentences (pages 98 to 102).

const polite: Lesson = {
  id: 'c2-english-ch13-polite',
  section: 'words',
  title: bi('What do you say?', 'तुम क्या कहोगे?'),
  steps: [
    step(
      'may-i',
      bi('To enter the classroom: May I come in? To borrow a book: May I borrow your book, please?', 'कक्षा में आने के लिए: May I come in? किताब लेने के लिए: May I borrow your book, please?'),
      d => {
        ground(d, G);
        d.rect([210, 60], [290, G], { stroke: 3 });
        front(d, { at: [150, G], look: 'girl', height: 110 });
        say(d, [130, 40], 'May I come in?', [146, 86], { at: 0.5 });
        card(d, [250, 216], 'classroom', { size: 14, at: 0.9 });
      },
      ['come', 'please', 'borrow'],
    ),
    step(
      'sorry-thanks',
      bi('If you hurt someone by mistake: Sorry! When a friend gives you a pencil: Thank you!', 'ग़लती से किसी को चोट लगे तो: Sorry! दोस्त पेंसिल दे तो: Thank you!'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], look: 'boy', height: 110 });
        front(d, { at: [240, G], look: 'girl', height: 110, start: 0.2 });
        say(d, [80, 40], 'Sorry!', [82, 86], { at: 0.5 });
        pic(d, 'pencil', [160, 130], 16, 0.9);
        say(d, [240, 40], 'Thank you!', [240, 86], { at: 1.3 });
      },
      ['sorry', 'thank you', 'pencil'],
      q(bi('A friend gives you a pencil. You say...', 'दोस्त ने पेंसिल दी। तुम कहोगे...'), [w('Thank you!'), w('Sorry!'), w('Go away!')], 0, bi('We say thank you when someone helps us.', 'मदद मिलने पर धन्यवाद कहते हैं।')),
    ),
  ],
};

const languages: Lesson = {
  id: 'c2-english-ch13-languages',
  section: 'words',
  title: bi('Languages', 'भाषाएँ'),
  steps: [
    step(
      'jumbled',
      bi('Put the letters in order to find a language: INHDI is HINDI.', 'अक्षरों को क्रम में लगाकर भाषा ढूँढो: INHDI से HINDI।'),
      d => {
        tiles(d, [160, 60], 'INHDI', { tile: 30 });
        arrow(d, [160, 84], [160, 120], { at: 0.6 });
        tiles(d, [160, 150], 'HINDI', { tile: 30, at: 0.9, marks: [0, 1, 2, 3, 4] });
      },
      ['language', 'letter'],
    ),
    step(
      'many',
      bi('We can know more than one language. Indian Sign Language is a language too!', 'हम एक से ज़्यादा भाषाएँ जान सकते हैं। भारतीय सांकेतिक भाषा (Indian Sign Language) भी एक भाषा है!'),
      d => {
        ['Hindi', 'English', 'Urdu', 'Telugu'].forEach((word, i) => card(d, [70 + (i % 2) * 120, 50 + Math.floor(i / 2) * 50], word, { size: 16, at: i * 0.2 }));
        pic(d, 'hand', [270, 75], 30, 0.9);
        d.text([160, 190], 'Indian Sign Language', { size: 20, role: 'accent', at: 1.2 });
      },
      ['language', 'hand'],
      q(bi('Unjumble RUUD.', 'RUUD के अक्षर सही करो।'), [w('URDU'), w('HINDI'), w('TELUGU')], 0, bi('R-U-U-D makes U-R-D-U.', 'R-U-U-D से U-R-D-U बनता है।')),
    ),
  ],
};

const but: Lesson = {
  id: 'c2-english-ch13-but',
  section: 'words',
  title: bi('Joining with but', 'but से जोड़ो'),
  steps: [
    step(
      'milk-tea',
      bi('I like milk. I don\'t like tea. Join them: I like milk but I don\'t like tea.', 'I like milk. I don\'t like tea. जोड़ो: I like milk but I don\'t like tea.'),
      d => {
        pic(d, 'milk', [80, 70], 26);
        d.text([80, 130], 'I like milk.', { size: 15, at: 0.3 });
        pic(d, 'cup', [240, 70], 26, 0.5);
        d.text([240, 130], 'I don\'t like tea.', { size: 15, at: 0.8 });
        card(d, [160, 190], 'but', { size: 22, at: 1.2, role: 'accent' });
      },
      ['milk', 'tea', 'like'],
    ),
    step(
      'grandfather',
      bi('My grandfather is old but he is strong.', 'मेरे दादाजी बूढ़े हैं, पर (but) वे मज़बूत हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [110, G], look: 'adult', height: 130, pose: 'armsUp' });
        d.text([240, 90], 'old', { size: 20, at: 0.4 });
        d.text([240, 120], 'but', { size: 22, role: 'accent', at: 0.8 });
        d.text([240, 150], 'strong', { size: 20, at: 1.2 });
      },
      ['old', 'age'],
      q(bi('Which word joins two sentences here?', 'यहाँ कौन-सा शब्द दो वाक्य जोड़ता है?'), [w('but'), w('old'), w('milk')], 0, bi('"but" joins two different ideas.', '"but" दो अलग बातें जोड़ता है।')),
    ),
  ],
};

const brFr: Lesson = {
  id: 'c2-english-ch13-br-fr',
  section: 'words',
  title: bi('Words with br and fr', 'br और fr वाले शब्द'),
  steps: [
    step('br', bi('bread, bridge, brown: they start with br.', 'bread, bridge, brown: इनके शुरू में br है।'), d => {
      ['bread', 'bridge'].forEach((word, i) => {
        pic(d, word, [60 + i * 100, 95], 30, i * 0.5);
        markedWord(d, [60 + i * 100, 165], word, 0, 2, { size: 18, at: i * 0.5 + 0.2 });
      });
      d.rect([230, 68], [290, 122], { role: 'accent', fill: 'tint', stroke: 3, at: 1 });
      markedWord(d, [260, 165], 'brown', 0, 2, { size: 18, at: 1.2 });
    }, ['bread', 'bridge', 'brown']),
    step('fr', bi('frock, frame, frog: they start with fr.', 'frock, frame, frog: इनके शुरू में fr है।'), d => picRow(d, ['frock', 'frame', 'frog'], { part: [0, 2], size: 30 }), ['frog', 'different']),
    step(
      'sentence',
      bi('Make a sentence: A frog sat on the bridge.', 'वाक्य बनाओ: A frog sat on the bridge. (पुल पर एक मेंढक बैठा।)'),
      d => {
        pic(d, 'bridge', [160, 140], 90);
        pic(d, 'frog', [160, 108], 14, 0.8);
        markedWord(d, [80, 40], 'frog', 0, 2, { size: 20, at: 1 });
        markedWord(d, [240, 40], 'bridge', 0, 2, { size: 20, at: 1.2 });
      },
      ['frog', 'bridge'],
      q(bi('Which word starts with br?', 'किस शब्द के शुरू में br है?'), [w('bread'), w('frog'), w('frame')], 0, bi('b-r-e-a-d starts with br.', 'b-r-e-a-d के शुरू में br है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The charkha, fruits and trees, festivals (pages 103 to 107).

const charkha: Lesson = {
  id: 'c2-english-ch13-charkha',
  section: 'more',
  title: bi('Something new: the charkha', 'कुछ नया: चरखा'),
  steps: [
    step(
      'what',
      bi('What is it? It has one wheel, no handle, no pedals. It is made of wood, with a thread.', 'यह क्या है? इसका एक पहिया है, न हैंडल, न पैडल। यह लकड़ी का बना है, इस पर धागा है।'),
      d => {
        pic(d, 'charkha', [160, 110], 80);
        d.text([160, 220], '?', { size: 30, role: 'accent', at: 1 });
      },
      ['wheel', 'thread'],
    ),
    step(
      'gandhi',
      bi('It is a charkha, a spinning wheel. Mahatma Gandhi spun thread on it to make cloth.', 'यह चरखा है। महात्मा गांधी इस पर धागा कातकर कपड़ा बनाते थे।'),
      d => {
        pic(d, 'charkha', [100, 110], 60);
        arrow(d, [170, 110], [210, 110], { at: 0.6 });
        pic(d, 'string', [250, 70], 20, 0.8);
        pic(d, 'rag', [250, 150], 26, 1.1);
        d.text([250, 205], 'cloth', { size: 16, at: 1.3 });
      },
      ['thread', 'cloth'],
      q(bi('What is a charkha used for?', 'चरखा किस काम आता है?'), [bi('to spin thread', 'धागा कातने'), bi('to ride', 'सवारी करने'), bi('to cook', 'खाना पकाने')], 0, bi('Gandhiji used it to spin thread.', 'गांधीजी इससे धागा कातते थे।')),
    ),
  ],
};

/** A round tree with fruit pictures on it. */
function fruitTree(d: Draw, x: number, fruitWord: string, at: number): void {
  thing(d, 'tree', { at: [x, G], size: 60, start: at });
  [[-14, -86], [12, -96], [0, -70]].forEach(([dx, dy], i) => pic(d, fruitWord, [x + (dx ?? 0), G + (dy ?? 0)], 8, at + 0.4 + i * 0.1));
}

const fruits: Lesson = {
  id: 'c2-english-ch13-fruit-trees',
  section: 'more',
  title: bi('Fruits and their trees', 'फल और उनके पेड़'),
  steps: [
    step(
      'mango-apple',
      bi('Mangoes grow on a mango tree. Apples grow on an apple tree.', 'आम आम के पेड़ पर उगते हैं। सेब सेब के पेड़ पर।'),
      d => {
        ground(d, G);
        fruitTree(d, 90, 'mango', 0);
        fruitTree(d, 230, 'apple', 0.6);
        d.text([90, 226], 'mango tree', { size: 15, at: 1 });
        d.text([230, 226], 'apple tree', { size: 15, at: 1.2 });
      },
      ['mango', 'apple', 'tree'],
    ),
    step(
      'coconut-grapes',
      bi('Coconuts grow on a coconut tree. Grapes grow on a grapevine.', 'नारियल नारियल के पेड़ पर उगते हैं। अंगूर बेल (grapevine) पर।'),
      d => {
        ground(d, G);
        pic(d, 'coconut', [90, G - 70], 70);
        d.path([[190, G], [200, 120], [240, 100], [290, 110]], { role: 'primary', stroke: 3, at: 0.5 });
        pic(d, 'grapes', [240, 130], 16, 0.9);
        d.text([90, 226], 'coconut tree', { size: 15, at: 1 });
        d.text([240, 226], 'grapevine', { size: 15, at: 1.2 });
      },
      ['coconut', 'grapes', 'tree'],
      q(bi('Where do grapes grow?', 'अंगूर कहाँ उगते हैं?'), [w('on a grapevine'), w('on a mango tree'), w('in the sea')], 0, bi('Grapes grow on a vine.', 'अंगूर बेल पर उगते हैं।')),
    ),
  ],
};

const festivals: Lesson = {
  id: 'c2-english-ch13-festivals',
  section: 'more',
  title: bi('Four festivals', 'चार त्योहार'),
  steps: [
    step(
      'phool-dei',
      bi('Phool Dei is a festival of flowers at the start of spring. Children give flowers to elders.', 'फूल देई फूलों का त्योहार है, वसंत की शुरुआत में। बच्चे बड़ों को फूल देते हैं।'),
      d => {
        ground(d, G);
        d.rect([220, 70], [290, G], { stroke: 3 });
        front(d, { at: [100, G], look: 'girl', height: 100 });
        [150, 175, 200].forEach((x, i) => thing(d, 'flower', { at: [x, G - 14], size: 14, start: 0.5 + i * 0.2 }));
      },
      ['flower', 'spring', 'festival'],
    ),
    step(
      'sharad-poornima',
      bi('Sharad Poornima is on a full moon night, when the monsoon ends.', 'शरद पूर्णिमा पूरे चाँद की रात को होती है, जब मानसून ख़त्म होता है।'),
      d => {
        d.circle([160, 100], 50, { stroke: 3, role: 'accent' });
        [[50, 50], [270, 60], [80, 180], [250, 170]].forEach(([x, y], i) => pic(d, 'star', [x ?? 0, y ?? 0], 10, 0.4 + i * 0.2));
      },
      ['moon', 'festival'],
    ),
    step(
      'aadi-perukku',
      bi('Aadi Perukku is a Tamil monsoon festival. People pray to the river Cauvery for a good harvest.', 'आदि पेरुक्कु तमिल मानसून त्योहार है। लोग अच्छी फ़सल के लिए कावेरी नदी की पूजा करते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'water', [210, 180], 70);
        front(d, { at: [70, G], look: 'adult', height: 120, pose: 'namaste' });
        card(d, [210, 60], 'river', { size: 16, at: 0.8 });
      },
      ['river', 'farmer'],
    ),
    step(
      'pang-lhabsol',
      bi('Pang Lhabsol is a festival of Sikkim. People honour Mt Kanchenjunga and dance.', 'पांग ल्हाबसोल सिक्किम का त्योहार है। लोग कंचनजंगा पर्वत का सम्मान करते हैं और नाचते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'mountain', [220, G - 70], 70);
        cloud(d, [80, 60], 70, { at: 0.4 });
        front(d, { at: [60, G], look: 'girl', height: 90, pose: 'armsUp', start: 0.6 });
        front(d, { at: [110, G], look: 'boy', height: 90, pose: 'armsUp', start: 0.8 });
      },
      ['mountain', 'dance'],
      q(bi('Which festival is on a full moon night?', 'कौन-सा त्योहार पूरे चाँद की रात को होता है?'), [w('Sharad Poornima'), w('Phool Dei'), w('Pang Lhabsol')], 0, bi('Sharad Poornima: a full moon night.', 'शरद पूर्णिमा: पूरे चाँद की रात।')),
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 2,
  subject: 'english',
  number: 13,
  topicId: 'class2.english.13',
  title: chapterTitle(2, 'english', 13),
  sections: [
    { id: 'kids', title: bi('Children from all over India', 'पूरे भारत के बच्चे'), ref: '13' },
    { id: 'words', title: bi('Words and sentences', 'शब्द और वाक्य'), ref: '13' },
    { id: 'more', title: bi('The charkha, trees, festivals', 'चरखा, पेड़, त्योहार'), ref: '13' },
  ],
  lessons: [kids1, kids2, kids3, kids4, indians, polite, languages, but, brFr, charkha, fruits, festivals],
};

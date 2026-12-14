/**
 * Class 6 English, chapter 3: Nurturing Nature (प्रकृति का पोषण). Book: Class_6_Books/English/fepr103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `english-ch3-`. Test: __tests__/lineart/english/chapter3.test.ts.
 *
 * Three pieces in the book's order: the dialogue "Neem Baba" (with the listening piece "Peepal Baba"), the poem
 * "What a Bird Thought" and the letter "Spices that Heal Us" (with the listening piece on Tulsi), each with the
 * words and grammar of its "Let us learn" pages.
 */
import { animal, front, glyph, ground, person, thing, arc, type Glyph } from '@/lineart/gen/figures';
import { arrow, bubble, cap, cross, tick } from '@/lineart/gen/english/ch123-kit';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';
import type { Draw } from '@/lineart/draw';

/** Facts of the texts that the pictures and the chapter test share. */
export const FACTS = {
  /** Sanskrit names, then the Hindi name, of the neem. */
  neemSanskrit: ['Arishta', 'Nimba', 'Nimbaca'],
  neemHindi: 'Nimb',
  /** Helping verbs and what each does, as the book matches them. */
  modals: { may: 'suggestion', should: 'advice', can: 'ability', must: 'compulsion', 'need to': 'necessity', 'used to': 'past habit' },
  /** The bird's homes in the poem, in order. */
  birdHomes: ['shell', 'nest of straw', 'leaves', 'sky and earth'],
  /** Spices with their Hindi names, as in Daadi's letter. */
  spices: { turmeric: 'haldi', fenugreek: 'methi', cumin: 'jeera', asafoetida: 'heeng', cinnamon: 'dalchini', clove: 'laung', ginger: 'adrak', 'black pepper': 'kali mirch', 'fennel seeds': 'saunf', 'carom seeds': 'ajwain', cardamom: 'elaichi' },
} as const;

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** A bird's nest in the unit box: a shallow bowl of straw lines. */
const nestGlyph: Glyph = p => {
  p.line(arc([0, -0.1], 0.9, 0, 180, 14, 0.7), 'ink', 3.5, false);
  p.line([[-0.9, -0.1], [0.9, -0.1]], 'ink', 3, false);
  p.line([[-0.5, 0.1], [-0.2, 0.5]], 'accent', 2.5, false);
  p.line([[0.1, 0.1], [0.4, 0.5]], 'accent', 2.5, false);
};

/** A small bird whose middle is at `at` (the glyph animal stands on its `at`). */
const bird = (d: Draw, at: [number, number], size: number, o: { start?: number; facing?: 'left' | 'right' } = {}): void => {
  animal(d, 'bird', { at: [at[0], at[1] + size * 0.9], scale: size / 20, ...o });
};

/** Two columns of words, one pair per row, each pair appearing in turn. */
function rows(d: Draw, items: Array<[string, string]>, o: { sep?: string; y0?: number; dy?: number; size?: number; lx?: number; rx?: number } = {}): void {
  const { sep = '=', y0 = 52, dy = 38, size = 18, lx = 85, rx = 232 } = o;
  items.forEach(([l, r], i) => {
    const y = y0 + i * dy;
    d.text([lx, y], l, { size, at: 0.3 + i * 0.6 });
    d.text([160, y], sep, { size, at: 0.4 + i * 0.6 });
    d.text([rx, y], r, { size, at: 0.5 + i * 0.6, role: 'accent' });
  });
}

// ---------------------------------------------------------------------------------------------------
// Neem Baba

const neemIntro: Lesson = {
  id: 'english-ch3-neem-intro',
  section: 'neem',
  title: cap('Amber meets Neem Baba', 'एम्बर नीम बाबा से मिलती है'),
  steps: [
    step(
      'shade',
      cap('Amber sits in the shade of the neem tree in her courtyard. She feels the tree is whispering to her. She says "Namaste!"', 'एम्बर अपने आँगन में नीम के पेड़ की छाया में बैठती है। उसे लगता है कि पेड़ उससे कानाफूसी कर रहा है। वह कहती है "नमस्ते!"'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [215, 196], size: 62 });
        person(d, { at: [95, 196], pose: 'sit', look: 'girl', height: 90 });
        bubble(d, [100, 60], 'Namaste!', [100, 105], { at: 0.6, w: 110 });
      },
      ['tree', 'nature'],
    ),
    step(
      'old',
      cap('Neem Baba says: "I am very old. I was born millions of years ago in North India or Myanmar." His family spread outside India.', 'नीम बाबा कहते हैं: "मैं बहुत पुराना हूँ। मैं लाखों साल पहले उत्तर भारत या म्यांमार में पैदा हुआ।" उसका परिवार भारत के बाहर भी फैल गया।'),
      d => {
        thing(d, 'globe', { at: [160, 120], size: 45 });
        d.text([60, 60], 'Asia', { size: 16, at: 0.8, role: 'accent' });
        d.text([260, 60], 'Africa', { size: 16, at: 1.1, role: 'accent' });
        d.text([260, 190], 'America', { size: 16, at: 1.4, role: 'accent' });
        d.text([60, 190], 'India', { size: 16, at: 0.5 });
        arrow(d, [90, 180], [115, 150], { at: 0.6 });
      },
      ['india'],
    ),
    step(
      'names',
      cap('Sanskrit names: Arishta (cures diseases), Nimba, Nimbaca. "Neem" was given by the Iranians. In Hindi the name is Nimb.', 'संस्कृत नाम: Arishta (रोग दूर करने वाला), Nimba, Nimbaca। "Neem" नाम ईरानियों ने दिया। हिंदी में नाम Nimb है।'),
      d => {
        d.text([160, 40], 'Arishta  Nimba  Nimbaca', { size: 18, at: 0.3, role: 'accent' });
        d.text([160, 62], 'Sanskrit', { size: 14, at: 0.5 });
        d.text([160, 110], 'Neem', { size: 26, at: 1.2 });
        d.text([160, 134], 'Iranians', { size: 14, at: 1.4 });
        d.text([160, 180], 'Nimb', { size: 22, at: 2, role: 'accent' });
        d.text([160, 202], 'Hindi', { size: 14, at: 2.2 });
      },
      ['name'],
      q(cap('Who gave the name "Neem"?', '"Neem" नाम किसने दिया?'), [cap('the Iranians', 'ईरानियों ने'), cap('Amber', 'एम्बर ने'), cap('the doctors', 'डॉक्टरों ने')], 0, cap('The name Neem was given by the Iranians.', 'Neem नाम ईरानियों ने दिया।')),
    ),
  ],
};

const neemMedicine: Lesson = {
  id: 'english-ch3-neem-medicine',
  section: 'neem',
  title: cap('Neem as medicine', 'दवा के रूप में नीम'),
  steps: [
    step(
      'measles',
      cap('Neem leaves have chemical properties that destroy germs. A child with measles lies on neem leaves: they give comfort and stop germs from growing.', 'नीम की पत्तियाँ कीटाणुओं को नष्ट करती हैं। खसरे वाला बच्चा पत्तियों पर लेटता है: आराम मिलता है और कीटाणु नहीं बढ़ते।'),
      d => {
        thing(d, 'bed', { at: [160, 170], size: 65 });
        [110, 160, 210].forEach((x, i) => thing(d, 'leaf', { at: [x, 142], size: 12, start: 0.3 + i * 0.3 }));
        d.text([160, 60], 'measles', { size: 20, at: 1.2, role: 'accent' });
        d.text([160, 90], 'leaves = comfort', { size: 16, at: 1.6 });
      },
      ['medicine', 'leaf'],
      q(cap('Which part of neem is put on the bed in measles?', 'खसरे में नीम का कौन सा भाग बिस्तर पर रखा जाता है?'), [cap('leaves', 'पत्तियाँ'), cap('roots', 'जड़ें'), cap('fruits', 'फल')], 0, cap('The doctor said to make him lie on neem leaves.', 'डॉक्टर ने नीम की पत्तियों पर लिटाने को कहा।')),
    ),
    step(
      'parts',
      cap('Neem bark makes medicine for cough. Neem flowers make a kajal for itchy eyes. Leaves, bark, flowers, fruits and roots can all make medicine.', 'नीम की छाल से खाँसी की दवा बनती है। फूलों से आँखों की खुजली का काजल बनता है। पत्ते, छाल, फूल, फल और जड़ें सभी से दवा बनती है।'),
      d => {
        rows(d, [['bark', 'cough'], ['flowers', 'eye kajal'], ['leaves', 'germs']], { y0: 70, dy: 45, size: 20 });
        d.text([160, 205], 'also fruits, roots', { size: 14, at: 2.4 });
      },
      ['cough', 'cure'],
    ),
    step(
      'elders',
      cap('Remember: these home remedies should be used only by people who are well trained and have a lot of experience.', 'याद रखो: इन घरेलू नुस्खों का उपयोग केवल अच्छे प्रशिक्षित और अनुभवी लोग ही करें।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'hold', look: 'adult', height: 115 });
        tick(d, [150, 32], 0.8);
        d.text([95, 30], 'trained', { size: 16, at: 0.6 });
        person(d, { at: [225, 196], pose: 'stand', look: 'boy', height: 85, start: 0.6 });
        cross(d, [225, 100], 1.2, 12);
      },
      ['medicine', 'help'],
    ),
  ],
};

const neemFarm: Lesson = {
  id: 'english-ch3-neem-farm',
  section: 'neem',
  title: cap('Neem helps farmers', 'नीम किसानों की मदद करता है'),
  steps: [
    step(
      'spray',
      cap('Neem seed powder mixed in water and sprayed on plants stops locusts from eating them.', 'नीम के बीज का चूर्ण पानी में मिलाकर पौधों पर छिड़कने से टिड्डियाँ उन्हें नहीं खातीं।'),
      d => {
        ground(d);
        thing(d, 'plant', { at: [100, 196], size: 32 });
        thing(d, 'bucket', { at: [235, 175], size: 22 });
        thing(d, 'drop', { at: [200, 140], size: 7, start: 0.5, move: { at: 0.7, dur: 0.8, translate: [-60, 30] } });
        thing(d, 'drop', { at: [210, 130], size: 7, start: 0.9, move: { at: 1.1, dur: 0.8, translate: [-75, 35] } });
        animal(d, 'ant', { at: [160, 100], scale: 0.7, start: 1.6 });
        cross(d, [160, 62], 2, 12);
        d.text([160, 40], 'locusts', { size: 16, at: 1.8 });
      },
      ['crop', 'seed'],
    ),
    step(
      'water',
      cap('In rice fields water stands. Neem seed powder in it stops mosquitoes from breeding, and the crop grows better.', 'धान के खेतों में पानी खड़ा रहता है। उसमें नीम के बीज का चूर्ण मच्छरों को पनपने से रोकता है और फसल बढ़ती है।'),
      d => {
        thing(d, 'water', { at: [160, 160], size: 70 });
        thing(d, 'plant', { at: [100, 150], size: 24, start: 0.4 });
        thing(d, 'plant', { at: [220, 150], size: 24, start: 0.6 });
        d.text([160, 70], 'mosquito', { size: 18, at: 1.2 });
        cross(d, [160, 100], 1.6, 12);
      },
      ['mosquito', 'breeding', 'crop'],
      q(cap('What does neem powder in standing water stop?', 'खड़े पानी में नीम चूर्ण क्या रोकता है?'), [cap('mosquitoes breeding', 'मच्छरों का पनपना'), cap('rain', 'बारिश'), cap('plant growth', 'पौधे का बढ़ना')], 0, cap('It is a cost-effective way to stop mosquitoes breeding.', 'मच्छरों को पनपने से रोकने का यह सस्ता तरीका है।')),
    ),
    step(
      'grain',
      cap('Neem seed powder added to stored grains keeps insects away. Neem wood furniture is not eaten by termites.', 'रखे अनाज में नीम के बीज का चूर्ण मिलाने से कीड़े दूर रहते हैं। नीम की लकड़ी के फर्नीचर को दीमक नहीं खातीं।'),
      d => {
        thing(d, 'pot', { at: [100, 150], size: 34 });
        d.text([100, 60], 'grains', { size: 18, at: 0.4 });
        thing(d, 'table', { at: [235, 175], size: 38, start: 0.8 });
        d.text([235, 60], 'neem wood', { size: 16, at: 1 });
        cross(d, [100, 95], 1.4, 11);
        cross(d, [235, 90], 1.8, 11);
      },
      ['crop'],
    ),
  ],
};

const neemDaily: Lesson = {
  id: 'english-ch3-neem-daily',
  section: 'neem',
  title: cap('Neem in daily life', 'रोज़ के जीवन में नीम'),
  steps: [
    step(
      'oil',
      cap('Neem oil is used to make soaps and toothpaste. Neem also purifies the air.', 'नीम के तेल से साबुन और टूथपेस्ट बनते हैं। नीम हवा को भी शुद्ध करता है।'),
      d => {
        thing(d, 'bottle', { at: [90, 130], size: 30 });
        d.text([90, 60], 'neem oil', { size: 18, at: 0.4, role: 'accent' });
        arrow(d, [130, 130], [185, 130], { at: 0.8 });
        d.text([240, 100], 'soap', { size: 18, at: 1.3 });
        d.text([240, 140], 'toothpaste', { size: 18, at: 1.7 });
        d.text([160, 205], 'cleaner air', { size: 16, at: 2.2 });
      },
      ['natural'],
    ),
    step(
      'future',
      cap('"There are many qualities yet to be discovered. Will you discover them when you grow up?" Amber says yes.', '"नीम के कई गुण अभी खोजे जाने बाकी हैं। क्या तुम बड़े होकर उन्हें खोजोगी?" एम्बर कहती है हाँ।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [215, 196], size: 62 });
        person(d, { at: [95, 196], pose: 'armsUp', look: 'girl', height: 110 });
        d.text([95, 45], 'Yes!', { size: 22, at: 0.8, role: 'accent' });
      },
      ['tree'],
      q(cap('Which is NOT a use of neem?', 'नीम का कौन सा उपयोग नहीं है?'), [cap('making ice-cream', 'आइसक्रीम बनाना'), cap('making soap', 'साबुन बनाना'), cap('saving stored grain', 'रखा अनाज बचाना')], 0, cap('Neem makes soap, toothpaste and medicine, not ice-cream.', 'नीम से साबुन, टूथपेस्ट और दवा बनती है, आइसक्रीम नहीं।')),
    ),
  ],
};

const compoundLesson: Lesson = {
  id: 'english-ch3-compound',
  section: 'neem',
  title: cap('Compound words', 'यौगिक शब्द (compound words)'),
  steps: [
    step(
      'open',
      cap('A compound word joins two words. Open compound: a space between the words. Examples: neem oil, seed powder.', 'यौगिक शब्द दो शब्द जोड़ता है। Open compound: शब्दों के बीच जगह। उदाहरण: neem oil, seed powder।'),
      d => {
        d.text([160, 45], 'open', { size: 20, at: 0.2, role: 'accent' });
        d.text([160, 100], 'neem oil', { size: 26, at: 0.8 });
        d.text([160, 150], 'seed powder', { size: 26, at: 1.4 });
      },
      ['compound'],
    ),
    step(
      'closed',
      cap('Closed compound: no space. Examples: something, childhood, grandmother.', 'Closed compound: बीच में जगह नहीं। उदाहरण: something, childhood, grandmother।'),
      d => {
        d.text([160, 45], 'closed', { size: 20, at: 0.2, role: 'accent' });
        d.text([160, 90], 'something', { size: 24, at: 0.6 });
        d.text([160, 130], 'childhood', { size: 24, at: 1.1 });
        d.text([160, 170], 'grandmother', { size: 24, at: 1.6 });
      },
      ['compound', 'grandmother'],
    ),
    step(
      'hyphen',
      cap('Hyphenated compound: a hyphen (-) between the words. Examples: thought-provoking, cleanliness-parting.', 'Hyphenated compound: शब्दों के बीच हाइफ़न (-)। उदाहरण: thought-provoking, cleanliness-parting।'),
      d => {
        d.text([160, 45], 'hyphenated', { size: 20, at: 0.2, role: 'accent' });
        d.text([160, 100], 'thought-provoking', { size: 22, at: 0.8 });
        d.text([160, 150], 'cleanliness-parting', { size: 22, at: 1.5 });
      },
      ['compound'],
      q(cap('"grandmother" is which kind of compound word?', '"grandmother" किस प्रकार का compound word है?'), [cap('closed', 'closed'), cap('open', 'open'), cap('hyphenated', 'hyphenated')], 0, cap('There is no space and no hyphen: grandmother.', 'न जगह है न हाइफ़न: grandmother।')),
    ),
  ],
};

const verbsLesson: Lesson = {
  id: 'english-ch3-verbs',
  section: 'neem',
  title: cap('Verbs: present and past', 'क्रियाएँ: वर्तमान और भूतकाल'),
  steps: [
    step(
      'pairs',
      cap('Verbs tell what a person does. Each present verb has a past form: become, became. find, found. make, made.', 'क्रिया बताती है कि कोई क्या करता है। हर क्रिया का भूतकाल रूप होता है: become, became। find, found। make, made।'),
      d => {
        d.text([85, 28], 'present', { size: 14, at: 0.1 });
        d.text([232, 28], 'past', { size: 14, at: 0.1 });
        rows(d, [['become', 'became'], ['find', 'found'], ['make', 'made']], { sep: '→', y0: 80, dy: 50, size: 22 });
      },
      ['verb'],
    ),
    step(
      'more',
      cap('More pairs: discover, discovered. tell, told. give, gave.', 'और जोड़े: discover, discovered। tell, told। give, gave।'),
      d => {
        d.text([85, 28], 'present', { size: 14, at: 0.1 });
        d.text([232, 28], 'past', { size: 14, at: 0.1 });
        rows(d, [['discover', 'discovered'], ['tell', 'told'], ['give', 'gave']], { sep: '→', y0: 80, dy: 50, size: 22 });
      },
      ['verbs'],
      q(cap('What is the past of "give"?', '"give" का भूतकाल क्या है?'), [cap('gave', 'gave'), cap('gived', 'gived'), cap('given up', 'given up')], 0, cap('give becomes gave in the past.', 'give का भूतकाल gave है।')),
    ),
  ],
};

const personLesson: Lesson = {
  id: 'english-ch3-personification',
  section: 'neem',
  title: cap('Personification', 'मानवीकरण (personification)'),
  steps: [
    step(
      'talk',
      cap('Amber speaks to Neem Baba as if the tree were a person. Giving human actions to a thing or tree is personification.', 'एम्बर नीम बाबा से ऐसे बात करती है जैसे पेड़ इंसान हो। किसी चीज़ या पेड़ को इंसान जैसे काम देना मानवीकरण है।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'girl', height: 105 });
        thing(d, 'tree', { at: [225, 196], size: 46 });
        bubble(d, [205, 36], 'Sure, dear Amber!', [225, 76], { at: 0.8, w: 170 });
      },
      ['tree'],
    ),
    step(
      'examples',
      cap('"The leaves whispered in the wind." "The flowers danced merrily in the breeze." Leaves cannot whisper and flowers cannot dance.', '"The leaves whispered in the wind।" "The flowers danced merrily in the breeze।" पत्तियाँ कानाफूसी और फूल नाच नहीं सकते।'),
      d => {
        ground(d);
        thing(d, 'flower', { at: [100, 150], size: 30 });
        thing(d, 'flower', { at: [160, 150], size: 30, start: 0.3 });
        thing(d, 'flower', { at: [220, 150], size: 30, start: 0.6 });
        d.text([160, 55], 'flowers danced', { size: 22, at: 1, role: 'accent' });
        d.text([160, 215], 'like people', { size: 16, at: 1.5 });
      },
      ['flower'],
      q(cap('"The leaves whispered in the wind." Which figure of speech is it?', '"The leaves whispered in the wind।" यह कौन सा अलंकार है?'), [cap('personification', 'मानवीकरण'), cap('a question', 'प्रश्न'), cap('a number', 'संख्या')], 0, cap('Leaves are given a human action: whispering.', 'पत्तियों को इंसान का काम दिया गया: कानाफूसी।')),
    ),
  ],
};

const peepalLesson: Lesson = {
  id: 'english-ch3-peepal-baba',
  section: 'neem',
  title: cap('Peepal Baba (listening)', 'पीपल बाबा (सुनना)'),
  steps: [
    step(
      'plant',
      cap('Peepal Baba plants trees with his team and started a movement to plant and save trees. He was just 11 years old when he began.', 'पीपल बाबा अपनी टीम के साथ पेड़ लगाते हैं और पेड़ लगाने-बचाने का आंदोलन शुरू किया। जब शुरू किया, वे सिर्फ़ 11 साल के थे।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'dig', look: 'boy', height: 110 });
        thing(d, 'plant', { at: [190, 196], size: 24, start: 0.8 });
        thing(d, 'tree', { at: [255, 196], size: 40, start: 1.2 });
        d.text([100, 45], '11 years', { size: 18, at: 0.6, role: 'accent' });
      },
      ['tree', 'nature'],
    ),
    step(
      'name',
      cap('He planted Peepal and Neem trees because they have many uses. People first laughed and called him Peepal Baba. Now everyone says it lovingly.', 'उसने पीपल और नीम के पेड़ लगाए क्योंकि उनके कई उपयोग हैं। लोगों ने पहले हँसकर उसे पीपल बाबा कहा। अब सब प्यार से यही कहते हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [70, 196], size: 40 });
        thing(d, 'tree', { at: [150, 196], size: 40, start: 0.4 });
        d.text([70, 90], 'Peepal', { size: 18, at: 0.8 });
        d.text([150, 90], 'Neem', { size: 18, at: 1 });
        person(d, { at: [265, 196], pose: 'stand', look: 'boy', height: 85, start: 1.2 });
        bubble(d, [235, 60], 'Peepal Baba!', [262, 108], { at: 1.6, w: 120 });
      },
      ['tree'],
      q(cap('Which two trees did Peepal Baba plant?', 'पीपल बाबा ने कौन से दो पेड़ लगाए?'), [cap('Peepal and Neem', 'पीपल और नीम'), cap('Mango and Banana', 'आम और केला'), cap('Pine and Oak', 'चीड़ और बलूत')], 0, cap('He planted Peepal and Neem as they have many uses.', 'उसने पीपल और नीम लगाए क्योंकि उनके कई उपयोग हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What a Bird Thought

const birdWords: Lesson = {
  id: 'english-ch3-bird-words',
  section: 'bird',
  title: cap('Words before the poem', 'कविता से पहले के शब्द'),
  steps: [
    step(
      'pale',
      cap('pale: light in colour, not dark. The feather was pale. lightly: gently and quickly. The butterfly moved lightly.', 'pale: हल्का रंग, गहरा नहीं। पंख pale था। lightly: हल्के और तेज़ी से। तितली lightly उड़ी।'),
      d => {
        thing(d, 'leaf', { at: [90, 120], size: 28 });
        d.text([90, 60], 'pale', { size: 22, at: 0.5, role: 'accent' });
        animal(d, 'butterfly', { at: [230, 150], scale: 1.2, start: 0.8 });
        thing(d, 'flower', { at: [230, 190], size: 12, start: 1 });
        d.text([230, 60], 'lightly', { size: 22, at: 1.4, role: 'accent' });
      },
      ['colours'],
    ),
    step(
      'finally',
      cap('finally: at last. I finished my bird painting finally, after trying many times. labour: hard work.', 'finally: आख़िर में। कई बार कोशिश के बाद मैंने अपनी चिड़िया की पेंटिंग finally पूरी की। labour: कड़ी मेहनत।'),
      d => {
        thing(d, 'brush', { at: [95, 120], size: 26 });
        thing(d, 'palette', { at: [225, 120], size: 26, start: 0.6 });
        d.text([95, 60], 'finally', { size: 22, at: 1, role: 'accent' });
        d.text([225, 60], 'labour', { size: 22, at: 1.4, role: 'accent' });
        d.text([160, 190], 'hard work', { size: 16, at: 1.8 });
      },
      [],
    ),
    step(
      'flutter',
      cap('fluttered: flew with quick, small movements of the wings. The baby bird fluttered from its nest.', 'fluttered: पंख तेज़ी से हिलाकर उड़ा। चिड़िया का बच्चा अपने घोंसले से फड़फड़ाकर उड़ा।'),
      d => {
        glyph(d, nestGlyph, { at: [100, 150], size: 28 });
        bird(d, [100, 125], 14);
        bird(d, [170, 90], 14, { start: 0.8 });
        bird(d, [235, 70], 14, { start: 1.3 });
        d.text([200, 150], 'fluttered', { size: 22, at: 1.6, role: 'accent' });
      },
      ['birds', 'nest'],
    ),
  ],
};

const birdPoem: Lesson = {
  id: 'english-ch3-bird-poem',
  section: 'bird',
  title: cap('The poem: the bird\'s worlds', 'कविता: चिड़िया की दुनिया'),
  steps: [
    step(
      'shell',
      cap('First the bird lived in a little house. "I thought the world was small and round, and made of pale, blue shell."', 'पहले चिड़िया एक छोटे घर में रहती थी। "मैंने सोचा दुनिया छोटी, गोल और हल्के नीले खोल की बनी है।"'),
      d => {
        d.circle([160, 115], 60, { role: 'primary', stroke: 4, at: 0.2, dur: 0.8 });
        bird(d, [160, 120], 18, { start: 1 });
        d.text([160, 205], 'small, round, blue', { size: 18, at: 1.4 });
      },
      ['nest', 'birds'],
      q(cap('What was the bird\'s first house made of?', 'चिड़िया का पहला घर किसका बना था?'), [cap('shell', 'खोल (shell)'), cap('straw', 'तिनका (straw)'), cap('leaves', 'पत्ते')], 0, cap('"made of pale, blue shell".', '"made of pale, blue shell"।')),
    ),
    step(
      'nest',
      cap('Next the bird lived in a little nest. "I thought the world was made of straw, and nestled by my mother." It felt warm.', 'फिर चिड़िया एक छोटे घोंसले में रही। "मैंने सोचा दुनिया तिनकों की है, और माँ के पास दुबकी थी।" वहाँ गर्माहट थी।'),
      d => {
        glyph(d, nestGlyph, { at: [120, 150], size: 42 });
        bird(d, [105, 118], 16, { start: 0.6 });
        bird(d, [145, 118], 18, { start: 0.9 });
        d.text([240, 100], 'straw', { size: 20, at: 1.4, role: 'accent' });
        d.text([240, 130], 'mother', { size: 20, at: 1.8 });
      },
      ['nest', 'birds'],
    ),
    step(
      'leaves',
      cap('One day the bird fluttered from its nest. It said: "The world is made of leaves." Later it said: "I have been very blind."', 'एक दिन चिड़िया घोंसले से फड़फड़ाकर उड़ी। उसने कहा: "दुनिया पत्तों की है।" बाद में कहा: "मैं बहुत अंधी थी।"'),
      d => {
        [90, 140, 190, 240].forEach((x, i) => thing(d, 'leaf', { at: [x, 90 + (i % 2) * 40], size: 24, start: 0.2 + i * 0.2 }));
        bird(d, [160, 175], 16, { start: 1.2 });
        d.text([160, 50], 'leaves', { size: 20, at: 1.5, role: 'accent' });
      },
      ['leaf', 'birds'],
    ),
    step(
      'sky',
      cap('At last the bird flew beyond the tree, fit for grown-up work. Now its world is big: the sky and the earth.', 'आख़िर चिड़िया पेड़ के पार उड़ गई, बड़ों के काम के लायक। अब उसकी दुनिया बड़ी है: आकाश और धरती।'),
      d => {
        thing(d, 'sun', { at: [265, 55], size: 18 });
        thing(d, 'cloud', { at: [90, 70], size: 22 });
        ground(d);
        thing(d, 'tree', { at: [70, 196], size: 40 });
        bird(d, [130, 130], 14, { start: 0.5 });
        bird(d, [200, 100], 14, { start: 1 });
        d.text([160, 214], 'sky and earth', { size: 16, at: 1.6 });
      },
      ['birds'],
      q(cap('How many homes did the bird change before it flew away?', 'उड़ने से पहले चिड़िया ने कितने घर बदले?'), [cap('two', 'दो'), cap('one', 'एक'), cap('four', 'चार')], 0, cap('From the shell to the nest, then out into the leaves: the bird changed its house two times.', 'खोल से घोंसले में, फिर पत्तों के बीच: चिड़िया ने दो बार घर बदला।')),
    ),
  ],
};

const rhymeLesson: Lesson = {
  id: 'english-ch3-rhymes',
  section: 'bird',
  title: cap('Rhyming words', 'तुकबंदी वाले शब्द'),
  steps: [
    step(
      'poem',
      cap('Rhyming words end with the same sound. In the poem: well - shell. find - blind. mother - other. labours - neighbours.', 'तुकबंदी वाले शब्दों का अंत एक जैसा सुनाई देता है। कविता में: well - shell। find - blind। mother - other। labours - neighbours।'),
      d => {
        rows(d, [['well', 'shell'], ['find', 'blind'], ['mother', 'other'], ['labours', 'neighbours']], { sep: '~', y0: 52, dy: 40, size: 20 });
      },
      [],
    ),
    step(
      'new',
      cap('New rhymes for well and shell: fell, bell. Now finish a stanza: "I fly high and I fly low, but one thing I surely know."', 'well और shell के नए तुक: fell, bell। अब पद पूरा करो: "I fly high and I fly low, but one thing I surely know।"'),
      d => {
        d.text([160, 45], 'well  shell  fell  bell', { size: 20, at: 0.3, role: 'accent' });
        d.text([160, 110], 'low  ~  know', { size: 24, at: 1.2 });
        d.text([160, 160], 'rest  ~  best', { size: 24, at: 1.8 });
        d.text([160, 205], 'My little nest is the best.', { size: 16, at: 2.4 });
      },
      ['nest'],
      q(cap('Which word rhymes with "nest"?', 'कौन सा शब्द "nest" से तुक मिलाता है?'), [cap('best', 'best'), cap('nut', 'nut'), cap('net', 'net')], 0, cap('nest and best end with the same sound -est.', 'nest और best का अंत -est एक जैसा है।')),
    ),
  ],
};

const describingLesson: Lesson = {
  id: 'english-ch3-describing',
  section: 'bird',
  title: cap('Describing words', 'वर्णन करने वाले शब्द'),
  steps: [
    step(
      'nest',
      cap('The poet uses describing words for the nest: pale, blue, round, straw, little. They tell us how it looks.', 'कवि घोंसले का वर्णन करने के लिए शब्द चुनता है: pale, blue, round, straw, little। ये बताते हैं कि वह कैसा दिखता है।'),
      d => {
        glyph(d, nestGlyph, { at: [160, 140], size: 50 });
        d.text([60, 60], 'little', { size: 20, at: 0.5, role: 'accent' });
        d.text([160, 40], 'round', { size: 20, at: 0.9, role: 'accent' });
        d.text([260, 60], 'straw', { size: 20, at: 1.3, role: 'accent' });
      },
      ['nest', 'colours'],
    ),
    step(
      'more',
      cap('More describing words: pointed, green, thin, brown, small, wooden, hanging, round. Use them to write about a picture.', 'और वर्णन करने वाले शब्द: pointed, green, thin, brown, small, wooden, hanging, round। इनसे चित्र के बारे में लिखो।'),
      d => {
        const ws = ['pointed', 'green', 'thin', 'brown', 'small', 'wooden', 'hanging', 'round'];
        ws.forEach((w, i) => d.text([85 + (i % 2) * 150, 55 + Math.floor(i / 2) * 42], w, { size: 20, at: 0.3 + i * 0.3, role: i % 2 ? 'accent' : 'ink' }));
      },
      ['colours'],
      q(cap('Which one is a describing word for a nest?', 'घोंसले के लिए कौन सा वर्णन करने वाला शब्द है?'), [cap('round', 'round'), cap('run', 'run'), cap('quickly', 'quickly')], 0, cap('round tells us the shape of the nest.', 'round घोंसले का आकार बताता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Spices that Heal Us

const spiceNames: Lesson = {
  id: 'english-ch3-spice-names',
  section: 'spices',
  title: cap('Spices: English and Hindi names', 'मसाले: अंग्रेज़ी और हिंदी नाम'),
  steps: [
    step(
      'first',
      cap('A spice is a seed, fruit, root, bark or leaf used to give taste and colour to food. haldi = turmeric. methi = fenugreek. jeera = cumin.', 'मसाला बीज, फल, जड़, छाल या पत्ता है जो खाने को स्वाद और रंग देता है। haldi = turmeric। methi = fenugreek। jeera = cumin।'),
      d => {
        thing(d, 'bowl', { at: [160, 70], size: 20 });
        rows(d, [['haldi', 'turmeric'], ['methi', 'fenugreek'], ['jeera', 'cumin']], { sep: '=', y0: 125, dy: 38, size: 20 });
      },
      ['spices', 'turmeric'],
    ),
    step(
      'second',
      cap('heeng = asafoetida. dalchini = cinnamon. laung = clove. adrak = ginger.', 'heeng = asafoetida। dalchini = cinnamon। laung = clove। adrak = ginger।'),
      d => {
        rows(d, [['heeng', 'asafoetida'], ['dalchini', 'cinnamon'], ['laung', 'clove'], ['adrak', 'ginger']], { sep: '=', y0: 55, dy: 42, size: 20 });
      },
      ['spices', 'ginger'],
    ),
    step(
      'third',
      cap('kali mirch = black pepper. saunf = fennel seeds. ajwain = carom seeds. elaichi = cardamom.', 'kali mirch = black pepper। saunf = fennel seeds। ajwain = carom seeds। elaichi = cardamom।'),
      d => {
        rows(d, [['kali mirch', 'black pepper'], ['saunf', 'fennel seeds'], ['ajwain', 'carom seeds'], ['elaichi', 'cardamom']], { sep: '=', y0: 55, dy: 42, size: 18 });
      },
      ['spices', 'seeds'],
      q(cap('"Adrak" in English is...', '"Adrak" को अंग्रेज़ी में कहते हैं...'), [cap('ginger', 'ginger'), cap('clove', 'clove'), cap('cumin', 'cumin')], 0, cap('adrak is ginger.', 'adrak यानी ginger।')),
    ),
  ],
};

const spiceUses: Lesson = {
  id: 'english-ch3-spice-uses',
  section: 'spices',
  title: cap('How spices heal', 'मसाले कैसे ठीक करते हैं'),
  steps: [
    step(
      'tummy',
      cap('Digestion: cumin water, fennel and carom seeds, cardamom and black pepper help digestion. Asafoetida water on a baby\'s tummy gives relief from gas.', 'पाचन: जीरे का पानी, सौंफ, अजवाइन, इलायची और काली मिर्च पाचन में मदद करते हैं। पेट पर हींग का पानी गैस से राहत देता है।'),
      d => {
        front(d, { at: [95, 196], pose: 'stand', look: 'boy', height: 120 });
        d.circle([95, 140], 10, { role: 'accent', stroke: 3, at: 0.6 });
        arrow(d, [190, 100], [125, 135], { at: 1 });
        d.text([235, 80], 'jeera', { size: 18, at: 0.4 });
        d.text([235, 108], 'saunf', { size: 18, at: 0.6 });
        d.text([235, 136], 'elaichi', { size: 18, at: 0.8 });
        d.text([235, 164], 'heeng', { size: 18, at: 1 });
      },
      ['spices', 'stomach'],
    ),
    step(
      'cough',
      cap('Cough and cold: ginger and asafoetida help. Ginger also gives relief from pain. Turmeric helps energy and reduces body pain.', 'खाँसी-ज़ुकाम: अदरक और हींग मदद करते हैं। अदरक दर्द से भी राहत देता है। हल्दी ऊर्जा बढ़ाती है और बदन का दर्द घटाती है।'),
      d => {
        rows(d, [['ginger', 'cough, cold'], ['heeng', 'cough, cold'], ['turmeric', 'energy, pain']], { sep: '→', y0: 70, dy: 45, size: 20 });
      },
      ['ginger', 'cough', 'pain'],
    ),
    step(
      'tooth',
      cap('Cinnamon and clove give relief when we have toothache, until we see a dentist. Cardamom also cures bad breath.', 'दालचीनी और लौंग दाँत के दर्द में राहत देती हैं, जब तक हम दंत चिकित्सक को न दिखा लें। इलायची मुँह की बदबू भी दूर करती है।'),
      d => {
        rows(d, [['cinnamon', 'toothache'], ['clove', 'toothache'], ['cardamom', 'bad breath']], { sep: '→', y0: 70, dy: 45, size: 20 });
      },
      ['spices', 'tooth'],
      q(cap('Which spices give relief in toothache?', 'दाँत के दर्द में कौन से मसाले राहत देते हैं?'), [cap('cinnamon and clove', 'दालचीनी और लौंग'), cap('turmeric and methi', 'हल्दी और मेथी'), cap('ajwain and saunf', 'अजवाइन और सौंफ')], 0, cap('Dalchini and laung give relief from toothache.', 'दालचीनी और लौंग दाँत के दर्द में राहत देती हैं।')),
    ),
    step(
      'methi',
      cap('Methi (fenugreek) seeds soaked overnight, and the water drunk in the morning, help keep sugar level and body weight in control.', 'रात भर भिगोए मेथी के दाने और सुबह उसका पानी पीना शरीर में शुगर और वज़न को काबू में रखता है।'),
      d => {
        thing(d, 'bowl', { at: [80, 150], size: 22 });
        d.text([80, 85], 'night', { size: 18, at: 0.4 });
        thing(d, 'moon', { at: [80, 55], size: 12, start: 0.3 });
        arrow(d, [115, 150], [175, 150], { at: 0.8 });
        thing(d, 'glass', { at: [225, 150], size: 22, start: 1.2 });
        thing(d, 'sun', { at: [225, 55], size: 12, start: 1.3 });
        d.text([225, 85], 'morning', { size: 18, at: 1.4 });
      },
      ['natural', 'seeds'],
    ),
    step(
      'elder',
      cap('Daadi\'s advice: before you use these spices as cures, consult an elder. Natural cures pass from one generation to the next.', 'दादी की सलाह: इन मसालों को इलाज में लेने से पहले किसी बड़े से पूछो। प्राकृतिक नुस्खे एक पीढ़ी से दूसरी पीढ़ी तक जाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [85, 196], pose: 'hold', look: 'woman', height: 115 });
        person(d, { at: [215, 196], pose: 'stand', look: 'girl', height: 90, facing: 'left', start: 0.5 });
        d.text([150, 218], 'consult an elder', { size: 18, at: 1, role: 'accent' });
      },
      ['grandmother', 'natural'],
    ),
  ],
};

const modalsLesson: Lesson = {
  id: 'english-ch3-modals',
  section: 'spices',
  title: cap('Helping verbs (modals)', 'सहायक क्रियाएँ (modals)'),
  steps: [
    step(
      'three',
      cap('Helping verbs are called modals. may = suggestion. should = advice. can = ability.', 'सहायक क्रियाओं को modals कहते हैं। may = सुझाव (suggestion)। should = सलाह (advice)। can = क्षमता (ability)।'),
      d => {
        rows(d, [['may', 'suggestion'], ['should', 'advice'], ['can', 'ability']], { sep: '=', y0: 70, dy: 45, size: 22 });
        d.text([160, 205], 'You may share them with friends.', { size: 14, at: 2.2 });
      },
      ['verb'],
    ),
    step(
      'three2',
      cap('must = compulsion. need to = necessity. used to = past habit.', 'must = अनिवार्यता (compulsion)। need to = ज़रूरत (necessity)। used to = पुरानी आदत (past habit)।'),
      d => {
        rows(d, [['must', 'compulsion'], ['need to', 'necessity'], ['used to', 'past habit']], { sep: '=', y0: 70, dy: 45, size: 22 });
        d.text([160, 205], 'I used to put heeng water on your tummy.', { size: 13, at: 2.2 });
      },
      ['verb'],
      q(cap('"You must consult an elder." What does "must" show?', '"You must consult an elder।" यहाँ "must" क्या दिखाता है?'), [cap('compulsion', 'अनिवार्यता'), cap('past habit', 'पुरानी आदत'), cap('ability', 'क्षमता')], 0, cap('must shows something that has to be done.', 'must बताता है कि काम करना ही है।')),
    ),
    step(
      'use',
      cap('Ajay says: "Anand should take good rest." should gives advice. "He must rest or he will fall ill again." must is strong.', 'अजय कहता है: "Anand should take good rest।" should सलाह देता है। "He must rest or he will fall ill again।" must कड़ा है।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'boy', height: 105 });
        bubble(d, [215, 70], 'should rest', [120, 105], { at: 0.6, w: 130 });
        thing(d, 'bed', { at: [235, 190], size: 40, start: 1.2 });
      },
      ['help'],
    ),
  ],
};

const tulsiLesson: Lesson = {
  id: 'english-ch3-tulsi',
  section: 'spices',
  title: cap('Tulsi, the wonder herb (listening)', 'तुलसी, अद्भुत जड़ी-बूटी (सुनना)'),
  steps: [
    step(
      'queen',
      cap('Tulsi is a shrub in the basil family. It was first found in north central India and now grows almost everywhere in India. It is "the Queen of Herbs".', 'तुलसी तुलसी-कुल की झाड़ी है। यह पहले उत्तर-मध्य भारत में मिली, अब भारत में लगभग हर जगह उगती है। इसे "जड़ी-बूटियों की रानी" कहते हैं।'),
      d => {
        ground(d);
        thing(d, 'pot', { at: [160, 168], size: 28 });
        thing(d, 'plant', { at: [160, 142], size: 26, start: 0.4 });
        d.text([160, 40], 'Tulsi', { size: 26, at: 1, role: 'accent' });
        d.text([160, 68], 'Queen of Herbs', { size: 16, at: 1.4 });
      },
      ['herb', 'india'],
      q(cap('Tulsi is known as the ___ of herbs.', 'तुलसी को जड़ी-बूटियों की ___ कहते हैं।'), [cap('Queen', 'रानी'), cap('King', 'राजा'), cap('Friend', 'दोस्त')], 0, cap('Tulsi is called "the Queen of Herbs".', 'तुलसी को "the Queen of Herbs" कहते हैं।')),
    ),
    step(
      'uses',
      cap('Tulsi helps lower glucose and cholesterol, and treats breathing and digestion troubles. It is used in mouth wash and toothpaste.', 'तुलसी ग्लूकोज़ और कोलेस्ट्रॉल घटाने में मदद करती है, साँस और पाचन की परेशानी में काम आती है। मुँह धोने के घोल और टूथपेस्ट में भी इस्तेमाल होती है।'),
      d => {
        d.text([160, 50], 'Tulsi helps with', { size: 18, at: 0.2, role: 'accent' });
        ['glucose, cholesterol', 'breathing, digestion', 'mouth wash, toothpaste'].forEach((w, i) => d.text([160, 95 + i * 42], w, { size: 20, at: 0.6 + i * 0.6 }));
      },
      ['herb', 'medicine'],
    ),
    step(
      'tea',
      cap('We can eat tulsi leaves raw after washing them, or add them to tea. Tulsi tea calms the mind and helps with stress.', 'तुलसी के पत्ते धोकर कच्चे खा सकते हैं या चाय में डाल सकते हैं। तुलसी की चाय मन को शांत करती है और तनाव घटाती है।'),
      d => {
        thing(d, 'leaf', { at: [90, 120], size: 28 });
        d.text([90, 60], 'raw', { size: 20, at: 0.4 });
        thing(d, 'glass', { at: [230, 130], size: 28, start: 1 });
        d.text([230, 60], 'tea', { size: 20, at: 1.2 });
        d.text([160, 200], 'calm mind', { size: 16, at: 1.8, role: 'accent' });
      },
      ['leaf', 'tea'],
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  subject: 'english',
  number: 3,
  topicId: 'class6.english.3',
  title: { en: 'Nurturing Nature', hi: 'प्रकृति का पोषण' },
  sections: [
    { id: 'neem', title: cap('Neem Baba', 'नीम बाबा'), ref: '3' },
    { id: 'bird', title: cap('What a Bird Thought', 'चिड़िया ने क्या सोचा'), ref: '3' },
    { id: 'spices', title: cap('Spices that Heal Us', 'ठीक करने वाले मसाले'), ref: '3' },
  ],
  lessons: [neemIntro, neemMedicine, neemFarm, neemDaily, compoundLesson, verbsLesson, personLesson, peepalLesson, birdWords, birdPoem, rhymeLesson, describingLesson, spiceNames, spiceUses, modalsLesson, tulsiLesson],
};

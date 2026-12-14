/**
 * Class 6 Hindi, chapter 1: Motherland (मातृभूमि). Book: Class_6_Books/Hindi/fhml101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch1-`. Test: __tests__/lineart/hindi/chapter1.test.ts.
 * The poem is by Sohanlal Dwivedi; the pictures retell it in our own words (at most a line is quoted).
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, b, bubble, card, heart, lab, waves } from '@/lineart/gen/hindi/ch1-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

const poet: Lesson = {
  id: 'hindi-ch1-poet',
  section: 'poem',
  title: b('The poet and the poem', 'कवि और कविता'),
  steps: [
    step(
      'poet',
      b(
        'This poem was written by Sohanlal Dwivedi. He loved to sing about his country.',
        'यह कविता सोहनलाल द्विवेदी ने लिखी है। उन्हें अपने देश के गीत गाना बहुत प्रिय था।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'adult', height: 115, holding: 'book' });
        d.after(0.8);
        card(d, [225, 90], 120, 44, b('Motherland', 'मातृभूमि'), { size: 20 });
        d.after(0.4);
        lab(d, [225, 140], b('Sohanlal Dwivedi', 'सोहनलाल द्विवेदी'));
        ground(d);
      },
      [],
      {
        question: b('Who wrote the poem "Motherland"?', 'कविता "मातृभूमि" किसने लिखी?'),
        options: [b('Sohanlal Dwivedi', 'सोहनलाल द्विवेदी'), b('Sudarshan', 'सुदर्शन'), b('Major Dhyan Chand', 'मेजर ध्यानचंद')],
        answer: 0,
        why: b('The book names Sohanlal Dwivedi as the poet.', 'पुस्तक में कवि का नाम सोहनलाल द्विवेदी है।'),
      },
    ),
    step(
      'desh',
      b(
        'His favourite subject was love for the country, called deshbhakti.',
        'उनका सबसे प्रिय विषय था देशभक्ति, यानी अपने देश से प्यार।',
      ),
      d => {
        heart(d, [160, 100], 46, { role: 'accent', stroke: 3 });
        d.after(0.8);
        lab(d, [160, 106], b('My country', 'मेरा देश'), { size: 16 });
        d.after(0.5);
        lab(d, [160, 190], b('Deshbhakti = love for the country', 'देशभक्ति = देश से प्यार'), { size: 14, role: 'primary' });
      },
    ),
    step(
      'mother',
      b(
        'Matribhumi means the land that is like a mother. We were born on it.',
        'मातृभूमि का अर्थ है माँ जैसी भूमि। हमने इसी भूमि पर जन्म लिया है।',
      ),
      d => {
        person(d, { at: [95, 196], pose: 'stand', look: 'woman', height: 115 });
        person(d, { at: [135, 196], pose: 'stand', look: 'girl', height: 70 });
        d.after(0.8);
        lab(d, [215, 110], b('=', '='), { size: 28 });
        thing(d, 'globe', { at: [270, 110], size: 28 });
        lab(d, [270, 160], b('Motherland', 'मातृभूमि'), { size: 14 });
        ground(d);
      },
    ),
  ],
};

const himalaya: Lesson = {
  id: 'hindi-ch1-himalaya-sindhu',
  section: 'poem',
  title: b('The Himalaya and the sea', 'हिमालय और सिंधु'),
  steps: [
    step(
      'himalaya',
      b('The first lines: the tall Himalaya stands as if it kisses the sky.', 'पहली पंक्तियाँ: ऊँचा हिमालय आकाश को छूता हुआ खड़ा है।'),
      d => {
        thing(d, 'cloud', { at: [90, 48], size: 24 });
        thing(d, 'cloud', { at: [240, 56], size: 20 });
        thing(d, 'mountain', { at: [160, 190], size: 90 });
        d.after(0.6);
        arrow(d, [160, 60], [160, 36], { role: 'primary', stroke: 3 });
        lab(d, [160, 212], b('Himalaya', 'हिमालय'), { size: 16 });
      },
      ['mountain'],
    ),
    step(
      'sindhu',
      b('At its feet the sea sways. The poem calls the sea "Sindhu".', 'उसके चरणों में समुद्र झूमता है। कविता में समुद्र को "सिंधु" कहा गया है।'),
      d => {
        thing(d, 'mountain', { at: [160, 128], size: 60 });
        waves(d, 150, 28, 292, 6, { role: 'primary', stroke: 2.5 });
        waves(d, 170, 28, 292, 6, { role: 'primary' });
        waves(d, 190, 28, 292, 6, { role: 'primary' });
        d.after(0.8);
        card(d, [160, 212], 120, 26, b('Sindhu = sea', 'सिंधु = समुद्र'), { role: 'accent', size: 14 });
      },
      ['wave'],
      {
        question: b('Which word in the poem means the sea (Hind Mahasagar)?', 'कविता में हिंद महासागर के लिए कौन-सा शब्द आया है?'),
        options: [b('Sindhu', 'सिंधु'), b('Charan', 'चरण'), b('Himalaya', 'हिमालय'), b('Vanshi', 'वंशी')],
        answer: 0,
        why: b('"Sindhu" means the sea.', '"सिंधु" का अर्थ समुद्र है।'),
      },
    ),
    step(
      'north-south',
      b('So the poem holds India between the high mountain and the deep sea.', 'इस तरह कविता में भारत एक ओर ऊँचे पर्वत और दूसरी ओर गहरे समुद्र के बीच है।'),
      d => {
        card(d, [160, 40], 96, 26, b('Himalaya', 'हिमालय'), { size: 14 });
        card(d, [160, 200], 96, 26, b('Sindhu', 'सिंधु'), { size: 14 });
        d.after(0.5);
        d.poly([[130, 80], [190, 80], [200, 120], [175, 165], [160, 172], [145, 165], [120, 120]], { role: 'primary', fill: 'tint', stroke: 2.5 });
        lab(d, [160, 128], b('India', 'भारत'), { size: 16 });
      },
    ),
  ],
};

const rivers: Lesson = {
  id: 'hindi-ch1-rivers',
  section: 'poem',
  title: b('Rivers and waves', 'नदियाँ और लहरें'),
  steps: [
    step(
      'triveni',
      b('Ganga and Yamuna flow on. Triveni is a stream where three rivers meet.', 'गंगा और यमुना बहती हैं। त्रिवेणी वह धारा है जहाँ तीन नदियाँ मिलती हैं।'),
      d => {
        d.path([[60, 40], [90, 80], [140, 110], [160, 130]], { role: 'primary', stroke: 2.5 });
        d.path([[260, 40], [230, 80], [180, 110], [160, 130]], { role: 'primary', stroke: 2.5 });
        d.path([[160, 40], [165, 80], [158, 110], [160, 130]], { role: 'primary', stroke: 2.5, dash: true });
        d.after(0.8);
        d.path([[160, 130], [165, 160], [160, 190]], { role: 'primary', stroke: 5 });
        lab(d, [60, 28], b('Ganga', 'गंगा'), { size: 14 });
        lab(d, [262, 28], b('Yamuna', 'यमुना'), { size: 14 });
        card(d, [160, 212], 110, 24, b('Triveni = sangam', 'त्रिवेणी = संगम'), { role: 'accent' });
      },
      ['river'],
    ),
    step(
      'lahar',
      b('"Lahar" means a wave of water. The rivers are full of waves.', '"लहर" का अर्थ है पानी का हिलोरा। नदियाँ लहरों से भरी हैं।'),
      d => {
        waves(d, 90, 30, 290, 8, { role: 'primary', stroke: 3 });
        waves(d, 125, 30, 290, 8, { role: 'primary', stroke: 3 });
        waves(d, 160, 30, 290, 8, { role: 'primary', stroke: 3 });
        d.after(0.6);
        card(d, [160, 204], 150, 26, b('Lahar = wave', 'लहर = पानी का हिलोरा'), { role: 'accent' });
      },
      ['wave'],
    ),
    step(
      'chhahar',
      b('"Chhahar" means to spread. The beautiful light spreads at every step.', '"छहर" का अर्थ है बिखरना, फैलना। सुंदर छटा हर कदम पर फैली है।'),
      d => {
        thing(d, 'sun', { at: [160, 70], size: 22 });
        const rays: Array<[number, number]> = [[-1, 0], [-0.6, 0.6], [0, 0.8], [0.6, 0.6], [1, 0]];
        rays.forEach(([dx, dy], i) => {
          arrow(d, [160 + dx * 40, 110 + dy * 10], [160 + dx * 110, 120 + dy * 60 + 20], { role: 'accent', stroke: 2.5, at: 0.6 + i * 0.2 });
        });
        card(d, [160, 212], 150, 24, b('Chhahar = spread', 'छहर = बिखरना'), { role: 'primary' });
      },
      [],
      {
        question: b('What does "chhahar" mean?', '"छहर" का अर्थ क्या है?'),
        options: [b('to spread', 'बिखरना, फैलना'), b('to sleep', 'सोना'), b('to run', 'दौड़ना')],
        answer: 0,
        why: b('The book says chhahar means to spread out.', 'पुस्तक में छहर का अर्थ बिखरना, फैलना है।'),
      },
    ),
  ],
};

const nature: Lesson = {
  id: 'hindi-ch1-nature',
  section: 'poem',
  title: b('Waterfalls, birds and the breeze', 'झरने, चिड़ियाँ और पवन'),
  steps: [
    step(
      'jharne',
      b('Many waterfalls fall from the hills.', 'पहाड़ियों से अनेक झरने झरते हैं।'),
      d => {
        thing(d, 'mountain', { at: [110, 190], size: 66 });
        thing(d, 'mountain', { at: [235, 190], size: 44 });
        d.after(0.5);
        [96, 112, 128].forEach((x, i) => {
          d.line([x, 110 + i * 4], [x - 2, 170], { role: 'primary', stroke: 2.5, dash: true, at: 0.6 + i * 0.3 });
        });
        waves(d, 186, 70, 170, 4, { role: 'primary' });
      },
      ['waterfall'],
    ),
    step(
      'chidiya',
      b('Birds chirp happily in the bushes.', 'चिड़ियाँ झाड़ियों में मस्त होकर चहकती हैं।'),
      d => {
        [90, 160, 230].forEach(x => {
          d.circle([x, 170], 26, { role: 'primary', fill: 'tint' });
          d.circle([x + 18, 180], 18, { role: 'primary', fill: 'tint' });
        });
        animal(d, 'bird', { at: [100, 130], scale: 0.7 });
        animal(d, 'bird', { at: [215, 128], scale: 0.7, facing: 'left' });
        d.after(0.8);
        lab(d, [160, 70], b('chirp chirp', 'चीं-चीं'), { size: 16, role: 'accent' });
      },
    ),
    step(
      'amrai',
      b('Mango groves are thick and green. The koel calls out.', 'आम के बाग घने हैं। कोयल पुकारती है।'),
      d => {
        thing(d, 'tree', { at: [80, 196], size: 40 });
        thing(d, 'tree', { at: [160, 196], size: 40 });
        thing(d, 'tree', { at: [240, 196], size: 40 });
        d.after(0.7);
        animal(d, 'bird', { at: [160, 90], scale: 0.7 });
        bubble(d, [235, 52], 100, 30, b('Koo-oo!', 'कू-ऊ!'), [180, 80]);
      },
      [],
      {
        question: b('Who calls out in the mango groves?', 'आम के बागों में कौन पुकारती है?'),
        options: [b('The koel', 'कोयल'), b('The river', 'नदी'), b('The wind', 'पवन')],
        answer: 0,
        why: b('The poem says the koel calls in the thick groves.', 'कविता में घने बागों में कोयल पुकारती है।'),
      },
    ),
    step(
      'malay',
      b('The sweet Malay breeze blows. It makes body and mind fresh.', 'सुगंधित मलय पवन बहती है। वह तन-मन को सँवारती है।'),
      d => {
        thing(d, 'mountain', { at: [60, 180], size: 50 });
        [100, 125, 150].forEach((y, i) => {
          d.path([[100, y], [140, y - 8], [180, y], [215, y - 6]], { role: 'primary', stroke: 2.5, at: 0.3 + i * 0.3 });
        });
        person(d, { at: [255, 196], pose: 'stand', look: 'girl', height: 100, facing: 'left' });
        d.after(1.2);
        lab(d, [60, 205], b('Malay hills', 'मलय पर्वत'), { size: 12 });
      },
      [],
      {
        question: b('What makes the body and mind fresh?', 'तन-मन को कौन सँवारती है?'),
        options: [b('Malay breeze', 'मलय पवन'), b('The koel', 'कोयल'), b('The waterfall', 'झरना')],
        answer: 0,
        why: b('The cool, sweet Malay breeze does it.', 'ठंडी, सुगंधित मलय पवन यह करती है।'),
      },
    ),
  ],
};

const bhoomi: Lesson = {
  id: 'hindi-ch1-bhoomi-words',
  section: 'words',
  title: b('Words made with "bhumi"', '"भूमि" से बने शब्द'),
  steps: [
    step(
      'holy',
      b('The poem joins "bhumi" with other words: punya-bhumi and swarn-bhumi.', 'कविता में "भूमि" के साथ दूसरे शब्द जुड़े हैं: पुण्य-भूमि और स्वर्ण-भूमि।'),
      d => {
        card(d, [160, 40], 90, 30, b('bhumi', 'भूमि'), { role: 'accent', size: 18 });
        d.after(0.5);
        card(d, [90, 130], 120, 30, b('punya-bhumi', 'पुण्य-भूमि'), { size: 16 });
        card(d, [230, 130], 120, 30, b('swarn-bhumi', 'स्वर्ण-भूमि'), { size: 16 });
        arrow(d, [140, 58], [100, 112], { role: 'primary', stroke: 2.5 });
        arrow(d, [180, 58], [220, 112], { role: 'primary', stroke: 2.5 });
        lab(d, [90, 175], b('holy land', 'पवित्र भूमि'), { size: 13 });
        lab(d, [230, 175], b('golden land', 'सोने जैसी भूमि'), { size: 13 });
      },
    ),
    step(
      'dharma',
      b('Dharm-bhumi, karm-bhumi and janm-bhumi are made the same way.', 'धर्मभूमि, कर्मभूमि और जन्मभूमि भी इसी तरह बने हैं।'),
      d => {
        card(d, [160, 40], 90, 30, b('bhumi', 'भूमि'), { role: 'accent', size: 18 });
        d.after(0.5);
        card(d, [60, 130], 92, 30, b('dharm', 'धर्मभूमि'), { size: 14 });
        card(d, [160, 130], 92, 30, b('karm', 'कर्मभूमि'), { size: 14 });
        card(d, [260, 130], 92, 30, b('janm', 'जन्मभूमि'), { size: 14 });
        arrow(d, [140, 58], [70, 112], { role: 'primary', stroke: 2.5 });
        arrow(d, [160, 58], [160, 112], { role: 'primary', stroke: 2.5 });
        arrow(d, [180, 58], [250, 112], { role: 'primary', stroke: 2.5 });
        lab(d, [60, 175], b('land of duty', 'धर्म की भूमि'), { size: 12 });
        lab(d, [160, 175], b('land of work', 'काम की भूमि'), { size: 12 });
        lab(d, [260, 175], b('land of birth', 'जन्म की भूमि'), { size: 12 });
      },
      [],
      {
        question: b('Which word means "the land where I was born"?', '"जहाँ मेरा जन्म हुआ" उस भूमि के लिए कौन-सा शब्द है?'),
        options: [b('janm-bhumi', 'जन्मभूमि'), b('yuddh-bhumi', 'युद्ध-भूमि'), b('swarn-bhumi', 'स्वर्ण-भूमि')],
        answer: 0,
        why: b('Janm means birth.', 'जन्म का अर्थ पैदा होना है।'),
      },
    ),
  ],
};

const heroes: Lesson = {
  id: 'hindi-ch1-great-people',
  section: 'words',
  title: b('Great people of this land', 'इस भूमि के महापुरुष'),
  steps: [
    step(
      'ram-sita',
      b('Raghupati (Shri Ram) and Sita were born on this land.', 'रघुपति (श्रीराम) और सीता ने इसी भूमि पर जन्म लिया।'),
      d => {
        person(d, { at: [100, 196], pose: 'stand', look: 'boy', height: 110 });
        person(d, { at: [220, 196], pose: 'stand', look: 'woman', height: 105, facing: 'left' });
        d.after(0.6);
        lab(d, [100, 36], b('Raghupati', 'रघुपति'), { size: 15 });
        lab(d, [100, 52], b('(Shri Ram)', '(श्रीराम)'), { size: 12 });
        lab(d, [220, 40], b('Sita', 'सीता'), { size: 15 });
        ground(d);
      },
    ),
    step(
      'krishna',
      b('Shri Krishna told the holy Gita. The vanshi is his flute.', 'श्रीकृष्ण ने पवित्र गीता सुनाई। वंशी उनकी बाँसुरी है।'),
      d => {
        person(d, { at: [100, 196], pose: 'say', look: 'adult', height: 110 });
        d.after(0.6);
        thing(d, 'flute', { at: [190, 100], size: 34 });
        lab(d, [190, 140], b('vanshi', 'वंशी'), { size: 14 });
        thing(d, 'book', { at: [262, 100], size: 24 });
        lab(d, [262, 140], b('Gita', 'गीता'), { size: 14 });
        lab(d, [100, 36], b('Shri Krishna', 'श्रीकृष्ण'), { size: 15 });
        ground(d);
      },
      [],
      {
        question: b('What did Shri Krishna tell, in the poem?', 'कविता में श्रीकृष्ण ने क्या सुनाया?'),
        options: [b('the holy Gita', 'पवित्र गीता'), b('a story of a horse', 'घोड़े की कहानी'), b('a song of rain', 'बारिश का गीत')],
        answer: 0,
        why: b('"Shrikrishna ne sunai ... Geeta."', 'कविता में है: श्रीकृष्ण ने सुनाई ... गीता।'),
      },
    ),
    step(
      'buddha',
      b('Gautam Buddha was born here too. He taught the world kindness.', 'गौतम बुद्ध ने भी यहीं जन्म लिया। उन्होंने संसार को दया सिखाई।'),
      d => {
        front(d, { at: [130, 196], pose: 'sitCrossed', height: 105 });
        d.after(0.6);
        heart(d, [220, 110], 28, { role: 'accent', stroke: 2.5 });
        lab(d, [220, 160], b('kindness', 'दया'), { size: 14 });
        lab(d, [130, 60], b('Gautam Buddha', 'गौतम बुद्ध'), { size: 15 });
        ground(d);
      },
    ),
  ],
};

const pairs: Lesson = {
  id: 'hindi-ch1-word-play',
  section: 'language',
  title: b('Word play', 'शब्दों के रूप'),
  steps: [
    step(
      'pag-pag',
      b('"Pag pag" says pag two times. It means at every step.', '"पग पग" में पग दो बार आया है। इसका अर्थ है हर पग यानी हर कदम पर।'),
      d => {
        [60, 110, 160, 210, 260].forEach((x, i) => {
          d.circle([x, 150 - (i % 2) * 14], 10, { role: 'primary', fill: 'tint', at: 0.3 + i * 0.3 });
        });
        lab(d, [160, 70], b('pag pag', 'पग-पग'), { size: 22 });
        card(d, [160, 200], 150, 26, b('= every step', '= हर पग (कदम)'), { role: 'accent' });
      },
    ),
    step(
      'pairs',
      b('Other pairs: ghar-ghar means every house. Desh-desh means every country.', 'ऐसे और जोड़े: घर-घर यानी हर घर। देश-देश यानी हर देश।'),
      d => {
        thing(d, 'house', { at: [80, 150], size: 24 });
        thing(d, 'house', { at: [140, 150], size: 24 });
        thing(d, 'house', { at: [200, 150], size: 24 });
        d.after(0.6);
        lab(d, [140, 60], b('ghar-ghar', 'घर-घर'), { size: 22 });
        card(d, [140, 200], 150, 26, b('= every house', '= हर घर'), { role: 'accent' });
        thing(d, 'globe', { at: [270, 150], size: 24 });
        lab(d, [270, 200], b('desh-desh', 'देश-देश'), { size: 14 });
      },
      [],
      {
        question: b('What does "parvat-parvat" mean?', '"पर्वत-पर्वत" का क्या अर्थ है?'),
        options: [b('every mountain', 'हर पर्वत'), b('one mountain', 'एक पर्वत'), b('no mountain', 'कोई पर्वत नहीं')],
        answer: 0,
        why: b('A word said twice means "each one".', 'शब्द दो बार आए तो अर्थ "हर एक" होता है।'),
      },
    ),
    step(
      'matra',
      b('"Daya" and "diya" differ by one matra. The meaning changes fully.', '"दया" और "दिया" में केवल एक मात्रा का अंतर है। अर्थ पूरी तरह बदल जाता है।'),
      d => {
        card(d, [90, 70], 100, 34, b('daya', 'दया'), { size: 20 });
        card(d, [230, 70], 100, 34, b('diya', 'दिया'), { size: 20 });
        d.after(0.6);
        heart(d, [90, 140], 26, { role: 'accent', stroke: 2.5 });
        thing(d, 'diya', { at: [230, 140], size: 28 });
        lab(d, [90, 195], b('kindness', 'करुणा, मेहरबानी'), { size: 13 });
        lab(d, [230, 195], b('gave / lamp', 'दिया (दीपक)'), { size: 13 });
      },
    ),
  ],
};

const vanshi: Lesson = {
  id: 'hindi-ch1-vanshi',
  section: 'language',
  title: b('Vanshi: an instrument to blow', 'वंशी: फूँककर बजाने वाला वाद्य'),
  steps: [
    step(
      'flute',
      b('"Vanshi" means a flute (bansuri). It is a vadya, a musical instrument.', '"वंशी" बाँसुरी को कहते हैं। यह एक वाद्य यानी बाजा है।'),
      d => {
        thing(d, 'flute', { at: [160, 110], size: 70 });
        d.after(0.6);
        lab(d, [160, 175], b('vanshi = bansuri', 'वंशी = बाँसुरी'), { size: 18 });
      },
    ),
    step(
      'blow',
      b('A flute is played by blowing air into it with the mouth.', 'बाँसुरी को मुँह से फूँककर बजाया जाता है।'),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'girl', height: 115 });
        d.after(0.5);
        thing(d, 'flute', { at: [175, 100], size: 28 });
        [0, 1, 2].forEach(i => d.path([[142 + i * 3, 90 + i * 6], [150 + i * 3, 94 + i * 6]], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.3 }));
        lab(d, [250, 100], b('music!', 'संगीत'), { size: 16, role: 'primary' });
        ground(d);
      },
      ['flute'],
      {
        question: b('How do we play a flute?', 'बाँसुरी कैसे बजाई जाती है?'),
        options: [b('by blowing', 'फूँककर'), b('by hitting', 'थाप देकर'), b('by shaking', 'हिलाकर')],
        answer: 0,
        why: b('A flute makes sound when we blow into it.', 'बाँसुरी में फूँकने से स्वर निकलता है।'),
      },
    ),
  ],
};

const message: Lesson = {
  id: 'hindi-ch1-message',
  section: 'poem',
  title: b('What the poem tells us', 'कविता का भाव'),
  steps: [
    step(
      'beauty',
      b('The poet shows the beauty of India: mountains, rivers, birds and breeze.', 'कवि ने भारत की सुंदरता दिखाई है: पर्वत, नदियाँ, पक्षी और हवा।'),
      d => {
        thing(d, 'mountain', { at: [70, 130], size: 40 });
        waves(d, 150, 130, 200, 5, { role: 'primary', stroke: 2.5 });
        animal(d, 'bird', { at: [250, 120], scale: 0.7 });
        thing(d, 'sun', { at: [250, 50], size: 18 });
        d.after(0.8);
        lab(d, [160, 200], b('beautiful land', 'सुंदर भूमि'), { size: 16, role: 'primary' });
      },
    ),
    step(
      'namaste',
      b('"She is my motherland." We greet and love the land where we were born.', '"वह मातृभूमि मेरी।" हम अपनी जन्मभूमि को प्रणाम करते हैं और उससे प्यार करते हैं।'),
      d => {
        front(d, { at: [110, 196], pose: 'namaste', height: 115 });
        d.after(0.6);
        heart(d, [220, 100], 36, { role: 'accent', stroke: 3 });
        lab(d, [220, 106], b('Motherland', 'मातृभूमि'), { size: 13 });
        ground(d);
      },
      [],
      {
        question: b('What does "matribhumi" mean?', '"मातृभूमि" का क्या अर्थ है?'),
        options: [b('the land that is like a mother', 'माँ जैसी भूमि'), b('a big city', 'बड़ा नगर'), b('a school', 'विद्यालय')],
        answer: 0,
        why: b('Matri means mother and bhumi means land.', 'मातृ का अर्थ माँ और भूमि का अर्थ धरती है।'),
      },
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  subject: 'hindi',
  number: 1,
  topicId: 'class6.hindi.1',
  title: { en: 'Motherland', hi: 'मातृभूमि' },
  sections: [
    { id: 'poem', title: b('The poem', 'कविता'), ref: '1' },
    { id: 'words', title: b('Words and meanings', 'शब्द और अर्थ'), ref: '1' },
    { id: 'language', title: b('Language', 'भाषा की बातें'), ref: '1' },
  ],
  lessons: [poet, himalaya, rivers, nature, message, bhoomi, heroes, pairs, vanshi],
};

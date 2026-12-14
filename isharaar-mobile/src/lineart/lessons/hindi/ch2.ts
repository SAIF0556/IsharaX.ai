/**
 * Class 6 Hindi, chapter 2: Goal (गोल). Book: Class_6_Books/Hindi/fhml102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch2-`. Test: __tests__/lineart/hindi/chapter2.test.ts.
 * A memoir by Major Dhyan Chand: the pictures retell it in our own words.
 */
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, b, bubble, card, lab } from '@/lineart/gen/hindi/ch1-kit';
import { gotha, medal, stick } from '@/lineart/gen/hindi/ch2-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Facts of the memoir that the pictures and the test use. */
export const FACTS = { born: 1905, matchYear: 1933, goalsInMatch: 6, berlinYear: 1936, joinedAge: 16 };

const intro: Lesson = {
  id: 'hindi-ch2-who',
  section: 'memoir',
  title: b('Who was Dhyan Chand?', 'ध्यानचंद कौन थे?'),
  steps: [
    step(
      'title',
      b(
        'This lesson is a memory piece by Major Dhyan Chand. "Goal" is a hockey goal.',
        'यह पाठ मेजर ध्यानचंद की यादों का एक अंश है। यहाँ "गोल" हॉकी का गोल है।',
      ),
      d => {
        thing(d, 'goal', { at: [230, 150], size: 40 });
        d.after(0.5);
        thing(d, 'ball', { at: [140, 180], size: 10 });
        glyph(d, stick, { at: [100, 160], size: 36 });
        d.after(0.5);
        arrow(d, [150, 176], [200, 160], { role: 'accent', stroke: 3 });
        card(d, [100, 50], 120, 36, b('Goal', 'गोल'), { size: 22 });
      },
      ['hockey', 'game'],
    ),
    step(
      'life',
      b(
        `He was born in ${FACTS.born} in Prayag. Later his family settled in Jhansi.`,
        `उनका जन्म ${FACTS.born} में प्रयाग में हुआ। बाद में उनका परिवार झाँसी में बस गया।`,
      ),
      d => {
        card(d, [70, 100], 100, 40, b('Prayag', 'प्रयाग'), { size: 16 });
        d.after(0.5);
        arrow(d, [125, 100], [195, 100], { role: 'primary', stroke: 3 });
        card(d, [250, 100], 100, 40, b('Jhansi', 'झाँसी'), { size: 16 });
        d.after(0.5);
        lab(d, [70, 150], b(`born ${FACTS.born}`, `जन्म ${FACTS.born}`), { size: 14 });
        lab(d, [250, 150], b('settled', 'बस गए'), { size: 14 });
      },
    ),
    step(
      'army',
      b(
        `At ${FACTS.joinedAge} he joined the army as a simple soldier. He was not interested in hockey then.`,
        `${FACTS.joinedAge} साल की उम्र में वे सेना में साधारण सिपाही बने। तब उन्हें हॉकी में रुचि नहीं थी।`,
      ),
      d => {
        person(d, { at: [100, 196], pose: 'stand', look: 'boy', height: 115 });
        d.after(0.5);
        card(d, [215, 80], 150, 34, b(`age ${FACTS.joinedAge}: soldier`, `${FACTS.joinedAge} साल: सिपाही`), { size: 15 });
        lab(d, [215, 130], b('no interest in hockey', 'हॉकी में रुचि नहीं'), { size: 13 });
        ground(d);
      },
    ),
    step(
      'tiwari',
      b(
        'Subedar Major Tiwari asked him again and again to play. He began to practise.',
        'सूबेदार मेजर तिवारी उन्हें बार-बार खेलने को कहते थे। वे अभ्यास करने लगे।',
      ),
      d => {
        person(d, { at: [90, 196], pose: 'say', look: 'adult', height: 115 });
        person(d, { at: [200, 196], pose: 'stand', look: 'boy', height: 115, facing: 'left' });
        bubble(d, [150, 36], 130, 28, b('Play hockey!', 'हॉकी खेलो!'), [100, 62]);
        d.after(0.8);
        glyph(d, stick, { at: [255, 150], size: 30 });
        ground(d);
      },
      [],
      {
        question: b('Who asked him to play hockey?', 'उन्हें हॉकी खेलने के लिए किसने कहा?'),
        options: [b('Subedar Major Tiwari', 'सूबेदार मेजर तिवारी'), b('Khadag Singh', 'खड्गसिंह'), b('A friend from school', 'स्कूल का एक मित्र')],
        answer: 0,
        why: b('His regiment head, Subedar Major Tiwari, asked him.', 'उनकी रेजिमेंट के सूबेदार मेजर तिवारी ने कहा।'),
      },
    ),
  ],
};

const match: Lesson = {
  id: 'hindi-ch2-match-1933',
  section: 'memoir',
  title: b(`The match of ${FACTS.matchYear}`, `सन् ${FACTS.matchYear} का मैच`),
  steps: [
    step(
      'teams',
      b(
        `In ${FACTS.matchYear} the Punjab Regiment played the Sappers and Miners team.`,
        `सन् ${FACTS.matchYear} में पंजाब रेजिमेंट और सैंपर्स एंड माइनर्स टीम का मुकाबला हुआ।`,
      ),
      d => {
        card(d, [78, 90], 120, 50, b('Punjab Regiment', 'पंजाब रेजिमेंट'), { size: 14 });
        card(d, [242, 90], 120, 50, b('Sappers and Miners', 'सैंपर्स एंड माइनर्स'), { size: 13 });
        d.after(0.6);
        lab(d, [160, 100], b('vs', 'बनाम'), { size: 13, role: 'accent' });
        thing(d, 'ball', { at: [160, 170], size: 12 });
        lab(d, [160, 205], b(`${FACTS.matchYear}`, `${FACTS.matchYear}`), { size: 16 });
      },
      ['team', 'game'],
    ),
    step(
      'hit',
      b(
        'The other team could not take the ball. An angry player hit him on the head with a stick.',
        'दूसरी टीम गेंद नहीं छीन पाई। एक खिलाड़ी ने गुस्से में उनके सिर पर स्टिक मार दी।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'boy', height: 110 });
        glyph(d, stick, { at: [105, 170], size: 28 });
        person(d, { at: [200, 196], pose: 'throw', look: 'boy', height: 110, facing: 'left' });
        d.after(0.8);
        lab(d, [150, 50], b('Angry!', 'गुस्सा!'), { size: 18, role: 'accent' });
        ground(d);
      },
    ),
    step(
      'bandage',
      b(
        'He was taken off the field. He came back with a bandage and said he would take revenge.',
        'उन्हें मैदान से बाहर ले जाया गया। वे पट्टी बाँधकर लौटे और बोले कि बदला जरूर लूँगा।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'say', look: 'boy', height: 115 });
        d.circle([102, 94], 17, { role: 'accent', dash: true, stroke: 2.5 });
        person(d, { at: [210, 196], pose: 'stand', look: 'boy', height: 110, facing: 'left' });
        d.after(0.8);
        bubble(d, [160, 40], 190, 30, b('I will take revenge!', 'बदला जरूर लूँगा!'), [110, 70]);
        ground(d);
      },
      [],
      {
        question: b('How did the other player feel after hearing this?', 'यह सुनकर दूसरा खिलाड़ी कैसा महसूस करने लगा?'),
        options: [b('afraid', 'घबरा गया'), b('very happy', 'बहुत खुश हुआ'), b('sleepy', 'उसे नींद आई')],
        answer: 0,
        why: b('He kept watching, afraid of being hit.', 'वह डरकर उन्हें ही देखता रहा।'),
      },
    ),
  ],
};

const revenge: Lesson = {
  id: 'hindi-ch2-revenge',
  section: 'memoir',
  title: b('A good kind of revenge', 'बदला लेने का अच्छा ढंग'),
  steps: [
    step(
      'goals',
      b(
        `His revenge was not a blow. He scored ${FACTS.goalsInMatch} goals one after another.`,
        `उनका बदला मार नहीं था। उन्होंने एक के बाद एक ${FACTS.goalsInMatch} गोल कर दिए।`,
      ),
      d => {
        thing(d, 'goal', { at: [250, 130], size: 36 });
        for (let i = 0; i < FACTS.goalsInMatch; i++) {
          thing(d, 'ball', { at: [50 + i * 24, 175], size: 9, start: 0.3 + i * 0.5 });
        }
        d.after(3.5);
        card(d, [100, 60], 120, 34, b(`${FACTS.goalsInMatch} goals`, `${FACTS.goalsInMatch} गोल`), { size: 20, role: 'accent' });
      },
      ['goal'],
      {
        question: b('How many goals did he score in that match?', 'उन्होंने उस मैच में कितने गोल किए?'),
        options: [b('6', '6'), b('2', '2'), b('1', '1')],
        answer: 0,
        why: b('He scored six goals quickly.', 'उन्होंने झटपट छह गोल किए।'),
      },
    ),
    step(
      'advice',
      b(
        'After the game he patted the player and said that so much anger is not good in a game.',
        'खेल के बाद उन्होंने उस खिलाड़ी की पीठ थपथपाई और कहा कि खेल में इतना गुस्सा अच्छा नहीं।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'say', look: 'boy', height: 115 });
        person(d, { at: [190, 196], pose: 'stand', look: 'boy', height: 110, facing: 'left' });
        bubble(d, [180, 44], 240, 36, b('Anger is not good in a game.', 'खेल में इतना गुस्सा अच्छा नहीं।'), [110, 80]);
        ground(d);
      },
    ),
    step(
      'ashamed',
      b(
        'The player felt very ashamed. A person who does wrong is always afraid of wrong coming back.',
        'वह खिलाड़ी बहुत शर्मिंदा हुआ। बुरा काम करने वाला डरता रहता है कि उसके साथ भी बुराई होगी।',
      ),
      d => {
        person(d, { at: [110, 196], pose: 'bend', look: 'boy', height: 110 });
        d.after(0.6);
        lab(d, [110, 52], b('ashamed', 'शर्मिंदा'), { size: 17, role: 'accent' });
        card(d, [235, 110], 130, 60, b('wrong done', 'बुराई की'), { size: 15 });
        arrow(d, [235, 142], [235, 170], { role: 'primary', stroke: 2.5 });
        lab(d, [235, 190], b('fear', 'डर'), { size: 15 });
        ground(d);
      },
    ),
  ],
};

const rise: Lesson = {
  id: 'hindi-ch2-wizard',
  section: 'memoir',
  title: b('The wizard of hockey', 'हॉकी का जादूगर'),
  steps: [
    step(
      'captain',
      b(
        `As his play improved, he got promotion. In ${FACTS.berlinYear} he was captain at the Berlin Olympics.`,
        `खेल निखरा तो तरक्की मिली। सन् ${FACTS.berlinYear} में बर्लिन ओलंपिक में वे कप्तान बने।`,
      ),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'boy', height: 115 });
        glyph(d, stick, { at: [105, 170], size: 28 });
        d.after(0.6);
        card(d, [225, 70], 130, 38, b('Berlin Olympics', 'बर्लिन ओलंपिक'), { size: 15 });
        lab(d, [225, 110], b(`${FACTS.berlinYear}: captain`, `${FACTS.berlinYear}: कप्तान`), { size: 15, role: 'primary' });
        ground(d);
      },
    ),
    step(
      'magic',
      b(
        'People loved how he played with the ball. They began to call him "the wizard of hockey".',
        'लोग उनके खेलने के ढंग से बहुत प्रभावित हुए। वे उन्हें "हॉकी का जादूगर" कहने लगे।',
      ),
      d => {
        person(d, { at: [160, 196], pose: 'kick', look: 'boy', height: 115 });
        thing(d, 'ball', { at: [215, 186], size: 9 });
        thing(d, 'star', { at: [60, 60], size: 12, start: 0.6 });
        thing(d, 'star', { at: [260, 55], size: 12, start: 0.9 });
        thing(d, 'star', { at: [230, 105], size: 10, start: 1.2 });
        lab(d, [160, 40], b('wizard of hockey', 'हॉकी का जादूगर'), { size: 17, role: 'accent', at: 1.4 });
        ground(d);
      },
      [],
      {
        question: b('Why did people call him "the wizard of hockey"?', 'लोग उन्हें "हॉकी का जादूगर" क्यों कहते थे?'),
        options: [b('his special skill in hockey', 'हॉकी खेलने के विशेष कौशल के कारण'), b('his magic stick', 'उनकी जादुई स्टिक के कारण'), b('his anger', 'उनके गुस्से के कारण')],
        answer: 0,
        why: b('People were impressed by the way he played.', 'लोग उनके खेलने के ढंग से प्रभावित थे।'),
      },
    ),
    step(
      'pass',
      b(
        'He did not score every goal. He often passed the ball to a friend so the friend could score.',
        'सारे गोल वे नहीं करते थे। वे अक्सर गेंद साथी को देते थे ताकि वह गोल करे।',
      ),
      d => {
        person(d, { at: [80, 196], pose: 'kick', look: 'boy', height: 105 });
        thing(d, 'ball', { at: [120, 188], size: 9 });
        arrow(d, [130, 175], [190, 175], { role: 'accent', stroke: 3 });
        person(d, { at: [215, 196], pose: 'stand', look: 'girl', height: 105, facing: 'left' });
        thing(d, 'goal', { at: [285, 150], size: 24 });
        lab(d, [160, 40], b('friend scores!', 'साथी गोल करे!'), { size: 17, role: 'primary' });
        ground(d);
      },
    ),
    step(
      'gold',
      b(
        'India won the gold medal at Berlin. He knew that the win belongs to the whole country.',
        'बर्लिन में भारत को स्वर्ण पदक मिला। वे जानते थे कि जीत पूरे देश की है।',
      ),
      d => {
        glyph(d, medal, { at: [110, 110], size: 50 });
        d.after(0.6);
        card(d, [235, 90], 120, 36, b('Gold medal', 'स्वर्ण पदक'), { size: 16 });
        lab(d, [235, 140], b('win of the country', 'जीत देश की'), { size: 14, role: 'primary' });
      },
      ['medal'],
    ),
  ],
};

const secret: Lesson = {
  id: 'hindi-ch2-secret',
  section: 'memoir',
  title: b('The secret of success', 'सफलता का रहस्य'),
  steps: [
    step(
      'three',
      b(
        'He said there is no magic rule. Dedication, practice and sportsmanship are the keys.',
        'उन्होंने कहा कि सफलता का कोई गुरु-मंत्र नहीं। लगन, साधना और खेल भावना ही मंत्र हैं।',
      ),
      d => {
        card(d, [160, 50], 150, 34, b('success', 'सफलता'), { size: 18, role: 'accent' });
        d.after(0.5);
        card(d, [60, 150], 88, 40, b('dedication', 'लगन'), { size: 16 });
        card(d, [160, 150], 88, 40, b('practice', 'साधना'), { size: 16 });
        card(d, [260, 150], 88, 40, b('sportsmanship', 'खेल भावना'), { size: 14 });
        arrow(d, [70, 130], [140, 70], { role: 'primary', stroke: 2.5 });
        arrow(d, [160, 130], [160, 70], { role: 'primary', stroke: 2.5 });
        arrow(d, [250, 130], [180, 70], { role: 'primary', stroke: 2.5 });
      },
      [],
      {
        question: b('Which is one of his three keys to success?', 'इनमें से सफलता की तीन कुंजियों में से एक कौन-सी है?'),
        options: [b('lagan (dedication)', 'लगन'), b('anger', 'गुस्सा'), b('luck only', 'केवल भाग्य')],
        answer: 0,
        why: b('Lagan, sadhana and khel bhavna are his keys.', 'लगन, साधना और खेल भावना उनकी कुंजियाँ हैं।'),
      },
    ),
    step(
      'day',
      b(
        'India celebrates his birthday as National Sports Day. A top sports award carries his name.',
        'भारत उनके जन्मदिन को राष्ट्रीय खेल दिवस के रूप में मनाता है। सबसे बड़ा खेल पुरस्कार उनके नाम पर है।',
      ),
      d => {
        glyph(d, medal, { at: [90, 110], size: 44 });
        d.after(0.5);
        card(d, [220, 80], 150, 40, b('National Sports Day', 'राष्ट्रीय खेल दिवस'), { size: 15 });
        lab(d, [220, 130], b('his birthday', 'उनका जन्मदिन'), { size: 14 });
      },
    ),
  ],
};

const pairs: Lesson = {
  id: 'hindi-ch2-word-pairs',
  section: 'language',
  title: b('Word pairs', 'शब्द-युग्म'),
  steps: [
    step(
      'same',
      b(
        '"Jaise-jaise ... vaise-vaise": one word is said twice. Such pairs are called shabd-yugm.',
        '"जैसे-जैसे ... वैसे-वैसे": एक शब्द दो बार आया है। ऐसे जोड़ों को शब्द-युग्म कहते हैं।',
      ),
      d => {
        card(d, [100, 90], 110, 40, b('jaise-jaise', 'जैसे-जैसे'), { size: 17 });
        card(d, [220, 90], 110, 40, b('vaise-vaise', 'वैसे-वैसे'), { size: 17 });
        d.after(0.6);
        lab(d, [160, 160], b('same word twice', 'एक ही शब्द दो बार'), { size: 15, role: 'primary' });
      },
    ),
    step(
      'different',
      b(
        'Some pairs have two different words: dhakka-mukki, nonk-jhonk, haar-jeet.',
        'कुछ जोड़ों में दो अलग शब्द होते हैं: धक्का-मुक्की, नोंक-झोंक, हार-जीत।',
      ),
      d => {
        card(d, [160, 60], 150, 34, b('dhakka-mukki', 'धक्का-मुक्की'), { size: 17 });
        card(d, [160, 110], 150, 34, b('nonk-jhonk', 'नोंक-झोंक'), { size: 17 });
        card(d, [160, 160], 150, 34, b('haar-jeet', 'हार-जीत'), { size: 17 });
        d.after(0.6);
        lab(d, [160, 205], b('two different words', 'दो अलग शब्द'), { size: 14, role: 'primary' });
      },
    ),
    step(
      'yojak',
      b(
        'The small line between them is the yojak chihn (joining mark). Yojak means "the joiner".',
        'दोनों शब्दों के बीच की छोटी रेखा योजक चिह्न है। योजक यानी जोड़ने वाला।',
      ),
      d => {
        lab(d, [90, 100], b('haar', 'हार'), { size: 26 });
        lab(d, [230, 100], b('jeet', 'जीत'), { size: 26 });
        d.after(0.5);
        d.line([128, 94], [182, 94], { role: 'accent', stroke: 5 });
        arrow(d, [160, 160], [160, 108], { role: 'primary', stroke: 2.5 });
        lab(d, [160, 185], b('yojak chihn  -', 'योजक चिह्न  -'), { size: 16 });
      },
      [],
      {
        question: b('What is the small line "-" between two words called?', 'दो शब्दों के बीच की छोटी रेखा "-" को क्या कहते हैं?'),
        options: [b('yojak chihn', 'योजक चिह्न'), b('full stop', 'पूर्ण विराम'), b('question mark', 'प्रश्नवाचक चिह्न')],
        answer: 0,
        why: b('Yojak means the one that joins.', 'योजक का अर्थ है जोड़ने वाला।'),
      },
    ),
  ],
};

const emphasis: Lesson = {
  id: 'hindi-ch2-emphasis',
  section: 'language',
  title: b('Stress words: hi, bhi, to', 'बात पर बल: ही, भी, तो'),
  steps: [
    step(
      'compare',
      b(
        'Two sentences: "...badla le hi liya hai" and "...badla le liya hai". The word "hi" gives stress.',
        'दो वाक्य: "बदला ले ही लिया है" और "बदला ले लिया है"। "ही" बात पर बल देता है।',
      ),
      d => {
        card(d, [160, 70], 270, 40, b('badla le hi liya hai', 'मैंने तो अपना बदला ले ही लिया है'), { size: 14 });
        card(d, [160, 140], 270, 40, b('badla le liya hai', 'मैंने तो अपना बदला ले लिया है'), { size: 14, role: 'primary' });
        d.after(0.6);
        lab(d, [160, 195], b('one word less, a little different', 'एक शब्द कम, अर्थ में थोड़ा अंतर'), { size: 13 });
      },
    ),
    step(
      'words',
      b(
        'We use words like hi, bhi and to to press on a point.',
        'बात पर बल देने के लिए हम "ही", "भी", "तो" जैसे शब्द लगाते हैं।',
      ),
      d => {
        card(d, [60, 110], 80, 50, b('hi', 'ही'), { size: 26, role: 'accent' });
        card(d, [160, 110], 80, 50, b('bhi', 'भी'), { size: 26, role: 'accent' });
        card(d, [260, 110], 80, 50, b('to', 'तो'), { size: 26, role: 'accent' });
        d.after(0.5);
        lab(d, [160, 175], b('words that give stress', 'बल देने वाले शब्द'), { size: 15, role: 'primary' });
      },
      [],
      {
        question: b('Which word gives stress?', 'इनमें से कौन-सा शब्द बात पर बल देता है?'),
        options: [b('hi (ही)', 'ही'), b('gaya (गया)', 'गया'), b('ghar (घर)', 'घर')],
        answer: 0,
        why: b('"Hi", "bhi" and "to" press on a point.', '"ही", "भी", "तो" बात पर बल देते हैं।'),
      },
    ),
  ],
};

const dandi: Lesson = {
  id: 'hindi-ch2-dandi-gotha',
  section: 'game',
  title: b('Dandi or Gotha', 'डाँडी या गोथा'),
  steps: [
    step(
      'what',
      b(
        'Dandi or Gotha is a game of Bhil-Bhilala children. It is much like hockey.',
        'डाँडी या गोथा भील-भिलाला बच्चों का खेल है। यह काफी कुछ हॉकी जैसा है।',
      ),
      d => {
        glyph(d, gotha, { at: [100, 120], size: 46 });
        glyph(d, gotha, { at: [170, 120], size: 46 });
        d.after(0.5);
        thing(d, 'ball', { at: [240, 160], size: 12 });
        lab(d, [135, 195], b('gotha = stick', 'गोथा = डंडी'), { size: 14 });
        lab(d, [240, 195], b('duit = bamboo ball', 'दुइत = बाँस की गेंद'), { size: 13 });
      },
      ['game', 'ball'],
    ),
    step(
      'field',
      b(
        'The ground is marked with ash. A small circle holds the ball. A line divides two sides.',
        'मैदान राख से बाँटा जाता है। छोटे घेरे में गेंद रखी जाती है। बीच की रेखा दो दल बाँटती है।',
      ),
      d => {
        d.rect([30, 50], [290, 190], { role: 'ink', stroke: 2.5 });
        d.line([160, 50], [160, 190], { role: 'primary', stroke: 2.5, dash: true });
        d.circle([160, 120], 20, { role: 'accent', stroke: 2.5 });
        thing(d, 'ball', { at: [160, 120], size: 7 });
        lab(d, [95, 40], b('Team A', 'दल क'), { size: 14 });
        lab(d, [225, 40], b('Team B', 'दल ख'), { size: 14 });
        lab(d, [160, 212], b('centre line', 'बीच की रेखा'), { size: 13 });
      },
    ),
    step(
      'win',
      b(
        'There are no goalposts. The team that pushes the ball into the other side the most times wins.',
        'इसमें गोलपोस्ट नहीं होते। जो दल गेंद को विरोधी के पाले में अधिक बार धकेलता है, वह जीतता है।',
      ),
      d => {
        d.rect([30, 60], [290, 180], { role: 'ink', stroke: 2.5 });
        d.line([160, 60], [160, 180], { role: 'primary', stroke: 2.5, dash: true });
        thing(d, 'ball', { at: [110, 120], size: 9 });
        arrow(d, [125, 120], [230, 120], { role: 'accent', stroke: 4 });
        lab(d, [95, 46], b('our side', 'अपना पाला'), { size: 13 });
        lab(d, [225, 46], b('their side', 'विरोधी का पाला'), { size: 13 });
        lab(d, [160, 205], b('push the ball over', 'गेंद को उस पार धकेलो'), { size: 14, role: 'primary' });
      },
      [],
      {
        question: b('Who wins in Dandi or Gotha?', 'डाँडी या गोथा में कौन जीतता है?'),
        options: [b('team that pushes the ball over most', 'गेंद को अधिक बार उस पार धकेलने वाला'), b('team that scores in a goalpost', 'गोलपोस्ट में गोल करने वाला'), b('team with more players', 'अधिक खिलाड़ियों वाला')],
        answer: 0,
        why: b('There are no goalposts in this game.', 'इस खेल में गोलपोस्ट नहीं होते।'),
      },
    ),
    step(
      'rules',
      b(
        'Two special rules: do not touch or stop the ball with the body, and do not hit it in the air.',
        'दो खास नियम: गेंद को शरीर से न छूओ, न रोको। और गेंद को हवा में शॉट न मारो।',
      ),
      d => {
        thing(d, 'ball', { at: [90, 100], size: 14 });
        d.line([60, 70], [120, 130], { role: 'accent', stroke: 5 });
        d.line([120, 70], [60, 130], { role: 'accent', stroke: 5 });
        lab(d, [90, 155], b('no body touch', 'शरीर से नहीं'), { size: 14 });
        thing(d, 'ball', { at: [230, 90], size: 14 });
        arrow(d, [230, 120], [230, 70], { role: 'accent', stroke: 3 });
        d.line([200, 60], [260, 130], { role: 'accent', stroke: 5 });
        lab(d, [230, 155], b('no air shot', 'हवा में शॉट नहीं'), { size: 14 });
      },
    ),
  ],
};

const race: Lesson = {
  id: 'hindi-ch2-one-race',
  section: 'reading',
  title: b('A race of friends', 'एक दौड़ ऐसी भी'),
  steps: [
    step(
      'fall',
      b(
        'Nine runners stood on the line. At the whistle all ran. A little boy fell and cried.',
        'नौ धावक रेखा पर खड़े थे। सीटी बजी, सब दौड़े। एक छोटा लड़का गिरा और रो पड़ा।',
      ),
      d => {
        thing(d, 'whistle', { at: [270, 60], size: 14 });
        person(d, { at: [60, 196], pose: 'run', look: 'boy', height: 90 });
        person(d, { at: [120, 196], pose: 'run', look: 'girl', height: 90 });
        person(d, { at: [180, 196], pose: 'stand', look: 'boy', height: 90, rotate: 80, start: 0.8 });
        lab(d, [235, 150], b('fell, cried', 'गिरा, रोया'), { size: 14, role: 'accent' });
        ground(d);
      },
      ['race'],
    ),
    step(
      'help',
      b(
        'The others stopped and came back. They helped him up and wiped his tears.',
        'बाकी धावक रुके और लौट आए। उन्होंने उसे उठाया और उसके आँसू पोंछे।',
      ),
      d => {
        person(d, { at: [90, 196], pose: 'hold', look: 'girl', height: 100 });
        person(d, { at: [160, 196], pose: 'hold', look: 'boy', height: 100 });
        person(d, { at: [230, 196], pose: 'stand', look: 'boy', height: 80, facing: 'left' });
        arrow(d, [230, 60], [230, 90], { role: 'accent', stroke: 3 });
        lab(d, [160, 40], b('help', 'सहायता'), { size: 17, role: 'primary' });
        ground(d);
      },
    ),
    step(
      'together',
      b(
        'They held hands and ran to the end line together. All got gold medals.',
        'उन्होंने हाथ पकड़े और साथ मिलकर अंतिम रेखा तक दौड़े। सबको स्वर्ण पदक मिला।',
      ),
      d => {
        front(d, { at: [70, 196], pose: 'stand', height: 95 });
        front(d, { at: [135, 196], pose: 'stand', height: 95 });
        front(d, { at: [200, 196], pose: 'stand', height: 95 });
        front(d, { at: [265, 196], pose: 'stand', height: 95 });
        d.after(0.6);
        glyph(d, medal, { at: [160, 60], size: 28 });
        lab(d, [160, 215], b('friendship', 'मित्रता'), { size: 14, role: 'primary' });
        ground(d);
      },
      ['medal'],
      {
        question: b('How did the race end?', 'दौड़ का अंत कैसे हुआ?'),
        options: [b('all finished together, all got gold', 'सब साथ पहुँचे, सबको स्वर्ण मिला'), b('the fastest won alone', 'सबसे तेज़ अकेला जीता'), b('the race was stopped', 'दौड़ रोक दी गई')],
        answer: 0,
        why: b('Friendship won that day.', 'उस दिन मित्रता की जीत हुई।'),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  subject: 'hindi',
  number: 2,
  topicId: 'class6.hindi.2',
  title: { en: 'Goal', hi: 'गोल' },
  sections: [
    { id: 'memoir', title: b('The memoir', 'संस्मरण'), ref: '2' },
    { id: 'language', title: b('Language', 'भाषा की बातें'), ref: '2' },
    { id: 'game', title: b('Dandi or Gotha', 'डाँडी या गोथा'), ref: '2' },
    { id: 'reading', title: b('For reading', 'पढ़ने के लिए'), ref: '2' },
  ],
  lessons: [intro, match, revenge, rise, secret, pairs, emphasis, dandi, race],
};

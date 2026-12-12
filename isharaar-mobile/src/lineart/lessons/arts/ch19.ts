/**
 * Class 6 Arts, chapter 19: Stories of Shadows and Puppets (छाया और कठपुतलियों की कहानियाँ). Book: Class_6_Books/Arts/fhkr119.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch19-`. Test: __tests__/lineart/arts/chapter19.test.ts.
 */
import { animal, arc, front, thing } from '@/lineart/gen/figures';
import { arrow, badge, bubble, c, cutout, face, fingerCup, lbl, rodPuppet, sock, torch } from '@/lineart/gen/arts/ch19-22-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The hand puppets of three states (book: "भारत में हाथों की पुतलियाँ"). */
export const HAND_PUPPETS = [
  { en: 'Sakhi Kundhei', hi: 'सखी कुन्ढेई', stateEn: 'Odisha', stateHi: 'ओडिशा', madeEn: 'paper pulp, wood or cloth', madeHi: 'कागज की लुगदी, लकड़ी या कपड़ा' },
  { en: 'Pavakathakali', hi: 'पावकथकली', stateEn: 'Kerala', stateHi: 'केरल', madeEn: 'wood', madeHi: 'लकड़ी' },
  { en: 'Putul Nach', hi: 'पुत्तुल नाच', stateEn: 'Bengal', stateHi: 'बंगाल', madeEn: 'clay', madeHi: 'चिकनी मिट्टी' },
] as const;

/** The shadow puppets of three states (book: "भारत में छड़ और छाया कठपुतलियाँ"). */
export const SHADOW_PUPPETS = [
  { en: 'Tholu Bommalata', hi: 'तोलू बोम्मालट्टा', stateEn: 'Andhra Pradesh and Telangana', stateHi: 'आंध्र प्रदेश और तेलंगाना' },
  { en: 'Togalu Gombeyatta', hi: 'तोगलु गोम्बयेट्टा', stateEn: 'Karnataka', stateHi: 'कर्नाटक' },
  { en: 'Ravana Chhaya', hi: 'रावण छाया', stateEn: 'Odisha', stateHi: 'ओडिशा' },
] as const;

/** Numbers the book gives. */
export const FACTS = { rodMinInches: 6, groupMin: 5, groupMax: 6, charactersMin: 3, charactersMax: 4, stickYears: 3000, shadowYears: 2000 };

const whatIs: Lesson = {
  id: 'arts-ch19-what-is-puppetry',
  section: 'puppets',
  title: c('What is puppet art?', 'पुतली कला क्या है?'),
  steps: [
    step(
      'play',
      c('We all played with toys and made up stories. Puppet play is just like that.', 'हम सबने खिलौनों से खेलकर कहानियाँ बनाई हैं। पुतली का खेल भी ऐसा ही है।'),
      d => {
        thing(d, 'ball', { at: [70, 150], size: 22 });
        thing(d, 'house', { at: [160, 170], size: 34, start: 0.6 });
        thing(d, 'kite', { at: [250, 90], size: 26, start: 1.2 });
        lbl(d, [160, 40], 'toys and stories', 'खिलौने और कहानियाँ', { at: 1.8, size: 18 });
      },
      ['puppet', 'alive'],
    ),
    step(
      'art',
      c('Puppet art uses lifeless figures or pictures. The puppeteer moves them with hands, strings or rods.', 'पुतली कला में निर्जीव आकृतियाँ या चित्र चलते हैं। कलाकार उन्हें हाथ, डोरी या छड़ से चलाता है।'),
      d => {
        d.line([40, 190], [280, 190], { role: 'grid' });
        front(d, { at: [80, 190], pose: 'armsUp', height: 100 });
        d.line([185, 52], [215, 52], { role: 'accent', stroke: 4, at: 0.8 });
        d.line([200, 52], [200, 96], { role: 'accent', dash: true, at: 1 });
        cutout(d, [200, 150], 1.3, { at: 1, role: 'primary' });
        lbl(d, [200, 214], 'puppet', 'पुतली', { at: 1.8, size: 16 });
        lbl(d, [80, 214], 'puppeteer', 'पुतली कलाकार', { at: 1.8, size: 14 });
      },
      ['puppet', 'show'],
      {
        question: c('Who moves the puppet?', 'पुतली को कौन चलाता है?'),
        options: [c('The puppeteer', 'पुतली कलाकार'), c('The puppet itself', 'पुतली खुद')],
        answer: 0,
        why: c('A puppet is lifeless. The puppeteer moves it.', 'पुतली निर्जीव होती है। कलाकार उसे चलाता है।'),
      },
    ),
  ],
};

const finger: Lesson = {
  id: 'arts-ch19-finger-puppets',
  section: 'puppets',
  title: c('Finger puppets', 'अँगुली की पुतलियाँ'),
  steps: [
    step(
      'start',
      c('The easiest start is your hand. Draw simple faces on it and talk to them.', 'सबसे आसान शुरुआत आपका हाथ है। उस पर सरल चेहरे बनाओ और बात करो।'),
      d => {
        d.rect([112, 150], [188, 200]);
        d.rect([114, 100], [130, 150], { at: 0.2 });
        d.rect([136, 88], [152, 150], { at: 0.3 });
        d.rect([158, 100], [174, 150], { at: 0.4 });
        d.line([188, 170], [208, 150], { at: 0.5, stroke: 5 });
        face(d, [122, 86], 10, 'happy', { at: 0.8, role: 'primary' });
        face(d, [144, 74], 10, 'calm', { at: 1.2, role: 'primary' });
        face(d, [166, 86], 10, 'sad', { at: 1.6, role: 'primary' });
        lbl(d, [160, 222], 'your hand', 'आपका हाथ', { at: 2, size: 14 });
      },
      ['hand', 'puppet'],
    ),
    step(
      'cup',
      c('Fold paper into a cup. Cut it and glue it. Wear it on your finger.', 'कागज मोड़कर कप बनाओ। कैंची से काटो और गोंद से चिपकाओ। उसे अँगुली पर पहनो।'),
      d => {
        d.rect([50, 150], [100, 190], { role: 'accent' });
        badge(d, [75, 130], 1, { at: 0.2 });
        d.poly([[160, 190], [200, 190], [194, 130], [166, 130]], { at: 1 });
        badge(d, [180, 110], 2, { at: 1 });
        fingerCup(d, [250, 190], 1, { at: 2 });
        d.line([250, 190], [250, 100], { role: 'accent', stroke: 5, at: 2.2 });
        badge(d, [250, 78], 3, { at: 2.2 });
        arrow(d, [105, 170], [155, 160], { role: 'grid', at: 0.8 });
      },
      ['puppet', 'glue'],
    ),
    step(
      'face',
      c('Draw a face, hands and feet on the cup. Give your character a name.', 'कप पर चेहरा, हाथ और पैर बनाओ। अपने पात्र को नाम दो।'),
      d => {
        fingerCup(d, [160, 200], 2.2);
        face(d, [160, 110], 16, 'happy', { at: 0.6, role: 'primary' });
        d.line([135, 150], [110, 170], { at: 1.2 });
        d.line([185, 150], [210, 170], { at: 1.2 });
        d.line([150, 200], [145, 214], { at: 1.5 });
        d.line([170, 200], [175, 214], { at: 1.5 });
        lbl(d, [160, 40], 'give it a name', 'इसे नाम दो', { at: 2, size: 18 });
      },
      ['character', 'puppet'],
    ),
    step(
      'legs',
      c('Use your own fingers as the puppet legs. Now it can walk!', 'अपनी अँगुलियों को पुतली के पैर बनाओ। अब वह चल सकती है!'),
      d => {
        d.line([40, 190], [280, 190], { role: 'grid' });
        fingerCup(d, [110, 130], 1.4, { at: 0.2 });
        face(d, [110, 100], 11, 'happy', { at: 0.4, role: 'primary' });
        d.line([102, 130], [96, 190], { role: 'accent', stroke: 5, at: 0.8 });
        d.line([118, 130], [124, 190], { role: 'accent', stroke: 5, at: 0.8 });
        d.line([102, 130], [96, 190], { role: 'accent', stroke: 5, at: 1.6, move: { at: 1.6, dur: 1, translate: [90, 0] } });
        lbl(d, [200, 60], 'fingers = legs', 'अँगुलियाँ = पैर', { at: 1.2, size: 16 });
      },
      ['puppet', 'hand'],
    ),
  ],
};

const sockLesson: Lesson = {
  id: 'arts-ch19-sock-puppets',
  section: 'puppets',
  title: c('Sock and glove puppets', 'मोजे और दस्ताने की पुतलियाँ'),
  steps: [
    step(
      'wear',
      c('Take any sock from home. Wear it on your hand until it fits fully.', 'घर का कोई भी मोजा लो। उसे हाथ में पूरा आने तक पहनो।'),
      d => {
        sock(d, [90, 190], 1.6, { at: 0.2 });
        badge(d, [90, 56], 1, { at: 0.6 });
        arrow(d, [140, 150], [180, 150], { role: 'grid', at: 1 });
        sock(d, [230, 190], 1.6, { at: 1.4, role: 'primary' });
      },
      ['socks', 'glove'],
    ),
    step(
      'band',
      c('Tie a soft thing or a rubber band round the four fingers. Keep the thumb apart.', 'चारों अँगुलियों को लचीली वस्तु या रबर बैंड से बाँधो। अँगूठा अलग रखो।'),
      d => {
        sock(d, [130, 195], 1.8);
        d.line([100, 140], [160, 140], { role: 'accent', stroke: 6, at: 0.6 });
        lbl(d, [235, 140], 'rubber band', 'रबर बैंड', { at: 1, size: 14 });
        arrow(d, [200, 140], [165, 140], { role: 'accent', at: 1 });
        d.line([166, 175], [192, 158], { role: 'accent', stroke: 5, at: 1.4 });
        lbl(d, [240, 185], 'thumb apart', 'अँगूठा अलग', { at: 1.6, size: 14 });
      },
      ['socks', 'hand'],
    ),
    step(
      'decorate',
      c('Add eyes, tongue, hair, nose and other pictures. Cut the mouth open if you like.', 'आँख, जीभ, बाल, नाक और दूसरे चित्र जोड़ो। चाहो तो मुँह काटकर खोलो।'),
      d => {
        sock(d, [160, 200], 2.2);
        d.line([148, 46], [144, 32], { at: 0.6 });
        d.line([160, 44], [160, 30], { at: 0.8 });
        d.line([172, 46], [176, 32], { at: 1 });
        d.path([[158, 150], [160, 160], [163, 150]], { role: 'accent', at: 1.4 });
        lbl(d, [235, 40], 'hair', 'बाल', { at: 1, size: 14 });
        lbl(d, [262, 160], 'tongue', 'जीभ', { at: 1.6, size: 14 });
      },
      ['socks', 'puppet'],
    ),
    step(
      'two',
      c('Make two puppets. Give each a name and a mood: happy, angry or sad. Let them talk.', 'दो पुतलियाँ बनाओ। हर एक को नाम और भाव दो: खुश, गुस्सा या दुखी। उनसे बात कराओ।'),
      d => {
        sock(d, [90, 200], 1.5);
        sock(d, [230, 200], 1.5, { at: 0.6 });
        d.line([212, 106], [224, 112], { at: 0.8 });
        d.line([248, 106], [236, 112], { at: 0.8 });
        bubble(d, [90, 50], 90, 30, [95, 85], { at: 1.2 });
        bubble(d, [230, 50], 90, 30, [225, 85], { at: 1.8 });
        lbl(d, [90, 55], 'Hello!', 'नमस्ते!', { at: 1.4, size: 14 });
        lbl(d, [230, 55], 'Go away!', 'जाओ!', { at: 2, size: 14 });
      },
      ['dialogue', 'character'],
      {
        question: c('What do you decide for each puppet?', 'हर पुतली के लिए क्या तय करना है?'),
        options: [c('A name and a mood', 'नाम और भाव'), c('Only its colour', 'केवल उसका रंग')],
        answer: 0,
        why: c('Each puppet needs a name and a mood.', 'हर पुतली का नाम और भाव तय करना है।'),
      },
    ),
  ],
};

const showTime: Lesson = {
  id: 'arts-ch19-puppet-talk',
  section: 'puppets',
  title: c('Puppets that talk', 'बात करती पुतलियाँ'),
  steps: [
    step(
      'script',
      c('A script has three parts. Make sure there is a problem the two puppets can talk about.', 'आलेख (स्क्रिप्ट) के तीन भाग होते हैं। उसमें ऐसी समस्या रखो जिस पर दोनों पुतलियाँ बात करें।'),
      d => {
        d.rect([60, 70], [110, 130]);
        d.rect([135, 70], [185, 130], { at: 0.6 });
        d.rect([210, 70], [260, 130], { at: 1.2 });
        lbl(d, [85, 106], '1', '1', { at: 0.4, size: 22 });
        lbl(d, [160, 106], '2', '2', { at: 1, size: 22 });
        lbl(d, [235, 106], '3', '3', { at: 1.6, size: 22 });
        lbl(d, [160, 175], 'a problem to talk about', 'बात करने के लिए एक समस्या', { at: 2, size: 15 });
      },
      ['script', 'problem'],
    ),
    step(
      'show',
      c('Show your puppets in class or to your family. You are now a skilled puppeteer!', 'अपनी पुतलियाँ कक्षा या परिवार को दिखाओ। अब आप कुशल पुतली कलाकार हो!'),
      d => {
        d.rect([90, 120], [230, 200], { role: 'accent' });
        sock(d, [130, 120], 0.9, { at: 0.5 });
        sock(d, [190, 120], 0.9, { at: 1 });
        for (let i = 0; i < 5; i += 1) {
          d.circle([70 + i * 45, 224], 9, { at: 1.4 + i * 0.2 });
        }
        lbl(d, [160, 40], 'show time!', 'प्रदर्शन का समय!', { at: 1.2, size: 20 });
      },
      ['show', 'puppet'],
    ),
  ],
};

const handIndia: Lesson = {
  id: 'arts-ch19-hand-puppets-india',
  section: 'india-hand',
  title: c('Hand puppets in India', 'भारत में हाथों की पुतलियाँ'),
  steps: [
    step(
      'sakhi',
      c('Sakhi Kundhei, Odisha. Bright, smiling puppets of paper pulp, wood or cloth. They love song and dance.', 'सखी कुन्ढेई, ओडिशा। कागज की लुगदी, लकड़ी या कपड़े की हँसमुख पुतलियाँ। उन्हें नाच-गाना पसंद है।'),
      d => {
        cutout(d, [160, 190], 2, { role: 'accent' });
        face(d, [160, 98], 22, 'happy', { at: 0.6, role: 'primary' });
        lbl(d, [160, 40], 'Odisha', 'ओडिशा', { at: 1, size: 22 });
        d.path([[240, 100], [240, 70], [252, 66], [252, 96]], { at: 1.4 });
        d.circle([236, 100], 6, { at: 1.4, fill: 'ink' });
      },
      ['puppet', 'odisha', 'cheerful'],
    ),
    step(
      'pava',
      c('Pavakathakali, Kerala. Wooden puppets with heavy costumes and jewels. Stories come from the Ramayana and Mahabharata.', 'पावकथकली, केरल। लकड़ी की पुतलियाँ, भारी वेशभूषा और गहनों वाली। कथाएँ रामायण और महाभारत की।'),
      d => {
        cutout(d, [160, 195], 2, { role: 'accent' });
        d.poly([[142, 80], [150, 58], [160, 72], [170, 58], [178, 80]], { at: 0.8 });
        d.path([[135, 170], [145, 180], [155, 170], [165, 180], [175, 170], [185, 180]], { at: 1.2 });
        lbl(d, [160, 40], 'Kerala', 'केरल', { at: 1, size: 22 });
        lbl(d, [235, 66], 'crown', 'मुकुट', { at: 1.4, size: 14 });
      },
      ['puppet', 'dress'],
    ),
    step(
      'putul',
      c('Putul Nach, Bengal. Made of clay. They tell Krishna and Radha stories and news of today.', 'पुत्तुल नाच, बंगाल। चिकनी मिट्टी की बनी। कृष्ण-राधा की कथाएँ और आज की घटनाएँ सुनाती हैं।'),
      d => {
        cutout(d, [160, 195], 2, { role: 'accent' });
        lbl(d, [160, 40], 'Bengal', 'बंगाल', { at: 1, size: 22 });
        lbl(d, [160, 222], 'clay', 'चिकनी मिट्टी', { at: 1.4, size: 16 });
      },
      ['puppet', 'character'],
      {
        question: c('Which puppets are made of clay?', 'कौन-सी पुतलियाँ मिट्टी की बनती हैं?'),
        options: [c('Putul Nach', 'पुत्तुल नाच'), c('Pavakathakali', 'पावकथकली'), c('Sakhi Kundhei', 'सखी कुन्ढेई')],
        answer: 0,
        why: c('Putul Nach puppets of Bengal are made of clay.', 'बंगाल की पुत्तुल नाच पुतलियाँ मिट्टी की होती हैं।'),
      },
    ),
    step(
      'rhythm',
      c('The puppeteer claps with one hand for rhythm and moves the puppet with the other.', 'कलाकार एक हाथ से ताली बजाकर लय देता है और दूसरे हाथ से पुतली चलाता है।'),
      d => {
        front(d, { at: [120, 200], pose: 'clap', height: 130 });
        cutout(d, [230, 150], 1.4, { at: 1, role: 'accent' });
        lbl(d, [230, 190], 'puppet', 'पुतली', { at: 1.6, size: 14 });
        lbl(d, [120, 222], 'clap = rhythm', 'ताली = लय', { at: 1.6, size: 14 });
      },
      ['hand', 'puppet'],
    ),
  ],
};

const rod: Lesson = {
  id: 'arts-ch19-rod-puppets',
  section: 'rod-shadow',
  title: c('Rod puppets', 'छड़ पुतलियाँ'),
  steps: [
    step(
      'group',
      c('Make groups of 5 or 6 children. Each group picks a story with 3 or 4 characters and writes a script.', 'पाँच या छह बच्चों के समूह बनाओ। हर समूह 3 या 4 पात्रों की कहानी चुनकर आलेख बनाए।'),
      d => {
        for (let i = 0; i < 5; i += 1) {
          d.circle([90 + i * 35, 120], 11, { at: i * 0.3 });
          d.line([90 + i * 35, 131], [90 + i * 35, 165], { at: i * 0.3 });
        }
        lbl(d, [160, 60], '5 or 6 children', '5 या 6 बच्चे', { at: 1.6, size: 18 });
        lbl(d, [160, 200], '3 or 4 characters', '3 या 4 पात्र', { at: 2, size: 18 });
      },
      ['team', 'script', 'character'],
    ),
    step(
      'draw',
      c('Draw each character, colour it and cut it out.', 'हर पात्र का चित्र बनाओ, रंग भरो और काट लो।'),
      d => {
        d.rect([50, 70], [110, 180], { dash: true, role: 'grid' });
        cutout(d, [80, 150], 1.1, { at: 0.4 });
        badge(d, [160, 76], 1, { at: 1 });
        cutout(d, [160, 160], 1.1, { at: 1.2, role: 'accent', fill: 'tint' });
        badge(d, [240, 76], 2, { at: 1.8 });
        cutout(d, [240, 160], 1.1, { at: 2, role: 'primary', fill: 'tint' });
      },
      ['picture', 'outline'],
    ),
    step(
      'stick',
      c('Find a stick at least 6 inches long: a twig, an ice-cream stick or hard card. Glue the picture on one end.', 'कम से कम 6 इंच लंबी छड़ ढूँढ़ो: टहनी, आइसक्रीम की छड़ या सख्त गत्ता। चित्र को एक सिरे पर चिपकाओ।'),
      d => {
        cutout(d, [130, 120], 1.4, { role: 'accent', fill: 'tint' });
        d.line([130, 120], [130, 205], { stroke: 5, at: 0.8 });
        d.line([200, 120], [200, 205], { role: 'grid', at: 1.2 });
        d.line([190, 120], [210, 120], { role: 'grid', at: 1.2 });
        d.line([190, 205], [210, 205], { role: 'grid', at: 1.2 });
        lbl(d, [250, 165], 'at least 6 inches', 'कम से कम 6 इंच', { at: 1.6, size: 13, anchor: 'middle' });
      },
      ['stick', 'glue'],
      {
        question: c('How long should the stick be?', 'छड़ कितनी लंबी होनी चाहिए?'),
        options: [c('At least 6 inches', 'कम से कम 6 इंच'), c('1 inch', '1 इंच'), c('3 inches', '3 इंच')],
        answer: 0,
        why: c('The book says the stick is 6 inches or longer.', 'पुस्तक के अनुसार छड़ 6 इंच या उससे लंबी हो।'),
      },
    ),
    step(
      'frame',
      c('Cut a card into a rectangle big enough for all your characters. This is the show frame. Add a background.', 'गत्ते को आयत में काटो, जिसमें सभी पात्र समा जाएँ। यह प्रदर्शन चौखट है। पीछे चित्र भी लगाओ।'),
      d => {
        d.rect([50, 60], [270, 170], { stroke: 4 });
        thing(d, 'tree', { at: [90, 168], size: 24 });
        rodPuppet(d, [160, 140], 0.9, { at: 1, role: 'accent' });
        rodPuppet(d, [220, 140], 0.9, { at: 1.4, role: 'primary' });
        lbl(d, [160, 198], 'show frame', 'प्रदर्शन चौखट', { at: 2, size: 16 });
      },
      ['picture', 'ready'],
    ),
  ],
};

const shadow: Lesson = {
  id: 'arts-ch19-shadow-puppets',
  section: 'rod-shadow',
  title: c('Shadow puppets', 'छाया पुतलियाँ'),
  steps: [
    step(
      'setup',
      c('Fix a white cloth on the card frame. Use one sharp light, a torch, from behind. Keep it still.', 'गत्ते की चौखट पर सफेद कपड़ा लगाओ। पीछे से एक तेज प्रकाश, टॉर्च, रखो। उसे स्थिर रखो।'),
      d => {
        torch(d, [90, 120], { role: 'accent' });
        d.line([95, 120], [200, 60], { role: 'glow', dash: true, at: 0.8 });
        d.line([95, 120], [200, 180], { role: 'glow', dash: true, at: 0.8 });
        d.rect([130, 100], [138, 140], { at: 1, fill: 'tint' });
        d.rect([220, 45], [228, 195], { at: 1.4, fill: 'tint' });
        d.line([224, 85], [224, 155], { stroke: 8, at: 2 });
        lbl(d, [60, 160], 'torch', 'टॉर्च', { at: 1, size: 14 });
        lbl(d, [134, 160], 'puppet', 'पुतली', { at: 1.4, size: 14 });
        lbl(d, [224, 215], 'white cloth', 'सफेद कपड़ा', { at: 1.8, size: 14 });
        lbl(d, [265, 120], 'shadow', 'छाया', { at: 2.2, size: 14 });
      },
      ['silhouette', 'puppet'],
    ),
    step(
      'shape',
      c('Only the outline shows in a shadow. Colour and face cannot be seen. The shape must show who the character is.', 'छाया में केवल बाहरी रूपरेखा दिखती है। रंग और चेहरा नहीं दिखते। आकृति से पात्र पहचान में आना चाहिए।'),
      d => {
        animal(d, 'elephant', { at: [90, 150], scale: 0.9, role: 'primary' });
        lbl(d, [90, 175], 'puppet', 'पुतली', { at: 0.6, size: 14 });
        d.rect([170, 50], [290, 190], { stroke: 4, at: 1 });
        d.poly(arc([225, 125], 34, 0, 360, 24, 22), { fill: 'ink', at: 1.4 });
        d.circle([262, 112], 14, { fill: 'ink', at: 1.4 });
        d.poly([[270, 118], [282, 140], [276, 143], [264, 124]], { fill: 'ink', at: 1.4 });
        d.rect([204, 138], [216, 168], { fill: 'ink', at: 1.4 });
        d.rect([238, 138], [250, 168], { fill: 'ink', at: 1.4 });
        lbl(d, [230, 210], 'shadow', 'छाया', { at: 1.8, size: 14 });
      },
      ['silhouette', 'outline'],
      {
        question: c('What shows in a shadow?', 'छाया में क्या दिखता है?'),
        options: [c('The outline shape', 'बाहरी रूपरेखा'), c('The colours', 'रंग'), c('The face details', 'चेहरे की बारीकियाँ')],
        answer: 0,
        why: c('Colour and face cannot be seen. Only the outline shows.', 'रंग और चेहरा नहीं दिखते। केवल रूपरेखा दिखती है।'),
      },
    ),
  ],
};

const shadowIndia: Lesson = {
  id: 'arts-ch19-shadow-puppets-india',
  section: 'rod-shadow',
  title: c('Shadow puppets in India', 'भारत में छाया पुतलियाँ'),
  steps: [
    step(
      'tholu',
      c('Tholu Bommalata, Andhra Pradesh and Telangana. Fine leather puppets, cut and painted with care. They can dance. Hanuman stories are loved.', 'तोलू बोम्मालट्टा, आंध्र प्रदेश और तेलंगाना। चमड़े की बारीक पुतलियाँ, ध्यान से कटी और रंगी हुई। हनुमान कथाएँ मनोरंजक हैं।'),
      d => {
        cutout(d, [160, 195], 2, { role: 'accent' });
        for (let i = 0; i < 4; i += 1) {
          d.circle([150 + (i % 2) * 20, 150 + Math.floor(i / 2) * 14], 3, { at: 0.8 + i * 0.2, fill: 'ink' });
        }
        lbl(d, [160, 38], 'Andhra Pradesh, Telangana', 'आंध्र प्रदेश, तेलंगाना', { at: 1.4, size: 15 });
      },
      ['leather', 'puppet', 'silhouette'],
    ),
    step(
      'togalu',
      c('Togalu Gombeyatta, Karnataka. Leather puppets with colours. The eyes are drawn from the side, looking to the front.', 'तोगलु गोम्बयेट्टा, कर्नाटक। चमड़े की रंगीन पुतलियाँ। आँखें बगल से बनी हैं, जो सामने देखती लगती हैं।'),
      d => {
        d.circle([160, 110], 40, { role: 'accent' });
        d.circle([172, 104], 7, { at: 0.8, fill: 'ink' });
        d.poly([[196, 112], [226, 120], [196, 130]], { at: 1.2 });
        arrow(d, [150, 62], [170, 98], { at: 1.6, role: 'primary' });
        lbl(d, [130, 55], 'eye', 'आँख', { at: 1.6, size: 14 });
        lbl(d, [160, 180], 'Karnataka', 'कर्नाटक', { at: 2, size: 20 });
      },
      ['leather', 'puppet'],
    ),
    step(
      'ravana',
      c('Ravana Chhaya, Odisha. Black and white puppets. They act the Ramayana. The Ravana puppet is one foot bigger than the others.', 'रावण छाया, ओडिशा। काली और सफेद पुतलियाँ। ये रामायण की कथा करती हैं। रावण की पुतली दूसरों से एक फुट बड़ी होती है।'),
      d => {
        cutout(d, [110, 195], 2.3, { role: 'ink', fill: 'tint' });
        d.poly([[90, 92], [100, 70], [110, 84], [120, 70], [130, 92]], { at: 0.8 });
        cutout(d, [225, 195], 1.5, { at: 1.4 });
        lbl(d, [110, 40], 'Ravana', 'रावण', { at: 1.8, size: 18 });
        lbl(d, [225, 40], 'others', 'अन्य', { at: 1.8, size: 18 });
        lbl(d, [160, 222], 'Odisha', 'ओडिशा', { at: 2.2, size: 16 });
      },
      ['odisha', 'puppet'],
      {
        question: c('Which puppet is a foot bigger than the others?', 'कौन-सी पुतली दूसरों से एक फुट बड़ी होती है?'),
        options: [c('Ravana', 'रावण'), c('Hanuman', 'हनुमान')],
        answer: 0,
        why: c('The Ravana puppet is usually one foot bigger.', 'रावण की पुतली आमतौर पर एक फुट बड़ी होती है।'),
      },
    ),
    step(
      'old',
      c('Puppets have been used in India for over 3000 years. Shadow puppets are over 2000 years old.', 'भारत में पुतलियाँ 3000 वर्ष से भी अधिक समय से हैं। छाया पुतली 2000 वर्ष से भी पुरानी है।'),
      d => {
        d.line([40, 140], [280, 140], { stroke: 4 });
        d.line([40, 140], [40, 128]);
        d.line([280, 140], [280, 128]);
        d.rect([40, 92], [280, 118], { role: 'accent', fill: 'tint', at: 0.6, dur: 1 });
        d.rect([140, 56], [280, 82], { role: 'primary', fill: 'tint', at: 1.4, dur: 1 });
        lbl(d, [160, 110], '3000 years', '3000 वर्ष', { at: 1.8, size: 14 });
        lbl(d, [210, 74], '2000 years', '2000 वर्ष', { at: 2.2, size: 14 });
        lbl(d, [40, 168], 'long ago', 'बहुत पहले', { at: 1, size: 13, anchor: 'start' });
        lbl(d, [280, 168], 'today', 'आज', { at: 1, size: 13, anchor: 'end' });
      },
      ['puppet', 'country'],
    ),
  ],
};

const voice: Lesson = {
  id: 'arts-ch19-voice',
  section: 'voice',
  title: c('Your voice for the puppet', 'पुतली के लिए आपकी आवाज़'),
  steps: [
    step(
      'who',
      c('Puppets do not talk. You speak for them. Make your voice go up and down to fit the character. This is voice modulation.', 'पुतलियाँ नहीं बोलतीं। आप उनके लिए बोलते हो। पात्र के अनुसार स्वर ऊँचा-नीचा करो। इसे स्वर का उतार-चढ़ाव कहते हैं।'),
      d => {
        d.path([[40, 130], [70, 100], [100, 160], [130, 90], [160, 170], [190, 100], [220, 150], [250, 110], [280, 130]], { role: 'primary', stroke: 4, dur: 2 });
        lbl(d, [160, 50], 'voice goes up and down', 'स्वर ऊपर-नीचे', { at: 1, size: 18 });
      },
      ['voice', 'fluctuate'],
    ),
    step(
      'mood',
      c('A happy character: speak in a happy, high voice. A scary tale: go slow and low to make it mysterious.', 'खुश पात्र: खुशी भरी ऊँची आवाज़। डरावनी कहानी: रहस्यमय बनाने के लिए धीमी आवाज़।'),
      d => {
        face(d, [90, 90], 30, 'happy', { role: 'primary' });
        face(d, [230, 90], 30, 'scared', { at: 0.8, role: 'primary' });
        lbl(d, [90, 160], 'high voice', 'ऊँची आवाज़', { at: 1.2, size: 16 });
        lbl(d, [230, 160], 'slow, low voice', 'धीमी आवाज़', { at: 1.6, size: 16 });
        d.path([[60, 190], [75, 175], [90, 195], [105, 175], [120, 190]], { at: 1.2 });
        d.line([195, 185], [265, 185], { at: 1.6 });
      },
      ['voice', 'tone', 'behaviour'],
      {
        question: c('How do you speak for a scary story?', 'डरावनी कहानी के लिए कैसे बोलोगे?'),
        options: [c('Slow and low', 'धीमी और नीची आवाज़'), c('Fast and loud', 'तेज और ऊँची आवाज़')],
        answer: 0,
        why: c('A slow, low voice makes it mysterious.', 'धीमी, नीची आवाज़ से रहस्य बनता है।'),
      },
    ),
    step(
      'old',
      c('Two puppets should sound different from each other and from you. An old man cannot have a high, strong voice.', 'दोनों पुतलियों की आवाज़ एक-दूसरे से और आपसे अलग हो। बूढ़े आदमी की आवाज़ ऊँची, दमदार नहीं हो सकती।'),
      d => {
        d.rect([50, 80], [110, 150]);
        d.rect([210, 80], [270, 150], { at: 0.6 });
        cutout(d, [80, 140], 0.8, { at: 0.3 });
        cutout(d, [240, 140], 0.8, { at: 0.9 });
        d.path([[50, 190], [70, 180], [90, 195], [110, 185]], { at: 1.4 });
        d.path([[200, 175], [215, 195], [230, 175], [245, 195], [260, 175], [275, 195]], { at: 1.8, role: 'primary' });
        lbl(d, [80, 222], 'old man', 'बूढ़ा आदमी', { at: 2, size: 14 });
        lbl(d, [240, 222], 'child', 'बच्चा', { at: 2, size: 14 });
      },
      ['voice', 'character'],
    ),
    step(
      'practise',
      c('Practise your script lines with your own puppets. Then get your audience ready and begin!', 'अपनी पुतलियों के साथ आलेख की पंक्तियों का अभ्यास करो। फिर दर्शकों को बुलाओ और शुरू करो!'),
      d => {
        sock(d, [100, 160], 1.1);
        bubble(d, [200, 90], 130, 36, [125, 120], { at: 0.8 });
        lbl(d, [200, 95], 'Have you eaten?', 'क्या आपने भोजन कर लिया?', { at: 1.2, size: 11 });
      },
      ['voice', 'ready'],
    ),
  ],
};

export const CHAPTER_19: Chapter = {
  subject: 'arts',
  number: 19,
  topicId: 'class6.arts.19',
  title: { en: 'Stories of Shadows and Puppets', hi: 'छाया और कठपुतलियों की कहानियाँ' },
  sections: [
    { id: 'puppets', title: c('Hand puppets', 'हाथ की पुतली'), ref: '19' },
    { id: 'india-hand', title: c('Puppets in India', 'भारत में पुतली'), ref: '19' },
    { id: 'rod-shadow', title: c('Rod and shadow puppets', 'छड़ी और छाया पुतली'), ref: '19' },
    { id: 'voice', title: c('Voice modulation', 'वाणी का उतार-चढ़ाव'), ref: '19' },
  ],
  lessons: [whatIs, finger, sockLesson, showTime, handIndia, rod, shadow, shadowIndia, voice],
};

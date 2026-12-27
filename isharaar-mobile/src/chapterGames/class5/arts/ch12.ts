/**
 * Chapter games for Class 5 Arts, chapter 12: Sounds and Instruments (ध्वनियाँ एवं वाद्ययंत्र). Book: Bansuri,
 * eebu112.pdf / ehbu112.pdf. Game ids start with `c5-arts-ch12-`. Test: __tests__/chapterGames/class5/arts/ch12.test.ts.
 * Instruments are named and sorted by look, parts and how they are played, never by their sound.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { BIRD_WHISTLE, choose, EKTARA, gly, num, RUDRAVEENA, SANTOOR_TOP } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { gl, KHARTAL } from '@/lineart/gen/arts/ch6to10-music';
import { EKTARA_STEPS, FAMILIES, INSTRUMENTS, RUDRAVEENA_FACTS, SANTOOR, STICK_INCHES, WIRE_INCHES } from '@/lineart/lessons/class5/arts/ch12';

const F = FAMILIES;
const by = (en: string) => {
  const i = INSTRUMENTS.find(x => x.name.en === en);
  if (!i) throw new Error(`unknown instrument ${en}`);
  return i;
};

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 12,
  topicId: 'class5.arts.12',
  games: [
    {
      id: 'c5-arts-ch12-quiz',
      kind: 'quiz',
      title: bi('Name the instrument', 'वाद्ययंत्र पहचानो'),
      intro: bi('Look at each instrument. Choose the answer.', 'हर वाद्ययंत्र देखो। उत्तर चुनो।'),
      rounds: [
        {
          question: bi('It has 2 big round resonators. What is it?', 'इसके 2 बड़े गोल तुंबे हैं। यह क्या है?'),
          ...choose(bi('Rudraveena', 'रुद्रवीणा'), [by('Santoor').name, by('Ektara').name], 0),
          why: bi('The rudraveena has a long tube and two big thumba.', 'रुद्रवीणा में लंबी डंडी और दो बड़े तुंबे होते हैं।'),
          scene: picture(d => gly(d, RUDRAVEENA, [160, 110], 130, { start: 0.2 })),
        },
        {
          question: bi('This box has many strings. It is played with mallets. What is it?', 'इस डिब्बे में बहुत से तार हैं। इसे डंडियों से बजाते हैं। यह क्या है?'),
          ...choose(by('Santoor').name, [by('Tabla').name, by('Sitar').name], 1),
          why: bi(`The santoor has about ${SANTOOR.strings} strings, struck with mizrab.`, `संतूर में लगभग ${SANTOOR.strings} तार होते हैं, जिन पर मिजराव से चोट करते हैं।`),
          scene: picture(d => gly(d, SANTOOR_TOP, [160, 120], 120, { start: 0.2 })),
        },
        {
          question: bi('Just one string, a stick and a shell. What is it?', 'सिर्फ़ एक तार, एक छड़ी और एक खोल। यह क्या है?'),
          ...choose(by('Ektara').name, [by('Veena').name, by('Shehnai').name], 2),
          why: bi('Ek means one and tara means string: ektara.', 'एक तार वाला वाद्य: इकतारा।'),
          scene: picture(d => gly(d, EKTARA, [160, 118], 90, { start: 0.2 })),
        },
        {
          question: bi('This clay bird is a musical instrument. How is it played?', 'मिट्टी की यह चिड़िया एक वाद्य है। इसे कैसे बजाते हैं?'),
          ...choose(bi('By blowing into it', 'फूँककर'), [bi('By plucking a string', 'तार छेड़कर'), bi('By hitting a skin', 'चमड़े पर थाप देकर')], 0),
          why: bi('It is a whistle. You blow into its tail.', 'यह सीटी है। इसकी पूँछ से फूँकते हैं।'),
          scene: picture(d => gly(d, BIRD_WHISTLE, [160, 110], 80, { start: 0.2 })),
        },
        {
          question: bi('Which family is this instrument in?', 'यह वाद्ययंत्र किस श्रेणी में है?'),
          ...choose(F.solid.name, [F.wind.name, F.string.name], 1),
          why: bi('Khartals are solid wooden pieces that strike each other: ghana vadya.', 'खड़ताल लकड़ी के ठोस टुकड़े हैं जो टकराते हैं: घन वाद्य।'),
          scene: picture(d => gl(d, KHARTAL, [160, 110], 60, { start: 0.2 })),
        },
        {
          question: bi('Which family is this instrument in?', 'यह वाद्ययंत्र किस श्रेणी में है?'),
          ...choose(F.percussion.name, [F.solid.name, F.wind.name], 2),
          why: bi('A tabla has skin on top that is hit: avanaddha vadya.', 'तबले के ऊपर चमड़ा है जिस पर थाप देते हैं: अवनद्ध वाद्य।'),
          scene: picture(d => thing(d, 'tabla', { at: [160, 110], size: 60, start: 0.2 })),
        },
      ],
    },
    {
      id: 'c5-arts-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: instruments', 'सही या गलत: वाद्ययंत्र'),
      rounds: [
        { statement: bi('Instruments are put into four families.', 'वाद्ययंत्र चार श्रेणियों में बँटे हैं।'), isTrue: true, why: bi('String, wind, percussion and solid.', 'तंत्री, सुषिर, अवनद्ध और घन।') },
        { statement: bi('The santoor usually has 10 strings.', 'संतूर में सामान्यतः 10 तार होते हैं।'), isTrue: false, why: bi(`It usually has ${SANTOOR.strings} strings.`, `इसमें सामान्यतः ${SANTOOR.strings} तार होते हैं।`) },
        { statement: bi('The santoor comes from Kashmir.', 'संतूर कश्मीर से आया है।'), isTrue: true, why: bi('It began in the Kashmir valley.', 'इसकी शुरुआत कश्मीर घाटी में हुई।') },
        { statement: bi('The rudraveena is played by blowing air into it.', 'रुद्रवीणा को फूँककर बजाते हैं।'), isTrue: false, why: bi('It is a string instrument. Its strings are plucked.', 'यह तंत्री वाद्य है। इसके तार छेड़े जाते हैं।') },
        { statement: bi('An ektara has only one string.', 'इकतारे में सिर्फ़ एक तार होता है।'), isTrue: true, why: bi('That is where the name comes from: ek (one) tara (string).', 'नाम यहीं से आया है: एक तार।') },
        { statement: bi('A clay bird whistle is a new instrument.', 'मिट्टी की पक्षी-सीटी एक नया वाद्य है।'), isTrue: false, why: bi('It is one of the oldest instruments in India.', 'यह भारत के सबसे पुराने वाद्यों में से एक है।') },
        { statement: bi('The shape of a santoor is a trapezoid.', 'संतूर का आकार समलंब चतुर्भुज है।'), isTrue: true, why: bi('Two parallel sides of different lengths.', 'अलग लंबाई की दो समांतर भुजाएँ।') },
      ],
    },
    {
      id: 'c5-arts-ch12-match',
      kind: 'match',
      title: bi('Match the instrument facts', 'वाद्ययंत्र की बातें मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each family to how it is played.', 'हर श्रेणी को उसके बजाने के तरीके से मिलाओ।'),
          pairs: (['string', 'wind', 'percussion', 'solid'] as const).map(f => ({ left: F[f].name, right: F[f].how })),
          why: bi('Pluck strings, blow air, hit skin, strike solids.', 'तार छेड़ो, हवा फूँको, चमड़े पर थाप दो, ठोस टकराओ।'),
        },
        {
          prompt: bi('Match each family to its Sanskrit name.', 'हर श्रेणी को उसके संस्कृत नाम से मिलाओ।'),
          pairs: [
            { left: bi('String', 'तंत्री'), right: F.string.vadya },
            { left: bi('Wind', 'वायु'), right: F.wind.vadya },
            { left: bi('Percussion', 'ताल'), right: F.percussion.vadya },
            { left: bi('Solid', 'ठोस'), right: F.solid.vadya },
          ],
          why: bi('Tata, sushira, avanaddha and ghana.', 'तत, सुषिर, अवनद्ध और घन।'),
        },
        {
          prompt: bi('Match each instrument to its family.', 'हर वाद्ययंत्र को उसकी श्रेणी से मिलाओ।'),
          pairs: [
            { left: by('Santoor').name, right: F.string.name },
            { left: by('Shehnai').name, right: F.wind.name },
            { left: by('Tabla').name, right: F.percussion.name },
            { left: by('Khartal').name, right: F.solid.name },
          ],
          why: bi('Santoor strings, shehnai blown, tabla skin, khartal solid wood.', 'संतूर तार, शहनाई फूँक, तबला चमड़ा, खड़ताल ठोस लकड़ी।'),
        },
        {
          prompt: bi('Match the santoor facts.', 'संतूर की बातें मिलाओ।'),
          pairs: [
            { left: bi('Strings', 'तार'), right: num(SANTOOR.strings) },
            { left: bi('Mallets', 'डंडियाँ'), right: SANTOOR.malletName },
            { left: bi('Old name', 'प्राचीन नाम'), right: SANTOOR.oldName },
            { left: bi('Shape', 'आकार'), right: SANTOOR.shape },
            { left: bi('Home', 'जन्मस्थान'), right: SANTOOR.from },
          ],
          why: bi('A trapezoid box from Kashmir with about 100 strings, struck with mizrab.', 'कश्मीर का समलंब डिब्बा, लगभग 100 तार, मिजराव से बजता है।'),
        },
        {
          prompt: bi('Match the instrument to what it is made of.', 'वाद्ययंत्र को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: by('Bird whistle').name, right: bi('Baked clay', 'पकी मिट्टी') },
            { left: by('Ektara').name, right: bi('Coconut shell and bamboo', 'नारियल खोल और बाँस') },
            { left: by('Santoor').name, right: bi('Walnut or maple wood', 'अखरोट या चिनार की लकड़ी') },
          ],
          why: bi('Each instrument uses its own materials.', 'हर वाद्य अपनी सामग्री से बनता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch12-order',
      kind: 'order',
      title: bi('Make an ektara in order', 'क्रम से इकतारा बनाओ'),
      rounds: [
        {
          prompt: bi('Put the ektara steps in order.', 'इकतारा बनाने के चरण क्रम में लगाओ।'),
          items: [...EKTARA_STEPS],
          why: bi('Shell, stick, paper, pegs, then the tight wire.', 'खोल, छड़ी, कागज़, खूँटी, फिर कसा हुआ तार।'),
        },
        {
          prompt: bi('Put the last steps in order.', 'आखिरी चरण क्रम में लगाओ।'),
          items: [EKTARA_STEPS[3] ?? bi('Fix the pegs', 'खूँटी लगाओ'), EKTARA_STEPS[4] ?? bi('Stretch the wire', 'तार खींचो'), bi('Pluck and adjust the wire', 'तार छेड़कर ठीक करो'), bi('Decorate it with paint', 'रंगों से सजाओ')],
          why: bi('First the pegs and wire, then fix the wire, then decorate.', 'पहले खूँटी और तार, फिर तार ठीक करो, फिर सजाओ।'),
        },
        {
          prompt: bi('Order by number of strings, fewest first.', 'तारों की संख्या के क्रम में लगाओ, सबसे कम पहले।'),
          items: [bi('Ektara: 1', 'इकतारा: 1'), bi('Sitar: about 20', 'सितार: लगभग 20'), bi('Santoor: about 100', 'संतूर: लगभग 100')],
          why: bi('The ektara has one string. The santoor has about a hundred.', 'इकतारे में एक तार, संतूर में लगभग सौ।'),
        },
        {
          prompt: bi('Order the length of the ektara materials, shortest first.', 'इकतारे की सामग्री लंबाई के क्रम में लगाओ, सबसे छोटी पहले।'),
          items: [bi('Wood peg', 'लकड़ी की खूँटी'), bi(`Bamboo stick: ${STICK_INCHES} inches`, `बाँस की छड़ी: ${STICK_INCHES} इंच`), bi(`Copper wire: ${WIRE_INCHES} inches`, `तांबे का तार: ${WIRE_INCHES} इंच`)],
          why: bi(`A small peg, a ${STICK_INCHES}-inch stick, a ${WIRE_INCHES}-inch wire.`, `छोटी खूँटी, ${STICK_INCHES} इंच छड़ी, ${WIRE_INCHES} इंच तार।`),
        },
        {
          prompt: bi('How is a clay bird whistle made and played?', 'मिट्टी की पक्षी-सीटी कैसे बनती और बजती है?'),
          items: [bi('Shape a bird from clay', 'मिट्टी से चिड़िया बनाओ'), bi('Bake it in a fire', 'उसे आग में पकाओ'), bi('Fill in some water', 'थोड़ा पानी भरो'), bi('Blow into the tail', 'पूँछ से फूँको')],
          why: bi('Clay is shaped, then baked. Then you add water and blow.', 'मिट्टी को आकार देकर पकाते हैं। फिर पानी भरकर फूँकते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch12-sort',
      kind: 'sort',
      title: bi('Sort the instruments', 'वाद्ययंत्र छाँटो'),
      rounds: [
        {
          prompt: bi('Does it have strings, or do you blow it?', 'इसमें तार हैं, या इसे फूँकते हैं?'),
          bins: [bi('String', 'तंत्री'), bi('Wind', 'सुषिर')],
          items: INSTRUMENTS.filter(i => i.family === 'string' || i.family === 'wind').map(i => ({ text: i.name, bin: i.family === 'string' ? 0 : 1 })),
          why: bi('Sitar, veena, santoor, ektara: strings. Flute, shehnai, whistle: blown.', 'सितार, वीणा, संतूर, इकतारा: तार। बाँसुरी, शहनाई, सीटी: फूँक।'),
        },
        {
          prompt: bi('Sort into the three families.', 'तीन श्रेणियों में छाँटो।'),
          bins: [bi('String', 'तंत्री'), bi('Percussion', 'अवनद्ध'), bi('Solid', 'घन')],
          items: [
            { text: by('Veena').name, bin: 0 },
            { text: by('Sitar').name, bin: 0 },
            { text: by('Tabla').name, bin: 1 },
            { text: by('Drum').name, bin: 1 },
            { text: by('Khartal').name, bin: 2 },
            { text: bi('Manjira', 'मंजीरा'), bin: 2 },
          ],
          why: bi('Strings are plucked, skins are hit, solid pieces strike.', 'तार छेड़े जाते हैं, चमड़े पर थाप, ठोस टुकड़े टकराते हैं।'),
        },
        {
          prompt: bi('Is it about the rudraveena or the santoor?', 'यह रुद्रवीणा के बारे में है या संतूर के?'),
          bins: [bi('Rudraveena', 'रुद्रवीणा'), by('Santoor').name],
          items: [
            { text: bi(`${RUDRAVEENA_FACTS.resonators} round thumba`, `${RUDRAVEENA_FACTS.resonators} गोल तुंबे`), bin: 0 },
            { text: RUDRAVEENA_FACTS.style, bin: 0 },
            { text: bi('Strings plucked', 'तार छेड़े जाते हैं'), bin: 0 },
            { text: SANTOOR.malletName, bin: 1 },
            { text: SANTOOR.from, bin: 1 },
            { text: SANTOOR.shape, bin: 1 },
          ],
          why: bi('Rudraveena: thumba, dhrupad. Santoor: mizrab, Kashmir, trapezoid.', 'रुद्रवीणा: तुंबे, ध्रुपद। संतूर: मिजराव, कश्मीर, समलंब।'),
        },
        {
          prompt: bi('Do you need it to make an ektara?', 'क्या इकतारा बनाने के लिए यह चाहिए?'),
          bins: [bi('Need it', 'चाहिए'), bi('Do not need it', 'नहीं चाहिए')],
          items: [
            { text: bi('Coconut shell', 'नारियल खोल'), bin: 0 },
            { text: bi('Bamboo stick', 'बाँस की छड़ी'), bin: 0 },
            { text: bi('Copper wire', 'तांबे का तार'), bin: 0 },
            { text: bi('Glue', 'गोंद'), bin: 0 },
            { text: bi('Drum skin', 'ढोल का चमड़ा'), bin: 1 },
            { text: bi('Clay', 'मिट्टी'), bin: 1 },
            { text: bi('Mallets', 'डंडियाँ'), bin: 1 },
          ],
          why: bi('An ektara uses a shell, a stick, a wire, pegs, paper, tape and glue.', 'इकतारे में खोल, छड़ी, तार, खूँटी, कागज़, टेप और गोंद लगते हैं।'),
        },
        {
          prompt: bi('What is it made from?', 'यह किससे बना है?'),
          bins: [bi('Wood or bamboo', 'लकड़ी या बाँस'), bi('Clay', 'मिट्टी')],
          items: [
            { text: by('Santoor').name, bin: 0 },
            { text: by('Flute').name, bin: 0 },
            { text: by('Khartal').name, bin: 0 },
            { text: by('Bird whistle').name, bin: 1 },
            { text: bi('Matka (clay pot)', 'मटका'), bin: 1 },
          ],
          why: bi('Santoor, flute and khartal are wood or bamboo. The whistle and matka are clay.', 'संतूर, बाँसुरी, खड़ताल लकड़ी या बाँस के हैं। सीटी और मटका मिट्टी के।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The santoor is played with two mallets called ___.', 'संतूर को ___ नाम की दो डंडियों से बजाते हैं।'), ...choose(SANTOOR.malletName, [RUDRAVEENA_FACTS.resonatorName, RUDRAVEENA_FACTS.style], 0), why: bi('The mallets are called mizrab.', 'डंडियों को मिजराव कहते हैं।') },
        { sentence: bi('The rudraveena is used for an old style called ___.', 'रुद्रवीणा ___ नाम की प्राचीन शैली में बजती है।'), ...choose(RUDRAVEENA_FACTS.style, [SANTOOR.malletName, bi('bhangra', 'भांगड़ा')], 1), why: bi('It is used mostly for dhrupad.', 'यह खासकर ध्रुपद में बजती है।') },
        { sentence: bi('Old Sanskrit books call the santoor ___.', 'प्राचीन संस्कृत ग्रंथ संतूर को ___ कहते हैं।'), ...choose(SANTOOR.oldName, [bi('Rudraveena', 'रुद्रवीणा'), bi('Ektara', 'इकतारा')], 2), why: bi('Shatatantri means a hundred strings.', 'शततंत्री का अर्थ है सौ तार।') },
        { sentence: bi('Instruments you blow into are ___ instruments.', 'फूँककर बजने वाले वाद्य ___ वाद्य हैं।'), ...choose(bi('wind', 'सुषिर'), [bi('string', 'तंत्री'), bi('solid', 'घन')], 0), why: bi('Wind (sushira) instruments are blown.', 'सुषिर वाद्य फूँके जाते हैं।') },
        { sentence: bi('Pandit ___ helped bring the santoor to classical music.', 'पंडित ___ ने संतूर को शास्त्रीय संगीत तक पहुँचाया।'), ...choose(bi('Shivkumar Sharma', 'शिवकुमार शर्मा'), [bi('Vallathol', 'वल्लथोल'), bi('Purandara Dasa', 'पुरंदर दास')], 1), why: bi('Pandit Shivkumar Sharma and Pandit Bhajan Sopori are santoor masters.', 'पं. शिवकुमार शर्मा और पं. भजन सोपोरी संतूर के महान वादक हैं।') },
        { sentence: bi('The ektara song Baadol Baaul is in ___.', 'इकतारा गीत ‘बादोल बाउल’ ___ भाषा में है।'), ...choose(bi('Bengali', 'बांग्ला'), [bi('Malayalam', 'मलयालम'), bi('Marathi', 'मराठी')], 2), why: bi('It is a Bengali song about the ektara and nature.', 'यह इकतारे और प्रकृति पर बांग्ला गीत है।') },
      ],
    },
  ],
};

/**
 * Chapter games for Class 3 Hindi, chapter 14: The Clever Farmer (किसान की होशियारी). Book: Veena, chve114.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch14-`. Test: __tests__/chapterGames/class3/hindi/ch14.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { bear, brinjal, canePlant, peaPod, potatoPlant, tomato, wheatPlant } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { FOOD, GRID_WORDS, IDIOMS, MARK_SENTENCES, MARKS, ROUNDS, VEG } from '@/lineart/lessons/class3/hindi/ch14';

const SOIL = 140;

/** One crop plant on a soil line, roots showing. */
const crop = (plant: typeof potatoPlant) =>
  picture(d => {
    d.line([16, SOIL], [304, SOIL], { role: 'ink', stroke: 2.5 });
    glyph(d, plant, { at: [160, SOIL], size: 70 });
  });

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 14,
  topicId: 'class3.hindi.14',
  games: [
    {
      id: 'c3-hindi-ch14-story-quiz',
      kind: 'quiz',
      title: bi('The farmer and the bear', 'किसान और भालू'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('What was the farmer doing when the bear came?', 'भालू आया तब किसान क्या कर रहा था?'),
          options: [bi('ploughing his field', 'खेत जोत रहा था'), bi('sleeping', 'सो रहा था'), bi('selling wheat', 'गेहूँ बेच रहा था')],
          answer: 0,
          why: bi('The story begins in the field.', 'कहानी खेत से शुरू होती है।'),
        },
        {
          question: bi('How did the farmer save himself?', 'किसान ने खुद को कैसे बचाया?'),
          options: [bi('he promised food from the crop', 'उपज में से खिलाने का वादा किया'), bi('he ran away', 'वह भाग गया'), bi('he hid in a tree', 'वह पेड़ पर छिप गया')],
          answer: 0,
          why: bi('He said: let the crop grow, I will feed you.', 'उसने कहा: उपज होने दो, जो कहोगे वही खिलाऊँगा।'),
          scene: picture(d => {
            glyph(d, bear, { at: [200, 196], size: 44, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What did the farmer sow first?', 'किसान ने पहली बार क्या बोया?'),
          options: [hi('आलू'), hi('गेहूँ'), hi('गन्ना')],
          answer: 0,
          why: bi('The bear wanted the top part, so the farmer sowed potatoes.', 'भालू ने ऊपर का माँगा, तो किसान ने आलू बोए।'),
          scene: crop(potatoPlant),
        },
        {
          question: bi('What did the bear get from the wheat?', 'गेहूँ की उपज में भालू को क्या मिला?'),
          options: [bi('roots', 'जड़ें'), bi('shiny wheat', 'चमकीले गेहूँ'), bi('leaves and wheat', 'पत्ते और गेहूँ')],
          answer: 0,
          why: bi('The bear had asked for the part below the ground.', 'भालू ने भूमि के नीचे की उपज माँगी थी।'),
          scene: crop(wheatPlant),
        },
        {
          question: bi('What did the farmer plant the last time?', 'आखिरी बार किसान ने क्या लगाया?'),
          options: [hi('गन्ना'), hi('आलू'), hi('मटर')],
          answer: 0,
          why: bi('Sugarcane: the sweet part is in the middle.', 'गन्ना: मीठा भाग बीच में होता है।'),
          scene: crop(canePlant),
        },
        {
          question: bi('How did the bear feel at the end?', 'अंत में भालू को कैसा लगा?'),
          options: [bi('its head was spinning', 'उसका सिर चकरा गया'), bi('very happy', 'बहुत खुश'), bi('full and sleepy', 'पेट भरा और नींद आई')],
          answer: 0,
          why: bi('It got only leaves and roots again.', 'उसे फिर से केवल पत्ते और जड़ें मिलीं।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { statement: bi('Potatoes grow under the ground.', 'आलू भूमि के नीचे उगते हैं।'), isTrue: true, why: bi('Above the ground there are only leaves.', 'भूमि के ऊपर केवल पत्ते होते हैं।') },
        { statement: bi('The bear got the shiny wheat.', 'चमकीले गेहूँ भालू को मिले।'), isTrue: false, why: bi('The farmer got the wheat; the bear got roots.', 'गेहूँ किसान को मिले, भालू को जड़ें।') },
        { statement: bi('The second time, the bear asked for the part below.', 'दूसरी बार भालू ने नीचे की उपज माँगी।'), isTrue: true, why: bi('Last time the potatoes had been below.', 'पिछली बार आलू नीचे थे।') },
        { statement: bi('From sugarcane, the bear got the sweet cane.', 'गन्ने में से भालू को मीठा गन्ना मिला।'), isTrue: false, why: bi('The bear got the top leaves and the roots.', 'भालू को ऊपर के पत्ते और जड़ें मिलीं।') },
        { statement: bi('A question ends with ?', 'प्रश्न के अंत में ? लगता है।'), isTrue: true, why: bi('? is the question mark.', '? प्रश्नवाचक चिह्न है।') },
        { statement: bi('Spinach is grown under the ground.', 'पालक भूमि के नीचे उगता है।'), isTrue: false, why: bi('We eat spinach leaves.', 'पालक के पत्ते खाते हैं।') },
      ],
    },
    {
      id: 'c3-hindi-ch14-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the crop with what the bear got.', 'फसल को भालू को मिली चीज़ से मिलाओ।'),
          pairs: ROUNDS.map(r => ({ left: hi(r.crop[1]), right: bi(r.bearGot[0], r.bearGot[1]) })),
        },
        {
          prompt: bi('Match the crop with what the farmer got.', 'फसल को किसान को मिली चीज़ से मिलाओ।'),
          pairs: ROUNDS.map(r => ({ left: hi(r.crop[1]), right: bi(r.farmerGot[0], `किसान: ${r.farmerGot[1]}`) })),
        },
        {
          prompt: bi('Match the mark with its name.', 'चिह्न को उसके नाम से मिलाओ।'),
          pairs: MARKS.map(([m, name]) => ({ left: hi(m), right: hi(name) })),
        },
        {
          prompt: bi('Who likes to eat what?', 'किसको क्या खाना अच्छा लगता है?'),
          pairs: FOOD.slice(0, 4).map(([who, , en, h]) => ({ left: hi(who), right: bi(en, h) })),
        },
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: [...IDIOMS.map(([i, en, h]) => ({ left: hi(i), right: bi(en.replace('to be so puzzled you cannot think', 'to be very puzzled'), h) })), { left: hi('खेत जोतना'), right: bi('to plough a field', 'हल चलाना') }],
        },
      ],
    },
    {
      id: 'c3-hindi-ch14-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Which part do we eat?', 'हम कौन-सा भाग खाते हैं?'),
          bins: [bi('under the ground', 'भूमि के नीचे'), bi('leaves', 'पत्ते')],
          items: [...VEG.under.map(([en, h]) => ({ text: bi(en, h), bin: 0 })), ...VEG.leaves.map(([en, h]) => ({ text: bi(en, h), bin: 1 }))],
        },
        {
          prompt: bi('Fruit or pod?', 'फल या फली?'),
          bins: [bi('fruit', 'फल'), bi('pod', 'फली')],
          items: [...VEG.fruit.map(([en, h]) => ({ text: bi(en, h), bin: 0 })), ...VEG.pods.map(([en, h]) => ({ text: bi(en, h), bin: 1 }))],
        },
        {
          prompt: bi('Which mark ends the sentence?', 'वाक्य के अंत में कौन-सा चिह्न?'),
          bins: [hi('।'), hi('?'), hi('!')],
          items: MARK_SENTENCES.map(([s, m]) => ({ text: hi(s), bin: m === '।' ? 0 : m === '?' ? 1 : 2 })),
        },
        {
          prompt: bi('Who got it?', 'किसे मिला?'),
          bins: [bi('farmer', 'किसान'), bi('bear', 'भालू')],
          items: [
            { text: bi('potatoes', 'आलू'), bin: 0 },
            { text: bi('shiny wheat', 'चमकीले गेहूँ'), bin: 0 },
            { text: bi('the sweet cane', 'मीठा गन्ना'), bin: 0 },
            { text: bi('potato leaves', 'आलू के पत्ते'), bin: 1 },
            { text: bi('wheat roots', 'गेहूँ की जड़ें'), bin: 1 },
            { text: bi('cane leaves', 'गन्ने के पत्ते'), bin: 1 },
          ],
        },
        {
          prompt: bi('Animal name in the grid, or not?', 'वर्ग में जानवर का नाम है या नहीं?'),
          bins: [bi('in the grid', 'वर्ग में है'), bi('not in it', 'वर्ग में नहीं')],
          items: [...GRID_WORDS.slice(0, 4).map(([w]) => ({ text: hi(w), bin: 0 })), { text: hi('भालू'), bin: 1 }, { text: hi('ऊँट'), bin: 1 }],
        },
      ],
    },
    {
      id: 'c3-hindi-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('A farmer was ploughing his ___.', 'एक किसान अपना ___ जोत रहा था।'),
          options: [hi('खेत'), hi('घर'), hi('बाग')],
          answer: 0,
          why: bi('A field is ploughed before sowing.', 'बोने से पहले खेत जोतते हैं।'),
        },
        {
          sentence: bi('The bear wanted to teach the farmer a ___.', 'भालू ने किसान को ___ पढ़ाने की सोची।'),
          options: [hi('पाठ'), hi('गीत'), hi('खेल')],
          answer: 0,
          why: bi('पाठ पढ़ाना means to teach someone a lesson.', 'पाठ पढ़ाना यानी सबक सिखाना।'),
        },
        {
          sentence: bi('In the end the bear’s ___ was spinning.', 'अंत में भालू का ___ चकरा गया।'),
          options: [hi('सिर'), hi('पैर'), hi('हाथ')],
          answer: 0,
          why: bi('सिर चकराना: to be very puzzled.', 'सिर चकराना: कुछ समझ न आना।'),
        },
        {
          sentence: bi('मुझे क्यों मारते हो ___', 'मुझे क्यों मारते हो ___'),
          options: [hi('?'), hi('।'), hi('!')],
          answer: 0,
          why: bi('It is a question.', 'यह प्रश्न है।'),
        },
        {
          sentence: bi('From the potatoes, the bear got only ___.', 'आलू की उपज में भालू को केवल ___ मिले।'),
          options: [hi('पत्ते'), hi('आलू'), hi('गन्ने')],
          answer: 0,
          why: bi('The potatoes were under the ground.', 'आलू भूमि के नीचे थे।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch14-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The crops, in the order they were sown.', 'फसलें, बोने के क्रम में।'),
          items: ROUNDS.map(r => bi(r.crop[0], r.crop[1])),
        },
        {
          prompt: bi('The story, in order.', 'कहानी, क्रम से।'),
          items: [bi('the farmer ploughs', 'किसान खेत जोतता है'), bi('the bear rushes at him', 'भालू झपटता है'), bi('the farmer makes a promise', 'किसान वादा करता है'), bi('the crops grow three times', 'तीन बार फसल होती है'), bi('the bear’s head spins', 'भालू का सिर चकराता है')],
        },
        {
          prompt: bi('A sugarcane plant, top to bottom.', 'गन्ने का पौधा, ऊपर से नीचे।'),
          items: [bi('leaves', 'पत्ते'), bi('cane', 'गन्ना'), bi('roots', 'जड़ें')],
        },
        {
          prompt: bi('What the bear got, in order.', 'भालू को क्रम से क्या मिला?'),
          items: ROUNDS.map(r => bi(r.bearGot[0], r.bearGot[1])),
        },
        {
          prompt: bi('Make the sentence.', 'वाक्य बनाओ।'),
          items: [hi('भालू'), hi('किसान'), hi('पर'), hi('झपटा।')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch14-picture-quiz',
      kind: 'quiz',
      title: bi('What do you see?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which animal is this?', 'यह कौन-सा जानवर है?'),
          options: [hi('भालू'), hi('गाय'), hi('बकरी')],
          answer: 0,
          why: bi('A big, heavy bear with round ears.', 'गोल कानों वाला भारी भालू।'),
          scene: picture(d => {
            glyph(d, bear, { at: [160, 196], size: 60, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('Which crop is this?', 'यह कौन-सी फसल है?'),
          options: [hi('गेहूँ'), hi('आलू'), hi('गन्ना')],
          answer: 0,
          why: bi('Grain heads on tall thin stalks.', 'पतले डंठलों पर अनाज की बालियाँ।'),
          scene: crop(wheatPlant),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('टमाटर'), hi('मूली'), hi('पालक')],
          answer: 0,
          why: bi('A round fruit with a green top.', 'हरे सिरे वाला गोल फल।'),
          scene: picture(d => {
            glyph(d, tomato, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('बैंगन'), hi('गाजर'), hi('आलू')],
          answer: 0,
          why: bi('A brinjal grows as a fruit on the plant.', 'बैंगन पौधे पर फल की तरह उगता है।'),
          scene: picture(d => {
            glyph(d, brinjal, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What is inside this pod?', 'इस फली में क्या है?'),
          options: [hi('मटर'), hi('शहद'), hi('दूध')],
          answer: 0,
          why: bi('Peas grow in a pod.', 'मटर फली में होती है।'),
          scene: picture(d => {
            glyph(d, peaPod, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What does this animal like to eat?', 'इस जानवर को क्या खाना अच्छा लगता है?'),
          options: [bi('milk, cream', 'दूध, मलाई'), bi('green chillies', 'हरी मिर्च'), bi('husk', 'भूसी')],
          answer: 0,
          why: bi('A cat likes milk and cream.', 'बिल्ली को दूध-मलाई पसंद है।'),
          scene: picture(d => {
            animal(d, 'cat', { at: [160, 196], scale: 1.6 });
            ground(d);
          }),
        },
      ],
    },
  ],
};

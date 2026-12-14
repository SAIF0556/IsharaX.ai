/**
 * Class 6 English, chapter 1: Fables and Folk Tales (दंतकथाएँ और लोककथाएँ). Book: Class_6_Books/English/fepr101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `english-ch1-`. Test: __tests__/lineart/english/chapter1.test.ts.
 *
 * Three pieces, in the book's order: the story "A Bottle of Dew", the poem "The Raven and the Fox" and the comic
 * "Rama to the Rescue", each with the words and grammar of its "Let us learn" pages.
 */
import { animal, front, ground, glyph, person, thing } from '@/lineart/gen/figures';
import { arrow, bubble, box, cap, coin, fox, limbTree, sound } from '@/lineart/gen/english/ch123-kit';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** Facts of the story that the pictures and the chapter test share. */
export const FACTS = { litres: 5, years: 6 } as const;

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

const dewWords: Lesson = {
  id: 'english-ch1-dew-words',
  section: 'dew',
  title: cap('Words of the story', 'कहानी के शब्द'),
  steps: [
    step(
      'worried',
      cap('worried: you feel troubled and think about a problem. Rama Natha\'s wife was worried about money.', 'worried (चिंतित): मन में परेशानी होती है। राम नाथ की पत्नी पैसे को लेकर चिंतित थी।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'stand', look: 'woman', height: 110 });
        thing(d, 'drop', { at: [135, 90], size: 7, start: 0.8 });
        thing(d, 'drop', { at: [66, 100], size: 7, start: 1.1 });
        d.text([225, 100], 'worried', { size: 22, at: 1.4, role: 'accent' });
        d.text([225, 130], '?', { size: 30, at: 1.8 });
      },
      ['problem'],
    ),
    step(
      'plantation',
      cap('plantation: a big field with rows and rows of plants. Rama Natha had a banana plantation.', 'plantation (बागान): खेत जिसमें पौधों की कई कतारें हों। राम नाथ का केले का बागान था।'),
      d => {
        [0, 1].forEach(r => [0, 1, 2, 3].forEach(c => thing(d, 'plant', { at: [75 + c * 55, 70 + r * 55], size: 17, start: (r * 4 + c) * 0.25 })));
        ground(d);
        d.text([160, 185], 'plantation', { size: 20, at: 2.4, role: 'accent' });
      },
      ['banana'],
    ),
    step(
      'sage',
      cap('sage: a wise old man who knows many things. Sage Mahipati came to the town.', 'sage (साधु): ज्ञानी बूढ़े व्यक्ति। साधु महीपति उस नगर में आए।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [235, 196], size: 40 });
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 110 });
        d.text([100, 42], 'sage', { size: 22, at: 0.8, role: 'accent' });
      },
      ['sage'],
      q(cap('A sage is ...', 'sage यानी ...'), [cap('a wise old man', 'ज्ञानी बूढ़े व्यक्ति'), cap('a banana plant', 'केले का पौधा'), cap('a market', 'बाज़ार')], 0, cap('A sage knows a lot and gives good advice.', 'साधु बहुत जानते हैं और अच्छी सलाह देते हैं।')),
    ),
    step(
      'surprise',
      cap('surprise: a feeling when something happens that you did not expect. Rama Natha was surprised.', 'surprise (आश्चर्य): जब कुछ अनचाहा हो जाए तो यह भाव होता है। राम नाथ हैरान हुआ।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'armsUp', look: 'adult', height: 110 });
        ['!', '!', '!'].forEach((t, i) => d.text([180 + i * 28, 90 - (i % 2) * 14], t, { size: 34, at: 0.8 + i * 0.3, role: 'accent' }));
        d.text([220, 150], 'surprise', { size: 22, at: 1.8 });
      },
      ['surprise'],
    ),
  ],
};

const dewIdea: Lesson = {
  id: 'english-ch1-dew-idea',
  section: 'dew',
  title: cap('Rama Natha and the potion', 'राम नाथ और जादुई औषधि'),
  steps: [
    step(
      'land',
      cap('Rama Natha got large land from his father. He did not look after it.', 'राम नाथ को पिता से बहुत ज़मीन मिली। वह उसकी देखभाल नहीं करता था।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'stand', look: 'adult', height: 110 });
        d.rect([165, 150], [290, 196], { dash: true, stroke: 2.5, at: 0.8 });
        d.text([228, 176], 'empty land', { size: 16, at: 1.4 });
      },
    ),
    step(
      'potion',
      cap('He believed in a magic potion. A drop of it can turn any object into gold.', 'वह एक जादुई औषधि (potion) पर विश्वास करता था। उसकी एक बूँद किसी भी चीज़ को सोना बना देती है।'),
      d => {
        thing(d, 'bottle', { at: [90, 95], size: 28 });
        d.text([90, 150], 'potion', { size: 18, at: 0.6 });
        arrow(d, [135, 95], [195, 95], { at: 1 });
        glyph(d, coin, { at: [240, 95], size: 24, start: 1.6 });
        d.text([240, 150], 'gold', { size: 18, at: 1.8, role: 'accent' });
      },
      ['magic', 'gold', 'bottle'],
      q(cap('What did Rama Natha believe in?', 'राम नाथ किस पर विश्वास करता था?'), [cap('a magic potion', 'जादुई औषधि'), cap('a flying horse', 'उड़ने वाला घोड़ा'), cap('a big market', 'बड़ा बाज़ार')], 0, cap('He believed a potion could make gold.', 'उसे लगता था कि औषधि से सोना बनता है।')),
    ),
    step(
      'wife',
      cap('His wife Madhumati was worried. He was spending a lot of money on the potion.', 'उसकी पत्नी मधुमती चिंतित थी। वह औषधि पर बहुत पैसा खर्च कर रहा था।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'stand', look: 'woman', height: 110 });
        thing(d, 'drop', { at: [128, 92], size: 7, start: 0.8 });
        thing(d, 'bag', { at: [225, 150], size: 28 });
        [0, 1, 2].forEach(i => glyph(d, coin, { at: [210 + i * 16, 100], size: 9, start: 1 + i * 0.3, move: { at: 1.4 + i * 0.3, dur: 0.6, translate: [0, 24] } }));
        d.text([95, 44], 'Madhumati', { size: 16, at: 0.5 });
      },
      ['wife'],
    ),
  ],
};

const dewPlan: Lesson = {
  id: 'english-ch1-dew-plan',
  section: 'dew',
  title: cap('What the sage said', 'साधु ने क्या कहा'),
  steps: [
    step(
      'plant',
      cap('The sage said: "Plant a banana plant and water it with your own hands."', 'साधु ने कहा: "केले का पौधा लगाओ और अपने हाथों से उसे पानी दो।"'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 110 });
        bubble(d, [215, 62], 'Plant a banana plant', [100, 96], { at: 0.8 });
        thing(d, 'plant', { at: [235, 150], size: 28, start: 1.6 });
      },
      ['sage', 'banana'],
    ),
    step(
      'dew',
      cap('In winter, dew forms on the leaves in the morning. dew: small drops of water on leaves.', 'सर्दी की सुबह पत्तों पर ओस (dew) की बूँदें जमती हैं। ओस पानी की छोटी बूँदें हैं।'),
      d => {
        thing(d, 'plant', { at: [140, 120], size: 45 });
        [0, 1, 2, 3].forEach(i => thing(d, 'drop', { at: [100 + i * 28, 70 + (i % 2) * 20], size: 7, start: 1 + i * 0.3 }));
        thing(d, 'sun', { at: [262, 52], size: 18, start: 0.5 });
        d.text([262, 100], 'morning', { size: 14, at: 0.8 });
        d.text([160, 196], 'dew', { size: 22, at: 2.4, role: 'accent' });
      },
      ['drop'],
    ),
    step(
      'bottle',
      cap(`Collect the dew in a bottle. When you have ${FACTS.litres} litres, bring it to me.`, `ओस को बोतल में जमा करो। जब ${FACTS.litres} लीटर हो जाए, मेरे पास लाओ।`),
      d => {
        thing(d, 'bottle', { at: [160, 105], size: 40 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [160, 40], size: 6, start: 0.8 + i * 0.5, move: { at: 1 + i * 0.5, dur: 0.5, translate: [0, 24] } }));
        d.text([160, 190], `${FACTS.litres} litres`, { size: 22, at: 2.2, role: 'accent' });
      },
      ['bottle', 'drop'],
      q(cap('How much dew did the sage ask for?', 'साधु ने कितनी ओस माँगी?'), [cap(`${FACTS.litres} litres`, `${FACTS.litres} लीटर`), cap('1 litre', '1 लीटर'), cap('50 litres', '50 लीटर')], 0, cap(`He asked for ${FACTS.litres} litres of dew.`, `उसने ${FACTS.litres} लीटर ओस माँगी।`)),
    ),
  ],
};

const dewYears: Lesson = {
  id: 'english-ch1-dew-years',
  section: 'dew',
  title: cap('Six years of work', 'छह साल की मेहनत'),
  steps: [
    step(
      'grow',
      cap(`Every year Rama Natha planted more plants. After ${FACTS.years} years he had a huge plantation.`, `हर साल राम नाथ ने और पौधे लगाए। ${FACTS.years} साल में बहुत बड़ा बागान बन गया।`),
      d => {
        ground(d);
        const groups: Array<[number, string, number]> = [[70, 'Year 1', 1], [160, 'Year 3', 3], [250, 'Year 6', 6]];
        groups.forEach(([x, label, n], g) => {
          for (let i = 0; i < n; i++) {
            thing(d, 'plant', { at: [x - 22 + (i % 3) * 22, 150 - Math.floor(i / 3) * 40], size: 11, start: g * 1 + i * 0.1 });
          }
          d.text([x, 188], label, { size: 16, at: g * 1 + 0.2 });
        });
      },
    ),
    step(
      'market',
      cap('Madhumati took the bananas to the market and sold them. She got a good price.', 'मधुमती केले बाज़ार ले गई और बेच दिए। उसे अच्छा दाम मिला।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'hold', look: 'woman', height: 110, holding: 'basket' });
        [0, 1, 2].forEach(i => thing(d, 'banana', { at: [190 + i * 30, 140], size: 12, start: 0.6 + i * 0.2 }));
        glyph(d, coin, { at: [250, 80], size: 14, start: 1.6 });
        d.text([205, 190], 'market', { size: 18, at: 1.2 });
      },
      ['market', 'banana', 'wife'],
      q(cap('Who sold the bananas in the market?', 'बाज़ार में केले किसने बेचे?'), [cap('Madhumati', 'मधुमती'), cap('The sage', 'साधु'), cap('Rama Natha', 'राम नाथ')], 0, cap('Madhumati sold the fruit.', 'मधुमती ने फल बेचे।')),
    ),
  ],
};

const dewTrick: Lesson = {
  id: 'english-ch1-dew-trick',
  section: 'dew',
  title: cap('The sage\'s trick', 'साधु की चाल'),
  steps: [
    step(
      'give',
      cap('Rama Natha took the bottle to the sage. The sage muttered something and said, "Try it out."', 'राम नाथ बोतल साधु के पास ले गया। साधु ने कुछ बुदबुदाया और कहा, "आज़माओ।"'),
      d => {
        ground(d);
        person(d, { at: [75, 196], pose: 'hold', look: 'adult', height: 105 });
        person(d, { at: [245, 196], pose: 'stand', look: 'adult', height: 105, facing: 'left' });
        thing(d, 'bottle', { at: [115, 115], size: 14, move: { at: 1, dur: 1.4, translate: [85, 0] } });
        d.text([75, 60], 'Rama Natha', { size: 14, at: 0.4 });
        d.text([245, 60], 'sage', { size: 14, at: 0.4 });
      },
      ['sage', 'bottle'],
    ),
    step(
      'nothing',
      cap('He sprinkled a few drops on a copper vessel. To his surprise, nothing happened!', 'उसने तांबे के बर्तन पर कुछ बूँदें छिड़कीं। हैरानी की बात, कुछ नहीं हुआ!'),
      d => {
        thing(d, 'pot', { at: [160, 140], size: 30 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [145 + i * 16, 50], size: 6, start: 0.4 + i * 0.3, move: { at: 0.8 + i * 0.3, dur: 0.6, translate: [0, 36] } }));
        d.text([160, 192], 'nothing happened', { size: 16, at: 2, role: 'accent' });
        d.text([240, 110], '?', { size: 34, at: 2.2 });
      },
      ['surprise'],
    ),
    step(
      'coins',
      cap('Madhumati opened a big box. Inside were gold coins!', 'मधुमती ने बड़ा बक्सा खोला। अंदर सोने के सिक्के थे!'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'hold', look: 'woman', height: 105 });
        d.rect([150, 150], [270, 196], { stroke: 3 });
        d.rect([150, 150], [270, 166], { stroke: 3, role: 'accent' });
        [0, 1, 2, 3].forEach(i => glyph(d, coin, { at: [172 + i * 26, 128 - (i % 2) * 10], size: 11, start: 0.8 + i * 0.25 }));
      },
      ['gold', 'wife'],
    ),
    step(
      'work',
      cap('The sage said: there is no magic potion. Your hard work created this wealth.', 'साधु ने कहा: कोई जादुई औषधि नहीं है। तुम्हारी कड़ी मेहनत से यह धन बना।'),
      d => {
        box(d, [62, 105], 'hard work', { w: 90 });
        arrow(d, [110, 105], [140, 105], { at: 0.6 });
        box(d, [185, 105], 'plantation', { w: 90 });
        arrow(d, [232, 105], [250, 105], { at: 1.2 });
        glyph(d, coin, { at: [272, 105], size: 14, start: 1.6 });
        d.text([160, 165], 'not magic!', { size: 22, at: 2, role: 'accent' });
      },
      ['hard', 'magic'],
      q(cap('What created the wealth?', 'धन किससे बना?'), [cap('hard work', 'कड़ी मेहनत'), cap('magic', 'जादू'), cap('luck', 'किस्मत')], 0, cap('Planting and selling bananas made the money.', 'केले उगाने और बेचने से पैसा मिला।')),
    ),
  ],
};

const dewOrder: Lesson = {
  id: 'english-ch1-dew-order',
  section: 'dew',
  title: cap('The story in order', 'कहानी क्रम में'),
  steps: [
    step(
      'order',
      cap('First the plants grow. Then he collects dew, fills a bottle, tries it, and finds gold coins.', 'पहले पौधे बड़े होते हैं। फिर ओस जमा होती है, बोतल भरती है, परीक्षा होती है और सिक्के मिलते हैं।'),
      d => {
        const items: Array<[string, () => void]> = [];
        ['plant', 'dew', 'bottle', 'try', 'coins'].forEach((word, i) => {
          const x = 50 + i * 54;
          d.rect([x - 23, 70], [x + 23, 150], { stroke: 2.5, at: i * 0.7 });
          d.text([x, 90], String(i + 1), { size: 18, at: i * 0.7 + 0.2, role: 'accent' });
          d.text([x, 140], word, { size: 12, at: i * 0.7 + 0.3 });
          items.push([word, () => undefined]);
        });
        thing(d, 'plant', { at: [50, 125], size: 12, start: 0.2 });
        thing(d, 'drop', { at: [104, 112], size: 8, start: 0.9 });
        thing(d, 'bottle', { at: [158, 112], size: 14, start: 1.6 });
        thing(d, 'pot', { at: [212, 112], size: 14, start: 2.3 });
        glyph(d, coin, { at: [266, 112], size: 12, start: 3 });
      },
      ['next', 'bottle'],
      q(cap('What comes just before "coins"?', '"coins" से ठीक पहले क्या आता है?'), [cap('try', 'आज़माना'), cap('plant', 'पौधा'), cap('dew', 'ओस')], 0, cap('He tried the water on the vessel and the sage showed the coins.', 'उसने बर्तन पर पानी आज़माया, फिर साधु ने सिक्के दिखाए।')),
    ),
    step(
      'change',
      cap('Before the sage: he looked for magic. After the sage: he planted and worked hard.', 'साधु से मिलने से पहले: वह जादू ढूँढता था। मिलने के बाद: उसने पौधे लगाए और मेहनत की।'),
      d => {
        d.text([95, 45], 'Before', { size: 20, at: 0, role: 'accent' });
        d.text([225, 45], 'After', { size: 20, at: 0.8, role: 'accent' });
        d.line([160, 35], [160, 190], { dash: true, stroke: 2, at: 0 });
        box(d, [95, 95], 'wanted magic', { w: 118, at: 0.3 });
        box(d, [95, 145], 'no work', { w: 118, at: 0.6 });
        box(d, [225, 95], 'planted trees', { w: 118, at: 1.1 });
        box(d, [225, 145], 'worked hard', { w: 118, at: 1.4 });
      },
      ['same'],
    ),
  ],
};

const dewHomophones: Lesson = {
  id: 'english-ch1-dew-homophones',
  section: 'dew',
  title: cap('Homophones', 'समध्वनि शब्द (homophones)'),
  steps: [
    step(
      'meaning',
      cap('Homophones sound the same but have different spelling and meaning. dew and due are homophones.', 'Homophones सुनने में एक जैसे होते हैं, पर वर्तनी और अर्थ अलग होते हैं। dew और due ऐसे ही हैं।'),
      d => {
        thing(d, 'drop', { at: [85, 90], size: 18 });
        d.text([85, 140], 'dew', { size: 24, at: 0.5 });
        d.text([85, 165], 'water drops', { size: 13, at: 0.6 });
        d.text([160, 100], '=', { size: 30, at: 1, role: 'accent' });
        d.text([160, 125], 'same sound', { size: 12, at: 1.1 });
        d.rect([205, 70], [265, 110], { stroke: 2.5, at: 1.2 });
        d.text([235, 96], 'Fri', { size: 16, at: 1.4 });
        d.text([235, 140], 'due', { size: 24, at: 1.5 });
        d.text([235, 165], 'on that day', { size: 13, at: 1.6 });
      },
      ['same'],
    ),
    step(
      'sun-son',
      cap('sun and son sound the same. The sun is in the sky. A son is a boy child.', 'sun और son एक जैसे सुनाई देते हैं। sun आकाश में होता है। son यानी बेटा।'),
      d => {
        thing(d, 'sun', { at: [80, 85], size: 26 });
        d.text([80, 140], 'sun', { size: 24, at: 0.6 });
        ground(d);
        person(d, { at: [235, 196], pose: 'stand', look: 'boy', height: 90 });
        d.text([235, 85], 'son', { size: 24, at: 1 });
        d.text([160, 100], '=', { size: 30, at: 1.2, role: 'accent' });
      },
      ['same'],
    ),
    step(
      'see-sea',
      cap('see and sea sound the same. You see with your eyes. The sea is a big water.', 'see और sea एक जैसे सुनाई देते हैं। see यानी देखना। sea यानी समुद्र।'),
      d => {
        glyph(d, p => { p.line([[-1, 0], [-0.4, -0.5], [0.4, -0.5], [1, 0], [0.4, 0.5], [-0.4, 0.5]], 'ink', 3, true); p.ring([0, 0], 0.3, 'accent', 3, true); }, { at: [80, 90], size: 30 });
        d.text([80, 140], 'see', { size: 24, at: 0.6 });
        thing(d, 'water', { at: [235, 95], size: 32 });
        d.text([235, 140], 'sea', { size: 24, at: 1 });
        d.text([160, 100], '=', { size: 30, at: 1.2, role: 'accent' });
      },
      ['same'],
      q(cap('Which word means the water of the sea?', 'समुद्र के लिए कौन-सा शब्द है?'), [cap('sea', 'sea'), cap('see', 'see')], 0, cap('sea is the big water; see is to look.', 'sea समुद्र है; see देखना है।')),
    ),
    step(
      'eight-ate',
      cap('eight and ate sound the same. "I ate eight bananas." The word ate shows eating in the past.', 'eight और ate एक जैसे सुनाई देते हैं। "I ate eight bananas." ate यानी खाया।'),
      d => {
        ground(d);
        person(d, { at: [85, 196], pose: 'eat', look: 'girl', height: 100 });
        d.text([85, 70], 'ate', { size: 24, at: 0.6 });
        d.text([225, 100], '8', { size: 54, at: 1, role: 'accent' });
        d.text([225, 140], 'eight', { size: 22, at: 1.2 });
        [0, 1].forEach(i => thing(d, 'banana', { at: [200 + i * 40, 175], size: 12, start: 1.4 + i * 0.2 }));
      },
      ['same'],
    ),
  ],
};

const dewConnectors: Lesson = {
  id: 'english-ch1-dew-connectors',
  section: 'dew',
  title: cap('because, before, as soon as', 'because, before, as soon as (जोड़ने वाले शब्द)'),
  steps: [
    step(
      'because',
      cap('because tells the reason (why). He did not try rock climbing because of his fear of heights.', 'because कारण बताता है (क्यों)। वह चढ़ाई नहीं करना चाहता था because ऊँचाई से डरता था।'),
      d => {
        box(d, [160, 60], 'He did not climb', { w: 170, at: 0 });
        arrow(d, [100, 145], [100, 85], { at: 0.8 });
        d.text([175, 123], 'because', { size: 22, at: 1.2, role: 'accent' });
        box(d, [160, 170], 'of his fear of heights', { w: 210, at: 1.6, size: 14 });
      },
    ),
    step(
      'before',
      cap('before tells the time (when). The children submitted their work before the deadline.', 'before समय बताता है (कब)। बच्चों ने समय-सीमा (deadline) से पहले काम जमा किया।'),
      d => {
        box(d, [90, 100], 'work given', { w: 110, at: 0 });
        arrow(d, [150, 100], [180, 100], { at: 0.6 });
        d.text([165, 70], 'before', { size: 20, at: 1, role: 'accent' });
        box(d, [235, 100], 'deadline', { w: 100, at: 1.2 });
        d.text([160, 160], 'first: work. then: deadline.', { size: 14, at: 1.8 });
      },
      ['before'],
    ),
    step(
      'as-soon-as',
      cap('as soon as means right at that moment. The bell rang and the children ran to the gate.', 'as soon as यानी उसी क्षण। घंटी बजी और बच्चे तुरंत गेट की ओर दौड़े।'),
      d => {
        ground(d);
        thing(d, 'bell', { at: [90, 70], size: 22 });
        sound(d, [112, 70], 0.4);
        person(d, { at: [160, 196], pose: 'run', look: 'boy', height: 95, start: 1 });
        person(d, { at: [225, 196], pose: 'run', look: 'girl', height: 95, start: 1.2 });
        d.text([200, 70], 'as soon as', { size: 18, at: 0.8, role: 'accent' });
      },
      ['next'],
      q(cap('Nitin was late ___ there was a traffic jam.', 'Nitin देर से आया ___ सड़क पर जाम था।'), [cap('because', 'because'), cap('before', 'before')], 0, cap('The traffic jam is the reason for being late.', 'जाम देर होने का कारण है।')),
    ),
  ],
};

const ravenWords: Lesson = {
  id: 'english-ch1-raven-words',
  section: 'raven',
  title: cap('Words of the poem', 'कविता के शब्द'),
  steps: [
    step(
      'perched',
      cap('The Raven perched upon a limb. perched: sat on a branch. limb: branch of a tree.', 'कौआ डाल पर बैठा था। perched यानी बैठा। limb यानी पेड़ की डाल।'),
      d => {
        limbTree(d, 60);
        animal(d, 'bird', { at: [140, 98], scale: 0.85, start: 0.8 });
        d.text([240, 70], 'perched', { size: 18, at: 1.2 });
        arrow(d, [240, 120], [215, 104], { at: 1.6 });
        d.text([240, 140], 'limb', { size: 18, at: 1.6, role: 'accent' });
      },
      ['birds'],
    ),
    step(
      'morsel',
      cap('The Raven held a morsel in his beak. morsel: a small piece of food.', 'कौए की चोंच में morsel था। morsel यानी भोजन का छोटा टुकड़ा।'),
      d => {
        animal(d, 'bird', { at: [100, 140], scale: 2.20 });
        thing(d, 'food', { at: [185, 100], size: 11, start: 0.8 });
        d.text([225, 150], 'morsel', { size: 20, at: 1.2, role: 'accent' });
        arrow(d, [210, 138], [190, 115], { at: 1.4 });
        d.text([150, 180], 'beak', { size: 18, at: 1.8 });
        arrow(d, [150, 166], [143, 112], { at: 2 });
      },
      ['birds'],
      q(cap('morsel means ...', 'morsel का अर्थ है ...'), [cap('a small piece of food', 'भोजन का छोटा टुकड़ा'), cap('a tree branch', 'पेड़ की डाल'), cap('a small forest', 'छोटा जंगल')], 0, cap('The Raven had a small piece of food.', 'कौए के पास भोजन का छोटा टुकड़ा था।')),
    ),
    step(
      'woods',
      cap('The birds live in the woods. woods: a small area of forest with trees of the same kind.', 'पक्षी woods में रहते हैं। woods यानी एक जैसे पेड़ों वाला छोटा जंगल।'),
      d => {
        [0, 1, 2].forEach(i => thing(d, 'tree', { at: [70 + i * 90, 190], size: 34, start: i * 0.4 }));
        d.text([160, 40], 'woods', { size: 22, at: 1.4, role: 'accent' });
      },
      ['tree'],
    ),
    step(
      'pride',
      cap('pride: a feeling that you are better than others. The Raven\'s pride was foolish.', 'pride (घमंड): यह सोचना कि मैं दूसरों से बेहतर हूँ। कौए का घमंड मूर्खता थी।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'handsOnHips', height: 115 });
        bubble(d, [225, 70], 'I am the best!', [135, 98], { at: 0.8 });
        d.text([225, 150], 'pride', { size: 22, at: 1.6, role: 'accent' });
      },
    ),
  ],
};

const ravenStory: Lesson = {
  id: 'english-ch1-raven-story',
  section: 'raven',
  title: cap('The poem as a story', 'कविता कहानी की तरह'),
  steps: [
    step(
      'meet',
      cap('Mr Raven sits on a limb with food in his beak. Reynard the Fox looks up at him.', 'कौआ डाल पर बैठा है, उसकी चोंच में भोजन है। लोमड़ी रेनार्ड ऊपर उसे देख रही है।'),
      d => {
        limbTree(d, 50);
        animal(d, 'bird', { at: [115, 98], scale: 0.85, start: 0.4 });
        thing(d, 'food', { at: [136, 81], size: 6, start: 0.6 });
        ground(d);
        glyph(d, fox, { at: [225, 176], size: 28, facing: 'left', start: 0.8, standing: true });
        d.text([225, 128], 'Fox', { size: 18, at: 1 });
        d.text([150, 45], 'Raven', { size: 18, at: 1.2 });
      },
      ['birds'],
    ),
    step(
      'praise',
      cap('The Fox says: "Sir Raven, you are a handsome bird." He wants the food.', 'लोमड़ी कहती है: "श्रीमान कौए, आप सुंदर पक्षी हैं।" उसे भोजन चाहिए।'),
      d => {
        limbTree(d, 50);
        animal(d, 'bird', { at: [115, 98], scale: 0.85 });
        thing(d, 'food', { at: [136, 81], size: 6 });
        ground(d);
        glyph(d, fox, { at: [225, 176], size: 28, facing: 'left', standing: true });
        bubble(d, [225, 122], 'You are handsome!', [228, 150], { at: 0.6, w: 150 });
      },
      ['birds'],
    ),
    step(
      'caw',
      cap('The Raven forgets his voice is a croak. He opens his beak to sing, and the food falls.', 'कौआ भूल जाता है कि उसकी आवाज़ बस काँव-काँव है। वह गाने को चोंच खोलता है और भोजन गिर जाता है।'),
      d => {
        limbTree(d, 50);
        animal(d, 'bird', { at: [115, 98], scale: 0.85 });
        sound(d, [138, 83], 0.4);
        thing(d, 'food', { at: [140, 92], size: 6, move: { at: 0.8, dur: 1.2, translate: [50, 85] } });
        ground(d);
        glyph(d, fox, { at: [225, 176], size: 28, facing: 'left', standing: true });
        d.text([215, 60], 'caw!', { size: 20, at: 0.6, role: 'accent' });
      },
      ['birds', 'drop'],
    ),
    step(
      'laugh',
      cap('"Ha-ha!" laughs the Fox, and takes the food. The Raven learns his lesson.', '"हा-हा!" लोमड़ी हँसती है और भोजन ले लेती है। कौए को सबक मिल गया।'),
      d => {
        ground(d);
        glyph(d, fox, { at: [110, 172], size: 28, standing: true });
        thing(d, 'food', { at: [152, 165], size: 8, start: 0.4 });
        bubble(d, [215, 70], 'Ha-ha!', [140, 120], { at: 0.6, w: 90 });
        animal(d, 'bird', { at: [250, 186], scale: 0.90, start: 0.8 });
      },
      ['thief'],
      q(cap('What did the Fox really want?', 'लोमड़ी असल में क्या चाहती थी?'), [cap('the Raven\'s food', 'कौए का भोजन'), cap('the Raven\'s feathers', 'कौए के पंख'), cap('the Raven\'s tree', 'कौए का पेड़')], 0, cap('He praised the Raven to get the food.', 'उसने भोजन पाने के लिए कौए की तारीफ़ की।')),
    ),
  ],
};

const ravenTeaching: Lesson = {
  id: 'english-ch1-raven-teaching',
  section: 'raven',
  title: cap('The teaching of the poem', 'कविता की सीख'),
  steps: [
    step(
      'croak',
      cap('Frogs croak. Ravens also croak. A croak is not a sweet song.', 'मेंढक टर्राते हैं। कौए भी काँव-काँव (croak) करते हैं। यह मीठा गाना नहीं है।'),
      d => {
        ground(d);
        animal(d, 'frog', { at: [90, 196], scale: 0.9 });
        sound(d, [118, 160], 0.4);
        animal(d, 'bird', { at: [225, 167], scale: 1.50, start: 0.8 });
        sound(d, [260, 135], 1.2);
        d.text([160, 60], 'croak', { size: 26, at: 1.6, role: 'accent' });
      },
      ['birds'],
    ),
    step(
      'praise',
      cap('Ignore sweet words that make you glow with pride. Think first.', 'मीठी बातों पर ध्यान मत दो जो तुम्हें घमंड से भर दें। पहले सोचो।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 105 });
        bubble(d, [195, 62], 'You are the best!', [105, 92], { at: 0.6, w: 155 });
        person(d, { at: [235, 196], pose: 'stand', look: 'boy', height: 95, facing: 'left' });
        d.text([275, 105], '?', { size: 34, at: 1.6 });
      },
      ['mean'],
      q(cap('What is the teaching of the poem?', 'कविता की सीख क्या है?'), [cap('Do not be too proud', 'बहुत घमंडी मत बनो'), cap('Foxes are good friends', 'लोमड़ी अच्छी दोस्त है'), cap('Never sing', 'कभी गाओ मत')], 0, cap('Pride and flattery make us lose things.', 'घमंड और चापलूसी से नुकसान होता है।')),
    ),
  ],
};

const ravenSounds: Lesson = {
  id: 'english-ch1-raven-sounds',
  section: 'raven',
  title: cap('Rhyme and alliteration', 'तुक और अनुप्रास'),
  steps: [
    step(
      'rhyme',
      cap('Rhyming words end with the same sound. The poem rhymes limb-him, word-bird, joke-croak, know-glow.', 'तुक वाले शब्दों का अंत एक जैसा सुनाई देता है। कविता में limb-him, word-bird, joke-croak, know-glow हैं।'),
      d => {
        const pairs = [['limb', 'him'], ['word', 'bird'], ['joke', 'croak'], ['know', 'glow']];
        pairs.forEach(([a, b], i) => {
          const y = 55 + i * 42;
          box(d, [95, y], a ?? '', { w: 90, at: i * 0.6 });
          d.text([160, y + 6], '=', { size: 22, at: i * 0.6 + 0.2, role: 'accent' });
          box(d, [225, y], b ?? '', { w: 90, at: i * 0.6 + 0.3 });
        });
      },
      ['same'],
    ),
    step(
      'alliteration',
      cap('Alliteration: words that start with the same sound. "big beak" starts with /b/ twice.', 'Alliteration (अनुप्रास): शब्द एक ही ध्वनि से शुरू होते हैं। "big beak" दोनों /b/ से शुरू होते हैं।'),
      d => {
        d.text([105, 105], 'big', { size: 34, at: 0.3 });
        d.text([215, 105], 'beak', { size: 34, at: 0.6 });
        d.text([82, 80], '/b/', { size: 20, at: 1, role: 'accent' });
        d.text([188, 80], '/b/', { size: 20, at: 1.2, role: 'accent' });
        d.line([82, 118], [127, 118], { stroke: 3, at: 1.4, role: 'accent' });
        d.line([190, 118], [215, 118], { stroke: 3, at: 1.6, role: 'accent' });
        animal(d, 'bird', { at: [160, 186], scale: 0.90, start: 1.8 });
      },
      ['same'],
      q(cap('Which pair is alliteration?', 'कौन-सी जोड़ी अनुप्रास है?'), [cap('big beak', 'big beak'), cap('great tree', 'great tree'), cap('small nest', 'small nest')], 0, cap('big and beak both start with b.', 'big और beak दोनों b से शुरू होते हैं।')),
    ),
    step(
      'twister',
      cap('A tongue twister repeats a sound: "Bunty bhaiya bought a big bunch of bananas."', 'Tongue twister में एक ध्वनि बार-बार आती है: "Bunty bhaiya bought a big bunch of bananas."'),
      d => {
        d.text([160, 60], 'Bunty bhaiya bought', { size: 20, at: 0.3 });
        d.text([160, 92], 'a big bunch of bananas', { size: 20, at: 0.9 });
        [0, 1, 2].forEach(i => thing(d, 'banana', { at: [110 + i * 50, 150], size: 16, start: 1.5 + i * 0.3 }));
      },
      ['banana'],
    ),
  ],
};

const ravenOpposites: Lesson = {
  id: 'english-ch1-raven-opposites',
  section: 'raven',
  title: cap('Opposite words', 'विलोम शब्द'),
  steps: [
    step(
      'a',
      cap('Opposites mean the reverse. forgot - remembered. foolish - wise. pride - humility.', 'विलोम शब्द उल्टा अर्थ देते हैं। forgot - remembered, foolish - wise, pride - humility।'),
      d => {
        [['forgot', 'remembered'], ['foolish', 'wise'], ['pride', 'humility']].forEach(([a, b], i) => {
          const y = 58 + i * 52;
          box(d, [88, y], a ?? '', { w: 100, at: i * 0.8 });
          d.text([160, y + 6], '<>', { size: 20, at: i * 0.8 + 0.3, role: 'accent' });
          box(d, [232, y], b ?? '', { w: 110, at: i * 0.8 + 0.4 });
        });
      },
    ),
    step(
      'b',
      cap('laughed - cried. ignore - notice. glow - dim.', 'laughed - cried, ignore - notice, glow - dim।'),
      d => {
        [['laughed', 'cried'], ['ignore', 'notice'], ['glow', 'dim']].forEach(([a, b], i) => {
          const y = 58 + i * 52;
          box(d, [88, y], a ?? '', { w: 100, at: i * 0.8 });
          d.text([160, y + 6], '<>', { size: 20, at: i * 0.8 + 0.3, role: 'accent' });
          box(d, [232, y], b ?? '', { w: 110, at: i * 0.8 + 0.4 });
        });
      },
      [],
      q(cap('The opposite of "foolish" is ...', '"foolish" का विलोम है ...'), [cap('wise', 'wise'), cap('proud', 'proud'), cap('silly', 'silly')], 0, cap('A wise person thinks before acting.', 'समझदार व्यक्ति सोचकर काम करता है।')),
    ),
  ],
};

const ramaWords: Lesson = {
  id: 'english-ch1-rama-words',
  section: 'rama',
  title: cap('Words of the comic', 'कॉमिक के शब्द'),
  steps: [
    step(
      'rescue',
      cap('rescue means to save someone who is in trouble.', 'rescue का अर्थ है मुसीबत में फँसे को बचाना।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'hold', look: 'adult', height: 110 });
        animal(d, 'dog', { at: [230, 196], scale: 0.9, facing: 'left' });
        arrow(d, [140, 150], [190, 150], { at: 0.8 });
        d.text([160, 40], 'rescue = save', { size: 22, at: 1.2, role: 'accent' });
      },
      ['safe', 'problem'],
      q(cap('The word "rescue" means to ...', '"rescue" का अर्थ है ...'), [cap('save someone', 'किसी को बचाना'), cap('make fun of someone', 'किसी का मज़ाक उड़ाना'), cap('ask for help', 'मदद माँगना')], 0, cap('Rescue means to save a person from trouble.', 'rescue यानी मुसीबत से बचाना।')),
    ),
    step(
      'kotwal',
      cap('The village policeman is called the kotwal. Some people say thaanedar.', 'गाँव के पुलिसवाले को कोतवाल कहते हैं। कुछ लोग थानेदार कहते हैं।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 115, holding: 'whistle' });
        d.text([225, 100], 'kotwal', { size: 24, at: 0.8, role: 'accent' });
        d.text([225, 135], 'thaanedar', { size: 16, at: 1.2 });
      },
      ['rama'],
    ),
  ],
};

const ramaStory: Lesson = {
  id: 'english-ch1-rama-story',
  section: 'rama',
  title: cap('Rama to the Rescue', 'राम बचाव को आया'),
  steps: [
    step(
      'bed',
      cap('A husband and wife lie in bed. They hear a noise. "Somebody is trying to get in."', 'पति-पत्नी बिस्तर पर लेटे हैं। उन्हें आवाज़ सुनाई देती है। "कोई अंदर आ रहा है।"'),
      d => {
        thing(d, 'bed', { at: [160, 170], size: 55 });
        person(d, { at: [118, 150], pose: 'stand', look: 'adult', height: 60, rotate: 90, start: 0.2 });
        person(d, { at: [118, 166], pose: 'stand', look: 'woman', height: 55, rotate: 90, start: 0.3 });
        bubble(d, [160, 52], 'Somebody is trying to get in', [150, 100], { at: 0.6, w: 230, size: 13 });
        d.text([160, 208], 'Ssssh! Listen!', { size: 18, at: 1.4, role: 'accent' });
      },
      ['wife'],
    ),
    step(
      'thief',
      cap('A thief digs a hole in the wall and gets in. The couple is afraid.', 'एक चोर दीवार में सेंध लगाकर अंदर आ जाता है। पति-पत्नी डरे हुए हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [215, 196], size: 55 });
        d.circle([176, 168], 11, { dash: true, stroke: 3, at: 1.2 });
        person(d, { at: [95, 196], pose: 'dig', look: 'adult', height: 105 });
        d.text([95, 60], 'thief', { size: 22, at: 0.4, role: 'accent' });
      },
      ['thief'],
    ),
    step(
      'call',
      cap('The thief hopes they will fall asleep. The man calls out the name "Rama!" again and again.', 'चोर चाहता है कि वे सो जाएँ। आदमी बार-बार नाम पुकारता है: "राम! राम!"'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'say', look: 'adult', height: 105 });
        bubble(d, [220, 70], 'Rama! Rama!', [120, 96], { at: 0.6, w: 140, size: 18 });
        sound(d, [135, 120], 1);
      },
      ['rama'],
    ),
    step(
      'run',
      cap('Rama, the village kotwal, hears his name. He runs to the house and catches the thief.', 'गाँव का कोतवाल राम अपना नाम सुनता है। वह घर दौड़कर आता है और चोर को पकड़ लेता है।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'run', look: 'adult', height: 105, move: { at: 0.3, dur: 1.5, translate: [70, 0] } });
        person(d, { at: [245, 196], pose: 'stand', look: 'boy', height: 100, facing: 'left' });
        d.text([245, 75], 'thief', { size: 18, at: 1.8 });
        d.text([100, 60], 'kotwal Rama', { size: 16, at: 0.3, role: 'accent' });
      },
      ['rama', 'thief'],
      q(cap('Why did the kotwal run to the house?', 'कोतवाल घर की ओर क्यों दौड़ा?'), [cap('He heard his name', 'उसने अपना नाम सुना'), cap('He heard a bell', 'उसने घंटी सुनी'), cap('He saw smoke', 'उसने धुआँ देखा')], 0, cap('The man called "Rama!" and Rama came.', 'आदमी ने "राम!" पुकारा और राम आ गया।')),
    ),
  ],
};

const ramaShort: Lesson = {
  id: 'english-ch1-rama-contractions',
  section: 'rama',
  title: cap('Contractions', 'संक्षिप्त रूप (contractions)'),
  steps: [
    step(
      'apostrophe',
      cap('A contraction joins two words and drops a letter. An apostrophe (\') shows the missing letter.', 'Contraction में दो शब्द जुड़ते हैं और एक अक्षर हट जाता है। अपोस्ट्रोफ़ी (\') हटे अक्षर की जगह बताती है।'),
      d => {
        d.text([95, 90], 'I am', { size: 30, at: 0.3 });
        arrow(d, [140, 85], [185, 85], { at: 0.9 });
        d.text([240, 90], 'I\'m', { size: 30, at: 1.4, role: 'accent' });
        d.text([240, 140], '\' replaces a', { size: 15, at: 1.8 });
      },
    ),
    step(
      'list',
      cap('it is - it\'s. they are - they\'re. we will - we\'ll. do not - don\'t.', 'it is - it\'s, they are - they\'re, we will - we\'ll, do not - don\'t।'),
      d => {
        [['it is', 'it\'s'], ['they are', 'they\'re'], ['we will', 'we\'ll'], ['do not', 'don\'t']].forEach(([a, b], i) => {
          const y = 55 + i * 42;
          box(d, [95, y], a ?? '', { w: 100, at: i * 0.6 });
          arrow(d, [150, y], [180, y], { at: i * 0.6 + 0.2 });
          box(d, [235, y], b ?? '', { w: 90, at: i * 0.6 + 0.5, role: 'accent' });
        });
      },
      [],
      q(cap('"don\'t" means ...', '"don\'t" का अर्थ है ...'), [cap('do not', 'do not'), cap('did not', 'did not'), cap('does not', 'does not')], 0, cap('don\'t = do + not.', 'don\'t = do + not।')),
    ),
    step(
      'speak-write',
      cap('We use contractions when we speak. We write the full words when we write.', 'बोलते समय contraction इस्तेमाल करते हैं। लिखते समय पूरे शब्द लिखते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'girl', height: 100 });
        bubble(d, [215, 60], 'I\'ll call you.', [105, 92], { at: 0.6, w: 150 });
        d.rect([170, 110], [290, 180], { stroke: 2.5, at: 1.4 });
        d.text([230, 150], 'I will call you.', { size: 13, at: 1.8 });
        d.text([100, 60], 'speak', { size: 16, at: 0.4, role: 'accent' });
        d.text([230, 100], 'write', { size: 16, at: 1.4, role: 'accent' });
      },
      [],
    ),
  ],
};

const ramaIng: Lesson = {
  id: 'english-ch1-rama-ing',
  section: 'rama',
  title: cap('Present progressive: am / is / are + ing', 'वर्तमान में हो रहा काम: am / is / are + ing'),
  steps: [
    step(
      'now',
      cap('Present progressive shows what is happening right now. Use am, is or are and a verb with -ing.', 'Present progressive बताता है कि अभी क्या हो रहा है। am, is या are के साथ verb+ing लगाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [55, 196], pose: 'sit', look: 'boy', height: 90, holding: 'book' });
        person(d, { at: [160, 196], pose: 'run', look: 'girl', height: 90 });
        animal(d, 'dog', { at: [265, 196], scale: 0.75, action: 'jump' });
        d.text([55, 80], 'He is reading', { size: 12, at: 0.6 });
        d.text([160, 80], 'She is running', { size: 12, at: 1.2 });
        d.text([262, 100], 'It is jumping', { size: 12, at: 1.8 });
      },
    ),
    step(
      'rule',
      cap('I am + study + ing = I am studying. He is + read + ing = He is reading. We are + play + ing = We are playing.', 'I am studying, He is reading, We are playing: am/is/are + verb + ing।'),
      d => {
        [['I', 'am', 'study'], ['He', 'is', 'read'], ['We', 'are', 'play']].forEach(([s, a, v], i) => {
          const y = 55 + i * 45;
          d.text([45, y + 6], s ?? '', { size: 18, at: i * 0.8 });
          d.text([95, y + 6], '+', { size: 18, at: i * 0.8 + 0.2 });
          box(d, [135, y], a ?? '', { w: 50, at: i * 0.8 + 0.3, role: 'accent' });
          d.text([185, y + 6], '+', { size: 18, at: i * 0.8 + 0.4 });
          d.text([240, y + 6], `${v}+ing`, { size: 18, at: i * 0.8 + 0.5 });
        });
      },
      [],
      q(cap('The birds ___ in the sky.', 'खाली जगह भरो: The birds ___ in the sky.'), [cap('are flying', 'are flying'), cap('is flying', 'is flying'), cap('flew', 'flew')], 0, cap('birds is plural, so we use are + flying.', 'birds बहुवचन है, इसलिए are + flying।')),
    ),
  ],
};

const ramaAdverbs: Lesson = {
  id: 'english-ch1-rama-adverbs',
  section: 'rama',
  title: cap('Adverbs', 'क्रियाविशेषण (adverbs)'),
  steps: [
    step(
      'how',
      cap('An adverb tells more about a verb: how, when or where. "I\'ll call out softly." "Then I\'ll call out very loudly."', 'Adverb क्रिया के बारे में बताता है: कैसे, कब, कहाँ। softly यानी धीरे, loudly यानी ज़ोर से।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 100 });
        sound(d, [112, 120], 0.4);
        d.text([80, 42], 'softly', { size: 20, at: 0.6, role: 'accent' });
        person(d, { at: [225, 196], pose: 'say', look: 'adult', height: 100 });
        [0, 1, 2].forEach(i => sound(d, [257 + i * 8, 120], 1.2 + i * 0.1));
        d.text([225, 42], 'loudly', { size: 20, at: 1.3, role: 'accent' });
      },
    ),
    step(
      'which',
      cap('Which word tells how? In "She danced gracefully", gracefully tells how she danced.', '"She danced gracefully" में gracefully बताता है कि उसने कैसे नाचा।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'star', height: 110 });
        d.text([225, 85], 'She danced', { size: 18, at: 0.6 });
        d.text([225, 120], 'gracefully', { size: 22, at: 1.2, role: 'accent' });
        d.line([170, 128], [280, 128], { stroke: 3, at: 1.6, role: 'accent' });
      },
      [],
      q(cap('"He ran quickly." Which word is the adverb?', '"He ran quickly." इसमें adverb कौन-सा है?'), [cap('quickly', 'quickly'), cap('ran', 'ran'), cap('He', 'He')], 0, cap('quickly tells how he ran.', 'quickly बताता है कि वह कैसे दौड़ा।')),
    ),
  ],
};

const ramaSentences: Lesson = {
  id: 'english-ch1-rama-sentences',
  section: 'rama',
  title: cap('Exclamatory and interrogative sentences', 'विस्मयादिबोधक और प्रश्नवाचक वाक्य'),
  steps: [
    step(
      'exclaim',
      cap('An exclamatory sentence shows a strong feeling. It ends with an exclamation mark (!).', 'Exclamatory वाक्य तेज़ भावना दिखाता है। इसके अंत में विस्मयबोधक चिह्न (!) आता है।'),
      d => {
        d.text([140, 85], 'Wow, what a big hole', { size: 20, at: 0.3 });
        d.text([258, 88], '!', { size: 44, at: 1, role: 'accent' });
        d.text([160, 150], 'strong feeling', { size: 18, at: 1.6 });
      },
    ),
    step(
      'question',
      cap('An interrogative sentence asks a question. It ends with a question mark (?).', 'Interrogative वाक्य प्रश्न पूछता है। इसके अंत में प्रश्नचिह्न (?) आता है।'),
      d => {
        d.text([140, 80], 'What is your favourite story', { size: 18, at: 0.3 });
        d.text([275, 85], '?', { size: 44, at: 1, role: 'accent' });
        d.text([160, 150], 'asks a question', { size: 18, at: 1.6 });
      },
      [],
      q(cap('"Do you like comic books ?" What kind of sentence is it?', '"Do you like comic books ?" यह किस प्रकार का वाक्य है?'), [cap('interrogative', 'प्रश्नवाचक'), cap('exclamatory', 'विस्मयादिबोधक')], 0, cap('It asks a question, so it ends with ?.', 'यह प्रश्न पूछता है, इसलिए अंत में ? आता है।')),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  subject: 'english',
  number: 1,
  topicId: 'class6.english.1',
  title: { en: 'Fables and Folk Tales', hi: 'दंतकथाएँ और लोककथाएँ' },
  sections: [
    { id: 'dew', title: cap('A Bottle of Dew', 'ओस की एक बोतल'), ref: '1' },
    { id: 'raven', title: cap('The Raven and the Fox', 'कौआ और लोमड़ी'), ref: '1' },
    { id: 'rama', title: cap('Rama to the Rescue', 'राम बचाव को आया'), ref: '1' },
  ],
  lessons: [dewWords, dewIdea, dewPlan, dewYears, dewTrick, dewOrder, dewHomophones, dewConnectors, ravenWords, ravenStory, ravenTeaching, ravenSounds, ravenOpposites, ramaWords, ramaStory, ramaShort, ramaIng, ramaAdverbs, ramaSentences],
};

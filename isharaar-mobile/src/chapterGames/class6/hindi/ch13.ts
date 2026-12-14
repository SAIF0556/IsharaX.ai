/**
 * Chapter games for Class 6 Hindi, chapter 13: The Tree's Story (पेड़ की बात).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch13-`.
 * Test: __tests__/chapterGames/class6/hindi/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { bee, moth, seedling } from '@/lineart/gen/hindi/ch13-art';

const tf = (en: string, hi: string, isTrue: boolean, wEn: string, wHi: string) => ({
  statement: bi(en, hi),
  isTrue,
  why: bi(wEn, wHi),
});
const pair = (en: string, hi: string, rEn: string, rHi: string) => ({ left: bi(en, hi), right: bi(rEn, rHi) });
const o = (t: string) => bi(t, t);

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 13,
  topicId: 'class6.hindi.13',
  games: [
    {
      id: 'hindi-ch13-quiz',
      kind: 'quiz',
      title: bi('Tree quiz', 'पेड़ की प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote this essay?', 'यह लेख किसने लिखा?'),
          options: [bi('Jagdish Chandra Bose', 'जगदीशचंद्र बसु'), bi('Shankar Sen', 'शंकर सेन'), bi('Kavi Pradeep', 'कवि प्रदीप')],
          answer: 0,
          why: bi('Bose wrote it. Shankar Sen translated it.', 'लेख बसु का है। अनुवाद शंकर सेन ने किया।'),
        },
        {
          question: bi('Which part of the sprout goes down into the soil?', 'अंकुर का कौन-सा भाग मिट्टी के नीचे जाता है?'),
          options: [bi('Root', 'जड़'), bi('Stem', 'तना'), bi('Leaf', 'पत्ता')],
          answer: 0,
          why: bi('The part that goes into the soil is the root.', 'जो भाग मिट्टी में जाता है, वह जड़ है।'),
          scene: picture(d => {
            d.line([30, 120], [290, 120], { role: 'accent', stroke: 3 });
            seedling(d, 160, 120, 60);
          }),
        },
        {
          question: bi('The pot was hung upside down. What happened to the leaves?', 'गमला उलटा लटकाया गया। पत्तियों का क्या हुआ?'),
          options: [bi('They turned up', 'वे मुड़कर ऊपर उठ आईं'), bi('They fell off', 'वे झड़ गईं'), bi('They turned down', 'वे नीचे लटकी रहीं')],
          answer: 0,
          why: bi('The leaves turned upward and the root turned down.', 'पत्तियाँ ऊपर उठीं और जड़ नीचे घूम गई।'),
        },
        {
          question: bi('How does a plant take food from the soil?', 'पौधा मिट्टी से भोजन कैसे लेता है?'),
          options: [bi('As liquid, through the roots', 'जड़ों से तरल रस के रूप में'), bi('By biting hard food', 'दाँतों से कठोर चीज़ चबाकर'), bi('Through flowers', 'फूलों से')],
          answer: 0,
          why: bi('Plants have no teeth, so they take only liquid.', 'पौधों के दाँत नहीं होते, वे केवल तरल लेते हैं।'),
        },
        {
          question: bi('What do plants need most?', 'पेड़-पौधों को सबसे ज़्यादा क्या चाहिए?'),
          options: [bi('Light', 'प्रकाश'), bi('Darkness', 'अँधेरा'), bi('Wind only', 'केवल हवा')],
          answer: 0,
          why: bi('Light is the root mantra of life.', 'प्रकाश जीवन का मूलमंत्र है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [60, 50], size: 24 });
            seedling(d, 200, 190, 90);
          }),
        },
        {
          question: bi('Why do creepers climb up trees?', 'बेल-लताएँ पेड़ों से लिपटकर ऊपर क्यों चढ़ती हैं?'),
          options: [bi('To reach the light', 'प्रकाश पाने के लिए'), bi('To hide', 'छिपने के लिए'), bi('To get water', 'पानी पाने के लिए')],
          answer: 0,
          why: bi('In shade they would die, so they climb to the light.', 'छाया में वे मर जाएँगी, इसलिए ऊपर प्रकाश की ओर बढ़ती हैं।'),
        },
        {
          question: bi('Why do flowers spread fragrance in the evening?', 'शाम को फूल सुगंध क्यों फैलाते हैं?'),
          options: [bi('To call the moths', 'पतंगों को बुलाने के लिए'), bi('To scare the birds', 'पक्षियों को डराने के लिए'), bi('To close the petals', 'पंखुड़ियाँ बंद करने के लिए')],
          answer: 0,
          why: bi('Moths hide from birds by day and come at night.', 'पतंगे दिन में पक्षियों के डर से छिपे रहते हैं।'),
          scene: picture(d => {
            thing(d, 'moon', { at: [250, 50], size: 20 });
            glyph(d, moth, { at: [150, 110], size: 40 });
            thing(d, 'flower', { at: [70, 150], size: 26 });
          }),
        },
        {
          question: bi('What does the bee carry from flower to flower?', 'मधुमक्खी एक फूल से दूसरे फूल पर क्या ले जाती है?'),
          options: [bi('Pollen', 'पराग-कण'), bi('Seeds', 'बीज'), bi('Water', 'पानी')],
          answer: 0,
          why: bi('Without pollen the seed cannot ripen.', 'पराग-कण के बिना बीज पक नहीं सकता।'),
          scene: picture(d => {
            glyph(d, bee, { at: [160, 110], size: 45 });
          }),
        },
      ],
    },
    {
      id: 'hindi-ch13-truefalse',
      kind: 'true_false',
      title: bi('True or false: plants', 'सही या गलत: पेड़-पौधे'),
      rounds: [
        tf('Plants eat hard food with their teeth.', 'पेड़-पौधे दाँतों से कठोर भोजन खाते हैं।', false, 'Plants have no teeth.', 'पेड़-पौधों के दाँत नहीं होते।'),
        tf('Every plant has a root and a stem.', 'सभी पेड़-पौधों में जड़ और तना होते हैं।', true, 'These two parts are in every plant.', 'ये दो भाग सब में मिलते हैं।'),
        tf('Leaves take in food from the air.', 'पत्ते हवा से आहार लेते हैं।', true, 'Tiny mouths on leaves take in air.', 'पत्तों के छोटे मुँह हवा लेते हैं।'),
        tf('Plants die if they get no light.', 'प्रकाश न मिले तो पेड़-पौधे बच नहीं सकते।', true, 'Light is needed for life.', 'जीवन के लिए प्रकाश ज़रूरी है।'),
        tf('Plants make the poisonous air worse.', 'पेड़-पौधे ज़हरीली हवा को और बिगाड़ते हैं।', false, 'They take it in and make the air clean.', 'वे उसे लेकर हवा शुद्ध कर देते हैं।'),
        tf('A tree makes a petal house for its seeds.', 'पेड़ बीजों के लिए पंखुड़ियों का घर बनाता है।', true, 'The flower is the home of the seed.', 'फूल बीज का घर है।'),
        tf('All trees live for a hundred years.', 'सभी पेड़ सौ वर्ष जीते हैं।', false, 'Some trees die after one year.', 'कोई-कोई पेड़ एक वर्ष बाद ही मर जाते हैं।'),
        tf('Jagdish Chandra Bose lived from 1858 to 1937.', 'जगदीशचंद्र बसु 1858 से 1937 तक रहे।', true, 'The years are printed in the chapter.', 'ये वर्ष पाठ में छपे हैं।'),
      ],
    },
    {
      id: 'hindi-ch13-match',
      kind: 'match',
      title: bi('Match the phrase and meaning', 'वाक्यांश और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each phrase to its meaning.', 'वाक्यांश को उसके अर्थ से मिलाओ।'),
          pairs: [
            pair('बीज का ढक्कन दरक गया', 'बीज का ढक्कन दरक गया', 'The seed split open', 'बीज के दोनों दल फट गए'),
            pair('अंगारक वायु', 'अंगारक वायु', 'Carbon dioxide', 'साँस छोड़ने पर निकली वायु'),
            pair('प्रकाश मूलमंत्र है', 'प्रकाश जीवन का मूलमंत्र है', 'Light is the base of life', 'जीवन के लिए सूर्य का प्रकाश ज़रूरी'),
          ],
          why: bi('These meanings come from the book.', 'ये अर्थ पुस्तक से हैं।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            pair('अकस्मात', 'अकस्मात', 'Suddenly', 'अचानक'),
            pair('अनगिनत', 'अनगिनत', 'Countless', 'बेहिसाब'),
            pair('अचंभित', 'अचंभित', 'Surprised', 'चकित'),
            pair('अभिलाषा', 'अभिलाषा', 'A wish', 'इच्छा'),
          ],
          why: bi('These are from the word list.', 'ये शब्दकोश के अर्थ हैं।'),
        },
        {
          prompt: bi('Match the part to its job.', 'भाग को उसके काम से मिलाओ।'),
          pairs: [
            pair('जड़', 'जड़', 'Drinks the soil juice', 'माटी से रस पीती है'),
            pair('तना', 'तना', 'Grows up', 'ऊपर की ओर बढ़ता है'),
            pair('पत्ते', 'पत्ते', 'Take food from air', 'हवा से आहार लेते हैं'),
            pair('फूल', 'फूल', 'Home of the seed', 'बीज का छोटा-सा घर'),
          ],
          why: bi('Each part has its own work.', 'हर भाग का अपना काम है।'),
        },
        {
          prompt: bi('Match the guest to its fact.', 'अतिथि को उसकी बात से मिलाओ।'),
          pairs: [
            pair('मधुमक्खी', 'मधुमक्खी', 'Carries pollen', 'पराग-कण ले जाती है'),
            pair('तितली', 'तितली', 'Sips honey', 'शहद पीती है'),
            pair('पतंगे', 'पतंगे', 'Come at night', 'शाम को सुगंध से आते हैं'),
          ],
          why: bi('Flowers call all of them.', 'फूल सबको बुलाते हैं।'),
        },
        {
          prompt: bi('Match the person to the work.', 'व्यक्ति को उसके काम से मिलाओ।'),
          pairs: [
            pair('जगदीशचंद्र बसु', 'जगदीशचंद्र बसु', 'Wrote the essay', 'पेड़ की बात के लेखक'),
            pair('शंकर सेन', 'शंकर सेन', 'Translated it', 'बांग्ला से हिंदी में अनुवादक'),
            pair('कवि प्रदीप', 'कवि प्रदीप', 'Wrote the poem to read', 'झाँकी हिंदुस्तान की के कवि'),
          ],
          why: bi('The writer, the translator and the poet.', 'लेखक, अनुवादक और कवि अलग-अलग हैं।'),
        },
      ],
    },
    {
      id: 'hindi-ch13-order',
      kind: 'order',
      title: bi('Put the events in order', 'घटनाओं का क्रम'),
      rounds: [
        {
          prompt: bi('Order the life of a plant.', 'बीज से बीज तक का क्रम लगाओ।'),
          items: [bi('Seed', 'बीज'), bi('Sprout', 'अंकुर'), bi('Leaf', 'पत्ता'), bi('Flower', 'फूल'), bi('Seed again', 'फिर बीज')],
          why: bi('The plant goes from seed back to seed.', 'पौधा बीज से बीज तक पहुँचता है।'),
        },
        {
          prompt: bi('Order the seed\'s waking up.', 'बीज के जागने का क्रम लगाओ।'),
          items: [bi('Seeds lie in the soil', 'बीज मिट्टी में पड़े रहे'), bi('Spring comes, then rain', 'वसंत आया, फिर वर्षा'), bi('The seed splits open', 'बीज दरक गया'), bi('The sprout comes out', 'अंकुर बाहर निकला')],
        },
        {
          prompt: bi('Order the pot experiment.', 'गमले का प्रयोग क्रम से लगाओ।'),
          items: [bi('A pot with a plant', 'गमले में पौधा था'), bi('Pot hung upside down', 'गमला उलटा लटकाया'), bi('Leaves turn up', 'पत्तियाँ ऊपर उठ आईं'), bi('Root turns down', 'जड़ नीचे घूम गई')],
        },
        {
          prompt: bi('Order the chain of light.', 'प्रकाश की कड़ी क्रम से लगाओ।'),
          items: [bi('Sun', 'सूर्य'), bi('Plants', 'पेड़-पौधे'), bi('Animals', 'पशु'), bi('We', 'हम')],
          why: bi('Sunlight reaches us through plants.', 'सूर्य का प्रकाश पौधों से हम तक पहुँचता है।'),
        },
        {
          prompt: bi('Order the end of the tree.', 'पेड़ के अंत का क्रम लगाओ।'),
          items: [bi('Flowers and seeds', 'फूल और बीज बने'), bi('The body dries up', 'शरीर सूख गया'), bi('Branches break', 'डालियाँ टूटीं'), bi('The tree falls', 'पेड़ जड़ सहित गिर गया')],
        },
      ],
    },
    {
      id: 'hindi-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('The part going down is the ___.', 'जो भाग नीचे जाता है, वह ___ है।'), options: [o('जड़'), o('तना'), o('फूल')], answer: 0, why: bi('The root goes into the soil.', 'जड़ मिट्टी में जाती है।') },
        { sentence: bi('The part going up is the ___.', 'जो भाग ऊपर बढ़ता है, उसे ___ कहते हैं।'), options: [o('तना'), o('जड़'), o('बीज')], answer: 0, why: bi('The stem grows up.', 'तना ऊपर की ओर बढ़ता है।') },
        { sentence: bi('Plants take food from the soil as ___.', 'पौधे माटी से ___ द्रव्य सोखते हैं।'), options: [o('तरल'), o('ठोस'), o('सूखे')], answer: 0, why: bi('They have no teeth.', 'उनके दाँत नहीं होते।') },
        { sentence: bi('Light is the ___ of life.', 'प्रकाश जीवन का ___ है।'), options: [o('मूलमंत्र'), o('खेल'), o('रंग')], answer: 0, why: bi('So plants reach for light.', 'इसीलिए पौधे प्रकाश चाहते हैं।') },
        { sentence: bi('The seed is the tree\'s ___.', 'बीज पेड़ की ___ है।'), options: [o('संतान'), o('जड़'), o('छाया')], answer: 0, why: bi('The tree cares for its seeds.', 'पेड़ बीजों की सँभाल करता है।') },
        { sentence: bi('Bees carry ___ from flower to flower.', 'मधुमक्खियाँ फूल से फूल तक ___ ले जाती हैं।'), options: [o('पराग-कण'), o('पत्ते'), o('जड़ें')], answer: 0, why: bi('Pollen helps the seed ripen.', 'पराग से बीज पकता है।') },
      ],
    },
    {
      id: 'hindi-ch13-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को बाँटो'),
      rounds: [
        {
          prompt: bi('Parts of a plant: down or up?', 'पौधे का भाग: नीचे या ऊपर?'),
          bins: [bi('Down in soil', 'मिट्टी के नीचे'), bi('Above soil', 'मिट्टी के ऊपर')],
          items: [{ text: o('जड़'), bin: 0 }, { text: o('तना'), bin: 1 }, { text: o('पत्ता'), bin: 1 }, { text: o('फूल'), bin: 1 }, { text: o('डाली'), bin: 1 }],
        },
        {
          prompt: bi('Who comes by day or at night?', 'कौन दिन में आता है, कौन रात में?'),
          bins: [bi('Day guests', 'दिन के अतिथि'), bi('Night guests', 'रात के अतिथि')],
          items: [{ text: o('मधुमक्खी'), bin: 0 }, { text: o('तितली'), bin: 0 }, { text: o('पतंगे'), bin: 1 }],
        },
        {
          prompt: bi('What do plants take?', 'पौधे क्या लेते हैं?'),
          bins: [bi('From soil', 'माटी से'), bi('From air', 'हवा से'), bi('From sun', 'सूर्य से')],
          items: [{ text: o('पानी का रस'), bin: 0 }, { text: o('अंगारक वायु'), bin: 1 }, { text: o('प्रकाश'), bin: 2 }, { text: o('घुले द्रव्य'), bin: 0 }],
        },
        {
          prompt: bi('Seasons and light words.', 'ऋतु और प्रकाश के शब्द।'),
          bins: [bi('Seasons', 'ऋतुएँ'), bi('Plant parts', 'पौधे के भाग')],
          items: [{ text: o('सर्दी'), bin: 0 }, { text: o('वसंत'), bin: 0 }, { text: o('वर्षा'), bin: 0 }, { text: o('जड़'), bin: 1 }, { text: o('पंखुड़ी'), bin: 1 }],
        },
        {
          prompt: bi('Soil words and plant words.', 'मिट्टी के गुण और पौधे के भाग।'),
          bins: [bi('Kinds of soil', 'मिट्टी के प्रकार'), bi('Plant parts', 'पौधे के भाग')],
          items: [{ text: o('चिकनी'), bin: 0 }, { text: o('रेतीली'), bin: 0 }, { text: o('काली'), bin: 0 }, { text: o('तना'), bin: 1 }, { text: o('जड़'), bin: 1 }],
        },
      ],
    },
  ],
};

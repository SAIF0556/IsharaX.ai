/**
 * Chapter games for Class 6 Hindi, chapter 11: The Bravery of Chetak (चेतक की वीरता).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch11-`.
 * Test: __tests__/chapterGames/class6/hindi/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { wind } from '@/lineart/gen/hindi/ch11-arms';

const tf = (en: string, hi: string, isTrue: boolean, wEn: string, wHi: string) => ({
  statement: bi(en, hi),
  isTrue,
  why: bi(wEn, wHi),
});

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 11,
  topicId: 'class6.hindi.11',
  games: [
    {
      id: 'hindi-ch11-quiz',
      kind: 'quiz',
      title: bi('Chetak quiz', 'चेतक प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Whose horse was Chetak?', 'चेतक किसका घोड़ा था?'),
          options: [bi('Rana Pratap', 'राणा प्रताप'), bi('The poet', 'कवि'), bi('The enemy', 'शत्रु')],
          answer: 0,
          why: bi('Chetak was the horse of Rana Pratap.', 'चेतक राणा प्रताप का घोड़ा था।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'horse', { at: [170, 196], scale: 1.2, facing: 'left' });
          }),
        },
        {
          question: bi('Who is the poet of this poem?', 'इस कविता के कवि कौन हैं?'),
          options: [bi('Ramdhari Singh Dinkar', 'रामधारी सिंह दिनकर'), bi('Shyamnarayan Pandey', 'श्यामनारायण पाण्डेय'), bi('Jagadish Chandra Bose', 'जगदीशचंद्र बसु')],
          answer: 1,
          why: bi('Shyamnarayan Pandey wrote it.', 'यह कविता श्यामनारायण पाण्डेय की है।'),
        },
        {
          question: bi('Which book is this poem a part of?', 'यह कविता किस काव्य-कृति का अंश है?'),
          options: [bi('हल्दीघाटी', 'हल्दीघाटी'), bi('मल्हार', 'मल्हार'), bi('रामचरितमानस', 'रामचरितमानस')],
          answer: 0,
          why: bi('It comes from "Haldighati".', 'यह "हल्दीघाटी" का एक अंश है।'),
        },
        {
          question: bi('Who lost the race to Chetak?', 'चेतक से दौड़ में कौन हार गया?'),
          options: [bi('The wind', 'हवा'), bi('The river', 'नदी'), bi('The cloud', 'बादल')],
          answer: 0,
          why: bi('The wind met its match in Chetak.', 'हवा को चेतक जैसा प्रतिद्वंदी मिल गया।'),
          scene: picture(d => {
            glyph(d, wind, { at: [80, 110], size: 40 });
            animal(d, 'horse', { at: [240, 196], scale: 1, action: 'run', facing: 'left', start: 0.5 });
          }),
        },
        {
          question: bi('In "लेकर सवार उड़ जाता था", who is the "सवार"?', '"लेकर सवार उड़ जाता था" में "सवार" कौन है?'),
          options: [bi('Chetak', 'चेतक'), bi('Rana Pratap', 'राणा प्रताप'), bi('The enemy', 'शत्रु'), bi('The poet', 'कवि')],
          answer: 1,
          why: bi('The rider on Chetak is Rana Pratap.', 'चेतक पर बैठे सवार राणा प्रताप हैं।'),
        },
        {
          question: bi('Chetak crashed on the enemy like what?', 'चेतक शत्रु की सेना पर किसकी तरह टूटा?'),
          options: [bi('A cloud', 'बादल'), bi('A tree', 'पेड़'), bi('A mountain', 'पहाड़')],
          answer: 0,
          why: bi('"बादल-सा" means like a cloud.', '"बादल-सा" यानी बादल जैसा।'),
          scene: picture(d => {
            thing(d, 'cloud', { at: [160, 80], size: 50 });
            d.line([150, 125], [140, 160], { role: 'accent', stroke: 4, at: 0.6 });
            d.line([140, 160], [165, 160], { role: 'accent', stroke: 4, at: 0.8 });
            d.line([165, 160], [150, 195], { role: 'accent', stroke: 4, at: 1.0 });
          }),
        },
      ],
    },
    {
      id: 'hindi-ch11-truefalse',
      kind: 'true_false',
      title: bi('True or false: Chetak', 'सही या गलत: चेतक'),
      rounds: [
        tf('Chetak was a horse.', 'चेतक एक घोड़ा था।', true, 'He was Rana Pratap\'s horse.', 'वह राणा प्रताप का घोड़ा था।'),
        tf('Rana Pratap often hit Chetak with a whip.', 'राणा प्रताप चेतक पर बार-बार कोड़ा चलाते थे।', false, 'The whip never fell on Chetak.', 'कोड़ा चेतक के तन पर कभी नहीं गिरता था।'),
        tf('Chetak turned before Rana\'s eyes turned.', 'राणा की आँख मुड़ने से पहले चेतक मुड़ जाता था।', true, 'He understood his master\'s mind.', 'वह राणा का भाव समझ जाता था।'),
        tf('A "ढाल" is a spear.', '"ढाल" एक भाला है।', false, 'A ढाल is a shield; a भाला is a spear.', 'ढाल बचाव की चीज़ है। भाला अलग होता है।'),
        tf('"करवाल" means sword.', '"करवाल" का अर्थ तलवार है।', true, 'करवाल and तलवार are the same.', 'करवाल और तलवार एक ही हैं।'),
        tf('The enemy was stunned to see the horse.', 'शत्रु घोड़े को देखकर दंग रह गया।', true, 'The poem says the enemy was left amazed.', 'कविता में शत्रु का दंग रह जाना बताया है।'),
        tf('The poem was written by Jagadish Chandra Bose.', 'यह कविता जगदीशचंद्र बसु ने लिखी।', false, 'The poet is Shyamnarayan Pandey.', 'कवि श्यामनारायण पाण्डेय हैं।'),
      ],
    },
    {
      id: 'hindi-ch11-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('भाला', 'भाला'), right: bi('Spear', 'बरछी') },
            { left: bi('ढाल', 'ढाल'), right: bi('Shield', 'बचाव की गोल चीज़') },
            { left: bi('करवाल', 'करवाल'), right: bi('Sword', 'तलवार') },
            { left: bi('निषंग', 'निषंग'), right: bi('Quiver', 'तरकश') },
          ],
          why: bi('These are war words of the poem.', 'ये कविता के युद्ध के शब्द हैं।'),
        },
        {
          prompt: bi('Match the words that mean the same.', 'समान अर्थ वाले शब्द मिलाओ।'),
          pairs: [
            { left: bi('हय', 'हय'), right: bi('अश्व', 'अश्व') },
            { left: bi('हवा', 'हवा'), right: bi('पवन', 'पवन') },
            { left: bi('रण', 'रण'), right: bi('युद्ध', 'युद्ध') },
          ],
          why: bi('They are समानार्थी words.', 'ये समानार्थी शब्द हैं।'),
        },
        {
          prompt: bi('Match the words that mean the same.', 'समान अर्थ वाले शब्द मिलाओ।'),
          pairs: [
            { left: bi('आसमान', 'आसमान'), right: bi('गगन', 'गगन') },
            { left: bi('तलवार', 'तलवार'), right: bi('असि', 'असि') },
            { left: bi('घोड़ा', 'घोड़ा'), right: bi('तुरंग', 'तुरंग') },
            { left: bi('नद', 'नद'), right: bi('सरिता', 'सरिता') },
          ],
          why: bi('Each pair has one meaning.', 'हर जोड़ी का अर्थ एक है।'),
        },
        {
          prompt: bi('Match the rhyming words.', 'तुकांत शब्द मिलाओ।'),
          pairs: [
            { left: bi('निराला', 'निराला'), right: bi('पाला', 'पाला') },
            { left: bi('कोड़ा', 'कोड़ा'), right: bi('घोड़ा', 'घोड़ा') },
            { left: bi('ढालों', 'ढालों'), right: bi('भालों', 'भालों') },
          ],
          why: bi('Their endings sound alike.', 'इनके अंत की ध्वनि एक-सी है।'),
        },
        {
          prompt: bi('Match the line to its meaning.', 'पंक्ति को भावार्थ से मिलाओ।'),
          pairs: [
            { left: bi('बादल-सा', 'बादल-सा टूटना'), right: bi('Crashed fiercely', 'भयंकर रूप से टूट पड़ना') },
            { left: bi('दंग', 'दंग रहना'), right: bi('Amazed', 'हैरान होना') },
            { left: bi('निर्भीक', 'निर्भीक'), right: bi('Fearless', 'बिना डर का') },
          ],
          why: bi('These are the meanings used in the poem.', 'कविता में इन्हीं अर्थों में आए हैं।'),
        },
      ],
    },
    {
      id: 'hindi-ch11-order',
      kind: 'order',
      title: bi('Put the events in order', 'घटनाओं का क्रम'),
      rounds: [
        {
          prompt: bi('Order the poem\'s scenes, first to last.', 'कविता के दृश्यों को पहले से बाद के क्रम में लगाओ।'),
          items: [bi('Chetak leaps in the battle', 'चेतक रण में छलाँग लगाता है'), bi('He beats the wind', 'वह हवा को हरा देता है'), bi('He crashes on the enemy', 'वह शत्रु की सेना पर टूटता है'), bi('The enemy is amazed', 'शत्रु दंग रह जाता है')],
        },
        {
          prompt: bi('Order these lines of the poem.', 'कविता की बातों को क्रम से लगाओ।'),
          items: [bi('No whip falls on him', 'उस पर कोड़ा नहीं गिरता'), bi('The rein moves a little', 'लगाम ज़रा हिलती है'), bi('He flies ahead with the rider', 'वह सवार को लेकर उड़ता है'), bi('He turns before Rana\'s eyes', 'राणा की आँख मुड़ने से पहले मुड़ता है')],
        },
        {
          prompt: bi('Order the poet\'s life, first to last.', 'कवि के जीवन की बातें क्रम से लगाओ।'),
          items: [bi('Born in 1907', 'सन 1907 में जन्म'), bi('Haldighati came out in 1939', 'सन 1939 में हल्दीघाटी छपी'), bi('Died in 1991', 'सन 1991 में मृत्यु')],
        },
        {
          prompt: bi('Order what Chetak became, in the poem.', 'कविता में चेतक की उपमाएँ क्रम से लगाओ।'),
          items: [bi('Special and unlike any other', 'निराला बना'), bi('Faster than the wind', 'हवा से तेज़'), bi('Like a swelling river', 'बढ़ती नदी-सा'), bi('Like a terrible cloud', 'भयानक बादल-सा')],
        },
        {
          prompt: bi('Order what happened at the enemy army.', 'शत्रु की सेना पर जो हुआ, उसे क्रम से लगाओ।'),
          items: [bi('Chetak reaches the army', 'चेतक सेना पर पहुँचता है'), bi('The spear falls', 'भाला गिर जाता है'), bi('The quiver falls', 'तरकश गिर जाता है'), bi('The enemy is left amazed', 'शत्रु दंग रह जाता है')],
        },
      ],
    },
    {
      id: 'hindi-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('The horse of Rana Pratap was ___.', 'राणा प्रताप के घोड़े का नाम ___ था।'), options: [bi('Chetak', 'चेतक'), bi('Sultan', 'सुल्तान'), bi('Tufan', 'तूफ़ान')], answer: 0, why: bi('The poem is about Chetak.', 'कविता चेतक के बारे में है।') },
        { sentence: bi('हय, अश्व and ___ mean the same.', 'हय, अश्व और ___ का अर्थ एक है।'), options: [bi('घोड़ा', 'घोड़ा'), bi('हवा', 'हवा'), bi('ढाल', 'ढाल')], answer: 0, why: bi('All three mean horse.', 'तीनों का अर्थ घोड़ा है।') },
        { sentence: bi('The wind lost to ___.', 'हवा चेतक से ___ गई।'), options: [bi('हार', 'हार'), bi('जीत', 'जीत')], answer: 0, why: bi('Chetak was faster.', 'चेतक अधिक तेज़ था।') },
        { sentence: bi('The enemy was ___ at the horse.', 'शत्रु घोड़े को देखकर ___ रह गया।'), options: [bi('दंग', 'दंग'), bi('खुश', 'खुश'), bi('नाराज़', 'नाराज़')], answer: 0, why: bi('"दंग" means amazed.', '"दंग" यानी हैरान।') },
        { sentence: bi('"आकाश" and ___ mean sky.', '"आकाश" और ___ का अर्थ आसमान है।'), options: [bi('गगन', 'गगन'), bi('रण', 'रण'), bi('नद', 'नद')], answer: 0, why: bi('गगन is another word for sky.', 'गगन आसमान का दूसरा नाम है।') },
        { sentence: bi('A rhyme is called ___.', 'अंत की ध्वनि मिलने वाले शब्द ___ कहलाते हैं।'), options: [bi('तुकांत', 'तुकांत'), bi('विशेषण', 'विशेषण'), bi('समानार्थी', 'समानार्थी')], answer: 0, why: bi('Words with the same ending are तुकांत.', 'अंत की ध्वनि एक-सी होने पर वे तुकांत हैं।') },
      ],
    },
    {
      id: 'hindi-ch11-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को बाँटो'),
      rounds: [
        {
          prompt: bi('Sort by meaning.', 'अर्थ के अनुसार बाँटो।'),
          bins: [bi('Horse', 'घोड़ा'), bi('War', 'युद्ध')],
          items: [{ text: bi('हय', 'हय'), bin: 0 }, { text: bi('अश्व', 'अश्व'), bin: 0 }, { text: bi('तुरंग', 'तुरंग'), bin: 0 }, { text: bi('रण', 'रण'), bin: 1 }, { text: bi('समर', 'समर'), bin: 1 }, { text: bi('युद्ध', 'युद्ध'), bin: 1 }],
        },
        {
          prompt: bi('Sort the things.', 'वस्तुओं को बाँटो।'),
          bins: [bi('Weapon', 'हथियार'), bi('Protection', 'बचाव')],
          items: [{ text: bi('भाला', 'भाला'), bin: 0 }, { text: bi('करवाल', 'करवाल'), bin: 0 }, { text: bi('ढाल', 'ढाल'), bin: 1 }, { text: bi('तलवार', 'तलवार'), bin: 0 }],
        },
        {
          prompt: bi('Sort by meaning.', 'अर्थ के अनुसार बाँटो।'),
          bins: [bi('Wind', 'हवा'), bi('Sky', 'आसमान')],
          items: [{ text: bi('पवन', 'पवन'), bin: 0 }, { text: bi('बयार', 'बयार'), bin: 0 }, { text: bi('गगन', 'गगन'), bin: 1 }, { text: bi('आकाश', 'आकाश'), bin: 1 }],
        },
        {
          prompt: bi('Which line is about Chetak, which about the enemy?', 'कौन-सी बात चेतक की है और कौन-सी शत्रु की?'),
          bins: [bi('Chetak', 'चेतक'), bi('Enemy', 'शत्रु')],
          items: [{ text: bi('Flew like the wind', 'हवा-सा उड़ा'), bin: 0 }, { text: bi('Was fearless', 'निर्भीक रहा'), bin: 0 }, { text: bi('Was left amazed', 'दंग रह गया'), bin: 1 }, { text: bi('Dropped the spear', 'उसका भाला गिर गया'), bin: 1 }],
        },
        {
          prompt: bi('Sort the word pairs.', 'शब्द-जोड़ियों को बाँटो।'),
          bins: [bi('Same meaning', 'समानार्थी'), bi('Rhyming', 'तुकांत')],
          items: [{ text: bi('हवा-पवन', 'हवा-पवन'), bin: 0 }, { text: bi('रण-युद्ध', 'रण-युद्ध'), bin: 0 }, { text: bi('कोड़ा-घोड़ा', 'कोड़ा-घोड़ा'), bin: 1 }, { text: bi('निराला-पाला', 'निराला-पाला'), bin: 1 }],
        },
      ],
    },
  ],
};

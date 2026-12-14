/**
 * Chapter games for Class 6 Science, chapter 12: Beyond Earth (पृथ्वी से परे).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch12-`.
 * Test: __tests__/chapterGames/class6/science/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { BIG_DIPPER, ORION, brightStar, pattern } from '@/lineart/gen/science/ch12-sky';
import { starDot } from '@/lineart/gen/science/ch10-12-draw';
import { thing } from '@/lineart/gen/figures';

/** A sort round from `[en, hi, bin]` rows. */
function sortRound(prompt: Bi, bins: Bi[], rows: Array<[string, string, number]>, why: Bi) {
  return { prompt, bins, items: rows.map(([en, hi, bin]) => ({ text: bi(en, hi), bin })), why };
}

const INNER_OUTER: Bi[] = [bi('Inner planet', 'आंतरिक ग्रह'), bi('Outer planet', 'बाहरी ग्रह')];

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 12,
  topicId: 'class6.science.12',
  games: [
    {
      id: 'science-ch12-sky-quiz',
      kind: 'quiz',
      title: bi('Beyond Earth quiz', 'पृथ्वी से परे प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The three stars in the middle of Orion are the hunter’s…', 'ओरायन के बीच के तीन तारे शिकारी की क्या हैं?'),
          options: [bi('Belt', 'पेटी'), bi('Bow', 'धनुष'), bi('Dog', 'कुत्ता')],
          answer: 0,
          why: bi('They are called the hunter’s belt.', 'उन्हें शिकारी की पेटी (बेल्ट) कहते हैं।'),
          scene: picture(d => {
            pattern(d, ORION, 0, { every: 0.2 });
          }),
        },
        {
          question: bi('Which star shows the north?', 'कौन-सा तारा उत्तर दिशा बताता है?'),
          options: [bi('Pole Star', 'ध्रुव तारा'), bi('Sirius', 'लुब्धक'), bi('The Sun', 'सूर्य')],
          answer: 0,
          why: bi('The Pole Star appears almost fixed in the north.', 'ध्रुव तारा उत्तर में लगभग अचल दिखता है।'),
          scene: picture(d => {
            pattern(d, BIG_DIPPER, 0, { every: 0.2, dx: 50, dy: -30 });
            brightStar(d, [198, 44], 12, 1.8);
          }),
        },
        {
          question: bi('Which planet is called the Red Planet?', 'किस ग्रह को लाल ग्रह कहते हैं?'),
          options: [bi('Mars', 'मंगल'), bi('Venus', 'शुक्र'), bi('Jupiter', 'बृहस्पति')],
          answer: 0,
          why: bi('The soil of Mars is red.', 'मंगल की मृदा लाल है।'),
          scene: picture(d => {
            d.circle([160, 118], 50, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.35 });
          }),
        },
        {
          question: bi('How long does the Moon take to go round the Earth?', 'चंद्रमा को पृथ्वी की परिक्रमा में कितना समय लगता है?'),
          options: [bi('About 27 days', 'लगभग 27 दिन'), bi('About 1 year', 'लगभग 1 वर्ष'), bi('About 24 hours', 'लगभग 24 घंटे')],
          answer: 0,
          why: bi('The Moon’s round takes about 27 days.', 'चंद्रमा की एक परिक्रमा में लगभग 27 दिन लगते हैं।'),
          scene: picture(d => {
            d.circle([160, 118], 62, { role: 'grid', stroke: 2, dash: true });
            d.circle([160, 118], 22, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.3 });
            thing(d, 'moon', { at: [160, 56], size: 12, start: 0.4 });
          }),
        },
        {
          question: bi('Which is the closest star to us?', 'हमारे सबसे निकट का तारा कौन-सा है?'),
          options: [bi('The Sun', 'सूर्य'), bi('Sirius', 'लुब्धक'), bi('The Pole Star', 'ध्रुव तारा')],
          answer: 0,
          why: bi('The Sun is a star, and it is the nearest.', 'सूर्य एक तारा है और सबसे निकट का है।'),
        },
        {
          question: bi('Our solar family is a part of which galaxy?', 'हमारा सौर परिवार किस मंदाकिनी का भाग है?'),
          options: [bi('Milky Way', 'आकाश गंगा'), bi('Orion', 'ओरायन'), bi('Taurus', 'वृष')],
          answer: 0,
          why: bi('We live in the Milky Way galaxy.', 'हम मंदाकिनी आकाश गंगा में रहते हैं।'),
          scene: picture(d => {
            [[90, 90], [140, 70], [190, 60], [240, 50], [60, 120]].forEach(([x, y], i) => starDot(d, [x!, y!], 3, { at: i * 0.1 }));
            d.path([[40, 190], [120, 140], [200, 100], [280, 50]], { role: 'grid', stroke: 16, at: 0.5 });
          }),
        },
      ],
    },
    {
      id: 'science-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: the sky', 'सही या गलत: आकाश'),
      rounds: [
        { statement: bi('Stars shine with their own light.', 'तारे अपने प्रकाश से चमकते हैं।'), isTrue: true, why: bi('Stars make their own light.', 'तारे अपना प्रकाश स्वयं बनाते हैं।') },
        { statement: bi('Pluto is the ninth planet.', 'प्लूटो नौवाँ ग्रह है।'), isTrue: false, why: bi('Since 2006 Pluto is a dwarf planet.', '2006 से प्लूटो वामन ग्रह है।') },
        { statement: bi('Venus is a star.', 'शुक्र एक तारा है।'), isTrue: false, why: bi('Venus is a planet, though it looks bright.', 'शुक्र ग्रह है, भले ही चमकदार दिखता है।') },
        { statement: bi('The Earth goes round the Sun in about 1 year.', 'पृथ्वी लगभग 1 वर्ष में सूर्य की परिक्रमा करती है।'), isTrue: true, why: bi('This is one orbit of the Sun.', 'यह सूर्य की एक परिक्रमा है।') },
        { statement: bi('The Moon has a lot of air and water.', 'चंद्रमा पर बहुत वायु और जल है।'), isTrue: false, why: bi('The Moon has almost no air, no water and no life.', 'चंद्रमा पर वायु न के बराबर है, जल और जीवन नहीं।') },
        { statement: bi('Light pollution hides the stars.', 'प्रकाश प्रदूषण तारों को छिपा देता है।'), isTrue: true, why: bi('Too much artificial light makes the sky bright.', 'अत्यधिक कृत्रिम प्रकाश आकाश को चमकीला कर देता है।') },
        { statement: bi('Planets twinkle more than stars.', 'ग्रह तारों से अधिक टिमटिमाते हैं।'), isTrue: false, why: bi('Stars twinkle more than planets.', 'तारे ग्रहों से अधिक टिमटिमाते हैं।') },
        { statement: bi('A comet has a long tail.', 'धूमकेतु की लंबी पूँछ होती है।'), isTrue: true, why: bi('The tail forms from vapour near the Sun.', 'पूँछ सूर्य के पास वाष्प से बनती है।') },
      ],
    },
    {
      id: 'science-ch12-sort',
      kind: 'sort',
      title: bi('Sort the sky objects', 'आकाशीय पिंडों को बाँटो'),
      rounds: [
        sortRound(bi('Inner or outer planet?', 'आंतरिक या बाहरी ग्रह?'), INNER_OUTER, [['Mercury', 'बुध', 0], ['Mars', 'मंगल', 0], ['Jupiter', 'बृहस्पति', 1], ['Neptune', 'वरुण', 1]], bi('Mercury to Mars are inner; Jupiter to Neptune are outer.', 'बुध से मंगल तक आंतरिक, बृहस्पति से वरुण तक बाहरी ग्रह हैं।')),
        sortRound(bi('Inner or outer planet?', 'आंतरिक या बाहरी ग्रह?'), INNER_OUTER, [['Earth', 'पृथ्वी', 0], ['Venus', 'शुक्र', 0], ['Saturn', 'शनि', 1], ['Uranus', 'यूरेनस', 1], ['Mars', 'मंगल', 0]], bi('Inner planets are small and rocky.', 'आंतरिक ग्रह छोटे और चट्टानी हैं।')),
        sortRound(
          bi('Makes its own light or reflects light?', 'अपना प्रकाश बनाता है या परावर्तित करता है?'),
          [bi('Own light', 'अपना प्रकाश'), bi('Reflects sunlight', 'सूर्य का प्रकाश परावर्तित')],
          [['Sun', 'सूर्य', 0], ['Sirius', 'लुब्धक', 0], ['Moon', 'चंद्रमा', 1], ['Mars', 'मंगल', 1], ['Earth', 'पृथ्वी', 1]],
          bi('Stars make light; planets and moons reflect it.', 'तारे प्रकाश बनाते हैं; ग्रह और चंद्रमा उसे परावर्तित करते हैं।'),
        ),
        sortRound(
          bi('Is it in the solar family?', 'क्या यह सौर परिवार में है?'),
          [bi('In the solar family', 'सौर परिवार में'), bi('Not in it', 'इसमें नहीं')],
          [['Comet', 'धूमकेतु', 0], ['Asteroid', 'क्षुद्रग्रह', 0], ['Moon', 'चंद्रमा', 0], ['Sirius', 'लुब्धक', 1], ['Pole Star', 'ध्रुव तारा', 1]],
          bi('Sirius and the Pole Star are other stars.', 'लुब्धक और ध्रुव तारा अन्य तारे हैं।'),
        ),
        sortRound(
          bi('Star or constellation?', 'तारा या तारा-मंडल?'),
          [bi('Star', 'तारा'), bi('Constellation', 'तारा-मंडल')],
          [['Sirius', 'लुब्धक', 0], ['Pole Star', 'ध्रुव तारा', 0], ['Orion', 'ओरायन', 1], ['Taurus', 'वृष', 1], ['Canis Major', 'कैनिस मेजर', 1]],
          bi('A constellation is a region of sky with its stars.', 'तारा-मंडल आकाश का क्षेत्र है जिसमें कई तारे होते हैं।'),
        ),
      ],
    },
    {
      id: 'science-ch12-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('The first four planets from the Sun.', 'सूर्य से पहले चार ग्रह।'),
          items: [bi('Mercury', 'बुध'), bi('Venus', 'शुक्र'), bi('Earth', 'पृथ्वी'), bi('Mars', 'मंगल')],
          why: bi('Order of distance from the Sun.', 'सूर्य से दूरी का क्रम।'),
        },
        {
          prompt: bi('The four outer planets, near to far.', 'चार बाहरी ग्रह, पास से दूर।'),
          items: [bi('Jupiter', 'बृहस्पति'), bi('Saturn', 'शनि'), bi('Uranus', 'यूरेनस'), bi('Neptune', 'वरुण')],
          why: bi('Neptune is the farthest planet.', 'वरुण सबसे दूर का ग्रह है।'),
        },
        {
          prompt: bi('Find the Pole Star: put the steps in order.', 'ध्रुव तारा खोजो: चरणों को क्रम में लगाओ।'),
          items: [bi('Find the Big Dipper', 'सप्तर्षि को पहचानो'), bi('Join the last two stars of the cup', 'कप के अंतिम दो तारे जोड़ो'), bi('Extend the line about 5 times', 'रेखा को लगभग 5 गुना बढ़ाओ'), bi('A dim star is the Pole Star', 'धुँधला तारा ध्रुव तारा है')],
        },
        {
          prompt: bi('India’s Moon missions, first to third.', 'भारत के चंद्र अभियान, पहले से तीसरे।'),
          items: [bi('Chandrayaan-1 (2008)', 'चंद्रयान-1 (2008)'), bi('Chandrayaan-2 (2019)', 'चंद्रयान-2 (2019)'), bi('Chandrayaan-3 (2023)', 'चंद्रयान-3 (2023)')],
          why: bi('Chandrayaan-3 landed on 23 August 2023.', 'चंद्रयान-3 23 अगस्त 2023 को उतरा।'),
        },
        {
          prompt: bi('Night-sky watching: put in order.', 'रात्रि-आकाश दर्शन: क्रम में लगाओ।'),
          items: [bi('Choose a dark open place', 'अँधेरा खुला स्थान चुनो'), bi('Go there with an adult', 'वयस्क के साथ वहाँ जाओ'), bi('Wait about half an hour', 'लगभग आधा घंटा रुको'), bi('Look at the sky', 'आकाश को देखो')],
          why: bi('Your eyes need time to adjust.', 'आँखों को अभ्यस्त होने में समय लगता है।'),
        },
      ],
    },
    {
      id: 'science-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Revolving', 'परिक्रमण'), right: bi('Going round the Sun', 'सूर्य के चारों ओर घूमना') },
            { left: bi('Rotation', 'घूर्णन'), right: bi('Spinning on its axis', 'अपने अक्ष पर घूमना') },
            { left: bi('Satellite', 'उपग्रह'), right: bi('Goes round a planet', 'ग्रह की परिक्रमा करता है') },
            { left: bi('Asteroid', 'क्षुद्रग्रह'), right: bi('Small rocky body', 'छोटा चट्टानी पिंड') },
          ],
        },
        {
          prompt: bi('Match each planet with its nickname.', 'हर ग्रह को उसके नाम से मिलाओ।'),
          pairs: [
            { left: bi('Mars', 'मंगल'), right: bi('Red Planet', 'लाल ग्रह') },
            { left: bi('Earth', 'पृथ्वी'), right: bi('Blue Planet', 'नीला ग्रह') },
            { left: bi('Venus', 'शुक्र'), right: bi('Brightest planet', 'सबसे चमकदार ग्रह') },
            { left: bi('Pluto', 'प्लूटो'), right: bi('Dwarf planet', 'वामन ग्रह') },
          ],
        },
        {
          prompt: bi('Match the Indian name with the other name.', 'भारतीय नाम को दूसरे नाम से मिलाओ।'),
          pairs: [
            { left: bi('Saptarshi', 'सप्तर्षि'), right: bi('Big Dipper', 'बिग डिपर') },
            { left: bi('Dhruv Tara', 'ध्रुव तारा'), right: bi('Pole Star', 'पोल स्टार') },
            { left: bi('Lubdhak', 'लुब्धक'), right: bi('Sirius', 'सिरियस') },
            { left: bi('Akash Ganga', 'आकाश गंगा'), right: bi('Milky Way', 'मिल्की वे') },
          ],
        },
        {
          prompt: bi('Match each journey with its time.', 'हर परिक्रमा को उसके समय से मिलाओ।'),
          pairs: [
            { left: bi('Earth round the Sun', 'पृथ्वी की सूर्य परिक्रमा'), right: bi('About 1 year', 'लगभग 1 वर्ष') },
            { left: bi('Earth spinning once', 'पृथ्वी का एक घूर्णन'), right: bi('About 24 hours', 'लगभग 24 घंटे') },
            { left: bi('Moon round the Earth', 'चंद्रमा की पृथ्वी परिक्रमा'), right: bi('About 27 days', 'लगभग 27 दिन') },
            { left: bi('Halley’s comet returns', 'हेली धूमकेतु का लौटना'), right: bi('Every 76 years', 'हर 76 वर्ष') },
          ],
        },
        {
          prompt: bi('Match each constellation part.', 'तारा-मंडल के हर भाग को मिलाओ।'),
          pairs: [
            { left: bi('Orion', 'ओरायन'), right: bi('The hunter', 'शिकारी') },
            { left: bi('Taurus', 'वृष'), right: bi('The bull', 'बैल') },
            { left: bi('Canis Major', 'कैनिस मेजर'), right: bi('The dog', 'कुत्ता') },
            { left: bi('Orion’s belt', 'ओरायन की पेटी'), right: bi('Three stars in the middle', 'बीच के तीन तारे') },
          ],
        },
      ],
    },
    {
      id: 'science-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The Sun is a ___.', 'सूर्य एक ___ है।'),
          options: [bi('star', 'तारा'), bi('planet', 'ग्रह'), bi('moon', 'चंद्रमा')],
          answer: 0,
          why: bi('The Sun is the star nearest to us.', 'सूर्य हमारे सबसे निकट का तारा है।'),
        },
        {
          sentence: bi('There are ___ planets in the solar family.', 'सौर परिवार में ___ ग्रह हैं।'),
          options: [bi('8', '8'), bi('9', '9'), bi('7', '7')],
          answer: 0,
          why: bi('Mercury to Neptune make eight.', 'बुध से वरुण तक आठ ग्रह हैं।'),
        },
        {
          sentence: bi('The Earth is the ___ planet from the Sun.', 'पृथ्वी सूर्य से ___ ग्रह है।'),
          options: [bi('third', 'तीसरा'), bi('second', 'दूसरा'), bi('fourth', 'चौथा')],
          answer: 0,
          why: bi('Mercury, Venus, then Earth.', 'बुध, शुक्र, फिर पृथ्वी।'),
        },
        {
          sentence: bi('The sky is divided into ___ constellations.', 'आकाश ___ तारा-मंडलों में बँटा है।'),
          options: [bi('88', '88'), bi('8', '8'), bi('100', '100')],
          answer: 0,
          why: bi('The whole sky has 88 regions.', 'पूरा आकाश 88 क्षेत्रों में बँटा है।'),
        },
        {
          sentence: bi('The Moon is a natural ___ of the Earth.', 'चंद्रमा पृथ्वी का प्राकृतिक ___ है।'),
          options: [bi('satellite', 'उपग्रह'), bi('planet', 'ग्रह'), bi('comet', 'धूमकेतु')],
          answer: 0,
          why: bi('A body going round a planet is a satellite.', 'ग्रह की परिक्रमा करने वाला पिंड उपग्रह है।'),
        },
        {
          sentence: bi('Asteroids go round the Sun between Mars and ___.', 'क्षुद्रग्रह मंगल और ___ के बीच सूर्य की परिक्रमा करते हैं।'),
          options: [bi('Jupiter', 'बृहस्पति'), bi('Venus', 'शुक्र'), bi('Neptune', 'वरुण')],
          answer: 0,
          why: bi('This region is the asteroid belt.', 'यह क्षेत्र क्षुद्रग्रह पट्टी है।'),
        },
      ],
    },
  ],
};

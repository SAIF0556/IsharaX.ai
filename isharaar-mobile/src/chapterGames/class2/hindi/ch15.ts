/**
 * Chapter games for Class 2 Hindi, chapter 15: The Farmer (किसान). Book: Sarangi, bhsr115.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch15-`. Test: __tests__/chapterGames/class2/hindi/ch15.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { cot, scarecrow, tava } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { fire } from '@/lineart/gen/social/ch4-history-kit';
import { DOUBLED, NEVER, SCARECROW, SEASONS } from '@/lineart/lessons/class2/hindi/ch15';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 15,
  topicId: 'class2.hindi.15',
  games: [
    {
      id: 'c2-hindi-ch15-quiz',
      kind: 'quiz',
      title: bi('The farmer', 'किसान'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['खाट', 'घड़ी', 'थाली']),
          answer: 0,
          why: bi('A string bed on four legs: खाट.', 'चार पायों वाली बुनी हुई चारपाई: खाट।'),
          scene: picture(d => glyph(d, cot, { at: [160, 190], size: 110, standing: true })),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['कटोरी', 'तवा', 'थाली']),
          answer: 1,
          why: bi('A flat iron pan with a handle, for rotis: तवा.', 'रोटी सेंकने का लोहे का तवा।'),
          scene: picture(d => glyph(d, tava, { at: [150, 120], size: 90 })),
        },
        {
          question: bi('What stands in the field?', 'खेत में यह क्या खड़ा है?'),
          options: words(['किसान', 'पेड़', SCARECROW]),
          answer: 2,
          why: bi('A pot head on a pole, arms out: a scarecrow.', 'डंडे पर मटके का सिर, फैले हाथ: बिजूका।'),
          scene: picture(d => glyph(d, scarecrow, { at: [160, 200], size: 85, standing: true })),
        },
        {
          question: bi('What does the farmer light on cold nights?', 'सर्दी की रात में किसान क्या जलाता है?'),
          options: words(['आग', 'दीया', 'बल्ब']),
          answer: 0,
          why: bi('He lights a fire and guards the field.', 'वह आग जलाकर खेत की रखवाली करता है।'),
          scene: picture(d => glyph(d, fire, { at: [160, 120], size: 60 })),
        },
        {
          question: bi('Who wakes first?', 'पहले कौन जागता है?'),
          options: words(['चिड़ियाँ', 'किसान']),
          answer: 1,
          why: bi('The farmer gets up before the birds.', 'किसान चिड़ियों से पहले उठता है।'),
        },
        {
          question: bi('Whom does the farmer take to the field?', 'किसान खेत पर किसे ले जाता है?'),
          options: words(['बैलों को', 'बिल्लियों को', 'मछलियों को']),
          answer: 0,
          why: bi('He feeds the bullocks and takes them along.', 'वह बैलों को खिला-पिलाकर साथ ले जाता है।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The farmer gets up after the birds.', 'किसान चिड़ियों के बाद उठता है।'), isTrue: false, why: bi('He is up before them.', 'वह उनसे पहले उठता है।') },
        { statement: bi('In summer a hot wind, the लू, blows.', 'गर्मी में गरम लू चलती है।'), isTrue: true, why: bi('The ground burns like a तवा.', 'धरती तवे जैसी जलती है।') },
        { statement: bi('The farmer rests at home when it rains.', 'बारिश में किसान घर पर आराम करता है।'), isTrue: false, why: bi('He keeps working.', 'वह काम करता रहता है।') },
        { statement: bi('On cold nights he guards the field by a fire.', 'सर्दी की रात में वह आग जलाकर खेत की रखवाली करता है।'), isTrue: true, why: bi('He keeps watch quietly.', 'वह चुपचाप रखवाली करता है।') },
        { statement: bi('The farmer gets many holidays.', 'किसान को बहुत छुट्टियाँ मिलती हैं।'), isTrue: false, why: bi('No festival, no holiday, no rest.', 'न त्योहार, न छुट्टी, न आराम।') },
        { statement: bi('A बिजूका scares birds away.', 'बिजूका चिड़ियों को भगाता है।'), isTrue: true, why: bi('Birds think it is a person.', 'चिड़ियों को वह आदमी लगता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch15-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Which word paints which picture?', 'कौन-सा शब्द किसका चित्र है?'),
          pairs: DOUBLED.map(w => ({ left: hi(w.word), right: w.what })),
        },
        {
          prompt: bi('What does each season bring?', 'हर मौसम क्या लाता है?'),
          pairs: SEASONS.map(s => ({ left: hi(s.name), right: hi(s.trouble) })),
          why: bi('Summer: hot wind. Rains: heavy rain. Winter: numb hands and feet.', 'गर्मी में लू, बरसात में मूसलाधार पानी, सर्दी में ठिठुरन।'),
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('खाट'), right: bi('a string bed', 'चारपाई') },
            { left: hi('लू'), right: bi('a hot summer wind', 'गरम हवा') },
            { left: hi('मौन'), right: bi('silent', 'चुप') },
            { left: hi('रखवाली'), right: bi('keeping watch', 'देखभाल') },
          ],
        },
        {
          prompt: bi('Which part of the body?', 'शरीर का कौन-सा अंग?'),
          pairs: [
            { left: hi('हाथ'), right: bi('hand', 'हाथ से पकड़ते हैं') },
            { left: hi('पाँव'), right: bi('foot', 'पाँव से चलते हैं') },
            { left: hi('आँख'), right: bi('eye', 'आँख से देखते हैं') },
          ],
        },
        {
          prompt: bi('What keeps which part warm?', 'किससे क्या गरम रहता है?'),
          pairs: [
            { left: hi('टोपी'), right: bi('head', 'सिर') },
            { left: hi('मोज़े'), right: bi('feet', 'पैर') },
            { left: hi('दस्ताने'), right: bi('hands', 'हाथ') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch15-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Does it grow in a field?', 'क्या यह खेत में उगता है?'), bins: [bi('Grows in a field', 'खेत में उगता है'), bi('Does not', 'नहीं उगता')], items: sorted([['गेहूँ', 0], ['कुर्सी', 1], ['धान', 0], ['घड़ी', 1], ['आलू', 0]]) },
        { prompt: bi('Does it keep us warm?', 'क्या इससे गरमी मिलती है?'), bins: [bi('Keeps us warm', 'गरम रखता है'), bi('Does not', 'नहीं')], items: sorted([['स्वेटर', 0], ['पंखा', 1], ['कंबल', 0], ['बर्फ़', 1], ['आग', 0]]) },
        { prompt: bi('Summer or winter?', 'गर्मी या सर्दी?'), bins: [bi('Summer', 'गर्मी'), bi('Winter', 'सर्दी')], items: sorted([['लू', 0], ['ठिठुरन', 1], ['तपती धरती', 0], ['शॉल', 1]]) },
        { prompt: bi('Is a part said twice?', 'क्या कोई हिस्सा दो बार आया है?'), bins: [bi('Said twice', 'दो बार'), bi('Not twice', 'एक बार')], items: sorted([['सन-सन', 0], ['किसान', 1], ['चम-चम', 0], ['बादल', 1], ['टप-टप', 0]]) },
        { prompt: bi('Does the farmer get it?', 'क्या किसान को यह मिलता है?'), bins: [bi('Gets it', 'मिलता है'), bi('Never gets it', 'कभी नहीं')], items: sorted([[nth(NEVER, 2), 1], ['काम', 0], [nth(NEVER, 1), 1], ['खेत', 0]]) },
      ],
    },
    {
      id: 'c2-hindi-ch15-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('हवा चलती ___।', 'हवा चलती ___।'), options: words(['सन-सन', 'चम-चम', 'गड़-गड़']), answer: 0, why: bi('The wind blows सन-सन.', 'हवा चलती सन-सन।') },
        { sentence: bi('बिजली चमकती ___।', 'बिजली चमकती ___।'), options: words(['सन-सन', 'चम-चम', 'टप-टप']), answer: 1, why: bi('Lightning flashes चम-चम.', 'बिजली चमकती चम-चम।') },
        { sentence: bi('बादल गरजते ___।', 'बादल गरजते ___।'), options: words(['चम-चम', 'सन-सन', 'गड़-गड़-गड़']), answer: 2, why: bi('Clouds thunder गड़-गड़-गड़.', 'बादल गरजते गड़-गड़-गड़।') },
        { sentence: bi('धरती ___ जैसी जलती है।', 'धरती ___ जैसी जलती है।'), options: words(['तवे', 'बर्फ़']), answer: 0, why: bi('Hot as a तवा.', 'धरती तवे जैसी गरम।') },
        { sentence: bi('चिड़ियाँ भगाने को खेत में ___ लगाते हैं।', 'चिड़ियाँ भगाने को खेत में ___ लगाते हैं।'), options: words([SCARECROW, 'पंखा', 'झूला']), answer: 0, why: bi('A scarecrow keeps birds off the crop.', 'बिजूका चिड़ियों को फसल से दूर रखता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch15-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('The farmer’s morning', 'किसान की सुबह'),
          items: [bi('Leaves the cot', 'खाट छोड़ी'), bi('Feeds the bullocks', 'बैलों को खिलाया'), bi('Goes to the field', 'खेत पर गया'), bi('Works', 'काम किया')],
          why: bi('Up, feed the bullocks, go to the field, work.', 'उठना, बैलों को खिलाना, खेत जाना, काम करना।'),
        },
        { prompt: bi('Seasons in the poem’s order', 'कविता में मौसम का क्रम'), items: words(SEASONS.map(s => s.name)), why: bi('The poem goes summer, rains, winter.', 'कविता में पहले गर्मी, फिर बरसात, फिर सर्दी।') },
        { prompt: bi('Make the word किसान.', 'शब्द बनाओ: किसान'), items: words(akshars('किसान')), why: bi('कि + सा + न = किसान.', 'कि + सा + न = किसान।') },
        { prompt: bi('Make the word बिजूका.', 'शब्द बनाओ: बिजूका'), items: words(akshars(SCARECROW)), why: bi('बि + जू + का = बिजूका.', 'बि + जू + का = बिजूका।') },
        { prompt: bi('Make the word बिजली.', 'शब्द बनाओ: बिजली'), items: words(akshars('बिजली')), why: bi('बि + ज + ली = बिजली.', 'बि + ज + ली = बिजली।') },
      ],
    },
  ],
};

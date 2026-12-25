/**
 * Chapter games for Class 3 Hindi, chapter 11: A Magic Box (एक जादुई पिटारा). Book: Veena, chve111.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch11-`. Test: __tests__/chapterGames/class3/hindi/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { balloon, buffalo, camelStanding, coconut, engine, pitara, supari } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { akshars, hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { BUFFALOES, CAMELS, CHAIN, FLOUR_MAN, GRAIN_SER, HOLES, JUMBLED, ONE_WORDS, POEM_NUMBERS, RHYMES, pluralOf } from '@/lineart/lessons/class3/hindi/ch11';

const ordered = (word: string) => akshars(word).map(a => hi(a));

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 11,
  topicId: 'class3.hindi.11',
  games: [
    {
      id: 'c3-hindi-ch11-poem-quiz',
      kind: 'quiz',
      title: bi('The magic box poem', 'जादुई पिटारे की कविता'),
      intro: bi('Questions on the silly chain poem.', 'मज़ेदार कविता पर सवाल।'),
      rounds: [
        {
          question: bi('What came out of the box?', 'पिटारे में से क्या निकला?'),
          options: [bi('a round ball', 'गप्पू गोला'), bi('a camel', 'ऊँट'), bi('a balloon', 'गुब्बारा')],
          answer: 0,
          why: bi('The box opened and गप्पू गोला came out.', 'पिटारा खुलते ही गप्पू गोला निकला।'),
          scene: picture(d => {
            glyph(d, pitara, { at: [130, 140], size: 60 });
            d.circle([230, 100], 26, { role: 'primary', stroke: 3, at: 0.6 });
          }),
        },
        {
          question: bi('What did the ball become when a string was tied to it?', 'सुतली बाँधने पर गोला क्या बन गया?'),
          options: [hi('कठपुतली'), hi('घोड़ा'), hi('इंजन')],
          answer: 0,
          why: bi('It danced like a string puppet.', 'वह कठपुतली बनकर नाचने लगा।'),
        },
        {
          question: bi('What was found on the way while riding the camels?', 'ऊँटों पर सवारी करते हुए रास्ते में क्या मिला?'),
          options: [hi('सुपारी'), hi('नारियल'), hi('गुब्बारा')],
          answer: 0,
          why: bi('A betel nut lay on the way.', 'रास्ते में एक सुपारी मिली।'),
          scene: picture(d => {
            glyph(d, supari(false), { at: [160, 120], size: 40 });
          }),
        },
        {
          question: bi('What jumped out when the coconut was broken on the flour?', 'आटे पर नारियल फोड़ने से क्या निकला?'),
          options: [hi('घोड़ा'), hi('भैंसा'), hi('ऊँट')],
          answer: 0,
          why: bi('A horse jumped out, and it flew up to the sky.', 'एक घोड़ा निकला, जो आसमान तक ले गया।'),
          scene: picture(d => {
            glyph(d, coconut, { at: [90, 100], size: 30 });
            animal(d, 'horse', { at: [220, 196], scale: 0.9, start: 0.6 });
            ground(d);
          }),
        },
        {
          question: bi('What came out when the engine was washed?', 'इंजन धोने पर क्या निकला?'),
          options: [bi(`${BUFFALOES} buffaloes`, `${BUFFALOES} भैंसे`), bi('900 camels', '900 ऊँट'), bi('a puppet', 'कठपुतली')],
          answer: 0,
          why: bi('Two buffaloes came out, and they ploughed the field.', 'दो भैंसे निकले, जिनसे खेत जोता गया।'),
          scene: picture(d => {
            glyph(d, engine, { at: [90, 150], size: 46 });
            glyph(d, buffalo, { at: [240, 196], size: 40, standing: true, start: 0.6 });
            ground(d);
          }),
        },
        {
          question: bi('Can these things really happen?', 'क्या ये बातें सच में हो सकती हैं?'),
          options: [bi('no, it is a fun poem', 'नहीं, यह मज़े की कविता है'), bi('yes, every day', 'हाँ, रोज़')],
          answer: 0,
          why: bi('An engine cannot hold buffaloes. The poem is silly on purpose.', 'इंजन में से भैंसे नहीं निकलते। कविता जान-बूझकर उलटी-पुलटी है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: the poem', 'सही या गलत: कविता'),
      intro: bi('Think about the magic box poem.', 'जादुई पिटारे की कविता के बारे में सोचो।'),
      rounds: [
        { statement: bi(`${CAMELS} camels came out of the stakes.`, `खूँटों से ${CAMELS} ऊँट निकले।`), isTrue: true, why: bi(`नौ सौ is ${CAMELS}.`, `नौ सौ यानी ${CAMELS}।`) },
        { statement: bi('The flour came out of the coconut.', 'आटा नारियल में से निकला।'), isTrue: false, why: bi('The flour came out of the betel nut.', 'आटा सुपारी में से निकला।') },
        { statement: bi(`The balloon had ${HOLES} holes.`, `गुब्बारे में ${HOLES} छेद थे।`), isTrue: true, why: bi('बारह means 12.', 'बारह यानी 12।') },
        { statement: bi('The horse took the rider down into a river.', 'घोड़ा सवार को नदी में ले गया।'), isTrue: false, why: bi('It went up to the sky.', 'वह आसमान तक ले गया।') },
        { statement: bi('The buffaloes ploughed the field.', 'भैंसों से खेत जोता गया।'), isTrue: true, why: bi(`Then the field gave ${GRAIN_SER} सेर of grain.`, `फिर खेत में ${GRAIN_SER} सेर नाज हुआ।`) },
        { statement: bi('In the comic, the boy likes only winter.', 'चित्रकथा में लड़के को सिर्फ़ सर्दी पसंद है।'), isTrue: false, why: bi('He says he likes both seasons.', 'वह कहता है: दोनों मौसम।') },
      ],
    },
    {
      id: 'c3-hindi-ch11-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the words that end alike.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: RHYMES.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match one with many.', 'एक को अनेक से मिलाओ।'),
          pairs: ONE_WORDS.slice(0, 5).map(w => ({ left: hi(w), right: hi(pluralOf(w)) })),
        },
        {
          prompt: bi('Match the number word with the number.', 'गिनती के शब्द को संख्या से मिलाओ।'),
          pairs: POEM_NUMBERS.map(n => ({ left: hi(n.word), right: hi(String(n.value)) })),
        },
        {
          prompt: bi('What came out of what? Match.', 'किसमें से क्या निकला? मिलाओ।'),
          pairs: [
            { left: hi('पिटारा'), right: hi('गोला') },
            { left: hi('खूँटे'), right: hi('ऊँट') },
            { left: hi('सुपारी'), right: hi('आटा') },
            { left: hi('नारियल'), right: hi('घोड़ा') },
            { left: hi('इंजन'), right: hi('भैंसे') },
          ],
        },
        {
          prompt: bi('Match the show with what you see in it.', 'खेल को उसकी पहचान से मिलाओ।'),
          pairs: [
            { left: hi('कठपुतली का खेल'), right: bi('figures dance on strings', 'धागों पर नाचती आकृतियाँ') },
            { left: hi('रस्सी कूदना'), right: bi('jump over a swinging rope', 'घूमती रस्सी के ऊपर से कूदना') },
            { left: hi('जादूगर का खेल'), right: bi('tricks with a hat and a box', 'टोपी और डिब्बे के करतब') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch11-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it one, or many?', 'एक है या अनेक?'),
          bins: [bi('one', 'एक'), bi('many', 'अनेक')],
          items: [...ONE_WORDS.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...ONE_WORDS.slice(0, 4).map(w => ({ text: hi(pluralOf(w)), bin: 1 }))],
          why: bi('Many: the ा at the end becomes े.', 'अनेक में अंत का ा बदलकर े हो जाता है।'),
        },
        {
          prompt: bi('Is it in the poem?', 'क्या यह कविता में आया?'),
          bins: [bi('in the poem', 'कविता में'), bi('not in it', 'कविता में नहीं')],
          items: [
            { text: hi('गुब्बारा'), bin: 0 },
            { text: hi('इंजन'), bin: 0 },
            { text: hi('सुपारी'), bin: 0 },
            { text: hi('ऊँट'), bin: 0 },
            { text: hi('हाथी'), bin: 1 },
            { text: hi('पतंग'), bin: 1 },
            { text: hi('किताब'), bin: 1 },
          ],
          why: bi(`The poem’s chain: ${CHAIN.slice(0, 5).join(', ')}…`, `कविता की कड़ी: ${CHAIN.slice(0, 5).join(', ')}…`),
        },
        {
          prompt: bi('Which ending does each word share?', 'किस शब्द का अंत किससे मिलता है?'),
          bins: [hi('…ोला'), hi('…ारी')],
          items: [
            { text: hi('खोला'), bin: 0 },
            { text: hi('गोला'), bin: 0 },
            { text: hi('झोला'), bin: 0 },
            { text: hi('सवारी'), bin: 1 },
            { text: hi('सुपारी'), bin: 1 },
            { text: hi('क्यारी'), bin: 1 },
          ],
          why: bi('Look at the last letters of each word.', 'हर शब्द के आखिरी अक्षर देखो।'),
        },
        {
          prompt: bi('Summer or winter? (the comic)', 'गरमी या सर्दी? (चित्रकथा)'),
          bins: [bi('summer', 'गरमी'), bi('winter', 'सर्दी')],
          items: [
            { text: bi('cool water', 'ठंडा पानी'), bin: 0 },
            { text: bi('a fan', 'पंखा'), bin: 0 },
            { text: bi('ice cream', 'आइसक्रीम'), bin: 0 },
            { text: bi('a woollen sweater', 'ऊनी स्वेटर'), bin: 1 },
            { text: bi('warm sunshine', 'गुनगुनी धूप'), bin: 1 },
            { text: bi('a quilt', 'रज़ाई'), bin: 1 },
          ],
          why: bi('In summer we want cool things; in winter, warm things.', 'गरमी में ठंडी चीज़ें, सर्दी में गरम चीज़ें अच्छी लगती हैं।'),
        },
        {
          prompt: bi('Which numbers are in the poem?', 'कौन-सी गिनती कविता में आई?'),
          bins: [bi('in the poem', 'कविता में'), bi('not in it', 'कविता में नहीं')],
          items: [...POEM_NUMBERS.slice(0, 4).map(n => ({ text: hi(String(n.value)), bin: 0 })), { text: hi('5'), bin: 1 }, { text: hi('100'), bin: 1 }, { text: hi('7'), bin: 1 }],
          why: bi(`The poem has ${POEM_NUMBERS.map(n => n.value).join(', ')}.`, `कविता में ${POEM_NUMBERS.map(n => n.value).join(', ')} आए हैं।`),
        },
      ],
    },
    {
      id: 'c3-hindi-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi(`${FLOUR_MAN} मन of flour came out of the ___.`, `${FLOUR_MAN} मन आटा ___ में से निकला।`),
          options: [hi('सुपारी'), hi('नारियल'), hi('गोले')],
          answer: 0,
          why: bi('They cut the betel nut and found flour.', 'सुपारी काटी तो आटा निकला।'),
        },
        {
          sentence: bi('One घोड़ा, many ___.', 'एक घोड़ा, अनेक ___।'),
          options: [hi(pluralOf('घोड़ा')), hi('घोड़ी'), hi('घोड़ों')],
          answer: 0,
          why: bi('ा becomes े: घोड़े.', 'ा बदलकर े: घोड़े।'),
        },
        {
          sentence: bi('खूँट ends like ___.', 'खूँट का अंत ___ जैसा है।'),
          options: [hi('ऊँट'), hi('आटा'), hi('खोला')],
          answer: 0,
          why: bi('खूँट and ऊँट both end in ँट.', 'खूँट और ऊँट दोनों के अंत में ँट है।'),
        },
        {
          sentence: bi('The horse took us up to the ___.', 'घोड़ा हमें ___ तक ले पहुँचा।'),
          options: [hi('आसमान'), hi('खेत'), hi('स्टेशन')],
          answer: 0,
          why: bi('After the heels pressed in, it flew to the sky.', 'एड़ लगाने पर वह आसमान तक पहुँचा।'),
        },
        {
          sentence: bi('Farmers plough a field with oxen, buffaloes or a ___.', 'किसान बैल, भैंसे या ___ से खेत जोतते हैं।'),
          options: [hi('ट्रैक्टर'), hi('गुब्बारा'), hi('पिटारा')],
          answer: 0,
          why: bi('A tractor pulls a plough too.', 'ट्रैक्टर भी हल खींचता है।'),
        },
        {
          sentence: bi('नौ सौ = 9 × 100 = ___.', 'नौ सौ = 9 × 100 = ___।'),
          options: [CAMELS, 90, 9].map(n => hi(String(n))),
          answer: 0,
          why: bi(`9 hundreds make ${CAMELS}.`, `9 सौ मिलकर ${CAMELS} होते हैं।`),
        },
      ],
    },
    {
      id: 'c3-hindi-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The start of the poem: what came first?', 'कविता की शुरुआत: पहले क्या आया?'),
          items: CHAIN.slice(0, 5).map(w => hi(w)),
          why: bi('Box, ball, puppet, camels, betel nut.', 'पिटारा, गोला, कठपुतली, ऊँट, सुपारी।'),
        },
        {
          prompt: bi('The end of the poem: what came next?', 'कविता का अंत: आगे क्या आया?'),
          items: CHAIN.slice(7, 12).map(w => hi(w)),
          why: bi('Sky, balloon, engine, buffaloes, grain.', 'आसमान, गुब्बारा, इंजन, भैंसे, नाज।'),
        },
        ...JUMBLED.filter(j => akshars(j.word).length === 3).map(j => ({
          prompt: bi(`Put the blocks in order: ${j.mixed.join(' ')}`, `अक्षरों को क्रम से लगाओ: ${j.mixed.join(' ')}`),
          items: ordered(j.word),
          why: bi(`They make ${j.word}.`, `इनसे ${j.word} बनता है।`),
        })),
      ],
    },
    {
      id: 'c3-hindi-ch11-picture-quiz',
      kind: 'quiz',
      title: bi('What do you see?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('How many holes does this balloon have?', 'इस गुब्बारे में कितने छेद हैं?'),
          options: [HOLES, 10, 8].map(n => hi(String(n))),
          answer: 0,
          why: bi(`Count the dots: ${HOLES}.`, `बिंदु गिनो: ${HOLES}।`),
          scene: picture(d => {
            glyph(d, balloon(HOLES), { at: [160, 116], size: 90 });
          }),
        },
        {
          question: bi('What is this animal?', 'यह कौन-सा जानवर है?'),
          options: [hi('ऊँट'), hi('घोड़ा'), hi('भैंसा')],
          answer: 0,
          why: bi('It has a hump and a long neck.', 'इसकी पीठ पर कूबड़ है और गरदन लंबी है।'),
          scene: picture(d => {
            glyph(d, camelStanding, { at: [160, 196], size: 70, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('इंजन'), hi('गुब्बारा'), hi('पिटारा')],
          answer: 0,
          why: bi('It has wheels and a chimney: a train engine.', 'इसमें पहिये और चिमनी है: रेल का इंजन।'),
          scene: picture(d => {
            glyph(d, engine, { at: [160, 130], size: 70 });
          }),
        },
        {
          question: bi('Which animal is this, with big curved horns?', 'मुड़े सींगों वाला यह कौन-सा जानवर है?'),
          options: [hi('भैंसा'), hi('ऊँट'), hi('घोड़ा')],
          answer: 0,
          why: bi('A buffalo has a heavy body and curved horns.', 'भैंसे का शरीर भारी और सींग मुड़े होते हैं।'),
          scene: picture(d => {
            glyph(d, buffalo, { at: [160, 196], size: 70, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What is this big basket box called in the poem?', 'कविता में इस बड़े डिब्बे को क्या कहा गया है?'),
          options: [hi('पिटारा'), hi('गोला'), hi('हल')],
          answer: 0,
          why: bi('A पिटारा is a big basket box with a lid.', 'पिटारा ढक्कन वाला बड़ा डिब्बा है।'),
          scene: picture(d => {
            glyph(d, pitara, { at: [160, 130], size: 70 });
          }),
        },
        {
          question: bi('In summer, what does the boy in the comic like?', 'गरमी में चित्रकथा के लड़के को क्या अच्छा लगता है?'),
          options: [bi('something cool', 'ठंडक'), bi('something hot', 'गरमाहट')],
          answer: 0,
          why: bi('गरमी में सर्दी: something cool in the hot season.', 'गरमी में सर्दी: गरम मौसम में ठंडक।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [110, 100], size: 30 });
            thing(d, 'glass', { at: [220, 130], size: 30, start: 0.6 });
          }),
        },
      ],
    },
  ],
};

/**
 * Chapter games for Class 3 Hindi, chapter 8: The Clever Jackal (चतुर गीदड़). Book: Veena, chve108.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch8-`. Test: __tests__/chapterGames/class3/hindi/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { crocodile, jackal, tortoise } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { DECODE, LAND_AND_WATER, LAND_ONLY, NEW_SENTENCES, PLURALS, manyOf, swapLetters } from '@/lineart/lessons/class3/hindi/ch8';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 8,
  topicId: 'class3.hindi.8',
  games: [
    {
      id: 'c3-hindi-ch8-play-quiz',
      kind: 'quiz',
      title: bi('The clever jackal', 'चतुर गीदड़'),
      intro: bi('Questions on the play.', 'एकांकी पर सवाल।'),
      rounds: [
        {
          question: bi('Where does the play happen?', 'एकांकी कहाँ होता है?'),
          options: [bi('by a pond', 'तालाब के किनारे'), bi('in a forest', 'जंगल में'), bi('in a village', 'गाँव में')],
          answer: 0,
          why: bi('Both scenes are at the pond’s edge.', 'दोनों दृश्य तालाब के किनारे हैं।'),
        },
        {
          question: bi('Who helps the crocodile make a plan?', 'मगरमच्छ के लिए तरकीब कौन सोचता है?'),
          options: [hi('कछुआ'), hi('गीदड़'), hi('मछली')],
          answer: 0,
          why: bi('His friend the tortoise.', 'उसका मित्र कछुआ।'),
          scene: picture(d => {
            glyph(d, tortoise, { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('What does the crocodile pretend?', 'मगरमच्छ क्या नाटक करता है?'),
          options: [bi('to be dead', 'मरने का'), bi('to be asleep', 'सोने का'), bi('to be ill', 'बीमार होने का')],
          answer: 0,
          why: bi('He holds his breath and lies still.', 'वह साँस रोककर चुपचाप पड़ा रहता है।'),
          scene: picture(d => {
            glyph(d, crocodile, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('Why was the jackal often thirsty?', 'गीदड़ अक्सर प्यासा क्यों रह जाता था?'),
          options: [bi('he feared the crocodile', 'मगरमच्छ के डर से'), bi('the pond was dry', 'तालाब सूखा था'), bi('he was lazy', 'वह आलसी था')],
          answer: 0,
          why: bi('He was afraid to drink near the crocodile.', 'मगरमच्छ के पास पानी पीने से डरता था।'),
        },
        {
          question: bi('What made the jackal run away?', 'गीदड़ क्यों भाग गया?'),
          options: [bi('the tail moved', 'पूँछ हिली'), bi('the tortoise shouted', 'कछुआ चिल्लाया'), bi('it got dark', 'अँधेरा हो गया')],
          answer: 0,
          why: bi('A dead crocodile would not wag its tail.', 'मरा मगरमच्छ पूँछ नहीं हिलाता।'),
          scene: picture(d => {
            glyph(d, jackal, { at: [160, 120], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: the play', 'सही या गलत: एकांकी'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { statement: bi('There were still many fish in the pond.', 'तालाब में अभी बहुत मछलियाँ थीं।'), isTrue: false, why: bi('The crocodile had eaten them all.', 'मगरमच्छ सब खा चुका था।') },
        { statement: bi('The tortoise whispered a plan.', 'कछुए ने कान में तरकीब बताई।'), isTrue: true, why: bi('He told it in the crocodile’s ear.', 'उसने मगरमच्छ के कान में कहा।') },
        { statement: bi('The jackal believed it at once.', 'गीदड़ ने तुरंत यकीन कर लिया।'), isTrue: false, why: bi('He tested it first.', 'उसने पहले परखा।') },
        { statement: bi('The crocodile wagged his tail.', 'मगरमच्छ ने पूँछ हिलाई।'), isTrue: true, why: bi('That gave the trick away.', 'इसी से चाल खुल गई।') },
        { statement: bi('In the end, the jackal was caught.', 'अंत में गीदड़ पकड़ा गया।'), isTrue: false, why: bi('He ran away safely.', 'वह बचकर भाग गया।') },
      ],
    },
    {
      id: 'c3-hindi-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match one with many.', 'एक को अनेक से मिलाओ।'),
          pairs: PLURALS.slice(0, 4).map(([one, many]) => ({ left: hi(one), right: hi(many) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('कठिन'), right: bi('hard', 'मुश्किल') },
            { left: hi('सहायता'), right: bi('help', 'मदद') },
            { left: hi('प्रयत्न'), right: bi('effort', 'कोशिश') },
            { left: hi('चतुर'), right: bi('clever', 'होशियार') },
          ],
        },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi('मगरमच्छ'), right: bi('played dead', 'मरने का नाटक किया') },
            { left: hi('कछुआ'), right: bi('made the plan', 'तरकीब बताई') },
            { left: hi('गीदड़'), right: bi('ran away', 'भाग गया') },
          ],
        },
        {
          prompt: bi('Swap ल → ह and स → भ.', 'ल → ह और स → भ बदलो।'),
          pairs: ['लाथी', 'सारत', 'लरा'].map(w => ({ left: hi(w), right: hi(swapLetters(w, DECODE)) })),
        },
        {
          prompt: bi('Match the word with its sentence.', 'शब्द को उसके वाक्य से मिलाओ।'),
          pairs: NEW_SENTENCES.slice(0, 3).map(([w, sn]) => ({ left: hi(w), right: hi(sn.replace(w, '…')) })),
        },
      ],
    },
    {
      id: 'c3-hindi-ch8-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Land and water, or land only?', 'जल-थल दोनों या सिर्फ़ थल?'),
          bins: [bi('land and water', 'जल और थल'), bi('land only', 'सिर्फ़ थल')],
          items: [...LAND_AND_WATER.map(a => ({ text: hi(a), bin: 0 })), ...LAND_ONLY.map(a => ({ text: hi(a), bin: 1 }))],
        },
        {
          prompt: bi('One or many?', 'एक या अनेक?'),
          bins: [bi('one', 'एक'), bi('many', 'अनेक')],
          items: [
            ...PLURALS.slice(0, 3).map(([one]) => ({ text: hi(one), bin: 0 })),
            ...PLURALS.slice(3).map(([, many]) => ({ text: hi(many), bin: 1 })),
          ],
        },
        {
          prompt: bi('A water source or not?', 'पानी का स्रोत है या नहीं?'),
          bins: [bi('water source', 'पानी का स्रोत'), bi('not a source', 'स्रोत नहीं')],
          items: [
            { text: hi('तालाब'), bin: 0 },
            { text: hi('कुआँ'), bin: 0 },
            { text: hi('झरना'), bin: 0 },
            { text: hi('नदी'), bin: 0 },
            { text: hi('पेड़'), bin: 1 },
            { text: hi('पत्थर'), bin: 1 },
            { text: hi('पहाड़'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who said it?', 'किसने कहा?'),
          bins: [hi('मगरमच्छ'), hi('गीदड़')],
          items: [
            { text: bi('I am so hungry.', 'मुझे बहुत भूख लगी है।'), bin: 0 },
            { text: bi('Find me a way!', 'कोई उपाय करो!'), bin: 0 },
            { text: bi('Is he really dead?', 'क्या यह सचमुच मरा?'), bin: 1 },
            { text: bi('Now I can drink.', 'अब मैं पानी पी सकूँगा।'), bin: 1 },
          ],
        },
        {
          prompt: bi('Happy or sad?', 'खुश या दुखी?'),
          bins: [bi('happy', 'खुश'), bi('sad', 'दुखी')],
          items: [
            { text: bi('the jackal can drink', 'गीदड़ पानी पी सकेगा'), bin: 0 },
            { text: bi('the jackal escapes', 'गीदड़ बच निकला'), bin: 0 },
            { text: bi('the crocodile is hungry', 'मगरमच्छ भूखा है'), bin: 1 },
            { text: bi('the plan failed', 'तरकीब बेकार गई'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch8-order',
      kind: 'order',
      title: bi('What happened next?', 'आगे क्या हुआ?'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The story, from the start.', 'कहानी, शुरू से।'),
          items: [bi('the fish are gone', 'मछलियाँ खत्म'), bi('the tortoise makes a plan', 'कछुआ तरकीब सोचता है'), bi('the crocodile plays dead', 'मगरमच्छ मरने का नाटक करता है'), bi('the tail wags', 'पूँछ हिलती है'), bi('the jackal runs off', 'गीदड़ भाग जाता है')],
        },
        {
          prompt: bi('The second scene, in order.', 'दूसरा दृश्य, क्रम से।'),
          items: [bi('the tortoise cries', 'कछुआ रोता है'), bi('the jackal comes', 'गीदड़ आता है'), bi('the jackal goes closer', 'गीदड़ पास जाता है'), bi('the jackal tests', 'गीदड़ परखता है')],
        },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('गीदड़'), hi('बहुत'), hi('चतुर'), hi('था')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('मगरमच्छ ने'), hi('अपनी'), hi('पूँछ'), hi('हिलाई')] },
        { prompt: bi('From one to many, small to big.', 'एक से बहुत तक।'), items: [hi('एक मछली'), hi('दो मछलियाँ'), hi('दस मछलियाँ'), hi('ढेर सारी मछलियाँ')] },
      ],
    },
    {
      id: 'c3-hindi-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('One मछली, many ___.', 'एक मछली, अनेक ___।'), options: [hi(manyOf('मछली')), hi('मछलीयाँ'), hi('मछले')], answer: 0, why: bi('ी becomes ियाँ.', 'ी बदलकर ियाँ।') },
        { sentence: bi('One टोपी, many ___.', 'एक टोपी, अनेक ___।'), options: [hi(manyOf('टोपी')), hi('टोपे'), hi('टोपीयाँ')], answer: 0, why: bi('टोपी becomes टोपियाँ.', 'टोपी से टोपियाँ।') },
        { sentence: bi('The jackal was very ___.', 'गीदड़ बहुत ___ था।'), options: [hi('चतुर'), hi('मूर्ख'), hi('भूखा')], answer: 0, why: bi('That is why the play is called चतुर गीदड़.', 'इसीलिए नाम है चतुर गीदड़।') },
        { sentence: bi('The tortoise whispered in his ___.', 'कछुए ने उसके ___ में कुछ कहा।'), options: [hi('कान'), hi('मुँह'), hi('पैर')], answer: 0, why: bi('A whisper goes in the ear (कान).', 'धीरे से बात कान में कहते हैं।') },
        { sentence: bi('A crocodile lives in water and on ___.', 'मगरमच्छ जल और ___ दोनों पर रहता है।'), options: [hi('थल'), hi('पेड़'), hi('आकाश')], answer: 0, why: bi('थल means land.', 'थल यानी ज़मीन।') },
      ],
    },
    {
      id: 'c3-hindi-ch8-words-quiz',
      kind: 'quiz',
      title: bi('Word fun', 'शब्दों का खेल'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which कली can never bloom?', 'कौन-सी कली कभी नहीं खिलती?'),
          options: [hi('छिपकली'), hi('गुलाब की कली'), hi('चमेली की कली')],
          answer: 0,
          why: bi('छिपकली is a lizard, not a bud!', 'छिपकली तो जीव है, फूल की कली नहीं!'),
        },
        {
          question: bi('How many are in a dozen?', 'एक दर्जन में कितने?'),
          options: [hi('12'), hi('10'), hi('20')],
          answer: 0,
          why: bi('A दर्जन is 12.', 'एक दर्जन यानी 12।'),
        },
        {
          question: bi('Which is a source of water?', 'पानी का स्रोत कौन-सा है?'),
          options: [hi('कुआँ'), hi('कुर्सी'), hi('किताब')],
          answer: 0,
          why: bi('We draw water from a कुआँ (well).', 'कुएँ से पानी निकालते हैं।'),
        },
        {
          question: bi('Swap ल → ह in लम. What word do you get?', 'लम में ल → ह करो। क्या बना?'),
          options: [hi(swapLetters('लम', DECODE)), hi('कम'), hi('दम')],
          answer: 0,
          why: bi('ल becomes ह: हम (we).', 'ल बदलकर ह: हम।'),
        },
        {
          question: bi('Which animal lives only on land?', 'कौन सिर्फ़ थल पर रहता है?'),
          options: [hi('गीदड़'), hi('मगरमच्छ'), hi('मेंढक')],
          answer: 0,
          why: bi('A jackal cannot live in water.', 'गीदड़ पानी में नहीं रह सकता।'),
        },
      ],
    },
  ],
};

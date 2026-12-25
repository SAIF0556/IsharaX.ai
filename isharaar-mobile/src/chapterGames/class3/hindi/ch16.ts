/**
 * Chapter games for Class 3 Hindi, chapter 16: Chandrayaan, a dialogue (चंद्रयान, संवाद). Book: Veena, chve116.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch16-`. Test: __tests__/chapterGames/class3/hindi/ch16.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { plane } from '@/lineart/gen/hindi/ch12-art';
import { fullMoon, lander, moonPhase, rocket, rover, ship } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { DOUBLED, MISSIONS, MOON_NAMES, WORKERS, YAAN } from '@/lineart/lessons/class3/hindi/ch16';

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 16,
  topicId: 'class3.hindi.16',
  games: [
    {
      id: 'c3-hindi-ch16-talk-quiz',
      kind: 'quiz',
      title: bi('The talk about the moon', 'चाँद पर बातचीत'),
      intro: bi('Questions on the dialogue.', 'संवाद पर सवाल।'),
      rounds: [
        {
          question: bi('What is this dialogue about?', 'यह संवाद किस विषय पर है?'),
          options: [bi('the moon and Chandrayaan', 'चाँद और चंद्रयान'), bi('a cricket match', 'क्रिकेट मैच'), bi('a village fair', 'गाँव का मेला')],
          answer: 0,
          why: bi('The teacher and children talk about the moon and Chandrayaan.', 'अध्यापिका और बच्चे चाँद और चंद्रयान की बात करते हैं।'),
        },
        {
          question: bi('How do we go to the moon?', 'चाँद तक हम किस वाहन से पहुँचते हैं?'),
          options: [bi('a rocket', 'रॉकेट'), bi('a bus', 'बस'), bi('an aeroplane', 'हवाई जहाज़')],
          answer: 0,
          why: bi('Only a rocket can travel so far.', 'इतनी दूर केवल रॉकेट जा सकता है।'),
          scene: picture(d => {
            glyph(d, rocket, { at: [120, 150], size: 50 });
            glyph(d, fullMoon, { at: [250, 60], size: 30, start: 0.4 });
          }),
        },
        {
          question: bi('Which craft landed on the moon recently?', 'हाल ही में चाँद पर सफलता से उतरने वाले यान का नाम?'),
          options: [hi('चंद्रयान-3'), hi('चंद्रयान-1'), hi('चंद्रयान-2')],
          answer: 0,
          why: bi('It landed near the moon’s south pole.', 'वह चाँद के दक्षिणी ध्रुव पर उतरा।'),
        },
        {
          question: bi('Why do scientists want to go to the moon?', 'वैज्ञानिक चाँद पर क्यों जाना चाहते हैं?'),
          options: [bi('to learn about the moon', 'चाँद के बारे में जानने के लिए'), bi('to write poems', 'कविता लिखने के लिए'), bi('to fetch water home', 'घर के लिए पानी लाने')],
          answer: 0,
          why: bi('They went to find out the moon’s secrets.', 'वे चाँद के रहस्य जानने गए थे।'),
        },
        {
          question: bi('What did चंद्रयान-1 find on the moon?', 'चंद्रयान-1 ने चाँद पर क्या पता लगाया?'),
          options: [bi('water', 'पानी'), bi('trees', 'पेड़'), bi('people', 'लोग')],
          answer: 0,
          why: bi(`${MISSIONS[0].name} ${MISSIONS[0].en}.`, `${MISSIONS[0].name} ${MISSIONS[0].hi}।`),
        },
        {
          question: bi('What is the name of the lander?', 'लैंडर का नाम क्या है?'),
          options: [hi('विक्रम'), hi('प्रज्ञान'), hi('शशि')],
          answer: 0,
          why: bi('विक्रम landed and carried the rover प्रज्ञान.', 'विक्रम उतरा और अपने साथ प्रज्ञान ले गया।'),
          scene: picture(d => {
            d.line([20, 196], [300, 196], { role: 'ink', stroke: 2.5 });
            glyph(d, lander, { at: [160, 196], size: 60, standing: true });
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch16-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about the moon and Chandrayaan.', 'चाँद और चंद्रयान के बारे में सोचो।'),
      rounds: [
        { statement: bi('चंद्रयान-2 could not land on the moon.', 'चंद्रयान-2 चाँद पर उतर नहीं पाया।'), isTrue: true, why: bi('A fault stopped it.', 'खराबी के कारण वह उतर नहीं पाया।') },
        { statement: bi('The scientists gave up after चंद्रयान-2.', 'चंद्रयान-2 के बाद वैज्ञानिकों ने हार मान ली।'), isTrue: false, why: bi('They kept working, and चंद्रयान-3 landed.', 'वे जुटे रहे, और चंद्रयान-3 उतरा।') },
        { statement: bi('India was the first to land near the moon’s south pole.', 'चाँद के दक्षिणी ध्रुव पर उतरने वाला भारत पहला देश है।'), isTrue: true, why: bi('चंद्रयान-3 did it.', 'चंद्रयान-3 ने यह किया।') },
        { statement: bi('On अमावस्या the moon is full and round.', 'अमावस्या को चाँद पूरा गोल होता है।'), isTrue: false, why: bi('On अमावस्या it is not seen; on पूर्णिमा it is full.', 'अमावस्या को चाँद नहीं दिखता; पूर्णिमा को पूरा दिखता है।') },
        { statement: bi('शशि is a name of the moon.', 'शशि चाँद का एक नाम है।'), isTrue: true, why: bi('Like चंद्रमा, इंदु and सोम.', 'जैसे चंद्रमा, इंदु और सोम।') },
        { statement: bi('जलयान flies in the air.', 'जलयान हवा में उड़ता है।'), isTrue: false, why: bi('A जलयान (ship) sails on water.', 'जलयान पानी पर चलता है।') },
      ],
    },
    {
      id: 'c3-hindi-ch16-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the worker with the work.', 'काम करने वाले को काम से मिलाओ।'),
          pairs: WORKERS.map(([w, , en, h]) => ({ left: hi(w), right: bi(en, h) })),
        },
        {
          prompt: bi('Match the यान with where it goes.', 'यान को उसकी जगह से मिलाओ।'),
          pairs: YAAN.map(([first, w]) => ({ left: hi(w), right: bi(first === 'चंद्र' ? 'to the moon' : first === 'वायु' ? 'in the air' : 'on water', first === 'चंद्र' ? 'चाँद तक' : first === 'वायु' ? 'हवा में' : 'पानी पर') })),
        },
        {
          prompt: bi('Match the mission with what happened.', 'मिशन को उसकी बात से मिलाओ।'),
          pairs: MISSIONS.map(m => ({ left: hi(m.name), right: bi(m.landed ? 'landed near the south pole' : m.name.endsWith('1') ? 'found water' : 'could not land', m.landed ? 'दक्षिणी ध्रुव पर उतरा' : m.name.endsWith('1') ? 'पानी का पता लगाया' : 'उतर नहीं पाया') })),
        },
        {
          prompt: bi('Match the word with its doubled form.', 'शब्द को उसके दोहरे रूप से मिलाओ।'),
          pairs: DOUBLED.slice(0, 4).map(([w, dw]) => ({ left: hi(w), right: hi(dw) })),
        },
        {
          prompt: bi('Match the machine with what it is.', 'मशीन को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('विक्रम'), right: bi('the lander', 'लैंडर: उतरने वाली मशीन') },
            { left: hi('प्रज्ञान'), right: bi('the rover', 'रोवर: घूमने वाली मशीन') },
            { left: hi('रॉकेट'), right: bi('carries it to the moon', 'चाँद तक ले जाता है') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch16-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('A name of the moon, or not?', 'चाँद का नाम है या नहीं?'),
          bins: [bi('the moon', 'चाँद का नाम'), bi('not the moon', 'चाँद नहीं')],
          items: [...MOON_NAMES.filter(n => n !== 'चाँद').slice(0, 4).map(n => ({ text: hi(n), bin: 0 })), { text: hi('सूरज'), bin: 1 }, { text: hi('तारा'), bin: 1 }],
        },
        {
          prompt: bi('Did it land on the moon?', 'क्या यह चाँद पर उतरा?'),
          bins: [bi('landed', 'उतरा'), bi('did not land', 'नहीं उतरा')],
          items: [
            { text: hi('चंद्रयान-3'), bin: 0 },
            { text: hi('विक्रम'), bin: 0 },
            { text: hi('प्रज्ञान'), bin: 0 },
            { text: hi('चंद्रयान-1'), bin: 1 },
            { text: hi('चंद्रयान-2'), bin: 1 },
          ],
        },
        {
          prompt: bi('Where does it go?', 'यह कहाँ चलता है?'),
          bins: [bi('air', 'हवा'), bi('water', 'पानी'), bi('space', 'अंतरिक्ष')],
          items: [
            { text: hi('वायुयान'), bin: 0 },
            { text: bi('a kite', 'पतंग'), bin: 0 },
            { text: hi('जलयान'), bin: 1 },
            { text: bi('a boat', 'नाव'), bin: 1 },
            { text: hi('चंद्रयान'), bin: 2 },
            { text: hi('रॉकेट'), bin: 2 },
          ],
        },
        {
          prompt: bi('A doubled word, or not?', 'दोहरा शब्द है या नहीं?'),
          bins: [bi('doubled', 'दोहरा'), bi('not doubled', 'दोहरा नहीं')],
          items: [...DOUBLED.slice(1).map(([, dw]) => ({ text: hi(dw), bin: 0 })), { text: hi('हँसना'), bin: 1 }, { text: hi('नाचना'), bin: 1 }],
        },
        {
          prompt: bi('What is seen in the night sky?', 'रात के आकाश में क्या दिखता है?'),
          bins: [bi('night sky', 'रात का आकाश'), bi('not there', 'वहाँ नहीं')],
          items: [
            { text: bi('the moon', 'चाँद'), bin: 0 },
            { text: bi('stars', 'तारे'), bin: 0 },
            { text: bi('clouds', 'बादल'), bin: 0 },
            { text: bi('a river', 'नदी'), bin: 1 },
            { text: bi('a bus', 'बस'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch16-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('With steady hard work, even hard work becomes ___ (a success).', 'लगातार परिश्रम से कठिन काम भी ___ हो जाता है।'),
          options: [hi('सफल'), hi('असफल'), hi('बंद')],
          answer: 0,
          why: bi('सफल means successful.', 'सफल यानी जिसमें जीत मिले।'),
        },
        {
          sentence: bi('The scientists were sad at the failure, but happy at चंद्रयान-3’s ___.', 'असफलता पर वैज्ञानिक निराश थे, पर चंद्रयान-3 की ___ पर सब प्रसन्न हुए।'),
          options: [hi('सफलता'), hi('असफलता'), hi('खराबी')],
          answer: 0,
          why: bi('सफलता is the opposite of असफलता.', 'सफलता, असफलता का उलटा है।'),
        },
        {
          sentence: bi('You know a lot, but I do not know ___ (anything).', 'तुम बहुत कुछ जानते हो, पर मैं ___ नहीं जानता।'),
          options: [hi('कुछ भी'), hi('बहुत कुछ'), hi('सब कुछ')],
          answer: 0,
          why: bi('बहुत कुछ and कुछ भी नहीं are opposites.', 'बहुत कुछ का उलटा है कुछ भी नहीं।'),
        },
        {
          sentence: bi('The moon peeps out of the clouds, then ___ again.', 'चाँद बादलों से झाँकता है, फिर ___ जाता है।'),
          options: [hi('छुप'), hi('झाँक'), hi('चमक')],
          answer: 0,
          why: bi('It hides, then peeps out: hide-and-seek.', 'छुपना और झाँकना: छुपन-छुपाई।'),
        },
        {
          sentence: bi('वायु + यान = ___', 'वायु + यान = ___'),
          options: [hi('वायुयान'), hi('जलयान'), hi('चंद्रयान')],
          answer: 0,
          why: bi('वायुयान: an aeroplane.', 'वायुयान यानी हवाई जहाज़।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch16-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The missions, in order.', 'मिशन, क्रम से।'),
          items: MISSIONS.map(m => hi(m.name)),
        },
        {
          prompt: bi('The moon from new to full.', 'चाँद, अमावस्या से पूर्णिमा तक।'),
          items: [bi('not seen', 'अमावस्या: नहीं दिखता'), bi('a thin crescent', 'पतला चाँद'), bi('half', 'आधा चाँद'), bi('full and round', 'पूर्णिमा: पूरा गोल')],
        },
        {
          prompt: bi('Chandrayaan-3, in order.', 'चंद्रयान-3, क्रम से।'),
          items: [bi('the rocket takes off', 'रॉकेट उड़ता है'), bi('it goes round the moon', 'चाँद के चक्कर लगाता है'), bi('विक्रम lands', 'विक्रम उतरता है'), bi('प्रज्ञान rolls out', 'प्रज्ञान बाहर आता है')],
        },
        {
          prompt: bi('The class, in order.', 'कक्षा में क्रम से।'),
          items: [bi('the teacher comes in', 'अध्यापिका आती हैं'), bi('the children greet her', 'बच्चे अभिवादन करते हैं'), bi('they talk about the moon', 'चाँद की बातचीत'), bi('they sing a moon song', 'चंदा वाला गाना')],
        },
        {
          prompt: bi('Make the sentence.', 'वाक्य बनाओ।'),
          items: [hi('रोवर'), hi('घूम-घूमकर'), hi('पता'), hi('लगाता है।')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch16-picture-quiz',
      kind: 'quiz',
      title: bi('What do you see?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('रॉकेट'), hi('जलयान'), hi('वायुयान')],
          answer: 0,
          why: bi('A rocket points up and flies to space.', 'रॉकेट ऊपर अंतरिक्ष की ओर जाता है।'),
          scene: picture(d => {
            glyph(d, rocket, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('वायुयान'), hi('रॉकेट'), hi('जलयान')],
          answer: 0,
          why: bi('An aeroplane flies in the air (वायु).', 'वायुयान हवा में उड़ता है।'),
          scene: picture(d => {
            glyph(d, plane, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('जलयान'), hi('वायुयान'), hi('रॉकेट')],
          answer: 0,
          why: bi('A ship sails on water (जल).', 'जलयान पानी पर चलता है।'),
          scene: picture(d => {
            glyph(d, ship, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('Which machine moves about on the moon?', 'चाँद पर घूमने वाली यह मशीन कौन-सी है?'),
          options: [hi('प्रज्ञान'), hi('विक्रम'), hi('रॉकेट')],
          answer: 0,
          why: bi('प्रज्ञान is the rover, on six wheels.', 'प्रज्ञान छह पहियों वाला रोवर है।'),
          scene: picture(d => {
            d.line([20, 196], [300, 196], { role: 'ink', stroke: 2.5 });
            glyph(d, rover, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('What is this night called?', 'इस रात को क्या कहते हैं?'),
          options: [hi('पूर्णिमा'), hi('अमावस्या'), hi('ईद')],
          answer: 0,
          why: bi('The moon is full and round.', 'चाँद पूरा गोल है।'),
          scene: picture(d => {
            moonPhase(d, [160, 110], 60, 4);
            [50, 270, 80].forEach((x, i) => thing(d, 'star', { at: [x, 40 + i * 70], size: 10 }));
          }),
        },
      ],
    },
  ],
};

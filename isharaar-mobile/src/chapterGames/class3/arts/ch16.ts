/**
 * Chapter games for Class 3 Arts, chapter 16: Imagine (कल्पना करें). Book: Bansuri – I, cebu116.pdf / chbu116.pdf.
 * Game ids start with `c3-arts-ch16-`. Test: __tests__/chapterGames/class3/arts/ch16.test.ts.
 * The games test guessing what an object has become, the same-shape rule, the two Magic Pit situations, the moods
 * that a felt beat brings, and the difference between seeing and watching closely.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';
import { front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { faceOn, frontHands, frontHead, type Mood } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { BEAT_MOODS, PEN_CAN_BE, PEN_CANNOT_BE, PENCIL_BOX_IDEAS, PRACTICE_OBJECTS, READY_STEPS } from '@/lineart/lessons/class3/arts/ch16';

/** One big actor with a face, holding something drawn by `held` at the right hand. */
const holding = (pose: FrontPose, mood: Mood, held: (d: Draw, hand: Pt) => void, extra?: (d: Draw) => void) =>
  picture(d => {
    ground(d);
    extra?.(d);
    front(d, { at: [150, 200], pose, look: 'girl', height: 160, start: 0.2 });
    const head = frontHead([150, 200], 160, pose.hipY ?? 60, pose.tilt ?? 0);
    faceOn(d, head.c, head.r, mood, { at: 0.6 });
    held(d, frontHands([150, 200], 160, pose)[1]);
  });

const stick = (a: number, len: number) => (d: Draw, h: Pt) =>
  d.line([h[0] - Math.cos(a) * 5, h[1] - Math.sin(a) * 5], [h[0] + Math.cos(a) * len, h[1] + Math.sin(a) * len], { stroke: 5, role: 'accent', at: 0.9 });

const STAND_ARM = (sh: number, el: number): FrontPose => ({ arms: [[14, 4], [sh, el]], legs: [[4, 0], [4, 0]] });

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 16,
  topicId: 'class3.arts.16',
  games: [
    {
      id: 'c3-arts-ch16-what-is-it-now',
      kind: 'quiz',
      title: bi('What is it now?', 'अब यह क्या है?'),
      intro: bi('The actor uses an object as something else. Look at how it is used and guess.', 'अभिनेता किसी चीज़ को दूसरी चीज़ बना देता है। उपयोग देखो और पहचानो।'),
      rounds: [
        {
          question: bi('The pen is now…', 'कलम अब है…'),
          options: [PEN_CAN_BE[2], PEN_CAN_BE[0], PEN_CAN_BE[1]],
          answer: 1,
          why: bi('It moves side to side at the mouth: a toothbrush.', 'मुँह पर इधर-उधर चलती है: टूथब्रश।'),
          scene: holding(STAND_ARM(120, -210), 'happy', stick(0, 26)),
        },
        {
          question: bi('The pen is now…', 'कलम अब है…'),
          options: [PEN_CAN_BE[1], PEN_CAN_BE[2], PEN_CAN_BE[0]],
          answer: 0,
          why: bi('It moves down through the hair: a comb.', 'बालों में ऊपर से नीचे चलती है: कंघी।'),
          scene: holding(STAND_ARM(160, -60), 'happy', stick(Math.PI / 2, 26)),
        },
        {
          question: bi('The pen is now…', 'कलम अब है…'),
          options: [PEN_CAN_BE[0], PEN_CANNOT_BE[0], PEN_CAN_BE[2]],
          answer: 2,
          why: bi('It stirs inside a pot: a ladle.', 'बर्तन में घुमाई जाती है: करछी।'),
          scene: holding(STAND_ARM(60, -50), 'think', stick(Math.PI / 2, 26), d => {
            d.rect([170, 170], [210, 200], { stroke: 2.5, at: 0.3 });
            thing(d, 'pot', { at: [190, 158], size: 14, start: 0.4 });
          }),
        },
        {
          question: bi('The water bottle is now…', 'पानी की बोतल अब है…'),
          options: [bi('A telescope', 'दूरबीन'), bi('A hat', 'टोपी'), bi('A bag', 'बस्ता')],
          answer: 0,
          why: bi('She looks far away through it: a telescope.', 'वह उससे दूर देख रही है: दूरबीन।'),
          scene: picture(d => {
            ground(d);
            const pose = STAND_ARM(120, -210);
            front(d, { at: [130, 200], pose, look: 'girl', height: 160, start: 0.2 });
            const head = frontHead([130, 200], 160);
            faceOn(d, head.c, head.r, 'wow', { at: 0.6 });
            d.rect([head.c[0] + 4, head.c[1] - 9], [head.c[0] + 48, head.c[1] + 5], { stroke: 3, at: 0.9 });
            thing(d, 'star', { at: [280, 40], size: 12, start: 1.2 });
          }),
        },
        {
          question: bi('The handkerchief is now…', 'रूमाल अब है…'),
          options: [bi('A plate', 'थाली'), bi('A flag', 'झंडा'), bi('A shoe', 'जूता')],
          answer: 1,
          why: bi('She waves it high above her head: a flag.', 'वह उसे सिर के ऊपर लहरा रही है: झंडा।'),
          scene: holding({ arms: [[14, 4], [165, -10]], legs: [[4, 0], [10, -6]] }, 'happy', (d, h) =>
            d.poly([h, [h[0] + 34, h[1] + 6], [h[0] + 28, h[1] + 34], [h[0] - 2, h[1] + 28]], { stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 0.9 }),
          ),
        },
        {
          question: bi('The pencil box is now…', 'पेंसिल बॉक्स अब है…'),
          options: [PENCIL_BOX_IDEAS[1], PENCIL_BOX_IDEAS[0], bi('A ball', 'गेंद')],
          answer: 1,
          why: bi('She sits and types on it: a laptop.', 'वह बैठकर उस पर टाइप कर रही है: लैपटॉप।'),
          scene: picture(d => {
            ground(d);
            const pose: FrontPose = { arms: [[40, -60], [40, -60]], legs: [[80, -160], [80, -160]], hipY: 10 };
            front(d, { at: [160, 200], pose, look: 'girl', height: 160, start: 0.2 });
            const head = frontHead([160, 200], 160, 10);
            faceOn(d, head.c, head.r, 'think', { at: 0.6 });
            d.rect([130, 184], [190, 192], { stroke: 3, at: 0.9 });
            d.poly([[133, 184], [187, 184], [181, 152], [139, 152]], { stroke: 3, fill: 'accent', fillOpacity: 0.25, at: 1.0 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch16-true-false',
      kind: 'true_false',
      title: bi('True or false: imagine', 'सही या गलत: कल्पना करो'),
      rounds: [
        { statement: bi('A situation is a set of actions done together.', 'परिस्थिति साथ-साथ किए गए कई कामों का समूह है।'), isTrue: true, why: bi('Getting ready for school has many actions in it.', 'विद्यालय के लिए तैयार होने में कई काम हैं।') },
        { statement: bi('A pen can be used as a helmet.', 'कलम को हेलमेट की तरह उपयोग कर सकते हैं।'), isTrue: false, why: bi('A helmet is round and big; a pen is long and thin.', 'हेलमेट गोल और बड़ा है; कलम लंबी और पतली।') },
        { statement: bi('In object improvisation you may copy what a friend did.', 'वस्तु वाले खेल में दोस्त का किया दोहरा सकते हो।'), isTrue: false, why: bi('Each child must find a new use.', 'हर बच्चे को नया उपयोग ढूँढना है।') },
        { statement: bi('Situations can come from your life or your imagination.', 'परिस्थितियाँ जीवन से या कल्पना से आ सकती हैं।'), isTrue: true, why: bi('Things you have seen, been through, or made up.', 'जो देखा, जिया, या सोचा हो।') },
        { statement: bi('Watching closely means paying attention to understand.', 'ध्यान से देखना यानी समझने के लिए ध्यान देना।'), isTrue: true, why: bi('Like watching your teacher sign.', 'जैसे शिक्षक के संकेत देखना।') },
        { statement: bi('We need to talk to tell a story in theatre.', 'रंगमंच में कहानी कहने के लिए बोलना ज़रूरी है।'), isTrue: false, why: bi('Face, body and beats can tell a story with no words.', 'चेहरा, शरीर और थाप बिना शब्दों के कहानी कहते हैं।') },
      ],
    },
    {
      id: 'c3-arts-ch16-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the action to how you show the pen.', 'काम को कलम दिखाने के ढंग से मिलाओ।'),
          pairs: [
            { left: PEN_CAN_BE[0], right: bi('Move it at your mouth', 'मुँह पर चलाओ') },
            { left: PEN_CAN_BE[1], right: bi('Pull it through your hair', 'बालों में चलाओ') },
            { left: PEN_CAN_BE[2], right: bi('Stir it in a pot', 'बर्तन में घुमाओ') },
          ],
          why: bi('The way you use it tells what it is.', 'उपयोग का ढंग बताता है कि वह क्या है।'),
        },
        {
          prompt: bi('Match the object to a new use.', 'चीज़ को नए उपयोग से मिलाओ।'),
          pairs: [
            { left: PRACTICE_OBJECTS.bottle, right: bi('A telescope', 'दूरबीन') },
            { left: PRACTICE_OBJECTS.handkerchief, right: bi('A flag', 'झंडा') },
            { left: PRACTICE_OBJECTS.pencilBox, right: PENCIL_BOX_IDEAS[0] },
          ],
          why: bi('Each new use has a similar shape.', 'हर नए उपयोग का आकार मिलता-जुलता है।'),
        },
        {
          prompt: bi('Match the beat you feel to its mood.', 'महसूस हुई थाप को भाव से मिलाओ।'),
          pairs: [
            { left: BEAT_MOODS.slow.beat, right: BEAT_MOODS.slow.mood },
            { left: BEAT_MOODS.quick.beat, right: BEAT_MOODS.quick.mood },
            { left: bi('No beat at all', 'कोई थाप नहीं'), right: bi('Still and calm', 'शांत और स्थिर') },
          ],
          why: bi('Different beats bring different feelings.', 'अलग थाप अलग भाव जगाती है।'),
        },
        {
          prompt: bi('Match the person to the situation.', 'व्यक्ति को परिस्थिति से मिलाओ।'),
          pairs: [
            { left: bi('Patient', 'रोगी'), right: bi('Holds a hurt knee', 'चोट लगा घुटना पकड़ता है') },
            { left: bi('Doctor', 'चिकित्सक'), right: bi('Checks the knee', 'घुटना जाँचता है') },
            { left: bi('Child going to school', 'विद्यालय जाता बच्चा'), right: bi('Puts on a bag', 'बस्ता पहनता है') },
          ],
          why: bi('Each person has their own actions.', 'हर व्यक्ति के अपने काम होते हैं।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Situation', 'परिस्थिति'), right: bi('Actions done together', 'साथ किए कई काम') },
            { left: bi('Imagination', 'कल्पना'), right: bi('Pictures in your mind', 'मन के चित्र') },
            { left: bi('Watching closely', 'ध्यान से देखना'), right: bi('Looking to understand', 'समझने के लिए देखना') },
          ],
          why: bi('These are the big ideas of the chapter.', 'ये इस अध्याय के मुख्य विचार हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch16-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Can a pen become this? Think of the shape.', 'क्या कलम यह बन सकती है? आकार सोचो।'),
          bins: [bi('Yes, same shape', 'हाँ, वही आकार'), bi('No, other shape', 'नहीं, अलग आकार')],
          items: [
            { text: PEN_CAN_BE[0], bin: 0 },
            { text: PEN_CANNOT_BE[0], bin: 1 },
            { text: PEN_CAN_BE[1], bin: 0 },
            { text: PEN_CANNOT_BE[1], bin: 1 },
            { text: PEN_CAN_BE[2], bin: 0 },
            { text: PEN_CANNOT_BE[2], bin: 1 },
          ],
          why: bi('Long and thin things match a pen. Big or wide things do not.', 'लंबी, पतली चीज़ें कलम जैसी हैं। बड़ी या चौड़ी नहीं।'),
        },
        {
          prompt: bi('Which situation is this action part of?', 'यह काम किस परिस्थिति का है?'),
          bins: [bi('Ready for school', 'विद्यालय की तैयारी'), bi('Fall and doctor', 'गिरना और चिकित्सक')],
          items: [
            { text: READY_STEPS[0], bin: 0 },
            { text: bi('Trip and fall', 'ठोकर खाकर गिरो'), bin: 1 },
            { text: READY_STEPS[2], bin: 0 },
            { text: bi('Hold your hurt knee', 'चोट वाला घुटना पकड़ो'), bin: 1 },
            { text: READY_STEPS[3], bin: 0 },
            { text: bi('The doctor checks you', 'चिकित्सक जाँचता है'), bin: 1 },
          ],
          why: bi('Each situation is its own set of actions.', 'हर परिस्थिति के अपने काम हैं।'),
        },
        {
          prompt: bi('Which mood does it fit?', 'यह किस भाव से मेल खाता है?'),
          bins: [BEAT_MOODS.quick.mood, BEAT_MOODS.slow.mood],
          items: [
            { text: bi('Jumping with joy', 'खुशी से उछलना'), bin: 0 },
            { text: bi('Tiptoeing in the dark', 'अँधेरे में दबे पाँव'), bin: 1 },
            { text: bi('Bunting and lights', 'झंडियाँ और रोशनी'), bin: 0 },
            { text: bi('Looking around slowly', 'धीरे-धीरे चारों ओर देखना'), bin: 1 },
            { text: bi('Clapping hands high', 'ऊपर हाथ उठाकर ताली'), bin: 0 },
            { text: bi('A big moon and tall trees', 'बड़ा चाँद और ऊँचे पेड़'), bin: 1 },
          ],
          why: bi('A festival is lively; a mystery is slow and careful.', 'त्योहार जोशीला है; रहस्य धीमा और सतर्क।'),
        },
        {
          prompt: bi('Seeing, or watching closely?', 'देखना या ध्यान से देखना?'),
          bins: [bi('Just seeing', 'बस देखना'), bi('Watching closely', 'ध्यान से देखना')],
          items: [
            { text: bi('Cars pass by the window', 'खिड़की से गाड़ियाँ गुज़रती हैं'), bin: 0 },
            { text: bi('Your teacher signs a story', 'शिक्षक संकेतों में कहानी कहते हैं'), bin: 1 },
            { text: bi('Birds fly far away', 'पक्षी दूर उड़ते हैं'), bin: 0 },
            { text: bi('A friend shows a new game', 'दोस्त नया खेल दिखाता है'), bin: 1 },
            { text: bi('People walk in the market', 'बाज़ार में लोग चलते हैं'), bin: 0 },
            { text: bi('You copy a dance step', 'तुम नृत्य का कदम दोहराते हो'), bin: 1 },
          ],
          why: bi('We watch closely when we want to understand and reply.', 'समझने और जवाब देने के लिए ध्यान से देखते हैं।'),
        },
        {
          prompt: bi('Is the object small or bigger?', 'चीज़ छोटी है या बड़ी?'),
          bins: [bi('Small: start here', 'छोटी: यहाँ से शुरू'), bi('Bigger: harder', 'बड़ी: और कठिन')],
          items: [
            { text: bi('Pen', 'कलम'), bin: 0 },
            { text: bi('Book', 'किताब'), bin: 1 },
            { text: bi('Chalk', 'चॉक'), bin: 0 },
            { text: bi('School bag', 'बस्ता'), bin: 1 },
            { text: bi('Duster', 'डस्टर'), bin: 0 },
          ],
          why: bi('Start with small classroom things, then try bigger ones.', 'पहले कक्षा की छोटी चीज़ें, फिर बड़ी।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch16-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Getting ready for school. Put it in order.', 'विद्यालय के लिए तैयार होना। क्रम से लगाओ।'),
          items: [...READY_STEPS],
          why: bi('Wake, brush, bag, then walk.', 'जागो, ब्रश, बस्ता, फिर चलो।'),
        },
        {
          prompt: bi('Falling down. Put it in order.', 'गिरना। क्रम से लगाओ।'),
          items: [bi('Run and play', 'दौड़ो और खेलो'), bi('Trip and fall', 'ठोकर खाकर गिरो'), bi('Hold your hurt knee', 'चोट वाला घुटना पकड़ो'), bi('The doctor checks you', 'चिकित्सक जाँचता है')],
          why: bi('First play, then the fall, the hurt, and the doctor.', 'पहले खेल, फिर गिरना, चोट, और चिकित्सक।'),
        },
        {
          prompt: bi('Object improvisation. Put the steps in order.', 'वस्तु का नया उपयोग। कदम क्रम से लगाओ।'),
          items: [
            bi('The teacher gives you an object', 'शिक्षक एक चीज़ देते हैं'),
            bi('Use it as something else', 'उसे दूसरी चीज़ बनाओ'),
            bi('Friends guess what it is', 'दोस्त पहचानते हैं'),
            bi('Pass it to the next child', 'अगले बच्चे को दो'),
          ],
          why: bi('Get it, use it, others guess, pass it on.', 'लो, उपयोग करो, बाकी पहचानें, आगे दो।'),
        },
        {
          prompt: bi('Feel a mood. Put the steps in order.', 'भाव महसूस करो। कदम क्रम से लगाओ।'),
          items: [bi('Close your eyes', 'आँखें बंद करो'), bi('Feel the drum beat', 'ढोल की थाप महसूस करो'), bi('Open your eyes', 'आँखें खोलो'), bi('Move to show the mood', 'भाव दिखाते हुए हिलो')],
          why: bi('Feel first with eyes closed, then answer with your body.', 'पहले आँखें बंद कर महसूस करो, फिर शरीर से जवाब दो।'),
        },
        {
          prompt: bi('From smallest to biggest object.', 'सबसे छोटी से सबसे बड़ी चीज़।'),
          items: [bi('Chalk', 'चॉक'), bi('Pen', 'कलम'), bi('Book', 'किताब'), bi('School bag', 'बस्ता')],
          why: bi('Level one uses small things; level two uses bigger things.', 'स्तर 1 में छोटी चीज़ें; स्तर 2 में बड़ी।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch16-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A pen can become a comb because the ___ is similar.', 'कलम कंघी बन सकती है क्योंकि ___ मिलता-जुलता है।'),
          options: [bi('colour', 'रंग'), bi('shape', 'आकार'), bi('price', 'दाम')],
          answer: 1,
          why: bi('Both are long and thin.', 'दोनों लंबे और पतले हैं।'),
        },
        {
          sentence: bi('In the doctor situation, one child is the patient and one is the ___.', 'चिकित्सक वाली परिस्थिति में एक रोगी है और एक ___।'),
          options: [bi('doctor', 'चिकित्सक'), bi('teacher', 'शिक्षक'), bi('driver', 'चालक')],
          answer: 0,
          why: bi('The second child joins as the doctor.', 'दूसरा बच्चा चिकित्सक बनकर जुड़ता है।'),
        },
        {
          sentence: bi('New worlds and new people come from your ___.', 'नई दुनिया और नए लोग तुम्हारी ___ से आते हैं।'),
          options: [bi('shoes', 'जूतों'), bi('bag', 'बस्ते'), bi('imagination', 'कल्पना')],
          answer: 2,
          why: bi('What you think can become real on stage.', 'जो तुम सोचते हो, मंच पर सच बन सकता है।'),
        },
        {
          sentence: bi('A slow, deep beat may feel like ___.', 'धीमी, गहरी थाप ___ जैसी लग सकती है।'),
          options: [BEAT_MOODS.quick.mood, BEAT_MOODS.slow.mood, bi('a race', 'दौड़')],
          answer: 1,
          why: bi('Slow and deep feels mysterious.', 'धीमी और गहरी थाप रहस्यमय लगती है।'),
        },
        {
          sentence: bi('In the game, friends ___ the situation. No talking!', 'खेल में दोस्त परिस्थिति ___ हैं। बोलना नहीं!'),
          options: [bi('guess', 'पहचानते'), bi('draw', 'बनाते'), bi('sell', 'बेचते')],
          answer: 0,
          why: bi('The actor shows it and the others guess.', 'अभिनेता दिखाता है और बाकी पहचानते हैं।'),
        },
        {
          sentence: bi('A handkerchief waved high can be a ___.', 'ऊपर लहराया रूमाल ___ बन सकता है।'),
          options: [bi('flag', 'झंडा'), bi('spoon', 'चम्मच'), bi('chair', 'कुर्सी')],
          answer: 0,
          why: bi('It is flat and soft, like a flag.', 'वह पतला और मुलायम है, झंडे जैसा।'),
        },
      ],
    },
  ],
};

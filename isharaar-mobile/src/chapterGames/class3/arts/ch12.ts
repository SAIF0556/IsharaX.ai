/**
 * Chapter games for Class 3 Arts, chapter 12: Dance for Joy (आनंद के लिए नृत्य). Book: Bansuri – I, cebu112.pdf / chbu112.pdf.
 * Game ids start with `c3-arts-ch12-`. Test: __tests__/chapterGames/class3/arts/ch12.test.ts.
 * The games test the large and tiny body parts, breathing with the hands, the routine told as a dance, counting
 * up and down, and folk dance.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { front } from '@/lineart/gen/figures';
import { arrow, bigFace, footSide, type FaceParts } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { COUNT_UP_DOWN, LARGE_PARTS, ROUTINE, TINY_PARTS } from '@/lineart/lessons/class3/arts/ch12';
import type { Bi } from '@/lineart/scene';

const [HEAD, ARMS, LEGS, WAIST] = LARGE_PARTS;
const T = TINY_PARTS;

/** A big face with an arrow pointing at one of its parts. */
const faceScene = (part: keyof FaceParts, from: [number, number]) =>
  picture(d => {
    const f = bigFace(d, [160, 120], 80);
    arrow(d, from, f[part], { at: 1.6, role: 'accent', stroke: 3 });
  });

/** A child (arms out) with an arrow pointing at a large part. */
const bodyScene = (to: (k: number) => [number, number], from: [number, number]) =>
  picture((d: Draw) => {
    const k = 170 / 135;
    front(d, { at: [160, 214], pose: 'armsOut', look: 'girl', height: 170 });
    arrow(d, from, to(k), { at: 0.8, role: 'accent', stroke: 3 });
  });

const routine = (i: number): Bi => ROUTINE[i] ?? same('');

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 12,
  topicId: 'class3.arts.12',
  games: [
    {
      id: 'c3-arts-ch12-part-quiz',
      kind: 'quiz',
      title: bi('Name the body part', 'शरीर का अंग पहचानो'),
      intro: bi('Look where the arrow points. Choose the name of that part.', 'देखो तीर कहाँ है। उस अंग का नाम चुनो।'),
      rounds: [
        {
          question: bi('Which part does the arrow show?', 'तीर कौन-सा अंग दिखाता है?'),
          options: [T.eyes, T.eyebrows, T.cheeks],
          answer: 1,
          why: bi('The eyebrows are the lines of hair above the eyes.', 'भौंहें आँखों के ऊपर बालों की रेखाएँ हैं।'),
          scene: faceScene('eyebrow', [280, 30]),
        },
        {
          question: bi('Which part does the arrow show?', 'तीर कौन-सा अंग दिखाता है?'),
          options: [T.lips, T.nose, T.chin],
          answer: 0,
          why: bi('The lips are around the mouth.', 'होंठ मुँह के चारों ओर होते हैं।'),
          scene: faceScene('lips', [290, 150]),
        },
        {
          question: bi('Which part does the arrow show?', 'तीर कौन-सा अंग दिखाता है?'),
          options: [T.jaw, T.teeth, T.chin],
          answer: 2,
          why: bi('The chin is at the very bottom of the face.', 'ठुड्डी चेहरे के सबसे नीचे होती है।'),
          scene: faceScene('chin', [260, 230]),
        },
        {
          question: bi('Which part does the arrow show?', 'तीर कौन-सा अंग दिखाता है?'),
          options: [T.cheeks, T.eyes, T.tongue],
          answer: 0,
          why: bi('The cheeks are on each side of the nose.', 'गाल नाक के दोनों ओर होते हैं।'),
          scene: faceScene('cheek', [296, 110]),
        },
        {
          question: bi('Which large part does the arrow show?', 'तीर कौन-सा बड़ा अंग दिखाता है?'),
          options: [HEAD, WAIST, ARMS],
          answer: 1,
          why: bi('The waist is in the middle of the body, where the legs begin.', 'कमर शरीर के बीच में है, जहाँ से पैर शुरू होते हैं।'),
          scene: bodyScene(k => [168, 214 - 60 * k], [270, 120]),
        },
        {
          question: bi('Which part does the arrow show?', 'तीर कौन-सा अंग दिखाता है?'),
          options: [T.toes, T.fingers, T.heels],
          answer: 2,
          why: bi('The heel is the back of the foot.', 'एड़ी पैर का पिछला भाग है।'),
          scene: picture(d => {
            d.line([30, 190], [300, 190], { role: 'grid', stroke: 2 });
            const f = footSide(d, [170, 190], 200);
            arrow(d, [40, 110], [f.heel[0] + 2, f.heel[1] - 10], { at: 0.8, role: 'accent', stroke: 3 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: dance for joy', 'सही या गलत: आनंद के लिए नृत्य'),
      rounds: [
        { statement: bi('A dance can tell a story without any words.', 'नृत्य बिना शब्दों के भी कहानी कह सकता है।'), isTrue: true, why: bi('The whole body tells the story.', 'पूरा शरीर कहानी कहता है।') },
        { statement: bi('The waist is a tiny body part.', 'कमर शरीर का छोटा अंग है।'), isTrue: false, why: bi('The head, arms, legs and waist are the large parts.', 'सिर, हाथ, पैर और कमर बड़े अंग हैं।') },
        { statement: bi('We breathe in while we raise our hands.', 'हाथ ऊपर उठाते समय हम साँस अंदर लेते हैं।'), isTrue: true, why: bi('Hands up, breathe in. Hands down, breathe out.', 'हाथ ऊपर, साँस अंदर। हाथ नीचे, साँस बाहर।') },
        { statement: bi('The eyebrows and the chin are tiny body parts.', 'भौंहें और ठुड्डी शरीर के छोटे अंग हैं।'), isTrue: true, why: bi('They are small parts of the face.', 'ये चेहरे के छोटे अंग हैं।') },
        { statement: bi('Every region of India has the same folk dance.', 'भारत के हर क्षेत्र का लोक नृत्य एक जैसा है।'), isTrue: false, why: bi('Folk dances change from one region to another.', 'लोक नृत्य एक क्षेत्र से दूसरे क्षेत्र में बदल जाते हैं।') },
        { statement: bi('To show riding a bicycle, a dancer needs a real bicycle.', 'साइकिल चलाना दिखाने के लिए नर्तक को असली साइकिल चाहिए।'), isTrue: false, why: bi('The hands hold a handle that is not there, and the legs go round.', 'हाथ बिना हैंडल के पकड़ते हैं और पैर गोल घूमते हैं।') },
      ],
    },
    {
      id: 'c3-arts-ch12-match',
      kind: 'match',
      title: bi('Match the moves', 'चालें मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the part of your day to the dance move.', 'दिनचर्या के काम को नृत्य की चाल से मिलाओ।'),
          pairs: [
            { left: routine(0), right: bi('Arms up, a big stretch', 'हाथ ऊपर, लंबी अंगड़ाई') },
            { left: routine(1), right: bi('Hand to the mouth', 'हाथ मुँह तक') },
            { left: routine(4), right: bi('Legs go round', 'पैर गोल घूमते हैं') },
            { left: routine(5), right: bi('Slow steps with a stick', 'छड़ी के साथ धीमे कदम') },
            { left: routine(6), right: bi('Arms move like wings', 'हाथ पंखों की तरह') },
          ],
          why: bi('Each move copies what we really do.', 'हर चाल असली काम की नकल है।'),
        },
        {
          prompt: bi('Match the body part to what it does in the outdoor dance.', 'बाहर वाले नृत्य में अंग को उसके काम से मिलाओ।'),
          pairs: [
            { left: HEAD, right: bi('Nods', 'हिलता है') },
            { left: T.eyes, right: bi('Look around', 'चारों ओर देखती हैं') },
            { left: LEGS, right: bi('Hop and take big steps', 'उछलते और बड़े कदम लेते हैं') },
            { left: T.fingers, right: bi('Make hand shapes', 'मुद्राएँ बनाती हैं') },
          ],
          why: bi('Large and tiny parts all help to tell the story.', 'बड़े और छोटे सभी अंग कहानी कहने में मदद करते हैं।'),
        },
        {
          prompt: bi('Match the move to the breath.', 'चाल को साँस से मिलाओ।'),
          pairs: [
            { left: bi('Hands go up', 'हाथ ऊपर जाते हैं'), right: bi('Breathe in', 'साँस अंदर') },
            { left: bi('Hands come down', 'हाथ नीचे आते हैं'), right: bi('Breathe out', 'साँस बाहर') },
            { left: bi('A rhythm of four', 'चार की लय'), right: same('1, 2, 3, 4') },
          ],
          why: bi('Breathing in a rhythm, as in yoga, gives energy.', 'योग की तरह लय में साँस लेने से ऊर्जा मिलती है।'),
        },
        {
          prompt: bi('Match the tiny part to where it is.', 'छोटे अंग को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: T.eyebrows, right: bi('Above the eyes', 'आँखों के ऊपर') },
            { left: T.chin, right: bi('Below the lips', 'होंठों के नीचे') },
            { left: T.ankles, right: bi('Above the heel', 'एड़ी के ऊपर') },
            { left: T.fingers, right: bi('On the hands', 'हाथों पर') },
          ],
          why: bi('Find each part on your own body.', 'हर अंग अपने शरीर पर ढूँढो।'),
        },
        {
          prompt: bi('Match the nature move to what you copy.', 'प्रकृति की चाल को उससे मिलाओ जिसकी नकल है।'),
          pairs: [
            { left: bi('Flap the arms', 'हाथ फड़फड़ाओ'), right: bi('A bird', 'पक्षी') },
            { left: bi('Stand still on one leg', 'एक पैर पर स्थिर खड़े रहो'), right: bi('A tree', 'पेड़') },
            { left: bi('Walk slowly with a stick', 'छड़ी लेकर धीरे चलो'), right: bi('An old person', 'बूढ़ा व्यक्ति') },
          ],
          why: bi('We watch how they move, then copy it with our body.', 'हम देखते हैं वे कैसे चलते हैं, फिर शरीर से नकल करते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch12-sort',
      kind: 'sort',
      title: bi('Large or tiny?', 'बड़ा या छोटा?'),
      rounds: [
        {
          prompt: bi('Sort the body parts.', 'शरीर के अंगों को छाँटो।'),
          bins: [bi('Large parts', 'बड़े अंग'), bi('Tiny parts', 'छोटे अंग')],
          items: [
            { text: HEAD, bin: 0 },
            { text: T.eyes, bin: 1 },
            { text: ARMS, bin: 0 },
            { text: T.nose, bin: 1 },
            { text: T.lips, bin: 1 },
          ],
          why: bi('The head and arms are large. Eyes, nose and lips are tiny.', 'सिर और हाथ बड़े अंग हैं। आँखें, नाक और होंठ छोटे।'),
        },
        {
          prompt: bi('Sort the body parts.', 'शरीर के अंगों को छाँटो।'),
          bins: [bi('Large parts', 'बड़े अंग'), bi('Tiny parts', 'छोटे अंग')],
          items: [
            { text: LEGS, bin: 0 },
            { text: WAIST, bin: 0 },
            { text: T.toes, bin: 1 },
            { text: T.heels, bin: 1 },
            { text: T.ankles, bin: 1 },
          ],
          why: bi('Legs and the waist are large. Toes, heels and ankles are tiny.', 'पैर और कमर बड़े अंग हैं। अँगूठे, एड़ी और टखने छोटे।'),
        },
        {
          prompt: bi('Sort the body parts.', 'शरीर के अंगों को छाँटो।'),
          bins: [bi('Large parts', 'बड़े अंग'), bi('Tiny parts', 'छोटे अंग')],
          items: [
            { text: T.shoulders, bin: 1 },
            { text: HEAD, bin: 0 },
            { text: T.teeth, bin: 1 },
            { text: T.tongue, bin: 1 },
            { text: LEGS, bin: 0 },
            { text: T.jaw, bin: 1 },
          ],
          why: bi('Only the head, arms, legs and waist are large parts.', 'केवल सिर, हाथ, पैर और कमर बड़े अंग हैं।'),
        },
        {
          prompt: bi('Is it on the face or on the feet?', 'यह चेहरे पर है या पैरों में?'),
          bins: [bi('Face', 'चेहरा'), bi('Feet', 'पैर')],
          items: [
            { text: T.cheeks, bin: 0 },
            { text: T.heels, bin: 1 },
            { text: T.eyebrows, bin: 0 },
            { text: T.toes, bin: 1 },
            { text: T.chin, bin: 0 },
            { text: T.ankles, bin: 1 },
          ],
          why: bi('Cheeks, eyebrows and the chin are on the face. Heels, toes and ankles are on the feet.', 'गाल, भौंहें और ठुड्डी चेहरे पर हैं। एड़ी, अँगूठे और टखने पैरों में।'),
        },
        {
          prompt: bi('Is it a folk dance idea or not?', 'यह लोक नृत्य की बात है या नहीं?'),
          bins: [bi('Folk dance', 'लोक नृत्य'), bi('Not folk dance', 'लोक नृत्य नहीं')],
          items: [
            { text: bi('Traditional', 'पारंपरिक'), bin: 0 },
            { text: bi('Danced by a community', 'समुदाय मिलकर करता है'), bin: 0 },
            { text: bi('Danced at festivals', 'त्योहारों पर'), bin: 0 },
            { text: bi('Danced alone, in secret', 'अकेले, छिपकर'), bin: 1 },
            { text: bi('The same in every region', 'हर क्षेत्र में एक जैसा'), bin: 1 },
          ],
          why: bi('A folk dance is traditional, shared by a community, and differs by region.', 'लोक नृत्य पारंपरिक है, समुदाय का है, और हर क्षेत्र में अलग है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch12-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Put the routine dance in the book’s order.', 'दिनचर्या नृत्य को किताब के क्रम में लगाओ।'),
          items: [routine(0), routine(1), routine(3), routine(4)],
          why: bi('Wake up, have breakfast, do homework, ride the bicycle.', 'जागना, नाश्ता, गृहकार्य, फिर साइकिल।'),
        },
        {
          prompt: bi('Breathing in dance: put the steps in order.', 'नृत्य में साँस: कदम क्रम से लगाओ।'),
          items: [bi('Stand tall', 'सीधे खड़े हो'), bi('Raise the hands, breathe in', 'हाथ उठाओ, साँस अंदर'), bi('Lower the hands, breathe out', 'हाथ नीचे, साँस बाहर')],
          why: bi('Breathe in as the hands rise, out as they come down.', 'हाथ उठें तो साँस अंदर, नीचे आएँ तो बाहर।'),
        },
        {
          prompt: bi('Put the parts of the face in order, from top to bottom.', 'चेहरे के अंगों को ऊपर से नीचे क्रम में लगाओ।'),
          items: [T.eyebrows, T.eyes, T.nose, T.lips, T.chin],
          why: bi('Eyebrows are at the top. The chin is at the bottom.', 'भौंहें सबसे ऊपर हैं। ठुड्डी सबसे नीचे।'),
        },
        {
          prompt: bi('Put the body parts in order, from top to bottom.', 'शरीर के अंगों को ऊपर से नीचे क्रम में लगाओ।'),
          items: [HEAD, T.shoulders, WAIST, T.ankles, T.toes],
          why: bi('Head, shoulders, waist, then down to the ankles and toes.', 'सिर, कंधे, कमर, फिर नीचे टखने और अँगूठे।'),
        },
        {
          prompt: bi('Make your own dance story. Put the steps in order.', 'अपनी नृत्य कहानी बनाओ। कदम क्रम से लगाओ।'),
          items: [bi('Choose a story from your day', 'अपने दिन से एक कहानी चुनो'), bi('Show it with large parts', 'बड़े अंगों से दिखाओ'), bi('Add tiny parts like the eyes', 'आँखों जैसे छोटे अंग जोड़ो'), bi('Dance it for your friends', 'दोस्तों के लिए नाचो')],
          why: bi('First the idea, then the big moves, then the small details.', 'पहले विचार, फिर बड़ी चालें, फिर छोटी बातें।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('In dance, body parts are large or ___.', 'नृत्य में शरीर के अंग बड़े या ___ होते हैं।'),
          options: [bi('tiny', 'छोटे'), bi('loud', 'तेज़'), bi('wet', 'गीले')],
          answer: 0,
          why: bi('The book sorts the body parts into large and tiny.', 'किताब अंगों को बड़े और छोटे में बाँटती है।'),
        },
        {
          sentence: bi('We breathe ___ while raising our hands.', 'हाथ उठाते समय हम साँस ___ लेते हैं।'),
          options: [bi('out', 'बाहर'), bi('in', 'अंदर')],
          answer: 1,
          why: bi('Hands up, breathe in.', 'हाथ ऊपर, साँस अंदर।'),
        },
        {
          sentence: bi('After 1, 2, 3, 4 the count goes ___.', '1, 2, 3, 4 के बाद गिनती ___ चलती है।'),
          options: [same('5, 6, 7, 8'), same(COUNT_UP_DOWN.slice(4).join(', ')), same('2, 4, 6, 8')],
          answer: 1,
          why: bi('Count up to four, then back down.', 'चार तक गिनो, फिर वापस नीचे।'),
        },
        {
          sentence: bi('The head, arms, legs and ___ are large parts.', 'सिर, हाथ, पैर और ___ बड़े अंग हैं।'),
          options: [T.nose, T.fingers, WAIST],
          answer: 2,
          why: bi('The waist is the fourth large part.', 'कमर चौथा बड़ा अंग है।'),
        },
        {
          sentence: bi('A folk dance is often danced at ___.', 'लोक नृत्य अक्सर ___ पर किया जाता है।'),
          options: [bi('festivals', 'त्योहारों'), bi('bedtime', 'सोने के समय')],
          answer: 0,
          why: bi('A community dances together when it celebrates.', 'उत्सव में समुदाय मिलकर नाचता है।'),
        },
      ],
    },
  ],
};

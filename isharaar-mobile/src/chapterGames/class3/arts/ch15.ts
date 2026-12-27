/**
 * Chapter games for Class 3 Arts, chapter 15: Explore (आइए, पता लगाएँ). Book: Bansuri – I, cebu115.pdf / chbu115.pdf.
 * Game ids start with `c3-arts-ch15-`. Test: __tests__/chapterGames/class3/arts/ch15.test.ts.
 * The games test reading body language and faces, the speed numbers, the swapped and food-word commands, gestures
 * and postures, the Magic Pit objects, and the space around and within you.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { front, ground, type FrontPose } from '@/lineart/gen/figures';
import { ellipsePts, faceOn, frontHead, guessMark, shake, windLines, type Mood } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { ACTIONS, FOOD_WORDS, FREEZE_ACTIONS, GESTURES, PIT_OBJECTS, PIT_PAIRS, POSTURES, SITUATIONS, SPEED } from '@/lineart/lessons/class3/arts/ch15';

/** One big actor with a face, plus whatever is around them. */
const actorScene = (pose: FrontPose, mood: Mood, extra?: (d: Draw) => void) =>
  picture(d => {
    ground(d);
    extra?.(d);
    front(d, { at: [160, 200], pose, look: 'girl', height: 160, start: 0.2 });
    const head = frontHead([160, 200], 160, pose.hipY ?? 60, pose.tilt ?? 0);
    faceOn(d, head.c, head.r, mood, { at: 0.6 });
  });

const [IDLI, VADA, SAMBHAR] = FOOD_WORDS;
const [PEN, BOOK, MUG] = PIT_OBJECTS;
const pair = (i: number) => PIT_PAIRS[i] ?? [same(''), same('')];

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 15,
  topicId: 'class3.arts.15',
  games: [
    {
      id: 'c3-arts-ch15-read-the-actor',
      kind: 'quiz',
      title: bi('Read the actor', 'अभिनेता को पढ़ो'),
      intro: bi('Look at the body and the face. What is the actor showing?', 'शरीर और चेहरा देखो। अभिनेता क्या दिखा रहा है?'),
      rounds: [
        {
          question: bi('Where is she walking?', 'वह कहाँ चल रही है?'),
          options: [SITUATIONS.cotton, SITUATIONS.thorns, SITUATIONS.oil],
          answer: 1,
          why: bi('Tiny steps on the toes and a face that hurts: thorns.', 'पंजों पर छोटे कदम और दर्द भरा चेहरा: काँटे।'),
          scene: actorScene({ arms: [[55, -40], [55, -40]], legs: [[2, 0], [14, -24]] }, 'ouch', d => {
            for (let i = 0; i < 9; i++) d.poly([[40 + i * 30, 200], [46 + i * 30, 188], [52 + i * 30, 200]], { stroke: 2 });
          }),
        },
        {
          question: bi('Where is she walking?', 'वह कहाँ चल रही है?'),
          options: [SITUATIONS.oil, SITUATIONS.ice, SITUATIONS.cotton],
          answer: 2,
          why: bi('Light, bouncy steps and a happy face: soft cotton.', 'हल्के, उछलते कदम और खुश चेहरा: नरम रूई।'),
          scene: actorScene({ arms: [[130, 0], [130, 0]], legs: [[10, -20], [10, -20]], hipY: 54 }, 'happy', d => {
            for (let i = 0; i < 7; i++) [0, 1, 2].forEach(k => d.circle([50 + i * 36 + k * 8, 198 - (k === 1 ? 6 : 0)], 7, { stroke: 1.5 }));
          }),
        },
        {
          question: bi('Where is she walking?', 'वह कहाँ चल रही है?'),
          options: [SITUATIONS.thorns, SITUATIONS.oil, SITUATIONS.ice],
          answer: 1,
          why: bi('Arms out wide to keep balance on a slippery floor.', 'फिसलन भरे फ़र्श पर संतुलन के लिए हाथ फैले हैं।'),
          scene: actorScene({ arms: [[110, 20], [70, -30]], legs: [[22, 0], [8, 0]], tilt: 10 }, 'wow', d => d.path(ellipsePts([160, 202], 100, 9), { fill: 'accent', fillOpacity: 0.25, stroke: 1.5 })),
        },
        {
          question: bi('Where is she walking?', 'वह कहाँ चल रही है?'),
          options: [SITUATIONS.ice, SITUATIONS.cotton, SITUATIONS.thorns],
          answer: 0,
          why: bi('Arms hug the body and she shivers in the wind: ice.', 'हाथ शरीर से लिपटे हैं और वह हवा में काँप रही है: बर्फ़।'),
          scene: actorScene({ arms: [[30, -150], [30, -150]], legs: [[3, 0], [3, 0]] }, 'cold', d => {
            windLines(d, 14, 50, 70);
            shake(d, [160, 110], 34, { at: 1.0 });
          }),
        },
        {
          question: bi('What does this gesture mean?', 'इस इशारे का अर्थ क्या है?'),
          options: [bi('Winning', 'जीतना'), bi('Thinking', 'सोचना'), bi('Drinking', 'पीना')],
          answer: 1,
          why: bi(`${GESTURES.think.en}.`, `${GESTURES.think.hi}।`),
          scene: actorScene({ arms: [[30, -150], [115, -200]], legs: [[4, 0], [4, 0]] }, 'think'),
        },
        {
          question: bi('What does this gesture mean?', 'इस इशारे का अर्थ क्या है?'),
          options: [bi('What?', 'क्या?'), bi('Stop!', 'रुको!'), bi('Hello', 'नमस्ते')],
          answer: 0,
          why: bi(`${GESTURES.what.en}`, `${GESTURES.what.hi}`),
          scene: actorScene({ arms: [[40, -80], [40, -80]], legs: [[4, 0], [4, 0]] }, 'wow', d => guessMark(d, [160, 24], { r: 14 })),
        },
      ],
    },
    {
      id: 'c3-arts-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false: explore', 'सही या गलत: पता लगाओ'),
      rounds: [
        { statement: bi('Vidushaka is a funny friend from old Indian theatre.', 'विदूषक पुराने भारतीय रंगमंच का मज़ेदार दोस्त है।'), isTrue: true, why: bi('In Sanskrit plays he joins the scenes with humour.', 'संस्कृत नाटकों में वह हँसी से दृश्यों को जोड़ता है।') },
        { statement: bi('In Speedy Steps, speed 10 means running.', 'तीव्र कदम में गति 10 का अर्थ दौड़ना है।'), isTrue: false, why: bi('10 is the fastest walk, but no running.', '10 सबसे तेज़ चाल है, पर दौड़ना नहीं।') },
        { statement: bi('Your mind and ideas are the space within you.', 'तुम्हारा मन और विचार तुम्हारे भीतर का स्थान हैं।'), isTrue: true, why: bi('The room is around you; the mind is within you.', 'कमरा आस-पास है; मन भीतर है।') },
        { statement: bi('We can only communicate by talking.', 'हम केवल बोलकर ही संचार कर सकते हैं।'), isTrue: false, why: bi('Sign language, gestures, body language and faces communicate too.', 'सांकेतिक भाषा, इशारे, शारीरिक भाषा और चेहरे भी संचार करते हैं।') },
        { statement: bi('In group structures, nobody talks while acting.', 'समूह संरचना में अभिनय करते समय कोई नहीं बोलता।'), isTrue: true, why: bi('The bodies show the scene, without words.', 'शरीर बिना शब्दों के दृश्य दिखाते हैं।') },
        { statement: bi('In Freeze and Justify, only one guess is right.', 'स्थिर हो और पहचानो में केवल एक अनुमान सही होता है।'), isTrue: false, why: bi('There are no right or wrong guesses. Funny ones are welcome.', 'कोई अनुमान सही या गलत नहीं। मज़ेदार अनुमान अच्छे हैं।') },
      ],
    },
    {
      id: 'c3-arts-ch15-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the speed card to the walk.', 'गति कार्ड को चाल से मिलाओ।'),
          pairs: [
            { left: same(String(SPEED.slowest)), right: bi('Slowest walk', 'सबसे धीमी चाल') },
            { left: same(String(SPEED.normal)), right: bi('Normal walk', 'सामान्य चाल') },
            { left: same(String(SPEED.fastest)), right: bi('Fastest walk, no running', 'सबसे तेज़, दौड़ना नहीं') },
          ],
          why: bi('5 is normal. Lower is slower, higher is faster.', '5 सामान्य है। कम = धीमा, ज़्यादा = तेज़।'),
        },
        {
          prompt: bi('Match the food word to the action.', 'खाने के शब्द को काम से मिलाओ।'),
          pairs: FOOD_WORDS.map(f => ({ left: f.word, right: f.means })),
          why: bi('IDLI is sit, VADA is stand, SAMBHAR is jump.', 'इडली = बैठो, वड़ा = खड़े हो, सांभर = कूदो।'),
        },
        {
          prompt: bi('Match the magic pit object to how you show it.', 'जादुई गड्ढे की चीज़ को दिखाने के ढंग से मिलाओ।'),
          pairs: PIT_OBJECTS.map(o => ({ left: o.thing, right: o.action })),
          why: bi('We show an object by how we use it.', 'चीज़ को उसके उपयोग से दिखाते हैं।'),
        },
        {
          prompt: bi('Match the two objects used together.', 'साथ में उपयोग होने वाली चीज़ें मिलाओ।'),
          pairs: [0, 1, 2].map(i => ({ left: pair(i)[0], right: pair(i)[1] })),
          why: bi('A hammer hits a nail, a knife cuts a vegetable, paste goes on a toothbrush.', 'हथौड़ा कील पर, चाकू सब्ज़ी पर, पेस्ट टूथब्रश पर।'),
        },
        {
          prompt: bi('Match the frozen statue to its action.', 'मूर्ति को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Glass at the mouth', 'गिलास मुँह पर'), right: FREEZE_ACTIONS.drink },
            { left: bi('Bent over a spade', 'फावड़े पर झुका'), right: FREEZE_ACTIONS.dig },
            { left: bi('Hand at the mouth, waving', 'मुँह पर हाथ, हिलाता'), right: FREEZE_ACTIONS.call },
            { left: bi('Leaning back, hands together', 'पीछे झुका, हाथ साथ'), right: FREEZE_ACTIONS.rope },
          ],
          why: bi('The body shape tells the action.', 'शरीर का आकार काम बताता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch15-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it the space around you or the space within you?', 'यह आस-पास का स्थान है या भीतर का?'),
          bins: [bi('Around me', 'आस-पास'), bi('Within me', 'भीतर')],
          items: [
            { text: bi('The walls', 'दीवारें'), bin: 0 },
            { text: bi('My thoughts', 'मेरे विचार'), bin: 1 },
            { text: bi('The floor', 'फ़र्श'), bin: 0 },
            { text: bi('My ideas', 'मेरी कल्पनाएँ'), bin: 1 },
            { text: bi('The roof', 'छत'), bin: 0 },
            { text: bi('My mind', 'मेरा मन'), bin: 1 },
          ],
          why: bi('The room is around you. Your mind is within you.', 'कमरा आस-पास है। मन भीतर है।'),
        },
        {
          prompt: bi('Does it use words, or no words?', 'इसमें शब्द हैं या नहीं?'),
          bins: [bi('Words', 'शब्द'), bi('No words', 'बिना शब्द')],
          items: [
            { text: bi('Writing a letter', 'चिट्ठी लिखना'), bin: 0 },
            { text: bi('A hand on the chin', 'ठुड्डी पर हाथ'), bin: 1 },
            { text: bi('A frozen statue', 'स्थिर मूर्ति'), bin: 1 },
            { text: bi('Reading a word card', 'शब्द कार्ड पढ़ना'), bin: 0 },
            { text: bi('A happy face', 'खुश चेहरा'), bin: 1 },
          ],
          why: bi('Gestures, statues and faces say things without words.', 'इशारे, मूर्तियाँ और चेहरे बिना शब्दों के बात कहते हैं।'),
        },
        {
          prompt: bi('Slower than normal, or faster?', 'सामान्य से धीमा या तेज़?'),
          bins: [bi('Slower', 'धीमा'), bi('Faster', 'तेज़')],
          items: [
            { text: same('2'), bin: 0 },
            { text: same('8'), bin: 1 },
            { text: same('3'), bin: 0 },
            { text: same('10'), bin: 1 },
            { text: same('1'), bin: 0 },
          ],
          why: bi('5 is normal: below 5 is slower, above 5 is faster.', '5 सामान्य: 5 से कम धीमा, 5 से ज़्यादा तेज़।'),
        },
        {
          prompt: bi('Is it a gesture or a whole-body posture?', 'यह इशारा है या पूरे शरीर की मुद्रा?'),
          bins: [bi('Gesture', 'इशारा'), bi('Posture', 'मुद्रा')],
          items: [
            { text: bi('Hand on chin', 'ठुड्डी पर हाथ'), bin: 0 },
            { text: POSTURES.sawing, bin: 1 },
            { text: bi('Palms up', 'हथेलियाँ ऊपर'), bin: 0 },
            { text: POSTURES.farming, bin: 1 },
            { text: POSTURES.basket, bin: 1 },
          ],
          why: bi('A gesture uses the hands; a posture uses the whole body.', 'इशारे में हाथ; मुद्रा में पूरा शरीर।'),
        },
        {
          prompt: bi('Is it an easy (basic) or a harder (advanced) situation?', 'यह आसान परिस्थिति है या कठिन?'),
          bins: [bi('Basic', 'आसान'), bi('Advanced', 'कठिन')],
          items: [
            { text: SITUATIONS.thorns, bin: 0 },
            { text: SITUATIONS.cotton, bin: 0 },
            { text: bi('Ice, wind, no muffler', 'बर्फ़, हवा, मफ़लर नहीं'), bin: 1 },
            { text: bi('Oily floor', 'तेल वाला फ़र्श'), bin: 0 },
          ],
          why: bi('The advanced one adds more and more changes to the story.', 'कठिन वाले में कहानी में और बदलाव जुड़ते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch15-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Put the speeds in order, slowest first.', 'गतियों को क्रम में लगाओ, सबसे धीमी पहले।'),
          items: [same('1'), same('3'), same('5'), same('8'), same('10')],
          why: bi('1 is the slowest and 10 is the fastest.', '1 सबसे धीमी और 10 सबसे तेज़।'),
        },
        {
          prompt: bi('Play the magic pit. Put the steps in order.', 'जादुई गड्ढा खेलो। कदम क्रम से लगाओ।'),
          items: [
            bi('Sit in a circle', 'गोले में बैठो'),
            bi('Your number is shown', 'तुम्हारा अंक दिखाया जाता है'),
            bi('Take an object from the pit', 'गड्ढे से चीज़ निकालो'),
            bi('Use it with no words', 'बिना शब्दों के उपयोग करो'),
            bi('Friends guess the object', 'दोस्त चीज़ पहचानते हैं'),
          ],
          why: bi('Circle, number, object, act, guess.', 'गोला, अंक, चीज़, अभिनय, अनुमान।'),
        },
        {
          prompt: bi('Make a group structure. Put the steps in order.', 'समूह संरचना बनाओ। कदम क्रम से लगाओ।'),
          items: [
            bi('Get a word, like “bus”', 'एक शब्द लो, जैसे “बस”'),
            bi('Plan together for 3 minutes', '3 मिनट मिलकर योजना बनाओ'),
            bi('Take your places, no talking', 'अपनी जगह लो, बोलो मत'),
            bi('Others guess the scene', 'बाकी दृश्य पहचानते हैं'),
          ],
          why: bi('First plan, then make the scene silently, then others guess.', 'पहले योजना, फिर चुपचाप दृश्य, फिर अनुमान।'),
        },
        {
          prompt: bi('Freeze and Justify: put the steps in order.', 'स्थिर हो और पहचानो: कदम क्रम से लगाओ।'),
          items: [
            bi('Walk around the room', 'कमरे में घूमो'),
            bi('The teacher raises a hand', 'शिक्षक हाथ उठाते हैं'),
            bi('Freeze like a statue', 'मूर्ति की तरह रुको'),
            bi('Friends guess your action', 'दोस्त तुम्हारा काम पहचानते हैं'),
          ],
          why: bi('Walk, see the sign, freeze, then the others guess.', 'चलो, संकेत देखो, रुको, फिर बाकी अनुमान लगाते हैं।'),
        },
        {
          prompt: bi('Walk in a situation that gets harder. Put it in order.', 'कठिन होती परिस्थिति में चलो। क्रम से लगाओ।'),
          items: [bi('Barefoot on ice', 'बर्फ़ पर नंगे पैर'), bi('A cold wind blows', 'ठंडी हवा चलती है'), bi('No warm clothes, only a muffler', 'गरम कपड़े नहीं, केवल मफ़लर'), bi('The wind blows it away', 'हवा उसे उड़ा ले जाती है')],
          why: bi('Each new instruction makes the situation harder.', 'हर नया निर्देश परिस्थिति को कठिन बनाता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch15-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('In Speedy Steps, speed ___ is your normal walk.', 'तीव्र कदम में गति ___ तुम्हारी सामान्य चाल है।'),
          options: [same('1'), same(String(SPEED.normal)), same('10')],
          answer: 1,
          why: bi('5 is the normal speed.', '5 सामान्य गति है।'),
        },
        {
          sentence: bi('In the food game, IDLI means ___.', 'खाने वाले खेल में इडली का अर्थ ___ है।'),
          options: [IDLI?.means ?? ACTIONS.sit, VADA?.means ?? ACTIONS.stand, SAMBHAR?.means ?? ACTIONS.jump],
          answer: 0,
          why: bi('IDLI is sit.', 'इडली = बैठो।'),
        },
        {
          sentence: bi('Using only your body to say something is body ___.', 'केवल शरीर से बात कहना शारीरिक ___ है।'),
          options: [bi('language', 'भाषा'), bi('paint', 'रंग'), bi('music', 'संगीत')],
          answer: 0,
          why: bi('Hands, legs, head and body become words.', 'हाथ, पैर, सिर और धड़ शब्द बन जाते हैं।'),
        },
        {
          sentence: bi('With a pen from the magic pit, you show ___.', 'जादुई गड्ढे की कलम से तुम ___ दिखाते हो।'),
          options: [BOOK.action, PEN.action, MUG.action],
          answer: 1,
          why: bi('A pen is shown by writing.', 'कलम लिखकर दिखाई जाती है।'),
        },
        {
          sentence: bi('Body language and the ___ together make your meaning clear.', 'शारीरिक भाषा और ___ मिलकर अर्थ साफ़ करते हैं।'),
          options: [bi('shoes', 'जूते'), bi('face', 'चेहरा'), bi('floor', 'फ़र्श')],
          answer: 1,
          why: bi('Facial expression shows whether a thing is light or heavy, hot or cold.', 'चेहरे के भाव बताते हैं कि चीज़ हल्की है या भारी, गरम या ठंडी।'),
        },
      ],
    },
  ],
};

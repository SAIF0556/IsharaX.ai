/**
 * Chapter games for Class 3 Arts, chapter 17: Let's Create (आइए, सृजन करें). Book: Bansuri – I, cebu117.pdf / chbu117.pdf.
 * Game ids start with `c3-arts-ch17-`. Test: __tests__/chapterGames/class3/arts/ch17.test.ts.
 * The games test the pair role plays, the four values, the group stories, joining body, face and words, and team work.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { faceOn, frontHead } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { ACTOR_TOOLS, GROUP_STEPS, PAIR_ROLES, STORIES, VALUES } from '@/lineart/lessons/class3/arts/ch17';
import type { Pt } from '@/lineart/scene';

const NAMASTE: FrontPose = { arms: [[25, -110], [25, -110]], legs: [[3, 0], [3, 0]] };

const [PREPARE, PRACTISE, PERFORM] = GROUP_STEPS;

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 17,
  topicId: 'class3.arts.17',
  games: [
    {
      id: 'c3-arts-ch17-name-it',
      kind: 'quiz',
      title: bi('Name the story or role', 'कहानी या पात्र पहचानो'),
      intro: bi('Look at the scene. Which story or character is it?', 'दृश्य देखो। यह कौन-सी कहानी या पात्र है?'),
      rounds: [
        {
          question: bi('Which story is this?', 'यह कौन-सी कहानी है?'),
          options: [STORIES.shravana, STORIES.crow, STORIES.arjuna],
          answer: 1,
          why: bi('A crow drops pebbles into a pot to raise the water.', 'कौआ पानी ऊपर लाने के लिए घड़े में कंकड़ डालता है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'pot', { at: [190, 160], size: 40, start: 0.2 });
            animal(d, 'bird', { at: [100, 110], scale: 2, start: 0.4 });
            [0, 1, 2].forEach(i => d.circle([182 + i * 9, 140 - i * 16], 5, { stroke: 2, fill: 'ink', fillOpacity: 0.6, at: 0.9 + i * 0.3 }));
          }),
        },
        {
          question: bi('Which story is this?', 'यह कौन-सी कहानी है?'),
          options: [STORIES.ganesha, STORIES.crow, STORIES.shravana],
          answer: 2,
          why: bi('He carries his parents in two baskets on a pole.', 'वह डंडे पर दो टोकरियों में माता-पिता को ले जाता है।'),
          scene: picture(d => {
            ground(d);
            const pose: FrontPose = { arms: [[160, -120], [160, -120]], legs: [[8, 0], [8, 0]] };
            front(d, { at: [160, 200], pose, look: 'boy', height: 135, start: 0.2 });
            const y = 200 - 112;
            d.line([50, y], [270, y], { stroke: 4, at: 0.6 });
            [62, 258].forEach(x => {
              d.line([x, y], [x - 9, y + 44], { stroke: 1.5, at: 0.8 });
              d.line([x, y], [x + 9, y + 44], { stroke: 1.5, at: 0.8 });
              thing(d, 'basket', { at: [x, y + 58], size: 20, start: 0.9 });
              d.circle([x, y + 34], 9, { stroke: 2.5, at: 1.1 });
            });
          }),
        },
        {
          question: bi('Which story is this?', 'यह कौन-सी कहानी है?'),
          options: [STORIES.ganesha, STORIES.arjuna, STORIES.crow],
          answer: 0,
          why: bi('He walks around his parents: they are his world.', 'वह माता-पिता के चारों ओर घूमता है: वही उसका संसार हैं।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [135, 196], pose: NAMASTE, look: 'adult', height: 120, start: 0.2 });
            front(d, { at: [195, 196], pose: NAMASTE, look: 'woman', height: 115, start: 0.3 });
            d.path(
              Array.from({ length: 30 }, (_, i) => {
                const a = (i / 29) * Math.PI * 1.8 + Math.PI * 0.6;
                return [165 + 115 * Math.cos(a), 140 + 40 * Math.sin(a)] as Pt;
              }),
              { role: 'accent', stroke: 2.5, dash: true, at: 0.8, dur: 1.2 },
            );
            front(d, { at: [50, 196], pose: NAMASTE, look: 'boy', height: 90, start: 2.0 });
          }),
        },
        {
          question: bi('Which story is this?', 'यह कौन-सी कहानी है?'),
          options: [STORIES.shravana, STORIES.arjuna, STORIES.crow],
          answer: 1,
          why: bi('Arjuna aims and sees only the bird’s eye.', 'अर्जुन निशाना लगाता है और केवल चिड़िया की आँख देखता है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'tree', { at: [250, 200], size: 60, start: 0.2 });
            animal(d, 'bird', { at: [252, 72], scale: 1.4, facing: 'left', start: 0.4 });
            front(d, { at: [70, 200], pose: { arms: [[90, 0], [90, -20]], legs: [[10, 0], [10, 0]] }, look: 'boy', height: 130, start: 0.6 });
            d.path([[112, 86], [126, 108], [112, 130]], { stroke: 2.5, at: 0.9 });
            d.line([112, 86], [112, 130], { stroke: 1, at: 0.9 });
            d.line([112, 108], [222, 36], { role: 'accent', stroke: 1.5, dash: true, at: 1.2 });
            d.circle([229, 34], 7, { role: 'accent', stroke: 2.5, at: 1.5 });
          }),
        },
        {
          question: bi('Who is this character?', 'यह कौन-सा पात्र है?'),
          options: [PAIR_ROLES.police[1], PAIR_ROLES.police[0], PAIR_ROLES.doctor[1]],
          answer: 1,
          why: bi('The cap and the strong “stop” hand show the police officer.', 'टोपी और “रुको” वाला हाथ पुलिस दिखाते हैं।'),
          scene: picture(d => {
            ground(d);
            const pose: FrontPose = { arms: [[14, 4], [95, -10]], legs: [[6, 0], [6, 0]] };
            front(d, { at: [140, 200], pose, look: 'adult', height: 160, start: 0.2 });
            const h = frontHead([140, 200], 160);
            faceOn(d, h.c, h.r, 'think', { at: 0.5 });
            d.poly([[h.c[0] - h.r * 1.2, h.c[1] - h.r * 0.7], [h.c[0] + h.r * 1.2, h.c[1] - h.r * 0.7], [h.c[0] + h.r * 0.9, h.c[1] - h.r * 1.5], [h.c[0] - h.r * 0.9, h.c[1] - h.r * 1.5]], { stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: 0.8 });
            thing(d, 'whistle', { at: [270, 60], size: 16, start: 1.0 });
          }),
        },
        {
          question: bi('Who is this character?', 'यह कौन-सा पात्र है?'),
          options: [PAIR_ROLES.police[1], PAIR_ROLES.chocolate[1], PAIR_ROLES.doctor[1]],
          answer: 0,
          why: bi('Hands up, a scared face and a bag: the thief is caught!', 'हाथ ऊपर, डरा चेहरा और थैला: चोर पकड़ा गया!'),
          scene: picture(d => {
            ground(d);
            const pose: FrontPose = { arms: [[150, -30], [150, -30]], legs: [[4, 0], [4, 0]] };
            front(d, { at: [150, 200], pose, look: 'boy', height: 150, start: 0.2 });
            const h = frontHead([150, 200], 150);
            faceOn(d, h.c, h.r, 'ouch', { at: 0.5 });
            thing(d, 'bag', { at: [230, 186], size: 16, start: 0.8 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch17-true-false',
      kind: 'true_false',
      title: bi('True or false: create', 'सही या गलत: सृजन'),
      rounds: [
        { statement: bi('In Scene 5 you act in pairs.', 'दृश्य 5 में तुम जोड़ियों में अभिनय करते हो।'), isTrue: true, why: bi('Two actors talk in their roles.', 'दो अभिनेता अपने पात्र में बात करते हैं।') },
        { statement: bi('Once you add words, body language is not needed.', 'शब्द जोड़ने के बाद आंगिक भाषा की ज़रूरत नहीं।'), isTrue: false, why: bi('Good acting joins body, face and words.', 'अच्छा अभिनय शरीर, चेहरा और शब्द जोड़ता है।') },
        { statement: bi('Props can be real or only pretend.', 'सामग्री असली या केवल काल्पनिक हो सकती है।'), isTrue: true, why: bi('A pretend phone works if you act it well.', 'अच्छा अभिनय हो तो काल्पनिक फ़ोन भी चलता है।') },
        { statement: bi('In Scene 6, groups have 5 or 6 children.', 'दृश्य 6 में समूहों में 5 या 6 बच्चे होते हैं।'), isTrue: true, why: bi('Each group acts one simple story.', 'हर समूह एक सरल कहानी करता है।') },
        { statement: bi('A good team member finds faults in others.', 'अच्छा साथी दूसरों में गलतियाँ ढूँढता है।'), isTrue: false, why: bi('Think of what you give, not who to blame.', 'सोचो तुम क्या देते हो, किसे दोष दें यह नहीं।') },
        { statement: bi('In a team, only the leader’s ideas count.', 'टीम में केवल नेता के विचार मायने रखते हैं।'), isTrue: false, why: bi('Every idea is heard and everyone gets a turn.', 'हर विचार सुना जाता है और सबको मौका मिलता है।') },
      ],
    },
    {
      id: 'c3-arts-ch17-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the two characters of each role play.', 'हर भूमिका के दो पात्र मिलाओ।'),
          pairs: [
            { left: PAIR_ROLES.police[0], right: PAIR_ROLES.police[1] },
            { left: PAIR_ROLES.doctor[0], right: PAIR_ROLES.doctor[1] },
            { left: PAIR_ROLES.chocolate[0], right: PAIR_ROLES.chocolate[1] },
          ],
          why: bi('Each pair plays one situation together.', 'हर जोड़ी साथ में एक परिस्थिति करती है।'),
        },
        {
          prompt: bi('Match the value to the scene.', 'मूल्य को दृश्य से मिलाओ।'),
          pairs: [
            { left: VALUES.help, right: bi('Carry a heavy bag together', 'मिलकर भारी थैला उठाना') },
            { left: VALUES.share, right: bi('Give half of your food', 'अपना आधा खाना देना') },
            { left: VALUES.honesty, right: bi('Return a lost bag', 'खोया थैला लौटाना') },
            { left: VALUES.respect, right: bi('Greet an elder kindly', 'बड़ों का प्यार से अभिवादन') },
          ],
          why: bi('Each value can be shown as a short scene.', 'हर मूल्य को छोटे दृश्य में दिखा सकते हैं।'),
        },
        {
          prompt: bi('Match the story to what happens.', 'कहानी को घटना से मिलाओ।'),
          pairs: [
            { left: STORIES.crow, right: bi('Pebbles go into a pot', 'घड़े में कंकड़ डालना') },
            { left: STORIES.shravana, right: bi('Parents in two baskets', 'दो टोकरियों में माता-पिता') },
            { left: STORIES.ganesha, right: bi('Walks around his parents', 'माता-पिता के चारों ओर घूमना') },
            { left: STORIES.arjuna, right: bi('Sees only the bird’s eye', 'केवल चिड़िया की आँख देखना') },
          ],
          why: bi('Each story has one big moment to act.', 'हर कहानी में अभिनय का एक बड़ा पल है।'),
        },
        {
          prompt: bi('Match the prop to the character.', 'सामग्री को पात्र से मिलाओ।'),
          pairs: [
            { left: bi('Stethoscope', 'स्टेथोस्कोप'), right: PAIR_ROLES.doctor[0] },
            { left: bi('Whistle and cap', 'सीटी और टोपी'), right: PAIR_ROLES.police[0] },
            { left: bi('Gift box', 'उपहार का डिब्बा'), right: bi('Birthday friend', 'जन्मदिन वाला मित्र') },
          ],
          why: bi('A prop helps others guess who you are.', 'सामग्री से दूसरे पहचानते हैं कि तुम कौन हो।'),
        },
        {
          prompt: bi('Match the actor’s tool to what it uses.', 'अभिनेता के उपकरण को उसके साधन से मिलाओ।'),
          pairs: [
            { left: ACTOR_TOOLS[0], right: bi('Hands, legs and body', 'हाथ, पैर और शरीर') },
            { left: ACTOR_TOOLS[1], right: bi('The face', 'चेहरा') },
            { left: ACTOR_TOOLS[2], right: bi('Sign, card or speech', 'संकेत, कार्ड या बोली') },
          ],
          why: bi('An actor joins all three.', 'अभिनेता तीनों को जोड़ता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch17-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Does it help the team or hurt the team?', 'यह टीम की मदद करता है या नुकसान?'),
          bins: [bi('Helps the team', 'टीम की मदद'), bi('Hurts the team', 'टीम का नुकसान')],
          items: [
            { text: bi('Hear every idea', 'हर विचार सुनना'), bin: 0 },
            { text: bi('Blame a friend', 'मित्र को दोष देना'), bin: 1 },
            { text: bi('Give everyone a turn', 'सबको मौका देना'), bin: 0 },
            { text: bi('Take every big role', 'हर बड़ा पात्र खुद लेना'), bin: 1 },
            { text: bi('Offer to help', 'मदद के लिए आगे आना'), bin: 0 },
            { text: bi('Look for faults', 'गलतियाँ ढूँढना'), bin: 1 },
          ],
          why: bi('Think of what you give, not of whom to blame.', 'सोचो तुम क्या देते हो, किसे दोष दें यह नहीं।'),
        },
        {
          prompt: bi('Is it a pair role play or a group story?', 'यह जोड़ी की भूमिका है या समूह की कहानी?'),
          bins: [bi('Pair (Scene 5)', 'जोड़ी (दृश्य 5)'), bi('Group (Scene 6)', 'समूह (दृश्य 6)')],
          items: [
            { text: bi('Police and thief', 'पुलिस और चोर'), bin: 0 },
            { text: STORIES.crow, bin: 1 },
            { text: bi('Doctor and patient', 'चिकित्सक और रोगी'), bin: 0 },
            { text: STORIES.shravana, bin: 1 },
            { text: bi('Asking for chocolate', 'चॉकलेट माँगना'), bin: 0 },
            { text: STORIES.ekalavya, bin: 1 },
          ],
          why: bi('Pairs play everyday situations; groups act stories.', 'जोड़ियाँ रोज़ की परिस्थितियाँ; समूह कहानियाँ।'),
        },
        {
          prompt: bi('Which value does it show?', 'यह कौन-सा मूल्य दिखाता है?'),
          bins: [VALUES.help, VALUES.share, VALUES.honesty],
          items: [
            { text: bi('Carry a bag together', 'साथ में थैला उठाना'), bin: 0 },
            { text: bi('Give half your food', 'आधा खाना देना'), bin: 1 },
            { text: bi('Return a lost pen', 'खोई कलम लौटाना'), bin: 2 },
            { text: bi('Lend your crayons', 'अपने रंग देना'), bin: 1 },
            { text: bi('Tell the truth', 'सच बोलना'), bin: 2 },
            { text: bi('Help someone stand up', 'किसी को उठने में मदद'), bin: 0 },
          ],
          why: bi('Helping does, sharing gives, honesty is true.', 'मदद करना, साझा करना, सच्चा रहना।'),
        },
        {
          prompt: bi('Is it body, face or words?', 'यह शरीर है, चेहरा या शब्द?'),
          bins: [ACTOR_TOOLS[0], ACTOR_TOOLS[1], ACTOR_TOOLS[2]],
          items: [
            { text: bi('Hands up high', 'हाथ ऊपर'), bin: 0 },
            { text: bi('A big smile', 'बड़ी मुस्कान'), bin: 1 },
            { text: bi('“Stop!” on a card', 'कार्ड पर “रुको!”'), bin: 2 },
            { text: bi('Standing tall', 'सीधा खड़ा होना'), bin: 0 },
            { text: bi('Wide, scared eyes', 'डरी, फैली आँखें'), bin: 1 },
            { text: bi('Signing “please”', 'संकेत में “कृपया”'), bin: 2 },
          ],
          why: bi('All three work together in a scene.', 'दृश्य में तीनों साथ काम करते हैं।'),
        },
        {
          prompt: bi('Real prop or pretend prop?', 'असली सामग्री या काल्पनिक?'),
          bins: [bi('Real', 'असली'), bi('Pretend', 'काल्पनिक')],
          items: [
            { text: bi('A real cap', 'असली टोपी'), bin: 0 },
            { text: bi('A hand as a phone', 'हाथ से फ़ोन'), bin: 1 },
            { text: bi('A real bag', 'असली थैला'), bin: 0 },
            { text: bi('Air as a gift box', 'हवा में उपहार'), bin: 1 },
          ],
          why: bi('Both work, if you act them clearly.', 'दोनों चलती हैं, अगर साफ़ अभिनय करो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch17-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('A group role play. Put the steps in order.', 'समूह भूमिका। कदम क्रम से लगाओ।'),
          items: [bi('Get a simple story', 'एक सरल कहानी लो'), PREPARE, PRACTISE, PERFORM],
          why: bi('Story first, then prepare, practise and perform.', 'पहले कहानी, फिर तैयारी, अभ्यास और प्रदर्शन।'),
        },
        {
          prompt: bi('The clever crow. Put the story in order.', 'चतुर कौआ। कहानी क्रम से लगाओ।'),
          items: [bi('The crow is thirsty', 'कौआ प्यासा है'), bi('It finds a pot, little water', 'घड़ा मिला, पानी कम'), bi('It drops in pebbles', 'वह कंकड़ डालता है'), bi('The water comes up', 'पानी ऊपर आता है'), bi('It drinks!', 'वह पीता है!')],
          why: bi('Thirst, pot, pebbles, water rises, drink.', 'प्यास, घड़ा, कंकड़, पानी ऊपर, पीना।'),
        },
        {
          prompt: bi('A pair role play. Put the steps in order.', 'जोड़ी भूमिका। कदम क्रम से लगाओ।'),
          items: [bi('Get your roles and situation', 'पात्र और परिस्थिति लो'), bi('Talk in your role', 'पात्र बनकर बात करो'), bi('Use a prop', 'सामग्री का उपयोग करो'), bi('Stop at the raised hand', 'उठे हाथ पर रुको')],
          why: bi('Roles, talk, props, then stop when the teacher shows.', 'पात्र, बात, सामग्री, फिर संकेत पर रुको।'),
        },
        {
          prompt: bi('From fewest to most actors.', 'सबसे कम से सबसे ज़्यादा अभिनेता।'),
          items: [bi('One child alone', 'एक बच्चा अकेला'), bi('A pair', 'एक जोड़ी'), bi('A group of 5 or 6', '5 या 6 का समूह'), bi('The whole class', 'पूरी कक्षा')],
          why: bi('1, then 2, then 5 or 6, then everyone.', '1, फिर 2, फिर 5 या 6, फिर सब।'),
        },
        {
          prompt: bi('Plan a birthday surprise. Put it in order.', 'जन्मदिन का सरप्राइज़। क्रम से लगाओ।'),
          items: [bi('Get an idea', 'एक विचार सोचो'), bi('Plan it in secret', 'चुपके से योजना बनाओ'), bi('Hide the gift', 'उपहार छिपाओ'), bi('Surprise!', 'सरप्राइज़!')],
          why: bi('Idea, secret plan, hide, then the big moment.', 'विचार, गुप्त योजना, छिपाना, फिर बड़ा पल।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch17-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('In Scene 5, the new magic tool is ___.', 'दृश्य 5 में नया जादुई उपकरण ___ है।'),
          options: [bi('paint', 'रंग'), bi('words', 'शब्द'), bi('music', 'संगीत')],
          answer: 1,
          why: bi('Words can be signed, written or spoken.', 'शब्द संकेत में, लिखकर या बोलकर हो सकते हैं।'),
        },
        {
          sentence: bi('Returning a lost bag shows ___.', 'खोया थैला लौटाना ___ दिखाता है।'),
          options: [VALUES.share, VALUES.honesty, VALUES.help],
          answer: 1,
          why: bi('Giving back what is not yours is honesty.', 'जो तुम्हारा नहीं, उसे लौटाना ईमानदारी है।'),
        },
        {
          sentence: bi('Deciding together and hearing every idea is ___.', 'मिलकर तय करना और हर विचार सुनना ___ है।'),
          options: [bi('team work', 'सामूहिक कार्य'), bi('blaming', 'दोष देना'), bi('a race', 'दौड़')],
          answer: 0,
          why: bi('Theatre is about working in a team.', 'रंगमंच टीम में काम करने के बारे में है।'),
        },
        {
          sentence: bi('Shravana Kumara carries his ___ in baskets.', 'श्रवण कुमार टोकरियों में अपने ___ को ले जाता है।'),
          options: [bi('books', 'किताबों'), bi('friends', 'मित्रों'), bi('parents', 'माता-पिता')],
          answer: 2,
          why: bi('He takes his old parents on a journey.', 'वह बूढ़े माता-पिता को यात्रा पर ले जाता है।'),
        },
        {
          sentence: bi('To practise every day, ___ your own hands and face as you talk.', 'रोज़ अभ्यास के लिए बात करते समय अपने हाथ और चेहरा ___।'),
          options: [bi('hide', 'छिपाओ'), bi('notice', 'देखो'), bi('forget', 'भूलो')],
          answer: 1,
          why: bi('Notice yourself, and watch others too.', 'खुद को देखो, और दूसरों को भी।'),
        },
      ],
    },
  ],
};

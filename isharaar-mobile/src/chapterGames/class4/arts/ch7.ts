/**
 * Chapter games for Class 4 Arts, chapter 7: Let’s Create (आइए सृजन करें). Book: Bansuri, debu107.pdf / dhbu107.pdf.
 * Game ids start with `c4-arts-ch7-`. Test: __tests__/chapterGames/class4/arts/ch7.test.ts.
 * The games test imitation, the mirror exercise and symmetry, and the two role-play challenges (Interactive and
 * Switch); PAUSE and SWITCH are shown on cards, never called out.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, type FrontPose } from '@/lineart/gen/figures';
import { card } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { AUDIENCE_CHANGES, IMITATE_FROM, MIRROR_PROPS, MIRROR_ROLES } from '@/lineart/lessons/class4/arts/ch7';

const UP_R: FrontPose = { arms: [[165, 0], [10, 0]], legs: [[6, 0], [6, 0]] };
const UP_L: FrontPose = { arms: [[10, 0], [165, 0]], legs: [[6, 0], [6, 0]] };
const OUT_R: FrontPose = { arms: [[90, 0], [10, 0]], legs: [[6, 0], [6, 0]] };
const OUT_L: FrontPose = { arms: [[10, 0], [90, 0]], legs: [[6, 0], [6, 0]] };

/** The human on the left, a dashed mirror line, and the mirror child on the right. */
const pair = (human: FrontPose, mirror: FrontPose) =>
  picture(d => {
    front(d, { at: [100, 220], pose: human, height: 150 });
    d.line([160, 40], [160, 220], { stroke: 2, role: 'grid', dash: true });
    front(d, { at: [220, 220], pose: mirror, height: 150 });
  });

const showCard = (en: string, hi: string) => picture(d => card(d, [160, 120], 200, 60, bi(en, hi), { textSize: 24 }));

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 7,
  topicId: 'class4.arts.7',
  games: [
    {
      id: 'c4-arts-ch7-mirror-quiz',
      kind: 'quiz',
      title: bi('Mirror, mirror', 'दर्पण, दर्पण'),
      intro: bi('The human is on the left, the mirror on the right. Look closely.', 'बाईं ओर मनुष्य है, दाईं ओर दर्पण। ध्यान से देखो।'),
      rounds: [
        {
          question: bi('The human lifts the right hand. Is the mirror correct?', 'मनुष्य दायाँ हाथ उठाता है। क्या दर्पण सही है?'),
          options: [bi('Yes, it shows the opposite side', 'हाँ, वह उल्टी ओर दिखाता है'), bi('No, it should copy the same side', 'नहीं, उसे वही ओर उठानी थी')],
          answer: 0,
          why: bi('Your right is the mirror\u2019s left: the two match across the middle line.', 'तुम्हारा दायाँ दर्पण का बायाँ है: बीच की रेखा के दोनों ओर मेल।'),
          scene: pair(UP_R, UP_L),
        },
        {
          question: bi('The human lifts the right hand. Is the mirror correct?', 'मनुष्य दायाँ हाथ उठाता है। क्या दर्पण सही है?'),
          options: [bi('Yes, it is perfect', 'हाँ, बिल्कुल सही'), bi('No, it lifted the wrong side', 'नहीं, गलत ओर उठाई')],
          answer: 1,
          why: bi('This mirror lifted its right hand too. A mirror shows the opposite side.', 'इस दर्पण ने भी दायाँ उठाया। दर्पण उल्टी ओर दिखाता है।'),
          scene: pair(UP_R, UP_R),
        },
        {
          question: bi('The human stretches one arm out. Is the mirror correct?', 'मनुष्य एक हाथ फैलाता है। क्या दर्पण सही है?'),
          options: [bi('Yes, it shows the opposite side', 'हाँ, वह उल्टी ओर दिखाता है'), bi('No, it should copy the same side', 'नहीं, उसे वही ओर फैलानी थी')],
          answer: 0,
          why: bi('Both arms point away from the middle line, like a real reflection.', 'दोनों हाथ बीच की रेखा से दूर की ओर हैं, असली प्रतिबिंब की तरह।'),
          scene: pair(OUT_R, OUT_L),
        },
        {
          question: bi('The human stretches one arm out. Is the mirror correct?', 'मनुष्य एक हाथ फैलाता है। क्या दर्पण सही है?'),
          options: [bi('Yes, it is perfect', 'हाँ, बिल्कुल सही'), bi('No, it used the wrong arm', 'नहीं, गलत हाथ')],
          answer: 1,
          why: bi('The mirror should stretch the arm on the other side.', 'दर्पण को दूसरी ओर का हाथ फैलाना था।'),
          scene: pair(OUT_R, OUT_R),
        },
        {
          question: bi('The teacher shows this card during a role-play. What happens?', 'भूमिका निर्वाह के बीच शिक्षक यह कार्ड दिखाते हैं। क्या होगा?'),
          options: [bi('The actors swap roles at once', 'अभिनेता तुरंत भूमिका बदलते हैं'), bi('The audience adds a new problem', 'दर्शक नई समस्या जोड़ते हैं')],
          answer: 0,
          why: bi('SWITCH means swap characters with no time to think.', '“बदलो” का अर्थ है बिना सोचे पात्र बदलना।'),
          scene: showCard('SWITCH', 'बदलो'),
        },
        {
          question: bi('The teacher shows this card during a role-play. What happens?', 'भूमिका निर्वाह के बीच शिक्षक यह कार्ड दिखाते हैं। क्या होगा?'),
          options: [bi('The actors swap roles at once', 'अभिनेता तुरंत भूमिका बदलते हैं'), bi('The audience decides what comes next', 'दर्शक तय करते हैं कि आगे क्या हो')],
          answer: 1,
          why: bi('At a PAUSE, the audience adds a prop, a character or a problem.', '“रुको” पर दर्शक सामग्री, पात्र या समस्या जोड़ते हैं।'),
          scene: showCard('PAUSE', 'रुको'),
        },
      ],
    },
    {
      id: 'c4-arts-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: let\u2019s create', 'सही या गलत: आइए सृजन करें'),
      rounds: [
        {
          statement: bi('Behaving like someone else is called imitation.', 'किसी और की तरह व्यवहार करना अनुकरण कहलाता है।'),
          isTrue: true,
          why: bi('Imitation is a basic skill for building a character.', 'अनुकरण पात्र गढ़ने का मूल कौशल है।'),
        },
        {
          statement: bi('In the mirror game, partners hold hands.', 'दर्पण खेल में साथी हाथ पकड़ते हैं।'),
          isTrue: false,
          why: bi('Never touch: stay one arm\u2019s length apart.', 'कभी मत छुओ: एक हाथ की दूरी रखो।'),
        },
        {
          statement: bi('A mirror shows the opposite side.', 'दर्पण उल्टी ओर दिखाता है।'),
          isTrue: true,
          why: bi('This is called symmetry.', 'इसे समरूपता कहते हैं।'),
        },
        {
          statement: bi('In theatre, imitation is only plain copying.', 'रंगमंच में अनुकरण केवल नकल है।'),
          isTrue: false,
          why: bi('You add your own creative touch to what you observe.', 'जो देखते हो, उसमें अपना रचनात्मक ढंग जोड़ते हो।'),
        },
        {
          statement: bi('After a PAUSE, the actors get time to prepare.', '“रुको” के बाद अभिनेताओं को तैयारी का समय मिलता है।'),
          isTrue: false,
          why: bi('They must react at once, so stay alert.', 'उन्हें तुरंत प्रतिक्रिया देनी होती है, इसलिए सतर्क रहो।'),
        },
        {
          statement: bi('With three actors, each child plays every role.', 'तीन अभिनेताओं में हर बच्चा हर भूमिका निभाता है।'),
          isTrue: true,
          why: bi('Each SWITCH moves everyone on to the next role.', 'हर “बदलो” पर सब अगली भूमिका में जाते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch7-order',
      kind: 'order',
      title: bi('In the right order', 'सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The mirror exercise.', 'दर्पण अभ्यास।'),
          items: [
            bi('Stand in pairs, facing', 'जोड़ी में आमने-सामने खड़े हो'),
            bi('Choose a human and a mirror', 'मनुष्य और दर्पण चुनो'),
            bi('The mirror copies each move', 'दर्पण हर क्रिया की नकल करे'),
            bi('Swap roles', 'भूमिकाएँ बदलो'),
          ],
          why: bi('Set up, play, then swap so both get a turn.', 'तैयारी, खेल, फिर बदलो ताकि दोनों की बारी आए।'),
        },
        {
          prompt: bi('Challenge 1: Interactive.', 'चुनौती 1: संवादात्मक।'),
          items: [
            bi('Two actors get roles', 'दो अभिनेताओं को भूमिका मिलती है'),
            bi('They act 4 or 5 lines', 'वे 4 या 5 पंक्तियाँ खेलते हैं'),
            bi('The PAUSE card goes up', '“रुको” कार्ड उठता है'),
            bi('The audience adds a change', 'दर्शक बदलाव जोड़ते हैं'),
            bi('The actors react at once', 'अभिनेता तुरंत प्रतिक्रिया देते हैं'),
          ],
          why: bi('Act, pause, take the audience\u2019s idea, and carry on.', 'अभिनय, विराम, दर्शकों का विचार, और आगे।'),
        },
        {
          prompt: bi('The doctor-and-patient story.', 'चिकित्सक और रोगी की कहानी।'),
          items: [
            bi('The patient visits the doctor', 'रोगी चिकित्सक के पास आता है'),
            bi('The patient spots a cat', 'रोगी को बिल्ली दिखती है'),
            bi('A second patient walks in', 'दूसरा रोगी आता है'),
            bi('The first is really a policeman!', 'पहला असल में पुलिसवाला है!'),
          ],
          why: bi('Each pause added a new twist to the scene.', 'हर विराम ने दृश्य में नया मोड़ जोड़ा।'),
        },
        {
          prompt: bi('The advanced switch: the doctor\u2019s turns.', 'विकसित स्तर: चिकित्सक की बारी।'),
          items: [bi('Doctor', 'चिकित्सक'), bi('Patient 1', 'रोगी 1'), bi('Patient 2', 'रोगी 2')],
          why: bi('At each switch, the doctor becomes Patient 1, then Patient 2.', 'हर बार चिकित्सक पहले रोगी 1, फिर रोगी 2 बनता है।'),
        },
        {
          prompt: bi('How an actor builds a character.', 'अभिनेता पात्र कैसे गढ़ता है।'),
          items: [
            bi('Observe someone closely', 'किसी को ध्यान से देखो'),
            bi('Imitate their actions', 'उनकी क्रियाओं की नकल करो'),
            bi('Add your own creative touch', 'अपना रचनात्मक ढंग जोड़ो'),
            bi('Perform on stage', 'मंच पर प्रस्तुत करो'),
          ],
          why: bi('Observation comes first; creativity turns it into theatre.', 'पहले अवलोकन; रचनात्मकता उसे रंगमंच बनाती है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch7-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each card to what it means.', 'हर कार्ड को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('PAUSE card', '“रुको” कार्ड'), right: bi('Audience adds a change', 'दर्शक बदलाव जोड़ें') },
            { left: bi('SWITCH card', '“बदलो” कार्ड'), right: bi('Actors swap roles', 'अभिनेता भूमिका बदलें') },
            { left: bi('Ram says card', '“राम कहता है” कार्ड'), right: bi('Follow the action', 'क्रिया मानो') },
          ],
          why: bi('Seen cards take the place of spoken calls.', 'दिखने वाले कार्ड बोली गई पुकार की जगह लेते हैं।'),
        },
        {
          prompt: bi('Match each role-play pair from last year.', 'पिछले वर्ष की भूमिका-जोड़ियाँ मिलाओ।'),
          pairs: [
            { left: bi('Police', 'पुलिस'), right: bi('Thief', 'चोर') },
            { left: bi('King', 'राजा'), right: bi('Minister', 'मंत्री') },
            { left: bi('Doctor', 'चिकित्सक'), right: bi('Patient', 'रोगी') },
          ],
          why: bi('Each pair makes a ready situation to act out.', 'हर जोड़ी अभिनय के लिए तैयार स्थिति बनाती है।'),
        },
        {
          prompt: bi('Match each audience change to an example.', 'दर्शकों के हर बदलाव को उदाहरण से मिलाओ।'),
          pairs: [
            { left: AUDIENCE_CHANGES[0], right: bi('An umbrella appears', 'एक छाता आ जाता है') },
            { left: AUDIENCE_CHANGES[1], right: bi('A second patient', 'दूसरा रोगी') },
            { left: AUDIENCE_CHANGES[2], right: bi('The lights go out', 'बत्ती चली जाती है') },
          ],
          why: bi('Each change pushes the story in a new direction.', 'हर बदलाव कहानी को नई दिशा देता है।'),
        },
        {
          prompt: bi('Match each mirror role to its job.', 'दर्पण खेल की हर भूमिका को उसके काम से मिलाओ।'),
          pairs: [
            { left: MIRROR_ROLES[0], right: bi('Leads the moves', 'क्रियाएँ करता है') },
            { left: MIRROR_ROLES[1], right: bi('Copies, opposite side', 'उल्टी ओर से नकल') },
            { left: MIRROR_PROPS[0], right: bi('An advanced prop action', 'कठिन स्तर की क्रिया') },
          ],
          why: bi('The human leads; the mirror reflects.', 'मनुष्य करता है; दर्पण प्रतिबिंबित करता है।'),
        },
        {
          prompt: bi('Match who we imitate to an example.', 'जिनका अनुकरण करते हैं, उन्हें उदाहरण से मिलाओ।'),
          pairs: [
            { left: IMITATE_FROM[0], right: bi('An old man with a stick', 'छड़ी वाले बूढ़े बाबा') },
            { left: IMITATE_FROM[1], right: bi('A dog sniffing', 'सूँघता कुत्ता') },
            { left: IMITATE_FROM[2], right: bi('A swinging door', 'झूलता दरवाज़ा') },
          ],
          why: bi('Actors can study people, animals and even objects.', 'अभिनेता लोगों, पशुओं और वस्तुओं तक का अध्ययन करते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Basic or advanced mirror?', 'प्रारंभिक या विकसित दर्पण?'),
          bins: [bi('Basic', 'प्रारंभिक'), bi('Advanced', 'विकसित')],
          items: [
            { text: bi('Move hands and legs', 'हाथ-पैर हिलाना'), bin: 0 },
            { text: bi('Sit and stand', 'बैठना-उठना'), bin: 0 },
            { text: bi('Make faces', 'चेहरे के भाव'), bin: 1 },
            { text: MIRROR_PROPS[0], bin: 1 },
            { text: MIRROR_PROPS[1], bin: 1 },
          ],
          why: bi('Advanced adds faces and simple props.', 'विकसित स्तर में चेहरे के भाव और सामग्री जुड़ते हैं।'),
        },
        {
          prompt: bi('Mirror game: allowed or not?', 'दर्पण खेल: ठीक है या नहीं?'),
          bins: [bi('Allowed', 'ठीक है'), bi('Not allowed', 'मना है')],
          items: [
            { text: bi('Copy every move', 'हर क्रिया की नकल'), bin: 0 },
            { text: bi('Keep one arm\u2019s distance', 'एक हाथ की दूरी रखना'), bin: 0 },
            { text: bi('Swap roles later', 'बाद में भूमिका बदलना'), bin: 0 },
            { text: bi('Touch your partner', 'साथी को छूना'), bin: 1 },
            { text: bi('Do your own moves as mirror', 'दर्पण होकर अपनी क्रिया'), bin: 1 },
          ],
          why: bi('The mirror only reflects, and nobody touches.', 'दर्पण केवल प्रतिबिंबित करता है, और कोई नहीं छूता।'),
        },
        {
          prompt: bi('Challenge 1 or Challenge 2?', 'चुनौती 1 या चुनौती 2?'),
          bins: [bi('Interactive', 'संवादात्मक'), bi('Switch', 'बदलना')],
          items: [
            { text: bi('The audience adds a prop', 'दर्शक सामग्री जोड़ते हैं'), bin: 0 },
            { text: bi('A new character walks in', 'नया पात्र आता है'), bin: 0 },
            { text: bi('The doctor becomes the patient', 'चिकित्सक रोगी बनता है'), bin: 1 },
            { text: bi('Each child plays every role', 'हर बच्चा हर भूमिका निभाता है'), bin: 1 },
          ],
          why: bi('Interactive changes the story; Switch changes the roles.', 'संवादात्मक कहानी बदलता है; बदलना भूमिकाएँ बदलता है।'),
        },
        {
          prompt: bi('Everyday or made-up character?', 'रोज़ का या काल्पनिक पात्र?'),
          bins: [bi('Everyday', 'रोज़ का'), bi('Made-up', 'काल्पनिक')],
          items: [
            { text: bi('Doctor', 'चिकित्सक'), bin: 0 },
            { text: bi('Shopkeeper', 'दुकानदार'), bin: 0 },
            { text: bi('Bus driver', 'बस चालक'), bin: 0 },
            { text: bi('Alien from space', 'अंतरिक्ष का एलियन'), bin: 1 },
            { text: bi('Bird from the North Pole', 'उत्तरी ध्रुव का पक्षी'), bin: 1 },
          ],
          why: bi('Both kinds help you build imagination.', 'दोनों तरह के पात्र कल्पना बढ़ाते हैं।'),
        },
        {
          prompt: bi('What do actors observe to imitate?', 'अनुकरण के लिए अभिनेता क्या देखते हैं?'),
          bins: [bi('Useful to observe', 'देखने लायक'), bi('Not about imitation', 'अनुकरण से संबंध नहीं')],
          items: [
            { text: bi('How someone walks', 'कोई कैसे चलता है'), bin: 0 },
            { text: bi('Their face when happy', 'खुशी में उनका चेहरा'), bin: 0 },
            { text: bi('How an animal eats', 'पशु कैसे खाता है'), bin: 0 },
            { text: bi('Their phone number', 'उनका फ़ोन नंबर'), bin: 1 },
            { text: bi('Their birthday', 'उनका जन्मदिन'), bin: 1 },
          ],
          why: bi('Actors study actions, faces and ways of moving.', 'अभिनेता क्रियाएँ, चेहरे और चलने के ढंग देखते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch7-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Copying how someone acts is called ___.', 'किसी के ढंग की नकल ___ कहलाती है।'),
          options: [bi('imitation', 'अनुकरण'), bi('decoration', 'सजावट'), bi('collage', 'कोलाज')],
          answer: 0,
          why: bi('Imitation is a key theatre technique.', 'अनुकरण रंगमंच की मुख्य तकनीक है।'),
        },
        {
          sentence: bi('Both sides matching across a middle line is called ___.', 'बीच की रेखा के दोनों ओर मेल ___ कहलाता है।'),
          options: [bi('symmetry', 'समरूपता'), bi('texture', 'बनावट'), bi('rhythm', 'लय')],
          answer: 0,
          why: bi('A mirror shows symmetry.', 'दर्पण समरूपता दिखाता है।'),
        },
        {
          sentence: bi('In the mirror game, stay one ___ apart.', 'दर्पण खेल में एक ___ की दूरी रखो।'),
          options: [bi('arm\u2019s length', 'हाथ'), bi('room', 'कमरे'), bi('step', 'कदम')],
          answer: 0,
          why: bi('Never touch each other.', 'एक-दूसरे को कभी मत छुओ।'),
        },
        {
          sentence: bi('To imitate well, you need good ___.', 'अच्छे अनुकरण के लिए अच्छा ___ चाहिए।'),
          options: [bi('observation', 'अवलोकन'), bi('luck', 'भाग्य')],
          answer: 0,
          why: bi('Watch closely first, then act.', 'पहले ध्यान से देखो, फिर अभिनय करो।'),
        },
        {
          sentence: bi('In the lion scene, the mirror plays the lion\u2019s ___.', 'शेर वाले दृश्य में दर्पण शेर का ___ बनता है।'),
          options: [bi('reflection', 'प्रतिबिंब'), bi('dinner', 'भोजन'), bi('friend', 'मित्र')],
          answer: 0,
          why: bi('The lion thinks it sees another lion in the well.', 'शेर को कुएँ में दूसरा शेर दिखता है।'),
        },
      ],
    },
  ],
};

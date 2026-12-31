/**
 * Chapter games for Class 4 Arts, chapter 4: People in Action (व्यक्तियों द्वारा की जाने वाली गतिविधियाँ).
 * Book: Bansuri, debu104.pdf / dhbu104.pdf. Game ids start with `c4-arts-ch4-`. Test:
 * __tests__/chapterGames/class4/arts/ch4.test.ts.
 * The games test the statue game, drawing bodies with circles and ovals, toy materials and Channapatna forms, and
 * the parts, sizes and steps of the spinning paper doll.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { OVAL_POSES, boxForm, card, coneForm, cylinderForm, ovalFigure, paperDoll } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { ARM_FOLDS, COSTUME_STEPS, DOLL_BUILD_STEPS, DOLL_MAKE_STEPS, DOLL_PARTS, TOY_FORMS, TOY_MATERIALS } from '@/lineart/lessons/class4/arts/ch4';

const [cylinder, sphere, cube, cuboid] = [TOY_FORMS[0], TOY_FORMS[1], TOY_FORMS[2], TOY_FORMS[3]];
const cone = bi('Cone', 'शंकु');
const size = (i: number): ReturnType<typeof bi> => {
  const p = DOLL_PARTS[i] ?? DOLL_PARTS[0];
  return bi(`${p.w} × ${p.h} cm`, `${p.w} × ${p.h} सेमी.`);
};

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 4,
  topicId: 'class4.arts.4',
  games: [
    {
      id: 'c4-arts-ch4-look-quiz',
      kind: 'quiz',
      title: bi('People and toys quiz', 'लोग और खिलौने: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which form is this?', 'यह कौन-सी आकृति है?'),
          options: [cube, cone, cylinder],
          answer: 2,
          why: bi('A round top, straight sides and a round base: a cylinder.', 'गोल ऊपरी भाग, सीधी दीवारें और गोल तल: बेलन।'),
          scene: picture(d => cylinderForm(d, [160, 120], 80, 140)),
        },
        {
          question: bi('This part of the paper doll is a cone. Which part is it?', 'कागज़ी गुड़िया का यह भाग शंकु है। यह कौन-सा भाग है?'),
          options: [DOLL_PARTS[0].part, DOLL_PARTS[1].part, DOLL_PARTS[3].part],
          answer: 0,
          why: bi('The small rectangle is rolled into a cone for the head.', 'छोटे आयत को लपेटकर सिर का शंकु बनता है।'),
          scene: picture(d => {
            coneForm(d, [160, 60], 40, [160, 190]);
            d.circle([148, 92], 3, { fill: 'ink', stroke: 1 });
            d.circle([172, 92], 3, { fill: 'ink', stroke: 1 });
          }),
        },
        {
          question: bi('This figure is drawn with which shapes?', 'यह आकृति किन आकारों से बनी है?'),
          options: [bi('Squares and lines', 'वर्ग और रेखाएँ'), bi('Circles and ovals', 'वृत्त और अंडाकार'), bi('Triangles only', 'केवल त्रिभुज')],
          answer: 1,
          why: bi('A circle head and ovals for the body, arms and legs.', 'सिर वृत्त, और शरीर, हाथ और पैर अंडाकार।'),
          scene: picture(d => ovalFigure(d, OVAL_POSES.kick, [160, 214], 190)),
        },
        {
          question: bi('You hold up this card in the statue game. What does your friend do?', 'स्टैचू खेल में तुम यह कार्ड उठाते हो। मित्र क्या करता है?'),
          options: [bi('Runs away', 'भाग जाता है'), bi('Sits down', 'बैठ जाता है'), bi('Freezes in the pose', 'उसी मुद्रा में रुक जाता है')],
          answer: 2,
          why: bi('The friend stays still so you can sketch the pose in one minute.', 'मित्र स्थिर रहता है ताकि तुम एक मिनट में मुद्रा बना सको।'),
          scene: picture(d => card(d, [160, 120], 160, 60, bi('STATUE!', 'स्टैचू!'), { textSize: 24 })),
        },
        {
          question: bi('Which of these is a cuboid?', 'इनमें से घनाभ कौन-सा है?'),
          options: [bi('The left one', 'बाईं ओर वाला'), bi('The right one', 'दाईं ओर वाला')],
          answer: 1,
          why: bi('A cube has equal sides. A cuboid is longer one way.', 'घन की सब भुजाएँ बराबर होती हैं। घनाभ एक ओर लंबा होता है।'),
          scene: picture(d => {
            boxForm(d, [90, 130], 70, 70);
            boxForm(d, [230, 130], 54, 120);
          }),
        },
        {
          question: bi('What goes on the stick after the legs?', 'टाँगों के बाद लकड़ी पर क्या लगता है?'),
          options: [DOLL_PARTS[4].part, DOLL_PARTS[0].part, DOLL_PARTS[2].part],
          answer: 0,
          why: bi('The costume slides down over the legs. The torso, arms and head come after.', 'परिधान टाँगों के ऊपर आता है। धड़, हाथ और सिर बाद में।'),
          scene: picture(d => paperDoll(d, [160, 110], 1)),
        },
      ],
    },
    {
      id: 'c4-arts-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: people in action', 'सही या गलत: लोग और क्रियाएँ'),
      rounds: [
        {
          statement: bi('A statue sketch must be perfect.', 'स्टैचू रेखाचित्र बिल्कुल सही होना चाहिए।'),
          isTrue: false,
          why: bi('One-minute sketches can be rough. They catch the pose.', 'एक मिनट के रेखाचित्र कच्चे हो सकते हैं। वे मुद्रा पकड़ते हैं।'),
        },
        {
          statement: bi('A body can be drawn with circles and ovals.', 'शरीर को वृत्तों और अंडाकारों से बनाया जा सकता है।'),
          isTrue: true,
          why: bi('A circle head and ovals for the rest show any pose.', 'वृत्त सिर और बाकी अंडाकार से कोई भी मुद्रा बनती है।'),
        },
        {
          statement: bi('Channapatna is called the toy town.', 'चन्नापटना को खिलौनों का शहर कहते हैं।'),
          isTrue: true,
          why: bi('This town in Karnataka makes wooden toys.', 'कर्नाटक का यह शहर लकड़ी के खिलौने बनाता है।'),
        },
        {
          statement: bi('The doll\u2019s torso is rolled into a cone.', 'गुड़िया का धड़ शंकु में लपेटा जाता है।'),
          isTrue: false,
          why: bi('The torso is a cylinder. The head is the cone.', 'धड़ बेलन है। सिर शंकु है।'),
        },
        {
          statement: bi('The doll\u2019s legs are longer than its arms.', 'गुड़िया की टाँगें उसके हाथों से लंबी होती हैं।'),
          isTrue: true,
          why: bi('Legs are 11 cm long and arms are 9 cm long.', 'टाँगें 11 सेमी. और हाथ 9 सेमी. लंबे होते हैं।'),
        },
        {
          statement: bi('The head goes on the stick first.', 'लकड़ी पर सबसे पहले सिर लगता है।'),
          isTrue: false,
          why: bi('The legs go first. The head goes on last.', 'पहले टाँगें लगती हैं। सिर आख़िर में।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch4-order',
      kind: 'order',
      title: bi('Steps in order', 'चरण सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Make the doll\u2019s parts: the first steps.', 'गुड़िया के अंग बनाओ: पहले चरण।'),
          items: DOLL_MAKE_STEPS.slice(0, 4),
          why: bi('Draw, colour, cut, then roll the head.', 'बनाओ, रंग भरो, काटो, फिर सिर लपेटो।'),
        },
        {
          prompt: bi('Put the doll together.', 'गुड़िया को जोड़ो।'),
          items: DOLL_BUILD_STEPS.slice(0, 4),
          why: bi('Legs, costume, torso with arms, then the head.', 'टाँगें, परिधान, हाथों वाला धड़, फिर सिर।'),
        },
        {
          prompt: bi('Make the costume.', 'परिधान बनाओ।'),
          items: [...COSTUME_STEPS],
          why: bi('Fold twice, snip, then open it out.', 'दो बार मोड़ो, काटो, फिर खोलो।'),
        },
        {
          prompt: bi('Play the statue game.', 'स्टैचू खेल खेलो।'),
          items: [
            bi('A friend acts out an action', 'मित्र कोई क्रिया करता है'),
            bi('You watch the body move', 'तुम शरीर की गति देखते हो'),
            bi('You hold up the STATUE card', 'तुम स्टैचू कार्ड उठाते हो'),
            bi('You sketch in one minute', 'तुम एक मिनट में रेखाचित्र बनाते हो'),
          ],
          why: bi('Watch, stop the pose with the card, then sketch it fast.', 'देखो, कार्ड से मुद्रा रोको, फिर जल्दी बनाओ।'),
        },
        {
          prompt: bi('Draw a person with ovals.', 'अंडाकार से व्यक्ति बनाओ।'),
          items: [
            bi('A circle for the head', 'सिर के लिए वृत्त'),
            bi('An oval for the chest', 'छाती के लिए अंडाकार'),
            bi('Ovals for arms and legs', 'हाथ-पैर के लिए अंडाकार'),
            bi('Bend them at the joints', 'जोड़ों पर उन्हें मोड़ो'),
          ],
          why: bi('Head first, then the body, the limbs, and the bend for action.', 'पहले सिर, फिर शरीर, हाथ-पैर, और क्रिया के लिए मोड़।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch4-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each doll part to its size.', 'गुड़िया के हर अंग को उसके नाप से मिलाओ।'),
          pairs: [0, 1, 2, 3].map(i => ({ left: DOLL_PARTS[i]?.part ?? DOLL_PARTS[0].part, right: size(i) })),
          why: bi('Head 3 × 5, torso 3 × 6, arm 0.8 × 9, leg 0.8 × 11.', 'सिर 3 × 5, धड़ 3 × 6, हाथ 0.8 × 9, टाँग 0.8 × 11।'),
        },
        {
          prompt: bi('Match each part to the form it becomes.', 'हर अंग को उसकी बनने वाली आकृति से मिलाओ।'),
          pairs: [
            { left: DOLL_PARTS[0].part, right: cone },
            { left: DOLL_PARTS[1].part, right: cylinder },
            { left: DOLL_PARTS[4].part, right: bi('A folded, snipped square', 'मोड़ा और कटा वर्ग') },
          ],
          why: bi('Roll a cone, roll a cylinder, fold and snip a square.', 'शंकु लपेटो, बेलन लपेटो, वर्ग मोड़ो और काटो।'),
        },
        {
          prompt: bi('Match each form to a thing with that form.', 'हर आकृति को उसी आकार की चीज़ से मिलाओ।'),
          pairs: [
            { left: sphere, right: bi('A ball', 'गेंद') },
            { left: cylinder, right: bi('A pipe', 'पाइप') },
            { left: cube, right: bi('A dice', 'पासा') },
            { left: cuboid, right: bi('A brick', 'ईंट') },
          ],
          why: bi('Look for these forms all around you and in Channapatna toys.', 'ये आकृतियाँ अपने आस-पास और चन्नापटना खिलौनों में खोजो।'),
        },
        {
          prompt: bi('Match each body part to its shape.', 'शरीर के हर अंग को उसके आकार से मिलाओ।'),
          pairs: [
            { left: bi('Head', 'सिर'), right: bi('A circle', 'वृत्त') },
            { left: bi('Chest', 'छाती'), right: bi('A big oval', 'बड़ा अंडाकार') },
            { left: bi('Arm', 'हाथ'), right: bi('Two thin ovals', 'दो पतले अंडाकार') },
          ],
          why: bi('Circles and ovals of different sizes make the whole body.', 'अलग-अलग नाप के वृत्त और अंडाकार पूरा शरीर बनाते हैं।'),
        },
        {
          prompt: bi('Match the arm folds in order, from the top.', 'हाथ के मोड़ ऊपर से क्रम में मिलाओ।'),
          pairs: [
            { left: bi('First fold', 'पहला मोड़'), right: ARM_FOLDS[0] },
            { left: bi('Second fold', 'दूसरा मोड़'), right: ARM_FOLDS[1] },
            { left: bi('Third fold', 'तीसरा मोड़'), right: ARM_FOLDS[2] },
          ],
          why: bi('From the top of the arm: shoulder, elbow, then wrist.', 'हाथ के ऊपर से: कंधा, कोहनी, फिर कलाई।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch4-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Solid form or flat shape?', 'ठोस आकृति या सपाट आकार?'),
          bins: [bi('Solid form', 'ठोस आकृति'), bi('Flat shape', 'सपाट आकार')],
          items: [
            { text: sphere, bin: 0 },
            { text: cylinder, bin: 0 },
            { text: cone, bin: 0 },
            { text: bi('Circle', 'वृत्त'), bin: 1 },
            { text: bi('Square', 'वर्ग'), bin: 1 },
            { text: bi('Oval', 'अंडाकार'), bin: 1 },
          ],
          why: bi('Solid forms have depth, like a ball. Flat shapes lie on paper.', 'ठोस आकृतियों में गहराई होती है, जैसे गेंद। सपाट आकार कागज़ पर होते हैं।'),
        },
        {
          prompt: bi('Do you need it for the paper doll?', 'क्या कागज़ी गुड़िया के लिए यह चाहिए?'),
          bins: [bi('Needed', 'चाहिए'), bi('Not needed', 'नहीं चाहिए')],
          items: [
            { text: bi('A thin stick', 'पतली लकड़ी'), bin: 0 },
            { text: bi('Paper', 'कागज़'), bin: 0 },
            { text: bi('Glue', 'गोंद'), bin: 0 },
            { text: bi('A hammer', 'हथौड़ा'), bin: 1 },
            { text: bi('Nails', 'कीलें'), bin: 1 },
          ],
          why: bi('The doll needs a stick, paper, glue and pens. No hammer or nails.', 'गुड़िया के लिए लकड़ी, कागज़, गोंद और पेन चाहिए। हथौड़ा या कीलें नहीं।'),
        },
        {
          prompt: bi('Part of the doll or a tool?', 'गुड़िया का अंग या औज़ार?'),
          bins: [bi('Part of the doll', 'गुड़िया का अंग'), bi('Tool', 'औज़ार')],
          items: [
            { text: DOLL_PARTS[0].part, bin: 0 },
            { text: DOLL_PARTS[1].part, bin: 0 },
            { text: DOLL_PARTS[4].part, bin: 0 },
            { text: bi('Scissors', 'कैंची'), bin: 1 },
            { text: bi('Pens', 'पेन'), bin: 1 },
          ],
          why: bi('Head, torso and costume make the doll. Scissors and pens help you make it.', 'सिर, धड़ और परिधान से गुड़िया बनती है। कैंची और पेन बनाने में मदद करते हैं।'),
        },
        {
          prompt: bi('Can it roll?', 'क्या यह लुढ़क सकती है?'),
          bins: [bi('Rolls', 'लुढ़कती है'), bi('Does not roll', 'नहीं लुढ़कती')],
          items: [
            { text: sphere, bin: 0 },
            { text: cylinder, bin: 0 },
            { text: cube, bin: 1 },
            { text: cuboid, bin: 1 },
          ],
          why: bi('Round forms roll. Forms with flat faces and corners do not.', 'गोल आकृतियाँ लुढ़कती हैं। सपाट सतह और कोनों वाली नहीं।'),
        },
        {
          prompt: bi('Can a doll be made of it?', 'क्या इससे गुड़िया बन सकती है?'),
          bins: [bi('Yes, the book names it', 'हाँ, किताब में है'), bi('No', 'नहीं')],
          items: [
            { text: TOY_MATERIALS[0], bin: 0 },
            { text: TOY_MATERIALS[3], bin: 0 },
            { text: TOY_MATERIALS[4], bin: 0 },
            { text: bi('Ice', 'बर्फ़'), bin: 1 },
            { text: bi('Water', 'पानी'), bin: 1 },
          ],
          why: bi('Clay, jute and palm leaves hold a shape. Ice melts and water flows.', 'मिट्टी, जूट और ताड़ के पत्ते आकार बनाए रखते हैं। बर्फ़ पिघलती है, पानी बहता है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch4-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A book for ideas and quick sketches is a ___.', 'विचारों और जल्दी बने रेखाचित्रों की किताब ___ है।'),
          options: [bi('journal', 'पत्रिका'), bi('map', 'नक्शा'), bi('ticket', 'टिकट')],
          answer: 0,
          why: bi('A visual journal keeps your sketches and notes.', 'दृश्य पत्रिका में रेखाचित्र और टिप्पणियाँ रहती हैं।'),
        },
        {
          sentence: bi('Each statue sketch takes one ___.', 'हर स्टैचू रेखाचित्र एक ___ में बनता है।'),
          options: [bi('hour', 'घंटे'), bi('minute', 'मिनट'), bi('week', 'हफ़्ते')],
          answer: 1,
          why: bi('Quick one-minute sketches catch the pose.', 'एक मिनट के रेखाचित्र मुद्रा पकड़ लेते हैं।'),
        },
        {
          sentence: bi('Channapatna, the toy town, is in ___.', 'खिलौनों का शहर चन्नापटना ___ में है।'),
          options: [bi('Karnataka', 'कर्नाटक'), bi('Punjab', 'पंजाब'), bi('Assam', 'असम')],
          answer: 0,
          why: bi('Channapatna in Karnataka makes wooden toys.', 'कर्नाटक का चन्नापटना लकड़ी के खिलौने बनाता है।'),
        },
        {
          sentence: bi('The doll\u2019s torso is rolled into a ___.', 'गुड़िया का धड़ ___ में लपेटा जाता है।'),
          options: [cone, cylinder, sphere],
          answer: 1,
          why: bi('The bigger rectangle rolls into a cylinder.', 'बड़ा आयत लपेटकर बेलन बनता है।'),
        },
        {
          sentence: bi('Fold the arms at the shoulders, elbows and ___.', 'हाथों को कंधों, कोहनियों और ___ पर मोड़ो।'),
          options: [bi('knees', 'घुटनों'), bi('wrists', 'कलाइयों'), bi('ankles', 'टखनों')],
          answer: 1,
          why: bi('Arms bend at the shoulder, the elbow and the wrist.', 'हाथ कंधे, कोहनी और कलाई पर मुड़ते हैं।'),
        },
      ],
    },
  ],
};

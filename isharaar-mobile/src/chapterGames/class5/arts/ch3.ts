/**
 * Chapter games for Class 5 Arts, chapter 3: Picturing Stories (कथाओं का चित्रांकन). Book: Bansuri, eebu103.pdf /
 * ehbu103.pdf. Game ids start with `c5-arts-ch3-`. Test: __tests__/chapterGames/class5/arts/ch3.test.ts.
 * The games test how shadows form, hand shadows and shadow puppets, emoticons and emojis, and storyboards.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, person } from '@/lineart/gen/figures';
import {
  BIRD_SHADOW,
  DOG_SHADOW,
  face,
  groundShadowOf,
  RABBIT_SHADOW,
  same,
  shadowShape,
  streetLight,
  torch,
  type FaceKind,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { EMOTICONS, PUPPET_STATES } from '@/lineart/lessons/class5/arts/ch3';

const dog = bi('Dog', 'कुत्ता');
const rabbit = bi('Rabbit', 'खरगोश');
const bird = bi('Bird', 'पक्षी');

/** A quiz picture: one hand-shadow animal on a wall lit by a torch. */
const handScene = (pts: typeof BIRD_SHADOW) =>
  picture(d => {
    torch(d, [40, 120], 290, { at: 0, beam: 80 });
    d.line([292, 20], [292, 220], { stroke: 4, at: 0 });
    shadowShape(d, pts, [248, 120], 42, { at: 0.8 });
  });

/** A quiz picture: one big face. */
const faceScene = (kind: FaceKind) =>
  picture(d => {
    face(d, [160, 120], 70, kind, { at: 0 });
  });

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 3,
  topicId: 'class5.arts.3',
  games: [
    {
      id: 'c5-arts-ch3-shadow-quiz',
      kind: 'quiz',
      title: bi('Shadows and faces', 'परछाइयाँ और चेहरे'),
      intro: bi('Look at each picture. Choose the right answer.', 'हर चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which animal is this hand shadow?', 'यह हाथों की परछाईं कौन-सा जानवर है?'),
          options: [bird, dog, rabbit],
          answer: 1,
          why: bi('It has one pointed ear and an open mouth: a dog.', 'इसका एक नुकीला कान और खुला मुँह है: कुत्ता।'),
          scene: handScene(DOG_SHADOW),
        },
        {
          question: bi('Which animal is this hand shadow?', 'यह हाथों की परछाईं कौन-सा जानवर है?'),
          options: [rabbit, bird, dog],
          answer: 0,
          why: bi('Two long ears stand up: a rabbit.', 'दो लंबे कान खड़े हैं: खरगोश।'),
          scene: handScene(RABBIT_SHADOW),
        },
        {
          question: bi('Which animal is this hand shadow?', 'यह हाथों की परछाईं कौन-सा जानवर है?'),
          options: [dog, rabbit, bird],
          answer: 2,
          why: bi('Spread fingers look like wings: a bird.', 'फैली उँगलियाँ पंखों जैसी हैं: पक्षी।'),
          scene: handScene(BIRD_SHADOW),
        },
        {
          question: bi('The boy walks away from the street light. What happens to his shadow?', 'लड़का सड़क की लाइट से दूर जाता है। उसकी परछाईं का क्या होता है?'),
          options: [bi('It gets longer', 'वह लंबी होती है'), bi('It gets shorter', 'वह छोटी होती है'), bi('It goes away', 'वह गायब हो जाती है')],
          answer: 0,
          why: bi('Under the lamp the shadow is short. Farther away it grows long.', 'लाइट के नीचे परछाईं छोटी होती है। दूर जाने पर लंबी हो जाती है।'),
          scene: picture(d => {
            ground(d, 200);
            streetLight(d, 50, 200, 150, { at: 0 });
            person(d, { at: [200, 200], pose: 'walk', look: 'boy', height: 80, start: 0.6 });
            groundShadowOf(d, 200, 200, 90, { at: 1.2 });
          }),
        },
        {
          question: bi('Which feeling does this face show?', 'यह चेहरा कौन-सा भाव दिखाता है?'),
          options: [bi('Happy', 'खुश'), bi('Sad', 'दुखी'), bi('Angry', 'गुस्सा')],
          answer: 1,
          why: bi('The mouth curves down and the brows slope: a sad face.', 'मुँह नीचे मुड़ा है और भौंहें झुकी हैं: दुखी चेहरा।'),
          scene: faceScene('sad'),
        },
        {
          question: bi('Which emoticon matches this face?', 'कौन-सा इमोटिकॉन इस चेहरे से मेल खाता है?'),
          options: [same(':-('), same(';-)'), same(':-P')],
          answer: 1,
          why: bi('One eye is closed: a wink. The ; makes the closed eye.', 'एक आँख बंद है: आँख मारना। ; बंद आँख बनाता है।'),
          scene: faceScene('wink'),
        },
        {
          question: bi('Which emoticon matches this face?', 'कौन-सा इमोटिकॉन इस चेहरे से मेल खाता है?'),
          options: [same(':-P'), same(':-)'), same(':-(')],
          answer: 0,
          why: bi('The tongue sticks out. The P looks like a tongue.', 'जीभ बाहर निकली है। P जीभ जैसा दिखता है।'),
          scene: faceScene('tongue'),
        },
      ],
    },
    {
      id: 'c5-arts-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: shadows and stories', 'सही या गलत: परछाइयाँ और कहानियाँ'),
      rounds: [
        {
          statement: bi('A shadow forms when something blocks the light.', 'जब कोई चीज़ रोशनी रोकती है तब परछाईं बनती है।'),
          isTrue: true,
          why: bi('The blocked light leaves a dark shape on the surface behind.', 'रुकी हुई रोशनी पीछे की सतह पर गहरा आकार छोड़ती है।'),
        },
        {
          statement: bi('A shadow always looks exactly like the thing that made it.', 'परछाईं हमेशा उसी चीज़ जैसी दिखती है जिससे वह बनी है।'),
          isTrue: false,
          why: bi('Two hands can make the shadow of a bird. Shadows can look different.', 'दो हाथ पक्षी की परछाईं बना सकते हैं। परछाइयाँ अलग दिख सकती हैं।'),
        },
        {
          statement: bi('Shadow puppets were traditionally made of leather.', 'छाया-पुत्तलियाँ पारंपरिक रूप से चमड़े से बनती थीं।'),
          isTrue: true,
          why: bi('Leather was used in the old days. Other materials are used now too.', 'पहले चमड़ा इस्तेमाल होता था। अब दूसरी सामग्री भी।'),
        },
        {
          statement: bi('Shadow puppetry is a new art that began last year.', 'छाया-पुत्तलिका पिछले साल शुरू हुई नई कला है।'),
          isTrue: false,
          why: bi('It is an ancient art that is still practised in seven states.', 'यह प्राचीन कला है जो आज भी सात राज्यों में होती है।'),
        },
        {
          statement: bi('Emojis have more detail than emoticons.', 'इमोजी में इमोटिकॉन्स से ज़्यादा विवरण होते हैं।'),
          isTrue: true,
          why: bi('Emoticons are made of a few punctuation marks. Emojis are full little pictures.', 'इमोटिकॉन कुछ विराम चिह्नों से बनते हैं। इमोजी पूरे छोटे चित्र हैं।'),
        },
        {
          statement: bi('A storyboard is a list of words with no pictures.', 'कथापट्ट बिना चित्रों के शब्दों की सूची है।'),
          isTrue: false,
          why: bi('A storyboard shows a story in picture frames, like a comic.', 'कथापट्ट कहानी को चित्र-फ़्रेमों में दिखाता है, चित्रकथा की तरह।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch3-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each emoticon to the face it shows.', 'हर इमोटिकॉन को उसके चेहरे से मिलाओ।'),
          pairs: EMOTICONS.map(e => ({ left: same(e.keys), right: e.name })),
          why: bi('Tilt your head to the left to see each face.', 'हर चेहरा देखने के लिए सिर बाईं ओर झुकाओ।'),
        },
        {
          prompt: bi('Match each body shape to the shadow creature.', 'शरीर के हर आकार को परछाईं वाले जीव से मिलाओ।'),
          pairs: [
            { left: bi('Arms wide, swaying', 'बाँहें फैलाकर झूमना'), right: bird },
            { left: bi('Kneeling, arms as a trunk', 'घुटनों पर, बाँहें सूँड'), right: bi('Elephant', 'हाथी') },
            { left: bi('Arms up, fingers spread', 'बाँहें ऊपर, उँगलियाँ फैलीं'), right: bi('Peacock', 'मोर') },
            { left: bi('Lying low, sliding along', 'नीचे लेटकर सरकना'), right: bi('Snake', 'साँप') },
          ],
          why: bi('Your whole body can make shadow creatures in the sun.', 'धूप में पूरा शरीर परछाईं वाले जीव बना सकता है।'),
        },
        {
          prompt: bi('Match each moment of the day to a feeling.', 'दिन के हर पल को एक भाव से मिलाओ।'),
          pairs: [
            { left: bi('Waking up early', 'जल्दी उठना'), right: bi('Sleepy', 'नींद में') },
            { left: bi('Favourite lunch', 'पसंद का भोजन'), right: bi('Happy', 'खुश') },
            { left: bi('Studying for a test', 'परीक्षा की पढ़ाई'), right: bi('Worried', 'चिंतित') },
          ],
          why: bi('We feel many different things in one day.', 'हम एक दिन में कई अलग भाव महसूस करते हैं।'),
        },
        {
          prompt: bi('Match each thing to its job in a shadow show.', 'छाया प्रस्तुति में हर चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Light', 'रोशनी'), right: bi('Shines through the puppets', 'पुत्तलियों के आर-पार चमकती है') },
            { left: bi('Screen', 'परदा'), right: bi('Shows the shadows', 'परछाइयाँ दिखाता है') },
            { left: bi('Sticks', 'डंडियाँ'), right: bi('Move the puppets', 'पुत्तलियाँ हिलाती हैं') },
            { left: bi('Joints', 'जोड़'), right: bi('Let the arms bend', 'बाँहें मोड़ने देते हैं') },
          ],
          why: bi('Light, screen and moving puppets together tell the story.', 'रोशनी, परदा और हिलती पुत्तलियाँ मिलकर कहानी दिखाते हैं।'),
        },
        {
          prompt: bi('Match each storyboard use to what it plans.', 'कथापट्ट के हर उपयोग को उसकी योजना से मिलाओ।'),
          pairs: [
            { left: bi('Play', 'नाटक'), right: bi('Scenes on a stage', 'मंच के दृश्य') },
            { left: bi('Cartoon', 'कार्टून'), right: bi('Moving drawings', 'चलते हुए चित्र') },
            { left: bi('Advert', 'विज्ञापन'), right: bi('A short selling film', 'बेचने की छोटी फ़िल्म') },
          ],
          why: bi('Storyboards plan plays, animation, adverts and film shoots.', 'कथापट्ट से नाटक, ऐनिमेशन, विज्ञापन और फ़िल्म की योजना बनती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch3-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the shadow-creature steps in order.', 'परछाईं वाले जीव के चरण क्रम में लगाओ।'),
          items: [
            bi('Find a partner', 'साथी खोजो'),
            bi('Go out on a sunny day', 'धूप वाले दिन बाहर जाओ'),
            bi('Make a creature with your body', 'शरीर से जीव बनाओ'),
            bi('Freeze when you like it', 'पसंद आने पर रुक जाओ'),
            bi('Friends trace the shadow', 'मित्र परछाईं की रेखा बनाएँ'),
          ],
          why: bi('You need sunlight first. Friends trace while you stay still.', 'पहले धूप चाहिए। तुम रुके रहो, मित्र रेखा बनाएँ।'),
        },
        {
          prompt: bi('Put the shadow story steps in order.', 'परछाईं वाली कहानी के चरण क्रम में लगाओ।'),
          items: [
            bi('Gather your shadow drawings', 'परछाइयों के चित्र इकट्ठे करो'),
            bi('Turn them into characters', 'उन्हें पात्र बनाओ'),
            bi('Write a story of 100 words', '100 शब्दों की कहानी लिखो'),
            bi('Draw a scene from it', 'उसका एक दृश्य बनाओ'),
          ],
          why: bi('Characters come first, then the story, then a picture of one scene.', 'पहले पात्र, फिर कहानी, फिर एक दृश्य का चित्र।'),
        },
        {
          prompt: bi('Put the steps of how a shadow forms in order.', 'परछाईं बनने के चरण क्रम में लगाओ।'),
          items: [
            bi('A torch gives light', 'टॉर्च रोशनी देती है'),
            bi('A hand blocks the light', 'हाथ रोशनी रोकता है'),
            bi('A shadow falls on the wall', 'दीवार पर परछाईं पड़ती है'),
          ],
          why: bi('Light comes first. Blocking it makes the shadow behind.', 'पहले रोशनी। उसे रोकने से पीछे परछाईं बनती है।'),
        },
        {
          prompt: bi('Put the storyboard of someone’s day in order.', 'किसी के दिन के कथापट्ट के चरण क्रम में लगाओ।'),
          items: [
            bi('Choose a person', 'एक व्यक्ति चुनो'),
            bi('Imagine four activities', 'चार काम सोचो'),
            bi('Write activity and feeling', 'काम और भाव लिखो'),
            bi('Draw each frame', 'हर फ़्रेम बनाओ'),
            bi('Colour the artwork', 'कलाकृति में रंग भरो'),
          ],
          why: bi('Plan who and what first. Colour comes last.', 'पहले तय करो कौन और क्या। रंग अंत में।'),
        },
        {
          prompt: bi('Put the personal emoji steps in order.', 'व्यक्तिगत इमोजी के चरण क्रम में लगाओ।'),
          items: [
            bi('Choose a feeling not in emojis', 'इमोजी में न मिलने वाला भाव चुनो'),
            bi('Draw the face', 'चेहरा बनाओ'),
            bi('Add your own movement', 'अपना हाव-भाव जोड़ो'),
            bi('Add your hair and style', 'अपने बाल और शैली जोड़ो'),
          ],
          why: bi('Start from the feeling, then make the emoji look like you.', 'भाव से शुरू करो, फिर इमोजी को अपने जैसा बनाओ।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch3-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it make a shadow or let light through?', 'यह परछाईं बनाता है या रोशनी को जाने देता है?'),
          bins: [bi('Makes a shadow', 'परछाईं बनाता है'), bi('Lets light through', 'रोशनी जाने देता है')],
          items: [
            { text: bi('Your hand', 'तुम्हारा हाथ'), bin: 0 },
            { text: bi('A ball', 'गेंद'), bin: 0 },
            { text: bi('A book', 'किताब'), bin: 0 },
            { text: bi('Clear glass', 'साफ़ काँच'), bin: 1 },
            { text: bi('Clean water', 'साफ़ पानी'), bin: 1 },
            { text: bi('Air', 'हवा'), bin: 1 },
          ],
          why: bi('Things that block light make shadows. Clear things let it pass.', 'रोशनी रोकने वाली चीज़ें परछाईं बनाती हैं। पारदर्शी चीज़ें उसे जाने देती हैं।'),
        },
        {
          prompt: bi('Is it an emoticon or a feeling word?', 'यह इमोटिकॉन है या भाव का शब्द?'),
          bins: [bi('Emoticon', 'इमोटिकॉन'), bi('Feeling word', 'भाव का शब्द')],
          items: [
            { text: same(':-)'), bin: 0 },
            { text: same(':-('), bin: 0 },
            { text: same(';-)'), bin: 0 },
            { text: bi('Happy', 'खुश'), bin: 1 },
            { text: bi('Sad', 'दुखी'), bin: 1 },
            { text: bi('Surprised', 'चकित'), bin: 1 },
          ],
          why: bi('Emoticons use punctuation to draw a feeling. Words name it.', 'इमोटिकॉन विराम चिह्नों से भाव बनाते हैं। शब्द उसका नाम बताते हैं।'),
        },
        {
          prompt: bi('Is shadow puppetry practised in this state?', 'क्या इस राज्य में छाया-पुत्तलिका होती है?'),
          bins: [bi('Named in the book', 'किताब में नाम है'), bi('Not in the list', 'सूची में नहीं')],
          items: [
            { text: PUPPET_STATES[0], bin: 0 },
            { text: PUPPET_STATES[2], bin: 0 },
            { text: PUPPET_STATES[4], bin: 0 },
            { text: PUPPET_STATES[6], bin: 0 },
            { text: bi('Punjab', 'पंजाब'), bin: 1 },
            { text: bi('Assam', 'असम'), bin: 1 },
          ],
          why: bi('The book names seven states: Andhra Pradesh, Telangana, Odisha, Tamil Nadu, Kerala, Karnataka, Maharashtra.', 'किताब सात राज्य बताती है: आंध्र प्रदेश, तेलंगाना, ओडिशा, तमिलनाडु, केरल, कर्नाटक, महाराष्ट्र।'),
        },
        {
          prompt: bi('Is it a happy feeling or an uneasy feeling?', 'यह अच्छा भाव है या बेचैन भाव?'),
          bins: [bi('Happy feeling', 'अच्छा भाव'), bi('Uneasy feeling', 'बेचैन भाव')],
          items: [
            { text: bi('Joyful', 'आनंदित'), bin: 0 },
            { text: bi('Proud', 'गर्वित'), bin: 0 },
            { text: bi('Calm', 'शांत'), bin: 0 },
            { text: bi('Worried', 'चिंतित'), bin: 1 },
            { text: bi('Scared', 'डरा हुआ'), bin: 1 },
            { text: bi('Angry', 'गुस्सा'), bin: 1 },
          ],
          why: bi('Faces and bodies show both kinds of feelings. Both belong in stories.', 'चेहरा और शरीर दोनों तरह के भाव दिखाते हैं। दोनों कहानियों में आते हैं।'),
        },
        {
          prompt: bi('In a storyboard frame, does it show the person or the place?', 'कथापट्ट के फ़्रेम में यह व्यक्ति दिखाता है या जगह?'),
          bins: [bi('The person', 'व्यक्ति'), bi('The place', 'जगह')],
          items: [
            { text: bi('Face', 'चेहरा'), bin: 0 },
            { text: bi('Posture', 'मुद्रा'), bin: 0 },
            { text: bi('Action', 'काम'), bin: 0 },
            { text: bi('Middle ground', 'मध्यभूमि'), bin: 1 },
            { text: bi('Background', 'पृष्ठभूमि'), bin: 1 },
          ],
          why: bi('Keep the person in focus. The middle ground and background show where.', 'व्यक्ति केंद्र में रहे। मध्यभूमि और पृष्ठभूमि जगह दिखाती हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch3-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A shadow forms when something blocks the ___.', 'जब कोई चीज़ ___ रोकती है तब परछाईं बनती है।'),
          options: [bi('light', 'रोशनी'), bi('wind', 'हवा'), bi('rain', 'बारिश')],
          answer: 0,
          why: bi('Shadows are made where light cannot reach.', 'परछाईं वहाँ बनती है जहाँ रोशनी नहीं पहुँचती।'),
        },
        {
          sentence: bi('Shadow puppets were made of ___.', 'छाया-पुत्तलियाँ ___ से बनती थीं।'),
          options: [bi('glass', 'काँच'), bi('leather', 'चमड़े'), bi('iron', 'लोहे')],
          answer: 1,
          why: bi('Leather was the traditional material.', 'चमड़ा पारंपरिक सामग्री था।'),
        },
        {
          sentence: bi('Faces made with punctuation marks are called ___.', 'विराम चिह्नों से बने चेहरे ___ कहलाते हैं।'),
          options: [bi('posters', 'पोस्टर'), bi('puppets', 'पुत्तलियाँ'), bi('emoticons', 'इमोटिकॉन्स')],
          answer: 2,
          why: bi(':-) and :-( are emoticons.', ':-) और :-( इमोटिकॉन्स हैं।'),
        },
        {
          sentence: bi('A shape filled with one dark colour is a ___.', 'एक गहरे रंग से भरा आकार ___ है।'),
          options: [bi('silhouette', 'छायाचित्र'), bi('colour wheel', 'रंग चक्र'), bi('pattern', 'प्रतिरूप')],
          answer: 0,
          why: bi('A silhouette shows only the outline shape, filled dark.', 'छायाचित्र केवल बाहरी आकार दिखाता है, गहरे रंग से भरा।'),
        },
        {
          sentence: bi('A ___ shows a story in frames, like a comic.', '___ कहानी को फ़्रेमों में दिखाता है, चित्रकथा की तरह।'),
          options: [bi('map', 'नक्शा'), bi('storyboard', 'कथापट्ट'), bi('clock', 'घड़ी')],
          answer: 1,
          why: bi('Storyboards plan plays, cartoons, adverts and films.', 'कथापट्ट से नाटक, कार्टून, विज्ञापन और फ़िल्मों की योजना बनती है।'),
        },
        {
          sentence: bi('Tilt your head to the left to see a face in ___.', '___ में चेहरा देखने के लिए सिर बाईं ओर झुकाओ।'),
          options: [same(':-)'), bi('ABC', 'कखग'), same('123')],
          answer: 0,
          why: bi('The colon is the eyes, the dash the nose and the bracket the smile.', 'कोलन आँखें, डैश नाक और कोष्ठक मुस्कान है।'),
        },
      ],
    },
  ],
};

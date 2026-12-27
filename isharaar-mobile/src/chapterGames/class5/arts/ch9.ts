/**
 * Chapter games for Class 5 Arts, chapter 9: View and Review (देखें और समीक्षा करें). Book: Bansuri,
 * eebu109.pdf / ehbu109.pdf. Game ids start with `c5-arts-ch9-`. Test: __tests__/chapterGames/class5/arts/ch9.test.ts.
 * The games test folk theatre across India, how to watch and review, kind feedback, the Critics' Corners and comparing.
 * Maach's region is never scored (the book prints it after the East list though Madhya Pradesh is central).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, thing } from '@/lineart/gen/figures';
import { cart, faceOn } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { CRITICS_CORNERS, FOLK_FORMS, REGIONS, REVIEW_POINTERS, regionDiagram } from '@/lineart/lessons/class5/arts/ch9';

const form = (en: string) => {
  const f = FOLK_FORMS.find(x => x.name.en === en);
  if (!f) throw new Error(`no folk form ${en}`);
  return f;
};

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 9,
  topicId: 'class5.arts.9',
  games: [
    {
      id: 'c5-arts-ch9-review-quiz',
      kind: 'quiz',
      title: bi('Watch and review', 'देखो और समीक्षा करो'),
      intro: bi('Look at each picture. Choose the right answer.', 'हर चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('People dance in a ring at Navratri in Gujarat. Which form is it?', 'गुजरात में नवरात्रि पर लोग घेरे में नाचते हैं। यह कौन-सी विधा है?'),
          options: [form('Garba theatre').name, form('Yakshagana').name, form('Jatra').name],
          answer: 0,
          why: bi('Garba theatre is dance-based and comes at Navratri.', 'गरबा रंगमंच नृत्य पर आधारित है और नवरात्रि में होता है।'),
          scene: picture(d => {
            ground(d, 200);
            const ring = Array.from({ length: 33 }, (_, i) => [150 + 110 * Math.cos((i / 32) * Math.PI * 2), 190 + 20 * Math.sin((i / 32) * Math.PI * 2)] as [number, number]);
            d.path(ring, { role: 'grid', stroke: 2, at: 0 });
            [70, 123, 177, 230].forEach((x, i) => front(d, { at: [x, 200], pose: 'armsUp', look: i % 2 ? 'boy' : 'girl', height: 110, start: 0.2 + i * 0.15 }));
            thing(d, 'diya', { at: [290, 200], size: 14, start: 1 });
          }),
        },
        {
          question: bi('This troupe moves from town to town by cart. Which form travels like this?', 'यह दल गाड़ी से नगर-नगर जाता है। कौन-सी विधा ऐसे यात्रा करती है?'),
          options: [form('Koodiyattam').name, form('Jatra').name, form('Garba theatre').name],
          answer: 1,
          why: bi('Jatra is travelling theatre from West Bengal, Odisha and Assam.', 'जात्रा पश्चिम बंगाल, ओडिशा और असम का यात्राशील रंगमंच है।'),
          scene: picture(d => {
            ground(d, 200);
            cart(d, 110, 200, 1.1, { at: 0 });
            front(d, { at: [100, 146], pose: 'wave', look: 'adult', height: 80, start: 0.5 });
            thing(d, 'house', { at: [270, 200], size: 40, start: 0.8 });
          }),
        },
        {
          question: bi('This actor shows a story with no words at all. What is that called?', 'यह कलाकार बिना किसी शब्द के कहानी दिखाता है। इसे क्या कहते हैं?'),
          options: [bi('Mime', 'मूकाभिनय'), bi('Script', 'पटकथा'), bi('Summary', 'सारांश')],
          answer: 0,
          why: bi('Bhand Pather of Kashmir uses dance, drama and mime.', 'कश्मीर का भांड पाथेर नृत्य, नाटक और मूकाभिनय का प्रयोग करता है।'),
          scene: picture(d => {
            ground(d, 210);
            front(d, { at: [160, 210], pose: 'armsOut', look: 'adult', height: 170, start: 0 });
            faceOn(d, [160, 210], 170, 'wonder', { at: 0.4 });
          }),
        },
        {
          question: bi('This viewer looks bored. What should a good reviewer notice?', 'यह दर्शक ऊबा दिखता है। अच्छा समीक्षक किस पर ध्यान दे?'),
          options: [bi('How the audience reacts', 'दर्शक कैसी प्रतिक्रिया देते हैं'), bi('Only the snacks', 'केवल नाश्ता'), bi('Nothing at all', 'कुछ भी नहीं')],
          answer: 0,
          why: bi('Laughing, clapping or bored faces show how the play reached people.', 'हँसते, ताली बजाते या ऊबे चेहरे बताते हैं कि नाटक लोगों तक कैसे पहुँचा।'),
          scene: picture(d => {
            ground(d, 210);
            front(d, { at: [160, 210], pose: 'stand', look: 'boy', height: 170, start: 0 });
            faceOn(d, [160, 210], 170, 'tired', { at: 0.4 });
          }),
        },
        {
          question: bi('Why carry a note pad and pencil to a show?', 'प्रस्तुति में नोटपैड और पेंसिल क्यों ले जाएँ?'),
          options: [bi('To draw on the stage', 'मंच पर चित्र बनाने को'), bi('To note points before you forget', 'भूलने से पहले बातें लिखने को'), bi('To pass the time', 'समय बिताने को')],
          answer: 1,
          why: bi('Write a few words during the show and add more after it.', 'प्रस्तुति के समय कुछ शब्द लिखो और बाद में विस्तार दो।'),
          scene: picture(d => {
            d.rect([90, 30], [200, 200], { stroke: 2.5, at: 0 });
            [0, 1, 2, 3, 4].forEach(i => d.line([104, 60 + i * 28], [i % 2 ? 160 : 186, 60 + i * 28], { role: 'grid', stroke: 2, at: 0.3 + i * 0.2 }));
            thing(d, 'pencil', { at: [250, 120], size: 30, start: 1.4 });
          }),
        },
        {
          question: bi('Yakshagana is from Karnataka. Which box is its part of India?', 'यक्षगान कर्नाटक का है। कौन-सा डिब्बा भारत का उसका भाग है?'),
          options: [REGIONS.south, REGIONS.north, REGIONS.east],
          answer: 0,
          why: bi('Karnataka is in South India, like Tamil Nadu and Kerala.', 'कर्नाटक दक्षिण भारत में है, तमिलनाडु और केरल की तरह।'),
          scene: picture(d => {
            regionDiagram(d, 0);
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: watching plays', 'सही या गलत: नाटक देखना'),
      rounds: [
        {
          statement: bi('Watching other plays can teach you about cultures and history.', 'दूसरे नाटक देखकर संस्कृति और इतिहास सीख सकते हैं।'),
          isTrue: true,
          why: bi('Plays show traditions, cultures and heroes from history.', 'नाटक परंपराएँ, संस्कृतियाँ और इतिहास के नायक दिखाते हैं।'),
        },
        {
          statement: bi('Therukoothu means a play in the street.', 'थेरुकुथु का अर्थ है गली में नाटक।'),
          isTrue: true,
          why: bi('Therukoothu from Tamil Nadu is literally a street play.', 'तमिलनाडु के थेरुकुथु का शाब्दिक अर्थ नुक्कड़ नाटक है।'),
        },
        {
          statement: bi('Everyone in the class must have the same opinion of a show.', 'कक्षा में सबका प्रस्तुति पर एक ही विचार होना चाहिए।'),
          isTrue: false,
          why: bi('Opinions can differ, and that is fine.', 'विचार अलग हो सकते हैं, और यह ठीक है।'),
        },
        {
          statement: bi('Weak points should be shared in a way that hurts the actor.', 'कमज़ोर बिंदु ऐसे बताओ कि कलाकार को दुख हो।'),
          isTrue: false,
          why: bi('Share them gently, so the actor wants to do better next time.', 'उन्हें प्यार से बताओ, ताकि कलाकार अगली बार बेहतर करना चाहे।'),
        },
        {
          statement: bi('We can compare Shimla apples with Kashmiri apples.', 'हम शिमला के सेब की तुलना कश्मीरी सेब से कर सकते हैं।'),
          isTrue: true,
          why: bi('They are alike, so the comparison is fair. Apples and oranges are not.', 'वे मिलते-जुलते हैं, तो तुलना ठीक है। सेब और संतरा नहीं।'),
        },
        {
          statement: bi('In Critics’ Corners, every group watches everything at once.', 'समीक्षा कोना में हर समूह एक साथ सब कुछ देखता है।'),
          isTrue: false,
          why: bi('Each group watches only its own area, like props or acting.', 'हर समूह केवल अपना क्षेत्र देखता है, जैसे सामग्री या अभिनय।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch9-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each western and northern form to its state.', 'पश्चिम और उत्तर की हर विधा को उसके राज्य से मिलाओ।'),
          pairs: ['Bhavai', 'Tamasha', 'Nautanki', 'Bhand Pather'].map(n => ({ left: form(n).name, right: form(n).states })),
          why: bi('Bhavai: Gujarat. Tamasha: Maharashtra. Nautanki: Uttar Pradesh. Bhand Pather: Kashmir.', 'भवई: गुजरात। तमाशा: महाराष्ट्र। नौटंकी: उत्तर प्रदेश। भांड पाथेर: कश्मीर।'),
        },
        {
          prompt: bi('Match each southern and central form to its state.', 'दक्षिण और मध्य की हर विधा को उसके राज्य से मिलाओ।'),
          pairs: ['Yakshagana', 'Therukoothu', 'Koodiyattam', 'Nacha'].map(n => ({ left: form(n).name, right: form(n).states })),
          why: bi('Yakshagana: Karnataka. Therukoothu: Tamil Nadu. Koodiyattam: Kerala. Nacha: Chhattisgarh.', 'यक्षगान: कर्नाटक। थेरुकुथु: तमिलनाडु। कुटियट्टम: केरल। नाचा: छत्तीसगढ़।'),
        },
        {
          prompt: bi('Match each form to what it is like.', 'हर विधा को उसकी विशेषता से मिलाओ।'),
          pairs: [
            { left: form('Chhau').name, right: bi('Martial arts and stories', 'युद्ध कला और कहानियाँ') },
            { left: form('Ankia Naat').name, right: bi('One-act devotional plays', 'भक्ति के एकांकी नाटक') },
            { left: form('Koodiyattam').name, right: bi('Old theatre in temples', 'मंदिरों का प्राचीन रंगमंच') },
            { left: form('Swang').name, right: bi('Copying people for fun', 'मज़े से नकल करना') },
          ],
          why: bi('Each folk form has its own style.', 'हर लोक नाट्य की अपनी शैली है।'),
        },
        {
          prompt: bi('Match each corner to what it watches.', 'हर कोने को उससे मिलाओ जिसे वह देखता है।'),
          pairs: [
            { left: bi('G1', 'समूह 1'), right: bi('Dialogues', 'संवाद') },
            { left: bi('G2', 'समूह 2'), right: bi('Props used', 'उपयोग की गई सामग्री') },
            { left: bi('G3', 'समूह 3'), right: bi('Acting', 'अभिनय') },
            { left: bi('G5', 'समूह 5'), right: bi('Entry, exit and position', 'प्रवेश, प्रस्थान और स्थिति') },
          ],
          why: bi('Each corner focuses on one area and makes notes on it.', 'हर कोना एक क्षेत्र पर ध्यान देकर टिप्पणी लिखता है।'),
        },
        {
          prompt: bi('Match each review pointer to what you do.', 'समीक्षा के हर संकेत को काम से मिलाओ।'),
          pairs: [
            { left: REVIEW_POINTERS[0], right: bi('Notice props, costumes, acting', 'सामग्री, वेशभूषा, अभिनय देखो') },
            { left: REVIEW_POINTERS[1], right: bi('Write a short summary', 'छोटा सारांश लिखो') },
            { left: REVIEW_POINTERS[2], right: bi('See who laughs or claps', 'देखो कौन हँसता या ताली बजाता है') },
            { left: REVIEW_POINTERS[3], right: bi('Use a note pad and pencil', 'नोटपैड और पेंसिल लो') },
          ],
          why: bi('These pointers make you a careful reviewer.', 'ये संकेत तुम्हें ध्यान से समीक्षा करना सिखाते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch9-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put Critics’ Corners in order.', 'समीक्षा कोना को क्रम में लगाओ।'),
          items: [
            bi('Make groups of 3 to 5', '3 से 5 के समूह बनाओ'),
            bi('Prepare a 3-minute piece', '3 मिनट की प्रस्तुति बनाओ'),
            bi('One group performs', 'एक समूह प्रस्तुति देता है'),
            bi('Others watch from corners', 'बाकी कोनों से देखते हैं'),
            bi('Share reviews with performers', 'कलाकारों से समीक्षा साझा करो'),
          ],
          why: bi('Prepare, perform, watch one area each, then share.', 'तैयारी, प्रस्तुति, हर समूह एक क्षेत्र देखे, फिर साझा करो।'),
        },
        {
          prompt: bi('Put the corners in order, G1 first.', 'कोनों को क्रम में लगाओ, समूह 1 पहले।'),
          items: CRITICS_CORNERS.slice(0, 5).map(c => c),
          why: bi('G1 dialogues, G2 props, G3 acting, G4 story, G5 entry and exit.', 'समूह 1 संवाद, 2 सामग्री, 3 अभिनय, 4 कहानी, 5 प्रवेश-प्रस्थान।'),
        },
        {
          prompt: bi('Put a reviewer’s evening in order.', 'समीक्षक की शाम क्रम में लगाओ।'),
          items: [
            bi('Take a note pad and pencil', 'नोटपैड और पेंसिल लो'),
            bi('Watch the show carefully', 'प्रस्तुति ध्यान से देखो'),
            bi('Note points in a few words', 'कुछ शब्दों में बातें लिखो'),
            bi('Write more after the show', 'प्रस्तुति के बाद विस्तार दो'),
          ],
          why: bi('Be ready, watch, jot quickly, then write in detail later.', 'तैयार रहो, देखो, जल्दी लिखो, फिर बाद में विस्तार दो।'),
        },
        {
          prompt: bi('Put comparing two plays in order.', 'दो नाटकों की तुलना को क्रम में लगाओ।'),
          items: [
            bi('Perform your own play', 'अपना नाटक करो'),
            bi('Watch another team’s play', 'दूसरे समूह का नाटक देखो'),
            bi('List what is alike and different', 'समान और अलग बातें लिखो'),
            bi('Write what you felt and learnt', 'लिखो क्या महसूस किया और सीखा'),
          ],
          why: bi('Do, watch, compare, then reflect.', 'करो, देखो, तुलना करो, फिर सोचो।'),
        },
        {
          prompt: bi('Put feedback in a kind order.', 'प्रतिक्रिया को प्यार भरे क्रम में लगाओ।'),
          items: [
            bi('Watch the whole show', 'पूरी प्रस्तुति देखो'),
            bi('Praise the good points', 'अच्छे बिंदुओं की प्रशंसा करो'),
            bi('Gently share one weak point', 'प्यार से एक कमज़ोर बिंदु बताओ'),
            bi('Cheer them on for next time', 'अगली बार के लिए हौसला दो'),
          ],
          why: bi('Kind feedback starts with praise and ends with hope.', 'प्यार भरी प्रतिक्रिया प्रशंसा से शुरू होकर उम्मीद पर खत्म होती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch9-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Which part of India is each form from?', 'हर विधा भारत के किस भाग की है?'),
          bins: [REGIONS.west, REGIONS.north, REGIONS.south],
          items: FOLK_FORMS.filter(f => f.region === 'west' || f.region === 'north' || f.region === 'south')
            .filter((_, i) => i % 3 !== 2)
            .map(f => ({ text: f.name, bin: f.region === 'west' ? 0 : f.region === 'north' ? 1 : 2 })),
          why: bi('West: Bhavai, Tamasha. North: Nautanki, Swang. South: Yakshagana, Therukoothu.', 'पश्चिम: भवई, तमाशा। उत्तर: नौटंकी, स्वांग। दक्षिण: यक्षगान, थेरुकुथु।'),
        },
        {
          prompt: bi('South or East India?', 'दक्षिण या पूर्वी भारत?'),
          bins: [REGIONS.south, REGIONS.east],
          items: FOLK_FORMS.filter(f => f.region === 'south' || f.region === 'east').map(f => ({ text: f.name, bin: f.region === 'south' ? 0 : 1 })),
          why: bi('South: Yakshagana, Therukoothu, Koodiyattam. East: Jatra, Ankia Naat, Chhau.', 'दक्षिण: यक्षगान, थेरुकुथु, कुटियट्टम। पूर्व: जात्रा, अंकिया नाट, छऊ।'),
        },
        {
          prompt: bi('Is it kind feedback or unkind feedback?', 'यह प्यार भरी प्रतिक्रिया है या रूखी?'),
          bins: [bi('Kind', 'प्यार भरी'), bi('Unkind', 'रूखी')],
          items: [
            { text: bi('Your lion was so brave!', 'तुम्हारा शेर बहुत बहादुर था!'), bin: 0 },
            { text: bi('Next time, face us more.', 'अगली बार हमारी ओर ज़्यादा देखो।'), bin: 0 },
            { text: bi('I loved your dance.', 'मुझे तुम्हारा नृत्य बहुत पसंद आया।'), bin: 0 },
            { text: bi('That was the worst play.', 'वह सबसे बेकार नाटक था।'), bin: 1 },
            { text: bi('You should never act.', 'तुम्हें कभी अभिनय नहीं करना चाहिए।'), bin: 1 },
          ],
          why: bi('Kind feedback praises and helps; unkind words only hurt.', 'प्यार भरी प्रतिक्रिया प्रशंसा और मदद करती है; रूखे शब्द केवल दुख देते हैं।'),
        },
        {
          prompt: bi('Can these two be compared fairly?', 'क्या इन दोनों की तुलना ठीक से हो सकती है?'),
          bins: [bi('Yes, they are alike', 'हाँ, मिलते-जुलते हैं'), bi('No, too different', 'नहीं, बहुत अलग')],
          items: [
            { text: bi('Shimla and Kashmiri apples', 'शिमला और कश्मीरी सेब'), bin: 0 },
            { text: bi('Our play and their play', 'हमारा नाटक और उनका नाटक'), bin: 0 },
            { text: bi('Two class posters', 'कक्षा के दो पोस्टर'), bin: 0 },
            { text: bi('Apples and oranges', 'सेब और संतरे'), bin: 1 },
            { text: bi('A play and a bicycle', 'एक नाटक और एक साइकिल'), bin: 1 },
          ],
          why: bi('Compare similar things; very different things cannot be compared.', 'समान चीज़ों की तुलना करो; बहुत अलग चीज़ों की तुलना नहीं हो सकती।'),
        },
        {
          prompt: bi('In the book’s example, was it alike or different?', 'पुस्तक के उदाहरण में यह समान था या अलग?'),
          bins: [bi('Alike', 'समान'), bi('Different', 'अलग')],
          items: [
            { text: bi('Lots of humour', 'खूब हास्य'), bin: 0 },
            { text: bi('Dance', 'नृत्य'), bin: 0 },
            { text: bi('The story', 'कहानी'), bin: 1 },
            { text: bi('Number of actors', 'कलाकारों की संख्या'), bin: 1 },
          ],
          why: bi('Both had humour and dance; the story and actor count differed.', 'दोनों में हास्य और नृत्य था; कहानी और कलाकारों की संख्या अलग थी।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch9-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Yakshagana comes from ___.', 'यक्षगान ___ से है।'),
          options: [bi('Karnataka', 'कर्नाटक'), bi('Assam', 'असम'), bi('Gujarat', 'गुजरात')],
          answer: 0,
          why: bi('Yakshagana from Karnataka mixes music, dialogue and dance on epics.', 'कर्नाटक का यक्षगान महाकाव्यों पर संगीत, संवाद और नृत्य मिलाता है।'),
        },
        {
          sentence: bi('Garba theatre is performed during ___.', 'गरबा रंगमंच ___ में प्रस्तुत होता है।'),
          options: [bi('summer holidays', 'गर्मी की छुट्टियों'), bi('Navratri', 'नवरात्रि'), bi('exams', 'परीक्षाओं')],
          answer: 1,
          why: bi('Garba theatre is dance-based and comes at Navratri.', 'गरबा रंगमंच नृत्य पर आधारित है और नवरात्रि में होता है।'),
        },
        {
          sentence: bi('If you miss the ___, nothing else in the show makes sense.', 'अगर ___ छूट जाए, तो प्रस्तुति की बाकी बातें समझ नहीं आतीं।'),
          options: [bi('snacks', 'नाश्ता'), bi('bus', 'बस'), bi('story', 'कहानी')],
          answer: 2,
          why: bi('Understand the story first, then notice the rest.', 'पहले कहानी समझो, फिर बाकी पर ध्यान दो।'),
        },
        {
          sentence: bi('A class of 30 makes about ___ groups for Critics’ Corners.', 'समीक्षा कोना के लिए 30 की कक्षा में लगभग ___ समूह बनते हैं।'),
          options: [bi('6', '6'), bi('2', '2'), bi('30', '30')],
          answer: 0,
          why: bi('Groups of 3 to 5 from 30 students make about 6 groups.', '30 विद्यार्थियों से 3 से 5 के समूह लगभग 6 बनते हैं।'),
        },
        {
          sentence: bi('Vidushaka says the world is your ___.', 'विदूषक कहता है कि दुनिया तुम्हारा ___ है।'),
          options: [bi('stage', 'मंच'), bi('classroom', 'कक्षा'), bi('bus', 'बस')],
          answer: 0,
          why: bi('Whatever you become, you can perform and express yourself anywhere.', 'तुम जो भी बनो, कहीं भी प्रस्तुति दे और खुद को व्यक्त कर सकते हो।'),
        },
      ],
    },
  ],
};

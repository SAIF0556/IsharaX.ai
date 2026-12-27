/**
 * Chapter games for Class 5 Arts, chapter 8: Time, Team, Technique (समय, समूह और तकनीक). Book: Bansuri,
 * eebu108.pdf / ehbu108.pdf. Game ids start with `c5-arts-ch8-`. Test: __tests__/chapterGames/class5/arts/ch8.test.ts.
 * The games test choosing the story, the Jungle Adventure lesson, teams, the timeline, the rehearsal order and getting
 * ready for the show. Music items are visual: drum beats you feel, and light or flag cues.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { audience, clock, crown, faceOn, stage } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { BEFORE_SHOW, REHEARSAL_ORDER, TEAMS, TIMELINE } from '@/lineart/lessons/class5/arts/ch8';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 8,
  topicId: 'class5.arts.8',
  games: [
    {
      id: 'c5-arts-ch8-show-quiz',
      kind: 'quiz',
      title: bi('Getting ready for the show', 'प्रस्तुति की तैयारी'),
      intro: bi('Look at each picture. Choose the right answer.', 'हर चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This clock shows how long the class play should last. How long?', 'यह घड़ी बताती है कि कक्षा का नाटक कितना लंबा हो। कितना?'),
          options: [bi('5 to 8 minutes', '5 से 8 मिनट'), bi('1 hour', '1 घंटा'), bi('1 minute', '1 मिनट')],
          answer: 0,
          why: bi('A short, simple play is easier to plan and practise.', 'छोटा, सरल नाटक योजना और अभ्यास के लिए आसान है।'),
          scene: picture(d => {
            clock(d, [160, 120], 80, 0, 8, { at: 0 });
            const arcPts = Array.from({ length: 9 }, (_, i) => {
              const a = ((5 + (i * 3) / 8) / 60) * Math.PI * 2;
              return [160 + 68 * Math.sin(a), 120 - 68 * Math.cos(a)] as [number, number];
            });
            d.path(arcPts, { role: 'accent', stroke: 8, at: 0.6 });
          }),
        },
        {
          question: bi('Which team makes this cardboard crown?', 'गत्ते का यह मुकुट कौन-सा समूह बनाता है?'),
          options: [bi('Script team', 'पटकथा समूह'), bi('Costume team', 'वेशभूषा समूह'), bi('Audience', 'दर्शक')],
          answer: 1,
          why: bi('Costumes can be made from things you have, like cardboard.', 'वेशभूषा उपलब्ध चीज़ों, जैसे गत्ते, से बन सकती है।'),
          scene: picture(d => {
            crown(d, [160, 110], 60, { at: 0 });
            thing(d, 'scissors', { at: [260, 190], size: 24, start: 0.6 });
          }),
        },
        {
          question: bi('This child pulls the curtain during the show. What is this kind of work called?', 'यह बच्चा प्रस्तुति में परदा खींचता है। ऐसे काम को क्या कहते हैं?'),
          options: [bi('Backstage work', 'नेपथ्य का काम'), bi('Acting', 'अभिनय'), bi('Watching', 'देखना')],
          answer: 0,
          why: bi('Backstage helpers make the show work, as Class 5A did.', 'नेपथ्य के सहायक प्रस्तुति चलाते हैं, जैसे कक्षा 5(क) ने किया।'),
          scene: picture(d => {
            stage(d, 90, 290, 20, 190, { at: 0 });
            person(d, { at: [60, 210], pose: 'push', look: 'girl', height: 130, start: 0.5 });
          }),
        },
        {
          question: bi('The children sit in a circle and hold hands. Why?', 'बच्चे घेरे में बैठकर हाथ पकड़ते हैं। क्यों?'),
          options: [bi('To feel calm and connected', 'शांत और जुड़ा महसूस करने को'), bi('To eat lunch', 'खाना खाने को'), bi('To watch videos', 'वीडियो देखने को')],
          answer: 0,
          why: bi('Slow breaths and a team prayer calm nerves before a show.', 'धीमी साँसें और सामूहिक प्रार्थना प्रस्तुति से पहले घबराहट कम करती हैं।'),
          scene: picture(d => {
            ground(d, 200);
            [60, 120, 180, 240].forEach((x, i) => front(d, { at: [x, 200], pose: 'sitCrossed', look: i % 2 ? 'girl' : 'boy', height: 110, start: i * 0.2 }));
            [90, 150, 210].forEach((x, i) => d.line([x - 16, 167], [x + 16, 167], { stroke: 2.5, at: 1 + i * 0.1 }));
          }),
        },
        {
          question: bi('This actor feels nervous before the show. What helps most?', 'यह कलाकार प्रस्तुति से पहले घबराया है। सबसे ज़्यादा क्या मदद करता है?'),
          options: [bi('Lots of practice', 'खूब अभ्यास'), bi('Skipping practice', 'अभ्यास छोड़ना'), bi('A heavy meal', 'भारी भोजन')],
          answer: 0,
          why: bi('Practice is the strongest way to beat nervousness.', 'अभ्यास घबराहट दूर करने का सबसे मज़बूत तरीका है।'),
          scene: picture(d => {
            ground(d, 210);
            front(d, { at: [160, 210], pose: 'stand', look: 'boy', height: 170, start: 0 });
            faceOn(d, [160, 210], 170, 'wonder', { at: 0.4 });
          }),
        },
        {
          question: bi('The audience cheers. Who should they cheer for?', 'दर्शक सराहना करते हैं। किसकी सराहना होनी चाहिए?'),
          options: [bi('Only the lion', 'केवल शेर'), bi('Only the actors', 'केवल कलाकार'), bi('Actors and backstage crew', 'कलाकार और नेपथ्य दल')],
          answer: 2,
          why: bi('A play shines because of everyone, on stage and behind it.', 'नाटक सबके कारण चमकता है, मंच पर और उसके पीछे।'),
          scene: picture(d => {
            stage(d, 40, 280, 14, 140, { at: 0 });
            [110, 160, 210].forEach((x, i) => front(d, { at: [x, 138], pose: 'namaste', look: i % 2 ? 'girl' : 'boy', height: 80, start: 0.3 + i * 0.1 }));
            audience(d, 40, 280, 190, 8, { at: 1 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: planning a play', 'सही या गलत: नाटक की योजना'),
      rounds: [
        {
          statement: bi('A play for the class should be long and hard.', 'कक्षा का नाटक लंबा और कठिन होना चाहिए।'),
          isTrue: false,
          why: bi('It should be short and simple, about 5 to 8 minutes.', 'यह छोटा और सरल होना चाहिए, लगभग 5 से 8 मिनट।'),
        },
        {
          statement: bi('Class 5B first forgot to plan the backstage work.', 'कक्षा 5(ख) पहले नेपथ्य के काम की योजना भूल गई।'),
          isTrue: true,
          why: bi('Everyone wanted to act, so no one did lights or sets.', 'सब अभिनय करना चाहते थे, इसलिए प्रकाश या सेट किसी ने नहीं देखा।'),
        },
        {
          statement: bi('Every team must have the same number of people.', 'हर समूह में बराबर लोग होने चाहिए।'),
          isTrue: false,
          why: bi('Team size depends on the work: props may need 4 or 5, make-up 1 or 2.', 'समूह का आकार काम पर निर्भर है: सामग्री को 4 या 5, रूप-सज्जा को 1 या 2।'),
        },
        {
          statement: bi('Rehearsals take the most time.', 'पूर्वाभ्यास में सबसे ज़्यादा समय लगता है।'),
          isTrue: true,
          why: bi('In the example plan, rehearsals take 12 of the 19 days.', 'उदाहरण की योजना में 19 में से 12 दिन पूर्वाभ्यास के हैं।'),
        },
        {
          statement: bi('Even experienced actors can feel nervous before a show.', 'अनुभवी कलाकार भी प्रस्तुति से पहले घबरा सकते हैं।'),
          isTrue: true,
          why: bi('Nervousness is normal, and a little of it can even help.', 'घबराहट सामान्य है, और थोड़ी घबराहट मदद भी कर सकती है।'),
        },
        {
          statement: bi('You should buy or rent costumes for the class play.', 'कक्षा के नाटक के लिए वेशभूषा ख़रीदनी या किराए पर लेनी चाहिए।'),
          isTrue: false,
          why: bi('Make them or borrow them, like a cardboard crown.', 'उन्हें बनाओ या उधार लो, जैसे गत्ते का मुकुट।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch8-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each role in The Jungle Adventure to its actor.', '‘जंगल की साहसिक यात्रा’ की हर भूमिका को कलाकार से मिलाओ।'),
          pairs: [
            { left: bi('Lion', 'शेर'), right: bi('Aditya', 'आदित्य') },
            { left: bi('River', 'नदी'), right: bi('Meera', 'मीरा') },
            { left: bi('Narrator and parrot', 'कथावाचक और तोता'), right: bi('Nisha', 'निशा') },
          ],
          why: bi('Aditya was the lion, Meera the river and Nisha took three roles.', 'आदित्य शेर, मीरा नदी और निशा ने तीन भूमिकाएँ लीं।'),
        },
        {
          prompt: bi('Match each team to its job.', 'हर समूह को उसके काम से मिलाओ।'),
          pairs: [
            { left: TEAMS[0], right: bi('Writes the lines', 'संवाद लिखता है') },
            { left: TEAMS[2], right: bi('Makes or borrows objects', 'चीज़ें बनाता या उधार लेता है') },
            { left: TEAMS[4], right: bi('Dresses the actors', 'कलाकारों को सजाता है') },
            { left: TEAMS[5], right: bi('Gives beats and cues', 'थाप और संकेत देता है') },
          ],
          why: bi('Every team has its own part of the work.', 'हर समूह का काम का अपना भाग है।'),
        },
        {
          prompt: bi('Match each step to its days in the example.', 'उदाहरण में हर चरण को उसके दिनों से मिलाओ।'),
          pairs: [
            { left: bi('Storyboard and script', 'कथापट्ट और पटकथा'), right: bi(`${TIMELINE[0].days} days`, `${TIMELINE[0].days} दिन`) },
            { left: bi('Rehearsals', 'पूर्वाभ्यास'), right: bi(`${TIMELINE[2].days} days`, `${TIMELINE[2].days} दिन`) },
            { left: bi('The whole plan', 'पूरी योजना'), right: bi('19 days', '19 दिन') },
          ],
          why: bi('3 + 2 + 12 + 2 makes 19 days in all.', '3 + 2 + 12 + 2 मिलकर कुल 19 दिन।'),
        },
        {
          prompt: bi('Match each art to a way to calm down.', 'हर कला को शांत होने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Music', 'संगीत'), right: bi('Tap a rhythm on a drum', 'ढोल पर लय थपथपाओ') },
            { left: bi('Theatre', 'रंगमंच'), right: bi('Picture the scenes', 'दृश्यों की कल्पना करो') },
            { left: bi('Dance', 'नृत्य'), right: bi('Jump and shake', 'उछलो और हिलो') },
            { left: bi('Visual arts', 'दृश्य कला'), right: bi('Sketch your actions', 'अपने कामों के चित्र बनाओ') },
          ],
          why: bi('All the arts can help you relax before a show.', 'सभी कलाएँ प्रस्तुति से पहले आराम दे सकती हैं।'),
        },
        {
          prompt: bi('Match what to avoid with what to do instead.', 'जिससे बचना है उसे बदले के काम से मिलाओ।'),
          pairs: BEFORE_SHOW.map(b => ({ left: b.avoid, right: b.instead })),
          why: bi('Eat light, keep focus, come early and sleep well.', 'हल्का खाओ, ध्यान रखो, जल्दी आओ और अच्छी नींद लो।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch8-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the rehearsal stages in order.', 'पूर्वाभ्यास के चरण क्रम में लगाओ।'),
          items: [...REHEARSAL_ORDER],
          why: bi('Read, cast, block, practise scenes, then run the whole play.', 'पढ़ो, भूमिकाएँ दो, दृश्य तय करो, अभ्यास करो, फिर पूरा नाटक।'),
        },
        {
          prompt: bi('Put the five steps of making a play in order.', 'नाटक बनाने के पाँच चरण क्रम में लगाओ।'),
          items: [
            bi('Storyboard and script', 'कथापट्ट और पटकथा'),
            bi('Planning the teams', 'समूहों की योजना'),
            bi('Making the timeline', 'समय-सीमा बनाना'),
            bi('Rehearsals', 'पूर्वाभ्यास'),
            bi('Get-set-SHOW!', 'प्रस्तुति!'),
          ],
          why: bi('Plan the story, the teams and the time, then rehearse and perform.', 'कहानी, समूह और समय की योजना, फिर पूर्वाभ्यास और प्रस्तुति।'),
        },
        {
          prompt: bi('Put the Jungle Adventure story in order.', '‘जंगल की साहसिक यात्रा’ की कहानी क्रम में लगाओ।'),
          items: [
            bi('5B picks a jungle play', '5(ख) जंगल का नाटक चुनती है'),
            bi('Everyone takes an acting role', 'सब अभिनय की भूमिका लेते हैं'),
            bi('The teacher asks about backstage', 'शिक्षक नेपथ्य के बारे में पूछते हैं'),
            bi('5A agrees to help', '5(क) मदद को मान जाती है'),
            bi('Everyone cheers the crew', 'सब नेपथ्य दल की सराहना करते हैं'),
          ],
          why: bi('The class forgot backstage work, got help and learnt to plan.', 'कक्षा नेपथ्य का काम भूली, मदद मिली और योजना सीखी।'),
        },
        {
          prompt: bi('Put the team circle in order.', 'समूह के घेरे को क्रम में लगाओ।'),
          items: [
            bi('Sit in a circle', 'घेरे में बैठो'),
            bi('Hold hands', 'हाथ पकड़ो'),
            bi('Breathe slowly 2 or 3 times', '2 या 3 बार धीरे साँस लो'),
            bi('Share the team prayer', 'सामूहिक प्रार्थना करो'),
          ],
          why: bi('Sit, connect, breathe, then pray together.', 'बैठो, जुड़ो, साँस लो, फिर साथ प्रार्थना करो।'),
        },
        {
          prompt: bi('Put the show day in order.', 'प्रस्तुति का दिन क्रम में लगाओ।'),
          items: [
            bi('Sleep well the night before', 'पिछली रात अच्छी नींद'),
            bi('Eat a light snack', 'हल्का नाश्ता'),
            bi('Arrive early', 'जल्दी पहुँचो'),
            bi('Perform the play', 'नाटक प्रस्तुत करो'),
          ],
          why: bi('Rest, eat light and come early so the show goes well.', 'आराम करो, हल्का खाओ और जल्दी आओ ताकि प्रस्तुति अच्छी हो।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch8-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it on stage or backstage work?', 'यह मंच पर का काम है या नेपथ्य का?'),
          bins: [bi('On stage', 'मंच पर'), bi('Backstage', 'नेपथ्य')],
          items: [
            { text: bi('Playing the lion', 'शेर बनना'), bin: 0 },
            { text: bi('Dancing as the river', 'नदी बनकर नाचना'), bin: 0 },
            { text: bi('Narrating the story', 'कहानी सुनाना'), bin: 0 },
            { text: bi('Pulling the curtain', 'परदा खींचना'), bin: 1 },
            { text: bi('Handling props', 'सामग्री सँभालना'), bin: 1 },
            { text: bi('Fixing the monkey tail', 'बंदर की पूँछ ठीक करना'), bin: 1 },
          ],
          why: bi('Actors perform on stage; the crew works behind the curtain.', 'कलाकार मंच पर; दल परदे के पीछे काम करता है।'),
        },
        {
          prompt: bi('Is the show date too close or too far?', 'प्रस्तुति की तिथि बहुत पास है या बहुत दूर?'),
          bins: [bi('Too close', 'बहुत पास'), bi('Too far', 'बहुत दूर')],
          items: [
            { text: bi('No time to rehearse', 'पूर्वाभ्यास का समय नहीं'), bin: 0 },
            { text: bi('Actors forget lines', 'कलाकार संवाद भूलते हैं'), bin: 0 },
            { text: bi('No time for costumes', 'वेशभूषा का समय नहीं'), bin: 0 },
            { text: bi('The team gets bored', 'समूह ऊब जाता है'), bin: 1 },
            { text: bi('Someone falls ill', 'कोई बीमार पड़ता है'), bin: 1 },
            { text: bi('Too many rehearsals', 'बहुत ज़्यादा पूर्वाभ्यास'), bin: 1 },
          ],
          why: bi('Plan 15 to 20 days: not too close, not too far.', '15 से 20 दिन की योजना: न बहुत पास, न बहुत दूर।'),
        },
        {
          prompt: bi('Do it before a show, or avoid it?', 'प्रस्तुति से पहले यह करो, या इससे बचो?'),
          bins: [bi('Do it', 'करो'), bi('Avoid it', 'बचो')],
          items: [
            ...BEFORE_SHOW.map(b => ({ text: b.instead, bin: 0 })),
            ...BEFORE_SHOW.map(b => ({ text: b.avoid, bin: 1 })),
          ],
          why: bi('Light food, focus, coming early and good sleep help the show.', 'हल्का भोजन, ध्यान, जल्दी आना और अच्छी नींद प्रस्तुति में मदद करते हैं।'),
        },
        {
          prompt: bi('Is it a rehearsal stage or a tech team job?', 'यह पूर्वाभ्यास का चरण है या तकनीकी समूह का काम?'),
          bins: [bi('Rehearsal', 'पूर्वाभ्यास'), bi('Tech team', 'तकनीकी समूह')],
          items: [
            { text: REHEARSAL_ORDER[0], bin: 0 },
            { text: REHEARSAL_ORDER[1], bin: 0 },
            { text: REHEARSAL_ORDER[2], bin: 0 },
            { text: bi('Making a cardboard crown', 'गत्ते का मुकुट बनाना'), bin: 1 },
            { text: bi('Borrowing props', 'सामग्री उधार लेना'), bin: 1 },
            { text: bi('Planning drum beats', 'ढोल की थाप तय करना'), bin: 1 },
          ],
          why: bi('Actors rehearse while the tech team is just as busy.', 'कलाकार पूर्वाभ्यास करते हैं, तकनीकी समूह भी उतना ही व्यस्त है।'),
        },
        {
          prompt: bi('Is it a good story for the class play?', 'क्या यह कक्षा के नाटक के लिए अच्छी कहानी है?'),
          bins: [bi('Good choice', 'अच्छा चुनाव'), bi('Not a good choice', 'अच्छा चुनाव नहीं')],
          items: [
            { text: bi('Fun for everyone', 'सबके लिए मज़ेदार'), bin: 0 },
            { text: bi('Short and simple', 'छोटी और सरल'), bin: 0 },
            { text: bi('Has a role for all', 'सबके लिए भूमिका'), bin: 0 },
            { text: bi('Three hours long', 'तीन घंटे लंबी'), bin: 1 },
            { text: bi('Needs costly costumes', 'महँगी वेशभूषा चाहिए'), bin: 1 },
            { text: bi('Only one person enjoys it', 'केवल एक को पसंद'), bin: 1 },
          ],
          why: bi('Pick a short, simple story that everyone enjoys and joins.', 'छोटी, सरल कहानी चुनो जो सबको पसंद हो और सब जुड़ें।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch8-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Hold the show at least 15 to ___ days after planning starts.', 'योजना शुरू होने के कम से कम 15 से ___ दिन बाद प्रस्तुति रखो।'),
          options: [bi('20', '20'), bi('2', '2'), bi('100', '100')],
          answer: 0,
          why: bi('15 to 20 days gives time to rehearse without getting bored.', '15 से 20 दिन में बिना ऊबे पूर्वाभ्यास का समय मिलता है।'),
        },
        {
          sentence: bi('Giving roles to actors is called ___.', 'कलाकारों को भूमिकाएँ देना ___ कहलाता है।'),
          options: [bi('blocking', 'दृश्य-निर्धारण'), bi('casting', 'चरित्र-चयन'), bi('reading', 'पठन')],
          answer: 1,
          why: bi('Casting comes right after reading the script.', 'चरित्र-चयन पटकथा पठन के ठीक बाद आता है।'),
        },
        {
          sentence: bi('Planning where actors stand and move is scene ___.', 'कलाकार कहाँ खड़े हों और चलें, यह दृश्य-___ है।'),
          options: [bi('blocking', 'निर्धारण'), bi('painting', 'चित्रण'), bi('eating', 'भोजन')],
          answer: 0,
          why: bi('Scene blocking sets every position and movement.', 'दृश्य-निर्धारण हर स्थिति और गति तय करता है।'),
        },
        {
          sentence: bi('Breathe slowly in a circle, like a calm ___.', 'घेरे में धीरे साँस लो, शांत ___ की तरह।'),
          options: [bi('lion', 'शेर'), bi('monkey', 'बंदर'), bi('turtle', 'कछुए')],
          answer: 2,
          why: bi('Slow turtle breaths help the team feel calm.', 'कछुए जैसी धीमी साँसें समूह को शांत करती हैं।'),
        },
        {
          sentence: bi('A play shines thanks to the stars behind the ___.', 'नाटक ___ के पीछे के सितारों से चमकता है।'),
          options: [bi('curtain', 'परदे'), bi('school', 'विद्यालय'), bi('tree', 'पेड़')],
          answer: 0,
          why: bi('The backstage crew works behind the curtain.', 'नेपथ्य दल परदे के पीछे काम करता है।'),
        },
      ],
    },
  ],
};

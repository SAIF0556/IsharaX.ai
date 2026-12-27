/**
 * Chapter games for Class 5 Physical Education, chapter 2: Local and Traditional Games (स्थानीय एवं पारंपरिक खेल).
 * Book: Khel Yoga, eeky102.pdf (Unit 2, OG 1 to OG 12). Game ids start with `c5-physical-ch2-`.
 * Test: __tests__/chapterGames/class5/physical/ch2.test.ts.
 *
 * The games test the rules of the 12 traditional games, the order of play, who scores, the visible cues that replace
 * the book's calls (flag, number card, shoulder tap, the lion's cards), and safe, kind and fair play.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { fpose, GROUND, kid, signCard, spot } from '@/lineart/gen/class5/physical/play-kit';
import { CH2_DRAW } from '@/lineart/lessons/class4/physical/ch2';
import { CH2_KIT, DAMRU_STEPS, GHAR_STEPS, KABADDI_STEPS, OG } from '@/lineart/lessons/class5/physical/ch2';
import type { Pt } from '@/lineart/scene';

const { bear, squatter } = CH2_DRAW;
const { P, house, numberCard, smallCircle } = CH2_KIT;
const n = (k: number) => bi(String(k), String(k));
const MID: Pt = [160, 120];

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 5,
  subject: 'physical',
  chapter: 2,
  topicId: 'class5.physical.2',
  games: [
    {
      id: 'c5-physical-ch2-quiz',
      kind: 'quiz',
      title: bi('Traditional games quiz', 'पारंपरिक खेल प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Nadan Panthu Kali: the other hand is behind the back as the ball is hit. Which hit is this?', 'नादन पंथु कली: गेंद मारते समय दूसरा हाथ पीठ के पीछे है। यह कौन-सा प्रहार है?'),
          options: [bi('Otta', 'ओट्टा'), bi('Petta', 'पेट्टा'), bi('Pidiyan', 'पिडियन')],
          answer: 2,
          why: bi('In Pidiyan your free hand is tucked behind you as the palm strikes the ball.', 'पिडियन में खाली हाथ पीठ पीछे रहता है और हथेली गेंद पर प्रहार करती है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, P.hitBehind, { height: 120 });
          }),
        },
        {
          question: bi('Jodi Baki: the leader holds up this card. What do you do?', 'जोड़ी बाकी: मार्गदर्शक यह कार्ड दिखाता है। तुम क्या करोगे?'),
          options: [bi('Run faster', 'और तेज़ दौड़ूँगा'), bi('Hold hands in groups of 4', '4-4 के समूह में हाथ पकड़ूँगा'), bi('Sit down', 'बैठ जाऊँगा')],
          answer: 1,
          why: bi('The number on the card is the group size. Anyone left over is out.', 'कार्ड का नंबर ही समूह का आकार है। जो बच जाए, वह बाहर।'),
          scene: picture(d => {
            numberCard(d, [160, 60], 4, 0);
            smallCircle(d, [160, 150], 60, 0);
          }),
        },
        {
          question: bi('The attacker squats low and moves by small hops to tag. Which game is this?', 'हमलावर नीचे बैठकर छोटी कूद से चलता और छूता है। यह कौन-सा खेल है?'),
          options: [bi('Mai Bhi Maindhak', 'मैं भी मेंढक'), bi('Attakalam', 'अट्टकलम'), bi('Damru Relay', 'डमरू रिले')],
          answer: 0,
          why: bi('In Mai Bhi Maindhak the frog tags with a hand, and tagged players become frogs too.', 'मैं भी मेंढक में मेंढक हाथ से छूता है, और छुए गए भी मेंढक बनते हैं।'),
          scene: picture(d => {
            ground(d);
            squatter(d, 120, GROUND, { handDown: true });
            kid(d, 240, P.run, { height: 100, look: 'girl' });
          }),
        },
        {
          question: bi('Daicholu: the chaser crawls like this. How does the chaser tag someone?', 'दाईचोलू: पकड़ने वाला ऐसे रेंगता है। वह किसी को कैसे छूता है?'),
          options: [bi('With a foot', 'पैर से'), bi('With a ball', 'गेंद से'), bi('With a stick', 'छड़ी से')],
          answer: 0,
          why: bi('The chaser crawls inside the circular path and tags with the feet.', 'पकड़ने वाला गोल रास्ते में रेंगता है और पैरों से छूता है।'),
          scene: picture(d => {
            ground(d);
            bear(d, 160, GROUND);
          }),
        },
        {
          question: bi('Bhukha Sher: the lion holds up this card. What do you do?', 'भूखा शेर: शेर यह कार्ड दिखाता है। तुम क्या करोगे?'),
          options: [bi("Tap the lion's back", 'शेर की पीठ थपथपाऊँगा'), bi('Stand still', 'वहीं खड़ा रहूँगा'), bi('Run back to my circle', 'अपने गोले में भागूँगा')],
          answer: 2,
          why: bi('BHAKSHANAM means "I want to eat": run home to your safe circle.', 'भक्षणम् यानी "मुझे खाना है": अपने सुरक्षित गोले में भागो।'),
          scene: picture(d => {
            signCard(d, [160, 60], bi('BHAKSHANAM', 'भक्षणम्'), { w: 150 });
            ground(d);
            bear(d, 160, GROUND, { scale: 0.9 });
          }),
        },
        {
          question: bi('Aahwan Kabaddi: the defender holds out both palms like this. What does the attacker do?', 'आह्वान कबड्डी: रक्षक ऐसे दोनों हथेलियाँ फैलाता है। हमलावर क्या करता है?'),
          options: [bi('Claps a palm, then runs home', 'हथेली पर ताली, फिर घर दौड़'), bi('Pushes the defender', 'रक्षक को धकेलता है'), bi('Kicks a ball', 'गेंद को किक')],
          answer: 0,
          why: bi('Clap one palm, then sprint back before the defenders can tag you.', 'एक हथेली पर ताली, फिर रक्षकों के छूने से पहले दौड़कर लौटो।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, GROUND], pose: fpose('stand', { arms: [[115, 0], [50, 0]] }), height: 130 });
          }),
        },
        {
          question: bi('Chikka-Chikka: an outside player touches you as you run between houses. What happens?', 'चिक्का-चिक्का: घर बदलते समय बाहर वाले ने तुम्हें छू लिया। अब क्या?'),
          options: [bi('You get a point', 'तुम्हें अंक'), bi('You change teams', 'तुम दल बदलते हो'), bi('You are out', 'तुम बाहर')],
          answer: 2,
          why: bi(`Run between the ${OG.chikka.houses} houses without being touched; a touch means out.`, `${OG.chikka.houses} घरों के बीच बिना छुए भागो; छू गए तो बाहर।`),
          scene: picture(d => {
            house(d, [60, 80], 0, 1);
            house(d, [260, 80], 0, 2);
            house(d, [160, 180], 0, 3);
          }),
        },
        {
          question: bi('Gocho Paari: where does the thrower try to send the ball?', 'गोचो पारी: फेंकने वाला गेंद कहाँ भेजना चाहता है?'),
          options: [bi('Into the small circle', 'छोटे गोले में'), bi('Out of the field', 'मैदान के बाहर'), bi('At a player', 'किसी खिलाड़ी पर')],
          answer: 0,
          why: bi('The players in the big circle guard the small circle; if the ball gets in, the thrower swaps in.', 'बड़े गोले के खिलाड़ी छोटे गोले की रक्षा करते हैं; गेंद अंदर गई तो फेंकने वाला अंदर आता है।'),
          scene: picture(d => {
            smallCircle(d, MID, 90, 0);
            smallCircle(d, MID, 26, 0);
            spot(d, [26, 120], 'B');
          }),
        },
      ],
    },
    {
      id: 'c5-physical-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: game rules', 'सही या गलत: खेल के नियम'),
      rounds: [
        { statement: bi(`In Nadan Panthu Kali, the first team to ${OG.nadan.win} points wins.`, `नादन पंथु कली में पहले ${OG.nadan.win} अंक पाने वाला दल जीतता है।`), isTrue: true, why: bi('Points come from a catch, or from a kick past the far end line.', 'अंक कैच से, या दूर वाली अंतिम रेखा के पार किक से मिलते हैं।') },
        { statement: bi('In Attakalam you may pull clothes to get a player out.', 'अट्टकलम में बाहर करने के लिए कपड़े खींच सकते हो।'), isTrue: false, why: bi('Push gently with both hands only. No pulling or hitting.', 'केवल दोनों हाथों से धीरे धकेलो। खींचना या मारना नहीं।') },
        { statement: bi('In Jodi Baki, 20 players and the number 3 leave 2 players over.', 'जोड़ी बाकी में 20 खिलाड़ी और नंबर 3 से 2 खिलाड़ी बचते हैं।'), isTrue: true, why: bi('6 groups of 3 make 18, so 2 are left over.', '3-3 के 6 समूह यानी 18, तो 2 बचते हैं।') },
        { statement: bi('In Nakal Kho, the attacker may run in any style they like.', 'नकल खो में हमलावर अपनी मर्ज़ी से किसी भी तरह दौड़ सकता है।'), isTrue: false, why: bi('The attacker must copy whatever action the defender does.', 'हमलावर को रक्षक की हर हलचल की नकल करनी होती है।') },
        { statement: bi('In Mai Bhi Maindhak, the frog may kick to tag.', 'मैं भी मेंढक में मेंढक किक मारकर छू सकता है।'), isTrue: false, why: bi('Tag with a gentle touch of the hand. No kicking.', 'हाथ से धीरे छुओ। किक नहीं।') },
        { statement: bi('In Damru Relay, the next runner waits until the runner is back at the start.', 'डमरू रिले में अगला धावक तब तक रुकता है जब तक धावक शुरू पर न लौटे।'), isTrue: true, why: bi('Starting early would not be fair. Keep the running path clear too.', 'पहले दौड़ना उचित नहीं होगा। दौड़ का रास्ता भी खाली रखो।') },
        { statement: bi('In Bhukha Sher, the player who taps the lion\'s back is called Veer.', 'भूखा शेर में शेर की पीठ थपथपाने वाला वीर कहलाता है।'), isTrue: true, why: bi('Veer means brave: it takes courage to come close to the lion.', 'वीर यानी बहादुर: शेर के पास जाने में हिम्मत लगती है।') },
        { statement: bi('In Daicholu, stepping out of the path to escape is allowed.', 'दाईचोलू में बचने के लिए रास्ते से बाहर जाना ठीक है।'), isTrue: false, why: bi('A foot outside the path means you are out.', 'रास्ते से बाहर पैर गया तो तुम बाहर।') },
      ],
    },
    {
      id: 'c5-physical-ch2-match',
      kind: 'match',
      title: bi('Match them up', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड चुनो, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('What does each game word mean?', 'खेल के हर शब्द का क्या अर्थ है?'),
          pairs: [
            { left: bi('Otta', 'ओट्टा'), right: bi('Hit with the same hand', 'उसी हाथ से मारना') },
            { left: bi('Petta', 'पेट्टा'), right: bi('Hit with the other hand', 'दूसरे हाथ से मारना') },
            { left: bi('Bhakshanam', 'भक्षणम्'), right: bi('I want to eat!', 'मुझे खाना है!') },
            { left: bi('Veer', 'वीर'), right: bi("Brave one who taps the lion", 'शेर को थपथपाने वाला बहादुर') },
          ],
          why: bi('Games keep words from the languages of the regions where they are played.', 'खेल उन क्षेत्रों की भाषाओं के शब्द सँजोते हैं जहाँ वे खेले जाते हैं।'),
        },
        {
          prompt: bi('What does each cue mean?', 'हर संकेत का क्या अर्थ है?'),
          pairs: [
            { left: bi('Flag up', 'झंडा ऊपर'), right: bi('Start', 'शुरू') },
            { left: bi('Flag down', 'झंडा नीचे'), right: bi('Stop', 'रुको') },
            { left: bi('Tap on the shoulder', 'कंधे पर थपकी'), right: bi('Kho: you run now', 'खो: अब तुम दौड़ो') },
            { left: bi('Double tap', 'दो थपकी'), right: bi('Drop the soil', 'मिट्टी गिराओ') },
          ],
          why: bi('Cues you can see or feel work for everyone on the ground.', 'देखे या महसूस किए जाने वाले संकेत मैदान पर सबके लिए काम करते हैं।'),
        },
        {
          prompt: bi('What do you play each game with?', 'हर खेल किस चीज़ से खेलते हो?'),
          pairs: [
            { left: bi('Nadan Panthu Kali', 'नादन पंथु कली'), right: bi('A ball hit with the palm', 'हथेली से मारी गेंद') },
            { left: bi('Ghar Pehchano', 'घर पहचानो'), right: bi('A little soil', 'थोड़ी मिट्टी') },
            { left: bi('Chikka-Chikka', 'चिक्का-चिक्का'), right: bi('Three houses on the ground', 'ज़मीन पर तीन घर') },
            { left: bi('Jodi Baki', 'जोड़ी बाकी'), right: bi('Number cards', 'नंबर कार्ड') },
          ],
          why: bi('Traditional games need very little: a ball, some soil, or lines on the ground.', 'पारंपरिक खेलों में बहुत कम चाहिए: एक गेंद, थोड़ी मिट्टी, या ज़मीन पर रेखाएँ।'),
        },
        {
          prompt: bi('Match each game to its number.', 'हर खेल को उसकी संख्या से मिलाओ।'),
          pairs: [
            { left: bi('Attakalam: seconds to push', 'अट्टकलम: धकेलने के सेकंड'), right: n(OG.attakalam.seconds) },
            { left: bi('Jodi Baki: circle radius in metres', 'जोड़ी बाकी: गोले की त्रिज्या (मीटर)'), right: n(OG.jodi.radius) },
            { left: bi('Ghar Pehchano: sit-ups if not found', 'घर पहचानो: न मिले तो सिट-अप'), right: n(OG.ghar.sitUps) },
            { left: bi('Nadan Panthu Kali: points to win', 'नादन पंथु कली: जीत के अंक'), right: n(OG.nadan.win) },
          ],
          why: bi('Numbers in the rules keep games fair and the same for everyone.', 'नियमों की संख्याएँ खेल को उचित और सबके लिए एक-सा रखती हैं।'),
        },
        {
          prompt: bi('What does each game build most?', 'हर खेल मुख्य रूप से क्या बढ़ाता है?'),
          pairs: [
            { left: bi('Attakalam', 'अट्टकलम'), right: bi('Strength and teamwork', 'ताकत और टीम भावना') },
            { left: bi('Jodi Baki', 'जोड़ी बाकी'), right: bi('Quick decisions', 'जल्दी निर्णय') },
            { left: bi('Damru Relay', 'डमरू रिले'), right: bi('Fast starts and agility', 'तेज़ शुरुआत और फुर्ती') },
            { left: bi('Daicholu', 'दाईचोलू'), right: bi('Core strength', 'पेट-पीठ की ताकत') },
          ],
          why: bi('Each game trains the body and the mind in its own way.', 'हर खेल अपने ढंग से शरीर और मन को सिखाता है।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch2-order',
      kind: 'order',
      title: bi('What happens first?', 'पहले क्या होता है?'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Aahwan Kabaddi: what comes first?', 'आह्वान कबड्डी: पहले क्या आता है?'), items: [...KABADDI_STEPS], why: bi('Set off on the flag, keep patting on one breath, clap a palm, then race home.', 'झंडे पर चलो, एक साँस में थपथपाते रहो, हथेली पर ताली, फिर दौड़कर घर।') },
        { prompt: bi('Ghar Pehchano: what comes first?', 'घर पहचानो: पहले क्या आता है?'), items: [...GHAR_STEPS], why: bi('Soil in the palms, a slow guided walk, a double tap to drop, then back to find it.', 'हथेलियों में मिट्टी, धीरे-धीरे चलना, दो थपकी पर गिराना, फिर लौटकर खोजना।') },
        { prompt: bi('Damru Relay: what comes first?', 'डमरू रिले: पहले क्या आता है?'), items: [...DAMRU_STEPS], why: bi('Out to the far line, round a circle, back to the start, and the next runner goes.', 'दूर की रेखा तक, एक गोला, वापस शुरू पर, और अगला धावक।') },
        {
          prompt: bi('Bhukha Sher: what happens first?', 'भूखा शेर: पहले क्या होता है?'),
          items: [bi('The lion roams on hands and feet', 'शेर हाथ-पैरों पर घूमता है'), bi('The lion shows an animal card', 'शेर जानवर का कार्ड दिखाता है'), bi("Everyone tries to tap its back", 'सब उसकी पीठ थपथपाना चाहते हैं'), bi('The lion shows BHAKSHANAM', 'शेर भक्षणम् दिखाता है'), bi('Everyone runs home', 'सब घर भागते हैं')],
          why: bi('Come out on the animal card; run home on BHAKSHANAM.', 'जानवर के कार्ड पर बाहर आओ; भक्षणम् पर घर भागो।'),
        },
        {
          prompt: bi('Jodi Baki: what happens first?', 'जोड़ी बाकी: पहले क्या होता है?'),
          items: [bi('Jog slowly round the circle', 'गोले पर धीरे दौड़ो'), bi('The leader shows a number card', 'मार्गदर्शक नंबर-कार्ड दिखाता है'), bi('Hold hands in groups', 'समूह में हाथ पकड़ो'), bi('Left-over players are out', 'बचे खिलाड़ी बाहर')],
          why: bi('Jog, watch for the card, group up fast, and the game goes on with a new number.', 'दौड़ो, कार्ड देखो, जल्दी समूह बनाओ, और नए नंबर से खेल चलता है।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch2-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Played with a ball or without one?', 'गेंद से खेलते हैं या बिना गेंद?'),
          bins: [bi('With a ball', 'गेंद से'), bi('No ball', 'बिना गेंद')],
          items: [
            { text: bi('Nadan Panthu Kali', 'नादन पंथु कली'), bin: 0 },
            { text: bi('Gocho Paari', 'गोचो पारी'), bin: 0 },
            { text: bi('Attakalam', 'अट्टकलम'), bin: 1 },
            { text: bi('Jodi Baki', 'जोड़ी बाकी'), bin: 1 },
            { text: bi('Nakal Kho', 'नकल खो'), bin: 1 },
            { text: bi('Daicholu', 'दाईचोलू'), bin: 1 },
            { text: bi('Chikka-Chikka', 'चिक्का-चिक्का'), bin: 1 },
          ],
          why: bi('Only two of the twelve games use a ball; the rest need just players and a marked ground.', 'बारह में से केवल दो खेलों में गेंद है; बाकी में बस खिलाड़ी और बना हुआ मैदान।'),
        },
        {
          prompt: bi('Safe play or not safe?', 'सुरक्षित खेल या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Push gently with both hands', 'दोनों हाथों से धीरे धकेलना'), bin: 0 },
            { text: bi('Tag with a gentle touch', 'धीरे छूकर पकड़ना'), bin: 0 },
            { text: bi('Walk slowly with eyes covered', 'आँखें ढककर धीरे चलना'), bin: 0 },
            { text: bi('Keep the relay path clear', 'रिले का रास्ता खाली रखना'), bin: 0 },
            { text: bi('Kick to tag a player', 'किक मारकर छूना'), bin: 1 },
            { text: bi('Pull clothes in Attakalam', 'अट्टकलम में कपड़े खींचना'), bin: 1 },
            { text: bi('Rush someone with eyes covered', 'ढकी आँखों वाले को तेज़ चलाना'), bin: 1 },
          ],
          why: bi('Games stay fun when nobody gets hurt.', 'खेल तभी मज़ेदार है जब किसी को चोट न लगे।'),
        },
        {
          prompt: bi('Kind or unkind?', 'दयालु या अदयालु?'),
          bins: [bi('Kind', 'दयालु'), bi('Unkind', 'अदयालु')],
          items: [
            { text: bi('Cheer a friend who is out', 'बाहर हुए मित्र का हौसला बढ़ाना'), bin: 0 },
            { text: bi('Name a good thing about the others', 'दूसरों की एक अच्छी बात बताना'), bin: 0 },
            { text: bi('Help a player who falls', 'गिरे खिलाड़ी की मदद'), bin: 0 },
            { text: bi('Laugh at the player left over', 'बचे हुए खिलाड़ी पर हँसना'), bin: 1 },
            { text: bi('Show off loudly after winning', 'जीतकर ज़ोर से इतराना'), bin: 1 },
            { text: bi('Leave someone out on purpose', 'जानबूझकर किसी को अलग रखना'), bin: 1 },
          ],
          why: bi('Treating each other kindly is what these games are really about.', 'एक-दूसरे से दयालुता से पेश आना ही इन खेलों का असली मकसद है।'),
        },
        {
          prompt: bi('Who scores the point?', 'अंक किसे मिलता है?'),
          bins: [bi('Attackers', 'हमलावर'), bi('Defenders', 'रक्षक')],
          items: [
            { text: bi('Kabaddi attacker gets home safe', 'कबड्डी हमलावर सुरक्षित घर'), bin: 0 },
            { text: bi('Kabaddi attacker tagged first', 'कबड्डी हमलावर पहले छुआ गया'), bin: 1 },
            { text: bi('Attakalam: pushed out in time', 'अट्टकलम: समय में बाहर धकेला'), bin: 0 },
            { text: bi('Attakalam: holds firm for 30 s', 'अट्टकलम: 30 सेकंड टिका रहा'), bin: 1 },
          ],
          why: bi('Reach home or push out in time: attackers score. Tag first or hold firm: defenders score.', 'समय में घर पहुँचे या बाहर धकेला: हमलावर को अंक। पहले छुआ या टिके रहे: रक्षक को अंक।'),
        },
        {
          prompt: bi('Does the chaser tag with a hand or a foot?', 'पकड़ने वाला हाथ से छूता है या पैर से?'),
          bins: [bi('Hand', 'हाथ'), bi('Foot', 'पैर')],
          items: [
            { text: bi('The frog in Mai Bhi Maindhak', 'मैं भी मेंढक का मेंढक'), bin: 0 },
            { text: bi('The attacker in Nakal Kho', 'नकल खो का हमलावर'), bin: 0 },
            { text: bi('Outside players in Chikka-Chikka', 'चिक्का-चिक्का के बाहर वाले'), bin: 0 },
            { text: bi('The crawling chaser in Daicholu', 'दाईचोलू का रेंगने वाला'), bin: 1 },
          ],
          why: bi('Only the Daicholu chaser tags with the feet, while crawling.', 'केवल दाईचोलू में पकड़ने वाला रेंगते हुए पैरों से छूता है।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('In Attakalam, you have ___ seconds to push a player out.', 'अट्टकलम में किसी को बाहर धकेलने के लिए ___ सेकंड हैं।'), options: [n(5), n(OG.attakalam.seconds), n(90)], answer: 1, why: bi('Not out in 30 seconds? The other team gets the point.', '30 सेकंड में बाहर नहीं? दूसरे दल को अंक।') },
        { sentence: bi('In Jodi Baki, the number card shows a number from 1 to ___.', 'जोड़ी बाकी में नंबर-कार्ड पर 1 से ___ तक का नंबर होता है।'), options: [n(OG.jodi.max), n(20), n(3)], answer: 0, why: bi('Any number from 1 to 9 can come up, so stay alert.', '1 से 9 तक कोई भी नंबर आ सकता है, इसलिए सतर्क रहो।') },
        { sentence: bi('In Ghar Pehchano, you get 5 to ___ seconds to find the soil.', 'घर पहचानो में मिट्टी खोजने के लिए 5 से ___ सेकंड मिलते हैं।'), options: [n(OG.ghar.findMax), n(60), n(100)], answer: 0, why: bi(`Between ${OG.ghar.findMin} and ${OG.ghar.findMax} seconds, while others try to hide it.`, `${OG.ghar.findMin} से ${OG.ghar.findMax} सेकंड, जबकि दूसरे उसे छिपाते हैं।`) },
        { sentence: bi('In Chikka-Chikka, each team has ___ players.', 'चिक्का-चिक्का में हर दल में ___ खिलाड़ी होते हैं।'), options: [n(2), n(OG.chikka.team), n(11)], answer: 1, why: bi('Five inside a house, five outside trying to touch them.', 'पाँच घर के अंदर, पाँच बाहर छूने की कोशिश में।') },
        { sentence: bi('Aahwan Kabaddi teams stand 15 to ___ metres apart.', 'आह्वान कबड्डी के दल 15 से ___ मीटर दूर खड़े होते हैं।'), options: [n(OG.kabaddi.gapMax), n(2), n(100)], answer: 0, why: bi(`${OG.kabaddi.gapMin} to ${OG.kabaddi.gapMax} metres: far enough for a real race home.`, `${OG.kabaddi.gapMin}-${OG.kabaddi.gapMax} मीटर: घर तक असली दौड़ के लिए काफ़ी।`) },
        { sentence: bi('In Nakal Kho, the attacker must ___ the defender\'s action.', 'नकल खो में हमलावर को रक्षक की हलचल की ___ करनी होती है।'), options: [bi('copy', 'नकल'), bi('stop', 'रोक'), bi('count', 'गिनती')], answer: 0, why: bi('Nakal means copy: watch closely and do the same.', 'नकल यानी वैसा ही करना: ध्यान से देखो और वही करो।') },
      ],
    },
  ],
};

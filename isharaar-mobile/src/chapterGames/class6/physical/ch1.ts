/**
 * Chapter games for Class 6 Physical Education, chapter 1: Importance of Physical Education and Wellness (शारीरिक शिक्षा और आरोग्य का महत्व).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `physical-ch1-`.
 * Test: __tests__/chapterGames/class6/physical/ch1.test.ts.
 */
import { picture } from '@/chapterGames/build';
import { fill, match, order, quiz, tf } from '@/chapterGames/class6/physical/ch123-kit';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { cone, stones } from '@/lineart/gen/physical/ch123-kit';

const stonesScene = picture(d => {
  ground(d);
  stones(d, [160, 196], 7, 40, 10);
  d.text([160, 60], { en: 'How many stones?', hi: 'कितने पत्थर?' }, { size: 18 });
});

const coneScene = picture(d => {
  d.circle([160, 115], 70, { dash: true });
  cone(d, [160, 125], 10);
  d.text([160, 40], { en: 'Cone in the centre', hi: 'बीच में शंकु' }, { size: 16 });
});

const mimicScene = picture(d => {
  ground(d);
  front(d, { at: [100, 196], pose: 'tree', look: 'girl', height: 105 });
  front(d, { at: [220, 196], pose: 'tree', look: 'boy', height: 105, start: 0.6 });
  d.text([160, 40], { en: 'Copy me!', hi: 'मेरी नकल करो!' }, { size: 18 });
});

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'physical',
  chapter: 1,
  topicId: 'class6.physical.1',
  games: [
    quiz('physical-ch1-games-quiz', ['Games of the unit', 'इकाई के खेल'], [
      {
        q: ['In which game do players freeze when touched?', 'किस खेल में छूने पर खिलाड़ी स्थिर हो जाता है?'],
        o: [['Ice and Water', 'बर्फ-पानी'], ['Sat Kankar', 'सात कांकर'], ['Hula hoop jump', 'हूला हूप कूद']],
        a: 0,
        why: ['In Ice and Water a touched player becomes ice.', 'बर्फ-पानी में छुआ गया खिलाड़ी बर्फ बन जाता है।'],
      },
      {
        q: ['How many flat stones make the tower in Sat Kankar?', 'सात कांकर में दुर्ग कितने चपटे पत्थरों से बनता है?'],
        o: [['3', '3'], ['7', '7'], ['10', '10']],
        a: 1,
        why: ['Sat means seven: seven flat stones.', 'सात का अर्थ 7 है: सात चपटे पत्थर।'],
        scene: stonesScene,
      },
      {
        q: ['What is placed in the centre in the Number Game?', 'अंकों के खेल में बीच में क्या रखा जाता है?'],
        o: [['A cone', 'शंकु'], ['A hoop', 'हूप'], ['A rope', 'रस्सी']],
        a: 0,
        why: ['Players run to touch the cone.', 'खिलाड़ी शंकु को छूने दौड़ते हैं।'],
        scene: coneScene,
      },
      {
        q: ['What do the followers do in Anukaran?', 'अनुकरण में बाकी खिलाड़ी क्या करते हैं?'],
        o: [['Copy the leader', 'नेता की नकल करते हैं'], ['Run away', 'दूर भाग जाते हैं'], ['Sit and watch', 'बैठकर देखते हैं']],
        a: 0,
        why: ['Anukaran means copying.', 'अनुकरण का अर्थ नकल करना है।'],
        scene: mimicScene,
      },
      {
        q: ['In the hula hoop game, how do you jump into the hoop?', 'हूला हूप कूद में हूप के अंदर कैसे कूदते हैं?'],
        o: [['With both feet', 'दोनों पैरों से'], ['With one foot only', 'सिर्फ़ एक पैर से']],
        a: 0,
        why: ['The book says: jump in with both feet.', 'पुस्तक कहती है: दोनों पैरों से कूदो।'],
      },
      {
        q: ['Which game is adapted from "Rumaal Jhapatta"?', '"रुमाल झपट्टा" से कौन-सा खेल लिया गया है?'],
        o: [['Number Game', 'अंकों का खेल'], ['Ice and Water', 'बर्फ-पानी'], ['Aerobic exercise', 'ऐरोबिक व्यायाम']],
        a: 0,
        why: ['The Number Game comes from Rumaal Jhapatta.', 'अंकों का खेल रुमाल झपट्टा से अपनाया गया है।'],
      },
    ]),
    tf('physical-ch1-rules-tf', ['True or false: the rules', 'सही या गलत: नियम'], [
      [['A frozen player is freed when another player touches them.', 'स्थिर खिलाड़ी को दूसरे खिलाड़ी के छूने पर मुक्त किया जाता है।'], true, ['A free player touches the ice player to make water.', 'मुक्त खिलाड़ी के स्पर्श से बर्फ पानी बन जाती है।']],
      [['In Sat Kankar each player gets 5 chances.', 'सात कांकर में हर खिलाड़ी को 5 अवसर मिलते हैं।'], false, ['Each player gets three chances.', 'हर खिलाड़ी को तीन अवसर मिलते हैं।']],
      [['Aerobic exercise raises the heart rate.', 'ऐरोबिक व्यायाम हृदय-दर बढ़ाता है।'], true, ['It also raises the breathing rate.', 'यह श्वसन-दर भी बढ़ाता है।']],
      [['In the Number Game the team that touches the cone first gets points.', 'अंकों के खेल में जो दल पहले शंकु छूता है उसे अंक मिलते हैं।'], true, ['The team with more points wins.', 'अधिक अंक वाला दल जीतता है।']],
      [['We should praise only the winners.', 'हमें केवल जीतने वालों की सराहना करनी चाहिए।'], false, ['Praise the effort, not only the result.', 'प्रयास की सराहना करें, केवल परिणाम की नहीं।']],
      [['A player frozen more than 3 times gives the next turn.', '3 बार से अधिक बर्फ बने खिलाड़ी को अगला दांव देना होता है।'], true, ['That player becomes the next chaser.', 'वह खिलाड़ी अगला दांव देने वाला बनता है।']],
    ]),
    match('physical-ch1-match', ['Match the game', 'खेल और बात मिलाओ'], [
      {
        p: ['Match each game with what it needs.', 'हर खेल को उसकी ज़रूरत से मिलाओ।'],
        pairs: [
          [['Sat Kankar', 'सात कांकर'], ['Seven stones', 'सात पत्थर']],
          [['Hula hoop jump', 'हूला हूप कूद'], ['A hoop', 'हूप']],
          [['Number Game', 'अंकों का खेल'], ['A cone', 'शंकु']],
        ],
      },
      {
        p: ['Match each game with a name or idea.', 'हर खेल को उसके नाम या विचार से मिलाओ।'],
        pairs: [
          [['Ice and Water', 'बर्फ-पानी'], ['Freeze and free', 'स्थिर और मुक्त']],
          [['Anukaran', 'अनुकरण'], ['Copy the leader', 'नेता की नकल']],
          [['Aerobic', 'ऐरोबिक'], ['Lively movement', 'ऊर्जावान गतिविधि']],
          [['Sat Kankar', 'सात कांकर'], ['Also called Lagori', 'लगोरी भी कहते हैं']],
        ],
      },
      {
        p: ['Match the unit theme with its meaning.', 'इकाई की बात को उसके अर्थ से मिलाओ।'],
        pairs: [
          [['Warm-up', 'वार्म-अप'], ['Get the body ready', 'शरीर को तैयार करना']],
          [['Cool-down', 'कूल-डाउन'], ['Slow the body down', 'शरीर को शांत करना']],
          [['Free thinking', 'मुक्तचिंतन'], ['Talk about the game', 'खेल पर चर्चा']],
        ],
      },
      {
        p: ['Match the value with the action.', 'मूल्य को उसके काम से मिलाओ।'],
        pairs: [
          [['Teamwork', 'सहयोग'], ['Save your team-mates', 'साथियों को बचाओ']],
          [['Fair play', 'निष्पक्ष खेल'], ['Follow the rules', 'नियम मानो']],
          [['Respect', 'सम्मान'], ['Praise good play', 'अच्छे खेल की सराहना']],
        ],
      },
      {
        p: ['Match the number with the fact.', 'अंक को बात से मिलाओ।'],
        pairs: [
          [['7', '7'], ['Stones in the tower', 'दुर्ग के पत्थर']],
          [['3', '3'], ['Chances for each player', 'हर खिलाड़ी के अवसर']],
          [['15', '15'], ['Feet to the line', 'रेखा तक की दूरी (फीट)']],
          [['10', '10'], ['Numbers for each team', 'हर दल के अंक']],
        ],
      },
    ]),
    order('physical-ch1-order', ['Put in order', 'क्रम से लगाओ'], [
      {
        p: ['Order the four parts of a game session.', 'खेल सत्र के चार भाग क्रम से लगाओ।'],
        items: [['Warm-up', 'वार्म-अप'], ['The game', 'खेल'], ['Cool-down', 'कूल-डाउन'], ['Free thinking', 'मुक्तचिंतन']],
      },
      {
        p: ['Ice and Water: put the steps in order.', 'बर्फ-पानी: चरणों को क्रम से लगाओ।'],
        items: [['Chaser runs after players', 'दांव देने वाला पीछा करता है'], ['A touched player freezes', 'छुआ खिलाड़ी स्थिर होता है'], ['A free player touches the ice', 'मुक्त खिलाड़ी बर्फ को छूता है'], ['The player is water again', 'खिलाड़ी फिर पानी बन जाता है']],
      },
      {
        p: ['Sat Kankar: put the steps in order.', 'सात कांकर: चरणों को क्रम से लगाओ।'],
        items: [['Build the stone tower', 'पत्थरों का दुर्ग बनाओ'], ['Throw the ball at it', 'गेंद से प्रहार करो'], ['Team runs to rebuild', 'दल दुर्ग बनाने दौड़ता है'], ['Shout the game name', 'खेल का नाम बोलो']],
      },
      {
        p: ['Hula hoop jump: put the steps in order.', 'हूला हूप कूद: चरणों को क्रम से लगाओ।'],
        items: [['Jump into the hoop', 'हूप के अंदर कूदो'], ['Lift the hoop in front', 'हूप को सामने रखो'], ['Jump again, repeat to the end', 'फिर कूदो, अंत तक दोहराओ'], ['Run back, pass the hoop', 'दौड़कर हूप साथी को दो']],
      },
      {
        p: ['Number Game: put the steps in order.', 'अंकों का खेल: चरणों को क्रम से लगाओ।'],
        items: [['Make a circle, two teams', 'वृत्त और दो दल बनाओ'], ['Give numbers to players', 'खिलाड़ियों को अंक दो'], ['Teacher calls a number', 'शिक्षक अंक पुकारते हैं'], ['Both players run to the cone', 'दोनों खिलाड़ी शंकु पर दौड़ते हैं']],
      },
    ]),
    fill('physical-ch1-fill', ['Fill in the blank', 'खाली जगह भरो'], [
      { s: ['Aerobic exercise raises the ___ rate.', 'ऐरोबिक व्यायाम ___ बढ़ाता है।'], o: [['heart', 'हृदय-दर'], ['sleep', 'नींद']], a: 0, why: ['Heart and breathing rates go up.', 'हृदय-दर और श्वसन-दर बढ़ती है।'] },
      { s: ['Treat others the way you want to be ___.', 'दूसरों के साथ वैसा व्यवहार करो जैसा तुम अपने लिए ___ हो।'], o: [['treated', 'चाहते'], ['punished', 'डरते']], a: 0, why: ['This is the rule of fair play.', 'यह निष्पक्ष खेल का नियम है।'] },
      { s: ['Sat Kankar is played with ___ flat stones.', 'सात कांकर ___ चपटे पत्थरों से खेला जाता है।'], o: [['7', '7'], ['5', '5'], ['9', '9']], a: 0, why: ['A tower of seven stones.', 'सात पत्थरों का दुर्ग।'] },
      { s: ['In Ice and Water the frozen player is called ___.', 'बर्फ-पानी में स्थिर खिलाड़ी को ___ कहते हैं।'], o: [['ice', 'बर्फ'], ['water', 'पानी']], a: 0, why: ['A touched player is ice; a freed player is water.', 'छुआ खिलाड़ी बर्फ है; मुक्त खिलाड़ी पानी।'] },
      { s: ['Praise the effort, not only the ___.', 'प्रयास की सराहना करें, केवल ___ की नहीं।'], o: [['result', 'परिणाम'], ['whistle', 'सीटी']], a: 0, why: ['Every player tries hard.', 'हर खिलाड़ी प्रयास करता है।'] },
    ]),
  ],
};

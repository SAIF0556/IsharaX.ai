/**
 * Chapter games for Class 6 Physical Education, chapter 3: Basic Skills of Kho-Kho (खो-खो के आधारभूत कौशल).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `physical-ch3-`.
 * Test: __tests__/chapterGames/class6/physical/ch3.test.ts.
 */
import { picture } from '@/chapterGames/build';
import { fill, match, order, quiz, sort, tf } from '@/chapterGames/class6/physical/ch123-kit';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, person } from '@/lineart/gen/figures';
import { court } from '@/lineart/gen/physical/ch3-court';
import { cone, tag } from '@/lineart/gen/physical/ch123-kit';

const courtScene = picture(d => {
  court(d, { frame: true });
});

const sitScene = picture(d => {
  ground(d);
  person(d, { at: [160, 196], pose: 'squat', look: 'girl', height: 115 });
});

const coneScene = picture(d => {
  [80, 140, 200].forEach((x, i) => cone(d, [x, i % 2 ? 150 : 90], 8));
  tag(d, [160, 195], 'Zig-zag', 'जिग-जैग', { size: 16 });
});

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'physical',
  chapter: 3,
  topicId: 'class6.physical.3',
  games: [
    quiz('physical-ch3-quiz', ['Kho-kho quiz', 'खो-खो प्रश्नोत्तरी'], [
      {
        q: ['How long is the sub-junior court?', 'सब जूनियर मैदान कितना लंबा है?'],
        o: [['24 m', '24 मी'], ['14 m', '14 मी'], ['40 m', '40 मी']],
        a: 0,
        why: ['The court is 24 m long and 14 m wide.', 'मैदान 24 मी लंबा और 14 मी चौड़ा होता है।'],
        scene: courtScene,
      },
      {
        q: ['How many squares are on the central lane?', 'केंद्रीय रेखा पर कितने वर्ग हैं?'],
        o: [['8', '8'], ['6', '6'], ['12', '12']],
        a: 0,
        why: ['Cross lanes make 8 squares.', 'क्रॉस-लेन से 8 वर्ग बनते हैं।'],
        scene: courtScene,
      },
      {
        q: ['How does a player sit in the kho-kho stance?', 'खो-खो बैठक में खिलाड़ी कैसे बैठता है?'],
        o: [['On the toes, palms on the ground', 'पंजों के बल, हथेलियाँ भूमि पर'], ['Flat on the heels', 'एड़ियों पर सीधे'], ['Lying on the back', 'पीठ के बल लेटकर']],
        a: 0,
        why: ['Sit on your toes and make a bridge with your fingers.', 'पंजों के बल बैठकर अँगुलियों से सेतु बनाओ।'],
        scene: sitScene,
      },
      {
        q: ['What do you do on a long whistle?', 'लंबी सीटी पर क्या करते हो?'],
        o: [['Run', 'दौड़ते हैं'], ['Sit down', 'बैठ जाते हैं'], ['Turn back', 'पीछे मुड़ते हैं']],
        a: 0,
        why: ['Long whistle means run, short whistle means sit.', 'लंबी सीटी पर दौड़ो, छोटी पर बैठो।'],
      },
      {
        q: ['Which skill is the runner\'s skill to escape?', 'भागकर बचने का कौशल कौन-सा है?'],
        o: [['Dodging', 'चकमा देना'], ['Giving kho', '"खो" देना'], ['Pole dive', 'पोल डाइव']],
        a: 0,
        why: ['Dodging helps the runner escape the chaser.', 'चकमा देने से धावक अनुधावक से बचता है।'],
      },
      {
        q: ['In the zig-zag run, how do you start?', 'जिग-जैग दौड़ कैसे शुरू करते हो?'],
        o: [['Slowly', 'धीरे'], ['At full speed', 'पूरी गति से'], ['With eyes closed', 'आँखें बंद कर']],
        a: 0,
        why: ['Start slowly, then increase speed in control.', 'धीरे शुरू करो, फिर नियंत्रण में गति बढ़ाओ।'],
        scene: coneScene,
      },
    ]),
    tf('physical-ch3-true-false', ['True or false: kho-kho', 'सही या गलत: खो-खो'], [
      [['Kho is given by touching a teammate\'s back and saying "kho".', 'साथी की पीठ को छूकर "खो" बोलने से "खो" दिया जाता है।'], true, ['The touch and the word happen together.', 'छूना और बोलना एक साथ होता है।']],
      [['There are only two ways of giving kho.', '"खो" देने के केवल दो तरीके हैं।'], false, ['There are three: normal touch, early kho and late kho.', 'तीन तरीके हैं: सामान्य स्पर्श, अर्ली "खो" और लेट "खो"।']],
      [['A 3-2-3 chain has three chasers in front.', '3-2-3 चेन में आगे तीन अनुधावक होते हैं।'], true, ['It is 3 in front, 2 in the middle and 3 behind.', 'आगे 3, बीच में 2 और पीछे 3।']],
      [['When you get kho, your hands may be on the central lane.', '"खो" मिलते समय हाथ केंद्रीय रेखा पर हो सकते हैं।'], false, ['Both hands must be outside the central lane.', 'दोनों हाथ केंद्रीय रेखा से बाहर होने चाहिए।']],
      [['A fake kho is a trick to mislead the runner.', 'फेक "खो" धावक को गुमराह करने की चाल है।'], true, ['It gives a chance to get the runner out.', 'इससे धावक को आउट करने का अवसर मिलता है।']],
      [['In a pole dive you may hit your head on the pole.', 'पोल डाइव में सिर पोल से टकरा सकता है, कोई बात नहीं।'], false, ['Protect your head and feet from the pole.', 'सिर और पैरों को पोल से बचाओ।']],
    ]),
    match('physical-ch3-match', ['Match the skill', 'कौशल मिलाओ'], [
      {
        p: ['Match the skill with what it is.', 'कौशल को उसके अर्थ से मिलाओ।'],
        pairs: [
          [['Dodging', 'चकमा देना'], ['Lean one way, run the other', 'एक ओर झुको, दूसरी ओर दौड़ो']],
          [['Pole turn', 'पोल टर्न'], ['Quick turn using the pole', 'पोल पर तेज़ घूमना']],
          [['Fake kho', 'फेक "खो"'], ['A trick to mislead runners', 'धावक को गुमराह करने की चाल']],
          [['Chain kho', 'चेन "खो"'], ['Chasers block the runner together', 'अनुधावक मिलकर रुकावट बनाते हैं']],
        ],
      },
      {
        p: ['Match the game with its idea.', 'खेल को उसके विचार से मिलाओ।'],
        pairs: [
          [['Pole shuttle', 'पोल शटल दौड़'], ['Sit 4 m from the pole', 'पोल से 4 मी दूर बैठो']],
          [['Move to safety', 'सुरक्षा की ओर बढ़ें'], ['20 m start and finish lines', '20 मी की प्रारंभ और अंतिम रेखा']],
          [['Emperor of fake kho', 'फेक "खो" के सम्राट'], ['3 real and 2 fake kho', '3 असली और 2 फेक "खो"']],
        ],
      },
      {
        p: ['Match the number.', 'संख्या मिलाओ।'],
        pairs: [
          [['Squares on the lane', 'वर्गों की संख्या'], ['8', '8']],
          [['Court length (m)', 'मैदान की लंबाई (मी)'], ['24', '24']],
          [['Court width (m)', 'मैदान की चौड़ाई (मी)'], ['14', '14']],
        ],
      },
      {
        p: ['Match the foot with the direction.', 'पैर को दिशा से मिलाओ।'],
        pairs: [
          [['To go left', 'बाएँ जाने के लिए'], ['Left foot first', 'पहले बायाँ पैर']],
          [['To go right', 'दाएँ जाने के लिए'], ['Right foot first', 'पहले दायाँ पैर']],
          [['Left dive', 'बाएँ ओर डाइव'], ['Right hand holds pole', 'दायाँ हाथ पोल पर']],
        ],
      },
      {
        p: ['Match the skill with its first idea.', 'कौशल को उसकी पहली बात से मिलाओ।'],
        pairs: [
          [['Straight run', 'सीधी रेखा में दौड़ना'], ['Head and chest straight', 'सिर और छाती सीधे']],
          [['Zig-zag run', 'जिग-जैग दौड़'], ['Start slowly', 'धीरे शुरू करो']],
          [['Toe-tapping', 'टो-टैपिंग'], ['Tap the runner\'s toes', 'धावक के पंजे छुओ']],
        ],
      },
    ]),
    order('physical-ch3-order', ['Put in order', 'क्रम से लगाओ'], [
      {
        p: ['Sitting skill: put the steps in order.', 'बैठक कौशल: चरणों को क्रम से लगाओ।'],
        items: [['Stand in your square', 'अपने वर्ग में खड़े हो'], ['Sit on your toes', 'पंजों के बल बैठो'], ['Put palms on the ground', 'हथेलियाँ भूमि पर रखो'], ['Lean a little forward', 'थोड़ा आगे झुको']],
      },
      {
        p: ['Pole turn: put the steps in order.', 'पोल टर्न: चरणों को क्रम से लगाओ।'],
        items: [['Reach the pole in control', 'नियंत्रण में पोल तक पहुँचो'], ['Plant the inner foot', 'भीतरी पैर रखो'], ['Pivot and swing the other foot', 'घूमो और दूसरा पैर घुमाओ'], ['Push on the pole', 'पोल पर धक्का दो']],
      },
      {
        p: ['Pole dive: put the steps in order.', 'पोल डाइव: चरणों को क्रम से लगाओ।'],
        items: [['Run to the pole', 'पोल तक दौड़ो'], ['Lean low towards the dive', 'डाइव की ओर नीचे झुको'], ['Hold the pole and dive', 'पोल पकड़कर डाइव करो'], ['Push off and swing out', 'धक्का देकर बाहर घूमो']],
      },
      {
        p: ['Pole shuttle: put the steps in order.', 'पोल शटल दौड़: चरणों को क्रम से लगाओ।'],
        items: [['Sit 4 m from the pole', 'पोल से 4 मी दूर बैठो'], ['Run to the pole', 'पोल की ओर दौड़ो'], ['Go round the pole', 'पोल का चक्र लगाओ'], ['Give kho to the next player', 'अगले खिलाड़ी को "खो" दो']],
      },
      {
        p: ['Kho-kho skill session: put the parts in order.', 'कौशल सत्र के भाग क्रम से लगाओ।'],
        items: [['Warm-up', 'वार्म-अप'], ['The skill', 'कौशल'], ['Cool-down', 'कूल-डाउन'], ['Thinking back', 'मुक्तचिंतन']],
      },
    ]),
    sort('physical-ch3-sort', ['Chaser or runner?', 'अनुधावक या धावक?'], [
      {
        p: ['Who does it?', 'यह कौन करता है?'],
        bins: [['Runner', 'धावक'], ['Chaser', 'अनुधावक']],
        items: [[['Dodging', 'चकमा देना'], 0], [['Leaning to mislead', 'झुककर भ्रमित करना'], 0], [['Giving kho', '"खो" देना'], 1], [['Chain kho', 'चेन "खो"'], 1], [['Toe-tapping', 'टो-टैपिंग'], 1]],
      },
      {
        p: ['Is it a skill or a game?', 'यह कौशल है या खेल?'],
        bins: [['Skill', 'कौशल'], ['Game', 'खेल']],
        items: [[['Pole dive', 'पोल डाइव'], 0], [['Zig-zag run', 'जिग-जैग दौड़'], 0], [['Pole shuttle', 'पोल शटल दौड़'], 1], [['Move to safety', 'सुरक्षा की ओर बढ़ें'], 1]],
      },
      {
        p: ['Do or do not?', 'क्या करें, क्या नहीं?'],
        bins: [['Do', 'करो'], ['Do not', 'मत करो']],
        items: [[['Keep eyes on the pole', 'नज़र पोल पर रखो'], 0], [['Start zig-zag slowly', 'जिग-जैग धीरे शुरू करो'], 0], [['Hit the pole with your head', 'सिर पोल से टकराओ'], 1], [['Cross the restricted line', 'प्रतिबंधित रेखा पार करो'], 1]],
      },
      {
        p: ['Whistle: what do you do?', 'सीटी पर क्या करते हो?'],
        bins: [['Long whistle', 'लंबी सीटी'], ['Short whistle', 'छोटी सीटी']],
        items: [[['Run', 'दौड़ो'], 0], [['Run to the end line', 'अंतिम रेखा की ओर दौड़ो'], 0], [['Sit down', 'बैठ जाओ'], 1], [['Stop and sit', 'रुककर बैठो'], 1]],
      },
      {
        p: ['Where do the players stand in 3-2-3?', '3-2-3 में खिलाड़ी कहाँ होते हैं?'],
        bins: [['Front', 'आगे'], ['Middle', 'बीच में'], ['Back', 'पीछे']],
        items: [[['Group of 3 at the start', 'आगे का 3 का समूह'], 0], [['Group of 2', '2 का समूह'], 1], [['Group of 3 at the end', 'पीछे का 3 का समूह'], 2]],
      },
    ]),
    fill('physical-ch3-fill', ['Fill in the blank', 'खाली जगह भरो'], [
      { s: ['The court is 24 m long and ___ m wide.', 'मैदान 24 मी लंबा और ___ मी चौड़ा है।'], o: [['14', '14'], ['20', '20'], ['10', '10']], a: 0, why: ['The sub-junior court is 14 by 24 m.', 'सब जूनियर मैदान 14 × 24 मी का है।'] },
      { s: ['Give kho by touching the ___ of your teammate.', 'साथी की ___ को छूकर "खो" दो।'], o: [['back', 'पीठ'], ['head', 'सिर'], ['foot', 'पैर']], a: 0, why: ['You touch the back and say kho.', 'पीठ को छूकर "खो" बोलते हैं।'] },
      { s: ['In a 3-2-3 chain, ___ chasers stand in the middle.', '3-2-3 चेन में बीच में ___ अनुधावक होते हैं।'], o: [['2', '2'], ['3', '3'], ['4', '4']], a: 0, why: ['It is 3, 2 and 3.', 'यह 3, 2 और 3 है।'] },
      { s: ['In the cone game, do not cross the ___ line.', 'शंकु के खेल में ___ रेखा पार न करो।'], o: [['restricted', 'प्रतिबंधित'], ['start', 'प्रारंभिक']], a: 0, why: ['Touch the cone without crossing the line.', 'रेखा पार किए बिना शंकु छुओ।'] },
      { s: ['A fake kho is used to ___ the runner.', 'फेक "खो" धावक को ___ करने के लिए है।'], o: [['mislead', 'गुमराह'], ['help', 'सहायता']], a: 0, why: ['It is a trick to fool the runner.', 'यह धावक को भ्रमित करने की चाल है।'] },
    ]),
  ],
};

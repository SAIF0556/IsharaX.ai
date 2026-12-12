/**
 * Class 6 Physical Education, chapter 4: Basic Skills of Handball (हैंडबॉल के आधारभूत कौशल). Book: Class_6_Books/Physical/fhky104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `physical-ch4-`. Test: __tests__/lineart/physical/chapter4.test.ts.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { front, frontPose, ground, person, personMoves, sidePose, thing } from '@/lineart/gen/figures';
import { arcPts, arrowTo, badge, ball, cone, jointAt, lab, throwPose, top } from '@/lineart/gen/physical/ch4-handball';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });
const chk = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

const pass = (id: string, en: string, hi: string) => ({ id: `physical-ch4-${id}`, title: b(en, hi) });

/** Five fingers spread above a point: the grip on a ball whose top is at `top`. */
function fingers(d: Draw, topAt: Pt, o: Opts = {}): void {
  [-30, -15, 0, 15, 30].forEach((x, i) => {
    d.line([topAt[0] + x * 0.5, topAt[1] + Math.abs(x) * 0.15], [topAt[0] + x * 1.1, topAt[1] - 22 + Math.abs(x) * 0.5], { stroke: 4, ...o, at: (o.at ?? 0) + i * 0.15 });
  });
}

const lessons: Lesson[] = [
  {
    ...pass('game', 'What is handball?', 'हैंडबॉल क्या है?'),
    section: 'game',
    steps: [
      step(
        'court',
        b('Handball is a fast team game with a ball. Two teams play. Each team has a goal to guard.', 'हैंडबॉल गेंद से तेज़ गति से खेला जाने वाला दलीय खेल है। दो दल खेलते हैं। हर दल अपने गोल की रक्षा करता है।'),
        d => {
          d.rect([40, 62], [280, 172], { role: 'grid', stroke: 2 });
          d.line([160, 62], [160, 172], { role: 'grid', stroke: 2 });
          d.rect([30, 102], [40, 132], { role: 'primary', stroke: 3 });
          d.rect([280, 102], [290, 132], { role: 'accent', stroke: 3 });
          [[80, 90], [80, 145], [120, 117]].forEach(p => top(d, p as unknown as Pt, { role: 'primary', solid: true, at: 0.4 }));
          [[240, 90], [240, 145], [200, 117]].forEach(p => top(d, p as unknown as Pt, { role: 'accent', at: 0.8 }));
          lab(d, [90, 196], 'Team A', 'दल अ', { role: 'primary', at: 1.2 });
          lab(d, [230, 196], 'Team B', 'दल ब', { role: 'accent', at: 1.2 });
          lab(d, [35, 52], 'goal', 'गोल', { at: 1.6 });
          lab(d, [285, 52], 'goal', 'गोल', { at: 1.6 });
        },
        ['ball', 'goal', 'win'],
      ),
      step(
        'skills',
        b('Players pass, dribble and shoot the ball to score a point.', 'खिलाड़ी एक अंक पाने के लिए गेंद को पास, ड्रिबल और शूट करते हैं।'),
        d => {
          ground(d);
          person(d, { at: [62, 196], pose: sidePose('throw', 0.3), look: 'girl', height: 96, holding: 'ball' });
          personMoves(d, { at: [160, 196], poses: ['walk', 'run'], look: 'boy', height: 96, every: 0.6, start: 0.8 });
          person(d, { at: [255, 196], pose: 'jump', look: 'girl', height: 96, holding: 'ball', start: 1.6 });
          lab(d, [62, 214], 'pass', 'पास', { at: 0.4 });
          lab(d, [160, 214], 'dribble', 'ड्रिबल', { at: 1.0 });
          lab(d, [255, 214], 'shoot', 'शूट', { at: 1.8 });
        },
        ['ball', 'dribble', 'shot', 'score'],
        chk(
          b('How does a team score a point?', 'दल एक अंक कैसे पाता है?'),
          [b('Shoot the ball into the goal', 'गेंद को गोल में शूट करके'), b('Kick the ball into the goal', 'गेंद को गोल में लात मारकर'), b('Pass the ball ten times', 'गेंद को दस बार पास करके')],
          0,
          b('A point comes from shooting the ball into the goal.', 'गेंद को गोल में शूट करने से अंक मिलता है।'),
        ),
      ),
      step(
        'defend',
        b('The other team stops passes in the middle. It also stops shots before the goal line.', 'विपक्षी दल बीच में पास रोकता है। वह गोल रेखा से पहले शॉट भी रोकता है।'),
        d => {
          d.line([250, 60], [250, 196], { role: 'primary', stroke: 4 });
          lab(d, [250, 52], 'goal line', 'गोल रेखा', { role: 'primary' });
          person(d, { at: [70, 196], pose: 'throw', look: 'girl', height: 100, holding: 'ball' });
          person(d, { at: [190, 196], pose: 'armsUp', facing: 'left', look: 'boy', height: 100, start: 0.8 });
          ball(d, [110, 120], 6, { at: 0.4 });
          arrowTo(d, [118, 118], [176, 100], { role: 'accent', dash: true, at: 0.6 });
          lab(d, [190, 214], 'defender', 'रक्षक', { at: 1.2 });
        },
        ['defender', 'goal'],
      ),
      step(
        'feet',
        b('Players may not touch the ball with their feet.', 'खिलाड़ियों को गेंद को अपने पैरों से छूने की अनुमति नहीं है।'),
        d => {
          ground(d);
          person(d, { at: [120, 196], pose: 'kick', look: 'boy', height: 100 });
          ball(d, [200, 175], 9, { at: 0.5 });
          d.line([172, 140], [232, 200], { role: 'accent', stroke: 5, at: 1 });
          d.line([172, 200], [232, 140], { role: 'accent', stroke: 5, at: 1.2 });
          lab(d, [200, 130], 'no', 'नहीं', { role: 'accent', at: 1.4 });
        },
        ['foot', 'ball', 'foul'],
        chk(
          b('Which body part may NOT touch the ball in handball?', 'हैंडबॉल में गेंद को कौन-सा अंग नहीं छू सकता?'),
          [b('Foot', 'पैर'), b('Hand', 'हाथ'), b('Palm', 'हथेली')],
          0,
          b('The book says players may not touch the ball with their feet.', 'पुस्तक के अनुसार खिलाड़ी गेंद को पैरों से नहीं छू सकते।'),
        ),
      ),
    ],
  },
  {
    ...pass('pass-stance', 'Passing: stance, grip, aim', 'पास करना: स्टांस, ग्रिप, लक्ष्य'),
    section: 'passing',
    steps: [
      step(
        'stance',
        b('Stance: open your feet as wide as your shoulders. Keep your body steady. Keep the other arm out to keep balance.', 'स्टांस: पैरों को कंधे की चौड़ाई के बराबर खोलें। शरीर स्थिर रखें। संतुलन के लिए दूसरी भुजा फैली रखें।'),
        d => {
          front(d, { at: [160, 190], pose: { ...frontPose('stand'), legs: [[13, 0], [13, 0]], arms: [[100, 0], [165, -40]] }, look: 'girl', height: 112 });
          arrowTo(d, [128, 205], [192, 205], { role: 'accent', at: 0.8 });
          arrowTo(d, [192, 205], [128, 205], { role: 'accent', at: 0.8 });
          lab(d, [160, 28], 'feet as wide as shoulders', 'पैर कंधे जितने खुले', { role: 'accent', at: 1.2 });
        },
        ['shoulder', 'arm'],
      ),
      step(
        'grip',
        b('Grip: hold the ball with spread fingers, in one hand, a little above your head.', 'ग्रिप: गेंद को फैली अँगुलियों से एक हाथ में, सिर से थोड़ा ऊपर पकड़ें।'),
        d => {
          person(d, { at: [95, 196], pose: 'hold', look: 'girl', height: 104, holding: 'ball' });
          d.circle([230, 100], 44, { role: 'grid', stroke: 1.5, dash: true });
          d.circle([230, 118], 28, { role: 'accent', stroke: 3, at: 0.8 });
          fingers(d, [230, 94], { at: 1.3 });
          lab(d, [230, 168], 'spread fingers', 'फैली अँगुलियाँ', { at: 1.8 });
        },
        ['hand', 'ball', 'palm'],
      ),
      step(
        'aim',
        b('Aim: pass to the middle of your partner\'s body (the torso).', 'लक्ष्य: साथी के धड़ के स्तर पर पास दें।'),
        d => {
          ground(d);
          person(d, { at: [60, 196], pose: sidePose('throw', 0.5), look: 'girl', height: 100 });
          person(d, { at: [250, 196], pose: 'catch', facing: 'left', look: 'boy', height: 100 });
          d.circle([254, 140], 16, { role: 'accent', dash: true, stroke: 3, at: 0.6 });
          arrowTo(d, [100, 128], [230, 138], { role: 'accent', at: 1, dur: 0.8 });
          lab(d, [284, 168], 'torso', 'धड़', { at: 1.6 });
        },
        ['ball', 'hand'],
        chk(
          b('Where do you aim a pass?', 'पास कहाँ देना है?'),
          [b("At your partner's torso", 'साथी के धड़ पर'), b("At your partner's feet", 'साथी के पैरों पर'), b("Above your partner's head", 'साथी के सिर के ऊपर')],
          0,
          b("The book says: aim at your partner's torso level.", 'पुस्तक: साथी के धड़ के स्तर को लक्ष्य बनाएँ।'),
        ),
      ),
    ],
  },
  {
    ...pass('pass-throw', 'Passing: the throw', 'पास करना: फेंकना'),
    section: 'passing',
    steps: [
      step(
        'ready',
        b('Execution: the throwing arm bends to 90 degrees at the elbow, behind the head. The ball is a little behind and above the head.', 'क्रियान्वयन: फेंकने वाली भुजा कोहनी से 90° मुड़कर सिर के पीछे जाती है। गेंद सिर से थोड़ी पीछे और ऊपर रहती है।'),
        d => {
          ground(d);
          const at: Pt = [160, 196];
          const pose = throwPose('ready');
          person(d, { at, pose, look: 'girl', height: 112, holding: 'ball' });
          const el = jointAt(pose, 'elbow', at, 112);
          lab(d, [el[0] - 30, el[1] + 6], '90°', '90°', { role: 'accent', size: 16, at: 0.8 });
        },
        ['arm', 'ball', 'hand'],
      ),
      step(
        'release',
        b('The arm reaches up. Let the ball go at the highest point. A quick wrist flick points it at the target.', 'भुजा ऊपर फैलती है। गेंद को सबसे ऊँचे बिंदु पर छोड़ें। कलाई का झटका गेंद को लक्ष्य की ओर करता है।'),
        d => {
          ground(d);
          const at: Pt = [120, 196];
          personMoves(d, { at, poses: [throwPose('ready'), throwPose('release')], look: 'girl', height: 112, every: 0.8, holding: 'ball' });
          const h = jointAt(throwPose('release'), 'hand', at, 112);
          arrowTo(d, [h[0] + 18, h[1] - 2], [h[0] + 130, h[1] + 26], { role: 'accent', dash: true, at: 1.8 });
          lab(d, [h[0] + 30, h[1] - 12], 'highest point', 'सबसे ऊँचा बिंदु', { role: 'accent', at: 2.2, anchor: 'start' });
        },
        ['throw-in', 'overhand', 'ball'],
      ),
      step(
        'follow',
        b('Follow-through: after you let go, the arm moves forward and down toward the target. This makes the pass sure and strong.', 'फॉलो थ्रू: गेंद छोड़ने के बाद भुजा लक्ष्य की ओर आगे और नीचे जाती है। इससे पास अचूक और सशक्त होता है।'),
        d => {
          ground(d);
          const at: Pt = [120, 196];
          personMoves(d, { at, poses: [throwPose('release'), throwPose('follow')], look: 'girl', height: 112, every: 0.8 });
          const h0 = jointAt(throwPose('release'), 'hand', at, 112);
          const h1 = jointAt(throwPose('follow'), 'hand', at, 112);
          arrowTo(d, [h0[0] + 14, h0[1]], [h1[0] + 14, h1[1] - 4], { role: 'accent', dash: true, at: 1.6, dur: 0.7 });
          lab(d, [h1[0] + 36, h1[1] - 18], 'forward and down', 'आगे और नीचे', { role: 'accent', at: 2.2, anchor: 'start' });
        },
        ['arm', 'ball'],
        chk(
          b('After you let go of the ball, where does the arm go?', 'गेंद छोड़ने के बाद भुजा कहाँ जाती है?'),
          [b('Forward and down', 'आगे और नीचे'), b('Back behind the head', 'सिर के पीछे'), b('Straight up', 'सीधे ऊपर')],
          0,
          b('The arm follows the target: forward and down.', 'भुजा लक्ष्य की दिशा में आगे और नीचे जाती है।'),
        ),
      ),
    ],
  },
  {
    ...pass('monkey', 'Game: monkey in the middle', 'खेल: बीच का बंदर'),
    section: 'passing',
    steps: [
      step(
        'circle',
        b('Make a circle. One player, the "monkey", stands in the middle. The others pass the ball to each other.', 'एक वृत्त बनाएँ। एक खिलाड़ी, "बंदर", बीच में रहता है। बाकी खिलाड़ी एक-दूसरे को गेंद पास करते हैं।'),
        d => {
          const c: Pt = [160, 120];
          arcPts(c, 70, 0, 300, 5).forEach(p => top(d, p, { at: 0.3 }));
          top(d, c, { role: 'accent', solid: true, at: 0.8 });
          lab(d, [160, 212], 'monkey in the middle', 'बीच में बंदर', { role: 'accent', at: 1.2 });
          d.dot([[220, 120], [100, 120]].map(p => p as unknown as Pt), { role: 'accent', at: 1.4, dur: 1.4 });
        },
        ['ball', 'hand'],
      ),
      step(
        'stop',
        b('The monkey tries to touch the pass. If the monkey stops a pass, the player who passed becomes the new monkey.', 'बंदर पास को छूने की कोशिश करता है। अगर बंदर पास रोक ले, तो पास देने वाला खिलाड़ी नया बंदर बनता है।'),
        d => {
          const c: Pt = [160, 120];
          top(d, [95, 80], { solid: true, role: 'primary', at: 0 });
          top(d, [225, 80], { at: 0 });
          top(d, c, { role: 'accent', solid: true, at: 0 });
          arrowTo(d, [108, 82], [212, 82], { role: 'ink', dash: true, at: 0.4 });
          arrowTo(d, [160, 108], [160, 90], { role: 'accent', at: 1 });
          d.text([160, 160], { en: 'blocked!', hi: 'रोका!' }, { size: 14, role: 'accent', at: 1.3 });
          lab(d, [95, 56], 'passed', 'पास दिया', { role: 'primary', at: 1.6 });
          arrowTo(d, [118, 64], [150, 98], { role: 'primary', at: 2, dur: 0.6 });
          lab(d, [160, 196], 'passer is the new monkey', 'पास देने वाला नया बंदर', { role: 'primary', at: 2.4 });
        },
        [],
        chk(
          b('The monkey blocks a pass. Who becomes the new monkey?', 'बंदर ने पास रोक लिया। नया बंदर कौन बनता है?'),
          [b('The player who passed', 'पास देने वाला'), b('The player who caught', 'पास पकड़ने वाला'), b('The teacher', 'शिक्षक')],
          0,
          b('The book says the passer becomes the new monkey.', 'पुस्तक के अनुसार पास देने वाला नया बंदर बनता है।'),
        ),
      ),
      step(
        'more',
        b('You can play with two or three monkeys in the middle.', 'बीच में दो या तीन बंदर भी रखे जा सकते हैं।'),
        d => {
          const c: Pt = [160, 120];
          arcPts(c, 70, 0, 300, 5).forEach(p => top(d, p, { at: 0.2 }));
          [[140, 105], [180, 105], [160, 140]].forEach((p, i) => top(d, p as unknown as Pt, { role: 'accent', solid: true, at: 0.6 + i * 0.3 }));
          lab(d, [160, 212], '2 or 3 monkeys', '2 या 3 बंदर', { role: 'accent', at: 1.6 });
        },
        [],
      ),
    ],
  },
  {
    ...pass('catch', 'Catching', 'कैचिंग (लपकना)'),
    section: 'catching',
    steps: [
      step(
        'stance',
        b('Stance: feet as wide as your shoulders, knees a little bent. Lean slightly forward, ready for the ball.', 'स्टांस: पैर कंधों की चौड़ाई में, घुटने थोड़े मुड़े। गेंद के लिए हल्का-सा आगे झुकें।'),
        d => {
          ground(d);
          person(d, { at: [150, 196], pose: 'catch', look: 'boy', height: 112 });
          ball(d, [60, 90], 7, { at: 0.6 });
          arrowTo(d, [76, 94], [120, 104], { role: 'accent', dash: true, at: 0.8 });
        },
        ['ball'],
      ),
      step(
        'hands',
        b('Hold your hands in front of your body. Spread your fingers wide to catch as much of the ball as you can. Keep your eyes on the ball.', 'हाथ धड़ के सामने रखें। अँगुलियाँ चौड़ी फैलाएँ ताकि गेंद ज्यादा पकड़ में आए। नज़र गेंद पर रखें।'),
        d => {
          ball(d, [160, 110], 14, { at: 0 });
          [[100, -1], [220, 1]].forEach(([x, sg], hi) => {
            const hx = x as number;
            const dir = sg as number;
            [-24, -12, 0, 12, 24].forEach((y, i) => {
              d.line([hx, 110 + y * 0.6], [hx - dir * 30, 110 + y * 1.5], { stroke: 4, at: 0.4 + i * 0.1 + hi * 0.05, move: { at: 1.2, dur: 0.8, translate: [-dir * 32, 0] } });
            });
            d.line([hx, 82], [hx, 138], { stroke: 4, at: 0.4, move: { at: 1.2, dur: 0.8, translate: [-dir * 32, 0] } });
          });
          lab(d, [160, 170], 'fingers wide', 'अँगुलियाँ चौड़ी', { at: 1.2 });
        },
        ['hand', 'ball'],
      ),
      step(
        'eyes',
        b('Keep your eyes on the ball. Bend your elbows a little and follow the path of the ball.', 'नज़र गेंद पर रखें। कोहनियाँ थोड़ी मोड़ें और गेंद के रास्ते का अनुसरण करें।'),
        d => {
          ground(d);
          person(d, { at: [200, 196], pose: 'catch', facing: 'left', look: 'girl', height: 112 });
          d.path([[40, 60], [100, 70], [150, 100]].map(p => p as unknown as Pt), { role: 'accent', dash: true, at: 0.3, dur: 1 });
          ball(d, [60, 62], 7, { at: 0.4, move: { at: 0.8, dur: 1.2, translate: [76, 36] } });
          lab(d, [90, 46], 'eyes on the ball', 'नज़र गेंद पर', { at: 1.6 });
        },
        ['eye', 'ball', 'hand'],
      ),
      step(
        'follow',
        b('Follow-through: bend your elbows and bring the ball back toward your body. This takes the force out and stops the ball bouncing away.', 'फॉलो थ्रू: कोहनी मोड़ें और गेंद के साथ हाथ थोड़ा पीछे शरीर की ओर लाएँ। इससे गेंद का बल कम होता है और वह उछलती नहीं।'),
        d => {
          ground(d);
          personMoves(d, { at: [170, 196], poses: ['catch', 'hold'], look: 'boy', height: 112, every: 1 });
          ball(d, [225, 118], 7, { at: 0.3, move: { at: 0.4, dur: 1.2, translate: [-42, 8] } });
          arrowTo(d, [250, 150], [214, 150], { role: 'accent', at: 1.4 });
          lab(d, [235, 216], 'bring it back', 'पीछे शरीर की ओर', { role: 'accent', at: 1.8 });
        },
        ['hand', 'ball'],
        chk(
          b('When the ball arrives, what do your hands do?', 'गेंद आने पर हाथ क्या करते हैं?'),
          [b('Come back toward your body', 'शरीर की ओर पीछे आते हैं'), b('Stay stiff and straight', 'सीधे और अकड़े रहते हैं'), b('Push the ball away', 'गेंद को दूर धकेलते हैं')],
          0,
          b('Moving back with the ball takes away its force.', 'गेंद के साथ पीछे आने से उसका बल कम होता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('call', 'Game: call and catch', 'खेल: बोलो और पकड़ो'),
    section: 'catching',
    steps: [
      step(
        'call',
        b('Stand in a circle. One player throws the ball to another and calls that player\'s name out loud. That player catches it.', 'वृत्त में खड़े हों। एक खिलाड़ी गेंद दूसरे की ओर फेंककर उसका नाम ऊँचे स्वर में पुकारता है। वह खिलाड़ी गेंद पकड़ता है।'),
        d => {
          const c: Pt = [160, 120];
          const ps = arcPts(c, 70, 0, 300, 5);
          ps.forEach(p => top(d, p, { at: 0.2 }));
          top(d, ps[0] as unknown as Pt, { role: 'primary', solid: true, at: 0.5 });
          arrowTo(d, [ps[0]![0] - 12, ps[0]![1] - 4], [ps[2]![0] + 12, ps[2]![1] + 4], { role: 'accent', dash: true, at: 0.9 });
          d.text([160, 78], { en: 'name!', hi: 'नाम!' }, { size: 16, role: 'accent', at: 1.3 });
        },
        ['ball', 'hand'],
      ),
      step(
        'out',
        b('A player who drops the ball is out. The player who stays in till the end wins.', 'जो खिलाड़ी गेंद गिराता है वह आउट होता है। जो अंत तक बना रहता है वह विजेता है।'),
        d => {
          const ps = arcPts([160, 120], 70, 0, 300, 5);
          ps.forEach((p, i) => top(d, p, { at: 0.2, role: i === 3 ? 'grid' : 'ink' }));
          const o = ps[3] as unknown as Pt;
          d.line([o[0] - 14, o[1] - 14], [o[0] + 14, o[1] + 14], { role: 'accent', stroke: 4, at: 0.8 });
          d.line([o[0] - 14, o[1] + 14], [o[0] + 14, o[1] - 14], { role: 'accent', stroke: 4, at: 1 });
          lab(d, [160, 212], 'dropped = out', 'गिराया = आउट', { role: 'accent', at: 1.4 });
        },
        ['win'],
        chk(
          b('What happens to a player who drops the ball?', 'गेंद गिराने वाले खिलाड़ी का क्या होता है?'),
          [b('The player is out', 'वह आउट हो जाता है'), b('The team gets a point', 'दल को अंक मिलता है'), b('The player throws again', 'वह फिर से फेंकता है')],
          0,
          b('In this game, dropping the ball means out.', 'इस खेल में गेंद गिराने पर खिलाड़ी आउट होता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('ten-pass', 'The 10-pass game', '10-पास खेल'),
    section: 'tenpass',
    steps: [
      step(
        'rule',
        b('Two teams play on a marked area. The team with the ball tries to make ten passes in a row.', 'दो दल एक निर्धारित क्षेत्र में खेलते हैं। गेंद वाला दल लगातार दस पास पूरे करने का प्रयास करता है।'),
        d => {
          d.rect([40, 60], [280, 180], { role: 'grid', stroke: 2 });
          const a: Pt[] = [[80, 90], [120, 150], [190, 100], [240, 150]];
          a.forEach(p => top(d, p, { role: 'primary', solid: true, at: 0.3 }));
          [[200, 72], [60, 150], [160, 165]].forEach(p => top(d, p as unknown as Pt, { role: 'accent', at: 0.5 }));
          a.slice(0, 3).forEach((p, i) => {
            const q = a[i + 1] as unknown as Pt;
            arrowTo(d, [p[0] + (q[0] - p[0]) * 0.2, p[1] + (q[1] - p[1]) * 0.2], [p[0] + (q[0] - p[0]) * 0.8, p[1] + (q[1] - p[1]) * 0.8], { role: 'primary', at: 1 + i * 0.5 });
            badge(d, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 12], i + 1, { at: 1 + i * 0.5 });
          });
          lab(d, [160, 206], 'pass 1, 2, 3 ... 10', 'पास 1, 2, 3 ... 10', { at: 2.6 });
        },
        ['ball', 'score'],
        chk(
          b('What must the team with the ball do?', 'गेंद वाले दल को क्या करना है?'),
          [b('Make ten passes in a row', 'लगातार दस पास करना'), b('Score ten goals', 'दस गोल करना'), b('Run ten laps', 'दस चक्कर दौड़ना')],
          0,
          b('The 10-pass game is won by ten passes in a row.', '10-पास खेल में लगातार दस पास पूरे करने होते हैं।'),
        ),
      ),
      step(
        'open',
        b('Pass to an open space. Look for a safe place for the next pass and keep the game moving.', 'गेंद को खुले स्थान पर पास करें। अगले पास के लिए सुरक्षित जगह खोजें और खेल चलता रहे।'),
        d => {
          d.rect([40, 60], [280, 180], { role: 'grid', stroke: 2 });
          top(d, [90, 120], { role: 'primary', solid: true, at: 0 });
          top(d, [150, 100], { role: 'accent', at: 0 });
          top(d, [150, 145], { role: 'accent', at: 0 });
          top(d, [240, 120], { role: 'primary', solid: true, at: 0.4 });
          d.circle([240, 120], 26, { role: 'primary', dash: true, stroke: 2, at: 0.8 });
          d.path([[100, 108], [170, 60], [228, 108]].map(p => p as unknown as Pt), { role: 'primary', dash: true, at: 1.2, dur: 0.9 });
          lab(d, [240, 168], 'open space', 'खुला स्थान', { role: 'primary', at: 1.8 });
        },
        [],
      ),
      step(
        'lose',
        b('If the other team blocks the ball or it falls down, the ball goes to the other team. They start their own ten passes.', 'अगर विपक्षी दल गेंद रोक ले या वह नीचे गिर जाए, तो गेंद उसे मिलती है। वह अपने दस पास शुरू करता है।'),
        d => {
          d.rect([40, 60], [280, 180], { role: 'grid', stroke: 2 });
          top(d, [90, 120], { role: 'primary', solid: true, at: 0 });
          top(d, [170, 120], { role: 'accent', at: 0 });
          top(d, [240, 120], { role: 'primary', solid: true, at: 0 });
          arrowTo(d, [104, 120], [156, 120], { role: 'primary', at: 0.4 });
          d.text([170, 160], { en: 'blocked!', hi: 'रोका!' }, { size: 14, role: 'accent', at: 1 });
          arrowTo(d, [185, 100], [215, 80], { role: 'accent', at: 1.6 });
          lab(d, [250, 76], 'new team', 'नया दल', { role: 'accent', at: 2 });
        },
        ['defender'],
      ),
      step(
        'chase',
        b('Chase game: two lines run side by side, 5 metres apart. The player with the ball passes across. The one who catches joins the thrower\'s line.', 'पास और पीछा करना: दो समूह 5 मीटर दूर समानांतर दौड़ते हैं। गेंद वाला दूसरे समूह के खिलाड़ी को गेंद देता है। पकड़ने वाला फेंकने वाली पंक्ति में जुड़ता है।'),
        d => {
          [[60, 80], [110, 80], [160, 80], [210, 80]].forEach((p, i) => top(d, p as unknown as Pt, { role: 'primary', solid: i === 1, at: 0 }));
          [[60, 160], [110, 160], [160, 160], [210, 160]].forEach(p => top(d, p as unknown as Pt, { role: 'accent', at: 0 }));
          arrowTo(d, [240, 80], [280, 80], { role: 'primary', at: 0.5 });
          arrowTo(d, [240, 160], [280, 160], { role: 'accent', at: 0.5 });
          arrowTo(d, [114, 90], [152, 152], { role: 'ink', dash: true, at: 1 });
          lab(d, [160, 122], '5 m', '5 मीटर', { at: 1.6 });
        },
        ['runner', 'ball'],
      ),
    ],
  },
  {
    ...pass('dribble', 'Dribbling', 'ड्रिबलिंग'),
    section: 'dribbling',
    steps: [
      step(
        'grip',
        b('Hands: hold the ball with the top part of your fingers, not the palm. Spread the fingers gently. Wrist and forearm in one line.', 'हाथों की स्थिति: गेंद को हथेली से नहीं, अँगुलियों के ऊपरी भाग से पकड़ें। अँगुलियाँ धीरे से फैलाएँ। कलाई और अग्रभुजा एक रेखा में।'),
        d => {
          d.circle([160, 130], 50, { role: 'accent', stroke: 3.5, fill: 'accent', fillOpacity: 0.2 });
          [-34, -17, 0, 17, 34].forEach((x, i) => {
            d.line([160 + x * 0.5, 92 + Math.abs(x) * 0.15 + 2], [160 + x * 1.1, 70 + Math.abs(x) * 0.5], { stroke: 4, at: 0.3 + i * 0.2 });
          });
          d.line([160, 60], [160, 36], { stroke: 4, at: 1.4 });
          lab(d, [160, 200], 'fingertips, not palm', 'अँगुलियों के सिरे, हथेली नहीं', { at: 1.8 });
        },
        ['palm', 'hand', 'dribble'],
        chk(
          b('Which part of the hand holds the ball in dribbling?', 'ड्रिबलिंग में हाथ का कौन-सा भाग गेंद को पकड़ता है?'),
          [b('Top of the fingers', 'अँगुलियों का ऊपरी भाग'), b('The palm', 'हथेली'), b('The wrist', 'कलाई')],
          0,
          b('The book says hold it with the top of the fingers instead of the palm.', 'पुस्तक: हथेली के स्थान पर अँगुलियों के ऊपरी भाग से पकड़ें।'),
        ),
      ),
      step(
        'body',
        b('Body: knees a little bent, body leaning. Keep your head high and your back straight, so you can see the field.', 'शरीर: घुटने थोड़े मुड़े, शरीर थोड़ा झुका। मैदान देखने के लिए सिर ऊँचा और पीठ सीधी रखें।'),
        d => {
          ground(d);
          person(d, { at: [150, 196], pose: 'catch', look: 'girl', height: 112 });
          d.dot([[205, 120], [205, 186], [205, 120], [205, 186]].map(p => p as unknown as Pt), { role: 'accent', at: 0.5, dur: 2 });
          lab(d, [120, 28], 'head up, back straight', 'सिर ऊँचा, पीठ सीधी', { at: 0.9 });
        },
        ['ball', 'dribble'],
      ),
      step(
        'height',
        b('Keep the ball low, usually below your waist. It is then harder for a defender to snatch it.', 'गेंद को नीचे रखें, सामान्यतः कमर के स्तर से नीचे। तब रक्षक के लिए उसे छीनना कठिन होता है।'),
        d => {
          ground(d);
          person(d, { at: [130, 196], pose: 'catch', look: 'boy', height: 112 });
          d.line([40, 140], [280, 140], { role: 'primary', dash: true, stroke: 2 });
          lab(d, [262, 128], 'waist', 'कमर', { role: 'primary', at: 0.4 });
          d.dot([[190, 150], [190, 192], [190, 150], [190, 192]].map(p => p as unknown as Pt), { role: 'accent', at: 0.6, dur: 2 });
          lab(d, [235, 175], 'low', 'नीचे', { role: 'accent', at: 1 });
        },
        ['ball', 'defender'],
        chk(
          b('How high should the ball bounce?', 'गेंद कितनी ऊँची उछलनी चाहिए?'),
          [b('Below the waist', 'कमर से नीचे'), b('Above the head', 'सिर से ऊपर'), b('At the shoulder', 'कंधे के बराबर')],
          0,
          b('A low ball is harder to snatch.', 'नीची गेंद को छीनना कठिन होता है।'),
        ),
      ),
      step(
        'both',
        b('Practise with both hands. This gives you better control of the ball.', 'दोनों हाथों से ड्रिबल करना सीखें। इससे गेंद पर नियंत्रण बढ़ता है।'),
        d => {
          ground(d);
          person(d, { at: [90, 196], pose: 'catch', look: 'girl', height: 100 });
          person(d, { at: [225, 196], pose: 'catch', facing: 'left', look: 'girl', height: 100 });
          lab(d, [90, 214], 'right hand', 'दायाँ हाथ', { at: 0.5 });
          lab(d, [225, 214], 'left hand', 'बायाँ हाथ', { at: 0.9 });
          d.dot([[140, 140], [140, 188], [140, 140], [140, 188]].map(p => p as unknown as Pt), { role: 'accent', at: 0.5, dur: 1.8 });
          d.dot([[178, 140], [178, 188], [178, 140], [178, 188]].map(p => p as unknown as Pt), { role: 'accent', at: 0.9, dur: 1.8 });
        },
        ['hand', 'dribble'],
      ),
      step(
        'stride',
        b('Take long steps without losing control of the ball. Keep your head up and look for open space.', 'गेंद पर नियंत्रण खोए बिना लंबे कदम उठाएँ। सिर ऊपर रखें और खुली जगह खोजें।'),
        d => {
          ground(d);
          personMoves(d, { at: [110, 196], poses: [{ pose: 'run', phase: 0.1 }, { pose: 'run', phase: 0.6 }], look: 'boy', height: 100, every: 0.6 });
          arrowTo(d, [170, 120], [262, 120], { role: 'accent', at: 1, dur: 0.8 });
          lab(d, [225, 100], 'long steps', 'लंबे कदम', { role: 'accent', at: 1.6 });
        },
        ['sprint', 'dribble'],
      ),
    ],
  },
  {
    ...pass('obstacle', 'Obstacle dribbling', 'अवरोध ड्रिबलिंग'),
    section: 'obstacle',
    steps: [
      step(
        'cones',
        b('Set up cones in a zigzag, a circle and sudden turns. Dribble through all of them, fast, calmly and without mistakes.', 'शंकुओं से जिग-जैग, घेरा और अचानक मुड़ने की बाधाएँ बनाएँ। सब बाधाओं को तेज़, शांत और बिना गलती के ड्रिबल करते हुए पार करें।'),
        d => {
          const cs: Pt[] = [[70, 110], [120, 150], [170, 110], [220, 150], [270, 110]];
          cs.forEach((p, i) => cone(d, p, 7, { at: i * 0.2 }));
          d.dot([[40, 160], [95, 120], [145, 165], [195, 120], [245, 165], [285, 130]].map(p => p as unknown as Pt), { role: 'primary', at: 1.2, dur: 3, r: 7 });
          d.path([[40, 160], [95, 120], [145, 165], [195, 120], [245, 165], [285, 130]].map(p => p as unknown as Pt), { role: 'primary', dash: true, at: 1.2, dur: 3, stroke: 2 });
        },
        ['dribble', 'ball'],
        chk(
          b('How should you pass the cones?', 'शंकुओं को कैसे पार करना है?'),
          [b('Fast and without mistakes', 'तेज़ और बिना गलती के'), b('Knock each cone down', 'हर शंकु को गिराना'), b('Stop at every cone', 'हर शंकु पर रुकना')],
          0,
          b('Good dribbling is quick, calm and free of mistakes.', 'अच्छी ड्रिबलिंग तेज़, शांत और गलती रहित होती है।'),
        ),
      ),
      step(
        'saints',
        b('Saints and devils: four children (saints) dribble inside a marked area. Two children (devils) try to stop them. Cones stand in the four corners, about 4 metres apart.', 'साधु और शैतान: चार बच्चे (साधु) चिह्नित क्षेत्र में ड्रिबल करते हैं। दो बच्चे (शैतान) उन्हें रोकते हैं। चारों कोनों पर शंकु लगभग 4 मीटर दूर हैं।'),
        d => {
          d.rect([90, 60], [230, 170], { role: 'grid', stroke: 2 });
          [[90, 60], [230, 60], [90, 170], [230, 170]].forEach(p => cone(d, [p[0] as number, (p[1] as number) + 6], 6, { at: 0.2 }));
          [[110, 90], [210, 90], [110, 150], [210, 150]].forEach((p, i) => badge(d, p as unknown as Pt, i + 1, { role: 'primary', at: 0.6 + i * 0.2 }));
          [[160, 100], [160, 140]].forEach(p => top(d, p as unknown as Pt, { role: 'accent', solid: true, at: 1.6 }));
          lab(d, [160, 200], '4 m', '4 मीटर', { at: 2 });
          lab(d, [250, 112], 'devils', 'शैतान', { role: 'accent', at: 2.2, anchor: 'start' });
        },
        ['defender'],
      ),
      step(
        'relay',
        b('At the whistle, player 1 dribbles twice, throws to player 2 and takes player 2\'s place. A devil who stops the relay swaps roles.', 'सीटी पर खिलाड़ी 1 दो बार ड्रिबल करता है, खिलाड़ी 2 की ओर गेंद फेंकता है और उसकी जगह लेता है। रिले रोकने वाला शैतान भूमिका बदलता है।'),
        d => {
          d.rect([90, 60], [230, 170], { role: 'grid', stroke: 2 });
          badge(d, [110, 90], 1, { role: 'primary' });
          badge(d, [210, 90], 2, { role: 'primary' });
          thing(d, 'whistle', { at: [160, 112], size: 12 });
          d.dot([[118, 100], [118, 120], [118, 100], [118, 120]].map(p => p as unknown as Pt), { role: 'accent', at: 0.5, dur: 1.4 });
          arrowTo(d, [126, 88], [194, 88], { role: 'accent', at: 2, dur: 0.6 });
          lab(d, [160, 196], '2 dribbles, then throw', '2 बार ड्रिबल, फिर फेंको', { at: 2.6 });
        },
        ['ball', 'dribble'],
      ),
    ],
  },
  {
    ...pass('shoot', 'Shoot the ball', 'गेंद से शूट करना'),
    section: 'shooting',
    steps: [
      step(
        'ready',
        b('Grip with spread fingers. Feet as wide as your shoulders. Turn sideways, with the free shoulder toward the goal. Bend your knees.', 'फैली अँगुलियों से ग्रिप बनाएँ। पैर कंधे की चौड़ाई में। शरीर पाश्र्व स्थिति में, खाली कंधा गोल की ओर। घुटने मोड़ें।'),
        d => {
          ground(d);
          person(d, { at: [110, 196], pose: 'hold', look: 'girl', height: 108, holding: 'ball' });
          thing(d, 'goal', { at: [270, 196], size: 24 });
          arrowTo(d, [150, 120], [236, 120], { role: 'accent', dash: true, at: 0.8 });
          lab(d, [270, 214], 'goal', 'गोल', { at: 1.2 });
        },
        ['ball', 'goal', 'shoulder'],
      ),
      step(
        'arm',
        b('Raise the throwing elbow. Bring the forearm up. The arm is about 90 degrees behind the head. Point at the goal with the other hand.', 'फेंकने वाली कोहनी हवा में उठाएँ और अग्रभाग ऊँचा करें। हाथ सिर के पीछे लगभग 90° पर रहे। दूसरे हाथ से गोल की ओर संकेत करें।'),
        d => {
          ground(d);
          const at: Pt = [130, 196];
          const pose = throwPose('ready');
          person(d, { at, pose, look: 'girl', height: 112, holding: 'ball' });
          thing(d, 'goal', { at: [275, 196], size: 24 });
          const el = jointAt(pose, 'elbow', at, 112);
          lab(d, [el[0] - 30, el[1] + 6], '90°', '90°', { role: 'accent', size: 16, at: 0.6 });
          arrowTo(d, [190, 126], [240, 150], { role: 'accent', dash: true, at: 1 });
        },
        ['arm', 'goal'],
      ),
      step(
        'jump',
        b('Jump! At the top of the jump, throw the ball hard and down toward the goal, in front of your forehead.', 'छलांग लगाएँ! छलांग की सबसे ऊँचाई पर गेंद को बलपूर्वक नीचे गोल की ओर, माथे के ठीक सामने छोड़ें।'),
        d => {
          ground(d);
          const at: Pt = [120, 196];
          personMoves(d, { at, poses: [throwPose('ready'), throwPose('release', 24)], look: 'girl', height: 104, every: 0.8, holding: 'ball' });
          const h = jointAt(throwPose('release', 24), 'hand', at, 104);
          arrowTo(d, [h[0] + 14, h[1]], [258, 170], { role: 'accent', at: 1.8, dur: 0.8 });
          thing(d, 'goal', { at: [276, 196], size: 24 });
          lab(d, [h[0] + 24, h[1] - 14], 'highest point', 'सबसे ऊँचा बिंदु', { role: 'accent', at: 2.2, anchor: 'start' });
        },
        ['shot', 'goal', 'ball'],
        chk(
          b('When do you let go of the ball in a jump shot?', 'जंप शॉट में गेंद कब छोड़नी है?'),
          [b('At the highest point of the jump', 'छलांग की सबसे ऊँचाई पर'), b('After you land', 'ज़मीन पर आने के बाद'), b('Before you jump', 'छलांग से पहले')],
          0,
          b('The book says: at the greatest height of the jump.', 'पुस्तक: छलांग की अधिकतम ऊँचाई पर गेंद छोड़ें।'),
        ),
      ),
      step(
        'follow',
        b('Follow-through: after the ball leaves, let your hand move freely. It makes the shot more exact and sends the ball to the target.', 'फॉलो थ्रू: गेंद छोड़ने के बाद हाथ को मुक्त रूप से चलने दें। इससे शॉट सटीक होता है और गेंद लक्ष्य की ओर जाती है।'),
        d => {
          ground(d);
          const at: Pt = [130, 196];
          person(d, { at, pose: throwPose('follow'), look: 'girl', height: 112 });
          const h = jointAt(throwPose('follow'), 'hand', at, 112);
          arrowTo(d, [h[0] + 10, h[1] - 4], [h[0] + 40, h[1] + 24], { role: 'accent', dash: true, at: 0.5 });
          thing(d, 'goal', { at: [275, 196], size: 24 });
          ball(d, [h[0] + 30, h[1] - 8], 6, { at: 0.5, move: { at: 1, dur: 1, translate: [80, 60] } });
        },
        ['shot', 'goal'],
      ),
    ],
  },
  {
    ...pass('blind', 'Game: aim by voice', 'खेल: शब्दभेदी लक्ष्य'),
    section: 'shooting',
    steps: [
      step(
        'coach',
        b('Make teams of two: a scorer and a coach. The scorer\'s eyes are covered. The coach stands behind and tells the scorer where the goal is.', 'दो-दो खिलाड़ियों के दल बनाएँ: गोलकर्त्ता और प्रशिक्षक। गोलकर्त्ता की आँखों पर पट्टी है। प्रशिक्षक पीछे खड़ा होकर गोल की दिशा बताता है।'),
        d => {
          ground(d);
          person(d, { at: [140, 196], pose: 'throw', look: 'girl', height: 104, holding: 'ball' });
          person(d, { at: [60, 196], pose: 'say', look: 'boy', height: 104 });
          thing(d, 'goal', { at: [272, 196], size: 24 });
          d.line([128, 94], [150, 94], { role: 'accent', stroke: 5, at: 0.5 });
          lab(d, [140, 60], 'eyes covered', 'आँखों पर पट्टी', { role: 'accent', at: 1.2 });
          lab(d, [60, 214], 'coach', 'प्रशिक्षक', { at: 0.6 });
          lab(d, [140, 214], 'scorer', 'गोलकर्त्ता', { at: 0.9 });
        },
        ['coach', 'goal'],
      ),
      step(
        'swap',
        b('After five goals, the teams change roles.', 'पाँच गोल के बाद दल भूमिकाएँ बदल लेते हैं।'),
        d => {
          d.text([160, 100], '5', { size: 36, role: 'accent', at: 0.2 });
          lab(d, [160, 124], 'goals', 'गोल', { at: 0.4 });
          d.path(arcPts([160, 110], 56, 200, 340), { role: 'primary', at: 0.6, dur: 0.8 });
          d.path(arcPts([160, 110], 56, 20, 160), { role: 'primary', at: 1.4, dur: 0.8 });
          lab(d, [160, 196], 'coach and scorer swap', 'प्रशिक्षक और गोलकर्त्ता अदला-बदली', { at: 2.2 });
        },
        ['goal'],
        chk(
          b('Who gives instructions in this game?', 'इस खेल में निर्देश कौन देता है?'),
          [b('The coach, from behind', 'प्रशिक्षक, पीछे से'), b('The goalkeeper', 'गोलकीपर'), b('Nobody', 'कोई नहीं')],
          0,
          b('The coach speaks to help the blindfolded scorer.', 'प्रशिक्षक बोलकर आँखों पर पट्टी बँधे गोलकर्त्ता की मदद करता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('dodge', 'Dodge ball', 'चकमा गेंद'),
    section: 'dodge',
    steps: [
      step(
        'rule',
        b('Make two teams. One team makes a circle, one hand apart. The other team stands inside the circle.', 'दो दल बनाएँ। एक दल एक-दूसरे से एक हाथ की दूरी पर घेरा बनाता है। दूसरा दल घेरे के अंदर रहता है।'),
        d => {
          const c: Pt = [160, 118];
          arcPts(c, 62, 0, 330, 10).forEach(p => top(d, p, { role: 'primary', solid: true, at: 0.3 }));
          [[140, 105], [180, 110], [155, 140]].forEach(p => top(d, p as unknown as Pt, { role: 'accent', at: 0.8 }));
          lab(d, [160, 32], 'outside: throwers', 'बाहर: फेंकने वाले', { role: 'primary', at: 1.2 });
          lab(d, [160, 214], 'inside: dodgers', 'अंदर: चकमा देने वाले', { role: 'accent', at: 1.6 });
        },
        ['ball', 'team'],
      ),
      step(
        'aim',
        b('The outside team hits the inside players with a soft ball. Throw from above the head and aim below the waist.', 'घेरा बनाने वाला दल अंदर के खिलाड़ी पर नर्म गेंद से प्रहार करता है। सिर के ऊपर से कमर के नीचे लक्ष्य करके गेंद फेंकें।'),
        d => {
          ground(d);
          person(d, { at: [70, 196], pose: sidePose('throw', 0.4), look: 'boy', height: 104 });
          person(d, { at: [240, 196], pose: 'stand', facing: 'left', look: 'girl', height: 104 });
          d.line([200, 156], [284, 156], { role: 'primary', dash: true, stroke: 2, at: 0.4 });
          lab(d, [262, 144], 'waist', 'कमर', { role: 'primary', at: 0.4 });
          arrowTo(d, [96, 84], [225, 176], { role: 'accent', at: 1, dur: 0.9 });
        },
        ['ball', 'throw-in', 'toss'],
        chk(
          b('Where do you aim the soft ball?', 'नर्म गेंद का लक्ष्य कहाँ है?'),
          [b('Below the waist', 'कमर के नीचे'), b('At the head', 'सिर पर'), b('At the face', 'चेहरे पर')],
          0,
          b('The book says aim from above the head to below the waist.', 'पुस्तक: सिर के ऊपर से कमर के नीचे लक्ष्य करें।'),
        ),
      ),
      step(
        'dodge',
        b('Players inside may move and dodge in the circle. Players outside may not.', 'घेरे के अंदर के खिलाड़ी घूम सकते हैं और चकमा दे सकते हैं। बाहर के खिलाड़ी ऐसा नहीं कर सकते।'),
        d => {
          const c: Pt = [160, 118];
          arcPts(c, 62, 0, 330, 10).forEach(p => top(d, p, { role: 'primary', solid: true, at: 0.1 }));
          top(d, [160, 118], { role: 'accent', at: 0.3 });
          d.path([[160, 118], [135, 105], [150, 140], [185, 120]].map(p => p as unknown as Pt), { role: 'accent', dash: true, at: 0.6, dur: 1.4 });
          lab(d, [160, 214], 'inside: may dodge', 'अंदर: चकमा दे सकते हैं', { role: 'accent', at: 1.6 });
        },
        [],
      ),
      step(
        'hankie',
        b('Get the handkerchief: a handkerchief is tied on one hand of a player in team A. Team B tries to take it. Team A guards its player.', 'रुमाल प्राप्त करें: दल अ के एक खिलाड़ी के हाथ पर रुमाल बँधा है। दल ब रुमाल लेने की कोशिश करता है। दल अ अपने साथी का बचाव करता है।'),
        d => {
          top(d, [150, 120], { role: 'primary', solid: true, at: 0 });
          d.line([160, 112], [172, 100], { role: 'accent', stroke: 4, at: 0.3 });
          [[100, 90], [100, 150], [200, 150]].forEach(p => top(d, p as unknown as Pt, { role: 'accent', at: 0.5 }));
          [[110, 120], [195, 100]].forEach(p => top(d, p as unknown as Pt, { role: 'primary', solid: true, at: 0.5 }));
          lab(d, [160, 196], 'guard the handkerchief', 'रुमाल का बचाव', { at: 1.4 });
        },
        ['team', 'win'],
      ),
    ],
  },
];

export const CHAPTER_4: Chapter = {
  subject: 'physical',
  number: 4,
  topicId: 'class6.physical.4',
  title: { en: 'Basic Skills of Handball', hi: 'हैंडबॉल के आधारभूत कौशल' },
  sections: [
    { id: 'game', title: b('The game', 'हैंडबॉल का खेल'), ref: '4' },
    { id: 'passing', title: b('Passing', 'हैंडबॉल पासिंग'), ref: '4' },
    { id: 'catching', title: b('Catching', 'कैचिंग (लपकना)'), ref: '4' },
    { id: 'tenpass', title: b('10-pass game', '10-पास खेल'), ref: '4' },
    { id: 'dribbling', title: b('Dribbling', 'ड्रिबलिंग'), ref: '4' },
    { id: 'obstacle', title: b('Obstacle dribbling', 'अवरोध ड्रिबलिंग'), ref: '4' },
    { id: 'shooting', title: b('Shoot the ball', 'शूट द बॉल (गेंद मारो)'), ref: '4' },
    { id: 'dodge', title: b('Dodge ball', 'चकमा गेंद'), ref: '4' },
  ],
  lessons,
};
